#!/usr/bin/env bash
# Start (or reset) the loopback lab service for Playwright.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
DATA_DIR="${QUAY_LAB_DIR:-/tmp/quay-console-e2e}"
export QUAY_LAB_DIR="$DATA_DIR"

if [[ "${E2E_RESET:-}" == "1" ]]; then
  "$ROOT/scripts/quay-console/lab-init.sh" --force
elif [[ ! -f "$DATA_DIR/lab.sqlite" ]]; then
  "$ROOT/scripts/quay-console/lab-init.sh"
fi

exec cargo run --manifest-path "$ROOT/quay/Cargo.toml" --locked --features console --bin quay-console-service -- \
  serve --data-dir "$DATA_DIR" --bind 127.0.0.1:8787 --origin http://127.0.0.1:3100
