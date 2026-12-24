export type DifficultyTier = "First" | "Moderate" | "High" | "Very High";

export type IndustrySector = {
  rank: number;
  slug: string;
  name: string;
  shortName: string;
  difficulty: DifficultyTier;
  difficultyScore: number; // 1-9 visual meter
  readiness: string;
  whyBehindTheWall: string;
  controlThemes: string[];
  targetFrameworks: string[];
  matrix: {
    financial: string;
    privacy: string;
    publicSector: string;
    criticalInfra: string;
  };
};

export const NON_CERTIFICATION_NOTICE =
  "Bitcoin Quay is under active development. Do not use production member or customer data. Quay provides control designs and does not confer regulatory approval or certification.";

export const INDUSTRIES: IndustrySector[] = [
  {
    rank: 1,
    slug: "credit-unions-cdfis",
    name: "Credit Unions & CDFIs",
    shortName: "Credit Unions & CDFIs",
    difficulty: "First",
    difficultyScore: 2,
    readiness: "Preparing for credit union testing",
    whyBehindTheWall:
      "Credit unions can verify Bitcoin transactions themselves and keep the approval history under their own control.",
    controlThemes: [
      "A second person reviews sensitive changes",
      "Member details masked and raw records kept out of the log",
      "Each sanctions or processor check linked to the vendor’s decision record",
    ],
    targetFrameworks: [
      "NCUA exam evidence",
      "FFIEC IT handbook alignment",
      "SOC 1 / SOC 2 control crosswalk",
    ],
    matrix: {
      financial: "Control mapping in progress (NCUA / FFIEC / SOC)",
      privacy: "Masked member data design",
      publicSector: "—",
      criticalInfra: "—",
    },
  },
  {
    rank: 2,
    slug: "nonprofits-ngos",
    name: "Nonprofits, Foundations & NGOs",
    shortName: "Nonprofits & NGOs",
    difficulty: "Moderate",
    difficultyScore: 3,
    readiness: "Planned next",
    whyBehindTheWall:
      "A charity could document how its board approved a payment change and keep a record of donor screening.",
    controlThemes: [
      "Two approvals from the board or finance committee for payment changes",
      "Approved connections for OFAC and other sanctions checks",
      "Read-only auditor export for grant and tax reviews",
    ],
    targetFrameworks: [
      "OMB grant audit trail",
      "OFAC screening records",
      "SOC 2 control crosswalk",
    ],
    matrix: {
      financial: "Crosswalk planned (grant / SOC)",
      privacy: "Donor PII stays outside log",
      publicSector: "Crosswalk planned (OMB)",
      criticalInfra: "—",
    },
  },
  {
    rank: 3,
    slug: "education",
    name: "Education (K-12 & Higher Ed)",
    shortName: "Education",
    difficulty: "Moderate",
    difficultyScore: 4,
    readiness: "Planned",
    whyBehindTheWall:
      "Schools could test Bitcoin payments while keeping student records separate and giving trustees a way to review changes.",
    controlThemes: [
      "Student records kept separate from Bitcoin systems",
      "Read-only access to campus finance or student information systems",
      "Append-only change history for state and trustee audits",
    ],
    targetFrameworks: [
      "FERPA data-boundary alignment",
      "State public-audit evidence",
      "SOC 2 control crosswalk",
    ],
    matrix: {
      financial: "Crosswalk planned (treasury / SOC)",
      privacy: "Crosswalk planned (FERPA boundary)",
      publicSector: "State university / district audit",
      criticalInfra: "—",
    },
  },
  {
    rank: 4,
    slug: "payments-msb",
    name: "Payments & Money Services (MSB)",
    shortName: "Payments & MSB",
    difficulty: "Moderate",
    difficultyScore: 5,
    readiness: "Planned",
    whyBehindTheWall:
      "Payment processors need records of anti-money-laundering checks. They can keep those records separate from the systems that hold private keys.",
    controlThemes: [
      "Required vendor decision IDs for sanctions and transaction monitoring",
      "Blocks card number storage and ACH file generation",
      "Decision history that examiners can export and review",
    ],
    targetFrameworks: [
      "FinCEN MSB exam evidence",
      "BSA / AML control mapping",
      "SOC 1 / SOC 2 control crosswalk",
    ],
    matrix: {
      financial: "Crosswalk planned (FinCEN / BSA)",
      privacy: "Card numbers excluded, subject IDs masked",
      publicSector: "—",
      criticalInfra: "—",
    },
  },
  {
    rank: 5,
    slug: "banking-insurance",
    name: "Banking & Insurance",
    shortName: "Banking & Insurance",
    difficulty: "High",
    difficultyScore: 6,
    readiness: "Planned",
    whyBehindTheWall:
      "Banks and insurers may need to show several regulators who approved an infrastructure change and which vendors had access.",
    controlThemes: [
      "Segregation of duties across operations, compliance, and examiners",
      "Separate lists of approved connections for testing and production",
      "Tamper-evident change logs tied to external risk tickets",
    ],
    targetFrameworks: [
      "OCC / FDIC / Fed exam evidence",
      "NAIC model law alignment",
      "SOC 1 / SOC 2 control crosswalk",
    ],
    matrix: {
      financial: "Crosswalk planned (FFIEC / NAIC)",
      privacy: "GLBA-aligned data minimization",
      publicSector: "—",
      criticalInfra: "—",
    },
  },
  {
    rank: 6,
    slug: "healthcare",
    name: "Healthcare (Primary Care & Hospitals)",
    shortName: "Healthcare",
    difficulty: "High",
    difficultyScore: 7,
    readiness: "Planned",
    whyBehindTheWall:
      "Hospitals need a way to review billing connections without putting patient details in the change log.",
    controlThemes: [
      "Protected health information excluded from Quay ledgers and logs",
      "Allowlisted billing and clearinghouse connectors only",
      "Read-only compliance export for internal and external reviewers",
    ],
    targetFrameworks: [
      "HIPAA security control mapping",
      "HITRUST control crosswalk",
      "SOC 2 control crosswalk",
    ],
    matrix: {
      financial: "Crosswalk planned (billing controls)",
      privacy: "Crosswalk planned (HIPAA / HITRUST)",
      publicSector: "—",
      criticalInfra: "Hospital service continuity",
    },
  },
  {
    rank: 7,
    slug: "energy-utilities",
    name: "Energy & Utilities",
    shortName: "Energy & Utilities",
    difficulty: "High",
    difficultyScore: 7,
    readiness: "Planned",
    whyBehindTheWall:
      "Utilities exploring Bitcoin settlement need to keep payment systems separate from the equipment that runs the grid.",
    controlThemes: [
      "Connections restricted to isolate industrial control systems",
      "Two-person approval for infrastructure changes",
      "Auditable history for public utility commission reviews",
    ],
    targetFrameworks: [
      "NERC CIP control mapping",
      "State PUC audit evidence",
      "SOC 2 control crosswalk",
    ],
    matrix: {
      financial: "Wholesale settlement logging",
      privacy: "Minimal customer exposure",
      publicSector: "State PUC reporting design",
      criticalInfra: "Crosswalk planned (NERC CIP)",
    },
  },
  {
    rank: 8,
    slug: "government-civil",
    name: "Civil government (local, state, federal and international)",
    shortName: "Civil Government",
    difficulty: "Very High",
    difficultyScore: 8,
    readiness: "Later",
    whyBehindTheWall:
      "Public agencies need records they can share with oversight bodies when asked who authorized a change.",
    controlThemes: [
      "Public source code for approval rules",
      "Rules tailored to each jurisdiction",
      "Exportable records suited for inspector-general and FOIA-style review",
    ],
    targetFrameworks: [
      "NIST SP 800-53 control mapping",
      "StateRAMP / FedRAMP alignment",
      "ISO 27001 international crosswalk",
    ],
    matrix: {
      financial: "Public treasury change logs",
      privacy: "Citizen PII kept out of log",
      publicSector: "Crosswalk planned (NIST 800-53 / FedRAMP)",
      criticalInfra: "Continuity and separate environments",
    },
  },
  {
    rank: 9,
    slug: "us-military",
    name: "US Military",
    shortName: "US Military",
    difficulty: "Very High",
    difficultyScore: 9,
    readiness: "Later",
    whyBehindTheWall:
      "Defense teams need to verify software builds and restrict each system’s outside connections.",
    controlThemes: [
      "Reproducible open-source node and control binaries",
      "Controlled unclassified information (CUI) excluded from Quay logs",
      "Two-person rule enforced in code for every control change",
    ],
    targetFrameworks: [
      "NIST SP 800-171 control mapping",
      "CMMC control crosswalk",
      "DoD Impact Level boundary design",
    ],
    matrix: {
      financial: "Two-person control integrity",
      privacy: "CUI excluded from records",
      publicSector: "Crosswalk planned (CMMC / 800-171)",
      criticalInfra: "Crosswalk planned (air-gap friendly)",
    },
  },
];

