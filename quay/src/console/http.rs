use std::collections::HashMap;
use std::net::SocketAddr;
use std::sync::Arc;

use axum::body::Body;
use axum::extract::{FromRequest, Path, Request, State};
use axum::http::{HeaderMap, HeaderValue, StatusCode, header};
use axum::response::{IntoResponse, Response};
use axum::routing::{get, post};
use axum::{Json, Router};
use serde::Deserialize;
use serde::de::DeserializeOwned;
use serde_json::{Value, json};
use tower_http::limit::RequestBodyLimitLayer;

use crate::console::auth::capabilities;
use crate::console::catalog::{LAB_CONNECTOR, catalog_payload};
use crate::console::error::ConsoleError;
use crate::console::evidence::{export_bundle, timeline};
use crate::console::node::{NodeStatus, probe};
use crate::console::requests::{
    parse_decision, parse_review_reference, request_detail, require_core_query,
};
use crate::console::setup::setup_payload;
use crate::console::store::{LabRole, Session, Store, rfc3339_utc};
use crate::types::IntentRequest;

pub const MAX_BODY_BYTES: usize = 8 * 1024;

#[derive(Clone, Debug)]
pub struct ServiceConfig {
    pub origin: String,
    pub bind: SocketAddr,
    pub node_rpc: Option<SocketAddr>,
}

impl ServiceConfig {
    pub fn bind_loopback(
        bind: SocketAddr,
        origin: String,
        node_rpc: Option<SocketAddr>,
    ) -> Result<Self, ConsoleError> {
        if !bind.ip().is_loopback() {
            return Err(ConsoleError::bad_request(
                "bind_not_loopback",
                "The lab service binds loopback only.",
            ));
        }
        if let Some(rpc) = node_rpc
            && !rpc.ip().is_loopback()
        {
            return Err(ConsoleError::bad_request(
                "node_not_loopback",
                "The node probe is loopback only.",
            ));
        }
        if !(origin.starts_with("http://127.0.0.1") || origin.starts_with("http://localhost")) {
            return Err(ConsoleError::bad_request(
                "origin_not_loopback",
                "The lab origin must be loopback HTTP.",
            ));
        }
        Ok(Self {
            origin,
            bind,
            node_rpc,
        })
    }
}

#[derive(Clone)]
pub struct AppState {
    pub store: Store,
    pub config: ServiceConfig,
}

pub fn router(state: AppState) -> Router {
    Router::new()
        .route("/health", get(health))
        .route(
            "/api/session",
            post(post_session).get(get_session).delete(delete_session),
        )
        .route("/api/setup", get(get_setup))
        .route("/api/catalog", get(get_catalog))
        .route("/api/requests", get(get_requests).post(post_request))
        .route("/api/requests/{id}", get(get_request))
        .route("/api/requests/{id}/decision", post(post_decision))
        .route("/api/evidence", get(get_evidence))
        .route("/api/evidence/{id}/bundle", get(get_bundle))
        .layer(RequestBodyLimitLayer::new(MAX_BODY_BYTES))
        .with_state(Arc::new(state))
}

async fn health() -> Json<Value> {
    Json(json!({ "ok": true, "mode": "lab" }))
}

