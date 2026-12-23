use crate::console::store::LabRole;
use serde_json::{Value, json};

pub fn capabilities(role: LabRole) -> Value {
    json!({
        "create": role == LabRole::Maker,
        "decide": role == LabRole::Checker,
        "export": role == LabRole::Checker,
    })
}
