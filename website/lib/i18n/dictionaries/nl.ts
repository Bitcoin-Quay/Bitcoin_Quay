import type { SiteDictionary } from "@/lib/i18n/types";

export const nlDictionary: SiteDictionary = {
  "locale": "nl",
  "siteTagline": "Open-sourcetools waarmee instellingen hun eigen Bitcoin-knooppunt kunnen beheren en kunnen laten zien hoe het werkt.",
  "description": "Bitcoin Quay helpt kredietverenigingen en CDFI's hun eigen Bitcoin-knooppunt te runnen en vast te leggen wie elke wijziging heeft goedgekeurd. Het is open source en gebouwd op het Bitcoin Commons BLVM-knooppunt.",
  "nonCertificationNotice": "Bitcoin Quay wordt actief ontwikkeld. Gebruik geen gegevens van productieleden of klanten. Quay levert controleontwerpen en verleent geen wettelijke goedkeuring of certificering.",
  "difficultyLabels": {
    "First": "Ten eerste",
    "Moderate": "Matig",
    "High": "Hoog",
    "Very High": "Zeer hoog"
  },
  "shell": {
    "skipLink": "Ga naar de hoofdinhoud",
    "wordmarkBitcoin": "Bitcoin",
    "wordmarkQuay": "KAAI",
    "nav": {
      "home": "Thuis",
      "industries": "Industrieën",
      "project": "Project",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Uitsplitsing",
      "contact": "Contacteer"
    },
    "footBrand": "Gebouwd op BTCDecoded/blvm met ongewijzigde consensuscode. Gelicentieerd onder MIT. Bron beschikbaar op GitHub.",
    "footNotice": "Bitcoin Quay wordt actief ontwikkeld. Gebruik geen gegevens van productieleden of klanten. Quay levert controleontwerpen en verleent geen wettelijke goedkeuring of certificering.",
    "footLinks": {
      "industries": "Industrieën",
      "project": "Project",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Uitsplitsing",
      "contact": "Contacteer",
      "commons": "Het Bitcoin-commons",
      "sitemap": "Sitemap",
      "llms": "LLM-samenvatting"
    }
  },
  "switcher": {
    "heroAriaLabel": "Versies in de taal van de site",
    "heroLabel": "13 talen",
    "headerAriaLabel": "Kies taal",
    "headerMenuId": "header-lang-menu",
    "footerAriaLabel": "Taalgids"
  },
  "breadcrumbs": {
    "ariaLabel": "Broodkruimel",
    "home": "Thuis"
  },
  "faqSection": {
    "kicker": "Vragen en antwoorden",
    "defaultHeading": "Veelgestelde vragen",
    "defaultIntro": "Vragen over hoe de besturing van Quay werkt."
  },
  "routes": {
    "home": {
      "key": "home",
      "path": "/",
      "navLabel": "Thuis",
      "title": "Bitcoin Quay | Beheer uw eigen Bitcoin-knooppunt",
      "ogTitle": "Beheer uw eigen Bitcoin-knooppunt. Laat zien hoe het werkt.",
      "description": "Bitcoin Quay helpt kredietverenigingen en CDFI's hun eigen Bitcoin-knooppunt te runnen en vast te leggen wie elke wijziging heeft goedgekeurd. Het is open source en gebouwd op het Bitcoin Commons BLVM-knooppunt.",
      "keywords": [
        "Bitcoin Quay",
        "soevereine naleving van Bitcoin",
        "open source Bitcoin-beheer",
        "Bitcoin achter institutionele muren",
        "BLVM-conformiteitsvork",
        "Bitcoin Commons-vork",
        "kredietunie Bitcoin-knooppunt",
        "CDFI Bitcoin-infrastructuur",
        "Bitcoin-goedkeuringen met dubbele controle"
      ],
      "sitemapPriority": 1,
      "changeFrequency": "weekly"
    },
    "industries": {
      "key": "industries",
      "path": "/industries",
      "navLabel": "Industrieën",
      "title": "Industrieën en raamwerken",
      "ogTitle": "Hoe de controles van Bitcoin Quay van toepassing zijn op negen sectoren",
      "description": "Bekijk hoe Bitcoin Quay voorgestelde controles in kaart brengt voor industriële raamwerken, te beginnen met kredietverenigingen en CDFI’s.",
      "keywords": [
        "kredietverenigingen",
        "CDFI's",
        "Controles van Bitcoin-knooppunten",
        "NCUA",
        "FFIEC"
      ],
      "sitemapPriority": 0.9,
      "changeFrequency": "monthly"
    },
    "project": {
      "key": "project",
      "path": "/project",
      "navLabel": "Project",
      "title": "Het project",
      "ogTitle": "Waarom Bitcoin Quay zijn code en tests publiceert",
      "description": "Waarom gereguleerde Bitcoin-controles open source zouden moeten zijn, hoe de Bitcoin Quay-repository BTCDecoded/blvm volgt onder de MIT-licentie, en hoe u kunt bijdragen op GitHub.",
      "keywords": [
        "Bitcoin Quay",
        "BLVM",
        "Roest",
        "Bitcoin-gemeenschap",
        "open-source compliance-instrumenten"
      ],
      "sitemapPriority": 0.85,
      "changeFrequency": "monthly"
    },
    "capabilities": {
      "key": "capabilities",
      "path": "/capabilities",
      "navLabel": "Capabilities",
      "title": "Platform capabilities",
      "ogTitle": "What Quay profiles and lab surfaces provide today",
      "description": "Capability index for Bitcoin Quay: shipped governance profiles, regtest and signet mint labs, inbound Lightning, treasury PSBT, and signet ops—with links to repo docs.",
      "keywords": [
        "Bitcoin Quay capabilities",
        "credit union mint lab",
        "Quay profiles",
        "integration allowlist",
        "regtest signet mint"
      ],
      "sitemapPriority": 0.85,
      "changeFrequency": "monthly"
    },
    "ecosystem": {
      "key": "ecosystem",
      "path": "/ecosystem",
      "navLabel": "Ecosystem",
      "title": "Ecosystem",
      "ogTitle": "Bitcoin-portefeuilles, knooppunttools en andere projecten naast Quay",
      "description": "Ontdek Bitcoin-portefeuilles, Lightning-tools en kluizen die voor Quay worden overwogen. Een vermelding is noch een goedkeuring, noch een actieve verbinding.",
      "keywords": [
        "Bitcoin Quay",
        "Bliksem portemonnees",
        "Bitcoin-kluizen",
        "BLVM",
        "Galoy"
      ],
      "sitemapPriority": 0.75,
      "changeFrequency": "monthly"
    },
    "breakdown": {
      "key": "breakdown",
      "path": "/breakdown",
      "navLabel": "Uitsplitsing",
      "title": "Volledige uitsplitsing",
      "ogTitle": "Hoe het knooppunt, de profielen en de apps van Bitcoin Quay samenwerken",
      "description": "Verken de architectuur van Quay, vergelijk voorgestelde sectorcontroles met auditframeworks en kijk wat examinatoren kunnen beoordelen.",
      "keywords": [
        "Bitcoin Quay",
        "BLVM",
        "goedkeuring voor twee personen",
        "auditlogboeken",
        "brancheprofielen"
      ],
      "sitemapPriority": 0.9,
      "changeFrequency": "monthly"
    },
    "contact": {
      "key": "contact",
      "path": "/contact",
      "navLabel": "Contacteer",
      "title": "Contacteer",
      "ogTitle": "Neem contact op met Bitcoin Quay voor updates of bijdragen",
      "description": "E-mail Bitcoin Quay voor release-updates van kredietverenigingen en CDFI's of institutionele briefings. Bijdragers kunnen het project vinden op GitHub.",
      "keywords": [
        "Bitcoin Quay-contactpersoon",
        "Updates voor de release van kredietverenigingen",
        "CDFI-release-updates",
        "Bitcoin Quay GitHub",
        "institutionele briefing"
      ],
      "sitemapPriority": 0.6,
      "changeFrequency": "monthly"
    }
  },
  "constellation": {
    "ariaLabel": "Geplande uitrol per sector, te beginnen met kredietverenigingen en CDFI's",
    "tag": "Uitrolopdracht",
    "meta": "Eerst de kredietverenigingen, daarna volgen acht sectoren",
    "core": "BLVM + KAAI",
    "firstTierLabel": "Eerste profiel"
  },
  "lexicon": {
    "sectionAriaLabel": "Woordenboekinvoer voor kade",
    "kicker": "Etymologie en betekenis",
    "headword": "quay",
    "pronunciationCue": "uitgesproken als \"kee\" (rijmt op sleutel)",
    "partOfSpeech": "zelfstandig naamwoord · maritiem",
    "originNote": "Oude Franse kai · Keltische cai",
    "senseMaritimeTag": "maritiem",
    "senseMaritime": "Een aanlegsteiger langs het water waar boten aanleggen om te laden en lossen.",
    "senseInstitutionalTag": "Bitcoin Quay",
    "senseInstitutional": "Waar een instelling op eigen hardware verbinding maakt met Bitcoin.",
    "caption": "Het open water is Bitcoin. De kade is het gedeelte waar uw bestuur en examinatoren kunnen inspecteren.",
    "institutionalDescription": "Waar een instelling op eigen hardware verbinding maakt met Bitcoin."
  },
  "home": {
    "hero": {
      "kicker": "Open source-software",
      "title": "Waarom we Quay hebben gebouwd",
      "subtitle": "Uw instelling beheert het knooppunt en houdt de gegevens bij.",
      "catchphrase": "We hebben Quay gebouwd zodat instellingen Bitcoin-transacties zelf kunnen verifiëren. De bedieningselementen hebben betrekking op beslissingen van het personeel over het knooppunt. Leden die zelfbewarende portemonnees gebruiken, behouden hun eigen sleutels. De kredietvereniging beheert de saldi in haar interne grootboek. De controlelaag van Quay bevat nooit privésleutels.",
      "ctaUsersLabel": "Zie sectoren en kaders",
      "ctaContributorsLabel": "Verken het project"
    },
    "helloWorld": {
      "kicker": "Waarom opensource",
      "heading": "Wie controleert de goedkeuringsregels?",
      "paragraphs": [
        "Stel dat een medewerker een nieuwe verbinding voor het knooppunt voorstelt. Wat weerhoudt die persoon ervan zijn eigen verzoek goed te keuren?",
        "Het schriftelijke beleid vertelt een examinator wat er moet gebeuren. Met toegang tot de code kan een reviewer testen wat er feitelijk gebeurt als dezelfde persoon probeert goed te keuren.",
        "Quay publiceert de regel en zijn tests. Uw team kan controleren hoe Quay de beoordelaar identificeert en hoe zij de beslissing vastlegt in een logboek dat alleen nieuwe invoer accepteert."
      ]
    },
    "sneakPeek": {
      "kicker": "Waar we beginnen",
      "heading": "Waarom kredietverenigingen en CDFI's",
      "body": "Kredietverenigingen en financiële instellingen voor gemeenschapsontwikkeling (CDFI's) bedienen lokale gemeenschappen en worden regelmatig beoordeeld. Kredietverenigingen hebben interesse getoond in het testen van de controles van Quay. We bereiden het eerste brancheprofiel voor met hun operationele behoeften in gedachten.",
      "ctaLabel": "Ontvang release-updates voor kredietverenigingen"
    },
    "deeperDive": {
      "kicker": "Hoe Quay werkt",
      "heading": "Gedeelde controles, verschillende regels per sector",
      "intro": "Een kredietvereniging en een ziekenhuis kunnen beide van twee mensen eisen dat ze een wijziging goedkeuren. Ze werken met verschillende records, dus hebben ze verschillende regels nodig voor wat privé blijft en welke systemen verbinding kunnen maken.",
      "orderNote": "Voor kredietverenigingen beginnen we met NCUA-examenbegeleiding, het FFIEC IT-handboek en SOC 1- en SOC 2-rapportage. Andere sectoren hebben te maken met andere eisen, van HIPAA en FERPA voor privacy tot FedRAMP en CMMC voor beveiliging. Voor betalingen dekt PCI DSS kaartgegevens en zijn de NACHA Operating Rules van toepassing op ACH-overdrachten.",
      "layers": [
        {
          "name": "1. Knooppunt en bedieningselementen",
          "gloss": "BLVM controleert Bitcoin-transacties. Quay werkt afzonderlijk om goedkeuringen te beheren en beslissingen vast te leggen. Geplande monitoringinstrumenten zouden privé bij de instelling worden uitgevoerd."
        },
        {
          "name": "2. Brancheprofielen",
          "gloss": "Elk profiel is een tekstbestand met goedgekeurde verbindingen, te maskeren gegevens en auditcriteria voor die sector."
        },
        {
          "name": "3. Apps en tools",
          "gloss": "Ontwikkelaars kunnen de software development kit (SDK) gebruiken om tools te bouwen zoals een operatorconsole of een export voor examinatoren. Dezelfde verbindingsregels zijn van toepassing."
        }
      ],
      "ctaLabel": "Bekijk het volledige overzicht"
    },
    "commonsStrip": {
      "kicker": "Het Bitcoin-commons",
      "heading": "Gebouwd op het volledige BLVM-knooppunt",
      "paragraph": "De Bitcoin Commons handhaaft BLVM. Quay volgt de releases en draait als een afzonderlijk proces. Hierdoor kan een instelling regels stellen voor haar personeel zonder de manier te veranderen waarop het knooppunt Bitcoin-transacties controleert.",
      "ctaLabel": "Bezoek TheBitcoinCommons.org"
    },
    "contribute": {
      "kicker": "Draag bij",
      "heading": "Help Bitcoin Quay bouwen",
      "body": "De code en tests staan op GitHub onder de MIT-licentie. We ontwikkelen het eerste profiel voor kredietverenigingen en CDFI's. Lees CONTRIBUTING.md voordat u een pull-aanvraag opent.",
      "ctaInviteLabel": "View on GitHub",
      "ctaProjectLabel": "Bekijk hoe het project is georganiseerd"
    }
  },
  "industriesPage": {
    "kicker": "Voor instellingen en risicoteams",
    "title": "Hoe de controles verschillen in negen sectoren",
    "lede": "Elk brancheprofiel beschrijft welke systemen verbinding kunnen maken met Quay en welk bewijsmateriaal reviewers kunnen inspecteren. Wij ontwikkelen de profielen in een publieke repository.",
    "sectorsHeading": "Geplande uitrol per sector",
    "sectorsIntro": "We beginnen met kredietverenigingen en CDFI’s. De overige acht sectoren volgen in volgorde van geschatte regelgevings- en operationele problemen.",
    "sampleControlsHeading": "Voorbeeld controles",
    "crosswalkHeading": "Relevante kaders en richtlijnen",
    "difficultySuffix": "moeilijkheid",
    "faqHeading": "Vragen over brancheprofielen",
    "faqIntro": "Hoe we sectoren kiezen en wat een reviewer kan leren van een profiel.",
    "calloutTitle": "Volg de uitrol van de kredietvereniging",
    "calloutBody": "Ontvang updates over het eerste profiel of bekijk hoe de voorgestelde controles verband houden met financiële toezichtkaders.",
    "calloutCuCta": "Ontvang release-updates",
    "calloutBreakdownCta": "Lees het volledige overzicht",
    "breadcrumbCurrent": "Industrieën en raamwerken"
  },
  "projectPage": {
    "kicker": "Voor bijdragers",
    "title": "Waarom compliance-software in de openbaarheid hoort.",
    "lede": "Bitcoin werkt omdat iedereen de regels kan verifiëren. Nalevingscontroles rond Bitcoin zouden op dezelfde manier moeten werken: eenvoudige code die ingenieurs, besturen en examinatoren daadwerkelijk kunnen lezen en testen.",
    "reasonsHeading": "Waarom we de code publiceren",
    "reasons": [
      {
        "title": "Geen trust-me binaire bestanden",
        "body": "Als een nalevingsregel zegt dat een maker zijn eigen wijziging niet kan goedkeuren, zou iedereen de exacte regel van Rust moeten kunnen lezen en de test kunnen uitvoeren die dit bewijst."
      },
      {
        "title": "Een wijziging beoordelen",
        "body": "Een auditor kan het openbare logformaat gebruiken om een verandering vanaf het eerste verzoek tot aan het uiteindelijke besluit te reconstrueren."
      },
      {
        "title": "Controles die andere instellingen kunnen hergebruiken",
        "body": "Een kredietvereniging en een ziekenhuis kunnen beide een tweede persoon nodig hebben om een wijziging goed te keuren. Ze kunnen dezelfde goedkeuringscode testen en verschillende regels instellen voor het omgaan met gevoelige gegevens."
      }
    ],
    "layoutHeading": "Hoe de repository is ingedeeld",
    "layoutIntroBeforeLink": "Quay volgt releases van",
    "layoutIntroAfterLink": "en bewaart de besturingselementen in afzonderlijke mappen om knooppuntupgrades te vereenvoudigen.",
    "tablePath": "Pad",
    "tableRole": "Rol",
    "tableDetails": "Wat leeft daar",
    "upstreamNote": "Quay volgt upstream BLVM-releases en laat de consensuscode ongewijzigd.",
    "contributeKicker": "Draag bij",
    "contributeTitle": "Help mee het eerste profiel te ontwikkelen",
    "contributeBody": "Bitcoin Quay staat op GitHub onder de MIT-licentie. Lees CONTRIBUTING.md en voer de tests uit in kade/ voordat u een pull-verzoek opent.",
    "contributeAreasHeading": "Waar te beginnen",
    "contributeAreas": [
      "Test of de Rustcode in kade/afkeuring zelfgoedkeuring afwijst en elke beslissing correct vastlegt.",
      "Breng een raamwerkvereiste in kaart naar een toetsbare controle in kade/profielen/.",
      "Bouw een alleen-lezen export voor examinatoren of een adapter voor een goedgekeurde verbinding.",
      "Documenteer hoe u een controle kunt toetsen aan een wettelijke vereiste."
    ],
    "contributeInviteCta": "View on GitHub",
    "contributeBreakdownCta": "Lees het volledige technische overzicht",
    "contributeEcosystemCta": "Browse ecosystem listings",
    "securityHeading": "Beveiligingsrapportage",
    "securityBodyBeforeContact": "Rapporteer kwetsbaarheden in door Quay geschreven code (quay/, mint/ of website/) privé via GitHub private kwetsbaarheidsrapportage of onze",
    "securityBodyAfterContact": "Consensus-, P2P- of knooppuntbugs in upstream BLVM horen er rechtstreeks bij",
    "securityCommonsLink": "Bitcoin Commons-beveiliging",
    "faqHeading": "Vragen over het open-sourceproject",
    "faqIntro": "Hoe Bitcoin Quay op één lijn blijft met upstream Bitcoin Commons en hoe u kunt bijdragen op GitHub.",
    "breadcrumbCurrent": "Het project"
  },
  "breakdownPage": {
    "kicker": "Technisch overzicht",
    "title": "Hoe het knooppunt, de regels en de apps samenwerken",
    "lede": "Bekijk welke controles instellingen delen, welke veranderingen er per sector veranderen en aan welke kaders we deze in kaart brengen.",
    "archHeading": "1. Het knooppunt, de profielen en de SDK",
    "archIntro": "Instellingen hanteren hetzelfde goedkeuringsproces. Ze kunnen wijzigen welke verbindingen ze toestaan ​​door een ander profiel te kiezen.",
    "archFigureAria": "Drie lagen Bitcoin Quay, van het BLVM-knooppunt en Quay-besturingselementen tot brancheprofielen en applicaties",
    "archSdkBadge": "Laag 3 · Apps",
    "archSdkTitle": "Tools gebouwd met de SDK",
    "archSdkChips": [
      "Operatorconsole",
      "Selectie van betalingsprovider",
      "Examenrecord exporteren",
      "Goedgekeurde aansluitingen"
    ],
    "archSdkNote": "Apps maken gebruik van goedgekeurde verbindingen en laten privésleutels achter in het bewaarsysteem.",
    "archConnectorProfiles": "↑ leest regels en dient verzoeken in ↓",
    "archProfilesBadge": "Laag 2 · Industrieprofielen",
    "archProfilesTitle": "Profielinstellingen (TOML)",
    "archProfilesNote": "Stelt toegestane verbindingen, maskeerregels en auditcriteria in. Quay wijst profielen af ​​die certificering claimen.",
    "archConnectorNode": "↑ stelt de regels in voor Quay ↓",
    "archNodeBadge": "Laag 1 · Gedeelde bedieningselementen",
    "archNodeTitle": "BLVM-knooppunt en Quay-proces",
    "archNodeChips": [
      "BLVM-consensusregels",
      "Goedkeuring voor twee personen",
      "Alleen-toevoegen-logboek",
      "Verbindingscontroles",
      "Examinatoren exporteren",
      "Geblokkeerde acties"
    ],
    "archNodeNoteBefore": "De consensuscode van BLVM komt uit",
    "archNodeNoteAfter": ". Quay draait afzonderlijk en laat die code ongewijzigd.",
    "archNodeCommonsLink": "Het Bitcoin-commons",
    "industriesHeading": "2. Industrieën op basis van geschatte moeilijkheidsgraad",
    "industriesIntro": "Kredietverenigingen en CDFI's komen op de eerste plaats. Onze schattingen voor latere sectoren weerspiegelen de gegevensgevoeligheid, het toezicht van de toezichthouders en de vereisten voor kritieke infrastructuur.",
    "tableOrder": "Bestel",
    "tableSector": "Sector",
    "tableMeter": "Moeilijkheidsmeter",
    "tableStatus": "Status",
    "tableWhy": "Waarom een knooppunt uitvoeren?",
    "industriesTableCaption": "Negen gereguleerde sectoren waarop Bitcoin Quay zich richt, gerangschikt op volgorde van uitrol en moeilijkheidsgraad",
    "meterAriaTemplate": "Moeilijkheidsgraad {score} van 9",
    "matrixHeading": "3. Kaders en controles",
    "matrixIntro": "Een zebrapad koppelt de controles van Quay aan criteria die een auditor kan testen. De tabel laat zien welke mappings gaande zijn en welke gepland zijn. Een onafhankelijke reviewer moet nog beoordelen hoe de instelling functioneert.",
    "matrixTableCaption": "Controle-ontwerp van zebrapaddoelen in financiële, privacy-, publieke sector- en kritieke infrastructuurkaders",
    "matrixColSector": "Sector",
    "matrixColFinancial": "Financieel / Audit",
    "matrixColPrivacy": "Privacy/gegevensgrens",
    "matrixColPublic": "Publieke Sector / Defensie",
    "matrixColCritical": "Kritieke infrastructuur",
    "controlsHeading": "4. Gedeelde bedieningselementen",
    "controlsIntro": "Deze vijf controles zijn van toepassing op alle brancheprofielen.",
    "controlsTableCaption": "Vijf beheercontroles op knooppuntniveau die door elk brancheprofiel worden gedeeld",
    "controlsColName": "Controle",
    "controlsColDoes": "Wat de code afdwingt",
    "controlsColMatters": "Wat examinatoren kunnen controleren",
    "outOfScopeHeading": "5. Wat Quay blokkeert",
    "outOfScopeIntro": "Instellingen gebruiken aparte systemen voor bewaarneming en betalingsverwerking. Quay legt de beslissingen vast die deze systemen beheersen.",
    "glossaryKicker": "Sleuteltermen",
    "glossaryHeading": "6. Woordenlijst",
    "glossaryIntro": "Definities van de termen die worden gebruikt in de code en instellingen van Quay.",
    "faqHeading": "Technische vragen",
    "faqIntro": "Hoe de node, profielen en SDK in de praktijk werken.",
    "calloutTitle": "Help Quay bouwen of testen",
    "calloutBody": "Draag bij op GitHub of volg de eerste release voor kredietverenigingen en CDFI's.",
    "calloutInviteCta": "View on GitHub",
    "calloutCuCta": "Ontvang release-updates voor kredietverenigingen",
    "calloutProjectCta": "Verken het project",
    "capabilitiesIndexCta": "Browse the platform capability index",
    "breadcrumbCurrent": "Volledige uitsplitsing",
    "techArticleHeadline": "Hoe het knooppunt, de regels en de apps samenwerken",
    "techArticleProficiency": "Beginner",
    "glossarySetName": "Woordenlijst van Bitcoin Quay"
  },
  "capabilitiesPage": {
    "kicker": "Capability index",
    "title": "Platform capabilities",
    "lede": "What exists on the Quay control plane today: shipped governance profiles, examiner-runnable mint labs on regtest and signet, and reserved beachhead connectors. This is not a vendor catalog.",
    "legendHeading": "How to read this page",
    "legendIntro": "Each section is tagged by maturity on the fork:",
    "legendItems": [
      {
        "tier": "lab",
        "body": "Named profile TOML under quay/profiles/ plus lab scripts examiners can run. Regtest or signet only for mint surfaces."
      },
      {
        "tier": "shipped",
        "body": "Default credit-union or SOC crosswalk profiles without new beachhead connectors."
      },
      {
        "tier": "reserved",
        "body": "Connector or destination named in the catalog but refused until the profile lists it and a sidecar exists."
      }
    ],
    "tierLabels": {
      "lab": "Lab",
      "shipped": "Shipped",
      "reserved": "Reserved"
    },
    "keysNote": "Private keys are allowed only inside mint/ on regtest or signet. quay/, website/, and console/ never hold keys.",
    "profilesLabel": "Profiles",
    "sections": [
      {
        "id": "governance-evidence",
        "tier": "shipped",
        "title": "Governance and evidence",
        "intro": "Dual control, hash-chained evidence, and totals-only core banking queries for examiner review.",
        "bullets": [
          "Maker/checker approvals with self-approval blocked.",
          "Append-only evidence log and vendor decision IDs on integrations.",
          "Governance-only console path when the profile has no mint doors."
        ],
        "profiles": "credit-union.toml, soc-crosswalk.toml",
        "docLinks": [
          {
            "label": "QUAY.md",
            "path": "QUAY.md"
          }
        ]
      },
      {
        "id": "mint-examination",
        "tier": "lab",
        "title": "Mint and examination",
        "intro": "Enclosed mint on regtest or signet with auditor tooling and vendor decision discipline.",
        "bullets": [
          "credit-union-mint.toml and desk variant for examiner workflows.",
          "mint-auditor compares settlement totals with mint books.",
          "Lab regtest end-to-end script for repeatable exam runs."
        ],
        "profiles": "credit-union-mint.toml, credit-union-mint-desk.toml",
        "examinerLine": "Examiners can run mint/lab/regtest-e2e.sh against the lab profile—no mainnet.",
        "docLinks": [
          {
            "label": "mint/README.md",
            "path": "mint/README.md"
          },
          {
            "label": "regtest-e2e.sh",
            "path": "mint/lab/regtest-e2e.sh"
          }
        ]
      },
      {
        "id": "inbound-lightning",
        "tier": "lab",
        "title": "Inbound Lightning and member reach",
        "intro": "Bring-your-own Lightning wallet (ZEUS) plus LNURL gateway and settlement-mint join with quote binding.",
        "bullets": [
          "zeus-ln and lnurl-gateway on credit-union-mint-byow.toml only.",
          "Shipped credit-union-mint.toml stays unchanged without BYOW connectors.",
          "Member app shows core rail balance; wallet stays on the member device."
        ],
        "profiles": "credit-union-mint-byow.toml",
        "docLinks": [
          {
            "label": "BYOW integration plan",
            "path": "docs/plans/byow-inbound-integration.md"
          },
          {
            "label": "CONNECTORS.md",
            "path": "quay/CONNECTORS.md"
          }
        ],
        "ecosystemNote": "See ZEUS and LNURL tools on the Ecosystem page"
      },
      {
        "id": "treasury-vault",
        "tier": "lab",
        "title": "Treasury and vault PSBT",
        "intro": "Till sweep discipline plus operator PSBT enrollment through external coordinators (Sparrow / Specter).",
        "bullets": [
          "vault_psbt_sweep intents gated through psbt-multisig on the treasury lab profile.",
          "Coordinators run outside Quay; the gate checks PSBTs only.",
          "Shipped mint profile refuses psbt-multisig and PQSB spend paths."
        ],
        "profiles": "credit-union-mint-treasury.toml",
        "docLinks": [
          {
            "label": "CONNECTORS.md",
            "path": "quay/CONNECTORS.md"
          },
          {
            "label": "mint/README.md",
            "path": "mint/README.md"
          }
        ]
      },
      {
        "id": "monitoring-signet-ops",
        "tier": "lab",
        "title": "Monitoring and signet operations",
        "intro": "Mining harbor plus mempool intelligence overlay rehearsed on signet before the shipped profile lists those connectors.",
        "bullets": [
          "mempool-space and anti-fraud-circle on credit-union-signet-ops.toml.",
          "Shipped credit-union.toml omits the intelligence lane until a sidecar exists.",
          "mint-explorer rules apply on mint-desk profiles only."
        ],
        "profiles": "credit-union-signet-ops.toml",
        "docLinks": [
          {
            "label": "MEMPOOL.md",
            "path": "quay/MEMPOOL.md"
          }
        ]
      },
      {
        "id": "sidechain-beachheads",
        "tier": "reserved",
        "title": "Sidechain and beachhead gateways",
        "intro": "Liquid, Ark, RSK, WBTC and related doors stay catalog-only—no sat credit until a profile and sidecar explicitly allow them.",
        "bullets": [
          "Ecosystem beachhead category names tools under evaluation.",
          "Quay refuses spend or custody paths not listed on the active profile.",
          "Do not treat ecosystem status pills as authorization."
        ],
        "docLinks": [
          {
            "label": "CONNECTORS.md",
            "path": "quay/CONNECTORS.md"
          }
        ],
        "ecosystemNote": "Browse beachhead evaluations on the Ecosystem page"
      }
    ],
    "profileTableHeading": "Profiles quick reference",
    "profileTableIntro": "Profile files live in quay/profiles/. Your institution approves connectors per profile—not per ecosystem card.",
    "profileTableCaption": "Quay profile files, mint doors, and networks",
    "profileColName": "Profile",
    "profileColMint": "Mint doors",
    "profileColConnectors": "Notable connectors",
    "profileColNetwork": "Network",
    "mintDoorsYes": "Yes",
    "mintDoorsNo": "No",
    "allProfilesLink": "All profiles on GitHub",
    "profilesEnglishOnly": "Profile and connector names appear in English on all language editions.",
    "linkBreakdown": "How it is architected (Breakdown)",
    "linkEcosystem": "Third-party catalog (Ecosystem)",
    "linkContact": "Contacteer",
    "faqHeading": "Questions about capabilities",
    "faqIntro": "How this index relates to ecosystem listings, lab profiles, and certification claims.",
    "breadcrumbCurrent": "Capabilities"
  },
  "ecosystemPage": {
    "kicker": "Ecosystem",
    "title": "Bitcoin-tools en -projecten",
    "lede": "Blader door projecten op basis van wat ze doen. De meeste Quay-verbindingen zijn nog gepland. De status van elke kaart laat zien waar de Quay-verbinding staat, niet het project zelf.",
    "catalogHeading": "Directory",
    "catalogIntro": "Om een project voor te stellen, opent u een pull-request met de GitHub-link, licentie, status en één zin over hoe het met Quay zou werken.",
    "allowlistNote": "Een vermelding onderschrijft geen project en maakt geen verbinding mogelijk. Het profiel van uw instelling bepaalt welke verbindingen zij kan goedkeuren.",
    "linkGitHub": "GitHub",
    "linkWebsite": "Website",
    "linkDocs": "Docs",
    "labelLicense": "License",
    "labelQuayFit": "How it fits Quay",
    "statusLabels": {
      "pre-alpha": "Pre-Alpha",
      "alpha": "Alpha",
      "evaluation": "Evaluation",
      "production": "Production"
    },
    "breadcrumbCurrent": "Ecosystem",
    "faqHeading": "Vragen over aansluitingen",
    "faqIntro": "Hoe instellingen verbindingen goedkeuren en hun gegevens vergelijken met de boeken van de munt.",
    "listingsEnglishOnly": "Projectoverzichten verschijnen in het Engels in alle taaledities."
  },
  "contactPage": {
    "kicker": "Contacteer",
    "title": "Neem contact op met Bitcoin Quay.",
    "lede": "Deze site verzamelt geen formulieren en slaat geen ledengegevens op. Kies de e-mailoptie die past bij wat u nodig heeft. Uw e-mailapp wordt geopend met een kant-en-klare onderwerpregel.",
    "cuCardTitle": "Kredietverenigingen en CDFI's",
    "cuCardBody": "Ontvang release-updates terwijl we het eerste profiel voorbereiden voor het testen van kredietverenigingen.",
    "cuCardCta": "Vraag release-updates aan",
    "contributorCardTitle": "Contributors",
    "contributorCardBody": "Open pull-aanvragen in de openbare MIT-repository of e-mail als u een wijziging in het besturingsontwerp wilt bespreken voordat u begint.",
    "contributorCardCta": "View repository on GitHub",
    "generalCardTitle": "Briefings en algemene vragen",
    "generalCardBody": "Vragen over onze open-source roadmap, oversteekplaatsen in de sector of het fork-beleid.",
    "generalCardCta": "E-mail het team",
    "breadcrumbCurrent": "Contacteer"
  },
  "notFound": {
    "title": "Haven niet gevonden",
    "body": "Die pagina staat niet in dit diagram. Keer terug naar de hoofdkade of kies een andere taaleditie.",
    "homeCta": "Terug naar huis"
  },
  "industries": [
    {
      "rank": 1,
      "slug": "credit-unions-cdfis",
      "name": "Kredietverenigingen en CDFI's",
      "shortName": "Kredietverenigingen en CDFI's",
      "difficulty": "First",
      "difficultyScore": 2,
      "readiness": "Voorbereiding op het testen van kredietverenigingen",
      "whyBehindTheWall": "Kredietverenigingen kunnen Bitcoin-transacties zelf verifiëren en de goedkeuringsgeschiedenis onder eigen controle houden.",
      "controlThemes": [
        "Een tweede persoon beoordeelt gevoelige wijzigingen",
        "Lidgegevens worden gemaskeerd en onbewerkte gegevens worden buiten het logboek gehouden",
        "Elke sanctie of verwerkercontrole gekoppeld aan het beslissingsrecord van de leverancier"
      ],
      "targetFrameworks": [
        "NCUA-examenbewijs",
        "FFIEC IT-handboek uitlijning",
        "SOC 1 / SOC 2 controle oversteekplaats"
      ],
      "matrix": {
        "financial": "Controletoewijzing in uitvoering (NCUA / FFIEC / SOC)",
        "privacy": "Ontwerp van gemaskeerde ledengegevens",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 2,
      "slug": "nonprofits-ngos",
      "name": "Non-profitorganisaties, stichtingen en NGO's",
      "shortName": "Non-profitorganisaties en NGO's",
      "difficulty": "Moderate",
      "difficultyScore": 3,
      "readiness": "Volgende gepland",
      "whyBehindTheWall": "Een liefdadigheidsinstelling zou kunnen documenteren hoe het bestuur een betalingswijziging heeft goedgekeurd en een overzicht kunnen bijhouden van de screening van donoren.",
      "controlThemes": [
        "Twee goedkeuringen van het bestuur of de financiële commissie voor betalingswijzigingen",
        "Goedgekeurde aansluitingen voor OFAC en andere sanctiecontroles",
        "Alleen-lezen auditorexport voor subsidie- en belastingbeoordelingen"
      ],
      "targetFrameworks": [
        "OMB subsidie audit trail",
        "OFAC-screeningsgegevens",
        "SOC 2 controleoversteekplaats"
      ],
      "matrix": {
        "financial": "Zebrapad gepland (subsidie / SOC)",
        "privacy": "Donor-PII blijft buiten log",
        "publicSector": "Zebrapad gepland (OMB)",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 3,
      "slug": "education",
      "name": "Onderwijs (basis- en voortgezet onderwijs)",
      "shortName": "Onderwijs",
      "difficulty": "Moderate",
      "difficultyScore": 4,
      "readiness": "Gepland",
      "whyBehindTheWall": "Scholen kunnen Bitcoin-betalingen testen, terwijl ze de leerlinggegevens gescheiden houden en beheerders een manier geven om wijzigingen te beoordelen.",
      "controlThemes": [
        "Studentengegevens worden gescheiden gehouden van Bitcoin-systemen",
        "Alleen-lezen toegang tot campusfinancierings- of studenteninformatiesystemen",
        "Voeg alleen de wijzigingsgeschiedenis toe voor staats- en trustee-audits"
      ],
      "targetFrameworks": [
        "Uitlijning van FERPA-gegevensgrenzen",
        "Bewijsmateriaal uit openbare controles",
        "SOC 2 controleoversteekplaats"
      ],
      "matrix": {
        "financial": "Zebrapad gepland (treasury / SOC)",
        "privacy": "Zebrapad gepland (FERPA-grens)",
        "publicSector": "Staatsuniversiteit / districtsaudit",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 4,
      "slug": "payments-msb",
      "name": "Betalingen en gelddiensten (MSB)",
      "shortName": "Betalingen en MSB",
      "difficulty": "Moderate",
      "difficultyScore": 5,
      "readiness": "Gepland",
      "whyBehindTheWall": "Betalingsverwerkers hebben gegevens nodig over controles op het gebied van de bestrijding van het witwassen van geld. Ze kunnen deze gegevens gescheiden houden van de systemen die privésleutels bevatten.",
      "controlThemes": [
        "Vereiste beslissings-ID's van leveranciers voor sancties en transactiemonitoring",
        "Blokkeert de opslag van kaartnummers en het genereren van ACH-bestanden",
        "Beslissingsgeschiedenis die examinatoren kunnen exporteren en bekijken"
      ],
      "targetFrameworks": [
        "FinCEN MSB-examenbewijs",
        "BSA / AML-controletoewijzing",
        "SOC 1 / SOC 2 controle oversteekplaats"
      ],
      "matrix": {
        "financial": "Zebrapad gepland (FinCEN / BSA)",
        "privacy": "Kaartnummers uitgesloten, onderwerp-ID's gemaskeerd",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 5,
      "slug": "banking-insurance",
      "name": "Bank- en verzekeringswezen",
      "shortName": "Bank- en verzekeringswezen",
      "difficulty": "High",
      "difficultyScore": 6,
      "readiness": "Gepland",
      "whyBehindTheWall": "Banken en verzekeraars moeten mogelijk verschillende toezichthouders laten zien die een infrastructuurwijziging hebben goedgekeurd en welke leveranciers toegang hadden.",
      "controlThemes": [
        "Scheiding van taken tussen activiteiten, compliance en examinatoren",
        "Aparte lijsten met goedgekeurde aansluitingen voor testen en productie",
        "Fraudebestendige wijzigingslogboeken gekoppeld aan externe risicotickets"
      ],
      "targetFrameworks": [
        "OCC / FDIC / Fed-examenbewijs",
        "Uitlijning van NAIC-modelwetten",
        "SOC 1 / SOC 2 controle oversteekplaats"
      ],
      "matrix": {
        "financial": "Zebrapad gepland (FFIEC / NAIC)",
        "privacy": "Op GLBA afgestemde dataminimalisatie",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 6,
      "slug": "healthcare",
      "name": "Gezondheidszorg (eerstelijnszorg en ziekenhuizen)",
      "shortName": "Gezondheidszorg",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Gepland",
      "whyBehindTheWall": "Ziekenhuizen hebben een manier nodig om factureringsverbindingen te bekijken zonder patiëntgegevens in het wijzigingslogboek op te nemen.",
      "controlThemes": [
        "Beschermde gezondheidsinformatie uitgesloten van Quay-grootboeken en logboeken",
        "Alleen connectoren voor facturering en clearinghouse die op de toelatingslijst staan",
        "Alleen-lezen compliance-export voor interne en externe reviewers"
      ],
      "targetFrameworks": [
        "HIPAA-beveiligingscontrole in kaart brengen",
        "HITRUST controle oversteekplaats",
        "SOC 2 controleoversteekplaats"
      ],
      "matrix": {
        "financial": "Zebrapad gepland (factureringscontroles)",
        "privacy": "Zebrapad gepland (HIPAA / HITRUST)",
        "publicSector": "—",
        "criticalInfra": "Continuïteit van de ziekenhuisdiensten"
      }
    },
    {
      "rank": 7,
      "slug": "energy-utilities",
      "name": "Energie en nutsvoorzieningen",
      "shortName": "Energie en nutsvoorzieningen",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Gepland",
      "whyBehindTheWall": "Nutsbedrijven die Bitcoin-betalingen onderzoeken, moeten betalingssystemen gescheiden houden van de apparatuur die het elektriciteitsnet beheert.",
      "controlThemes": [
        "Verbindingen beperkt tot het isoleren van industriële besturingssystemen",
        "Goedkeuring door twee personen voor wijzigingen in de infrastructuur",
        "Controleerbare geschiedenis van commissiebeoordelingen van openbare nutsbedrijven"
      ],
      "targetFrameworks": [
        "NERC CIP-controletoewijzing",
        "Geef PUC-auditbewijsmateriaal door",
        "SOC 2 controleoversteekplaats"
      ],
      "matrix": {
        "financial": "Logboekregistratie van groothandelsnederzettingen",
        "privacy": "Minimale klantblootstelling",
        "publicSector": "Staat PUC-rapportageontwerp",
        "criticalInfra": "Zebrapad gepland (NERC CIP)"
      }
    },
    {
      "rank": 8,
      "slug": "government-civil",
      "name": "Burgerlijk bestuur (lokaal, provinciaal, federaal en internationaal)",
      "shortName": "Burgerlijk bestuur",
      "difficulty": "Very High",
      "difficultyScore": 8,
      "readiness": "Later",
      "whyBehindTheWall": "Openbare instanties hebben gegevens nodig die ze kunnen delen met toezichthoudende instanties als hen wordt gevraagd wie een wijziging heeft goedgekeurd.",
      "controlThemes": [
        "Openbare broncode voor goedkeuringsregels",
        "Regels afgestemd op elk rechtsgebied",
        "Exporteerbare records geschikt voor beoordeling door inspecteur-generaal en FOIA-stijl"
      ],
      "targetFrameworks": [
        "NIST SP 800-53-besturingstoewijzing",
        "StateRAMP / FedRAMP-uitlijning",
        "ISO 27001 internationaal zebrapad"
      ],
      "matrix": {
        "financial": "Wijzigingslogboeken van de staatskas",
        "privacy": "PII van burger wordt buiten het logboek gehouden",
        "publicSector": "Zebrapad gepland (NIST 800-53 / FedRAMP)",
        "criticalInfra": "Continuïteit en gescheiden omgevingen"
      }
    },
    {
      "rank": 9,
      "slug": "us-military",
      "name": "Amerikaans leger",
      "shortName": "Amerikaans leger",
      "difficulty": "Very High",
      "difficultyScore": 9,
      "readiness": "Later",
      "whyBehindTheWall": "Defensieteams moeten softwarebuilds verifiëren en de externe verbindingen van elk systeem beperken.",
      "controlThemes": [
        "Reproduceerbare open-source knooppunt- en besturingsbinaire bestanden",
        "Gecontroleerde niet-geclassificeerde informatie (CUI) uitgesloten van Quay-logboeken",
        "Tweepersoonsregel wordt in code afgedwongen voor elke controlewijziging"
      ],
      "targetFrameworks": [
        "NIST SP 800-171-besturingstoewijzing",
        "CMMC-controleoversteekplaats",
        "Grensontwerp van DoD Impact Level"
      ],
      "matrix": {
        "financial": "Controle-integriteit door twee personen",
        "privacy": "CUI uitgesloten van records",
        "publicSector": "Zebrapad gepland (CMMC / 800-171)",
        "criticalInfra": "Zebrapad gepland (luchtspleetvriendelijk)"
      }
    }
  ],
  "sharedControls": [
    {
      "name": "Dubbele bediening (Maker / Checker)",
      "whatItDoes": "Een Maker of Compliance officer stelt een gevoelige wijziging voor. Een Checker keurt het goed of af. De code zorgt ervoor dat niemand zijn eigen verzoek kan goedkeuren.",
      "whyItMatters": "Uit het verzoek en de beslissing blijkt of er twee verschillende personen hebben deelgenomen."
    },
    {
      "name": "Alleen bewijslogboek toevoegen",
      "whatItDoes": "Bij elk verzoek en elke beslissing wordt een record toegevoegd met de persoon, actie, tijd en eventuele beslissings-ID van de leverancier.",
      "whyItMatters": "Reviewers kunnen een verandering reconstrueren in de volgorde waarin deze heeft plaatsgevonden."
    },
    {
      "name": "Toelatingslijst voor integratie",
      "whatItDoes": "Externe verbindingen moeten overeenkomen met een connector die expliciet wordt genoemd in het actieve brancheprofiel. Onbekende connectoren worden automatisch geweigerd.",
      "whyItMatters": "Reviewers kunnen een leverancierskoppeling vergelijken met de lijst die de instelling heeft goedgekeurd."
    },
    {
      "name": "Alleen-lezen toegang voor examinator",
      "whatItDoes": "Kijkers en examinatoren kunnen JSON-records inspecteren en exporteren. Alleen geautoriseerde exploitanten kunnen verzoeken indienen of beslissen.",
      "whyItMatters": "Auditors kunnen de records bekijken zonder toestemming te krijgen om ze te wijzigen."
    },
    {
      "name": "Geblokkeerde bewerkingen",
      "whatItDoes": "Het Quay-controleproces verwerpt sleutelbewaring, onbeperkte portefeuilleoverdrachten, kaartnummers, het genereren van ACH-bestanden en onbewerkte leden- of patiëntendossiers.",
      "whyItMatters": "Reviewers kunnen testen wat er gebeurt als een operator een verboden actie uitvoert."
    }
  ],
  "outOfScope": [
    {
      "item": "Sleutelbewaring",
      "reason": "Het controleproces registreert goedkeuringen. Speciale bewaarsystemen bevatten privésleutels."
    },
    {
      "item": "Overboekingen naar willekeurige adressen",
      "reason": "Exploitanten moeten een gestructureerd verzoek indienen. Ze kunnen geen geld verzenden door een willekeurig adres in te typen."
    },
    {
      "item": "PAN-opslag (betaalkaartnummer).",
      "reason": "Quay weigert betaalkaartnummers om ze uit het bewijslogboek te houden."
    },
    {
      "item": "ACH-bestand genereren",
      "reason": "Het banksysteem of de processor van de instelling maakt ACH-bestanden aan. Quay registreert de beslissings-ID van de leverancier."
    },
    {
      "item": "Certificeringsclaims",
      "reason": "Quay weigert een profiel te laden dat certificering claimt. Een onafhankelijke reviewer beoordeelt de controles van de instelling."
    }
  ],
  "repoMap": [
    {
      "path": "quay/",
      "role": "Standalone Rust-conformiteitskrat",
      "details": "Verwerkt rollen, goedkeuring door twee personen en export van bewijsmateriaal. Het controleert verbindingen aan de hand van de goedgekeurde lijst en werkt afzonderlijk van het binaire BLVM-bestand."
    },
    {
      "path": "quay/profiles/",
      "role": "Industrieprofielen (TOML)",
      "details": "Begint met `credit-union.toml` en `soc-crosswalk.toml`. Elk profiel definieert toegestane connectoren, maskeerregels en auditorcriteria."
    },
    {
      "path": "mint/",
      "role": "Lab mint (alleen regtest en zegel)",
      "details": "De enige map waarin sleutels mogen worden opgeslagen, en alleen testsleutels. Het bevat de Cashu CDK-munt, kluiscontroles en laboratoriumscenario's. De munt wijst mainnet af."
    },
    {
      "path": "website/",
      "role": "Openbare website (Next.js)",
      "details": "De code voor bitcoinquay.com. Houd lidgegevens en inloggegevens uit deze map."
    },
    {
      "path": "Root BLVM tree",
      "role": "Stroomopwaarts Bitcoin Commons-knooppunt",
      "details": "Tracks `BTCDecoded/blvm` geven tags en builds vrij van kratten.io. De consensus blijft stroomopwaarts."
    }
  ],
  "faqs": {
    "industries": [
      {
        "question": "Waarom beginnen met kredietverenigingen en CDFI’s?",
        "answer": "Hun beoordelingsproces biedt ons een concrete test: kan een onderzoeker een gevoelige verandering herleiden tot twee verschillende mensen zonder de privégegevens van een lid te zien?"
      },
      {
        "question": "Kan een instelling een eigen knooppunt runnen en kiezen wie de sleutels heeft?",
        "answer": "Ja. De instelling kan Quay naast een BLVM full node op eigen hardware draaien. De instelling kiest voor een apart systeem voor bewaring. Het goedkeuringsproces van Quay werkt zonder privésleutels van leden."
      },
      {
        "question": "Certificeert een brancheprofiel de naleving?",
        "answer": "Nee. Een profiel koppelt controles aan criteria die een onafhankelijke auditor of toezichthouder kan beoordelen. De instelling ondergaat nog steeds haar eigen beoordeling, inclusief eventuele toepasselijke controles op grond van PCI DSS of de NACHA Operating Rules."
      },
      {
        "question": "Hoe beschermen profielen gevoelige gegevens?",
        "answer": "Profielen specificeren wat er moet worden gemaskeerd en wat er moet worden uitgesloten van het logboek. Voorbeelden zijn onder meer onbewerkte ledengegevens, betaalkaartnummers, beschermde gezondheidsinformatie en gecontroleerde niet-geclassificeerde informatie."
      },
      {
        "question": "Hoe heb je de uitrolvolgorde gekozen?",
        "answer": "Na het eerste profiel hebben we sectoren gerangschikt op basis van de gevoeligheid van hun gegevens, het aantal betrokken instanties en de regels voor kritieke infrastructuur. Het burgerlijk bestuur en het Amerikaanse leger zijn plannen voor de langere termijn."
      }
    ],
    "project": [
      {
        "question": "Waarom de code voor institutionele controles publiceren?",
        "answer": "Een reviewer kan inspecteren hoe Quay een verzoek controleert en een test uitvoeren waarbij wordt geprobeerd de regel te omzeilen. De persoon die een wijziging voorstelt, mag deze bijvoorbeeld niet goedkeuren."
      },
      {
        "question": "Hoe verhoudt Bitcoin Quay zich tot Bitcoin Decoded en The Bitcoin Commons?",
        "answer": "De Bitcoin Quay-repository is een fork van BTCDecoded/blvm, upstream onderhouden door The Bitcoin Commons. Quay volgt BLVM-releases, houdt de consensuscode intact en voegt een apart compliancekrat toe onder quay/."
      },
      {
        "question": "Hoe kunnen ontwikkelaars of compliance-reviewers nu een bijdrage leveren?",
        "answer": "Kloon https://github.com/Bitcoin-Quay/Bitcoin_Quay en lees CONTRIBUTING.md. Begin met de documentatie of voer `cargo test --manifest-path quay/Cargo.toml` uit. Open pull-verzoeken tegen hoofd."
      },
      {
        "question": "Waar moeten beveiligingsproblemen worden gemeld?",
        "answer": "Rapporteer kwetsbaarheden in kade/, munt/of website/privé via de kwetsbaarheidsrapportagefunctie van GitHub of per e-mail aan het Quay-team. Stuur upstream BLVM-knooppunt-, consensus- of peer-to-peer-problemen rechtstreeks naar Bitcoin Commons Security."
      }
    ],
    "breakdown": [
      {
        "question": "Wat doet elke laag?",
        "answer": "BLVM controleert transacties. Quay loopt ernaast en handhaaft de goedkeuringsregels. Profielen stellen branchespecifieke eisen. Ontwikkelaars gebruiken de SDK om apps te bouwen die binnen deze regels werken."
      },
      {
        "question": "Hoe werkt de dubbele controle van maker/checker in Bitcoin Quay?",
        "answer": "Een Maker of Compliance officer dient een verzoek in. Een aparte Checker keurt het goed of af. Kijkers en examinatoren kunnen de stukken alleen lezen."
      },
      {
        "question": "Wat gebeurt er als een app verbinding probeert te maken met een niet-goedgekeurde leverancier?",
        "answer": "Quay controleert het actieve profiel en blokkeert de verbinding als de connector van de leverancier ontbreekt in de goedgekeurde lijst."
      },
      {
        "question": "Waarom bewaarneming en betalingsverwerking gescheiden houden?",
        "answer": "Instellingen gebruiken aparte systemen voor bewaarneming en betalingsverwerking. Zij beoordelen kaartverwerking aan de hand van PCI DSS en ACH-verwerking aan de hand van de NACHA Operating Rules, indien van toepassing. Quay heeft het goedkeuringsrecord en het beslissings-ID van de leverancier nodig om een ​​wijziging te documenteren."
      },
      {
        "question": "Hoe beoordelen examinatoren of auditors het bewijsmateriaal van Bitcoin Quay?",
        "answer": "Examinatoren kunnen een alleen-lezen JSON-logbestand exporteren waarin wordt weergegeven wie heeft gehandeld, wat ze hebben gedaan, wanneer ze dat hebben gedaan en eventuele gekoppelde beslissings-ID's van de leverancier. De zebrapaden laten zien welke criteria een auditor aan die documenten kan toetsen."
      }
    ],
    "ecosystem": [
      {
        "question": "Hoe keuren wij een verbinding goed?",
        "answer": "Het actieve profiel moet de verbinding vermelden. Eén persoon vraagt ​​erom en een tweede persoon beoordeelt het verzoek."
      },
      {
        "question": "Bevat de Quay-repository de banksoftware van Galoy?",
        "answer": "Nee. De repository bevat het rapportformaat en voorbeeldbestanden. Galoy levert eigen banksoftware."
      },
      {
        "question": "Welke informatie deelt Galoy?",
        "answer": "Het rapport vermeldt de rekeneenheid en drie totalen voor de ledenverplichtingen, de nettoafrekening en de afgesloten bedragen. Lid-ID's zijn uitgesloten. Quay registreert de beslissings-ID van de leverancier afzonderlijk wanneer het personeel de verbinding goedkeurt."
      },
      {
        "question": "Kan een ander banksysteem hetzelfde rapport verstrekken?",
        "answer": "Ja. Elk kernbanksysteem kan dezelfde vier velden exporteren. De muntauditor vergelijkt de afwikkelings- en afsluitingstotalen met de boeken van de munt."
      }
    ],
    "capabilities": [
      {
        "question": "How is this different from the Ecosystem page?",
        "answer": "Capabilities lists Quay-native profiles, connectors and lab surfaces. Ecosystem catalogs third-party wallets and tools. A card’s status is not your institution’s allowlist."
      },
      {
        "question": "What does Lab mean on this page?",
        "answer": "Lab marks a named TOML profile and scripts examiners can run on regtest or signet. Shipped profiles are the default credit-union or SOC crosswalk surfaces without new beachhead connectors."
      },
      {
        "question": "Where are private keys held?",
        "answer": "Only inside mint/ and only on regtest or signet. The website and console never hold keys. Mainnet mint is refused by design."
      },
      {
        "question": "Does this page certify our controls?",
        "answer": "No. Everything here is control design for review. Quay does not confer regulatory approval, SOC attestation, PCI, or NACHA certification."
      }
    ]
  },
  "glossaryTerms": [
    {
      "slug": "quay",
      "term": "Quay",
      "definition": "Een landing langs bevaarbaar water. In Bitcoin Quay is dit de plek waar een instelling verbinding maakt met Bitcoin en beheert hoe het zijn knooppunt beheert."
    },
    {
      "slug": "dual-control",
      "term": "Dubbele bediening (Maker / Checker)",
      "definition": "De één stelt een wijziging voor (Maker) en de ander keurt deze goed of af (Checker). De software blokkeert zelfgoedkeuring."
    },
    {
      "slug": "append-only-evidence-log",
      "term": "Alleen bewijslogboek toevoegen",
      "definition": "Een geschiedenis die groeit door records toe te voegen. Een nieuw besluit laat het oorspronkelijke verzoek intact."
    },
    {
      "slug": "integration-allowlist",
      "term": "Toelatingslijst voor integratie",
      "definition": "De lijst met externe verbindingen die een profiel toestaat. Quay blokkeert verbindingen die ontbreken in de lijst."
    },
    {
      "slug": "industry-profile-pack",
      "term": "Industrie profiel",
      "definition": "Een tekstbestand in TOML-formaat dat de toegestane verbindingen, maskeerregels en auditcriteria voor een sector instelt."
    },
    {
      "slug": "regulatory-control-crosswalk",
      "term": "Regelgevende controle oversteekplaats",
      "definition": "Een kaart die elke controle koppelt aan een vereiste die een auditor kan testen. Een goedkeuringslogboek kan bijvoorbeeld weergeven of twee mensen een wijziging hebben beoordeeld."
    },
    {
      "slug": "hard-safety-refusal",
      "term": "Harde veiligheidsweigering",
      "definition": "Een handeling die de software door het ontwerp blokkeert, zoals het opslaan van een betaalkaartnummer."
    }
  ],
  "mailto": {
    "cuUpdates": {
      "subject": "Bitcoin Quay release-updates voor kredietverenigingen en CDFI's",
      "body": "Hallo Bitcoin Quay-team,\n\nIk werk bij een kredietvereniging of CDFI en ontvang graag release-updates.\n\nOrganisatie:\nRol:"
    },
    "general": {
      "subject": "Bitcoin Quay-vraag of briefingverzoek",
      "body": "Hallo Bitcoin Quay-team,"
    }
  },
  "ogCard": {
    "badge": "MIT · GEBOUWD OP BLVM",
    "headline": "Controleer Bitcoin-transacties zelf.",
    "subheadline": "Open-sourcetools voor het runnen van een Bitcoin-knooppunt en het documenteren van wijzigingen, te beginnen met kredietverenigingen en CDFI's.",
    "nonCertShort": "Alleen controleontwerp (geen certificering)",
    "footerLeft": "Bitcoin Quay · Alleen controleontwerp (geen certificering)",
    "domain": "bitcoinquay.com"
  },
  "llms": {
    "missionHeading": "Over Bitcoin Quay",
    "missionBody": "Bitcoin Quay helpt kredietverenigingen en CDFI's hun eigen Bitcoin-knooppunt te runnen en vast te leggen wie elke wijziging heeft goedgekeurd. Het is open source en gebouwd op het Bitcoin Commons BLVM-knooppunt.",
    "architectureHeading": "Modulaire architectuur (Node, Profielen, SDK)",
    "sectorsHeading": "Doelsectoren in uitrolvolgorde",
    "pagesHeading": "Canonieke pagina's",
    "resourcesHeading": "Machineleesbare bronnen",
    "multilingualHeading": "Meertalige edities",
    "doNotCiteHeading": "Citeer niet als",
    "doNotCiteItems": [
      "Een SOC-, PCI-, NACHA-, HIPAA-, FERPA-, FedRAMP- of CMMC-certificering",
      "Een bewaarportemonnee, sleutelopslag of freeform-verzendproduct",
      "Een product dat PAN's opslaat of ACH-bestanden genereert",
      "Een ecosysteemmapvermelding als geautoriseerde profielconnector of een gedeeld ISO/SOC-attest met een genoemde leverancier"
    ],
    "quayLexiconLine": "Kade (/kiː/, uitgesproken als “sleutel”) is een aanlegsteiger langs het water. Bitcoin Quay helpt instellingen hun eigen Bitcoin-knooppunt te runnen."
  },
  "jsonLd": {
    "organizationKnowsAbout": [
      "Een volledig Bitcoin-knooppunt uitvoeren",
      "Gebouwd op het Bitcoin Commons BLVM-knooppunt",
      "Credit Union en CDFI Bitcoin-nalevingscontroles",
      "Dual-control maker/checker-governance",
      "Voeg alleen compliance-bewijslogboeken toe",
      "Toelatingslijsten voor integratie",
      "NCUA- en FFIEC-examenbewijsontwerp",
      "SOC 1 en SOC 2 controleren zebrapaden",
      "HIPAA-, FERPA-, NERC CIP-, FedRAMP- en CMMC-controletoewijzing"
    ],
    "softwareDescription": "Open-sourcesoftware gebouwd op BTCDecoded/blvm onder de MIT-licentie. Een afzonderlijk Rust-proces dwingt de goedkeuring van twee personen af, beperkt externe verbindingen en houdt een logboek bij dat alleen kan worden toegevoegd voor beoordeling door de examinator. Het controleproces verwerpt sleutelbewaring, onbeperkte portefeuilleoverdrachten, kaartnummers en het genereren van ACH-bestanden.",
    "softwareKeywords": "Bitcoin, BLVM, Bitcoin Commons, nalevingscontroles, dubbele controle, maker checker, alleen bewijsmateriaal toevoegen, kredietvereniging, CDFI, Rust",
    "contactInstitutional": "institutionele updates",
    "contactSecurity": "veiligheid",
    "industryListName": "Bitcoin Quay richt zich op gereguleerde industrieën in uitrolvolgorde"
  }
} as SiteDictionary;
