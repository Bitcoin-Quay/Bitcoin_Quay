#!/usr/bin/env bash
# Signet ops lab examiner rehearsal (loopback; no live Bitaxe or Elements node).
#
#   ./mint/lab/signet-ops-rehearsal.sh
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo="$(cd "$here/../.." && pwd)"

for port in 18443 18444; do
  if (exec 3<>"/dev/tcp/127.0.0.1/$port") 2>/dev/null; then
    echo "port $port is already in use; this script does not need a live node" >&2
    exit 2
  fi
done

echo "== Quay: signet mining cap + intelligence / mint-desk lab profiles =="
(cd "$repo/quay" && cargo test 'signet_ops|credit_union_mint_desk|general_profiles_refuse|shipped_profiles_do_not_list_mempool')

echo "== Mint: Liquid beachhead watch refuses sat credit =="
cargo test --manifest-path "$repo/mint/Cargo.toml" -p quay-mintd \
  --features alpha-liquid,alpha-rootstock,alpha-wbtc-eth \
  watch_refuses_sat_credit

echo "signet-ops-rehearsal: ok"