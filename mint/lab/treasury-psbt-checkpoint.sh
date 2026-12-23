#!/usr/bin/env bash
# Examiner playbook: PSBT till sweep through vault-gate after psbt-multisig enrollment.
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo="$(cd "$here/../.." && pwd)"

for port in 18443 18444; do
  if (exec 3<>"/dev/tcp/127.0.0.1/$port") 2>/dev/null; then
    echo "port $port is already in use; this loopback script does not need a live node" >&2
    exit 2
  fi
done

output="$(
  cargo test --manifest-path "$repo/mint/Cargo.toml" -p mint-lab \
    --test treasury treasury_psbt_checkpoint_examiner -- --exact --nocapture 2>&1
)"
echo "$output"
echo "$output" | grep -q 'treasury-psbt-checkpoint=ok'
echo "treasury PSBT checkpoint passed" >&2