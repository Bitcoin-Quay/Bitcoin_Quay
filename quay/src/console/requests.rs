use crate::Ledger;
use crate::console::catalog::LAB_CONNECTOR;
use crate::console::error::ConsoleError;
use crate::types::{Decision, Intent, Status};
use serde_json::{Value, json};

pub fn parse_review_reference(raw: &str) -> Result<String, ConsoleError> {
    let value = raw.trim();
    if value.len() == 8
        && value.as_bytes().starts_with(b"LAB-")
        && value.as_bytes()[4..].iter().all(|b| b.is_ascii_digit())
    {
        Ok(value.to_string())
    } else {
        Err(ConsoleError::bad_request(
            "invalid_review_reference",
            "Use a credit union review reference like LAB-0042.",
        ))
    }
}

pub fn require_core_query(connector: &str) -> Result<(), ConsoleError> {
    if connector == LAB_CONNECTOR {
        Ok(())
    } else {
        Err(ConsoleError::bad_request(
            "unknown_connector",
            "This lab accepts only core-query.",
        ))
    }
}

pub fn parse_decision(value: &str) -> Result<Decision, ConsoleError> {
    match value {
        "approve" => Ok(Decision::Approve),
        "reject" => Ok(Decision::Reject),
        _ => Err(ConsoleError::bad_request(
            "invalid_decision",
            "Decision must be approve or reject.",
        )),
    }
}

pub fn request_json(intent: &Intent) -> Value {
    let (status, label) = match intent.status {
        Status::Pending => ("pending", "Pending · Not connected"),
        Status::Approved => ("approved", "Approved · Not connected"),
        Status::Rejected => ("denied", "Denied · Not connected"),
        Status::Executed | Status::Failed => ("denied", "Not connected"),
    };
    json!({
        "id": intent.id,
        "connector": intent.connector,
        "reviewReference": intent.vendor_decision_id,
        "requester": intent.maker_id,
        "status": status,
        "label": label,
        "connection": "Not connected",
        "kind": "integration",
    })
}

pub fn request_detail(ledger: &Ledger, intent: &Intent) -> Value {
    let mut value = request_json(intent);
    let mut requested_at = Value::Null;
    let mut decided_at = Value::Null;
    let mut decided_by = Value::Null;
    for event in ledger.evidence() {
        if event.intent_id != intent.id {
            continue;
        }
        if event.kind == "intent.created" {
            requested_at = json!(event.at);
        }
        if event.kind == "intent.approved" || event.kind == "intent.rejected" {
            decided_at = json!(event.at);
            decided_by = json!(event.actor_id);
        }
    }
    value["requestedAt"] = requested_at;
    value["decidedAt"] = decided_at;
    value["decidedBy"] = decided_by;
    value
}
