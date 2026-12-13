# Control desk lab — baseline

Kickoff note for the loopback credit-union lab console. Banner: **LAB · Governance only**. This is control design, not a SOC, PCI, or NACHA attestation.

## Base SHA

`origin/main` at kickoff:

`4afa298569e501a04397bd3ee4efe20edb8fb949`

(ecosystem lanes, PR #28)

## Commands

Kernel (unchanged, no console feature):

```bash
cargo test --manifest-path quay/Cargo.toml --locked
RUSTFLAGS=-D warnings cargo fmt --manifest-path quay/Cargo.toml --check
```

Lab console:

```bash
scripts/quay-console/lab-init.sh
cargo test --manifest-path quay/Cargo.toml --locked --features console
cargo run --manifest-path quay/Cargo.toml --locked --features console --bin quay-console-service -- \
  serve --data-dir "${XDG_STATE_HOME:-$HOME/.local/state}/quay-lab" \
  --bind 127.0.0.1:8787 --origin http://127.0.0.1:3100
cd console && npm install && npm run dev
```

Offline evidence check (after a Checker export):

```bash
cargo run --manifest-path quay/Cargo.toml --locked --bin quay -- verify --ledger ./ledger.json
```

## Historical UI (`bb80ba2`, `src/app/console`)

Reuse wording only:

| Borrow | Use in this lab |
| --- | --- |
| Command Center | Overview |
| Approvals | Approvals queue (pending = `Ledger::intents()` with `Status::Pending`) |
| Evidence | Evidence timeline and Checker bundle |

Discard:

- Access
- Infrastructure
- Integrations
- Settings
- Seed credentials
- Auth.js
- Neon SQL tables
- Any production bind or Vercel route

## Architecture (this lab)

- Next.js 15 app at `console/` (sibling of `website/`, not inside it). Pulse tokens from `website/app/globals.css`. Own CSP. Loopback only.
- Rust: `quay/src/bin/quay-console-service.rs` plus `quay/src/console/` behind Cargo feature `console`.
- Default `cargo test --manifest-path quay/Cargo.toml` stays kernel-only.
- SQLite holds one workspace: hashed lab credentials, sessions, one snapshot row (`revision` + kernel ledger JSON).
- Writes: `BEGIN IMMEDIATE`, `read_verified()`, kernel transition, `verify()`, persist, commit. Fail closed on corrupt/mismatch.
- Live store is never `Ledger::save` on a raw file.
- HTTP lab layer accepts **only** `core-query`. Profile names for mining/sanctions/processor are not authorization.
- `LAB-0042` is `vendor_decision_id`. UI copy: credit union review reference.
- Roles: Maker, Checker, Viewer. Setup operator is CLI only. No Compliance, Examiner, or Service session.
- Do not load `mint/fixtures/core-query/`. Do not call `Ledger::record_outcome`. Do not use `Ledger::approvals()` as the pending queue.
- Card copy: **Read-only core reporting**; **Planned scope: Aggregate totals only**; **No core connection or data transfer in this lab**; **Not connected**.
- Accessibility: keyboard, labeled inputs, visible focus, non-color status cues, narrow-screen primary action readable.
- Isolated CI: `.github/workflows/quay-console-lab.yml`. Kernel job in `quay-mint.yml` stays default; that workflow also runs `--features console`.

## Node probe

Optional Bitcoin-style `getnetworkinfo` against a **server-configured loopback**. Missing node is `unverified`. With no RPC configured, UI says **Simulated · Regtest**. Never take a URL from the browser. Reject mainnet (`unsupported`).
