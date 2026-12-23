use mint_lab::byow::bolt11_payment_hash;
use mint_lab::lnurl_gateway::LnurlGateway;
use mint_lab::{Lab, LabOptions};
use quay::ZEUS_LN;

fn byow_lab_options() -> LabOptions {
    LabOptions {
        profile: "credit-union-mint-byow",
        ..LabOptions::default()
    }
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn zeus_receive_via_lnurl_callback_matches_byow_payment_hash() {
    let listener = tokio::net::TcpListener::bind("127.0.0.1:0")
        .await
        .expect("bind");
    let addr = listener.local_addr().expect("addr");
    let base = format!("http://{addr}");
    let gateway = LnurlGateway::new(&base);
    let router = gateway.router();
    let server = tokio::spawn(async move {
        axum::serve(listener, router).await.expect("serve");
    });

    let lab = Lab::start("zeus-lnurl", byow_lab_options())
        .await
        .expect("lab");
    lab.core.open_member("m-0030", 0).expect("member");

    let (operation, quote) = lab
        .member_receive_lnurl_bound(&gateway, "m-0030", 4_500, ZEUS_LN)
        .await
        .expect("bound receive");
    let callback_id = operation.as_str();

    let client = reqwest::Client::new();
    let meta: serde_json::Value = client
        .get(gateway.lud06_url(callback_id))
        .send()
        .await
        .expect("lud06")
        .json()
        .await
        .expect("json");
    assert_eq!(meta["minSendable"], meta["maxSendable"]);
    let callback_url = meta["callback"].as_str().expect("callback");
    let paid: serde_json::Value = client
        .get(format!("{callback_url}?amount={}", 4_500_u64 * 1_000))
        .send()
        .await
        .expect("callback")
        .json()
        .await
        .expect("json");
    let callback_invoice = paid["pr"].as_str().expect("pr");
    let callback_hash = bolt11_payment_hash(callback_invoice).expect("hash");

    lab.settle_lightning_receive(&operation, &quote)
        .await
        .expect("settle");
    assert_eq!(lab.core.balance("m-0030").expect("balance"), 4_500);

    let ledger = lab.read_ledger().expect("ledger");
    let byow = ledger
        .evidence()
        .iter()
        .find(|event| event.kind == "mint.byow_inbound")
        .expect("byow evidence");
    assert!(byow.detail.contains("source=zeus-ln"));
    assert!(byow.detail.contains("settlement=settlement-mint"));
    assert!(byow.detail.contains(&format!("quote={quote}")));
    assert!(
        byow.detail
            .contains(&format!("payment_hash={callback_hash}"))
    );
    ledger.verify().expect("verify");
    server.abort();
}

#[tokio::test(flavor = "multi_thread", worker_threads = 4)]
async fn settle_lightning_receive_refuses_mismatched_quote() {
    let gateway = LnurlGateway::new("http://127.0.0.1:9");
    let lab = Lab::start("quote-mismatch", byow_lab_options())
        .await
        .expect("lab");
    lab.core.open_member("m-0031", 0).expect("member");
    lab.core.open_member("m-0032", 0).expect("member");

    let (op_a, quote_a) = lab
        .member_receive_lnurl_bound(&gateway, "m-0031", 1_000, ZEUS_LN)
        .await
        .expect("op a");
    let (_op_b, quote_b) = lab
        .member_receive_lnurl_bound(&gateway, "m-0032", 2_000, ZEUS_LN)
        .await
        .expect("op b");

    let err = lab
        .settle_lightning_receive(&op_a, &quote_b)
        .await
        .expect_err("must refuse wrong quote");
    assert!(err.contains("does not match"), "{err}");
    assert!(err.contains(quote_b.as_str()) || err.contains("bound quote"));
    assert_eq!(lab.core.balance("m-0031").expect("balance"), 0);
    assert_eq!(lab.core.balance("m-0032").expect("balance"), 0);

    lab.settle_lightning_receive(&op_a, &quote_a)
        .await
        .expect("correct quote");
    assert_eq!(lab.core.balance("m-0031").expect("balance"), 1_000);
}
