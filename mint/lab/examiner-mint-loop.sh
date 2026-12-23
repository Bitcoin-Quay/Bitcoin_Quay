#!/usr/bin/env bash
# Examiner playbook: one enclosed receive, then core-query reconciliation.
#
#   ./mint/lab/examiner-mint-loop.sh              # match fixture, exit 0
#   ./mint/lab/examiner-mint-loop.sh mismatch     # mismatch fixture, exit non-zero
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo="$(cd "$here/../.." && pwd)"
match_fixture="$repo/mint/fixtures/core-query/totals.match.json"
mismatch_fixture="$repo/mint/fixtures/core-query/totals.mismatch.json"

for port in 18443 18444; do
  if (exec 3<>"/dev/tcp/127.0.0.1/$port") 2>/dev/null; then
    echo "port $port is already in use; this loopback script does not need a live node" >&2
    exit 2
  fi
done

mode="${1:-match}"
case "$mode" in
  match)
    export QUAY_CORE_TOTALS="$match_fixture"
    output="$(
      cargo test --manifest-path "$repo/mint/Cargo.toml" -p mint-lab \
        --test examiner_loop scripted_examiner_mint_loop_export -- --exact --nocapture 2>&1
    )"
    echo "$output"
    echo "$output" | grep -q 'examiner-export='
    ;;
  mismatch)
    output="$(
      cargo test --manifest-path "$repo/mint/Cargo.toml" -p mint-lab \
        --test examiner_loop examiner_loop_mismatch_fixture_surfaces_core_total_mismatch \
        -- --exact --nocapture 2>&1
    )"
    echo "$output"
    echo "$output" | grep -q 'finding=core_total_mismatch'
    echo "core_total_mismatch (expected for totals.mismatch.json)" >&2
    exit 3
    ;;
  *)
    echo "usage: $0 [match|mismatch]" >&2
    exit 2
    ;;
esac