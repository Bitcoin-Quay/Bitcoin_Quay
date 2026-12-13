use serde_json::{Value, json};

pub const LAB_CONNECTOR: &str = "core-query";

pub fn catalog_payload() -> Value {
    json!({
        "items": [
            {
                "connector": LAB_CONNECTOR,
                "title": "Read-only core reporting",
                "scope": "Planned scope: Aggregate totals only",
                "note": "No core connection or data transfer in this lab",
                "status": "Not connected",
                "requestable": true
            },
            {
                "connector": "enclosed-mint",
                "title": "Enclosed mint",
                "scope": "Separate lab only",
                "note": "The enclosed mint is a separate lab",
                "status": "Not connected",
                "requestable": false
            },
            {
                "connector": "zeus-ln",
                "title": "ZEUS",
                "scope": "Discovery only for this profile",
                "note": "A listing is discovery, not institutional authorization",
                "status": "Not connected",
                "requestable": false
            }
        ]
    })
}
