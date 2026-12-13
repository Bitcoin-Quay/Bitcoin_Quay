use axum::Json;
use axum::http::StatusCode;
use axum::response::{IntoResponse, Response};
use serde::Serialize;

use crate::QuayError;

#[derive(Debug)]
pub enum ConsoleError {
    BadRequest { code: &'static str, message: String },
    Unauthorized { code: &'static str, message: String },
    Forbidden { code: &'static str, message: String },
    NotFound { code: &'static str, message: String },
    Conflict { code: &'static str, message: String },
    Unavailable { code: &'static str, message: String },
}

impl ConsoleError {
    pub fn bad_request(code: &'static str, message: impl Into<String>) -> Self {
        Self::BadRequest {
            code,
            message: message.into(),
        }
    }

    pub fn unauthorized(code: &'static str, message: impl Into<String>) -> Self {
        Self::Unauthorized {
            code,
            message: message.into(),
        }
    }

    pub fn forbidden(code: &'static str, message: impl Into<String>) -> Self {
        Self::Forbidden {
            code,
            message: message.into(),
        }
    }

    pub fn not_found(code: &'static str, message: impl Into<String>) -> Self {
        Self::NotFound {
            code,
            message: message.into(),
        }
    }

    pub fn conflict(code: &'static str, message: impl Into<String>) -> Self {
        Self::Conflict {
            code,
            message: message.into(),
        }
    }

    pub fn unavailable(code: &'static str, message: impl Into<String>) -> Self {
        Self::Unavailable {
            code,
            message: message.into(),
        }
    }

    pub fn from_kernel(err: QuayError) -> Self {
        match err {
            QuayError::AlreadyDecided(_) => {
                Self::conflict("already_decided", "This request already has a decision.")
            }
            QuayError::IntentNotFound(_) => {
                Self::not_found("not_found", "That request is not in this lab.")
            }
            QuayError::RoleCannotCreate(_) | QuayError::RoleCannotDecide(_) => {
                Self::forbidden("forbidden", "This lab role cannot take that action.")
            }
            QuayError::SelfApproval => {
                Self::forbidden("self_approval", "The maker of a request cannot decide it.")
            }
            QuayError::UnknownConnector(_) => {
                Self::bad_request("unknown_connector", "This lab accepts only core-query.")
            }
            QuayError::MissingVendorDecisionId => Self::bad_request(
                "missing_review_reference",
                "A credit union review reference is required.",
            ),
            QuayError::MemberDataRefused => Self::bad_request(
                "member_data_refused",
                "Member data stays out of this ledger.",
            ),
            QuayError::ForbiddenAction(_) => Self::bad_request(
                "forbidden_action",
                "That action is outside the Quay control set.",
            ),
            QuayError::Tampered(_) => Self::unavailable(
                "evidence_mismatch",
                "The lab snapshot does not verify. Fail closed.",
            ),
            QuayError::Ledger(_) | QuayError::Profile(_) | QuayError::Io(_) => {
                Self::unavailable("store", "The lab store is unavailable.")
            }
            _ => Self::bad_request("invalid_request", "The request could not be accepted."),
        }
    }

    fn status(&self) -> StatusCode {
        match self {
            Self::BadRequest { .. } => StatusCode::BAD_REQUEST,
            Self::Unauthorized { .. } => StatusCode::UNAUTHORIZED,
            Self::Forbidden { .. } => StatusCode::FORBIDDEN,
            Self::NotFound { .. } => StatusCode::NOT_FOUND,
            Self::Conflict { .. } => StatusCode::CONFLICT,
            Self::Unavailable { .. } => StatusCode::SERVICE_UNAVAILABLE,
        }
    }

    fn body(&self) -> ErrorBody {
        match self {
            Self::BadRequest { code, message }
            | Self::Unauthorized { code, message }
            | Self::Forbidden { code, message }
            | Self::NotFound { code, message }
            | Self::Conflict { code, message }
            | Self::Unavailable { code, message } => ErrorBody {
                code: (*code).to_string(),
                message: message.clone(),
            },
        }
    }
}

#[derive(Debug, Clone, Serialize)]
pub struct ErrorBody {
    pub code: String,
    pub message: String,
}

impl IntoResponse for ConsoleError {
    fn into_response(self) -> Response {
        (self.status(), Json(self.body())).into_response()
    }
}