export const HOME_CONTENT = {
  hero: {
    kicker: "Open-source software",
    title: "Why we built Quay",
    subtitle: "Your institution runs the node and keeps the record.",
    catchphrase:
      "We built Quay so institutions can verify Bitcoin transactions themselves. Its controls cover staff decisions about the node. Members who use self-custodial wallets keep their own keys. The credit union manages balances on its internal ledger. Quay’s control layer never holds private keys.",
    ctaUsers: {
      label: "See sectors and frameworks",
      href: "/industries",
    },
    ctaContributors: {
      label: "Explore the project",
      href: "/project",
    },
  },
  helloWorld: {
    kicker: "Why open source",
    heading: "Who checks the approval rules?",
    paragraphs: [
      "Suppose a staff member proposes a new connection for the node. What stops that person from approving their own request?",
      "The written policy tells an examiner what should happen. With access to the code, a reviewer can test what actually happens when the same person tries to approve.",
      "Quay publishes the rule and its tests. Your team can check how Quay identifies the reviewer and how it records the decision in a log that only accepts new entries.",
    ],
  },
  sneakPeek: {
    kicker: "Where we start",
    heading: "Why credit unions and CDFIs",
    body: "Credit unions and community development financial institutions (CDFIs) serve local communities and face regular reviews. Credit unions have expressed interest in testing Quay’s controls. We’re preparing the first industry profile with their operational needs in mind.",
    ctaLabel: "Get release updates for credit unions",
  },
  deeperDive: {
    kicker: "How Quay works",
    heading: "Shared controls, different rules by sector",
    intro:
      "A credit union and a hospital may both require two people to approve a change. They work with different records, so they need different rules for what stays private and which systems can connect.",
    orderNote:
      "For credit unions, we’re starting with NCUA exam guidance, the FFIEC IT Handbook, and SOC 1 and SOC 2 reporting. Other sectors face different requirements, from HIPAA and FERPA for privacy to FedRAMP and CMMC for security. For payments, PCI DSS covers card data and the NACHA Operating Rules govern ACH transfers.",
    layers: [
      {
        name: "1. Node and controls",
        gloss:
          "BLVM checks Bitcoin transactions. Quay runs separately to manage approvals and record decisions. Planned monitoring tools would run privately at the institution.",
      },
      {
        name: "2. Industry profiles",
        gloss:
          "Each profile is a text file that lists approved connections, data to mask and audit criteria for that sector.",
      },
      {
        name: "3. Apps and tools",
        gloss:
          "Developers can use the software development kit (SDK) to build tools such as an operator console or an export for examiners. The same connection rules apply.",
      },
    ],
    ctaLabel: "See the full breakdown",
    ctaHref: "/breakdown",
  },
  commonsStrip: {
    kicker: "The Bitcoin Commons",
    heading: "Built on the BLVM full node",
    // Exactly 5 tight sentences per spec
    paragraph:
      "The Bitcoin Commons maintains BLVM. Quay follows its releases and runs as a separate process. That lets an institution set rules for its staff without changing how the node checks Bitcoin transactions.",
    ctaLabel: "Visit TheBitcoinCommons.org",
  },
  contribute: {
    kicker: "Contribute",
    heading: "Help build Bitcoin Quay",
    body: "The code and tests are on GitHub under the MIT license. We’re developing the first profile for credit unions and CDFIs. Read CONTRIBUTING.md before opening a pull request.",
    ctaInviteLabel: "View on GitHub",
    ctaProjectLabel: "See how the project is organized",
  },
};

