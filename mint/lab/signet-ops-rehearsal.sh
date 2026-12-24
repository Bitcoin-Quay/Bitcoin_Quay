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
for test_name in \
  signet_ops_lab_keeps_mainnet_zero_and_approves_signet_bitaxe \
  signet_ops_lab_lists_intelligence_not_mint_explorer \
  credit_union_mint_desk_compliance_decides_mint_explorer \
  general_profiles_refuse_mint_explorer_at_load \
  shipped_profiles_do_not_list_mempool_overlay_connectors
do
  (cd "$repo/quay" && cargo test "$test_name" -- --exact)
done

echo "== Mint: Liquid beachhead watch refuses sat credit =="
cargo test --manifest-path "$repo/mint/Cargo.toml" -p quay-mintd \
  --features alpha-liquid,alpha-rootstock,alpha-wbtc-eth \
  watch_refuses_sat

echo "signet-ops-rehearsal: ok"