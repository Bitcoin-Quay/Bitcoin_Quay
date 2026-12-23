//! Joined examiner path: enclosure receive, then auditor vs core-query fixtures.

use mint_auditor::Finding;
use mint_lab::{Lab, LabOptions};

const RECEIVE_SAT: u64 = 1_500;
const OPENING_BALANCE: u64 = 23_500;

async fn lab_after_member_receive() -> Lab {
    let lab = Lab::start("examiner-loop", LabOptions::default())
        .await
        .expect("lab");
    lab.core
        .open_member("m-0200", OPENING_BALANCE)
        .expect("member");
    lab.member_receive("m-0200", RECEIVE_SAT)
        .await
        .expect("receive");
    assert_eq!(
        lab.core.balance("m-0200").expect("balance"),
        OPENING_BALANCE + RECEIVE_SAT
    );
    lab
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn examiner_loop_match_fixture_after_receive() {
    let lab = lab_after_member_receive().await;
    let core = Lab::fixture_core_totals("totals.match.json").expect("fixture");
    let report = lab
        .audit_with_core(Some(&core))
        .await
        .expect("audit");
    assert!(
        report.is_clean(),
        "expected clean audit with match fixture: {:?}",
        report.findings
    );
    assert_eq!(report.core_totals.as_ref(), Some(&core));

    let export = lab
        .write_examiner_export(Some(&core))
        .await
        .expect("export");
    let text = std::fs::read_to_string(&export).expect("read export");
    assert!(text.contains("member_liabilities_minor"));
    assert!(text.contains("\"net_settled_minor\": 1500"));
    println!("examiner-export={}", export.display());
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn examiner_loop_mismatch_fixture_surfaces_core_total_mismatch() {
    let lab = lab_after_member_receive().await;
    let core = Lab::fixture_core_totals("totals.mismatch.json").expect("fixture");
    let report = lab
        .audit_with_core(Some(&core))
        .await
        .expect("audit");
    assert!(
        report
            .findings
            .iter()
            .any(|finding| finding.category() == "core_total_mismatch"),
        "{:?}",
        report.findings
    );
    let fields: Vec<&str> = report
        .findings
        .iter()
        .filter_map(|finding| match finding {
            Finding::CoreTotalMismatch { field, .. } => Some(*field),
            _ => None,
        })
        .collect();
    assert!(fields.contains(&"net_settled_minor"), "{fields:?}");
    assert!(fields.contains(&"closed_minor"), "{fields:?}");
    println!("finding=core_total_mismatch");
}

/// Driven by `mint/lab/examiner-mint-loop.sh` (match path).
#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn scripted_examiner_mint_loop_export() {
    let fixture_path = std::env::var("QUAY_CORE_TOTALS").unwrap_or_else(|_| {
        format!(
            "{}/../../fixtures/core-query/totals.match.json",
            env!("CARGO_MANIFEST_DIR")
        )
    });
    let core = {
        let raw = std::fs::read_to_string(&fixture_path).expect("read core totals");
        serde_json::from_str::<mint_auditor::CoreTotals>(&raw).expect("parse core totals")
    };

    let lab = lab_after_member_receive().await;
    let export = lab
        .write_examiner_export(Some(&core))
        .await
        .expect("export");
    let report = lab
        .audit_with_core(Some(&core))
        .await
        .expect("audit");
    assert!(report.is_clean(), "{:?}", report.findings);
    println!("examiner-export={}", export.display());
}