use mint_lab::lab::{PSBT_MULTISIG, TREASURY, VAULT};
use mint_lab::{Lab, LabOptions};
use mint_vault::Vault;
use quay::{ActionKind, GovernedRequest, IntentRequest, Profile, QuayError, Role, Status, actor};
use quay_mintd::store::BindingState;

/// CDK's fake on-chain backend reports every deposit as 1000 sat, so the
/// lab refills in that amount.
const REFILL: u64 = 1_000;

fn onchain() -> LabOptions {
    LabOptions {
        onchain: true,
        ..LabOptions::default()
    }
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn vault_refill_runs_through_the_gate_and_the_delay() {
    let lab = Lab::start("refill", onchain()).await.expect("lab");
    let vault = &lab.vault.as_ref().expect("vault").vault;
    let funded = vault.watch_balance().await.expect("balance");

    let (intent, txid) = lab.refill_from_vault(REFILL).await.expect("refill");
    assert_eq!(lab.treasury.balance().await.expect("desk"), REFILL);
    assert_eq!(
        vault.watch_balance().await.expect("balance"),
        funded - REFILL - 1_000
    );

    let ledger = lab.read_ledger().expect("ledger");
    let recorded = ledger.intent(&intent).expect("intent");
    assert_eq!(recorded.status, Status::Executed);
    assert_eq!(
        recorded.outcome_ref.as_deref(),
        Some(txid.to_string().as_str())
    );
    for kind in ["vault.cosigned", "mint.refill_issued"] {
        assert!(
            ledger.evidence().iter().any(|event| event.kind == kind),
            "missing {kind}"
        );
    }
    let binding = lab
        .mint
        .store
        .binding_by_operation(&intent)
        .expect("query")
        .expect("binding");
    assert_eq!(binding.desk, TREASURY);
    assert_eq!(binding.state, BindingState::Issued);
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn on_chain_quotes_need_an_approved_intent_from_the_treasury() {
    let lab = Lab::start("treasury-refusals", onchain())
        .await
        .expect("lab");
    let unapproved: mint_core::OperationId = "int-404".parse().expect("op");
    let refused = lab
        .treasury
        .receive_onchain(&unapproved)
        .await
        .expect_err("no intent");
    assert!(refused.contains("no_approved_movement"), "{refused}");

    let intent = lab
        .approve(GovernedRequest::movement(
            ActionKind::VaultRebalance,
            "bitvault-vault",
            "till-onchain",
            "sat",
            REFILL,
            "t",
        ))
        .expect("intent");
    let by_ops = lab
        .lightning
        .receive_onchain(&intent.parse().expect("op"))
        .await
        .expect_err("not treasury");
    assert!(by_ops.contains("not_treasury"), "{by_ops}");

    let sweep_without_slot = lab
        .treasury
        .send_onchain(
            &"int-405".parse().expect("op"),
            &lab.vault
                .as_ref()
                .expect("vault")
                .vault
                .address(1)
                .expect("address")
                .to_string(),
            500,
        )
        .await
        .expect_err("no sweep intent");
    assert!(
        sweep_without_slot.contains("no_approved_movement"),
        "{sweep_without_slot}"
    );
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn treasury_psbt_checkpoint_examiner() {
    let lab = Lab::start("examiner-psbt", treasury_lab())
        .await
        .expect("lab");
    let refused_profile =
        Profile::load(mint_lab::lab::repo_profile("credit-union-mint")).expect("shipped");
    assert!(!refused_profile.connectors.iter().any(|c| c == "pqsb-vault"));
    lab.till_sweep_psbt_cosign(15_000, "vd-examiner-psbt")
        .await
        .expect("sweep");
    println!("treasury-psbt-checkpoint=ok");
}

fn treasury_lab() -> LabOptions {
    LabOptions {
        profile: "credit-union-mint-treasury",
        onchain: true,
        ..LabOptions::default()
    }
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn psbt_multisig_till_sweep_cosigns_through_vault_gate() {
    let lab = Lab::start("psbt-sweep", treasury_lab()).await.expect("lab");
    let (intent, spend, unsigned) = lab
        .till_sweep_psbt_cosign(25_000, "vd-sparrow-lab-1")
        .await
        .expect("cosign");
    assert!(!unsigned.is_empty(), "unsigned PSBT must be exportable");
    assert_eq!(spend.amount, 25_000);
    let ledger = lab.read_ledger().expect("ledger");
    assert!(
        ledger
            .evidence()
            .iter()
            .any(|event| event.kind == "vault.cosigned"),
        "missing vault.cosigned"
    );
    assert_eq!(
        ledger.intent(&intent).expect("intent").kind,
        ActionKind::VaultPsbtSweep
    );
    assert!(
        ledger.intent(&intent).expect("intent").connector.as_deref() == Some(PSBT_MULTISIG),
        "sweep should name the coordinator connector"
    );
    let enrollment = ledger.intents().iter().find(|i| {
        i.kind == ActionKind::Integration && i.connector.as_deref() == Some(PSBT_MULTISIG)
    });
    assert!(enrollment.is_some(), "psbt-multisig enrollment missing");
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn auditor_accepts_confirmed_vault_psbt_sweep() {
    let lab = Lab::start("audit-psbt-sweep", treasury_lab())
        .await
        .expect("lab");
    let lab_vault = lab.vault.as_ref().expect("vault");
    let delay = lab_vault.vault.policy().min_delay_blocks();
    let (intent, spend, _) = lab
        .till_sweep_psbt_cosign(25_000, "vd-audit-psbt-sweep")
        .await
        .expect("cosign");
    lab.chain.mine(delay);
    let released = lab_vault.gate.release_due().await.expect("release");
    assert_eq!(released, vec![spend.txid]);
    lab.chain.mine(1);
    let ledger = lab.read_ledger().expect("ledger");
    assert_eq!(
        ledger.intent(&intent).expect("intent").status,
        Status::Executed
    );
    let report = lab.audit(false).await.expect("audit");
    assert!(
        !report
            .findings
            .iter()
            .any(|finding| finding.category() == "vault_movement_without_intent"),
        "{:?}",
        report.findings
    );
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn till_sweep_psbt_refuses_a_raw_destination_address() {
    let lab = Lab::start("psbt-raw-refuse", treasury_lab())
        .await
        .expect("lab");
    lab.enroll_integration(PSBT_MULTISIG, "vd-sparrow-lab-2")
        .expect("enroll");
    let intent = lab
        .approve(GovernedRequest::movement(
            ActionKind::VaultPsbtSweep,
            PSBT_MULTISIG,
            VAULT,
            "sat",
            10_000,
            "raw-refuse",
        ))
        .expect("intent");
    let lab_vault = lab.vault.as_ref().expect("vault");
    let stranger = mint_vault::lab::lab_key(&[88u8; 32], mint_lab::lab::NET).expect("key");
    let raw = mint_core::WatchedDescriptor::parse(
        &format!("tr({})", stranger.expression.replace("/0/*", "/0/0")),
        mint_lab::lab::NET,
    )
    .expect("descriptor")
    .address(0)
    .expect("address");
    let mut psbt = lab_vault
        .vault
        .propose_spend(10_000, &raw.script_pubkey(), 1_000)
        .await
        .expect("proposal");
    mint_vault::sign_psbt(&mut psbt, &lab_vault.key_a.master).expect("sign");
    let refused = lab_vault
        .gate
        .check(&intent, &psbt)
        .await
        .expect_err("raw address");
    assert!(
        matches!(refused, mint_vault::GateError::Refused(_)),
        "{refused:?}"
    );
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn vault_gate_refuses_shipped_profile_till_sweep_vault_connector() {
    let lab = Lab::start("shipped-gate-refuse", onchain())
        .await
        .expect("lab");
    let lab_vault = lab.vault.as_ref().expect("vault");
    let intent = lab
        .approve(GovernedRequest::movement(
            ActionKind::TillSweep,
            mint_core::connectors::BITVAULT,
            VAULT,
            "sat",
            10_000,
            "vd-shipped-gate",
        ))
        .expect("intent");
    let payee = lab_vault
        .vault
        .address(lab_vault.vault.sweep_receive_index())
        .expect("payee");
    let psbt = lab_vault
        .vault
        .propose_spend(10_000, &payee.script_pubkey(), 1_000)
        .await
        .expect("psbt");
    let refused = lab_vault
        .gate
        .check(&intent, &psbt)
        .await
        .expect_err("gate must refuse");
    assert!(
        matches!(refused, mint_vault::GateError::Refused(_)),
        "{refused:?}"
    );
    println!("shipped-profile-till-sweep-vault-refused=ok");
}

#[test]
fn shipped_mint_profile_rejects_psbt_multisig_and_pqsb_vault() {
    let profile = Profile::load(mint_lab::lab::repo_profile("credit-union-mint")).expect("profile");
    assert!(
        !profile.connectors.iter().any(|c| c == PSBT_MULTISIG),
        "shipped mint must not list psbt-multisig"
    );
    assert!(
        !profile.connectors.iter().any(|c| c == "pqsb-vault"),
        "shipped mint must not list pqsb-vault"
    );
    let mut ledger = quay::Ledger::from_profile(profile);
    let maker = actor("maker-1", Role::Maker);
    for connector in [PSBT_MULTISIG, "pqsb-vault"] {
        let err = ledger
            .create_intent(
                &maker,
                IntentRequest::integration(connector, "vd-shipped-refuse"),
                "2026-12-23T12:00:00Z",
            )
            .expect_err(connector);
        assert!(matches!(err, QuayError::UnknownConnector(_)));
    }
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn till_sweep_pays_only_a_named_vault() {
    let lab = Lab::start("sweep", onchain()).await.expect("lab");
    lab.refill_from_vault(REFILL).await.expect("refill");
    let vault = &lab.vault.as_ref().expect("vault").vault;

    let intent = lab
        .approve(GovernedRequest::movement(
            ActionKind::TillSweep,
            "bdk-onchain",
            VAULT,
            "sat",
            500,
            "sweep-ticket",
        ))
        .expect("intent");
    let done = lab.mint.sync_controls().await.expect("sync");
    assert!(
        done.iter().any(|line| line.contains("opened slot")),
        "{done:?}"
    );

    let stranger = mint_vault::lab::lab_key(&[77u8; 32], mint_lab::lab::NET).expect("key");
    let elsewhere = mint_core::WatchedDescriptor::parse(
        &format!("tr({})", stranger.expression.replace("/0/*", "/0/0")),
        mint_lab::lab::NET,
    )
    .expect("descriptor")
    .address(0)
    .expect("address");
    let refused = lab
        .treasury
        .send_onchain(&intent.parse().expect("op"), &elsewhere.to_string(), 500)
        .await
        .expect_err("not a vault address");
    assert!(refused.contains("wrong_destination"), "{refused}");

    let result = lab
        .treasury
        .send_onchain(
            &intent.parse().expect("op"),
            &vault.address(1).expect("address").to_string(),
            500,
        )
        .await
        .expect("sweep");
    assert!(result.paid, "{result:?}");

    let ledger = lab.read_ledger().expect("ledger");
    assert_eq!(
        ledger.intent(&intent).expect("intent").status,
        Status::Executed
    );
    let slot = lab.mint.store.slot(&intent).expect("query").expect("slot");
    assert_eq!(slot.state, "paid");
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn auditor_reconciles_and_halts_when_notes_exceed_backing() {
    let lab = Lab::start("auditor", LabOptions::default())
        .await
        .expect("lab");
    lab.core.open_member("m-0100", 0).expect("member");
    lab.member_receive("m-0100", 9_000).await.expect("receive");
    lab.member_pay("m-0100", 2_000, &Lab::invoice(2_000))
        .await
        .expect("pay");

    let clean = lab.audit(true).await.expect("audit");
    assert!(clean.is_clean(), "{:?}", clean.findings);
    assert_eq!(clean.notes_outstanding, clean.till_backing);

    lab.mint
        .store
        .journal(
            "ldk-lightning",
            "sat",
            "out",
            "unexplained",
            5_000,
            0,
            None,
            None,
            1,
        )
        .expect("inject a loss");
    let report = lab.audit(true).await.expect("audit");
    assert!(report.halted, "{report:?}");
    assert!(
        report
            .findings
            .iter()
            .any(|finding| finding.category() == "notes_exceed_backing")
    );
    let refused = lab
        .member_receive("m-0100", 1_000)
        .await
        .expect_err("halted");
    assert!(refused.contains("issuance_halted"), "{refused}");

    let ledger = lab.read_ledger().expect("ledger");
    for kind in [
        "audit.clean",
        "audit.notes_exceed_backing",
        "mint.auto_halt",
    ] {
        assert!(
            ledger.evidence().iter().any(|event| event.kind == kind),
            "missing {kind}"
        );
    }

    lab.approve(GovernedRequest::unit_control(
        ActionKind::IssuanceResume,
        "cdk-mint",
        "sat",
        "incident-3",
    ))
    .expect("resume");
    lab.mint.sync_controls().await.expect("sync");
    assert!(!lab.mint.store.is_halted("sat").expect("halted"));

    let export = lab.dir.join("examiner-export.json");
    mint_auditor::write_export(&export, &[report], None).expect("export");
    let text = std::fs::read_to_string(&export).expect("read");
    assert!(text.contains("Control design only"));
    assert!(!text.contains("m-0100"), "the export carries no member ids");
}

#[test]
fn till_sweep_to_pqsb_must_pay_the_next_unused_lock() {
    use mint_core::tokens::hash_token;
    use mint_core::{
        DEFAULT_LEVEL, LabNetwork, LedgerStore, MintdConfig, lock_from_hash, pays_pqsb,
    };
    use quay::{ActionKind, Decision, GovernedRequest, Ledger, Profile, Role, VAULT_PQSB, actor};
    use quay_mintd::gatekeeper::METHOD_ONCHAIN;
    use quay_mintd::store::{
        Binding, BindingDirection, BindingState, EnclosureStore, OutgoingSlot,
    };
    use quay_mintd::{Gatekeeper, Refusal};
    use std::collections::HashSet;
    use std::sync::Arc;

    let net = LabNetwork::Regtest;
    let first = lock_from_hash([0x11; 32], DEFAULT_LEVEL, net).expect("first");
    let second = lock_from_hash([0x22; 32], DEFAULT_LEVEL, net).expect("second");
    let index = mint_core::PqsbLockIndex {
        layout: mint_core::PqsbLayout::SegwitP2wshPins,
        level: DEFAULT_LEVEL,
        locks: vec![first.clone(), second.clone()],
    };
    index.validate(net).expect("index");

    let mut spent = HashSet::new();
    assert!(pays_pqsb(&index, &spent, &first.address, net));
    assert!(!pays_pqsb(&index, &spent, &second.address, net));
    assert!(!pays_pqsb(
        &index,
        &spent,
        "bcrt1qw508d6qejxtdg4y5r3zarvary0c5xw7kygt080",
        net
    ));

    spent.insert(first.script().expect("script"));
    assert!(!pays_pqsb(&index, &spent, &first.address, net));
    assert!(pays_pqsb(&index, &spent, &second.address, net));

    let dir = std::env::temp_dir().join(format!(
        "quay-pqsb-sweep-{}",
        std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .expect("clock")
            .as_nanos()
    ));
    std::fs::create_dir_all(&dir).expect("dir");
    let locks_path = dir.join("locks.json");
    std::fs::write(&locks_path, serde_json::to_string(&index).expect("json")).expect("write index");

    let desk_hash = hash_token("treasury");
    let config = MintdConfig::from_toml_str(&format!(
        r#"
network = "regtest"

[node]
rpc_url = "http://127.0.0.1:18443"
auth = {{ kind = "cookie", path = "unused" }}

[quay]
ledger = "{ledger}"
service_id = "quay-mintd"

[enclosure]
listen = "127.0.0.1:8085"
admin_listen = "127.0.0.1:8086"
admin_token_sha256 = "{admin}"
auditor_token_sha256 = "{auditor}"

[[desks]]
name = "treasury"
token_sha256 = "{desk}"
treasury = true

[mint]
data_dir = "{data}"
units = ["sat"]

[signatory]
mode = "embedded"
mnemonic_file = "secrets/mint.mnemonic"

[lightning]
backend = "fake"

[onchain]
backend = "fake"

[alpha]
pqsb = true

[destinations.till-onchain]
role = "till"

[destinations.vault-pqsb]
role = "vault"
kind = "pqsb"
lock_index = "{locks}"
"#,
        ledger = dir.join("ledger.json").display(),
        admin = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        auditor = "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
        desk = desk_hash,
        data = dir.join("mint").display(),
        locks = locks_path.display(),
    ))
    .expect("config");

    let profile = Profile::from_toml_str(
        r#"
name = "lab-pqsb-sweep"
mask_member_data = true
require_vendor_decision_id = false
allowed_kinds = ["till_sweep"]
connectors = ["bdk-onchain", "pqsb-vault"]
destinations = ["till-onchain", "vault-pqsb"]
units = ["sat"]
alpha_features = ["pqsb"]
"#,
    )
    .expect("profile");
    let store = LedgerStore::open(dir.join("ledger.json"), "test");
    store
        .create_if_missing(&Ledger::from_profile(profile))
        .expect("ledger");

    let first_intent = store
        .update_as(|ledger| {
            let id = ledger.create_governed_intent(
                &actor("maker-1", Role::Maker),
                GovernedRequest::movement(
                    ActionKind::TillSweep,
                    "bdk-onchain",
                    VAULT_PQSB,
                    "sat",
                    500,
                    "t-sweep-1",
                ),
                "2026-12-07T12:00:00Z",
            )?;
            ledger.decide(
                &actor("checker-1", Role::Checker),
                &id,
                Decision::Approve,
                "2026-12-07T12:01:00Z",
            )?;
            Ok(id)
        })
        .expect("approve first");
    let second_intent = store
        .update_as(|ledger| {
            let id = ledger.create_governed_intent(
                &actor("maker-1", Role::Maker),
                GovernedRequest::movement(
                    ActionKind::TillSweep,
                    "bdk-onchain",
                    VAULT_PQSB,
                    "sat",
                    500,
                    "t-sweep-2",
                ),
                "2026-12-07T12:02:00Z",
            )?;
            ledger.decide(
                &actor("checker-1", Role::Checker),
                &id,
                Decision::Approve,
                "2026-12-07T12:03:00Z",
            )?;
            Ok(id)
        })
        .expect("approve second");

    let enclosure = Arc::new(EnclosureStore::in_memory().expect("store"));
    for intent in [&first_intent, &second_intent] {
        enclosure
            .open_slot(&OutgoingSlot {
                intent_id: intent.clone(),
                connector: "bdk-onchain".into(),
                destination: VAULT_PQSB.into(),
                unit: "sat".into(),
                amount: 500,
                state: "open".into(),
                created_at: 1,
            })
            .expect("slot");
    }

    let gate = Gatekeeper::new(Arc::new(config), store, enclosure.clone());
    let desk = mint_core::config::DeskConfig {
        name: "treasury".parse().expect("desk"),
        token_sha256: desk_hash,
        treasury: true,
    };
    let op1: mint_core::OperationId = first_intent.parse().expect("op");
    let op2: mint_core::OperationId = second_intent.parse().expect("op");

    gate.admit_melt_quote(
        &desk,
        &op1,
        METHOD_ONCHAIN,
        "sat",
        &first.address,
        Some(500),
    )
    .expect("next unused lock");
    let skipped = gate
        .admit_melt_quote(
            &desk,
            &op1,
            METHOD_ONCHAIN,
            "sat",
            &second.address,
            Some(500),
        )
        .expect_err("not the next unused");
    assert!(
        matches!(skipped, Refusal::WrongDestination { .. }),
        "{skipped:?}"
    );
    let raw = gate
        .admit_melt_quote(
            &desk,
            &op1,
            METHOD_ONCHAIN,
            "sat",
            "bcrt1qw508d6qejxtdg4y5r3zarvary0c5xw7kygt080",
            Some(500),
        )
        .expect_err("raw address");
    assert!(matches!(raw, Refusal::WrongDestination { .. }), "{raw:?}");

    enclosure
        .insert_binding(&Binding {
            quote_id: "q-pqsb-1".into(),
            operation_id: first_intent.clone(),
            desk: "treasury".into(),
            unit: "sat".into(),
            direction: BindingDirection::Out,
            method: METHOD_ONCHAIN.into(),
            amount: Some(500),
            request: first.address.clone(),
            release_intent: None,
            movement_intent: Some(first_intent.clone()),
            state: BindingState::Open,
            settled_amount: 0,
            inputs_amount: 0,
            created_at: 1,
            updated_at: 1,
        })
        .expect("bind first lock");

    let reuse = gate
        .admit_melt_quote(
            &desk,
            &op2,
            METHOD_ONCHAIN,
            "sat",
            &first.address,
            Some(500),
        )
        .expect_err("reuse");
    assert!(
        matches!(reuse, Refusal::WrongDestination { .. }),
        "{reuse:?}"
    );
    gate.admit_melt_quote(
        &desk,
        &op2,
        METHOD_ONCHAIN,
        "sat",
        &second.address,
        Some(500),
    )
    .expect("fresh lock");
}
