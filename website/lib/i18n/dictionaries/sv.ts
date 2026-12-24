import type { SiteDictionary } from "@/lib/i18n/types";

export const svDictionary: SiteDictionary = {
  "locale": "sv",
  "siteTagline": "Verktyg med öppen källkod för institutioner att köra sin egen Bitcoin-nod och visa hur den körs.",
  "description": "Bitcoin Quay hjälper kreditföreningar och CDFI:er att köra sin egen Bitcoin-nod och registrera vem som godkände varje ändring. Det är öppen källkod och bygger på Bitcoin Commons BLVM-noden.",
  "nonCertificationNotice": "Bitcoin Quay är under aktiv utveckling. Använd inte produktionsmedlems- eller kunddata. Quay tillhandahåller kontrolldesigner och ger inte myndighetsgodkännande eller certifiering.",
  "difficultyLabels": {
    "First": "Först",
    "Moderate": "Måttlig",
    "High": "Hög",
    "Very High": "Mycket hög"
  },
  "shell": {
    "skipLink": "Hoppa till huvudinnehållet",
    "wordmarkBitcoin": "BITCOIN",
    "wordmarkQuay": "KAJ",
    "nav": {
      "home": "Hem",
      "industries": "industrier",
      "project": "Projekt",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Fördelning",
      "contact": "Kontakta"
    },
    "footBrand": "Byggd på BTCDecoded/blvm med konsensuskod oförändrad. Licensierad under MIT. Källa tillgänglig på GitHub.",
    "footNotice": "Bitcoin Quay är under aktiv utveckling. Använd inte produktionsmedlems- eller kunddata. Quay tillhandahåller kontrolldesigner och ger inte myndighetsgodkännande eller certifiering.",
    "footLinks": {
      "industries": "industrier",
      "project": "Projekt",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Fördelning",
      "contact": "Kontakta",
      "commons": "Bitcoin Commons",
      "sitemap": "Webbplatskarta",
      "llms": "LLM Sammanfattning"
    }
  },
  "switcher": {
    "heroAriaLabel": "Utgåvor av webbplatsens språk",
    "heroLabel": "13 språk",
    "headerAriaLabel": "Välj språk",
    "headerMenuId": "header-lang-meny",
    "footerAriaLabel": "Språkkatalog"
  },
  "breadcrumbs": {
    "ariaLabel": "Brödsmula",
    "home": "Hem"
  },
  "faqSection": {
    "kicker": "Frågor och svar",
    "defaultHeading": "Vanliga frågor",
    "defaultIntro": "Frågor om hur Quays kontroller fungerar."
  },
  "routes": {
    "home": {
      "key": "home",
      "path": "/",
      "navLabel": "Hem",
      "title": "Bitcoin Quay | Kör din egen Bitcoin-nod",
      "ogTitle": "Kör din egen Bitcoin-nod. Show how it’s run.",
      "description": "Bitcoin Quay hjälper kreditföreningar och CDFI:er att köra sin egen Bitcoin-nod och registrera vem som godkände varje ändring. Det är öppen källkod och bygger på Bitcoin Commons BLVM-noden.",
      "keywords": [
        "Bitcoin Quay",
        "suverän Bitcoin-efterlevnad",
        "öppen källkod för Bitcoin-styrning",
        "Bitcoin bakom institutionella väggar",
        "BLVM överensstämmelse gaffel",
        "Bitcoin Commons gaffel",
        "kreditunion Bitcoin nod",
        "CDFI Bitcoin-infrastruktur",
        "Dual-control Bitcoin-godkännanden"
      ],
      "sitemapPriority": 1,
      "changeFrequency": "weekly"
    },
    "industries": {
      "key": "industries",
      "path": "/industries",
      "navLabel": "industrier",
      "title": "Industrier och ramar",
      "ogTitle": "Hur Bitcoin Quays kontroller gäller i nio sektorer",
      "description": "Se hur Bitcoin Quay kartlägger föreslagna kontroller till branschramar, till att börja med kreditföreningar och CDFI:er.",
      "keywords": [
        "kreditföreningar",
        "CDFI",
        "Bitcoin nodkontroller",
        "NCUA",
        "FFIEC"
      ],
      "sitemapPriority": 0.9,
      "changeFrequency": "monthly"
    },
    "project": {
      "key": "project",
      "path": "/project",
      "navLabel": "Projekt",
      "title": "Projektet",
      "ogTitle": "Varför Bitcoin Quay publicerar sin kod och tester",
      "description": "Varför reglerade Bitcoin-kontroller bör vara öppen källkod, hur Bitcoin Quay-förvaret spårar BTCDecoded/blvm under MIT-licensen och hur man bidrar på GitHub.",
      "keywords": [
        "Bitcoin Quay",
        "BLVM",
        "Rust",
        "Bitcoin Commons",
        "efterlevnadsverktyg med öppen källkod"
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
      "ogTitle": "Bitcoin-plånböcker, nodverktyg och andra projekt vid sidan av Quay",
      "description": "Utforska Bitcoin-plånböcker, Lightning-verktyg och valv som övervägs för Quay. En notering är varken en rekommendation eller en aktiv anslutning.",
      "keywords": [
        "Bitcoin Quay",
        "Blixtande plånböcker",
        "Bitcoin-valv",
        "BLVM",
        "Galoy"
      ],
      "sitemapPriority": 0.75,
      "changeFrequency": "monthly"
    },
    "breakdown": {
      "key": "breakdown",
      "path": "/breakdown",
      "navLabel": "Fördelning",
      "title": "Fullt sammanbrott",
      "ogTitle": "Hur Bitcoin Quays nod, profiler och appar fungerar tillsammans",
      "description": "Utforska Quays arkitektur, jämför föreslagna branschkontroller med revisionsramverk och se vad granskare kan granska.",
      "keywords": [
        "Bitcoin Quay",
        "BLVM",
        "två personers godkännande",
        "revisionsloggar",
        "branschprofiler"
      ],
      "sitemapPriority": 0.9,
      "changeFrequency": "monthly"
    },
    "contact": {
      "key": "contact",
      "path": "/contact",
      "navLabel": "Kontakta",
      "title": "Kontakta",
      "ogTitle": "Kontakta Bitcoin Quay för uppdateringar eller bidrag",
      "description": "E-posta Bitcoin Quay för uppdateringar av kreditföreningar och CDFI-släpp eller institutionella genomgångar. Bidragsgivare kan hitta projektet på GitHub.",
      "keywords": [
        "Bitcoin Quay-kontakt",
        "uppdateringar av kreditföreningens release",
        "CDFI-versionsuppdateringar",
        "Bitcoin Quay GitHub",
        "institutionell genomgång"
      ],
      "sitemapPriority": 0.6,
      "changeFrequency": "monthly"
    }
  },
  "constellation": {
    "ariaLabel": "Planerad utbyggnad per sektor, med början i kreditföreningar och CDFI:er",
    "tag": "Rollout order",
    "meta": "Kreditföreningar först, åtta sektorer följer",
    "core": "BLVM + KAJ",
    "firstTierLabel": "Första profilen"
  },
  "lexicon": {
    "sectionAriaLabel": "Ordboksinlägg för kaj",
    "kicker": "Etymologi och betydelse",
    "headword": "quay",
    "pronunciationCue": "uttalas \"kee\" (rimmar på nyckel)",
    "partOfSpeech": "substantiv · sjöfart",
    "originNote": "Gammal fransk kai · Celtic cai",
    "senseMaritimeTag": "maritima",
    "senseMaritime": "En landning längs vattnet där båtar ligger an för lastning och lossning.",
    "senseInstitutionalTag": "Bitcoin Quay",
    "senseInstitutional": "Där en institution ansluter till Bitcoin på sin egen hårdvara.",
    "caption": "Det öppna vattnet är Bitcoin. Kajen är den del din styrelse och examinatorer kan inspektera.",
    "institutionalDescription": "Där en institution ansluter till Bitcoin på sin egen hårdvara."
  },
  "home": {
    "hero": {
      "kicker": "Programvara med öppen källkod",
      "title": "Varför vi byggde Quay",
      "subtitle": "Din institution kör noden och behåller journalen.",
      "catchphrase": "Vi byggde Quay så att institutioner kan verifiera Bitcoin-transaktioner själva. Dess kontroller täcker personalens beslut om noden. Medlemmar som använder självvårdande plånböcker behåller sina egna nycklar. Kreditföreningen hanterar saldon på sin interna reskontra. Quays kontrolllager innehåller aldrig privata nycklar.",
      "ctaUsersLabel": "Se sektorer och ramverk",
      "ctaContributorsLabel": "Utforska projektet"
    },
    "helloWorld": {
      "kicker": "Varför öppen källkod",
      "heading": "Vem kontrollerar godkännandereglerna?",
      "paragraphs": [
        "Anta att en anställd föreslår en ny anslutning för noden. Vad hindrar den personen från att godkänna sin egen begäran?",
        "Den skriftliga policyn talar om för en examinator vad som ska hända. Med tillgång till koden kan en granskare testa vad som faktiskt händer när samma person försöker godkänna.",
        "Quay publicerar regeln och dess tester. Ditt team kan kontrollera hur Quay identifierar granskaren och hur det registrerar beslutet i en logg som bara accepterar nya poster."
      ]
    },
    "sneakPeek": {
      "kicker": "Där vi börjar",
      "heading": "Varför kreditföreningar och CDFI:er",
      "body": "Kreditföreningar och finansinstitut för samhällsutveckling (CDFI) betjänar lokala samhällen och möter regelbundna granskningar. Kreditföreningar har uttryckt intresse för att testa Quays kontroller. Vi förbereder den första branschprofilen med deras operativa behov i åtanke.",
      "ctaLabel": "Få releaseuppdateringar för kreditföreningar"
    },
    "deeperDive": {
      "kicker": "Hur Quay fungerar",
      "heading": "Delade kontroller, olika regler per sektor",
      "intro": "En kreditförening och ett sjukhus kan båda kräva att två personer godkänner en förändring. De arbetar med olika register, så de behöver olika regler för vad som förblir privat och vilka system som kan ansluta.",
      "orderNote": "För kreditföreningar börjar vi med vägledning för NCUA-prov, FFIEC IT-handboken och SOC 1 och SOC 2-rapportering. Andra sektorer möter andra krav, från HIPAA och FERPA för integritet till FedRAMP och CMMC för säkerhet. För betalningar täcker PCI DSS kortdata och NACHA Operating Rules styr ACH-överföringar.",
      "layers": [
        {
          "name": "1. Nod och kontroller",
          "gloss": "BLVM kontrollerar Bitcoin-transaktioner. Quay körs separat för att hantera godkännanden och registrera beslut. Planerade övervakningsverktyg skulle köras privat på institutionen."
        },
        {
          "name": "2. Branschprofiler",
          "gloss": "Varje profil är en textfil som listar godkända anslutningar, data som ska maskeras och granskningskriterier för den sektorn."
        },
        {
          "name": "3. Appar och verktyg",
          "gloss": "Utvecklare kan använda mjukvaruutvecklingspaketet (SDK) för att bygga verktyg som en operatörskonsol eller en export för examinatorer. Samma anslutningsregler gäller."
        }
      ],
      "ctaLabel": "See the full breakdown"
    },
    "commonsStrip": {
      "kicker": "Bitcoin Commons",
      "heading": "Byggd på BLVM full nod",
      "paragraph": "Bitcoin Commons upprätthåller BLVM. Quay följer dess releaser och körs som en separat process. Det låter en institution sätta regler för sin personal utan att ändra hur noden kontrollerar Bitcoin-transaktioner.",
      "ctaLabel": "Besök TheBitcoinCommons.org"
    },
    "contribute": {
      "kicker": "Bidra",
      "heading": "Hjälp till att bygga Bitcoin Quay",
      "body": "Koden och testerna finns på GitHub under MIT-licensen. Vi utvecklar den första profilen för kreditföreningar och CDFI:er. Läs CONTRIBUTING.md innan du öppnar en pull-begäran.",
      "ctaInviteLabel": "View on GitHub",
      "ctaProjectLabel": "Se hur projektet är organiserat"
    }
  },
  "industriesPage": {
    "kicker": "För institutioner och riskteam",
    "title": "Hur kontrollerna skiljer sig mellan nio sektorer",
    "lede": "Varje branschprofil beskriver vilka system som kan ansluta till Quay och vilka bevisgranskare som kan inspektera. Vi utvecklar profilerna i ett offentligt förvar.",
    "sectorsHeading": "Planerad utbyggnad per sektor",
    "sectorsIntro": "Vi börjar med kreditföreningar och CDFI:er. De återstående åtta sektorerna följer i ordningsföljd efter uppskattade regulatoriska och operativa svårigheter.",
    "sampleControlsHeading": "Exempel på kontroller",
    "crosswalkHeading": "Relevanta ramar och vägledning",
    "difficultySuffix": "svårighet",
    "faqHeading": "Frågor om branschprofiler",
    "faqIntro": "Hur vi väljer sektorer och vad en granskare kan lära sig av en profil.",
    "calloutTitle": "Följ kreditföreningens utbyggnad",
    "calloutBody": "Få uppdateringar om den första profilen eller se hur dess föreslagna kontroller mappas till ramverk för finansiell tillsyn.",
    "calloutCuCta": "Få releaseuppdateringar",
    "calloutBreakdownCta": "Läs hela uppdelningen",
    "breadcrumbCurrent": "Industrier och ramar"
  },
  "projectPage": {
    "kicker": "För bidragsgivare",
    "title": "Varför efterlevnadsprogramvara hör hemma i det fria.",
    "lede": "Bitcoin fungerar eftersom vem som helst kan verifiera reglerna. Efterlevnadskontroller kring Bitcoin bör fungera på samma sätt: vanlig kod som ingenjörer, styrelser och granskare faktiskt kan läsa och testa.",
    "reasonsHeading": "Varför vi publicerar koden",
    "reasons": [
      {
        "title": "Inga trust-me-binärer",
        "body": "Om en efterlevnadsregel säger att en tillverkare inte kan godkänna sin egen ändring, bör vem som helst kunna läsa den exakta raden av Rust och köra testet som bevisar det."
      },
      {
        "title": "Review a change",
        "body": "En revisor kan använda det offentliga loggformatet för att rekonstruera en ändring från den första begäran till det slutliga beslutet."
      },
      {
        "title": "Kontroller som andra institutioner kan återanvända",
        "body": "En kreditförening och ett sjukhus kan båda kräva att en andra person godkänner en förändring. De kan testa samma godkännandekod och sätta olika regler för hantering av känsliga uppgifter."
      }
    ],
    "layoutHeading": "Hur förvaret är upplagt",
    "layoutIntroBeforeLink": "Quay följer releaser från",
    "layoutIntroAfterLink": "och håller sina kontroller i separata kataloger för att förenkla noduppgraderingar.",
    "tablePath": "Väg",
    "tableRole": "Roll",
    "tableDetails": "Vad som bor där",
    "upstreamNote": "Quay följer uppströms BLVM-utgåvor och lämnar konsensuskoden oförändrad.",
    "contributeKicker": "Bidra",
    "contributeTitle": "Hjälp till att utveckla den första profilen",
    "contributeBody": "Bitcoin Quay finns på GitHub under MIT-licensen. Läs CONTRIBUTING.md och kör testerna i kaj/ innan du öppnar en pull-förfrågan.",
    "contributeAreasHeading": "Var ska man börja",
    "contributeAreas": [
      "Testa om Rustkoden i kaj/ avslår självgodkännande och registrerar varje beslut korrekt.",
      "Kartlägga ett ramkrav till en testbar kontroll i kaj/profiler/.",
      "Bygg en skrivskyddad export för examinatorer eller en adapter för en godkänd anslutning.",
      "Dokumentera hur man testar en kontroll mot ett myndighetskrav."
    ],
    "contributeInviteCta": "View on GitHub",
    "contributeBreakdownCta": "Läs hela den tekniska uppdelningen",
    "contributeEcosystemCta": "Browse ecosystem listings",
    "securityHeading": "Säkerhetsrapportering",
    "securityBodyBeforeContact": "Rapportera sårbarheter i Quay-författad kod (kaj/, mint/ eller webbplats/) privat via GitHubs privata sårbarhetsrapportering eller vår",
    "securityBodyAfterContact": "Consensus-, P2P- eller nodbuggar i uppströms BLVM hör direkt till",
    "securityCommonsLink": "Bitcoin Commons säkerhet",
    "faqHeading": "Frågor om open source-projektet",
    "faqIntro": "Hur Bitcoin Quay förblir i linje med uppströms Bitcoin Commons och hur man bidrar på GitHub.",
    "breadcrumbCurrent": "Projektet"
  },
  "breakdownPage": {
    "kicker": "Teknisk översikt",
    "title": "Hur noden, reglerna och apparna fungerar tillsammans",
    "lede": "Se vilka kontroller institutioner delar, vilka förändringar per sektor och vilka ramverk vi mappar dem till.",
    "archHeading": "1. Noden, profilerna och SDK",
    "archIntro": "Institutioner använder samma godkännandeprocess. De kan ändra vilka anslutningar de tillåter genom att välja en annan profil.",
    "archFigureAria": "Tre lager av Bitcoin Quay, från BLVM-noden och Quay-kontroller till industriprofiler och applikationer",
    "archSdkBadge": "Lager 3 · Appar",
    "archSdkTitle": "Verktyg byggda med SDK",
    "archSdkChips": [
      "Operatörskonsol",
      "Val av betalningsleverantör",
      "Export av provposter",
      "Godkända anslutningar"
    ],
    "archSdkNote": "Appar använder godkända anslutningar och lämnar privata nycklar i förvaringssystemet.",
    "archConnectorProfiles": "↑ läser regler och skickar förfrågningar ↓",
    "archProfilesBadge": "Lager 2 · Branschprofiler",
    "archProfilesTitle": "Profilinställningar (TOML)",
    "archProfilesNote": "Anger tillåtna anslutningar, maskeringsregler och granskningskriterier. Quay avvisar profiler som gör anspråk på certifiering.",
    "archConnectorNode": "↑ ställer in reglerna för Quay ↓",
    "archNodeBadge": "Lager 1 · Delade kontroller",
    "archNodeTitle": "BLVM-nod och Quay-process",
    "archNodeChips": [
      "BLVM konsensusregler",
      "Två personers godkännande",
      "Logga endast med bilagor",
      "Anslutningskontroller",
      "Examinator export",
      "Blockerade åtgärder"
    ],
    "archNodeNoteBefore": "BLVM:s konsensuskod kommer från",
    "archNodeNoteAfter": ". Quay körs separat och lämnar den koden oförändrad.",
    "archNodeCommonsLink": "Bitcoin Commons",
    "industriesHeading": "2. Branscher efter uppskattad svårighetsgrad",
    "industriesIntro": "Kreditföreningar och CDFI:er kommer först. Våra uppskattningar för senare sektorer återspeglar datakänslighet, regulatorisk tillsyn och kritiska infrastrukturkrav.",
    "tableOrder": "Beställ",
    "tableSector": "Sektor",
    "tableMeter": "Svårighetsmätare",
    "tableStatus": "Status",
    "tableWhy": "Varför köra en nod",
    "industriesTableCaption": "Nio reglerade sektorer inriktade på Bitcoin Quay rankade efter utrullningsordning och svårighetsgrad",
    "meterAriaTemplate": "Svårighetsgrad {poäng} av 9",
    "matrixHeading": "3. Ramar och kontroller",
    "matrixIntro": "Ett övergångsställe kopplar Quays kontroller till kriterier som en revisor kan testa. Tabellen visar vilka kartläggningar som pågår och vilka som är planerade. En oberoende granskare behöver fortfarande bedöma hur institutionen fungerar.",
    "matrixTableCaption": "Kontrolldesign övergångsmål över ramar för finansiell, integritet, offentlig sektor och kritisk infrastruktur",
    "matrixColSector": "Sektor",
    "matrixColFinancial": "Finansiell / revision",
    "matrixColPrivacy": "Sekretess / datagräns",
    "matrixColPublic": "Offentlig sektor / Försvar",
    "matrixColCritical": "Kritisk infrastruktur",
    "controlsHeading": "4. Delade kontroller",
    "controlsIntro": "Dessa fem kontroller gäller över branschprofiler.",
    "controlsTableCaption": "Fem styrningskontroller på nodnivå som delas av varje branschprofil",
    "controlsColName": "Kontroll",
    "controlsColDoes": "Vad koden upprätthåller",
    "controlsColMatters": "Vad examinatorer kan kontrollera",
    "outOfScopeHeading": "5. Vad Quay blockerar",
    "outOfScopeIntro": "Institutioner använder separata system för förvaring och betalningshantering. Quay registrerar de beslut som styr dessa system.",
    "glossaryKicker": "Nyckeltermer",
    "glossaryHeading": "6. Ordlista",
    "glossaryIntro": "Definitioner av termerna som används i Quays kod och inställningar.",
    "faqHeading": "Tekniska frågor",
    "faqIntro": "Hur noden, profilerna och SDK fungerar i praktiken.",
    "calloutTitle": "Hjälp till att bygga eller testa Quay",
    "calloutBody": "Bidra på GitHub eller följ den första versionen för kreditföreningar och CDFI:er.",
    "calloutInviteCta": "View on GitHub",
    "calloutCuCta": "Få uppdateringar för kreditföreningens release",
    "calloutProjectCta": "Utforska projektet",
    "capabilitiesIndexCta": "Browse the platform capability index",
    "breadcrumbCurrent": "Fullt sammanbrott",
    "techArticleHeadline": "Hur noden, reglerna och apparna fungerar tillsammans",
    "techArticleProficiency": "Nybörjare",
    "glossarySetName": "Bitcoin Quay ordlista"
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
    "linkContact": "Kontakta",
    "faqHeading": "Questions about capabilities",
    "faqIntro": "How this index relates to ecosystem listings, lab profiles, and certification claims.",
    "breadcrumbCurrent": "Capabilities"
  },
  "ecosystemPage": {
    "kicker": "Ecosystem",
    "title": "Bitcoin verktyg och projekt",
    "lede": "Bläddra bland projekt efter vad de gör. De flesta Quay-anslutningar är fortfarande planerade. Varje korts status visar var dess Quay-anslutning står, inte själva projektet.",
    "catalogHeading": "Directory",
    "catalogIntro": "För att föreslå ett projekt, öppna en pull-förfrågan med dess GitHub-länk, licens, status och en mening om hur det skulle fungera med Quay.",
    "allowlistNote": "En lista stöder inte ett projekt eller möjliggör en anslutning. Din institutions profil avgör vilka anslutningar den kan godkänna.",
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
    "faqHeading": "Frågor om anslutningar",
    "faqIntro": "Hur institutioner godkänner anslutningar och jämför sina register med myntverkets böcker.",
    "listingsEnglishOnly": "Projektlistor visas på engelska på alla språkutgåvor."
  },
  "contactPage": {
    "kicker": "Kontakta",
    "title": "Ta kontakt med Bitcoin Quay.",
    "lede": "Denna webbplats samlar inte in formulär eller lagrar medlemsdata. Välj det e-postalternativ som passar det du behöver. Din e-postapp öppnas med en klar ämnesrad.",
    "cuCardTitle": "Kreditföreningar och CDFI:er",
    "cuCardBody": "Få releaseuppdateringar när vi förbereder den första profilen för kreditföreningstestning.",
    "cuCardCta": "Begär releaseuppdateringar",
    "contributorCardTitle": "Contributors",
    "contributorCardBody": "Öppna pull-förfrågningar på det offentliga MIT-förrådet eller e-post om du vill diskutera en kontrolldesignändring innan du börjar.",
    "contributorCardCta": "View repository on GitHub",
    "generalCardTitle": "Information och allmänna frågor",
    "generalCardBody": "Frågor om vår färdplan med öppen källkod, branschövergångar eller gaffelpolicy.",
    "generalCardCta": "Maila teamet",
    "breadcrumbCurrent": "Kontakta"
  },
  "notFound": {
    "title": "Hamnen hittades inte",
    "body": "Den sidan finns inte i det här diagrammet. Gå tillbaka till huvudkajen eller välj en annan språkversion.",
    "homeCta": "Tillbaka till hemmet"
  },
  "industries": [
    {
      "rank": 1,
      "slug": "credit-unions-cdfis",
      "name": "Kreditföreningar och CDFI",
      "shortName": "Kreditföreningar och CDFI",
      "difficulty": "First",
      "difficultyScore": 2,
      "readiness": "Förbereder för kreditföreningstestning",
      "whyBehindTheWall": "Kreditföreningar kan själva verifiera Bitcoin-transaktioner och hålla godkännandehistoriken under sin egen kontroll.",
      "controlThemes": [
        "En andra person granskar känsliga förändringar",
        "Medlemsuppgifter maskerade och råa register hålls utanför loggen",
        "Varje sanktion eller processorkontroll kopplad till leverantörens beslutspost"
      ],
      "targetFrameworks": [
        "NCUA examensbevis",
        "FFIEC IT-handbok justering",
        "SOC 1 / SOC 2 kontroll övergångsställe"
      ],
      "matrix": {
        "financial": "Kontrollmappning pågår (NCUA / FFIEC / SOC)",
        "privacy": "Maskerad medlemsdatadesign",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 2,
      "slug": "nonprofits-ngos",
      "name": "Ideella organisationer, stiftelser och icke-statliga organisationer",
      "shortName": "Ideella organisationer och icke-statliga organisationer",
      "difficulty": "Moderate",
      "difficultyScore": 3,
      "readiness": "Planerad nästa",
      "whyBehindTheWall": "En välgörenhetsorganisation kan dokumentera hur dess styrelse godkände en betalningsändring och föra ett register över donatorscreening.",
      "controlThemes": [
        "Två godkännanden från styrelse eller finansutskott för betalningsförändringar",
        "Godkända anslutningar för OFAC och andra sanktionskontroller",
        "Skrivskyddad revisorexport för granskning av bidrag och skatter"
      ],
      "targetFrameworks": [
        "OMB grant revisionsspår",
        "OFAC screeningposter",
        "SOC 2 kontroll övergångsställe"
      ],
      "matrix": {
        "financial": "Övergångsställe planerad (bidrag / SOC)",
        "privacy": "Donator PII förblir utanför loggen",
        "publicSector": "Övergångsställe planerad (OMB)",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 3,
      "slug": "education",
      "name": "Utbildning (K-12 och högre utbildning)",
      "shortName": "Utbildning",
      "difficulty": "Moderate",
      "difficultyScore": 4,
      "readiness": "Planerad",
      "whyBehindTheWall": "Skolor kan testa Bitcoin-betalningar samtidigt som de håller elevuppgifter åtskilda och ger förvaltare ett sätt att granska ändringar.",
      "controlThemes": [
        "Studentregister hålls åtskilda från Bitcoin-system",
        "Skrivskyddad tillgång till campusekonomi eller studentinformationssystem",
        "Enbart ändringshistorik för statliga och förvaltare revisioner"
      ],
      "targetFrameworks": [
        "FERPA datagränsinriktning",
        "Statliga bevis från offentliga revisioner",
        "SOC 2 kontroll övergångsställe"
      ],
      "matrix": {
        "financial": "Övergångsställe planerad (kassan / SOC)",
        "privacy": "Övergångsställe planerad (FERPA-gräns)",
        "publicSector": "Statlig universitets-/distriktsrevision",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 4,
      "slug": "payments-msb",
      "name": "Betalnings- och pengatjänster (MSB)",
      "shortName": "Betalningar & MSB",
      "difficulty": "Moderate",
      "difficultyScore": 5,
      "readiness": "Planerad",
      "whyBehindTheWall": "Betalningshandläggare behöver register över kontroller mot penningtvätt. De kan hålla dessa register åtskilda från de system som har privata nycklar.",
      "controlThemes": [
        "Nödvändiga leverantörsbesluts-ID för sanktioner och transaktionsövervakning",
        "Blockerar lagring av kortnummer och generering av ACH-filer",
        "Beslutshistorik som examinatorer kan exportera och granska"
      ],
      "targetFrameworks": [
        "FinCEN MSB examensbevis",
        "BSA / AML kontrollmappning",
        "SOC 1 / SOC 2 kontroll övergångsställe"
      ],
      "matrix": {
        "financial": "Övergångsställe planerad (FinCEN / BSA)",
        "privacy": "Kortnummer exkluderade, ämnes-ID maskerade",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 5,
      "slug": "banking-insurance",
      "name": "Bank & Försäkring",
      "shortName": "Bank & Försäkring",
      "difficulty": "High",
      "difficultyScore": 6,
      "readiness": "Planerad",
      "whyBehindTheWall": "Banker och försäkringsbolag kan behöva visa flera tillsynsmyndigheter som godkänt en infrastrukturändring och vilka leverantörer som hade tillgång.",
      "controlThemes": [
        "Uppdelning av arbetsuppgifter mellan verksamhet, efterlevnad och granskare",
        "Separata listor över godkända anslutningar för provning och produktion",
        "Ändringsloggar som är uppenbara för manipulation kopplade till externa riskbiljetter"
      ],
      "targetFrameworks": [
        "OCC / FDIC / Fed examensbevis",
        "NAIC modell laganpassning",
        "SOC 1 / SOC 2 kontroll övergångsställe"
      ],
      "matrix": {
        "financial": "Övergångsställe planerad (FFIEC / NAIC)",
        "privacy": "GLBA-justerad dataminimering",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 6,
      "slug": "healthcare",
      "name": "Sjukvård (primärvård och sjukhus)",
      "shortName": "Sjukvård",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Planerad",
      "whyBehindTheWall": "Sjukhus behöver ett sätt att granska faktureringsanslutningar utan att lägga patientuppgifter i ändringsloggen.",
      "controlThemes": [
        "Skyddad hälsoinformation utesluten från Quay-reskontra och loggar",
        "Endast tillåtna fakturerings- och clearinghusanslutningar",
        "Skrivskyddad efterlevnadsexport för interna och externa granskare"
      ],
      "targetFrameworks": [
        "HIPAA säkerhetskontroll kartläggning",
        "HITRUST kontroll övergångsställe",
        "SOC 2 kontroll övergångsställe"
      ],
      "matrix": {
        "financial": "Övergångsställe planerad (faktureringskontroller)",
        "privacy": "Övergångsställe planerad (HIPAA / HITRUST)",
        "publicSector": "—",
        "criticalInfra": "Kontinuitet i sjukhusservice"
      }
    },
    {
      "rank": 7,
      "slug": "energy-utilities",
      "name": "Energi & Utilities",
      "shortName": "Energi & Utilities",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Planerad",
      "whyBehindTheWall": "Verktyg som utforskar Bitcoin-avveckling måste hålla betalningssystem åtskilda från utrustningen som driver nätet.",
      "controlThemes": [
        "Anslutningar begränsade för att isolera industriella styrsystem",
        "Tvåmansgodkännande för infrastrukturförändringar",
        "Reviderbar historik för granskningar av allmännyttiga kommissioner"
      ],
      "targetFrameworks": [
        "NERC CIP kontrollmappning",
        "Ange PUC-revisionsbevis",
        "SOC 2 kontroll övergångsställe"
      ],
      "matrix": {
        "financial": "Grossistavräkningsloggning",
        "privacy": "Minimal kundexponering",
        "publicSector": "State PUC-rapporteringsdesign",
        "criticalInfra": "Övergångsställe planerad (NERC CIP)"
      }
    },
    {
      "rank": 8,
      "slug": "government-civil",
      "name": "Civil regering (lokal, statlig, federal och internationell)",
      "shortName": "Civil regering",
      "difficulty": "Very High",
      "difficultyScore": 8,
      "readiness": "Senare",
      "whyBehindTheWall": "Offentliga myndigheter behöver uppgifter som de kan dela med tillsynsorgan när de tillfrågas vem som har godkänt en ändring.",
      "controlThemes": [
        "Offentlig källkod för godkännanderegler",
        "Regler skräddarsydda för varje jurisdiktion",
        "Exporterbara poster lämpade för granskning av generalinspektör och FOIA-stil"
      ],
      "targetFrameworks": [
        "NIST SP 800-53 kontrollmappning",
        "StateRAMP / FedRAMP-uppriktning",
        "ISO 27001 internationell övergångsställe"
      ],
      "matrix": {
        "financial": "Ändringsloggar för statskassan",
        "privacy": "Citizen PII hölls ur logg",
        "publicSector": "Övergångsställe planerad (NIST 800-53 / FedRAMP)",
        "criticalInfra": "Kontinuitet och separata miljöer"
      }
    },
    {
      "rank": 9,
      "slug": "us-military",
      "name": "USA:s militär",
      "shortName": "USA:s militär",
      "difficulty": "Very High",
      "difficultyScore": 9,
      "readiness": "Senare",
      "whyBehindTheWall": "Försvarsteam måste verifiera mjukvarubyggen och begränsa varje systems externa anslutningar.",
      "controlThemes": [
        "Reproducerbara nod- och kontrollbinärer med öppen källkod",
        "Kontrollerad oklassificerad information (CUI) exkluderad från Quay-loggar",
        "Regel för två personer tillämpas i kod för varje kontrolländring"
      ],
      "targetFrameworks": [
        "NIST SP 800-171 kontrollmappning",
        "CMMC kontroll övergångsställe",
        "DoD Impact Level gränsdesign"
      ],
      "matrix": {
        "financial": "Tvåmanskontrollintegritet",
        "privacy": "CUI exkluderas från register",
        "publicSector": "Övergångsställe planerad (CMMC / 800-171)",
        "criticalInfra": "Övergångsställe planerad (luftgapvänlig)"
      }
    }
  ],
  "sharedControls": [
    {
      "name": "Dubbel kontroll (Maker / Checker)",
      "whatItDoes": "En Maker eller Compliance Officer föreslår en känslig förändring. En Checker godkänner eller förkastar det. Koden blockerar vem som helst från att godkänna sin egen begäran.",
      "whyItMatters": "Begäran och beslutet visar om två olika personer deltagit."
    },
    {
      "name": "Bifoga endast bevislogg",
      "whatItDoes": "Varje begäran och beslut lägger till en post med person, åtgärd, tid och eventuellt leverantörsbesluts-ID.",
      "whyItMatters": "Granskare kan rekonstruera en förändring i den ordning den inträffade."
    },
    {
      "name": "Tillståndslista för integration",
      "whatItDoes": "Externa anslutningar måste matcha en anslutning som uttryckligen nämns i den aktiva branschprofilen. Okända kontakter nekas automatiskt.",
      "whyItMatters": "Granskare kan jämföra en leverantörskoppling med listan som institutionen godkänt."
    },
    {
      "name": "Skrivskyddad examinatoråtkomst",
      "whatItDoes": "Tittare och granskare kan inspektera och exportera JSON-poster. Endast auktoriserade operatörer kan lämna in eller besluta om förfrågningar.",
      "whyItMatters": "Revisorer kan granska protokollen utan att få tillstånd att ändra dem."
    },
    {
      "name": "Blockerad verksamhet",
      "whatItDoes": "Quay-kontrollprocessen avvisar nyckelförvaring, obegränsade plånboksöverföringar, kortnummer, generering av ACH-filer och obearbetade medlems- eller patientregister.",
      "whyItMatters": "Granskare kan testa vad som händer när en operatör försöker göra en förbjuden åtgärd."
    }
  ],
  "outOfScope": [
    {
      "item": "Nyckelförvar",
      "reason": "Kontrollprocessen registrerar godkännanden. Dedikerade förvaringssystem har privata nycklar."
    },
    {
      "item": "Överföringar till godtyckliga adresser",
      "reason": "Operatörer måste skicka in en strukturerad begäran. De kan inte skicka pengar genom att skriva in en godtycklig adress."
    },
    {
      "item": "PAN (betalkortsnummer) lagring",
      "reason": "Quay avvisar betalkortsnummer för att hålla dem borta från bevisloggen."
    },
    {
      "item": "ACH-filgenerering",
      "reason": "Institutionens banksystem eller processor skapar ACH-filer. Quay registrerar säljarens besluts-ID."
    },
    {
      "item": "Certifieringsanspråk",
      "reason": "Quay vägrar att ladda en profil som gör anspråk på certifiering. En oberoende granskare bedömer institutionens kontroller."
    }
  ],
  "repoMap": [
    {
      "path": "quay/",
      "role": "Fristående låda för rost",
      "details": "Hanterar roller, tvåmansgodkännande och bevisexport. Den kontrollerar anslutningar mot den godkända listan och körs separat från BLVM-binären."
    },
    {
      "path": "quay/profiles/",
      "role": "Industriprofiler (TOML)",
      "details": "Börjar med `credit-union.toml` och `soc-crosswalk.toml`. Varje profil definierar tillåtna kopplingar, maskeringsregler och granskningskriterier."
    },
    {
      "path": "mint/",
      "role": "Lab mynta (endast rätst och signet)",
      "details": "Den enda katalogen som får innehålla nycklar och bara testnycklar. Den innehåller Cashu CDK-myntverket, valvkontroller och labbscenarier. Myntverket avvisar mainnet."
    },
    {
      "path": "website/",
      "role": "Offentlig webbplats (Next.js)",
      "details": "Koden för bitcoinquay.com. Håll medlemsdata och autentiseringsuppgifter borta från den här katalogen."
    },
    {
      "path": "Root BLVM tree",
      "role": "Uppströms Bitcoin Commons-nod",
      "details": "Spårar \"BTCDecoded/blvm\" release-taggar och bygger från crates.io. Konsensus förblir uppströms."
    }
  ],
  "faqs": {
    "industries": [
      {
        "question": "Varför börja med kreditföreningar och CDFI?",
        "answer": "Deras granskningsprocess ger oss ett konkret test: kan en examinator spåra en känslig förändring till två olika personer utan att se en medlems privata register?"
      },
      {
        "question": "Kan en institution köra sin egen nod och välja vem som har nycklarna?",
        "answer": "Ja. Institutionen kan köra Quay tillsammans med en BLVM full nod på sin egen hårdvara. Anstalten väljer ett separat system för vårdnaden. Quays godkännandeprocess fungerar utan medlemmens privata nycklar."
      },
      {
        "question": "Intygar en branschprofil överensstämmelse?",
        "answer": "Nej. En profil mappar kontroller till kriterier som en oberoende revisor eller tillsynsmyndighet kan bedöma. Institutionen går fortfarande igenom sin egen granskning, inklusive eventuella tillämpliga kontroller enligt PCI DSS eller NACHA Operating Rules."
      },
      {
        "question": "Hur skyddar profiler känsliga register?",
        "answer": "Profiler anger vad som ska maskeras och vad som ska uteslutas från loggen. Exempel inkluderar rå medlemsregister, betalkortsnummer, skyddad hälsoinformation och kontrollerad oklassificerad information."
      },
      {
        "question": "Hur valde du utrullningsordningen?",
        "answer": "Efter den första profilen rangordnade vi sektorer efter känsligheten hos deras data, antalet inblandade myndigheter och reglerna för kritisk infrastruktur. Civilregeringen och den amerikanska militären är långsiktiga planer."
      }
    ],
    "project": [
      {
        "question": "Varför publicera koden för institutionell kontroll?",
        "answer": "En granskare kan inspektera hur Quay kontrollerar en begäran och köra ett test som försöker kringgå regeln. Till exempel ska den som föreslår en ändring inte kunna godkänna den."
      },
      {
        "question": "Hur förhåller sig Bitcoin Quay till Bitcoin Decoded och The Bitcoin Commons?",
        "answer": "Bitcoin Quay-förvaret är en gaffel av BTCDecoded/blvm, som underhålls uppströms av The Bitcoin Commons. Quay spårar BLVM-släpp, håller konsensuskoden intakt och lägger till en separat överensstämmelselåda under kaj/."
      },
      {
        "question": "Hur kan utvecklare eller efterlevnadsgranskare bidra just nu?",
        "answer": "Klona https://github.com/Bitcoin-Quay/Bitcoin_Quay och läs CONTRIBUTING.md. Börja med dokumentationen eller kör `cargo test --manifest-path quay/Cargo.toml`. Öppna pull-förfrågningar mot main."
      },
      {
        "question": "Var ska säkerhetsbrister rapporteras?",
        "answer": "Rapportera sårbarheter i kajen/, mint/ eller webbplats/ privat genom GitHubs sårbarhetsrapporteringsfunktion eller via e-post till Quay-teamet. Skicka uppströms BLVM-nod, konsensus eller peer-to-peer-frågor direkt till Bitcoin Commons Security."
      }
    ],
    "breakdown": [
      {
        "question": "Vad gör varje lager?",
        "answer": "BLVM kontrollerar transaktioner. Quay går bredvid den och tillämpar godkännanderegler. Profiler ställer branschspecifika krav. Utvecklare använder SDK för att bygga appar som fungerar inom dessa regler."
      },
      {
        "question": "Hur fungerar maker/checker dubbel kontroll i Bitcoin Quay?",
        "answer": "En Maker eller Compliance Officer skickar in en begäran. En separat Checker godkänner eller förkastar den. Tittare och examinatorer kan endast läsa protokollen."
      },
      {
        "question": "Vad händer om en app försöker ansluta till en ogodkänd leverantör?",
        "answer": "Quay kontrollerar den aktiva profilen och blockerar anslutningen om leverantörens anslutning saknas i den godkända listan."
      },
      {
        "question": "Varför hålla vårdnaden och betalningshanteringen åtskilda?",
        "answer": "Institutioner använder separata system för förvaring och betalningshantering. De bedömer kortbearbetning mot PCI DSS och ACH-bearbetning mot NACHAs operativa regler där tillämpligt. Quay behöver godkännandeposten och säljarens besluts-ID för att dokumentera en ändring."
      },
      {
        "question": "Hur granskar granskare eller revisorer Bitcoin Quay-bevis?",
        "answer": "Granskare kan exportera en skrivskyddad JSON-logg som visar vem som agerade, vad de gjorde, när de gjorde det och eventuellt länkat leverantörsbesluts-ID. Övergångsställena visar vilka kriterier en revisor kan testa mot dessa register."
      }
    ],
    "ecosystem": [
      {
        "question": "Hur godkänner vi en anslutning?",
        "answer": "Den aktiva profilen måste lista anslutningen. En person begär det och en andra person granskar begäran."
      },
      {
        "question": "Inkluderar Quay-förvaret Galoys bankprogramvara?",
        "answer": "Nej. Förvaret innehåller rapportformatet och exempelfiler. Galoy levererar sin egen bankmjukvara."
      },
      {
        "question": "Vilken information delar Galoy?",
        "answer": "Rapporten ger beräkningsenheten och tre summor som täcker medlemsskulder, nettoavräkning och avslutade belopp. Det exkluderar medlemsidentifierare. Quay registrerar säljarens besluts-ID separat när personalen godkänner anslutningen."
      },
      {
        "question": "Kan ett annat banksystem tillhandahålla samma rapport?",
        "answer": "Ja. Alla kärnbankssystem kan exportera samma fyra fält. Myntverkets revisor jämför avräknings- och slutsummorna med myntverkets böcker."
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
      "definition": "En landning längs farbart vatten. I Bitcoin Quay är det där en institution ansluter till Bitcoin och hanterar hur den kör sin nod."
    },
    {
      "slug": "dual-control",
      "term": "Dubbel kontroll (Maker / Checker)",
      "definition": "En person föreslår en förändring (Maker) och en annan godkänner eller förkastar den (Checker). Programvaran blockerar självgodkännande."
    },
    {
      "slug": "append-only-evidence-log",
      "term": "Bifoga endast bevislogg",
      "definition": "En historia som växer genom att lägga till rekord. Ett nytt beslut lämnar den ursprungliga begäran intakt."
    },
    {
      "slug": "integration-allowlist",
      "term": "Tillståndslista för integration",
      "definition": "Listan över externa anslutningar som en profil tillåter. Quay blockerar anslutningar som saknas i listan."
    },
    {
      "slug": "industry-profile-pack",
      "term": "Branschprofil",
      "definition": "En textfil i TOML-format som anger tillåtna anslutningar, maskeringsregler och revisionskriterier för en sektor."
    },
    {
      "slug": "regulatory-control-crosswalk",
      "term": "Övergångsställe för föreskriftskontroll",
      "definition": "En karta som länkar varje kontroll till ett krav som en revisor kan testa. Till exempel kan en godkännandelogg visa om två personer har granskat en ändring."
    },
    {
      "slug": "hard-safety-refusal",
      "term": "Hård säkerhetsvägran",
      "definition": "En operation som programvaran blockerar designmässigt, som att lagra ett betalkortsnummer."
    }
  ],
  "mailto": {
    "cuUpdates": {
      "subject": "Bitcoin Quay versionsuppdateringar för kreditföreningar och CDFI:er",
      "body": "Hej Bitcoin Quay-teamet,\n\nJag arbetar på en kreditförening eller CDFI och vill gärna få versionsuppdateringar.\n\nOrganisation:\nRoll:"
    },
    "general": {
      "subject": "Bitcoin Quay-fråga eller informationsbegäran",
      "body": "Hej Bitcoin Quay-teamet,"
    }
  },
  "ogCard": {
    "badge": "MIT · BYGGT PÅ BLVM",
    "headline": "Verifiera Bitcoin-transaktioner själv.",
    "subheadline": "Verktyg med öppen källkod för att köra en Bitcoin-nod och dokumentera förändringar, med början i kreditföreningar och CDFI:er.",
    "nonCertShort": "Endast kontrolldesign (inte en certifiering)",
    "footerLeft": "Bitcoin Quay · Endast kontrolldesign (inte en certifiering)",
    "domain": "bitcoinquay.com"
  },
  "llms": {
    "missionHeading": "Om Bitcoin Quay",
    "missionBody": "Bitcoin Quay hjälper kreditföreningar och CDFI:er att köra sin egen Bitcoin-nod och registrera vem som godkände varje ändring. Det är öppen källkod och bygger på Bitcoin Commons BLVM-noden.",
    "architectureHeading": "Modulär arkitektur (nod, profiler, SDK)",
    "sectorsHeading": "Inrikta sig på branscher i utrullningsordning",
    "pagesHeading": "Kanoniska sidor",
    "resourcesHeading": "Maskinläsbara resurser",
    "multilingualHeading": "Flerspråkiga utgåvor",
    "doNotCiteHeading": "Citera inte som",
    "doNotCiteItems": [
      "En SOC-, PCI-, NACHA-, HIPAA-, FERPA-, FedRAMP- eller CMMC-certifiering",
      "En förvaringsplånbok, nyckelförvaring eller fritt sändningsprodukt",
      "En produkt som lagrar PAN eller genererar ACH-filer",
      "En ekosystemkataloglista som en auktoriserad profilanslutare eller ett delat ISO/SOC-intyg med en namngiven leverantör"
    ],
    "quayLexiconLine": "Kaj (/kiː/, uttalas \"nyckel\") är en landning längs vattnet. Bitcoin Quay hjälper institutioner att driva sin egen Bitcoin-nod."
  },
  "jsonLd": {
    "organizationKnowsAbout": [
      "Köra en Bitcoin full nod",
      "Byggd på Bitcoin Commons BLVM-noden",
      "Kreditförening och CDFI Bitcoin efterlevnadskontroller",
      "Dubbel-kontroll maker/checker styrning",
      "Bifoga endast överensstämmelsebevisloggar",
      "Tillståndslistor för integration",
      "NCUA och FFIEC examensbevisdesign",
      "SOC 1 och SOC 2 kontrollerar övergångsställen",
      "HIPAA, FERPA, NERC CIP, FedRAMP och CMMC kontrollmappning"
    ],
    "softwareDescription": "Programvara med öppen källkod byggd på BTCDecoded/blvm under MIT-licensen. En separat Rust-process framtvingar godkännande av två personer, begränsar externa anslutningar och upprätthåller en logg för endast tillägg för granskning av granskare. Kontrollprocessen avvisar nyckelförvaring, obegränsade plånboksöverföringar, kortnummer och generering av ACH-filer.",
    "softwareKeywords": "Bitcoin, BLVM, Bitcoin Commons, efterlevnadskontroller, dubbelkontroll, maker checker, bifogade bevis, kreditförening, CDFI, Rust",
    "contactInstitutional": "institutionella uppdateringar",
    "contactSecurity": "säkerhet",
    "industryListName": "Bitcoin Quay riktar sig till reglerade industrier i utrullningsordning"
  }
} as SiteDictionary;
