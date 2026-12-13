use axum::http::StatusCode;
use quay::console::testing::{
    MAKER_SECRET, TestClient, app, app_with_node, boot_store, spawn_rpc, temp_db,
};

#[tokio::test]
async fn setup_labels_simulation() {
    let db = temp_db();
    let mut client = TestClient::new(app(boot_store(&db.path)));
    client.login("maker", MAKER_SECRET).await;
    let response = client.get("/api/setup").await;
    assert_eq!(response.status, StatusCode::OK);
    let body = response.json();
    assert_eq!(body["mode"], "lab");
    assert_eq!(body["profile"], "credit-union");
    assert_eq!(body["rolesReady"], true);
    assert_eq!(body["banner"], "LAB · Governance only");
    assert_eq!(body["node"]["state"], "simulated");
    assert_eq!(body["node"]["label"], "Simulated · Regtest");
    assert_eq!(body["node"]["network"], "regtest");
    assert!(body["node"]["version"].is_null());
    assert_eq!(body["evidence"]["state"], "empty");
    assert!(body["evidence"]["checkedAt"].as_str().is_some());
}

#[tokio::test]
async fn probe_failure_is_not_simulation() {
    let db = temp_db();
    let mut client = TestClient::new(app_with_node(
        boot_store(&db.path),
        Some("127.0.0.1:1".parse().unwrap()),
    ));
    client.login("maker", MAKER_SECRET).await;
    let body = client.get("/api/setup").await.json();
    assert_eq!(body["node"]["state"], "unverified");
    assert_eq!(body["node"]["label"], "Not verified");
    assert_ne!(body["node"]["state"], "simulated");
}

#[tokio::test]
async fn unsupported_network_never_ready() {
    let (addr, _handle) = spawn_rpc("main");
    let db = temp_db();
    let mut client = TestClient::new(app_with_node(boot_store(&db.path), Some(addr)));
    client.login("maker", MAKER_SECRET).await;
    let body = client.get("/api/setup").await.json();
    assert_eq!(body["node"]["state"], "unsupported");
    assert_eq!(body["ready"], false);
}

#[tokio::test]
async fn setup_rejects_ledgers_that_do_not_verify() {
    let db = temp_db();
    let store = boot_store(&db.path);
    let mut client = TestClient::new(app(store));
    client.login("maker", MAKER_SECRET).await;
    quay::console::testing::corrupt_ledger_json(&db.path);
    let response = client.get("/api/setup").await;
    assert_eq!(response.status, StatusCode::SERVICE_UNAVAILABLE);
    assert_eq!(response.json()["code"], "evidence_mismatch");
}

#[tokio::test]
async fn setup_does_not_create_an_intent() {
    let db = temp_db();
    let store = boot_store(&db.path);
    let mut client = TestClient::new(app(store.clone()));
    client.login("maker", MAKER_SECRET).await;
    let _ = client.get("/api/setup").await;
    let _ = client.get("/api/catalog").await;
    assert!(
        store
            .read_verified()
            .expect("read")
            .ledger
            .intents()
            .is_empty()
    );
}

#[tokio::test]
async fn catalog_lists_only_core_query_as_requestable() {
    let db = temp_db();
    let mut client = TestClient::new(app(boot_store(&db.path)));
    client.login("maker", MAKER_SECRET).await;
    let items = client.get("/api/catalog").await.json()["items"]
        .as_array()
        .expect("items")
        .clone();
    let requestable: Vec<_> = items
        .iter()
        .filter(|item| item["requestable"] == true)
        .collect();
    assert_eq!(requestable.len(), 1);
    assert_eq!(requestable[0]["connector"], "core-query");
    assert_eq!(requestable[0]["title"], "Read-only core reporting");
    assert_eq!(
        requestable[0]["scope"],
        "Planned scope: Aggregate totals only"
    );
    assert_eq!(
        requestable[0]["note"],
        "No core connection or data transfer in this lab"
    );
    assert_eq!(requestable[0]["status"], "Not connected");
}

#[tokio::test]
async fn node_verified_on_regtest_loopback() {
    let (addr, _handle) = spawn_rpc("regtest");
    let db = temp_db();
    let mut client = TestClient::new(app_with_node(boot_store(&db.path), Some(addr)));
    client.login("maker", MAKER_SECRET).await;
    let body = client.get("/api/setup").await.json();
    assert_eq!(body["node"]["state"], "verified");
    assert_eq!(body["node"]["label"], "Verified · Regtest");
    assert_eq!(body["node"]["network"], "regtest");
}
