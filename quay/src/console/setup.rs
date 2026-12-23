use crate::console::node::{NodeProbe, NodeStatus};
use crate::console::store::Snapshot;
use serde_json::{Value, json};

pub fn setup_payload(
    roles_ready: bool,
    node: &NodeProbe,
    snapshot: &Snapshot,
    checked_at: &str,
) -> Value {
    let evidence_state = if snapshot.report.events == 0 {
        "empty"
    } else {
        "verified"
    };
    let ready = roles_ready && node.state != NodeStatus::Unsupported;
    json!({
        "mode": "lab",
        "profile": "credit-union",
        "governanceOnly": {
            "summary": "This loopback lab is governance-only. It does not connect mint doors or member pay."
        },
        "rolesReady": roles_ready,
        "ready": ready,
        "banner": "LAB · Governance only",
        "node": {
            "state": node.state.as_str(),
            "network": node.network,
            "version": node.version,
            "label": node.state.label(),
        },
        "evidence": {
            "state": evidence_state,
            "checkedAt": checked_at,
            "events": snapshot.report.events,
            "intents": snapshot.report.intents,
            "headHash": snapshot.report.head_hash,
        }
    })
}