export const SHARED_CONTROLS = [
  {
    name: "Dual control (Maker / Checker)",
    whatItDoes:
      "A Maker or Compliance officer proposes a sensitive change. A Checker approves or rejects it. The code blocks anyone from approving their own request.",
    whyItMatters:
      "The request and decision show whether two different people took part.",
  },
  {
    name: "Append-only evidence log",
    whatItDoes:
      "Each request and decision adds a record with the person, action, time and any vendor decision ID.",
    whyItMatters:
      "Reviewers can reconstruct a change in the order it happened.",
  },
  {
    name: "Integration allowlist",
    whatItDoes:
      "External connections must match a connector explicitly named in the active industry profile. Unknown connectors are refused automatically.",
    whyItMatters:
      "Reviewers can compare a vendor connection with the list the institution approved.",
  },
  {
    name: "Read-only examiner access",
    whatItDoes:
      "Viewers and examiners can inspect and export JSON records. Only authorized operators can submit or decide requests.",
    whyItMatters:
      "Auditors can review the records without gaining permission to change them.",
  },
  {
    name: "Blocked operations",
    whatItDoes:
      "The Quay control process rejects key custody, unrestricted wallet transfers, card numbers, ACH file generation and raw member or patient records.",
    whyItMatters:
      "Reviewers can test what happens when an operator attempts a prohibited action.",
  },
];

