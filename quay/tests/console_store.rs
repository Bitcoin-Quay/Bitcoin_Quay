use quay::console::ConsoleError;
use quay::console::store::{
    ACTOR_CHECKER, ACTOR_MAKER, ACTOR_VIEWER, BootstrapSecrets, LabRole, Store, bootstrap,
    credit_union_profile,
};
use quay::console::testing::{boot_store, secrets, temp_db};
use quay::{Decision, IntentRequest, Role, actor};

#[test]
fn bootstrap_uses_only_credit_union() {
    let db = temp_db();
    let store = boot_store(&db.path);
    let snapshot = store.read_verified().expect("verified");
    assert_eq!(snapshot.revision, 0);
    assert_eq!(snapshot.ledger.profile_name(), "credit-union");
    assert_eq!(snapshot.report.profile, "credit-union");
    assert!(snapshot.ledger.intents().is_empty());
    assert!(store.roles_ready().expect("roles"));
    assert!(!store.plaintext_secret_present().expect("hashed"));
    assert_eq!(LabRole::Maker.actor_id(), ACTOR_MAKER);
    assert_eq!(LabRole::Checker.actor_id(), ACTOR_CHECKER);
    assert_eq!(LabRole::Viewer.actor_id(), ACTOR_VIEWER);
    assert_ne!(ACTOR_MAKER, ACTOR_CHECKER);

    let other = quay::Profile::from_toml_str(
        r#"
name = "soc-crosswalk"
mask_member_data = true
require_vendor_decision_id = true
allowed_kinds = ["integration"]
connectors = ["core-query"]
"#,
    )
    .expect("profile");
    let err = bootstrap(&temp_db().path, other, &secrets()).expect_err("locked");
    assert!(format!("{err:?}").contains("profile_locked"));
}

#[test]
fn reopen_preserves_snapshot() {
    let db = temp_db();
    let store = boot_store(&db.path);
    let (id, revision) = store
        .transact(|ledger| {
            ledger
                .create_intent(
                    &actor(LabRole::Maker.actor_id(), Role::Maker),
                    IntentRequest::integration("core-query", "LAB-0042"),
                    "2026-12-13T12:00:00Z",
                )
                .map_err(ConsoleError::from_kernel)
        })
        .expect("create");
    assert_eq!(revision, 1);
    drop(store);

    let reopened = Store::open(&db.path).expect("reopen");
    let snapshot = reopened.read_verified().expect("verified");
    assert_eq!(snapshot.revision, 1);
    assert_eq!(snapshot.ledger.intents().len(), 1);
    assert_eq!(snapshot.ledger.intents()[0].id, id);
    assert_eq!(snapshot.ledger.intents()[0].status, quay::Status::Pending);
}

#[test]
fn corrupt_store_never_resets() {
    let db = temp_db();
    let store = boot_store(&db.path);
    quay::console::testing::corrupt_ledger_json(&db.path);
    let err = Store::open(&db.path).expect_err("fail closed");
    assert!(
        format!("{err:?}").contains("evidence_mismatch")
            || format!("{err:?}").contains("Unavailable")
    );
    assert!(db.path.exists(), "corrupt lab must not be deleted");
    let _ = store;
}

#[test]
fn failed_tx_preserves_snapshot() {
    let db = temp_db();
    let store = boot_store(&db.path);
    let before = store.read_verified().expect("before");
    let err = store
        .transact(|ledger| {
            ledger
                .create_intent(
                    &actor(LabRole::Maker.actor_id(), Role::Maker),
                    IntentRequest::integration("core-query", "LAB-0042"),
                    "2026-12-13T12:00:00Z",
                )
                .map_err(ConsoleError::from_kernel)?;
            Err::<String, _>(ConsoleError::unavailable(
                "injected",
                "injected commit failure",
            ))
        })
        .expect_err("injected");
    assert!(format!("{err:?}").contains("injected"));
    let after = store.read_verified().expect("after");
    assert_eq!(before.revision, after.revision);
    assert!(after.ledger.intents().is_empty());
}

#[test]
fn bootstrap_requires_distinct_secrets() {
    let err = bootstrap(
        &temp_db().path,
        credit_union_profile().expect("profile"),
        &BootstrapSecrets {
            maker: "same-secret-ok1".into(),
            checker: "same-secret-ok1".into(),
            viewer: "viewer-secret-1".into(),
        },
    )
    .expect_err("unique");
    assert!(format!("{err:?}").contains("secrets_not_unique"));
}

#[test]
fn concurrent_transact_keeps_one_winner() {
    let db = temp_db();
    let store = boot_store(&db.path);
    store
        .transact(|ledger| {
            ledger
                .create_intent(
                    &actor(LabRole::Maker.actor_id(), Role::Maker),
                    IntentRequest::integration("core-query", "LAB-0042"),
                    "2026-12-13T12:00:00Z",
                )
                .map_err(ConsoleError::from_kernel)
        })
        .expect("create");
    let id = store.read_verified().expect("read").ledger.intents()[0]
        .id
        .clone();

    let store_a = Store::open(&db.path).expect("open a");
    let store_b = Store::open(&db.path).expect("open b");
    let intent_a = id.clone();
    let intent_b = id;
    let a = std::thread::spawn(move || {
        store_a.transact(|ledger| {
            ledger
                .decide(
                    &actor(LabRole::Checker.actor_id(), Role::Checker),
                    &intent_a,
                    Decision::Approve,
                    "2026-12-13T12:05:00Z",
                )
                .map_err(ConsoleError::from_kernel)
        })
    });
    let b = std::thread::spawn(move || {
        store_b.transact(|ledger| {
            ledger
                .decide(
                    &actor(LabRole::Checker.actor_id(), Role::Checker),
                    &intent_b,
                    Decision::Reject,
                    "2026-12-13T12:05:01Z",
                )
                .map_err(ConsoleError::from_kernel)
        })
    });
    let ra = a.join().expect("join a");
    let rb = b.join().expect("join b");
    assert_eq!([&ra, &rb].iter().filter(|r| r.is_ok()).count(), 1);
    assert_eq!([&ra, &rb].iter().filter(|r| r.is_err()).count(), 1);
    let restarted = Store::open(&db.path).expect("restart");
    let status = restarted.read_verified().expect("read").ledger.intents()[0].status;
    assert!(status == quay::Status::Approved || status == quay::Status::Rejected);
}
