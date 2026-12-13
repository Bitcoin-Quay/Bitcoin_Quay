use std::io::{Read, Write};
use std::net::{SocketAddr, TcpListener};
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};
use std::thread::JoinHandle;

use axum::Router;
use axum::body::Body;
use axum::http::{Request, StatusCode};
use http_body_util::BodyExt;
use serde_json::Value;
use tower::ServiceExt;

use crate::console::ConsoleError;
use crate::console::http::{AppState, ServiceConfig, router};
use crate::console::store::{BootstrapSecrets, Store, bootstrap, credit_union_profile};

static UNIQUE: AtomicU64 = AtomicU64::new(1);

pub const ORIGIN: &str = "http://127.0.0.1:3100";
pub const MAKER_SECRET: &str = "maker-lab-secret-1";
pub const CHECKER_SECRET: &str = "checker-lab-secret-1";
pub const VIEWER_SECRET: &str = "viewer-lab-secret-1";

pub struct TempDb {
    pub path: PathBuf,
}

impl Drop for TempDb {
    fn drop(&mut self) {
        let _ = std::fs::remove_file(&self.path);
        let _ = std::fs::remove_file(format!("{}-wal", self.path.display()));
        let _ = std::fs::remove_file(format!("{}-shm", self.path.display()));
        let _ = std::fs::remove_file(format!("{}-journal", self.path.display()));
    }
}

pub fn temp_db() -> TempDb {
    let n = UNIQUE.fetch_add(1, Ordering::Relaxed);
    let path = std::env::temp_dir().join(format!(
        "quay-lab-{}-{}-{n}.sqlite",
        std::process::id(),
        std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map(|d| d.as_nanos())
            .unwrap_or(0)
    ));
    TempDb { path }
}

pub fn secrets() -> BootstrapSecrets {
    BootstrapSecrets {
        maker: MAKER_SECRET.to_string(),
        checker: CHECKER_SECRET.to_string(),
        viewer: VIEWER_SECRET.to_string(),
    }
}

pub fn boot_store(path: &Path) -> Store {
    bootstrap(path, credit_union_profile().expect("profile"), &secrets()).expect("bootstrap")
}

