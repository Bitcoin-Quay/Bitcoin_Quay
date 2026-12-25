export type EcosystemListingStatus =
  | "pre-alpha"
  | "alpha"
  | "evaluation"
  | "production";

export type EcosystemCategoryId =
  | "mint-and-core"
  | "member-wallets"
  | "settlement-desks"
  | "treasury-vaults"
  | "post-quantum"
  | "intelligence"
  | "node-and-mining"
  | "sidechain-beachheads"
  | "stablecoins";

export type EcosystemCategory = {
  id: EcosystemCategoryId;
  heading: string;
  note: string;
};

export type EcosystemListing = {
  id: string;
  name: string;
  tagline: string;
  status: EcosystemListingStatus;
  category: EcosystemCategoryId;
  githubUrl?: string;
  websiteUrl?: string;
  docsUrl?: string;
  license: string;
  quayFit: string;
  note?: string;
};

/** Control-design lanes in scan order (headings are English-only, like listing copy). */
export const ECOSYSTEM_CATEGORIES: readonly EcosystemCategory[] = [
  {
    id: "mint-and-core",
    heading: "Mint and core banking",
    note: "The institution’s internal ledger and its link to core banking.",
  },
  {
    id: "member-wallets",
    heading: "Member wallets",
    note: "These planned payment options let members keep their wallet keys on their own devices.",
  },
  {
    id: "settlement-desks",
    heading: "Settlement",
    note: "The software that creates the invoice a member pays.",
  },
  {
    id: "treasury-vaults",
    heading: "Treasury vaults",
    note: "For the institution’s own reserves. Three of these are research designs for reserves meant to withstand a future quantum attack.",
  },
  {
    id: "post-quantum",
    heading: "Post-quantum proposals",
    note: "Draft changes to Bitcoin that Quay is tracking. None is active, and none can hold or move funds. An institution can record, with two approvals, which proposals it tracks.",
  },
  {
    id: "intelligence",
    heading: "Monitoring",
    note: "Watch-only tools the institution would run privately.",
  },
  {
    id: "node-and-mining",
    heading: "Node and mining",
    note: "Node modules and small-scale mining.",
  },
  {
    id: "sidechain-beachheads",
    heading: "Bitcoin on other chains",
    note:
      "Some members hold coins on other blockchains. They convert those coins into a bitcoin token on the same chain, such as WBTC on Ethereum, before sending anything to the credit union. The credit union’s gateway accepts only bitcoin tokens: it checks that each token is genuine, covers the network fees and brings the bitcoin into the mint at the credit union’s rates. Each gateway stays off until the credit union’s profile turns it on, and Quay tracks these balances separately from native bitcoin until they are exchanged. A credit union may keep some tokens to do business on those chains, but its holdings at rest are bitcoin.",
  },
  {
    id: "stablecoins",
    heading: "Stablecoins",
    note: "Planned. Stablecoins are dollar tokens, so Quay would keep them in their own balance, separate from bitcoin. Gateways would accept bitcoin tokens and a small number of vetted stablecoins. No other coins.",
  },
] as const;

