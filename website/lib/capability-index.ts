import { QUAY_REPO_URL } from "@/lib/copy";
import type { CapabilityTier } from "@/lib/i18n/types";

export type { CapabilityTier };

export function githubRepoPath(repoPath: string): string {
  return `${QUAY_REPO_URL}/blob/main/${repoPath}`;
}

/** Static profile rows aligned with `quay/profiles/*.toml` (regtest/signet lab surfaces). */
export type ProfileQuickRow = {
  profileFile: string;
  mintDoors: boolean;
  notableConnectors: string;
  network: string;
};

export const PROFILE_QUICK_REFERENCE: readonly ProfileQuickRow[] = [
  {
    profileFile: "credit-union.toml",
    mintDoors: false,
    notableConnectors:
      "core-query, sanctions-vendor, processor-decision, mining-device",
    network: "Signet / regtest mining; no mainnet mint",
  },
  {
    profileFile: "soc-crosswalk.toml",
    mintDoors: false,
    notableConnectors: "core-query, governance connectors",
    network: "Signet / regtest",
  },
  {
    profileFile: "credit-union-mint.toml",
    mintDoors: true,
    notableConnectors: "cdk-mint, ldk-lightning, mint-auditor paths",
    network: "Regtest and signet only",
  },
  {
    profileFile: "credit-union-mint-desk.toml",
    mintDoors: true,
    notableConnectors: "mint desk + examiner console",
    network: "Regtest and signet only",
  },
  {
    profileFile: "credit-union-mint-byow.toml",
    mintDoors: true,
    notableConnectors: "zeus-ln, lnurl-gateway, settlement-mint join",
    network: "Regtest and signet only",
  },
  {
    profileFile: "credit-union-mint-treasury.toml",
    mintDoors: true,
    notableConnectors: "psbt-multisig, vault_psbt_sweep, till_sweep",
    network: "Regtest and signet only",
  },
  {
    profileFile: "credit-union-signet-ops.toml",
    mintDoors: false,
    notableConnectors: "mempool-space, anti-fraud-circle, mining harbor",
    network: "Signet ops lab",
  },
] as const;

export const REPO_DOC_PATHS = {
  quay: "QUAY.md",
  connectors: "quay/CONNECTORS.md",
  mempool: "quay/MEMPOOL.md",
  mintReadme: "mint/README.md",
  byowPlan: "docs/plans/byow-inbound-integration.md",
  regtestE2e: "mint/lab/regtest-e2e.sh",
  profilesDir: "quay/profiles",
} as const;