pub fn corrupt_ledger_json(path: &Path) {
    let conn = rusqlite::Connection::open(path).expect("sqlite");
    conn.execute(
        "UPDATE snapshot SET ledger_json = ?1 WHERE id = 1",
        rusqlite::params![r#"{"not":"a-ledger"}"#],
    )
    .expect("corrupt");
}

pub fn app_with_node(store: Store, node_rpc: Option<SocketAddr>) -> Router {
    let bind: SocketAddr = "127.0.0.1:8787".parse().expect("bind");
    let config = ServiceConfig::bind_loopback(bind, ORIGIN.to_string(), node_rpc).expect("config");
    router(AppState { store, config })
}

pub fn app(store: Store) -> Router {
    app_with_node(store, None)
}

pub struct TestClient {
    router: Router,
    origin: String,
    cookie: Option<String>,
    csrf: Option<String>,
}

pub struct TestResponse {
    pub status: StatusCode,
    pub body: Vec<u8>,
    pub headers: axum::http::HeaderMap,
}

impl TestResponse {
    pub fn json(&self) -> Value {
        serde_json::from_slice(&self.body).unwrap_or(Value::Null)
    }

    pub fn text(&self) -> String {
        String::from_utf8_lossy(&self.body).into_owned()
    }
}

impl TestClient {
    pub fn new(router: Router) -> Self {
        Self {
            router,
            origin: ORIGIN.to_string(),
            cookie: None,
            csrf: None,
        }
    }

    pub fn csrf(&self) -> Option<&str> {
        self.csrf.as_deref()
    }

    pub fn cookie(&self) -> Option<&str> {
        self.cookie.as_deref()
    }

    pub fn clone_session(&self) -> Self {
        Self {
            router: self.router.clone(),
            origin: self.origin.clone(),
            cookie: self.cookie.clone(),
            csrf: self.csrf.clone(),
        }
    }

    pub async fn login(&mut self, role: &str, secret: &str) -> TestResponse {
        let response = self
            .send(
                "POST",
                "/api/session",
                Some(serde_json::json!({ "role": role, "secret": secret })),
                true,
                true,
            )
            .await;
        if response.status.is_success() {
            if let Some(set_cookie) = response.headers.get_all("set-cookie").iter().find_map(|v| {
                let text = v.to_str().ok()?;
                if text.contains("quay_lab_") && !text.contains("Max-Age=0") {
                    Some(text.split(';').next()?.to_string())
                } else {
                    None
                }
            }) {
                self.cookie = Some(set_cookie);
            }
            self.csrf = response.json()["csrf"].as_str().map(str::to_string);
        }
        response
    }

    pub async fn get(&self, path: &str) -> TestResponse {
        self.send("GET", path, None, true, false).await
    }

    pub async fn post(&self, path: &str, body: Value) -> TestResponse {
        self.send("POST", path, Some(body), true, true).await
    }

    pub async fn delete(&self, path: &str) -> TestResponse {
        self.send("DELETE", path, None, true, true).await
    }

    pub async fn delete_without_csrf(&self, path: &str) -> TestResponse {
        self.send("DELETE", path, None, true, false).await
    }

    pub async fn post_without_csrf(&self, path: &str, body: Value) -> TestResponse {
        self.send("POST", path, Some(body), true, false).await
    }

    pub async fn post_wrong_origin(&self, path: &str, body: Value) -> TestResponse {
        let client = Self {
            origin: "http://example.com".to_string(),
            cookie: self.cookie.clone(),
            csrf: self.csrf.clone(),
            router: self.router.clone(),
        };
        client.send("POST", path, Some(body), true, true).await
    }

    pub async fn post_raw(&self, path: &str, raw: &str) -> TestResponse {
        let mut builder = Request::builder()
            .method("POST")
            .uri(path)
            .header("content-type", "application/json")
            .header("origin", &self.origin);
        if let Some(cookie) = &self.cookie {
            builder = builder.header("cookie", cookie);
        }
        if let Some(csrf) = &self.csrf {
            builder = builder.header("x-csrf-token", csrf);
        }
        let request = builder.body(Body::from(raw.to_string())).expect("request");
        dispatch(&self.router, request).await
    }

    async fn send(
        &self,
        method: &str,
        path: &str,
        body: Option<Value>,
        origin: bool,
        csrf: bool,
    ) -> TestResponse {
        let mut builder = Request::builder().method(method).uri(path);
        if origin {
            builder = builder.header("origin", &self.origin);
        }
        if let Some(cookie) = &self.cookie {
            builder = builder.header("cookie", cookie);
        }
        if (csrf || method == "GET")
            && let Some(token) = &self.csrf
        {
            builder = builder.header("x-csrf-token", token);
        }
        let request = if let Some(value) = body {
            builder
                .header("content-type", "application/json")
                .body(Body::from(value.to_string()))
                .expect("request")
        } else {
            builder.body(Body::empty()).expect("request")
        };
        dispatch(&self.router, request).await
    }
}

async fn dispatch(router: &Router, request: Request<Body>) -> TestResponse {
    let response = router.clone().oneshot(request).await.expect("router");
    let status = response.status();
    let headers = response.headers().clone();
    let body = response
        .into_body()
        .collect()
        .await
        .expect("body")
        .to_bytes()
        .to_vec();
    TestResponse {
        status,
        body,
        headers,
    }
}

pub fn expect_bind_error(addr: &str) -> ConsoleError {
    let parsed: SocketAddr = addr.parse().expect("addr");
    ServiceConfig::bind_loopback(parsed, ORIGIN.to_string(), None).expect_err("must refuse")
}

pub fn spawn_rpc(chain: &str) -> (SocketAddr, JoinHandle<()>) {
    let listener = TcpListener::bind("127.0.0.1:0").expect("listen");
    let addr = listener.local_addr().expect("addr");
    let chain = chain.to_string();
    let handle = std::thread::spawn(move || {
        listener.set_nonblocking(false).ok();
        for stream in listener.incoming().take(32) {
            let Ok(mut stream) = stream else { continue };
            let mut buf = [0u8; 4096];
            let n = stream.read(&mut buf).unwrap_or(0);
            let req = String::from_utf8_lossy(&buf[..n]);
            let method = if req.contains("getblockchaininfo") {
                "getblockchaininfo"
            } else {
                "getnetworkinfo"
            };
            let result = if method == "getblockchaininfo" {
                format!(r#"{{"chain":"{chain}"}}"#)
            } else {
                r#"{"networkactive":true,"version":250000}"#.to_string()
            };
            let payload = format!(r#"{{"jsonrpc":"2.0","id":"quay-lab","result":{result}}}"#);
            let response = format!(
                "HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{payload}",
                payload.len()
            );
            let _ = stream.write_all(response.as_bytes());
        }
    });
    (addr, handle)
}
