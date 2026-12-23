# Control desk evidence verification

The Checker download is a zip of one verified kernel snapshot. Filenames are fixed:

- `ledger.json` — full `quay-evidence-v2` ledger (`Ledger::to_json`), not an event list
- `verify-report.json` — `profile`, `events`, `intents`, `head_hash`
- `receipt.md` — human fields derived from that snapshot
- `README.md` — verifier instructions and limits

The archive is the **whole lab workspace**. It is not a signed receipt, not proof of an external vendor review, and not a production audit export.

## Offline check

```bash
unzip quay-lab-evidence-LAB-0042.zip
cargo run --manifest-path quay/Cargo.toml --locked --bin quay -- verify --ledger ./ledger.json
```

Expect exit 0, profile `credit-union`, matching event/intent counts, and the same head hash as `verify-report.json` and the receipt.

An altered copy must fail: change a synthetic event without updating its hash, then run the same command and expect a nonzero exit. Event-list JSON is not a ledger; `quay verify` rejects it.

## Receipt vs ledger

Ledger-backed fields: request id, connector, credit union review reference, requester, independent decision maker, roles, UTC timestamps, decision, ledger head hash.

Lab copy, not a ledger field: **Planned scope: Aggregate totals only**, **Not connected**, **No core connection or data transfer in this lab**.

Connection status is always **Not connected** in this lab. Node labels are separate from evidence integrity.
