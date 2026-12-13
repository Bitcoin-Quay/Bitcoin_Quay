use std::io::{Cursor, Write};

use zip::ZipWriter;
use zip::write::SimpleFileOptions;

use crate::console::error::ConsoleError;
use crate::console::store::LabRole;
use crate::{Ledger, Status, VerifyReport};

pub struct EvidenceBundle {
    pub bytes: Vec<u8>,
    pub filename: String,
}

pub fn build_bundle(
    ledger: &Ledger,
    intent_id: &str,
    role: LabRole,
) -> Result<EvidenceBundle, ConsoleError> {
    if role != LabRole::Checker {
        return Err(ConsoleError::forbidden(
            "forbidden",
            "Only Checker can export an evidence bundle.",
        ));
    }
    let intent = ledger
        .intent(intent_id)
        .ok_or_else(|| ConsoleError::not_found("not_found", "That request is not in this lab."))?;
    if intent.status == Status::Pending {
        return Err(ConsoleError::conflict(
            "not_decided",
            "Export is available after a Checker decision.",
        ));
    }
    let report = ledger.verify().map_err(ConsoleError::from_kernel)?;
    let ledger_json = ledger.to_json().map_err(ConsoleError::from_kernel)?;
    let report_json = serde_json::to_string_pretty(&report).map_err(|_| {
        ConsoleError::unavailable("bundle", "The evidence bundle could not be built.")
    })?;
    let reference = intent
        .vendor_decision_id
        .clone()
        .unwrap_or_else(|| intent.id.clone());
    let receipt = receipt_md(ledger, &report, intent_id, &reference);
    let readme = readme_md();

    let mut cursor = Cursor::new(Vec::new());
    {
        let mut zip = ZipWriter::new(&mut cursor);
        let opts =
            SimpleFileOptions::default().compression_method(zip::CompressionMethod::Deflated);
        write_file(&mut zip, "ledger.json", ledger_json.as_bytes(), opts)?;
        write_file(&mut zip, "verify-report.json", report_json.as_bytes(), opts)?;
        write_file(&mut zip, "receipt.md", receipt.as_bytes(), opts)?;
        write_file(&mut zip, "README.md", readme.as_bytes(), opts)?;
        zip.finish().map_err(|_| {
            ConsoleError::unavailable("bundle", "The evidence bundle could not be built.")
        })?;
    }
    Ok(EvidenceBundle {
        bytes: cursor.into_inner(),
        filename: format!("quay-lab-evidence-{reference}.zip"),
    })
}

fn write_file(
    zip: &mut ZipWriter<&mut Cursor<Vec<u8>>>,
    name: &str,
    bytes: &[u8],
    opts: SimpleFileOptions,
) -> Result<(), ConsoleError> {
    zip.start_file(name, opts).map_err(|_| {
        ConsoleError::unavailable("bundle", "The evidence bundle could not be built.")
    })?;
    zip.write_all(bytes).map_err(|_| {
        ConsoleError::unavailable("bundle", "The evidence bundle could not be built.")
    })?;
    Ok(())
}

fn receipt_md(ledger: &Ledger, report: &VerifyReport, intent_id: &str, reference: &str) -> String {
    let intent = ledger.intent(intent_id);
    let created = ledger
        .evidence()
        .iter()
        .find(|event| event.intent_id == intent_id && event.kind == "intent.created");
    let decided = ledger.evidence().iter().find(|event| {
        event.intent_id == intent_id
            && (event.kind == "intent.approved" || event.kind == "intent.rejected")
    });
    let status = intent
        .map(|item| match item.status {
            Status::Approved => "Approved · Not connected",
            Status::Rejected => "Denied · Not connected",
            Status::Pending => "Pending · Not connected",
            Status::Executed | Status::Failed => "Not connected",
        })
        .unwrap_or("Not connected");
    let requester = created
        .map(|event| format!("{} ({})", event.actor_id, event.role))
        .unwrap_or_else(|| "unknown".to_string());
    let decision_maker = decided
        .map(|event| format!("{} ({})", event.actor_id, event.role))
        .unwrap_or_else(|| "none".to_string());
    let requested_at = created.map(|event| event.at.as_str()).unwrap_or("");
    let decided_at = decided.map(|event| event.at.as_str()).unwrap_or("");
    format!(
        "# Quay lab receipt\n\n\
         Banner: LAB · Governance only.\n\n\
         This file is a human-readable summary of one verified credit-union lab snapshot.\n\
         It is not a SOC, PCI, or NACHA attestation. The planned aggregate-only scope is lab copy,\n\
         not a ledger field. This export is the whole lab workspace.\n\n\
         - Lab / profile: {}\n\
         - Request ID: {intent_id}\n\
         - Connector: core-query\n\
         - Credit union review reference: {reference}\n\
         - Requester: {requester}\n\
         - Requested at (UTC): {requested_at}\n\
         - Independent decision maker: {decision_maker}\n\
         - Decided at (UTC): {decided_at}\n\
         - Decision: {status}\n\
         - Connection: Not connected\n\
         - Evidence events: {}\n\
         - Intents: {}\n\
         - Ledger head hash: {}\n\n\
         Planned scope (lab copy, not a ledger field): Aggregate totals only.\n\
         No core connection or data transfer in this lab.\n\n\
         Offline check:\n\n\
         ```\n\
         cargo run --manifest-path quay/Cargo.toml --locked --bin quay -- verify --ledger ./ledger.json\n\
         ```\n",
        report.profile, report.events, report.intents, report.head_hash
    )
}

fn readme_md() -> String {
    "\
# Quay lab evidence bundle

LAB · Governance only.

This zip is a verified `quay-evidence-v2` ledger snapshot for one lab workspace.
It is the whole lab, not a single event list. `quay export` event-list JSON is not a ledger.

Files:

- `ledger.json` — full v2 ledger (`Ledger::to_json`)
- `verify-report.json` — `{profile, events, intents, head_hash}`
- `receipt.md` — human-readable summary
- `README.md` — this file

Verify:

```
cargo run --manifest-path quay/Cargo.toml --locked --bin quay -- verify --ledger ./ledger.json
```

An altered copy must fail. This is control-design evidence, not a SOC, PCI, or NACHA certification.
The verifier checks ledger consistency. It does not prove a signed receipt, vendor review, or that a holder did not rebuild a chain.
No member payloads, no keys, no funds, no live core connector.
"
    .to_string()
}
