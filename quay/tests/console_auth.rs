use axum::http::StatusCode;
use quay::console::http::ServiceConfig;
use quay::console::testing::{
    CHECKER_SECRET, MAKER_SECRET, TestClient, VIEWER_SECRET, app, boot_store, expect_bind_error,
    temp_db,
};

#[tokio::test]
async fn anonymous_api_denied() {
    let db = temp_db();
    let client = TestClient::new(app(boot_store(&db.path)));
    for path in [
        "/api/session",
        "/api/setup",
        "/api/catalog",
        "/api/requests",
        "/api/evidence",
    ] {
        let response = client.get(path).await;
        assert_eq!(response.status, StatusCode::UNAUTHORIZED, "{path}");
        assert_eq!(response.json()["code"], "unauthenticated");
    }
}

#[tokio::test]
async fn session_role_comes_from_server() {
    let db = temp_db();
    let store = boot_store(&db.path);
    let mut maker = TestClient::new(app(store.clone()));
    let mut checker = TestClient::new(app(store.clone()));
    let mut viewer = TestClient::new(app(store));
    maker.login("maker", MAKER_SECRET).await;
    checker.login("checker", CHECKER_SECRET).await;
    viewer.login("viewer", VIEWER_SECRET).await;

    let session = maker.get("/api/session").await.json();
    assert_eq!(session["role"], "maker");
    assert_eq!(session["capabilities"]["create"], true);
    assert_eq!(session["capabilities"]["decide"], false);
    assert!(maker.cookie().unwrap().starts_with("quay_lab_maker="));
    assert!(checker.cookie().unwrap().starts_with("quay_lab_checker="));
    assert!(viewer.cookie().unwrap().starts_with("quay_lab_viewer="));

    let spoof = maker
        .post_raw(
            "/api/session",
            r#"{"role":"maker","secret":"maker-lab-secret-1","actor":"lab-checker"}"#,
        )
        .await;
    assert_eq!(spoof.status, StatusCode::BAD_REQUEST);
    assert_eq!(spoof.json()["code"], "unknown_key");
}

#[tokio::test]
async fn mutation_requires_same_origin() {
    let db = temp_db();
    let mut client = TestClient::new(app(boot_store(&db.path)));
    client.login("maker", MAKER_SECRET).await;
    let response = client
        .post_wrong_origin(
            "/api/requests",
            serde_json::json!({"connector":"core-query","reviewReference":"LAB-0042"}),
        )
        .await;
    assert_eq!(response.status, StatusCode::FORBIDDEN);
    assert_eq!(response.json()["code"], "origin");
}

#[tokio::test]
async fn logout_and_expiry_revoke_session() {
    let db = temp_db();
    let mut client = TestClient::new(app(boot_store(&db.path)));
    client.login("viewer", VIEWER_SECRET).await;
    let missing_csrf = client.delete_without_csrf("/api/session").await;
    assert_eq!(missing_csrf.status, StatusCode::FORBIDDEN);
    assert_eq!(missing_csrf.json()["code"], "csrf");

    let logout = client.delete("/api/session").await;
    assert_eq!(logout.status, StatusCode::OK);
    let after = client.get("/api/session").await;
    assert_eq!(after.status, StatusCode::UNAUTHORIZED);
}

#[tokio::test]
async fn wrong_secret_is_401() {
    let db = temp_db();
    let mut client = TestClient::new(app(boot_store(&db.path)));
    let response = client.login("maker", "definitely-wrong-secret").await;
    assert_eq!(response.status, StatusCode::UNAUTHORIZED);
    assert_eq!(response.json()["code"], "unauthenticated");
}

#[tokio::test]
async fn non_loopback_bind_is_refused() {
    let err = expect_bind_error("0.0.0.0:8787");
    assert!(format!("{err:?}").contains("bind_not_loopback"));
    let parsed: std::net::SocketAddr = "127.0.0.1:8787".parse().unwrap();
    ServiceConfig::bind_loopback(parsed, "http://127.0.0.1:3100".into(), None).expect("loopback");
}