type Shared = Arc<AppState>;

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct LoginBody {
    role: String,
    secret: String,
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct CreateRequestBody {
    connector: String,
    #[serde(rename = "reviewReference")]
    review_reference: String,
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct DecisionBody {
    decision: String,
}

struct LabJson<T>(T);

impl<S, T> FromRequest<S> for LabJson<T>
where
    T: DeserializeOwned,
    S: Send + Sync,
{
    type Rejection = ConsoleError;

    async fn from_request(req: Request, state: &S) -> Result<Self, Self::Rejection> {
        match Json::<T>::from_request(req, state).await {
            Ok(Json(value)) => Ok(LabJson(value)),
            Err(err) => {
                let message = err.to_string();
                if message.contains("unknown field") {
                    Err(ConsoleError::bad_request(
                        "unknown_key",
                        "Unknown keys are rejected.",
                    ))
                } else {
                    Err(ConsoleError::bad_request(
                        "invalid_json",
                        "The request body is not valid JSON.",
                    ))
                }
            }
        }
    }
}

async fn post_session(
    State(state): State<Shared>,
    headers: HeaderMap,
    LabJson(body): LabJson<LoginBody>,
) -> Result<Response, ConsoleError> {
    check_origin(&headers, &state.config.origin, true)?;
    let role = LabRole::parse(&body.role)?;
    let _actor = state.store.authenticate(role, &body.secret)?;
    let (token, session) = state.store.create_session(role)?;
    let mut response = Json(json!({
        "role": session.role.as_str(),
        "csrf": session.csrf,
        "capabilities": capabilities(session.role),
    }))
    .into_response();
    clear_role_cookies(response.headers_mut());
    append_cookie(response.headers_mut(), &cookie_header(role, &token, false));
    Ok(response)
}

async fn get_session(
    State(state): State<Shared>,
    headers: HeaderMap,
) -> Result<Json<Value>, ConsoleError> {
    let authed = authenticate(&state, &headers, false)?;
    Ok(Json(json!({
        "role": authed.session.role.as_str(),
        "csrf": authed.session.csrf,
        "capabilities": capabilities(authed.session.role),
    })))
}

async fn delete_session(
    State(state): State<Shared>,
    headers: HeaderMap,
) -> Result<Response, ConsoleError> {
    check_origin(&headers, &state.config.origin, true)?;
    let authed = authenticate(&state, &headers, true)?;
    state.store.delete_session(&authed.token)?;
    let mut response = Json(json!({ "ok": true })).into_response();
    append_cookie(
        response.headers_mut(),
        &cookie_header(authed.session.role, "", true),
    );
    Ok(response)
}

async fn get_setup(
    State(state): State<Shared>,
    headers: HeaderMap,
) -> Result<Json<Value>, ConsoleError> {
    let _authed = authenticate(&state, &headers, false)?;
    let snapshot = state.store.read_verified()?;
    let node = tokio::task::spawn_blocking({
        let rpc = state.config.node_rpc;
        move || probe(rpc)
    })
    .await
    .unwrap_or(crate::console::node::NodeProbe {
        state: NodeStatus::Unverified,
        network: None,
        version: None,
    });
    Ok(Json(setup_payload(
        state.store.roles_ready()?,
        &node,
        &snapshot,
        &rfc3339_utc(),
    )))
}

async fn get_catalog(
    State(state): State<Shared>,
    headers: HeaderMap,
) -> Result<Json<Value>, ConsoleError> {
    let _authed = authenticate(&state, &headers, false)?;
    let snapshot = state.store.read_verified()?;
    let mut payload = catalog_payload();
    if let Some(intent) = snapshot
        .ledger
        .intents()
        .iter()
        .rev()
        .find(|intent| intent.connector.as_deref() == Some(LAB_CONNECTOR))
    {
        payload["items"][0]["latestRequest"] = request_detail(&snapshot.ledger, intent);
    }
    Ok(Json(payload))
}

async fn get_requests(
    State(state): State<Shared>,
    headers: HeaderMap,
) -> Result<Json<Value>, ConsoleError> {
    let _authed = authenticate(&state, &headers, false)?;
    let snapshot = state.store.read_verified()?;
    let pending: Vec<Value> = snapshot
        .ledger
        .intents()
        .iter()
        .filter(|intent| intent.status == crate::Status::Pending)
        .map(|intent| request_detail(&snapshot.ledger, intent))
        .collect();
    let all: Vec<Value> = snapshot
        .ledger
        .intents()
        .iter()
        .map(|intent| request_detail(&snapshot.ledger, intent))
        .collect();
    Ok(Json(json!({ "pending": pending, "requests": all })))
}

async fn post_request(
    State(state): State<Shared>,
    headers: HeaderMap,
    LabJson(body): LabJson<CreateRequestBody>,
) -> Result<(StatusCode, Json<Value>), ConsoleError> {
    check_origin(&headers, &state.config.origin, true)?;
    let authed = authenticate(&state, &headers, true)?;
    if authed.session.role != LabRole::Maker {
        return Err(ConsoleError::forbidden(
            "forbidden",
            "Only Maker can create a core-query request.",
        ));
    }
    require_core_query(&body.connector)?;
    let reference = parse_review_reference(&body.review_reference)?;
    let (id, _) = state.store.transact(|ledger| {
        if ledger
            .intents()
            .iter()
            .any(|intent| intent.vendor_decision_id.as_deref() == Some(reference.as_str()))
        {
            return Err(ConsoleError::conflict(
                "review_reference_taken",
                "That credit union review reference is already in this lab.",
            ));
        }
        let at = rfc3339_utc();
        ledger
            .create_intent(
                &authed.session.role.actor(),
                IntentRequest::integration(LAB_CONNECTOR, &reference),
                &at,
            )
            .map_err(ConsoleError::from_kernel)
    })?;
    let snapshot = state.store.read_verified()?;
    let intent = snapshot
        .ledger
        .intent(&id)
        .ok_or_else(|| ConsoleError::unavailable("store", "The lab store is unavailable."))?;
    Ok((
        StatusCode::CREATED,
        Json(request_detail(&snapshot.ledger, intent)),
    ))
}

async fn get_request(
    State(state): State<Shared>,
    headers: HeaderMap,
    Path(id): Path<String>,
) -> Result<Json<Value>, ConsoleError> {
    let _authed = authenticate(&state, &headers, false)?;
    let snapshot = state.store.read_verified()?;
    let intent = snapshot
        .ledger
        .intent(&id)
        .ok_or_else(|| ConsoleError::not_found("not_found", "That request is not in this lab."))?;
    Ok(Json(request_detail(&snapshot.ledger, intent)))
}

async fn post_decision(
    State(state): State<Shared>,
    headers: HeaderMap,
    Path(id): Path<String>,
    LabJson(body): LabJson<DecisionBody>,
) -> Result<Json<Value>, ConsoleError> {
    check_origin(&headers, &state.config.origin, true)?;
    let authed = authenticate(&state, &headers, true)?;
    if authed.session.role != LabRole::Checker {
        return Err(ConsoleError::forbidden(
            "forbidden",
            "Only Checker can approve or deny a request.",
        ));
    }
    let decision = parse_decision(&body.decision)?;
    let _ = state.store.transact(|ledger| {
        let at = rfc3339_utc();
        ledger
            .decide(&authed.session.role.actor(), &id, decision, &at)
            .map_err(ConsoleError::from_kernel)
    })?;
    let snapshot = state.store.read_verified()?;
    let intent = snapshot
        .ledger
        .intent(&id)
        .ok_or_else(|| ConsoleError::not_found("not_found", "That request is not in this lab."))?;
    Ok(Json(request_detail(&snapshot.ledger, intent)))
}

async fn get_evidence(
    State(state): State<Shared>,
    headers: HeaderMap,
) -> Result<Json<Value>, ConsoleError> {
    let authed = authenticate(&state, &headers, false)?;
    let snapshot = state.store.read_verified()?;
    Ok(Json(json!({
        "verified": true,
        "profile": snapshot.report.profile,
        "events": timeline(&snapshot.ledger),
        "intents": snapshot.report.intents,
        "headHash": snapshot.report.head_hash,
        "canExport": authed.session.role == LabRole::Checker,
        "pendingCount": snapshot.ledger.intents().iter().filter(|intent| intent.status == crate::Status::Pending).count(),
    })))
}

async fn get_bundle(
    State(state): State<Shared>,
    headers: HeaderMap,
    Path(id): Path<String>,
) -> Result<Response, ConsoleError> {
    check_origin(&headers, &state.config.origin, true)?;
    let authed = authenticate(&state, &headers, true)?;
    let snapshot = state.store.read_verified()?;
    let bundle = export_bundle(&snapshot.ledger, &id, authed.session.role)?;
    let mut response = Response::new(Body::from(bundle.bytes));
    *response.status_mut() = StatusCode::OK;
    response.headers_mut().insert(
        header::CONTENT_TYPE,
        HeaderValue::from_static("application/zip"),
    );
    response.headers_mut().insert(
        header::CACHE_CONTROL,
        HeaderValue::from_static("private, no-store"),
    );
    let disposition = format!("attachment; filename=\"{}\"", bundle.filename);
    if let Ok(value) = HeaderValue::from_str(&disposition) {
        response
            .headers_mut()
            .insert(header::CONTENT_DISPOSITION, value);
    }
    Ok(response)
}

struct Authed {
    session: Session,
    token: String,
}

fn authenticate(
    state: &AppState,
    headers: &HeaderMap,
    mutating: bool,
) -> Result<Authed, ConsoleError> {
    let cookies = cookies(headers);
    let mut found: Vec<(LabRole, String)> = Vec::new();
    for role in LabRole::all() {
        if let Some(token) = cookies.get(role.cookie_name())
            && !token.is_empty()
        {
            found.push((role, token.clone()));
        }
    }
    if found.len() > 1 {
        return Err(ConsoleError::bad_request(
            "multiple_sessions",
            "Sign in as one lab role at a time.",
        ));
    }
    let Some((_role, token)) = found.into_iter().next() else {
        return Err(ConsoleError::unauthorized(
            "unauthenticated",
            "Sign in with a lab role secret.",
        ));
    };
    let session = state.store.lookup_session(&token)?;
    if mutating {
        let csrf = header_str(headers, "x-csrf-token").ok_or_else(|| {
            ConsoleError::forbidden("csrf", "A CSRF token is required for this action.")
        })?;
        if !state.store.csrf_ok(&session, csrf) {
            return Err(ConsoleError::forbidden(
                "csrf",
                "A CSRF token is required for this action.",
            ));
        }
    }
    Ok(Authed { session, token })
}

fn check_origin(headers: &HeaderMap, expected: &str, mutating: bool) -> Result<(), ConsoleError> {
    if !mutating {
        return Ok(());
    }
    let origin = header_str(headers, "origin");
    let forwarded = header_str(headers, "x-lab-origin");
    let referer = header_str(headers, "referer");
    let ok = [origin, forwarded, referer]
        .into_iter()
        .flatten()
        .any(|value| origin_matches(value, expected));
    if ok {
        Ok(())
    } else {
        Err(ConsoleError::forbidden(
            "origin",
            "The request origin is not this lab.",
        ))
    }
}

fn origin_matches(value: &str, expected: &str) -> bool {
    let value = value.trim();
    value == expected || value.starts_with(&format!("{expected}/"))
}

fn cookies(headers: &HeaderMap) -> HashMap<String, String> {
    let mut map = HashMap::new();
    let Some(value) = headers.get(header::COOKIE).and_then(|v| v.to_str().ok()) else {
        return map;
    };
    for part in value.split(';') {
        let part = part.trim();
        if let Some((name, val)) = part.split_once('=') {
            map.insert(name.trim().to_string(), val.trim().to_string());
        }
    }
    map
}

fn header_str<'a>(headers: &'a HeaderMap, name: &'static str) -> Option<&'a str> {
    headers.get(name).and_then(|value| value.to_str().ok())
}

fn cookie_header(role: LabRole, token: &str, clear: bool) -> String {
    if clear {
        format!(
            "{}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0",
            role.cookie_name()
        )
    } else {
        format!(
            "{}={token}; Path=/; HttpOnly; SameSite=Strict",
            role.cookie_name()
        )
    }
}

fn append_cookie(headers: &mut HeaderMap, value: &str) {
    if let Ok(header) = HeaderValue::from_str(value) {
        headers.append(header::SET_COOKIE, header);
    }
}

fn clear_role_cookies(headers: &mut HeaderMap) {
    for role in LabRole::all() {
        append_cookie(headers, &cookie_header(role, "", true));
    }
}

pub fn parse_bind(value: &str) -> Result<SocketAddr, ConsoleError> {
    value.parse().map_err(|_| {
        ConsoleError::bad_request("invalid_bind", "The lab service binds loopback only.")
    })
}

pub fn parse_origin(value: &str) -> Result<String, ConsoleError> {
    let trimmed = value.trim().trim_end_matches('/').to_string();
    if trimmed.starts_with("http://127.0.0.1") || trimmed.starts_with("http://localhost") {
        Ok(trimmed)
    } else {
        Err(ConsoleError::bad_request(
            "origin_not_loopback",
            "The lab origin must be loopback HTTP.",
        ))
    }
}

pub fn parse_node_rpc(value: &str) -> Result<SocketAddr, ConsoleError> {
    let url = value.trim();
    let rest = url.strip_prefix("http://").ok_or_else(|| {
        ConsoleError::bad_request("node_not_loopback", "The node probe is loopback HTTP only.")
    })?;
    if rest.contains('/') {
        return Err(ConsoleError::bad_request(
            "node_not_loopback",
            "The node probe does not take a URL from the browser.",
        ));
    }
    let addr: SocketAddr = rest.parse().map_err(|_| {
        ConsoleError::bad_request("node_not_loopback", "The node probe is loopback only.")
    })?;
    if !addr.ip().is_loopback() {
        return Err(ConsoleError::bad_request(
            "node_not_loopback",
            "The node probe is loopback only.",
        ));
    }
    Ok(addr)
}
