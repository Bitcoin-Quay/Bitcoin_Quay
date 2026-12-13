#!/usr/bin/env bash
# Bootstrap a loopback credit-union lab workspace. Secrets stay outside git
# and are not passed on the process command line.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
DATA_DIR="${QUAY_LAB_DIR:-${XDG_STATE_HOME:-$HOME/.local/state}/quay-lab}"
PROFILE="${QUAY_LAB_PROFILE:-$ROOT/quay/profiles/credit-union.toml}"
SECRETS_FILE="$DATA_DIR/lab-secrets.txt"
DB="$DATA_DIR/lab.sqlite"

if [[ "${1:-}" == "--force" ]]; then
  rm -f "$DB" "$DB-wal" "$DB-shm" "$SECRETS_FILE"
fi

if [[ -e "$DB" || -e "$SECRETS_FILE" ]]; then
  echo "Lab already initialized at $DATA_DIR" >&2
  echo "Re-run with --force to replace it. Existing secrets will be lost." >&2
  exit 2
fi

mkdir -p "$DATA_DIR"
chmod 700 "$DATA_DIR"

rand_secret() {
  openssl rand -base64 24 | tr -d '\n/+= ' | head -c 28
}

MAKER="$(rand_secret)"
CHECKER="$(rand_secret)"
VIEWER="$(rand_secret)"
while [[ "$MAKER" == "$CHECKER" || "$MAKER" == "$VIEWER" || "$CHECKER" == "$VIEWER" ]]; do
  MAKER="$(rand_secret)"
  CHECKER="$(rand_secret)"
  VIEWER="$(rand_secret)"
done

umask 077
cat > "$SECRETS_FILE" <<EOF
# Bitcoin Quay lab secrets. Never commit. Distinct actors for dual control.
# LAB · Governance only. Not production RBAC.
MAKER_SECRET=$MAKER
CHECKER_SECRET=$CHECKER
VIEWER_SECRET=$VIEWER
EOF
chmod 600 "$SECRETS_FILE"
unset MAKER CHECKER VIEWER

cargo run --manifest-path "$ROOT/quay/Cargo.toml" --locked --features console --bin quay-console-service -- \
  init \
  --data-dir "$DATA_DIR" \
  --profile "$PROFILE" \
  --secrets-file "$SECRETS_FILE"

echo "Lab initialized."
echo "  sqlite:  $DB"
echo "  secrets: $SECRETS_FILE"
echo "Start the service:"
echo "  cargo run --manifest-path quay/Cargo.toml --locked --features console --bin quay-console-service -- serve --data-dir $DATA_DIR --bind 127.0.0.1:8787 --origin http://127.0.0.1:3100"
echo "Start the UI:"
echo "  cd console && npm install && npm run dev"