/** Curated repos and sites that interoperate with Quay — not the integration allowlist. */
export const ECOSYSTEM_LISTINGS: readonly EcosystemListing[] = [
  {
    id: "quay-enclosed-mint",
    category: "mint-and-core",
    name: "Quay lab mint",
    tagline:
      "A Cashu mint for testing an institution’s internal ledger on regtest and signet. In the proposed setup, members would see their balances in their usual banking app.",
    status: "pre-alpha",
    githubUrl: "https://github.com/Bitcoin-Quay/Bitcoin_Quay/tree/main/mint",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/mint/README.md",
    license: "MIT",
    quayFit:
      "Quay links each quote to a request and records two-person approval for treasury transfers, vault refills, key rotation and changes to issuance.",
    note:
      "The lab uses test keys on regtest and signet only.",
  },
  {
    id: "galoy",
    category: "mint-and-core",
    name: "Galoy",
    tagline:
      "Banking software that can provide a summary report for checking the mint’s books.",
    status: "evaluation",
    githubUrl: "https://github.com/GaloyMoney",
    websiteUrl: "https://galoy.io",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/CONNECTORS.md",
    license: "Proprietary core; Apache-2.0 / MPL-2.0 public stack",
    quayFit:
      "Quay can compare totals from a read-only report with the mint’s records. The report contains no member identifiers.",
    note:
      "Galoy’s certifications apply to Galoy alone.",
  },
  {
    id: "zeus-ln",
    category: "member-wallets",
    name: "ZEUS Wallet",
    tagline:
      "An open-source wallet for Bitcoin and Lightning.",
    status: "pre-alpha",
    githubUrl: "https://github.com/ZeusLN/zeus",
    websiteUrl: "https://zeusln.com",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/CONNECTORS.md",
    license: "AGPL-3.0-or-later",
    quayFit:
      "Members pay the credit union’s Lightning invoices directly from ZEUS.",
  },
  {
    id: "blixt-ln",
    category: "member-wallets",
    name: "Blixt Wallet",
    tagline:
      "A self-custodial Lightning wallet with a built-in node.",
    status: "pre-alpha",
    githubUrl: "https://github.com/hsjoberg/blixt-wallet",
    websiteUrl: "https://blixtwallet.github.io",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/CONNECTORS.md",
    license: "MIT",
    quayFit:
      "Members could pay an invoice or use an LNURL payment link.",
    note:
      "Blixt runs LND on the member’s device.",
  },
  {
    id: "alby",
    category: "member-wallets",
    name: "Alby Hub",
    tagline:
      "A Lightning hub for members who manage their own keys.",
    status: "pre-alpha",
    githubUrl: "https://github.com/getAlby/hub",
    websiteUrl: "https://getalby.com",
    docsUrl: "https://guides.getalby.com/user-guide/alby-hub",
    license: "Apache-2.0",
    quayFit:
      "Members pay invoices or LNURL payment links directly from their own hub.",
  },
  {
    id: "phoenix",
    category: "member-wallets",
    name: "Phoenix",
    tagline:
      "A self-custodial Lightning wallet from ACINQ.",
    status: "pre-alpha",
    githubUrl: "https://github.com/ACINQ/phoenix",
    websiteUrl: "https://phoenix.acinq.co",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/CONNECTORS.md",
    license: "Apache-2.0",
    quayFit:
      "Members could pay invoices or use LNURL payment links.",
    note:
      "The payment record could identify ACINQ as the last routing service while omitting the member’s identity.",
  },
  {
    id: "eclair-mobile",
    category: "member-wallets",
    name: "Eclair Mobile",
    tagline:
      "An older Android Lightning wallet from ACINQ.",
    status: "pre-alpha",
    githubUrl: "https://github.com/ACINQ/eclair-mobile",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/CONNECTORS.md",
    license: "Apache-2.0",
    quayFit:
      "The proposed support for existing users covers Lightning invoices only.",
    note:
      "ACINQ has archived this project. The wallet has reached end of life.",
  },
  {
    id: "nwc-lightning",
    category: "member-wallets",
    name: "Other wallets with Nostr Wallet Connect",
    tagline:
      "Nostr Wallet Connect (NWC) lets compatible wallets pay Lightning invoices.",
    status: "pre-alpha",
    websiteUrl: "https://docs.nwc.dev",
    docsUrl: "https://nips.nostr.com/47",
    license: "Public domain (NIP-47)",
    quayFit:
      "Members would choose this option explicitly and keep the wallet connection string outside Quay.",
    note:
      "Quay would never switch to NWC automatically.",
  },
  {
    id: "breez-sdk",
    category: "member-wallets",
    name: "Breez SDK (Spark)",
    tagline:
      "A toolkit for building a credit union’s own Lightning app using Spark.",
    status: "pre-alpha",
    githubUrl: "https://github.com/breez/spark-sdk",
    websiteUrl: "https://sdk-doc-spark.breez.technology",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/CONNECTORS.md",
    license: "MIT",
    quayFit:
      "The proposed app would keep signing keys on the member’s device.",
  },
  {
    id: "seedsigner",
    category: "member-wallets",
    name: "SeedSigner",
    tagline:
      "An air-gapped hardware signer for on-chain Bitcoin payments.",
    status: "pre-alpha",
    githubUrl: "https://github.com/SeedSigner/seedsigner",
    websiteUrl: "https://seedsigner.com",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/CONNECTORS.md",
    license: "MIT",
    quayFit:
      "Members could sign payments to the credit union offline without sharing their keys.",
    note:
      "The proposed design rejects brain-wallet passphrases. Keep recovery phrases private.",
  },
  {
    id: "address-watch",
    category: "member-wallets",
    name: "Address watch",
    tagline:
      "A way to check incoming Bitcoin payments using public information.",
    status: "pre-alpha",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/CONNECTORS.md",
    license: "Part of Quay",
    quayFit:
      "The proposed tool would watch a public address and check each payment before the banking system credits the member.",
    note:
      "It would use a public address or descriptor, with private keys kept offline or in the sender’s wallet.",
  },
  {
    id: "settlement-btcpay",
    category: "settlement-desks",
    name: "BTCPay Server",
    tagline:
      "A payment server that can issue invoices for a store.",
    status: "pre-alpha",
    githubUrl: "https://github.com/btcpayserver/btcpayserver",
    websiteUrl: "https://docs.btcpayserver.org",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/CONNECTORS.md",
    license: "MIT",
    quayFit:
      "The proposed connection would link each invoice to one operation and record payment notifications.",
    note: "The operator would keep the keys on its own server.",
  },
  {
    id: "settlement-lnd",
    category: "settlement-desks",
    name: "LND",
    tagline:
      "A Lightning node the credit union runs itself.",
    status: "pre-alpha",
    websiteUrl: "https://docs.lightning.engineering",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/CONNECTORS.md",
    license: "MIT (LND)",
    quayFit:
      "The proposed connection would let the credit union issue Lightning invoices through LND.",
    note: "The credit union would review payment channels separately from member wallets.",
  },
  {
    id: "settlement-cln",
    category: "settlement-desks",
    name: "Core Lightning",
    tagline:
      "Software for running a Lightning node at the credit union.",
    status: "pre-alpha",
    websiteUrl: "https://docs.corelightning.org",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/CONNECTORS.md",
    license: "MIT",
    quayFit: "Each invoice carries the operation ID, so staff can trace it back to the original request.",
  },
  {
    id: "settlement-galoy",
    category: "settlement-desks",
    name: "Galoy invoices",
    tagline:
      "An option under consideration for issuing Lightning invoices through Galoy.",
    status: "pre-alpha",
    githubUrl: "https://github.com/GaloyMoney",
    websiteUrl: "https://galoy.io",
    docsUrl: "https://dev.blink.sv",
    license: "Mixed (see Galoy repos)",
    quayFit:
      "Support would depend on the credit union’s Galoy setup.",
    note:
      "The existing read-only totals report cannot issue invoices.",
  },
  {
    id: "lnurl-gateway",
    category: "settlement-desks",
    name: "LNURL gateway",
    tagline:
      "A way to open a Lightning invoice from a payment link.",
    status: "pre-alpha",
    githubUrl: "https://github.com/lnurl/luds",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/CONNECTORS.md",
    license: "Community specs (LUDs)",
    quayFit:
      "Each payment gets its own Lightning Address link for the exact invoice amount.",
  },
  {
    id: "pqsb-vault",
    category: "treasury-vaults",
    name: "Espresso PQSB",
    tagline:
      "Experimental one-time locks for Bitcoin reserves from Espresso Systems.",
    status: "pre-alpha",
    githubUrl: "https://github.com/EspressoSystems/pqsb",
    websiteUrl: "https://www.espressosys.com",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/CONNECTORS.md",
    license: "MIT",
    quayFit:
      "The proposed design would require two approvals to move reserves to the next unused lock.",
    note:
      "Unaudited research. Spending is disabled.",
  },
  {
    id: "pqb-vault",
    category: "treasury-vaults",
    name: "Fireblocks PQB",
    tagline:
      "Experimental one-time locks for Bitcoin reserves from Fireblocks, designed to work under today’s Bitcoin rules.",
    status: "pre-alpha",
    githubUrl: "https://github.com/fireblocks-labs/pqb",
    websiteUrl: "https://www.fireblocks.com/blog/post-quantum-bitcoin-pqb-launch",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/CONNECTORS.md",
    license: "MIT",
    quayFit:
      "Planned. Nothing is connected yet.",
    note:
      "Unaudited research. Most Bitcoin nodes would not relay these transactions today.",
  },
  {
    id: "qsb-vault",
    category: "treasury-vaults",
    name: "StarkWare QSB",
    tagline:
      "Experimental research into quantum-resistant Bitcoin transactions that need no change to Bitcoin’s rules.",
    status: "pre-alpha",
    githubUrl: "https://github.com/avihu28/Quantum-Safe-Bitcoin-Transactions",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/CONNECTORS.md",
    license: "MIT (GPU headers GPL-3.0)",
    quayFit:
      "Planned. Nothing is connected yet.",
    note:
      "Unaudited work in progress. Most Bitcoin nodes would not relay these transactions today.",
  },
  {
    id: "psbt-multisig",
    category: "treasury-vaults",
    name: "Treasury multisig",
    tagline:
      "Sparrow and Specter help coordinate Bitcoin transactions that need several signatures.",
    status: "pre-alpha",
    websiteUrl: "https://sparrowwallet.com/docs",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/CONNECTORS.md",
    license: "Coordinator apps (varies)",
    quayFit:
      "The planned connection would require two people in Quay to approve a transfer to a named destination.",
    note: "The treasury team would collect signatures separately in Sparrow or Specter.",
  },
  {
    id: "p2mr-watch",
    category: "post-quantum",
    name: "BIP 360 (P2MR)",
    tagline:
      "A draft Bitcoin address type that keeps public keys off the chain until coins are spent.",
    status: "evaluation",
    docsUrl:
      "https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki",
    license: "BSD-3-Clause",
    quayFit:
      "Tracked for reference only.",
    note:
      "Draft only. It would need a Bitcoin soft fork, and it does not add a post-quantum signature.",
  },
  {
    id: "shrincs-watch",
    category: "post-quantum",
    name: "BIP 363 (SHRINCS)",
    tagline:
      "A draft hash-based signature scheme for Bitcoin from Blockstream Research.",
    status: "evaluation",
    docsUrl:
      "https://github.com/bitcoin/bips/pull/2407",
    license: "BIP draft",
    quayFit:
      "Tracked for reference only.",
    note:
      "Draft only. Bitcoin would need further changes before anyone could use it.",
  },
  {
    id: "waystone-watch",
    category: "post-quantum",
    name: "Waystone",
    tagline:
      "A 2026 proposal to upgrade Bitcoin’s cryptography, with optional SHRINCS and P-521 signatures.",
    status: "evaluation",
    docsUrl:
      "https://delvingbitcoin.org/t/waystone-bitcoin-cryptography-upgrade-proposal/3789",
    license: "Design discussion",
    quayFit:
      "Tracked for reference only. Quay does not favor it over Hashstone.",
    note:
      "Discussion only. Only a spending path that requires SHRINCS would be post-quantum; P-521 alone is not.",
  },
  {
    id: "hashstone-watch",
    category: "post-quantum",
    name: "Hashstone",
    tagline:
      "An alternative 2026 proposal that keeps today’s signatures available alongside optional SHRINCS and P-521.",
    status: "evaluation",
    docsUrl:
      "https://delvingbitcoin.org/t/hashstone-hashcover-p-521/3835",
    license: "Design discussion",
    quayFit:
      "Tracked for reference only. Quay does not favor it over Waystone.",
    note:
      "Discussion only. Only a spending path that requires SHRINCS would be post-quantum; P-521 alone is not.",
  },
  {
    id: "mempool-overlay",
    category: "intelligence",
    name: "Private transaction monitoring",
    tagline:
      "A proposed way for several tools to check unconfirmed transactions on the institution’s own server.",
    status: "pre-alpha",
    githubUrl: "https://github.com/Bitcoin-Quay/Bitcoin_Quay/tree/main/quay",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/MEMPOOL.md",
    license: "MIT",
    quayFit:
      "The shared service would exclude mint, vault and mining addresses.",
    note:
      "Only confirmed transactions would count toward audited balances.",
  },
  {
    id: "mempool-space",
    category: "intelligence",
    name: "Mempool (self-hosted explorer)",
    tagline:
      "An open-source explorer for Bitcoin blocks and unconfirmed transactions.",
    status: "pre-alpha",
    githubUrl: "https://github.com/mempool/mempool",
    websiteUrl: "https://mempool.space",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/MEMPOOL.md",
    license: "AGPL-3.0-or-later",
    quayFit:
      "The planned connection would let staff inspect activity privately, apart from the mint’s own explorer.",
    note:
      "The institution would run its own private Bitcoin explorer, so its addresses and transaction lookups never reach public block explorers.",
  },
  {
    id: "anti-fraud-circle",
    category: "intelligence",
    name: "Anti-Fraud Circle",
    tagline:
      "Institutions and miners can opt in to test how they would respond to a suspected unauthorized spend of registered bitcoin.",
    status: "pre-alpha",
    githubUrl: "https://github.com/Bitcoin-Quay/anti-fraud-circle",
    docsUrl:
      "https://github.com/Bitcoin-Quay/anti-fraud-circle/blob/main/docs/TESTING.md",
    license: "MIT OR Apache-2.0",
    quayFit:
      "In the demo, an institution can send an alert with a proposed recovery transaction. The miner’s software attempts to broadcast that transaction and give it priority on its own node. The planned Quay connection would exclude mint and vault addresses.",
    note:
      "Experimental. Regtest and signet only. No insurance or guarantee of recovery.",
  },
  {
    id: "blvm-selective-sync",
    category: "node-and-mining",
    name: "BLVM Selective Sync",
    tagline:
      "Operators choose which data the node stores and shares with peers.",
    status: "production",
    githubUrl: "https://github.com/BTCDecoded/blvm-selective-sync",
    websiteUrl: "https://btcdecoded.org",
    docsUrl:
      "https://github.com/BTCDecoded/blvm-selective-sync/blob/main/docs/DESIGN.md",
    license: "MIT",
    quayFit:
      "The module lets an institution limit local storage without changing the node’s core code.",
  },
  {
    id: "mining-harbor",
    category: "node-and-mining",
    name: "Small-scale mining",
    tagline:
      "A way to try small miners such as Bitaxe with two-person approval for each device.",
    status: "alpha",
    githubUrl: "https://github.com/Bitcoin-Quay/Bitcoin_Quay/tree/main/quay",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/MINING.md",
    license: "MIT",
    quayFit:
      "Quay limits device counts by network. Operators configure their pool connection separately, using options such as Commons Pool or DATUM.",
    note:
      "The credit union profile defaults to zero mainnet Bitaxe devices. The lab uses Commons Pool on signet.",
  },
  {
    id: "liquid-beachhead",
    category: "sidechain-beachheads",
    name: "Liquid (L-BTC)",
    tagline:
      "L-BTC is the bitcoin-denominated asset on the Liquid sidechain. Its peg relies on the Liquid Federation.",
    status: "pre-alpha",
    websiteUrl: "https://docs.liquid.net",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/CONNECTORS.md",
    license: "Elements / Liquid ecosystem",
    quayFit:
      "L-BTC sent to the credit union through this optional gateway would be exchanged for native bitcoin and held in the credit union’s vault. Until then, Quay tracks L-BTC separately.",
    note:
      "Incoming L-BTC payments are off until the credit union’s profile turns them on.",
  },
  {
    id: "rootstock-beachhead",
    category: "sidechain-beachheads",
    name: "Rootstock (rBTC)",
    tagline:
      "Rootstock is a Bitcoin sidechain. The peg between rBTC and bitcoin relies on the PowPeg federation.",
    status: "pre-alpha",
    websiteUrl: "https://rootstock.io/",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/CONNECTORS.md",
    license: "Rootstock ecosystem (varies)",
    quayFit:
      "The credit union exchanges rBTC it receives through this optional gateway for native bitcoin and holds that bitcoin in its vault. Until the exchange, Quay tracks rBTC separately.",
    note:
      "The gateway accepts rBTC only. Members convert any other Rootstock tokens to rBTC in their own wallets first.",
  },
  {
    id: "wbtc-eth-beachhead",
    category: "sidechain-beachheads",
    name: "Wrapped Bitcoin (WBTC)",
    tagline:
      "WBTC is a token on Ethereum backed by bitcoin held by custodians.",
    status: "pre-alpha",
    websiteUrl: "https://wbtc.network/",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/CONNECTORS.md",
    license: "WBTC ecosystem (varies)",
    quayFit:
      "The credit union exchanges WBTC it receives through this optional gateway for native bitcoin and holds that bitcoin in its vault. Until the exchange, Quay tracks WBTC separately.",
    note:
      "The gateway accepts WBTC only, never ETH or other Ethereum tokens. Members convert other tokens to WBTC in their own wallets, and the credit union checks that the WBTC is genuine.",
  },
  {
    id: "ark-beachhead",
    category: "sidechain-beachheads",
    name: "Ark (planned)",
    tagline:
      "A proposed gateway for Ark payments.",
    status: "pre-alpha",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/CONNECTORS.md",
    license: "Ark ecosystem (varies)",
    quayFit:
      "The connection stays off until the rules for receiving Ark payments are in place.",
    note:
      "Quay would track Ark balances separately.",
  },
  {
    id: "stablecoin-gateways",
    category: "stablecoins",
    name: "Stablecoin gateways (planned)",
    tagline:
      "Dollar-backed tokens that many members already use. Each stablecoin depends on its issuer’s reserves and its issuer’s ability to freeze tokens.",
    status: "pre-alpha",
    docsUrl:
      "https://github.com/Bitcoin-Quay/Bitcoin_Quay/blob/main/quay/CONNECTORS.md",
    license: "Varies by issuer",
    quayFit:
      "The credit union would accept a short list of vetted stablecoins and keep them in their own dollar balance, never counted as bitcoin.",
    note:
      "Tokenized deposits from banks may follow the same pattern later. Nothing is connected yet.",
  },
] as const;

export function groupEcosystemListings(
  listings: readonly EcosystemListing[],
): { category: EcosystemCategory; listings: EcosystemListing[] }[] {
  return ECOSYSTEM_CATEGORIES.map((category) => ({
    category,
    listings: listings.filter((listing) => listing.category === category.id),
  })).filter((group) => group.listings.length > 0);
}

/** Flat catalog order: lane scan order, then row order within each lane. */
export function ecosystemListingsInLaneOrder(
  listings: readonly EcosystemListing[] = ECOSYSTEM_LISTINGS,
): EcosystemListing[] {
  return groupEcosystemListings(listings).flatMap((group) => group.listings);
}