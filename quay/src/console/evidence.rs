use crate::Ledger;
use crate::console::bundle::{EvidenceBundle, build_bundle};
use crate::console::error::ConsoleError;
use crate::console::store::LabRole;
use crate::types::EvidenceEvent;
use serde_json::{Value, json};

pub fn timeline(ledger: &Ledger) -> Vec<Value> {
    ledger.evidence().iter().map(event_json).collect()
}

pub fn event_json(event: &EvidenceEvent) -> Value {
    json!({
        "seq": event.seq,
        "at": event.at,
        "actorId": event.actor_id,
        "role": match event.role {
            crate::Role::Maker => "maker",
            crate::Role::Checker => "checker",
            crate::Role::Viewer => "viewer",
            crate::Role::Compliance => "compliance",
            crate::Role::Examiner => "examiner",
            crate::Role::Service => "service",
        },
        "kind": event.kind,
        "intentId": event.intent_id,
        "reviewReference": event.vendor_decision_id,
        "detail": event.detail,
        "connector": event.connector,
    })
}

pub fn export_bundle(
    ledger: &Ledger,
    intent_id: &str,
    role: LabRole,
) -> Result<EvidenceBundle, ConsoleError> {
    build_bundle(ledger, intent_id, role)
}
