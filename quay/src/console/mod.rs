//! Loopback lab control desk. Feature `console` only.
//!
//! This is not production RBAC, not Vercel, and not bitcoinquay.com.

#![forbid(unsafe_code)]

pub mod auth;
pub mod bundle;
pub mod catalog;
pub mod error;
pub mod evidence;
pub mod http;
pub mod node;
pub mod requests;
pub mod setup;
pub mod store;
pub mod testing;

pub use error::{ConsoleError, ErrorBody};
pub use http::{AppState, ServiceConfig, router};
pub use store::{LabRole, Store, bootstrap, credit_union_profile};