export const OUT_OF_SCOPE = [
  {
    item: "Key custody",
    reason:
      "The control process records approvals. Dedicated custody systems hold private keys.",
  },
  {
    item: "Transfers to arbitrary addresses",
    reason:
      "Operators must submit a structured request. They cannot send funds by typing in an arbitrary address.",
  },
  {
    item: "PAN (payment card number) storage",
    reason:
      "Quay rejects payment card numbers to keep them out of the evidence log.",
  },
  {
    item: "ACH file generation",
    reason:
      "The institution’s banking system or processor creates ACH files. Quay records the vendor’s decision ID.",
  },
  {
    item: "Certification claims",
    reason:
      "Quay refuses to load a profile that claims certification. An independent reviewer assesses the institution’s controls.",
  },
];

export const REPO_MAP = [
  {
    path: "quay/",
    role: "Standalone Rust compliance crate",
    details:
      "Handles roles, two-person approval and evidence exports. It checks connections against the approved list and runs separately from the BLVM binary.",
  },
  {
    path: "quay/profiles/",
    role: "Industry profiles (TOML)",
    details:
      "Starts with `credit-union.toml` and `soc-crosswalk.toml`. Each profile defines allowed connectors, masking rules, and auditor criteria.",
  },
  {
    path: "mint/",
    role: "Lab mint (regtest and signet only)",
    details:
      "The only directory allowed to hold keys, and only test keys. It contains the Cashu CDK mint, vault controls and lab scenarios. The mint rejects mainnet.",
  },
  {
    path: "website/",
    role: "Public website (Next.js)",
    details:
      "The code for bitcoinquay.com. Keep member data and credentials out of this directory.",
  },
  {
    path: "Root BLVM tree",
    role: "Upstream Bitcoin Commons node",
    details:
      "Tracks `BTCDecoded/blvm` release tags and builds from crates.io. Consensus stays upstream.",
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export type GlossaryTerm = {
  slug: string;
  term: string;
  definition: string;
};

export const INDUSTRIES_FAQS: readonly FaqItem[] = [
  {
    question: "Why start with credit unions and CDFIs?",
    answer:
      "Their review process gives us a concrete test: can an examiner trace a sensitive change back to two different people without seeing a member’s private records?",
  },
  {
    question:
      "Can an institution run its own node and choose who holds the keys?",
    answer:
      "Yes. The institution can run Quay alongside a BLVM full node on its own hardware. The institution chooses a separate system for custody. Quay’s approval process operates without member private keys.",
  },
  {
    question:
      "Does an industry profile certify compliance?",
    answer:
      "No. A profile maps controls to criteria an independent auditor or regulator can assess. The institution still goes through its own review, including any applicable checks under PCI DSS or the NACHA Operating Rules.",
  },
  {
    question:
      "How do profiles protect sensitive records?",
    answer:
      "Profiles specify what to mask and what to exclude from the log. Examples include raw member records, payment card numbers, protected health information and controlled unclassified information.",
  },
  {
    question:
      "How did you choose the rollout order?",
    answer:
      "After the first profile, we ranked sectors by the sensitivity of their data, the number of agencies involved and the rules for critical infrastructure. Civil government and the US military are longer-term plans.",
  },
] as const;

export const PROJECT_FAQS: readonly FaqItem[] = [
  {
    question: "Why publish the code for institutional controls?",
    answer:
      "A reviewer can inspect how Quay checks a request and run a test that tries to bypass the rule. For example, the person proposing a change should be unable to approve it.",
  },
  {
    question:
      "How does Bitcoin Quay relate to Bitcoin Decoded and The Bitcoin Commons?",
    answer:
      "The Bitcoin Quay repository is a fork of BTCDecoded/blvm, maintained upstream by The Bitcoin Commons. Quay tracks BLVM releases, keeps the consensus code intact and adds a separate compliance crate under quay/.",
  },
  {
    question: "How can developers or compliance reviewers contribute right now?",
    answer:
      "Clone https://github.com/Bitcoin-Quay/Bitcoin_Quay and read CONTRIBUTING.md. Start with the documentation or run `cargo test --manifest-path quay/Cargo.toml`. Open pull requests against main.",
  },
  {
    question: "Where should security vulnerabilities be reported?",
    answer:
      "Report vulnerabilities in quay/, mint/ or website/ privately through GitHub’s vulnerability reporting feature or by email to the Quay team. Send upstream BLVM node, consensus or peer-to-peer issues directly to Bitcoin Commons Security.",
  },
] as const;

export const BREAKDOWN_FAQS: readonly FaqItem[] = [
  {
    question: "What does each layer do?",
    answer:
      "BLVM checks transactions. Quay runs alongside it and enforces approval rules. Profiles set industry-specific requirements. Developers use the SDK to build apps that work within those rules.",
  },
  {
    question: "How does maker/checker dual control work in Bitcoin Quay?",
    answer:
      "A Maker or Compliance officer submits a request. A separate Checker approves or rejects it. Viewers and examiners can only read the records.",
  },
  {
    question: "What happens if an app tries to connect to an unapproved vendor?",
    answer:
      "Quay checks the active profile and blocks the connection if the vendor’s connector is missing from the approved list.",
  },
  {
    question:
      "Why keep custody and payment processing separate?",
    answer:
      "Institutions use separate systems for custody and payment processing. They assess card processing against PCI DSS and ACH processing against the NACHA Operating Rules where applicable. Quay needs the approval record and the vendor’s decision ID to document a change.",
  },
  {
    question: "How do examiners or auditors review Bitcoin Quay evidence?",
    answer:
      "Examiners can export a read-only JSON log showing who acted, what they did, when they did it and any linked vendor decision ID. The crosswalks show which criteria an auditor can test against those records.",
  },
] as const;

export const ECOSYSTEM_FAQS: readonly FaqItem[] = [
  {
    question:
      "How do we approve a connection?",
    answer:
      "The active profile must list the connection. One person requests it and a second person reviews the request.",
  },
  {
    question: "Does the Quay repository include Galoy’s banking software?",
    answer:
      "No. The repository includes the report format and sample files. Galoy supplies its own banking software.",
  },
  {
    question:
      "What information does Galoy share?",
    answer:
      "The report gives the unit of account and three totals covering member liabilities, net settlement and closed amounts. It excludes member identifiers. Quay records the vendor’s decision ID separately when staff approve the connection.",
  },
  {
    question:
      "Can another banking system provide the same report?",
    answer:
      "Yes. Any core banking system can export the same four fields. The mint auditor compares the settlement and closing totals with the mint’s books.",
  },
] as const;

export const CAPABILITIES_FAQS: readonly FaqItem[] = [
  {
    question: "How is this different from the Ecosystem page?",
    answer:
      "Capabilities lists Quay-native profiles, connectors and lab surfaces. Ecosystem catalogs third-party wallets and tools. A card’s status is not your institution’s allowlist.",
  },
  {
    question: "What does Lab mean on this page?",
    answer:
      "Lab marks a named TOML profile and scripts examiners can run on regtest or signet. Shipped profiles are the default credit-union or SOC crosswalk surfaces without new beachhead connectors.",
  },
  {
    question: "Where are private keys held?",
    answer:
      "Only inside mint/ and only on regtest or signet. The website and console never hold keys. Mainnet mint is refused by design.",
  },
  {
    question: "Does this page certify our controls?",
    answer:
      "No. Everything here is control design for review. Quay does not confer regulatory approval, SOC attestation, PCI, or NACHA certification.",
  },
] as const;

export const GLOSSARY_TERMS: readonly GlossaryTerm[] = [
  {
    slug: "dual-control",
    term: "Dual control (Maker / Checker)",
    definition:
      "One person proposes a change (Maker) and another approves or rejects it (Checker). The software blocks self-approval.",
  },
  {
    slug: "append-only-evidence-log",
    term: "Append-only evidence log",
    definition:
      "A history that grows by adding records. A new decision leaves the original request intact.",
  },
  {
    slug: "integration-allowlist",
    term: "Integration allowlist",
    definition:
      "The list of outside connections a profile permits. Quay blocks connections missing from the list.",
  },
  {
    slug: "industry-profile-pack",
    term: "Industry profile",
    definition:
      "A text file in TOML format that sets the allowed connections, masking rules and audit criteria for a sector.",
  },
  {
    slug: "regulatory-control-crosswalk",
    term: "Regulatory control crosswalk",
    definition:
      "A map linking each control to a requirement an auditor can test. For example, an approval log can show whether two people reviewed a change.",
  },
  {
    slug: "hard-safety-refusal",
    term: "Hard safety refusal",
    definition:
      "An operation the software blocks by design, such as storing a payment card number.",
  },
] as const;

