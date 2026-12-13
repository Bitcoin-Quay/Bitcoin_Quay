use axum::http::StatusCode;
use quay::console::testing::{CHECKER_SECRET, MAKER_SECRET, TestClient, app, boot_store, temp_db};

async fn pending_lab() -> (
    quay::console::testing::TempDb,
    String,
    TestClient,
    TestClient,
) {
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
    (db, id, maker, checker)
}

#[tokio::test]
async fn maker_cannot_decide() {
    let (_db, id, maker, _checker) = pending_lab().await;
    let response = maker
        .post(
            &format!("/api/requests/{id}/decision"),
            serde_json::json!({"decision":"approve"}),
        )
        .await;
    assert_eq!(response.status, StatusCode::FORBIDDEN);
}

#[tokio::test]
async fn same_actor_rejected_by_kernel() {
    let db = temp_db();
    let store = boot_store(&db.path);
    store
        .transact(|ledger| {
            ledger
                .create_intent(
                    &quay::actor("lab-checker", quay::Role::Maker),
                    quay::IntentRequest::integration("core-query", "LAB-0042"),
                    "2026-12-13T12:00:00Z",
                )
                .map_err(quay::console::ConsoleError::from_kernel)
        })
        .expect("create as checker actor id");
    let id = store.read_verified().unwrap().ledger.intents()[0]
        .id
        .clone();
    let mut checker = TestClient::new(app(store));
    checker.login("checker", CHECKER_SECRET).await;
    let response = checker
        .post(
            &format!("/api/requests/{id}/decision"),
            serde_json::json!({"decision":"approve"}),
        )
        .await;
    assert_eq!(response.status, StatusCode::FORBIDDEN);
    assert_eq!(response.json()["code"], "self_approval");
}

#[tokio::test]
async fn checker_approves_once() {
    let (db, id, _maker, checker) = pending_lab().await;
    let approved = checker
        .post(
            &format!("/api/requests/{id}/decision"),
            serde_json::json!({"decision":"approve"}),
        )
        .await;
    assert_eq!(approved.status, StatusCode::OK);
    assert_eq!(approved.json()["label"], "Approved · Not connected");
    let again = checker
        .post(
            &format!("/api/requests/{id}/decision"),
            serde_json::json!({"decision":"reject"}),
        )
        .await;
    assert_eq!(again.status, StatusCode::CONFLICT);
    let restarted = quay::console::store::Store::open(&db.path).expect("reopen");
    assert_eq!(
        restarted.read_verified().unwrap().ledger.intents()[0].status,
        quay::Status::Approved
    );
}

#[tokio::test]
async fn checker_can_deny() {
    let (_db, id, maker, checker) = pending_lab().await;
    let _ = maker;
    let denied = checker
        .post(
            &format!("/api/requests/{id}/decision"),
            serde_json::json!({"decision":"reject"}),
        )
        .await;
    assert_eq!(denied.status, StatusCode::OK);
    assert_eq!(denied.json()["label"], "Denied · Not connected");
    assert_eq!(denied.json()["status"], "denied");
}

#[tokio::test]
async fn concurrent_decisions_have_one_winner() {
    let (db, id, _maker, _checker) = pending_lab().await;
    let store = boot_store_existing(&db.path);
    let mut checker = TestClient::new(app(store));
    checker.login("checker", CHECKER_SECRET).await;
    let a = checker.clone_session();
    let b = checker.clone_session();
    let path = format!("/api/requests/{id}/decision");
    let ta = tokio::spawn({
        let path = path.clone();
        async move {
            a.post(&path, serde_json::json!({"decision":"approve"}))
                .await
        }
    });
    let tb = tokio::spawn(async move {
        b.post(&path, serde_json::json!({"decision":"reject"}))
            .await
    });
    let ra = ta.await.expect("join a");
    let rb = tb.await.expect("join b");
    let statuses = [ra.status, rb.status];
    assert!(statuses.contains(&StatusCode::OK));
    assert!(statuses.contains(&StatusCode::CONFLICT));
    let snapshot = quay::console::store::Store::open(&db.path)
        .expect("open")
        .read_verified()
        .expect("read");
    let status = snapshot.ledger.intents()[0].status;
    assert!(status == quay::Status::Approved || status == quay::Status::Rejected);
    let decisions: Vec<_> = snapshot
        .ledger
        .evidence()
        .iter()
        .filter(|event| event.kind == "intent.approved" || event.kind == "intent.rejected")
        .collect();
    assert_eq!(decisions.len(), 1);
}

fn boot_store_existing(path: &std::path::Path) -> quay::console::store::Store {
    quay::console::store::Store::open(path).expect("open")
}
