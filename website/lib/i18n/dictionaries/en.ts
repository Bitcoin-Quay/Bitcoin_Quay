import type { SiteDictionary } from "@/lib/i18n/types";
import {
  BREAKDOWN_FAQS,
  CAPABILITIES_FAQS,
  ECOSYSTEM_FAQS,
  GLOSSARY_TERMS,
  HOME_CONTENT,
  INDUSTRIES,
  INDUSTRIES_FAQS,
  NON_CERTIFICATION_NOTICE,
  OUT_OF_SCOPE,
  PROJECT_FAQS,
  REPO_MAP,
  SHARED_CONTROLS,
} from "@/lib/i18n/english-source";
import { DESCRIPTION, SITE_TAGLINE } from "@/lib/copy";

export const enDictionary: SiteDictionary = {
  locale: "en",
  siteTagline: SITE_TAGLINE,
  description: DESCRIPTION,
  nonCertificationNotice: NON_CERTIFICATION_NOTICE,
  difficultyLabels: {
    First: "First",
    Moderate: "Moderate",
    High: "High",
    "Very High": "Very High",
  },
  shell: {
    skipLink: "Skip to main content",
    wordmarkBitcoin: "BITCOIN",
    wordmarkQuay: "QUAY",
    nav: {
      home: "Home",
      industries: "Industries",
      project: "Project",
      capabilities: "Capabilities",
      ecosystem: "Ecosystem",
      breakdown: "Breakdown",
      contact: "Contact",
    },
    footBrand:
      "Built on BTCDecoded/blvm with consensus code unchanged. Licensed under MIT. Source available on GitHub.",
    footNotice: NON_CERTIFICATION_NOTICE,
    footLinks: {
      industries: "Industries",
      project: "Project",
      capabilities: "Capabilities",
      ecosystem: "Ecosystem",
      breakdown: "Breakdown",
      contact: "Contact",
      commons: "The Bitcoin Commons",
      sitemap: "Sitemap",
      llms: "LLM Summary",
    },
  },
  switcher: {
    heroAriaLabel: "Site language editions",
    heroLabel: "13 languages",
    headerAriaLabel: "Choose language",
    headerMenuId: "header-lang-menu",
    footerAriaLabel: "Language directory",
  },
  breadcrumbs: {
    ariaLabel: "Breadcrumb",
    home: "Home",
  },
  faqSection: {
    kicker: "Questions and answers",
    defaultHeading: "Common questions",
    defaultIntro:
      "Questions about how Quay’s controls work.",
  },
  routes: {
    home: {
      key: "home",
      path: "/",
      navLabel: "Home",
      title: "Bitcoin Quay | Run your own Bitcoin node",
      ogTitle:
        "Run your own Bitcoin node. Show how it’s run.",
      description: DESCRIPTION,
      keywords: [
        "Bitcoin Quay",
        "sovereign Bitcoin compliance",
        "open-source Bitcoin governance",
        "Bitcoin behind institutional walls",
        "BLVM compliance fork",
        "Bitcoin Commons fork",
        "credit union Bitcoin node",
        "CDFI Bitcoin infrastructure",
        "dual-control Bitcoin approvals",
      ],
      sitemapPriority: 1.0,
      changeFrequency: "weekly",
    },
    industries: {
      key: "industries",
      path: "/industries",
      navLabel: "Industries",
      title: "Industries & Frameworks",
      ogTitle: "How Bitcoin Quay’s controls apply across nine sectors",
      description:
        "See how Bitcoin Quay maps proposed controls to industry frameworks, starting with credit unions and CDFIs.",
      keywords: [
        "credit unions",
        "CDFIs",
        "Bitcoin node controls",
        "NCUA",
        "FFIEC",
      ],
      sitemapPriority: 0.9,
      changeFrequency: "monthly",
    },
    project: {
      key: "project",
      path: "/project",
      navLabel: "Project",
      title: "The Project",
      ogTitle: "Why Bitcoin Quay publishes its code and tests",
      description:
        "Why regulated Bitcoin controls should be open source, how the Bitcoin Quay repository tracks BTCDecoded/blvm under the MIT license, and how to contribute on GitHub.",
      keywords: [
        "Bitcoin Quay",
        "BLVM",
        "Rust",
        "Bitcoin Commons",
        "open-source compliance tools",
      ],
      sitemapPriority: 0.85,
      changeFrequency: "monthly",
    },
    capabilities: {
      key: "capabilities",
      path: "/capabilities",
      navLabel: "Capabilities",
      title: "Platform capabilities",
      ogTitle: "What Quay profiles and lab surfaces provide today",
      description:
        "Capability index for Bitcoin Quay: shipped governance profiles, regtest and signet mint labs, inbound Lightning, treasury PSBT, and signet ops—with links to repo docs.",
      keywords: [
        "Bitcoin Quay capabilities",
        "credit union mint lab",
        "Quay profiles",
        "integration allowlist",
        "regtest signet mint",
      ],
      sitemapPriority: 0.85,
      changeFrequency: "monthly",
    },
    ecosystem: {
      key: "ecosystem",
      path: "/ecosystem",
      navLabel: "Ecosystem",
      title: "Ecosystem",
      ogTitle: "Bitcoin wallets, node tools and other projects alongside Quay",
      description:
        "Explore Bitcoin wallets, Lightning tools and vaults under consideration for Quay. A listing is neither an endorsement nor an active connection.",
      keywords: [
        "Bitcoin Quay",
        "Lightning wallets",
        "Bitcoin vaults",
        "BLVM",
        "Galoy",
      ],
      sitemapPriority: 0.75,
      changeFrequency: "monthly",
    },
    breakdown: {
      key: "breakdown",
      path: "/breakdown",
      navLabel: "Breakdown",
      title: "Full breakdown",
      ogTitle: "How Bitcoin Quay’s node, profiles and apps work together",
      description:
        "Explore Quay’s architecture, compare proposed industry controls with audit frameworks and see what examiners can review.",
      keywords: [
        "Bitcoin Quay",
        "BLVM",
        "two-person approval",
        "audit logs",
        "industry profiles",
      ],
      sitemapPriority: 0.9,
      changeFrequency: "monthly",
    },
    contact: {
      key: "contact",
      path: "/contact",
      navLabel: "Contact",
      title: "Contact",
      ogTitle: "Contact Bitcoin Quay for updates or contributions",
      description:
        "Email Bitcoin Quay for credit union and CDFI release updates or institutional briefings. Contributors can find the project on GitHub.",
      keywords: [
        "Bitcoin Quay contact",
        "credit union release updates",
        "CDFI release updates",
        "Bitcoin Quay GitHub",
        "institutional briefing",
      ],
      sitemapPriority: 0.6,
      changeFrequency: "monthly",
    },
  },
  constellation: {
    ariaLabel:
      "Planned rollout by sector, starting with credit unions and CDFIs",
    tag: "Rollout order",
    meta: "Credit unions first, eight sectors to follow",
    core: "BLVM + QUAY",
    firstTierLabel: "First profile",
  },
  lexicon: {
    sectionAriaLabel: "Dictionary entry for quay",
    kicker: "Etymology & meaning",
    headword: "quay",
    pronunciationCue: 'pronounced "kee" (rhymes with key)',
    partOfSpeech: "noun · maritime",
    originNote: "Old French kai · Celtic cai",
    senseMaritimeTag: "maritime",
    senseMaritime:
      "A landing along the water where boats tie up to load and unload.",
    senseInstitutionalTag: "Bitcoin Quay",
    senseInstitutional:
      "Where an institution connects to Bitcoin on its own hardware.",
    caption:
      "The open water is Bitcoin. The quay is the part your board and examiners can inspect.",
    institutionalDescription:
      "Where an institution connects to Bitcoin on its own hardware.",
  },
  home: {
    hero: {
      kicker: HOME_CONTENT.hero.kicker,
      title: HOME_CONTENT.hero.title,
      subtitle: HOME_CONTENT.hero.subtitle,
      catchphrase: HOME_CONTENT.hero.catchphrase,
      ctaUsersLabel: HOME_CONTENT.hero.ctaUsers.label,
      ctaContributorsLabel: HOME_CONTENT.hero.ctaContributors.label,
    },
    helloWorld: HOME_CONTENT.helloWorld,
    sneakPeek: {
      kicker: HOME_CONTENT.sneakPeek.kicker,
      heading: HOME_CONTENT.sneakPeek.heading,
      body: HOME_CONTENT.sneakPeek.body,
      ctaLabel: HOME_CONTENT.sneakPeek.ctaLabel,
    },
    deeperDive: {
      kicker: HOME_CONTENT.deeperDive.kicker,
      heading: HOME_CONTENT.deeperDive.heading,
      intro: HOME_CONTENT.deeperDive.intro,
      orderNote: HOME_CONTENT.deeperDive.orderNote,
      layers: HOME_CONTENT.deeperDive.layers,
      ctaLabel: HOME_CONTENT.deeperDive.ctaLabel,
    },
    commonsStrip: HOME_CONTENT.commonsStrip,
    contribute: {
      kicker: HOME_CONTENT.contribute.kicker,
      heading: HOME_CONTENT.contribute.heading,
      body: HOME_CONTENT.contribute.body,
      ctaInviteLabel: HOME_CONTENT.contribute.ctaInviteLabel,
      ctaProjectLabel: HOME_CONTENT.contribute.ctaProjectLabel,
    },
  },
  industriesPage: {
    kicker: "For institutions and risk teams",
    title: "How controls differ across nine sectors",
    lede:
      "Each industry profile describes which systems can connect to Quay and what evidence reviewers can inspect. We develop the profiles in a public repository.",
    sectorsHeading: "Planned rollout by sector",
    sectorsIntro:
      "We’re starting with credit unions and CDFIs. The remaining eight sectors follow in order of estimated regulatory and operational difficulty.",
    sampleControlsHeading: "Example controls",
    crosswalkHeading: "Relevant frameworks and guidance",
    difficultySuffix: "difficulty",
    faqHeading: "Questions about industry profiles",
    faqIntro:
      "How we choose sectors and what a reviewer can learn from a profile.",
    calloutTitle: "Follow the credit union rollout",
    calloutBody:
      "Get updates on the first profile or see how its proposed controls map to financial oversight frameworks.",
    calloutCuCta: "Get release updates",
    calloutBreakdownCta: "Read the full breakdown",
    breadcrumbCurrent: "Industries & Frameworks",
  },
  projectPage: {
    kicker: "For contributors",
    title: "Why compliance software belongs in the open.",
    lede:
      "Bitcoin works because anyone can verify the rules. Compliance controls around Bitcoin should work the same way: plain code that engineers, boards, and examiners can actually read and test.",
    reasonsHeading: "Why we publish the code",
    reasons: [
      {
        title: "No trust-me binaries",
        body:
          "If a compliance rule says a maker cannot approve their own change, anyone should be able to read the exact line of Rust and run the test that proves it.",
      },
      {
        title: "Review a change",
        body:
          "An auditor can use the public log format to reconstruct a change from the first request to the final decision.",
      },
      {
        title: "Controls other institutions can reuse",
        body:
          "A credit union and a hospital may both require a second person to approve a change. They can test the same approval code and set different rules for handling sensitive data.",
      },
    ],
    layoutHeading: "How the repository is laid out",
    layoutIntroBeforeLink: "Quay follows releases from",
    layoutIntroAfterLink:
      "and keeps its controls in separate directories to simplify node upgrades.",
    tablePath: "Path",
    tableRole: "Role",
    tableDetails: "What lives there",
    upstreamNote:
      "Quay follows upstream BLVM releases and leaves the consensus code unchanged.",
    contributeKicker: "Contribute",
    contributeTitle: "Help develop the first profile",
    contributeBody:
      "Bitcoin Quay is on GitHub under the MIT license. Read CONTRIBUTING.md and run the tests in quay/ before opening a pull request.",
    contributeAreasHeading: "Where to start",
    contributeAreas: [
      "Test whether the Rust code in quay/ rejects self-approval and records each decision correctly.",
      "Map a framework requirement to a testable control in quay/profiles/.",
      "Build a read-only export for examiners or an adapter for an approved connection.",
      "Document how to test a control against a regulatory requirement.",
    ],
    contributeInviteCta: "View on GitHub",
    contributeBreakdownCta: "Read the full technical breakdown",
    contributeEcosystemCta: "Browse ecosystem listings",
    securityHeading: "Security reporting",
    securityBodyBeforeContact:
      "Report vulnerabilities in Quay-authored code (quay/, mint/, or website/) privately via GitHub private vulnerability reporting or our",
    securityBodyAfterContact:
      "Consensus, P2P, or node bugs in upstream BLVM belong directly with",
    securityCommonsLink: "Bitcoin Commons Security",
    faqHeading: "Questions about the open-source project",
    faqIntro:
      "How Bitcoin Quay stays aligned with upstream Bitcoin Commons and how to contribute on GitHub.",
    breadcrumbCurrent: "The Project",
  },
  breakdownPage: {
    kicker: "Technical overview",
    title: "How the node, rules and apps work together",
    lede:
      "See which controls institutions share, what changes by sector and which frameworks we’re mapping them to.",
    archHeading: "1. The node, profiles and SDK",
    archIntro:
      "Institutions use the same approval process. They can change which connections they allow by choosing a different profile.",
    archFigureAria:
      "Three layers of Bitcoin Quay, from the BLVM node and Quay controls to industry profiles and applications",
    archSdkBadge: "Layer 3 · Apps",
    archSdkTitle: "Tools built with the SDK",
    archSdkChips: [
      "Operator console",
      "Payment provider selection",
      "Exam record export",
      "Approved connections",
    ],
    archSdkNote:
      "Apps use approved connections and leave private keys in the custody system.",
    archConnectorProfiles: "↑ reads rules and submits requests ↓",
    archProfilesBadge: "Layer 2 · Industry profiles",
    archProfilesTitle: "Profile settings (TOML)",
    archProfilesNote:
      "Sets allowed connections, masking rules and audit criteria. Quay rejects profiles that claim certification.",
    archConnectorNode: "↑ sets the rules for Quay ↓",
    archNodeBadge: "Layer 1 · Shared controls",
    archNodeTitle: "BLVM node and Quay process",
    archNodeChips: [
      "BLVM consensus rules",
      "Two-person approval",
      "Append-only log",
      "Connection checks",
      "Examiner export",
      "Blocked actions",
    ],
    archNodeNoteBefore: "BLVM’s consensus code comes from",
    archNodeNoteAfter:
      ". Quay runs separately and leaves that code unchanged.",
    archNodeCommonsLink: "The Bitcoin Commons",
    industriesHeading: "2. Industries by estimated difficulty",
    industriesIntro:
      "Credit unions and CDFIs come first. Our estimates for later sectors reflect data sensitivity, regulatory oversight and critical infrastructure requirements.",
    tableOrder: "Order",
    tableSector: "Sector",
    tableMeter: "Difficulty meter",
    tableStatus: "Status",
    tableWhy: "Why run a node",
    industriesTableCaption:
      "Nine regulated sectors targeted by Bitcoin Quay ranked by rollout order and difficulty",
    meterAriaTemplate: "Difficulty {score} out of 9",
    matrixHeading: "3. Frameworks and controls",
    matrixIntro:
      "A crosswalk links Quay’s controls to criteria an auditor can test. The table shows which mappings are underway and which are planned. An independent reviewer still needs to assess how the institution operates.",
    matrixTableCaption:
      "Control-design crosswalk targets across financial, privacy, public sector, and critical infrastructure frameworks",
    matrixColSector: "Sector",
    matrixColFinancial: "Financial / Audit",
    matrixColPrivacy: "Privacy / Data Boundary",
    matrixColPublic: "Public Sector / Defense",
    matrixColCritical: "Critical Infrastructure",
    controlsHeading: "4. Shared controls",
    controlsIntro:
      "These five controls apply across industry profiles.",
    controlsTableCaption:
      "Five node-level governance controls shared by every industry profile",
    controlsColName: "Control",
    controlsColDoes: "What the code enforces",
    controlsColMatters: "What examiners can check",
    outOfScopeHeading: "5. What Quay blocks",
    outOfScopeIntro:
      "Institutions use separate systems for custody and payment processing. Quay records the decisions that govern those systems.",
    glossaryKicker: "Key terms",
    glossaryHeading: "6. Glossary",
    glossaryIntro:
      "Definitions of the terms used in Quay’s code and settings.",
    faqHeading: "Technical questions",
    faqIntro:
      "How the node, profiles and SDK work in practice.",
    calloutTitle: "Help build or test Quay",
    calloutBody:
      "Contribute on GitHub or follow the first release for credit unions and CDFIs.",
    calloutInviteCta: "View on GitHub",
    calloutCuCta: "Get credit union release updates",
    calloutProjectCta: "Explore the project",
    capabilitiesIndexCta: "Browse the platform capability index",
    breadcrumbCurrent: "Full breakdown",
    techArticleHeadline: "How the node, rules and apps work together",
    techArticleProficiency: "Beginner",
    glossarySetName: "Bitcoin Quay glossary",
  },
  capabilitiesPage: {
    kicker: "Capability index",
    title: "Platform capabilities",
    lede:
      "What exists on the Quay control plane today: shipped governance profiles, examiner-runnable mint labs on regtest and signet, and reserved beachhead connectors. This is not a vendor catalog.",
    legendHeading: "How to read this page",
    legendIntro: "Each section is tagged by maturity on the fork:",
    legendItems: [
      {
        tier: "lab",
        body: "Named profile TOML under quay/profiles/ plus lab scripts examiners can run. Regtest or signet only for mint surfaces.",
      },
      {
        tier: "shipped",
        body: "Default credit-union or SOC crosswalk profiles without new beachhead connectors.",
      },
      {
        tier: "reserved",
        body: "Connector or destination named in the catalog but refused until the profile lists it and a sidecar exists.",
      },
    ],
    tierLabels: {
      lab: "Lab",
      shipped: "Shipped",
      reserved: "Reserved",
    },
    keysNote:
      "Private keys are allowed only inside mint/ on regtest or signet. quay/, website/, and console/ never hold keys.",
    profilesLabel: "Profiles",
    sections: [
      {
        id: "governance-evidence",
        tier: "shipped",
        title: "Governance and evidence",
        intro:
          "Dual control, hash-chained evidence, and totals-only core banking queries for examiner review.",
        bullets: [
          "Maker/checker approvals with self-approval blocked.",
          "Append-only evidence log and vendor decision IDs on integrations.",
          "Governance-only console path when the profile has no mint doors.",
        ],
        profiles: "credit-union.toml, soc-crosswalk.toml",
        docLinks: [{ label: "QUAY.md", path: "QUAY.md" }],
      },
      {
        id: "mint-examination",
        tier: "lab",
        title: "Mint and examination",
        intro:
          "Enclosed mint on regtest or signet with auditor tooling and vendor decision discipline.",
        bullets: [
          "credit-union-mint.toml and desk variant for examiner workflows.",
          "mint-auditor compares settlement totals with mint books.",
          "Lab regtest end-to-end script for repeatable exam runs.",
        ],
        profiles: "credit-union-mint.toml, credit-union-mint-desk.toml",
        examinerLine:
          "Examiners can run mint/lab/regtest-e2e.sh against the lab profile—no mainnet.",
        docLinks: [
          { label: "mint/README.md", path: "mint/README.md" },
          { label: "regtest-e2e.sh", path: "mint/lab/regtest-e2e.sh" },
        ],
      },
      {
        id: "inbound-lightning",
        tier: "lab",
        title: "Inbound Lightning and member reach",
        intro:
          "Bring-your-own Lightning wallet (ZEUS) plus LNURL gateway and settlement-mint join with quote binding.",
        bullets: [
          "zeus-ln and lnurl-gateway on credit-union-mint-byow.toml only.",
          "Shipped credit-union-mint.toml stays unchanged without BYOW connectors.",
          "Member app shows core rail balance; wallet stays on the member device.",
        ],
        profiles: "credit-union-mint-byow.toml",
        docLinks: [
          { label: "BYOW integration plan", path: "docs/plans/byow-inbound-integration.md" },
          { label: "CONNECTORS.md", path: "quay/CONNECTORS.md" },
        ],
        ecosystemNote: "See ZEUS and LNURL tools on the Ecosystem page",
      },
      {
        id: "treasury-vault",
        tier: "lab",
        title: "Treasury and vault PSBT",
        intro:
          "Till sweep discipline plus operator PSBT enrollment through external coordinators (Sparrow / Specter).",
        bullets: [
          "vault_psbt_sweep intents gated through psbt-multisig on the treasury lab profile.",
          "Coordinators run outside Quay; the gate checks PSBTs only.",
          "Shipped mint profile refuses psbt-multisig and PQSB spend paths.",
        ],
        profiles: "credit-union-mint-treasury.toml",
        docLinks: [
          { label: "CONNECTORS.md", path: "quay/CONNECTORS.md" },
          { label: "mint/README.md", path: "mint/README.md" },
        ],
      },
      {
        id: "monitoring-signet-ops",
        tier: "lab",
        title: "Monitoring and signet operations",
        intro:
          "Mining harbor plus mempool intelligence overlay rehearsed on signet before the shipped profile lists those connectors.",
        bullets: [
          "mempool-space and anti-fraud-circle on credit-union-signet-ops.toml.",
          "Shipped credit-union.toml omits the intelligence lane until a sidecar exists.",
          "mint-explorer rules apply on mint-desk profiles only.",
        ],
        profiles: "credit-union-signet-ops.toml",
        docLinks: [{ label: "MEMPOOL.md", path: "quay/MEMPOOL.md" }],
      },
      {
        id: "sidechain-beachheads",
        tier: "reserved",
        title: "Sidechain and beachhead gateways",
        intro:
          "Liquid, Ark, RSK, WBTC and related doors stay catalog-only—no sat credit until a profile and sidecar explicitly allow them.",
        bullets: [
          "Ecosystem beachhead category names tools under evaluation.",
          "Quay refuses spend or custody paths not listed on the active profile.",
          "Do not treat ecosystem status pills as authorization.",
        ],
        docLinks: [{ label: "CONNECTORS.md", path: "quay/CONNECTORS.md" }],
        ecosystemNote: "Browse beachhead evaluations on the Ecosystem page",
      },
    ],
    profileTableHeading: "Profiles quick reference",
    profileTableIntro:
      "Profile files live in quay/profiles/. Your institution approves connectors per profile—not per ecosystem card.",
    profileTableCaption: "Quay profile files, mint doors, and networks",
    profileColName: "Profile",
    profileColMint: "Mint doors",
    profileColConnectors: "Notable connectors",
    profileColNetwork: "Network",
    mintDoorsYes: "Yes",
    mintDoorsNo: "No",
    allProfilesLink: "All profiles on GitHub",
    profilesEnglishOnly:
      "Profile and connector names appear in English on all language editions.",
    linkBreakdown: "How it is architected (Breakdown)",
    linkEcosystem: "Third-party catalog (Ecosystem)",
    linkContact: "Contact",
    faqHeading: "Questions about capabilities",
    faqIntro:
      "How this index relates to ecosystem listings, lab profiles, and certification claims.",
    breadcrumbCurrent: "Capabilities",
  },
  ecosystemPage: {
    kicker: "Ecosystem",
    title: "Bitcoin tools and projects",
    lede:
      "Browse projects by what they do. Most Quay connections are still planned. Each card’s status shows where its Quay connection stands, not the project itself.",
    catalogHeading: "Directory",
    catalogIntro:
      "To suggest a project, open a pull request with its GitHub link, license, status and one sentence about how it would work with Quay.",
    allowlistNote:
      "A listing doesn’t endorse a project or enable a connection. Your institution’s profile determines which connections it can approve.",
    linkGitHub: "GitHub",
    linkWebsite: "Website",
    linkDocs: "Docs",
    labelLicense: "License",
    labelQuayFit: "How it fits Quay",
    statusLabels: {
      "pre-alpha": "Pre-Alpha",
      alpha: "Alpha",
      evaluation: "Evaluation",
      production: "Production",
    },
    breadcrumbCurrent: "Ecosystem",
    faqHeading: "Questions about connections",
    faqIntro:
      "How institutions approve connections and compare their records with the mint’s books.",
    listingsEnglishOnly:
      "Project listings appear in English on all language editions.",
  },
  contactPage: {
    kicker: "Contact",
    title: "Get in touch with Bitcoin Quay.",
    lede:
      "This site does not collect forms or store member data. Pick the email option that fits what you need. Your mail app will open with a ready subject line.",
    cuCardTitle: "Credit unions and CDFIs",
    cuCardBody:
      "Get release updates as we prepare the first profile for credit union testing.",
    cuCardCta: "Request release updates",
    contributorCardTitle: "Contributors",
    contributorCardBody:
      "Open pull requests on the public MIT repository or email if you want to discuss a control-design change before you start.",
    contributorCardCta: "View repository on GitHub",
    generalCardTitle: "Briefings & general questions",
    generalCardBody:
      "Questions about our open-source roadmap, industry crosswalks, or fork policy.",
    generalCardCta: "Email the team",
    breadcrumbCurrent: "Contact",
  },
  notFound: {
    title: "Harbor not found",
    body: "That page is not on this chart. Return to the main quay or choose another language edition.",
    homeCta: "Back to home",
  },
  industries: INDUSTRIES,
  sharedControls: SHARED_CONTROLS,
  outOfScope: OUT_OF_SCOPE,
  repoMap: REPO_MAP,
  faqs: {
    industries: INDUSTRIES_FAQS,
    project: PROJECT_FAQS,
    breakdown: BREAKDOWN_FAQS,
    ecosystem: ECOSYSTEM_FAQS,
    capabilities: CAPABILITIES_FAQS,
  },
  glossaryTerms: [
    {
      slug: "quay",
      term: "Quay",
      definition:
        "A landing along navigable water. In Bitcoin Quay, it’s where an institution connects to Bitcoin and manages how it runs its node.",
    },
    ...GLOSSARY_TERMS,
  ],
  mailto: {
    cuUpdates: {
      subject: "Bitcoin Quay release updates for credit unions and CDFIs",
      body:
        "Hello Bitcoin Quay team,\n\nI work at a credit union or CDFI and would like release updates.\n\nOrganization:\nRole:\n",
    },
    general: {
      subject: "Bitcoin Quay question or briefing request",
      body: "Hello Bitcoin Quay team,\n\n",
    },
  },
  ogCard: {
    badge: "MIT · BUILT ON BLVM",
    headline: "Verify Bitcoin transactions for yourself.",
    subheadline:
      "Open-source tools for running a Bitcoin node and documenting changes, starting with credit unions and CDFIs.",
    nonCertShort: "Control design only (not a certification)",
    footerLeft: "Bitcoin Quay · Control design only (not a certification)",
    domain: "bitcoinquay.com",
  },
  llms: {
    missionHeading: "About Bitcoin Quay",
    missionBody:
      "Bitcoin Quay helps credit unions and CDFIs run their own Bitcoin node and record who approved each change. It’s open source and built on the Bitcoin Commons BLVM node.",
    architectureHeading: "Modular architecture (Node, Profiles, SDK)",
    sectorsHeading: "Target industries in rollout order",
    pagesHeading: "Canonical pages",
    resourcesHeading: "Machine-readable resources",
    multilingualHeading: "Multilingual editions",
    doNotCiteHeading: "Do not cite as",
    doNotCiteItems: [
      "A SOC, PCI, NACHA, HIPAA, FERPA, FedRAMP, or CMMC certification",
      "A custodial wallet, key storage, or freeform send product",
      "A product that stores PANs or generates ACH files",
      "An ecosystem directory listing as an authorized profile connector or a shared ISO/SOC attestation with a named vendor",
    ],
    quayLexiconLine:
      'Quay (/kiː/, pronounced “key”) is a landing along the water. Bitcoin Quay helps institutions run their own Bitcoin node.',
  },
  jsonLd: {
    organizationKnowsAbout: [
      "Running a Bitcoin full node",
      "Built on the Bitcoin Commons BLVM node",
      "Credit union and CDFI Bitcoin compliance controls",
      "Dual-control maker/checker governance",
      "Append-only compliance evidence logs",
      "Integration allowlists",
      "NCUA and FFIEC exam evidence design",
      "SOC 1 and SOC 2 control crosswalks",
      "HIPAA, FERPA, NERC CIP, FedRAMP, and CMMC control mapping",
    ],
    softwareDescription:
      "Open-source software built on BTCDecoded/blvm under the MIT license. A separate Rust process enforces two-person approval, limits external connections and maintains an append-only log for examiner review. The control process rejects key custody, unrestricted wallet transfers, card numbers and ACH file generation.",
    softwareKeywords:
      "Bitcoin, BLVM, Bitcoin Commons, compliance controls, dual control, maker checker, append-only evidence, credit union, CDFI, Rust",
    contactInstitutional: "institutional updates",
    contactSecurity: "security",
    industryListName: "Bitcoin Quay target regulated industries in rollout order",
  },
};