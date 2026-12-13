use axum::http::StatusCode;
use quay::console::testing::{
    CHECKER_SECRET, MAKER_SECRET, TestClient, VIEWER_SECRET, app, boot_store, temp_db,
};

async fn maker_client() -> (quay::console::testing::TempDb, TestClient) {
    let db = temp_db();
    let mut client = TestClient::new(app(boot_store(&db.path)));
    client.login("maker", MAKER_SECRET).await;
    (db, client)
}

#[tokio::test]
async fn core_query_creates_pending_event() {
    let (db, client) = maker_client().await;
    let created = client
        .post(
            "/api/requests",
            serde_json::json!({"connector":"core-query","reviewReference":"LAB-0042"}),
        )
        .await;
    assert_eq!(created.status, StatusCode::CREATED);
    assert_eq!(created.json()["status"], "pending");
    assert_eq!(created.json()["reviewReference"], "LAB-0042");
    assert_eq!(created.json()["connector"], "core-query");
    assert_eq!(created.json()["requester"], "lab-maker");

    let store = quay::console::store::Store::open(&db.path).expect("open");
    let snapshot = store.read_verified().expect("verified");
    assert_eq!(snapshot.ledger.intents().len(), 1);
    assert_eq!(snapshot.ledger.intents()[0].status, quay::Status::Pending);
    assert_eq!(snapshot.ledger.evidence().len(), 1);
    assert_eq!(snapshot.ledger.evidence()[0].kind, "intent.created");
    assert_eq!(
        snapshot.ledger.evidence()[0].vendor_decision_id.as_deref(),
        Some("LAB-0042")
    );
}

#[tokio::test]
async fn wrong_role_missing_reference_and_other_connector_leave_snapshot_unchanged() {
    let db = temp_db();
    let store = boot_store(&db.path);
    let mut checker = TestClient::new(app(store.clone()));
    checker.login("checker", CHECKER_SECRET).await;
    let forbidden = checker
        .post(
            "/api/requests",
            serde_json::json!({"connector":"core-query","reviewReference":"LAB-0042"}),
        )
        .await;
    assert_eq!(forbidden.status, StatusCode::FORBIDDEN);

    let mut maker = TestClient::new(app(store.clone()));
    maker.login("maker", MAKER_SECRET).await;
    for body in [
        serde_json::json!({"connector":"core-query","reviewReference":""}),
        serde_json::json!({"connector":"core-query","reviewReference":"   "}),
        serde_json::json!({"connector":"core-query","reviewReference":"VD-1"}),
        serde_json::json!({"connector":"sanctions-vendor","reviewReference":"LAB-0042"}),
        serde_json::json!({"connector":"core-query","reviewReference":"LAB-0042","note":"nope"}),
    ] {
        let response = if body.get("note").is_some() {
            maker.post_raw("/api/requests", &body.to_string()).await
        } else {
            maker.post("/api/requests", body).await
        };
        assert_eq!(
            response.status,
            StatusCode::BAD_REQUEST,
            "{}",
            response.text()
        );
        assert!(
            store
                .read_verified()
                .expect("read")
                .ledger
                .intents()
                .is_empty()
        );
    }

    maker
        .post(
            "/api/requests",
            serde_json::json!({"connector":"core-query","reviewReference":"LAB-0042"}),
        )
        .await;
    let duplicate = maker
        .post(
            "/api/requests",
            serde_json::json!({"connector":"core-query","reviewReference":"LAB-0042"}),
        )
        .await;
    assert_eq!(duplicate.status, StatusCode::CONFLICT);
    assert_eq!(
        store.read_verified().expect("read").ledger.intents().len(),
        1
    );

    let mut viewer = TestClient::new(app(store));
    viewer.login("viewer", VIEWER_SECRET).await;
    let viewer_create = viewer
        .post(
            "/api/requests",
            serde_json::json!({"connector":"core-query","reviewReference":"LAB-0099"}),
        )
        .await;
    assert_eq!(viewer_create.status, StatusCode::FORBIDDEN);
}
