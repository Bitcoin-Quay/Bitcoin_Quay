# Control desk lab runbook

Loopback credit-union governance lab. Banner: **LAB · Governance only**. This is not production, not bitcoinquay.com, and not a SOC, PCI, or NACHA claim.

Do not bind a public address. Do not point the node probe at mainnet. Do not load `mint/fixtures/core-query/`.

## Clean start

From the repository root:

```bash
scripts/quay-console/lab-init.sh
```

This writes a private SQLite workspace and a secrets file outside git:

- `${XDG_STATE_HOME:-$HOME/.local/state}/quay-lab/lab.sqlite`
- `${XDG_STATE_HOME:-$HOME/.local/state}/quay-lab/lab-secrets.txt`

Override the directory with `QUAY_LAB_DIR`. An existing lab is never overwritten unless you pass `--force`. `--force` discards the previous synthetic workspace and secrets. There is no automatic reset of a corrupt store; `read_verified()` fails closed.

Start the service (loopback only):

```bash
DATA_DIR="${XDG_STATE_HOME:-$HOME/.local/state}/quay-lab"
cargo run --manifest-path quay/Cargo.toml --locked --features console --bin quay-console-service -- \
  serve --data-dir "$DATA_DIR" --bind 127.0.0.1:8787 --origin http://127.0.0.1:3100
```

Optional read-only node probe, server-configured, loopback HTTP only:

```bash
  --node-rpc 127.0.0.1:18443
```

Start the staff app:

```bash
cd console
npm ci
npm run dev
```

Open `http://127.0.0.1:3100`. Sign in as Maker, Checker, or Viewer using `lab-secrets.txt`. Do not paste secrets into screenshots, URLs, or logs.

## Sample approval

1. Maker: Setup → **Run a sample approval** → Add-ons → request `LAB-0042`.
2. Checker: Approvals → confirm connector `core-query` and reference `LAB-0042` → Approve.
3. Reload. Status stays **Approved · Not connected**.
4. Checker: Evidence → read the workspace warning → Download evidence bundle.
5. Unzip and verify offline:

```bash
cargo run --manifest-path quay/Cargo.toml --locked --bin quay -- verify --ledger ./ledger.json
```

Repeat with a second reference (for example `LAB-0043`) and **Deny**. Copy is **Denied · Not connected**.

## Stop, restart, backup

- Stop: interrupt the service and the Next.js process. SQLite remains on disk.
- Restart: run `serve` against the same `--data-dir`. Decisions persist. `Store::open` verifies the snapshot before serving.
- Backup: copy `lab.sqlite` (and `-wal`/`-shm` if present) while the service is stopped. Restore by replacing those files, then `serve` again. A corrupt copy must fail closed; do not delete it to “fix” the lab.
- Dispose: delete the data directory when the synthetic lab is finished. Secrets in `lab-secrets.txt` are disposable lab credentials, not production identities.

## Isolated checks

Kernel only (unchanged):

```bash
cargo test --manifest-path quay/Cargo.toml --locked
```

Lab console:

```bash
cargo test --manifest-path quay/Cargo.toml --locked --features console
RUSTFLAGS='-D warnings' cargo clippy --manifest-path quay/Cargo.toml --all-targets --locked --features console -- -D warnings
cd console && npm ci && npm run typecheck && npm run build
cd console && npx playwright install --with-deps chromium && npm run test:e2e
```

Public website is out of scope for this lab. Do not edit `website/` or Vercel.

## Safe shutdown

No public bind, no production route, no merge as part of this lab. Stage the pull request for review only.
