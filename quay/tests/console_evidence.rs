use axum::http::StatusCode;
use quay::console::testing::{
    CHECKER_SECRET, MAKER_SECRET, TestClient, VIEWER_SECRET, app, boot_store, temp_db,
};

async fn decided_lab() -> (
    quay::console::testing::TempDb,
    String,
    TestClient,
    TestClient,
    TestClient,
) {
    let db = temp_db();
    let store = boot_store(&db.path);
    let mut maker = TestClient::new(app(store.clone()));
    let mut checker = TestClient::new(app(store.clone()));
    let mut viewer = TestClient::new(app(store));
    maker.login("maker", MAKER_SECRET).await;
    checker.login("checker", CHECKER_SECRET).await;
    viewer.login("viewer", VIEWER_SECRET).await;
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
    (db, id, maker, checker, viewer)
}

#[tokio::test]
async fn timeline_shows_distinct_actors_and_utc() {
    let (_db, _id, _maker, _checker, viewer) = decided_lab().await;
    let body = viewer.get("/api/evidence").await.json();
    assert_eq!(body["verified"], true);
    let events = body["events"].as_array().expect("events");
    assert_eq!(events.len(), 2);
    assert_eq!(events[0]["role"], "maker");
    assert_eq!(events[0]["actorId"], "lab-maker");
    assert_eq!(events[1]["role"], "checker");
    assert_eq!(events[1]["actorId"], "lab-checker");
    assert_ne!(events[0]["actorId"], events[1]["actorId"]);
    assert!(events[0]["at"].as_str().unwrap().ends_with('Z'));
    assert!(events[1]["at"].as_str().unwrap().ends_with('Z'));
}

#[tokio::test]
async fn observer_cannot_mutate_or_export() {
    let (_db, id, _maker, _checker, viewer) = decided_lab().await;
    let create = viewer
        .post(
            "/api/requests",
            serde_json::json!({"connector":"core-query","reviewReference":"LAB-0099"}),
        )
        .await;
    assert_eq!(create.status, StatusCode::FORBIDDEN);
    let decide = viewer
        .post(
            &format!("/api/requests/{id}/decision"),
            serde_json::json!({"decision":"reject"}),
        )
        .await;
    assert_eq!(decide.status, StatusCode::FORBIDDEN);
    let bundle = viewer.get(&format!("/api/evidence/{id}/bundle")).await;
    assert_eq!(bundle.status, StatusCode::FORBIDDEN);
    let evidence = viewer.get("/api/evidence").await.json();
    assert_eq!(evidence["canExport"], false);
}

#[tokio::test]
async fn verification_failure_has_no_green_badge() {
    let db = temp_db();
    let store = boot_store(&db.path);
    let mut checker = TestClient::new(app(store));
    checker.login("checker", CHECKER_SECRET).await;
    quay::console::testing::corrupt_ledger_json(&db.path);
    let response = checker.get("/api/evidence").await;
    assert_eq!(response.status, StatusCode::SERVICE_UNAVAILABLE);
    assert_ne!(response.json()["verified"], true);
    assert_eq!(response.json()["code"], "evidence_mismatch");
}
