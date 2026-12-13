use std::io::Cursor;

use axum::http::StatusCode;
use quay::console::testing::{
    CHECKER_SECRET, MAKER_SECRET, TestClient, VIEWER_SECRET, app, boot_store, temp_db,
};
use zip::ZipArchive;

async fn approved_bundle() -> (quay::console::testing::TempDb, String, TestClient) {
    let db = temp_db();
    let store = boot_store(&db.path);
    let mut maker = TestClient::new(app(store.clone()));
    let mut checker = TestClient::new(app(store));
    maker.login("maker", MAKER_SECRET).await;
    checker.login("checker", CHECKER_SECRET).await;
    let created = maker
        .post(
            "/api/requests",
            serde_json::json!({"connector":"core-query","reviewReference":"LAB-0042"}),
        )
        .await;
    let id = created.json()["id"].as_str().unwrap().to_string();
    checker
        .post(
            &format!("/api/requests/{id}/decision"),
            serde_json::json!({"decision":"approve"}),
        )
        .await;
    (db, id, checker)
}

fn unzip(bytes: &[u8]) -> std::collections::BTreeMap<String, Vec<u8>> {
    let mut zip = ZipArchive::new(Cursor::new(bytes.to_vec())).expect("zip");
    let mut files = std::collections::BTreeMap::new();
    for i in 0..zip.len() {
        let mut file = zip.by_index(i).expect("file");
        let mut buf = Vec::new();
        std::io::Read::read_to_end(&mut file, &mut buf).expect("read");
        files.insert(file.name().to_string(), buf);
    }
    files
}

#[tokio::test]
async fn bundle_contains_one_consistent_snapshot() {
    let (_db, id, checker) = approved_bundle().await;
    let response = checker.get(&format!("/api/evidence/{id}/bundle")).await;
    assert_eq!(response.status, StatusCode::OK);
    assert_eq!(
        response
            .headers
            .get("cache-control")
            .and_then(|v| v.to_str().ok()),
        Some("private, no-store")
    );
    let files = unzip(&response.body);
    assert!(files.contains_key("ledger.json"));
    assert!(files.contains_key("verify-report.json"));
    assert!(files.contains_key("receipt.md"));
    assert!(files.contains_key("README.md"));
    let ledger = quay::Ledger::from_json(std::str::from_utf8(&files["ledger.json"]).unwrap())
        .expect("ledger");
    let report = ledger.verify().expect("verify");
    let listed: serde_json::Value =
        serde_json::from_slice(&files["verify-report.json"]).expect("report");
    assert_eq!(listed["profile"], report.profile);
    assert_eq!(listed["events"], report.events);
    assert_eq!(listed["intents"], report.intents);
    assert_eq!(listed["head_hash"], report.head_hash);
    let receipt = String::from_utf8_lossy(&files["receipt.md"]);
    assert!(receipt.contains("LAB-0042"));
    assert!(receipt.contains("lab-maker"));
    assert!(receipt.contains("lab-checker"));
    assert!(receipt.contains("Not connected"));
}

#[tokio::test]
async fn cli_verifies_extracted_ledger() {
    let (_db, id, checker) = approved_bundle().await;
    let files = unzip(
        &checker
            .get(&format!("/api/evidence/{id}/bundle"))
            .await
            .body,
    );
    let dir = std::env::temp_dir().join(format!("quay-bundle-{}", std::process::id()));
    std::fs::create_dir_all(&dir).unwrap();
    let path = dir.join("ledger.json");
    std::fs::write(&path, &files["ledger.json"]).unwrap();
    let output = std::process::Command::new("cargo")
        .args([
            "run",
            "--manifest-path",
            concat!(env!("CARGO_MANIFEST_DIR"), "/Cargo.toml"),
            "--locked",
            "--bin",
            "quay",
            "--",
            "verify",
            "--ledger",
        ])
        .arg(&path)
        .output()
        .expect("verify");
    assert!(
        output.status.success(),
        "{}",
        String::from_utf8_lossy(&output.stderr)
    );
    let _ = std::fs::remove_dir_all(&dir);
}

#[tokio::test]
async fn altered_copy_fails_verification() {
    let (_db, id, checker) = approved_bundle().await;
    let files = unzip(
        &checker
            .get(&format!("/api/evidence/{id}/bundle"))
            .await
            .body,
    );
    let mut ledger: serde_json::Value =
        serde_json::from_slice(&files["ledger.json"]).expect("json");
    ledger["evidence"][0]["detail"] = serde_json::json!("tampered");
    let err = quay::Ledger::from_json(&ledger.to_string())
        .unwrap()
        .verify()
        .expect_err("must fail");
    assert!(matches!(err, quay::QuayError::Tampered(_)));
}

#[tokio::test]
async fn event_list_not_accepted_as_ledger() {
    let (_db, id, checker) = approved_bundle().await;
    let files = unzip(
        &checker
            .get(&format!("/api/evidence/{id}/bundle"))
            .await
            .body,
    );
    let ledger =
        quay::Ledger::from_json(std::str::from_utf8(&files["ledger.json"]).unwrap()).unwrap();
    let events_only = ledger.export_evidence_json().unwrap();
    assert!(quay::Ledger::from_json(&events_only).is_err());
}

#[tokio::test]
async fn unverified_store_or_wrong_role_cannot_export() {
    let (db, id, _checker) = approved_bundle().await;
    let store = quay::console::store::Store::open(&db.path).unwrap();
    let mut viewer = TestClient::new(app(store.clone()));
    viewer.login("viewer", VIEWER_SECRET).await;
    assert_eq!(
        viewer
            .get(&format!("/api/evidence/{id}/bundle"))
            .await
            .status,
        StatusCode::FORBIDDEN
    );
    let mut maker = TestClient::new(app(store));
    maker.login("maker", MAKER_SECRET).await;
    assert_eq!(
        maker
            .get(&format!("/api/evidence/{id}/bundle"))
            .await
            .status,
        StatusCode::FORBIDDEN
    );

    let pending_db = temp_db();
    let pending_store = boot_store(&pending_db.path);
    let mut maker2 = TestClient::new(app(pending_store.clone()));
    let mut checker2 = TestClient::new(app(pending_store));
    maker2.login("maker", MAKER_SECRET).await;
    checker2.login("checker", CHECKER_SECRET).await;
    let pending = maker2
        .post(
            "/api/requests",
            serde_json::json!({"connector":"core-query","reviewReference":"LAB-0042"}),
        )
        .await;
    let pending_id = pending.json()["id"].as_str().unwrap().to_string();
    assert_eq!(
        checker2
            .get(&format!("/api/evidence/{pending_id}/bundle"))
            .await
            .status,
        StatusCode::CONFLICT
    );
    assert_eq!(
        checker2
            .get("/api/evidence/int-missing/bundle")
            .await
            .status,
        StatusCode::NOT_FOUND
    );
}
