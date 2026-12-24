import type { SiteDictionary } from "@/lib/i18n/types";

export const csDictionary: SiteDictionary = {
  "locale": "cs",
  "siteTagline": "Open source nástroje pro instituce, které mohou provozovat svůj vlastní bitcoinový uzel a ukázat, jak to funguje.",
  "description": "Bitcoin Quay pomáhá družstevním záložnám a CDFI provozovat vlastní bitcoinový uzel a zaznamenávat, kdo schválil každou změnu. Je to open source a je postaven na uzlu Bitcoin Commons BLVM.",
  "nonCertificationNotice": "Bitcoin Quay je v aktivním vývoji. Nepoužívejte produkční data členů nebo zákazníků. Quay poskytuje návrhy ovládání a neuděluje regulační schválení ani certifikaci.",
  "difficultyLabels": {
    "First": "Za prvé",
    "Moderate": "Mírný",
    "High": "Vysoká",
    "Very High": "Velmi vysoká"
  },
  "shell": {
    "skipLink": "Přejít na hlavní obsah",
    "wordmarkBitcoin": "BITCOIN",
    "wordmarkQuay": "QUAY",
    "nav": {
      "home": "Domů",
      "industries": "Průmyslová odvětví",
      "project": "Projekt",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Členění",
      "contact": "Kontakt"
    },
    "footBrand": "Postaveno na BTCDecoded/blvm s nezměněným konsensuálním kódem. Licencováno pod MIT. Zdroj dostupný na GitHubu.",
    "footNotice": "Bitcoin Quay je v aktivním vývoji. Nepoužívejte produkční data členů nebo zákazníků. Quay poskytuje návrhy ovládání a neuděluje regulační schválení ani certifikaci.",
    "footLinks": {
      "industries": "Průmyslová odvětví",
      "project": "Projekt",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Členění",
      "contact": "Kontakt",
      "commons": "Bitcoin Commons",
      "sitemap": "Sitemap",
      "llms": "Shrnutí LLM"
    }
  },
  "switcher": {
    "heroAriaLabel": "Jazykové verze stránek",
    "heroLabel": "13 jazyků",
    "headerAriaLabel": "Vyberte jazyk",
    "headerMenuId": "header-lang-menu",
    "footerAriaLabel": "Jazykový adresář"
  },
  "breadcrumbs": {
    "ariaLabel": "Strouhanka",
    "home": "Domů"
  },
  "faqSection": {
    "kicker": "Otázky a odpovědi",
    "defaultHeading": "Běžné otázky",
    "defaultIntro": "Otázky ohledně toho, jak fungují ovládací prvky Quay."
  },
  "routes": {
    "home": {
      "key": "home",
      "path": "/",
      "navLabel": "Domů",
      "title": "Bitcoin Quay | Spusťte svůj vlastní bitcoinový uzel",
      "ogTitle": "Spusťte svůj vlastní bitcoinový uzel. Ukaž, jak to běží.",
      "description": "Bitcoin Quay pomáhá družstevním záložnám a CDFI provozovat vlastní bitcoinový uzel a zaznamenávat, kdo schválil každou změnu. Je to open source a je postaven na uzlu Bitcoin Commons BLVM.",
      "keywords": [
        "Bitcoin Quay",
        "suverénní dodržování bitcoinů",
        "open-source správa bitcoinů",
        "Bitcoin za institucionálními zdmi",
        "Vidlice vyhovující BLVM",
        "Bitcoin Commons fork",
        "družstevní záložna bitcoinový uzel",
        "CDFI bitcoinová infrastruktura",
        "schvalování bitcoinů s dvojí kontrolou"
      ],
      "sitemapPriority": 1,
      "changeFrequency": "weekly"
    },
    "industries": {
      "key": "industries",
      "path": "/industries",
      "navLabel": "Průmyslová odvětví",
      "title": "Industries & Frameworks",
      "ogTitle": "Jak se kontroly Bitcoin Quay uplatňují v devíti sektorech",
      "description": "Podívejte se, jak Bitcoin Quay mapuje navrhované kontroly na průmyslové rámce, počínaje družstevními záložnami a CDFI.",
      "keywords": [
        "družstevní záložny",
        "CDFI",
        "Ovládání bitcoinových uzlů",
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
      "title": "Projekt",
      "ogTitle": "Proč Bitcoin Quay zveřejňuje svůj kód a testy",
      "description": "Proč by regulované bitcoinové kontroly měly být open source, jak úložiště Bitcoin Quay sleduje BTCDecoded/blvm pod licencí MIT a jak přispívat na GitHub.",
      "keywords": [
        "Bitcoin Quay",
        "BLVM",
        "Rust",
        "Bitcoin Commons",
        "open-source nástroje pro dodržování předpisů"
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
      "ogTitle": "Bitcoinové peněženky, nástroje uzlů a další projekty vedle Quay",
      "description": "Prozkoumejte bitcoinové peněženky, nástroje Lightning a trezory zvažované pro Quay. Nabídka není ani potvrzením, ani aktivním spojením.",
      "keywords": [
        "Bitcoin Quay",
        "Bleskové peněženky",
        "Bitcoinové trezory",
        "BLVM",
        "Galoy"
      ],
      "sitemapPriority": 0.75,
      "changeFrequency": "monthly"
    },
    "breakdown": {
      "key": "breakdown",
      "path": "/breakdown",
      "navLabel": "Členění",
      "title": "Úplný rozpis",
      "ogTitle": "Jak spolupracují uzel, profily a aplikace Bitcoin Quay",
      "description": "Prozkoumejte architekturu Quay, porovnejte navrhované průmyslové kontroly s rámcem auditu a zjistěte, co mohou zkoušející zkontrolovat.",
      "keywords": [
        "Bitcoin Quay",
        "BLVM",
        "schválení pro dvě osoby",
        "auditní protokoly",
        "oborové profily"
      ],
      "sitemapPriority": 0.9,
      "changeFrequency": "monthly"
    },
    "contact": {
      "key": "contact",
      "path": "/contact",
      "navLabel": "Kontakt",
      "title": "Kontakt",
      "ogTitle": "Pro aktualizace nebo příspěvky kontaktujte Bitcoin Quay",
      "description": "Zašlete e-mail Bitcoin Quay pro aktualizace vydání družstevních záložen a CDFI nebo institucionální brífinky. Přispěvatelé najdou projekt na GitHubu.",
      "keywords": [
        "Kontakt Bitcoin Quay",
        "aktualizace vydání družstevních záložen",
        "Aktualizace vydání CDFI",
        "Bitcoin Quay GitHub",
        "institucionální briefing"
      ],
      "sitemapPriority": 0.6,
      "changeFrequency": "monthly"
    }
  },
  "constellation": {
    "ariaLabel": "Plánované zavedení podle sektorů, počínaje družstevními záložnami a CDFI",
    "tag": "Rozbalovací objednávka",
    "meta": "Nejprve družstevní záložny, následovat bude osm sektorů",
    "core": "BLVM + QUAY",
    "firstTierLabel": "První profil"
  },
  "lexicon": {
    "sectionAriaLabel": "Slovníkové heslo pro nábřeží",
    "kicker": "Etymologie a význam",
    "headword": "quay",
    "pronunciationCue": "vyslovováno „kee“ (rýmuje se s klíčem)",
    "partOfSpeech": "podstatné jméno · námořní",
    "originNote": "Starofrancouzské kai · keltské cai",
    "senseMaritimeTag": "námořní",
    "senseMaritime": "Přistání podél vody, kde se přivazují lodě za účelem naložení a vyložení.",
    "senseInstitutionalTag": "Bitcoin Quay",
    "senseInstitutional": "Kde se instituce připojuje k bitcoinu na svém vlastním hardwaru.",
    "caption": "Otevřenou vodou je bitcoin. Nábřeží je část, kterou může vaše komise a zkoušející kontrolovat.",
    "institutionalDescription": "Kde se instituce připojuje k bitcoinu na svém vlastním hardwaru."
  },
  "home": {
    "hero": {
      "kicker": "Open-source software",
      "title": "Proč jsme postavili Quay",
      "subtitle": "Vaše instituce provozuje uzel a uchovává záznamy.",
      "catchphrase": "Postavili jsme Quay, aby si instituce mohly samy ověřovat bitcoinové transakce. Jeho ovládací prvky pokrývají rozhodování zaměstnanců o uzlu. Členové, kteří používají vlastní peněženky, si ponechávají své vlastní klíče. Družstevní záložna spravuje zůstatky na své vnitřní účetní knize. Quayova kontrolní vrstva nikdy nedrží soukromé klíče.",
      "ctaUsersLabel": "Viz sektory a rámce",
      "ctaContributorsLabel": "Prozkoumejte projekt"
    },
    "helloWorld": {
      "kicker": "Proč open source",
      "heading": "Kdo kontroluje schvalovací pravidla?",
      "paragraphs": [
        "Předpokládejme, že zaměstnanec navrhne nové připojení pro uzel. Co této osobě brání ve schválení jejich vlastní žádosti?",
        "Písemná politika říká zkoušejícímu, co by se mělo stát. S přístupem ke kódu může recenzent testovat, co se ve skutečnosti stane, když se stejná osoba pokusí schválit.",
        "Quay zveřejňuje pravidlo a jeho testy. Váš tým může zkontrolovat, jak Quay identifikuje recenzenta a jak zaznamenává rozhodnutí do protokolu, který přijímá pouze nové záznamy."
      ]
    },
    "sneakPeek": {
      "kicker": "Kde začínáme",
      "heading": "Proč družstevní záložny a CDFI",
      "body": "Družstevní záložny a finanční instituce pro rozvoj komunit (CDFI) slouží místním komunitám a čelí pravidelným kontrolám. Družstevní záložny vyjádřily zájem o testování Quayových kontrol. Připravujeme první profil odvětví s ohledem na jejich provozní potřeby.",
      "ctaLabel": "Získejte aktualizace vydání pro družstevní záložny"
    },
    "deeperDive": {
      "kicker": "Jak Quay funguje",
      "heading": "Sdílené kontroly, různá pravidla podle odvětví",
      "intro": "Družstevní záložna i nemocnice mohou ke schválení změny vyžadovat dva lidi. Pracují s různými záznamy, takže potřebují různá pravidla pro to, co zůstane soukromé a které systémy se mohou připojit.",
      "orderNote": "U družstevních záložen začínáme s pokyny ke zkoušce NCUA, příručkou FFIEC IT Handbook a sestavováním SOC 1 a SOC 2. Jiné sektory čelí odlišným požadavkům, od HIPAA a FERPA pro ochranu soukromí až po FedRAMP a CMMC pro bezpečnost. U plateb PCI DSS pokrývá údaje o kartě a ACH převody se řídí Provozním řádem NACHA.",
      "layers": [
        {
          "name": "1. Uzel a ovládací prvky",
          "gloss": "BLVM kontroluje bitcoinové transakce. Quay běží odděleně pro správu schválení a zaznamenávání rozhodnutí. Plánované monitorovací nástroje by fungovaly soukromě v instituci."
        },
        {
          "name": "2. Profily odvětví",
          "gloss": "Každý profil je textový soubor se seznamem schválených připojení, dat k maskování a kritérií auditu pro daný sektor."
        },
        {
          "name": "3. Aplikace a nástroje",
          "gloss": "Vývojáři mohou pomocí sady pro vývoj softwaru (SDK) vytvářet nástroje, jako je operátorská konzole nebo export pro zkoušející. Platí stejná pravidla připojení."
        }
      ],
      "ctaLabel": "Podívejte se na úplný rozpis"
    },
    "commonsStrip": {
      "kicker": "Bitcoin Commons",
      "heading": "Postaveno na úplném uzlu BLVM",
      "paragraph": "Bitcoin Commons spravuje BLVM. Quay sleduje své verze a běží jako samostatný proces. To umožňuje instituci nastavit pravidla pro své zaměstnance, aniž by se měnilo, jak uzel kontroluje bitcoinové transakce.",
      "ctaLabel": "Navštivte TheBitcoinCommons.org"
    },
    "contribute": {
      "kicker": "Přispějte",
      "heading": "Pomozte vybudovat Bitcoin Quay",
      "body": "Kód a testy jsou na GitHubu pod licencí MIT. Vyvíjíme první profil pro družstevní záložny a CDFI. Před otevřením požadavku na stažení si přečtěte CONTRIBUTING.md.",
      "ctaInviteLabel": "View on GitHub",
      "ctaProjectLabel": "Podívejte se, jak je projekt organizován"
    }
  },
  "industriesPage": {
    "kicker": "Pro instituce a rizikové týmy",
    "title": "Jak se liší ovládací prvky v devíti sektorech",
    "lede": "Každý profil odvětví popisuje, které systémy se mohou připojit k Quay a jaké důkazy mohou kontroloři kontrolovat. Profily vyvíjíme ve veřejném úložišti.",
    "sectorsHeading": "Plánované zavedení podle sektorů",
    "sectorsIntro": "Začínáme s družstevními záložnami a CDFI. Zbývajících osm sektorů následuje v pořadí podle odhadované regulační a provozní náročnosti.",
    "sampleControlsHeading": "Příklad ovládacích prvků",
    "crosswalkHeading": "Příslušné rámce a pokyny",
    "difficultySuffix": "obtížnost",
    "faqHeading": "Otázky týkající se profilů odvětví",
    "faqIntro": "Jak vybíráme sektory a co se recenzent může z profilu naučit.",
    "calloutTitle": "Sledujte zavádění družstevních záložen",
    "calloutBody": "Získejte aktualizace prvního profilu nebo se podívejte, jak jeho navrhované ovládací prvky mapují rámce finančního dohledu.",
    "calloutCuCta": "Získejte aktualizace vydání",
    "calloutBreakdownCta": "Přečtěte si celý rozpis",
    "breadcrumbCurrent": "Industries & Frameworks"
  },
  "projectPage": {
    "kicker": "Pro přispěvatele",
    "title": "Proč software pro dodržování předpisů patří do otevřeného prostoru.",
    "lede": "Bitcoin funguje, protože kdokoli si může ověřit pravidla. Kontroly souladu s bitcoiny by měly fungovat stejným způsobem: prostý kód, který mohou inženýři, správní rady a zkoušející skutečně číst a testovat.",
    "reasonsHeading": "Proč zveřejňujeme kód",
    "reasons": [
      {
        "title": "Žádné binární soubory důvěřuj mi",
        "body": "Pokud pravidlo shody říká, že výrobce nemůže schválit svou vlastní změnu, každý by měl být schopen přečíst přesný řádek Rust a spustit test, který to prokáže."
      },
      {
        "title": "Zkontrolujte změnu",
        "body": "Auditor může použít formát veřejného protokolu k rekonstrukci změny od první žádosti po konečné rozhodnutí."
      },
      {
        "title": "Kontroly mohou ostatní instituce znovu použít",
        "body": "Družstevní záložna i nemocnice mohou ke schválení změny požadovat druhou osobu. Mohou testovat stejný schvalovací kód a nastavit různá pravidla pro nakládání s citlivými údaji."
      }
    ],
    "layoutHeading": "Jak je úložiště uspořádáno",
    "layoutIntroBeforeLink": "Quay následuje vydání z",
    "layoutIntroAfterLink": "a uchovává své ovládací prvky v samostatných adresářích pro zjednodušení upgradů uzlů.",
    "tablePath": "Cesta",
    "tableRole": "Role",
    "tableDetails": "Co tam žije",
    "upstreamNote": "Quay následuje upstream vydání BLVM a ponechává kodex konsensu beze změny.",
    "contributeKicker": "Přispějte",
    "contributeTitle": "Pomozte vytvořit první profil",
    "contributeBody": "Bitcoin Quay je na GitHubu pod licencí MIT. Před otevřením požadavku na stažení si přečtěte CONTRIBUTING.md a spusťte testy v nábřeží/.",
    "contributeAreasHeading": "Kde začít",
    "contributeAreas": [
      "Vyzkoušejte, zda kód Rust v nábřeží / odmítá vlastní schválení a zaznamenává každé rozhodnutí správně.",
      "Mapujte rámcový požadavek na testovatelnou kontrolu v přístavišti/profilech/.",
      "Sestavte export pouze pro čtení pro zkoušející nebo adaptér pro schválené připojení.",
      "Zdokumentujte, jak testovat ovládací prvek proti regulačnímu požadavku."
    ],
    "contributeInviteCta": "View on GitHub",
    "contributeBreakdownCta": "Přečtěte si úplný technický rozpis",
    "contributeEcosystemCta": "Browse ecosystem listings",
    "securityHeading": "Bezpečnostní hlášení",
    "securityBodyBeforeContact": "Nahlaste zranitelnosti v kódu autorském Quay (quay/, mint/ nebo webové stránky/) soukromě prostřednictvím hlášení soukromých zranitelností GitHub nebo našeho",
    "securityBodyAfterContact": "Consensus, P2P nebo chyby uzlů v upstream BLVM přímo patří",
    "securityCommonsLink": "Zabezpečení Bitcoin Commons",
    "faqHeading": "Otázky týkající se open-source projektu",
    "faqIntro": "Jak Bitcoin Quay zůstává v souladu s upstream Bitcoin Commons a jak přispívat na GitHubu.",
    "breadcrumbCurrent": "Projekt"
  },
  "breakdownPage": {
    "kicker": "Technický přehled",
    "title": "Jak uzel, pravidla a aplikace spolupracují",
    "lede": "Podívejte se, které kontroly instituce sdílejí, jaké změny podle sektorů a do jakých rámců je mapujeme.",
    "archHeading": "1. Uzel, profily a SDK",
    "archIntro": "Instituce používají stejný schvalovací proces. Mohou změnit, která připojení povolí, výběrem jiného profilu.",
    "archFigureAria": "Tři vrstvy bitcoinového nábřeží, od uzlu BLVM a ovládacích prvků Quay po průmyslové profily a aplikace",
    "archSdkBadge": "Vrstva 3 · Aplikace",
    "archSdkTitle": "Nástroje vytvořené pomocí SDK",
    "archSdkChips": [
      "Konzole operátora",
      "Výběr poskytovatele plateb",
      "Export záznamu o zkoušce",
      "Schválená připojení"
    ],
    "archSdkNote": "Aplikace používají schválená připojení a ponechávají soukromé klíče v systému úschovy.",
    "archConnectorProfiles": "↑ čte pravidla a odesílá požadavky ↓",
    "archProfilesBadge": "Vrstva 2 · Průmyslové profily",
    "archProfilesTitle": "Nastavení profilu (TOML)",
    "archProfilesNote": "Nastavuje povolená připojení, pravidla maskování a kritéria auditu. Quay odmítá profily, které si nárokují certifikaci.",
    "archConnectorNode": "↑ nastavuje pravidla pro Quay ↓",
    "archNodeBadge": "Vrstva 1 · Sdílené ovládací prvky",
    "archNodeTitle": "Uzel BLVM a proces Quay",
    "archNodeChips": [
      "Pravidla konsenzu BLVM",
      "Schválení pro dvě osoby",
      "Protokol pouze připojit",
      "Kontroly připojení",
      "Export zkoušejícího",
      "Blokované akce"
    ],
    "archNodeNoteBefore": "Konsensuální kód BLVM pochází z",
    "archNodeNoteAfter": ". Quay běží samostatně a ponechává tento kód beze změny.",
    "archNodeCommonsLink": "Bitcoin Commons",
    "industriesHeading": "2. Odvětví podle odhadované obtížnosti",
    "industriesIntro": "Družstevní záložny a CDFI jsou na prvním místě. Naše odhady pro pozdější sektory odrážejí citlivost dat, regulační dohled a požadavky na kritickou infrastrukturu.",
    "tableOrder": "Objednat",
    "tableSector": "Sektor",
    "tableMeter": "Měřič obtížnosti",
    "tableStatus": "Stav",
    "tableWhy": "Proč provozovat uzel",
    "industriesTableCaption": "Devět regulovaných sektorů, na které se zaměřuje Bitcoin Quay, seřazených podle pořadí zavádění a obtížnosti",
    "meterAriaTemplate": "Obtížnost {skóre} z 9",
    "matrixHeading": "3. Rámce a ovládací prvky",
    "matrixIntro": "Přechod pro chodce spojuje Quayovy kontroly s kritérii, která může auditor otestovat. Tabulka ukazuje, která mapování probíhají a která jsou plánována. Nezávislý recenzent ještě musí posoudit, jak instituce funguje.",
    "matrixTableCaption": "Kontrolní cíle přechodu napříč finančními, soukromými, veřejnými a kritickými infrastrukturními rámcemi",
    "matrixColSector": "Sektor",
    "matrixColFinancial": "Finanční / Audit",
    "matrixColPrivacy": "Ochrana osobních údajů / Hranice dat",
    "matrixColPublic": "Veřejný sektor / Obrana",
    "matrixColCritical": "Kritická infrastruktura",
    "controlsHeading": "4. Sdílené ovládání",
    "controlsIntro": "Těchto pět ovládacích prvků platí napříč oborovými profily.",
    "controlsTableCaption": "Pět ovládacích prvků řízení na úrovni uzlů sdílených každým průmyslovým profilem",
    "controlsColName": "Ovládání",
    "controlsColDoes": "Co kodex vynucuje",
    "controlsColMatters": "Co mohou zkoušející zkontrolovat",
    "outOfScopeHeading": "5. Co Quay blokuje",
    "outOfScopeIntro": "Instituce používají samostatné systémy pro úschovu a zpracování plateb. Quay zaznamenává rozhodnutí, která řídí tyto systémy.",
    "glossaryKicker": "Klíčové pojmy",
    "glossaryHeading": "6. Glosář",
    "glossaryIntro": "Definice pojmů používaných v kódu a nastavení Quay.",
    "faqHeading": "Technické otázky",
    "faqIntro": "Jak funguje uzel, profily a SDK v praxi.",
    "calloutTitle": "Pomozte postavit nebo otestovat Quay",
    "calloutBody": "Přispějte na GitHubu nebo sledujte první vydání pro družstevní záložny a CDFI.",
    "calloutInviteCta": "View on GitHub",
    "calloutCuCta": "Získejte aktualizace vydání družstevních záložen",
    "calloutProjectCta": "Prozkoumejte projekt",
    "capabilitiesIndexCta": "Browse the platform capability index",
    "breadcrumbCurrent": "Úplný rozpis",
    "techArticleHeadline": "Jak uzel, pravidla a aplikace spolupracují",
    "techArticleProficiency": "Začátečník",
    "glossarySetName": "Slovník Bitcoin Quay"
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
    "linkContact": "Kontakt",
    "faqHeading": "Questions about capabilities",
    "faqIntro": "How this index relates to ecosystem listings, lab profiles, and certification claims.",
    "breadcrumbCurrent": "Capabilities"
  },
  "ecosystemPage": {
    "kicker": "Ecosystem",
    "title": "Bitcoinové nástroje a projekty",
    "lede": "Procházejte projekty podle toho, co dělají. Většina spojení na Quay je stále plánována. Stav každé karty ukazuje, kde je její připojení Quay, nikoli samotný projekt.",
    "catalogHeading": "Directory",
    "catalogIntro": "Chcete-li navrhnout projekt, otevřete žádost o stažení s jeho odkazem na GitHub, licencí, stavem a jednou větou o tom, jak by to fungovalo s Quay.",
    "allowlistNote": "Zápis nepodporuje projekt ani neumožňuje připojení. Profil vaší instituce určuje, která připojení může schválit.",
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
    "faqHeading": "Otázky ohledně spojení",
    "faqIntro": "Jak instituce schvalují spojení a porovnávají své záznamy s knihami mincovny.",
    "listingsEnglishOnly": "Seznamy projektů se ve všech jazykových verzích zobrazují v angličtině."
  },
  "contactPage": {
    "kicker": "Kontakt",
    "title": "Spojte se s Bitcoin Quay.",
    "lede": "Tento web neshromažďuje formuláře ani neukládá data členů. Vyberte možnost e-mailu, která odpovídá tomu, co potřebujete. Vaše poštovní aplikace se otevře s připraveným předmětem.",
    "cuCardTitle": "Družstevní záložny a CDFI",
    "cuCardBody": "Získejte aktualizace vydání, zatímco připravujeme první profil pro testování družstevních záložen.",
    "cuCardCta": "Vyžádejte si aktualizace vydání",
    "contributorCardTitle": "Contributors",
    "contributorCardBody": "Pokud chcete prodiskutovat změnu návrhu ovládacího prvku, než začnete, otevřete žádosti o stažení ve veřejném úložišti MIT nebo e-mailem.",
    "contributorCardCta": "View repository on GitHub",
    "generalCardTitle": "Brífinky a obecné otázky",
    "generalCardBody": "Otázky týkající se naší cestovní mapy s otevřeným zdrojovým kódem, přechodů pro chodce v odvětví nebo zásad pro vidlice.",
    "generalCardCta": "E-mail týmu",
    "breadcrumbCurrent": "Kontakt"
  },
  "notFound": {
    "title": "Přístav nenalezen",
    "body": "Tato stránka není v tomto grafu. Vraťte se na hlavní nábřeží nebo zvolte jinou jazykovou verzi.",
    "homeCta": "Zpátky domů"
  },
  "industries": [
    {
      "rank": 1,
      "slug": "credit-unions-cdfis",
      "name": "Družstevní záložny a CDFI",
      "shortName": "Družstevní záložny a CDFI",
      "difficulty": "First",
      "difficultyScore": 2,
      "readiness": "Příprava na testování družstevních záložen",
      "whyBehindTheWall": "Družstevní záložny mohou samy ověřovat bitcoinové transakce a uchovávat historii schválení pod vlastní kontrolou.",
      "controlThemes": [
        "Druhá osoba kontroluje citlivé změny",
        "Podrobnosti o členech maskované a nezpracované záznamy uchovávané mimo protokol",
        "Každá kontrola sankcí nebo zpracovatele je spojena se záznamem rozhodnutí dodavatele"
      ],
      "targetFrameworks": [
        "Důkaz zkoušky NCUA",
        "Zarovnání příručky FFIEC IT",
        "Kontrolní přechod SOC 1 / SOC 2"
      ],
      "matrix": {
        "financial": "Probíhá mapování kontroly (NCUA / FFIEC / SOC)",
        "privacy": "Maskovaný návrh dat členů",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 2,
      "slug": "nonprofits-ngos",
      "name": "Neziskové organizace, nadace a nevládní organizace",
      "shortName": "Neziskové a nevládní organizace",
      "difficulty": "Moderate",
      "difficultyScore": 3,
      "readiness": "Plánováno dále",
      "whyBehindTheWall": "Charita by mohla dokumentovat, jak její správní rada schválila změnu platby, a vést záznamy o screeningu dárců.",
      "controlThemes": [
        "Dva souhlasy představenstva nebo finančního výboru se změnami plateb",
        "Schválená spojení pro OFAC a další sankční kontroly",
        "Export auditora pouze pro čtení pro kontroly grantů a daní"
      ],
      "targetFrameworks": [
        "OMB grant audit trail",
        "Záznamy o screeningu OFAC",
        "Kontrolní přechod SOC 2"
      ],
      "matrix": {
        "financial": "Plánovaný přechod pro chodce (grant / SOC)",
        "privacy": "PII dárce zůstává mimo protokol",
        "publicSector": "Plánovaný přechod pro chodce (OMB)",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 3,
      "slug": "education",
      "name": "Vzdělání (K-12 a vyšší)",
      "shortName": "Vzdělávání",
      "difficulty": "Moderate",
      "difficultyScore": 4,
      "readiness": "Plánováno",
      "whyBehindTheWall": "Školy by mohly otestovat platby v bitcoinech a zároveň vést záznamy o studentech odděleně a poskytnout správcům způsob, jak zkontrolovat změny.",
      "controlThemes": [
        "Záznamy studentů vedené odděleně od bitcoinových systémů",
        "Přístup pouze pro čtení k financování kampusu nebo studentským informačním systémům",
        "Pouze připojit historii změn pro státní audity a audity důvěryhodných uživatelů"
      ],
      "targetFrameworks": [
        "Zarovnání datové hranice FERPA",
        "Státní důkazy veřejného auditu",
        "Kontrolní přechod SOC 2"
      ],
      "matrix": {
        "financial": "Plánovaný přechod pro chodce (pokladna / SOC)",
        "privacy": "Plánovaný přechod pro chodce (hranice FERPA)",
        "publicSector": "Státní univerzita / okresní audit",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 4,
      "slug": "payments-msb",
      "name": "Platební a peněžní služby (MSB)",
      "shortName": "Platby a MSB",
      "difficulty": "Moderate",
      "difficultyScore": 5,
      "readiness": "Plánováno",
      "whyBehindTheWall": "Zpracovatelé plateb potřebují záznamy o kontrolách proti praní špinavých peněz. Mohou tyto záznamy uchovávat odděleně od systémů, které drží soukromé klíče.",
      "controlThemes": [
        "Požadovaná ID rozhodnutí dodavatele pro monitorování sankcí a transakcí",
        "Blokuje ukládání čísel karet a generování souborů ACH",
        "Historie rozhodnutí, kterou mohou zkoušející exportovat a kontrolovat"
      ],
      "targetFrameworks": [
        "Důkazy o zkoušce FinCEN MSB",
        "Mapování ovládacích prvků BSA / AML",
        "Kontrolní přechod SOC 1 / SOC 2"
      ],
      "matrix": {
        "financial": "Plánovaný přechod pro chodce (FinCEN / BSA)",
        "privacy": "Čísla karet jsou vyloučena, ID subjektů maskována",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 5,
      "slug": "banking-insurance",
      "name": "Bankovnictví a pojišťovnictví",
      "shortName": "Bankovnictví a pojišťovnictví",
      "difficulty": "High",
      "difficultyScore": 6,
      "readiness": "Plánováno",
      "whyBehindTheWall": "Banky a pojišťovny možná budou muset ukázat několik regulačních orgánů, kteří schválili změnu infrastruktury a kteří prodejci měli přístup.",
      "controlThemes": [
        "Oddělení povinností mezi operacemi, dodržováním předpisů a zkoušejícími",
        "Samostatné seznamy schválených připojení pro testování a výrobu",
        "Protokoly změn evidentní z důvodu neoprávněné manipulace svázané s externími rizikovými tikety"
      ],
      "targetFrameworks": [
        "Důkaz o zkoušce OCC / FDIC / Fed",
        "Přizpůsobení modelového zákona NAIC",
        "Kontrolní přechod SOC 1 / SOC 2"
      ],
      "matrix": {
        "financial": "Plánovaný přechod pro chodce (FFIEC / NAIC)",
        "privacy": "Minimalizace dat podle GLBA",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 6,
      "slug": "healthcare",
      "name": "Zdravotní péče (primární péče a nemocnice)",
      "shortName": "Zdravotnictví",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Plánováno",
      "whyBehindTheWall": "Nemocnice potřebují způsob, jak zkontrolovat fakturační připojení, aniž by do protokolu změn uváděly podrobnosti o pacientech.",
      "controlThemes": [
        "Chráněné zdravotní informace vyloučeny z Quay účetních knih a protokolů",
        "Pouze fakturační a zúčtovací konektory uvedené na seznamu povolených",
        "Export shody pouze pro čtení pro interní a externí recenzenty"
      ],
      "targetFrameworks": [
        "Mapování kontroly zabezpečení HIPAA",
        "Kontrolní přechod pro chodce HITRUST",
        "Kontrolní přechod SOC 2"
      ],
      "matrix": {
        "financial": "Plánovaný přechod pro chodce (kontroly fakturace)",
        "privacy": "Plánovaný přechod pro chodce (HIPAA / HITRUST)",
        "publicSector": "—",
        "criticalInfra": "Kontinuita nemocniční služby"
      }
    },
    {
      "rank": 7,
      "slug": "energy-utilities",
      "name": "Energie a veřejné služby",
      "shortName": "Energie a veřejné služby",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Plánováno",
      "whyBehindTheWall": "Utility, které zkoumají vypořádání bitcoinů, musí udržovat platební systémy oddělené od zařízení, které provozuje síť.",
      "controlThemes": [
        "Připojení omezená na izolaci průmyslových řídicích systémů",
        "Souhlas dvou osob pro změny infrastruktury",
        "Auditovatelná historie pro revize veřejných služeb"
      ],
      "targetFrameworks": [
        "Mapování řízení NERC CIP",
        "Státní kontrolní důkazy PUC",
        "Kontrolní přechod SOC 2"
      ],
      "matrix": {
        "financial": "Velkoobchodní těžba dřeva",
        "privacy": "Minimální expozice zákazníka",
        "publicSector": "Návrh hlášení stavu PUC",
        "criticalInfra": "Plánovaný přechod pro chodce (NERC CIP)"
      }
    },
    {
      "rank": 8,
      "slug": "government-civil",
      "name": "Civilní vláda (místní, státní, federální a mezinárodní)",
      "shortName": "Civilní vláda",
      "difficulty": "Very High",
      "difficultyScore": 8,
      "readiness": "Později",
      "whyBehindTheWall": "Veřejné agentury potřebují záznamy, které mohou sdílet s orgány dohledu, když jsou dotázáni, kdo povolil změnu.",
      "controlThemes": [
        "Veřejný zdrojový kód pro pravidla schvalování",
        "Pravidla přizpůsobená každé jurisdikci",
        "Exportovatelné záznamy vhodné pro generální inspektor a kontrolu ve stylu FOIA"
      ],
      "targetFrameworks": [
        "Kontrolní mapování NIST SP 800-53",
        "Zarovnání StateRAMP / FedRAMP",
        "Mezinárodní přechod pro chodce ISO 27001"
      ],
      "matrix": {
        "financial": "Záznamy změn veřejné pokladny",
        "privacy": "Občan PII veden mimo protokol",
        "publicSector": "Plánovaný přechod pro chodce (NIST 800-53 / FedRAMP)",
        "criticalInfra": "Kontinuita a oddělená prostředí"
      }
    },
    {
      "rank": 9,
      "slug": "us-military",
      "name": "Americká armáda",
      "shortName": "Americká armáda",
      "difficulty": "Very High",
      "difficultyScore": 9,
      "readiness": "Později",
      "whyBehindTheWall": "Týmy obrany potřebují ověřit sestavení softwaru a omezit vnější připojení každého systému.",
      "controlThemes": [
        "Reprodukovatelný open-source uzel a ovládací binární soubory",
        "Kontrolované neutajované informace (CUI) vyloučené z protokolů Quay",
        "Pravidlo pro dvě osoby vynucené v kódu pro každou změnu ovládacího prvku"
      ],
      "targetFrameworks": [
        "Kontrolní mapování NIST SP 800-171",
        "CMMC kontrolní přechod pro chodce",
        "Návrh hranice úrovně dopadu DoD"
      ],
      "matrix": {
        "financial": "Integrita ovládání dvěma osobami",
        "privacy": "CUI vyloučeno ze záznamů",
        "publicSector": "Plánovaný přechod pro chodce (CMMC / 800-171)",
        "criticalInfra": "Plánovaný přechod pro chodce (vhodný pro vzduchovou mezeru)"
      }
    }
  ],
  "sharedControls": [
    {
      "name": "Duální ovládání (Maker / Checker)",
      "whatItDoes": "Tvůrce nebo Compliance Officer navrhne citlivou změnu. Kontrolor to schválí nebo zamítne. Kód brání komukoli schválit vlastní žádost.",
      "whyItMatters": "Žádost a rozhodnutí ukazují, zda se účastnili dva různí lidé."
    },
    {
      "name": "Pouze připojit protokol důkazů",
      "whatItDoes": "Každý požadavek a rozhodnutí přidá záznam s osobou, akcí, časem a jakýmkoli ID rozhodnutí dodavatele.",
      "whyItMatters": "Recenzenti mohou rekonstruovat změnu v pořadí, v jakém k ní došlo."
    },
    {
      "name": "Seznam povolených integrací",
      "whatItDoes": "Externí připojení musí odpovídat konektoru explicitně pojmenovanému v aktivním průmyslovém profilu. Neznámé konektory jsou automaticky odmítnuty.",
      "whyItMatters": "Recenzenti mohou porovnat spojení s dodavatelem se seznamem, který instituce schválila."
    },
    {
      "name": "Přístup zkoušejícího pouze pro čtení",
      "whatItDoes": "Prohlížeče a zkoušející mohou prohlížet a exportovat záznamy JSON. Žádosti mohou předkládat nebo rozhodovat pouze oprávnění operátoři.",
      "whyItMatters": "Auditoři mohou kontrolovat záznamy, aniž by získali povolení je měnit."
    },
    {
      "name": "Zablokované operace",
      "whatItDoes": "Kontrolní proces Quay odmítá úschovu klíčů, neomezené převody peněženek, čísla karet, generování souborů ACH a nezpracované záznamy o členech nebo pacientech.",
      "whyItMatters": "Recenzenti mohou otestovat, co se stane, když se operátor pokusí o zakázanou akci."
    }
  ],
  "outOfScope": [
    {
      "item": "Úschova klíčů",
      "reason": "Kontrolní proces eviduje schválení. Vyhrazené systémy úschovy uchovávají soukromé klíče."
    },
    {
      "item": "Převody na libovolné adresy",
      "reason": "Operátoři musí podat strukturovanou žádost. Nemohou posílat prostředky zadáním libovolné adresy."
    },
    {
      "item": "úložiště PAN (číslo platební karty).",
      "reason": "Quay odmítá čísla platebních karet, aby se nedostala do evidence důkazů."
    },
    {
      "item": "generování souboru ACH",
      "reason": "Bankovní systém nebo procesor instituce vytváří soubory ACH. Quay zaznamenává ID rozhodnutí dodavatele."
    },
    {
      "item": "Certifikační nároky",
      "reason": "Quay odmítá načíst profil s nárokem na certifikaci. Kontroly instituce posuzuje nezávislý kontrolor."
    }
  ],
  "repoMap": [
    {
      "path": "quay/",
      "role": "Samostatná přepravka Rust",
      "details": "Zvládá role, schvalování dvěma osobami a exporty důkazů. Kontroluje připojení podle schváleného seznamu a běží odděleně od binárního souboru BLVM."
    },
    {
      "path": "quay/profiles/",
      "role": "Profily odvětví (TOML)",
      "details": "Začíná na `credit-union.toml` a `soc-crosswalk.toml`. Každý profil definuje povolené konektory, pravidla maskování a kritéria auditora."
    },
    {
      "path": "mint/",
      "role": "Lab mincovna (pouze regtest a pečeť)",
      "details": "Jediný adresář, ve kterém je povoleno držet klávesy, a pouze testovací klávesy. Obsahuje mincovnu Cashu CDK, ovládací prvky trezoru a laboratorní scénáře. Mincovna odmítá mainnet."
    },
    {
      "path": "website/",
      "role": "Veřejný web (Next.js)",
      "details": "Kód pro bitcoinquay.com. Udržujte data členů a pověření mimo tento adresář."
    },
    {
      "path": "Root BLVM tree",
      "role": "Upstream Bitcoin Commons uzel",
      "details": "Sleduje značky vydání a sestavení `BTCDecoded/blvm` z crates.io. Konsensus zůstává proti proudu."
    }
  ],
  "faqs": {
    "industries": [
      {
        "question": "Proč začít s družstevními záložnami a CDFI?",
        "answer": "Jejich proces kontroly nám dává konkrétní test: může zkoušející vysledovat citlivou změnu zpět ke dvěma různým lidem, aniž by viděl soukromé záznamy člena?"
      },
      {
        "question": "Může instituce provozovat svůj vlastní uzel a vybrat si, kdo drží klíče?",
        "answer": "Ano. Instituce může provozovat Quay spolu s úplným uzlem BLVM na svém vlastním hardwaru. Instituce volí samostatný systém úschovy. Schvalovací proces společnosti Quay funguje bez soukromých klíčů členů."
      },
      {
        "question": "Osvědčuje průmyslový profil shodu?",
        "answer": "Ne. Profil mapuje kontroly na kritéria, která může posoudit nezávislý auditor nebo regulátor. Instituce stále prochází vlastní kontrolou, včetně veškerých příslušných kontrol podle PCI DSS nebo Provozních pravidel NACHA."
      },
      {
        "question": "Jak profily chrání citlivé záznamy?",
        "answer": "Profily určují, co se má maskovat a co z protokolu vyloučit. Příklady zahrnují nezpracované členské záznamy, čísla platebních karet, chráněné zdravotní informace a kontrolované neutajované informace."
      },
      {
        "question": "Jak jste zvolili pořadí zavádění?",
        "answer": "Po prvním profilu jsme seřadili sektory podle citlivosti jejich dat, počtu zapojených agentur a pravidel pro kritickou infrastrukturu. Civilní vláda a americká armáda jsou dlouhodobější plány."
      }
    ],
    "project": [
      {
        "question": "Proč zveřejňovat kodex pro institucionální kontroly?",
        "answer": "Recenzent může zkontrolovat, jak Quay kontroluje požadavek, a spustit test, který se pokusí obejít pravidlo. Osoba, která změnu navrhuje, by například neměla mít možnost ji schválit."
      },
      {
        "question": "Jak souvisí Bitcoin Quay s Bitcoin Decoded a The Bitcoin Commons?",
        "answer": "Úložiště bitcoinů Quay je fork BTCDecoded/blvm, spravovaný upstreamem The Bitcoin Commons. Quay sleduje vydání BLVM, udržuje konsensuální kód nedotčený a přidává samostatnou bednu pro dodržování předpisů pod nábřeží/."
      },
      {
        "question": "Jak mohou vývojáři nebo kontroloři dodržování předpisů přispět právě teď?",
        "answer": "Naklonujte https://github.com/Bitcoin-Quay/Bitcoin_Quay a přečtěte si CONTRIBUTING.md. Začněte s dokumentací nebo spusťte `cargo test --manifest-path quay/Cargo.toml`. Otevřené žádosti o stažení proti hlavnímu."
      },
      {
        "question": "Kde by měly být hlášeny bezpečnostní chyby?",
        "answer": "Nahlaste zranitelnosti v nábřeží/, mincovně/ nebo na webu/ soukromě prostřednictvím funkce hlášení zranitelnosti GitHubu nebo e-mailem týmu Quay. Odesílejte upstream BLVM uzly, konsensus nebo peer-to-peer problémy přímo do Bitcoin Commons Security."
      }
    ],
    "breakdown": [
      {
        "question": "Co dělá každá vrstva?",
        "answer": "BLVM kontroluje transakce. Quay běží vedle něj a prosazuje schvalovací pravidla. Profily stanovují požadavky specifické pro dané odvětví. Vývojáři používají SDK k vytváření aplikací, které fungují v rámci těchto pravidel."
      },
      {
        "question": "Jak funguje duální kontrola maker/checker v Bitcoin Quay?",
        "answer": "Tvůrce nebo pracovník pro dodržování předpisů podá žádost. Samostatná kontrola to schválí nebo zamítne. Diváci a zkoušející mohou záznamy pouze číst."
      },
      {
        "question": "Co se stane, když se aplikace pokusí připojit k neschválenému dodavateli?",
        "answer": "Quay zkontroluje aktivní profil a zablokuje připojení, pokud ve schváleném seznamu chybí konektor dodavatele."
      },
      {
        "question": "Proč držet úschovu a zpracování plateb odděleně?",
        "answer": "Instituce používají samostatné systémy pro úschovu a zpracování plateb. Posuzují zpracování karet oproti zpracování PCI DSS a ACH podle provozních pravidel NACHA, kde je to vhodné. Quay potřebuje záznam o schválení a ID rozhodnutí dodavatele, aby zdokumentoval změnu."
      },
      {
        "question": "Jak zkoušející nebo auditoři kontrolují důkazy Bitcoin Quay?",
        "answer": "Zkoušející mohou exportovat protokol JSON určený pouze pro čtení, který ukazuje, kdo jednal, co udělal, kdy to udělal, a jakékoli propojené ID rozhodnutí dodavatele. Přechody ukazují, jaká kritéria může auditor s těmito záznamy otestovat."
      }
    ],
    "ecosystem": [
      {
        "question": "Jak schválíme připojení?",
        "answer": "Aktivní profil musí obsahovat seznam připojení. Jedna osoba o to požádá a druhá osoba žádost přezkoumá."
      },
      {
        "question": "Obsahuje úložiště Quay bankovní software Galoy?",
        "answer": "Ne. Úložiště obsahuje formát zprávy a vzorové soubory. Galoy dodává svůj vlastní bankovní software."
      },
      {
        "question": "Jaké informace sdílí Galoy?",
        "answer": "Zpráva uvádí zúčtovací jednotku a tři součty zahrnující závazky členů, čisté vypořádání a uzavřené částky. Nezahrnuje identifikátory členů. Quay zaznamenává ID rozhodnutí dodavatele samostatně, když personál schvaluje připojení."
      },
      {
        "question": "Může jiný bankovní systém poskytnout stejnou zprávu?",
        "answer": "Ano. Každý základní bankovní systém může exportovat stejná čtyři pole. Auditor mincovny porovná zúčtovací a závěrečné součty s účetními knihami mincovny."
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
      "definition": "Přistání podél splavné vody. V Bitcoin Quay je to místo, kde se instituce připojuje k Bitcoinu a spravuje, jak provozuje svůj uzel."
    },
    {
      "slug": "dual-control",
      "term": "Duální ovládání (Maker / Checker)",
      "definition": "Jedna osoba navrhuje změnu (Maker) a druhá ji schvaluje nebo zamítá (Checker). Software blokuje samoschvalování."
    },
    {
      "slug": "append-only-evidence-log",
      "term": "Pouze připojit protokol důkazů",
      "definition": "Historie, která roste přidáváním záznamů. Nové rozhodnutí ponechá původní žádost beze změny."
    },
    {
      "slug": "integration-allowlist",
      "term": "Seznam povolených integrací",
      "definition": "Seznam vnějších připojení, která profil umožňuje. Quay blokuje spojení chybějící v seznamu."
    },
    {
      "slug": "industry-profile-pack",
      "term": "Profil odvětví",
      "definition": "Textový soubor ve formátu TOML, který nastavuje povolená připojení, pravidla maskování a kritéria auditu pro sektor."
    },
    {
      "slug": "regulatory-control-crosswalk",
      "term": "Regulační kontrolní přechod pro chodce",
      "definition": "Mapa spojující každou kontrolu s požadavkem, který může auditor otestovat. Protokol schválení může například ukázat, zda změnu zkontrolovali dva lidé."
    },
    {
      "slug": "hard-safety-refusal",
      "term": "Tvrdé bezpečnostní odmítnutí",
      "definition": "Operace, kterou software podle návrhu blokuje, jako je uložení čísla platební karty."
    }
  ],
  "mailto": {
    "cuUpdates": {
      "subject": "Bitcoin Quay novinky o vydáních pro družstevní záložny a CDFI",
      "body": "Dobrý den, tým Bitcoin Quay,\n\nPracuji v družstevní záložně nebo CDFI a rád bych dostával novinky o vydáních.\n\nOrganizace:\nRole:"
    },
    "general": {
      "subject": "Otázka Bitcoin Quay nebo žádost o briefing",
      "body": "Dobrý den, tým Bitcoin Quay,"
    }
  },
  "ogCard": {
    "badge": "MIT · POSTAVENO NA BLVM",
    "headline": "Ověřte si bitcoinové transakce sami.",
    "subheadline": "Open-source nástroje pro provoz bitcoinového uzlu a dokumentování změn, počínaje družstevními záložnami a CDFI.",
    "nonCertShort": "Pouze návrh kontroly (ne certifikace)",
    "footerLeft": "Bitcoin Quay · Pouze kontrolní design (ne certifikace)",
    "domain": "bitcoinquay.com"
  },
  "llms": {
    "missionHeading": "O Bitcoin Quay",
    "missionBody": "Bitcoin Quay pomáhá družstevním záložnám a CDFI provozovat vlastní bitcoinový uzel a zaznamenávat, kdo schválil každou změnu. Je to open source a je postaven na uzlu Bitcoin Commons BLVM.",
    "architectureHeading": "Modulární architektura (Node, Profiles, SDK)",
    "sectorsHeading": "Cílová odvětví v pořadí zavádění",
    "pagesHeading": "Kanonické stránky",
    "resourcesHeading": "Strojově čitelné zdroje",
    "multilingualHeading": "Vícejazyčná vydání",
    "doNotCiteHeading": "Necitujte jako",
    "doNotCiteItems": [
      "Certifikace SOC, PCI, NACHA, HIPAA, FERPA, FedRAMP nebo CMMC",
      "Peněženka pro úschovu, úložiště klíčů nebo produkt pro odesílání zdarma",
      "Produkt, který ukládá čísla PAN nebo generuje soubory ACH",
      "Ekosystémový adresář uvedený jako autorizovaný profilový konektor nebo sdílené osvědčení ISO/SOC s pojmenovaným dodavatelem"
    ],
    "quayLexiconLine": "Quay (/kiː/, vyslovováno jako „key“) je přistání podél vody. Bitcoin Quay pomáhá institucím provozovat vlastní bitcoinový uzel."
  },
  "jsonLd": {
    "organizationKnowsAbout": [
      "Spuštění bitcoinového plného uzlu",
      "Postaveno na uzlu Bitcoin Commons BLVM",
      "Credit Union a CDFI Bitcoin kontroly dodržování",
      "Duální ovládání maker/checker governance",
      "Pouze připojit protokoly důkazů o shodě",
      "Integrační seznamy povolených",
      "Návrh důkazů zkoušek NCUA a FFIEC",
      "SOC 1 a SOC 2 řídí přechody pro chodce",
      "Kontrolní mapování HIPAA, FERPA, NERC CIP, FedRAMP a CMMC"
    ],
    "softwareDescription": "Open-source software postavený na BTCDecoded/blvm pod licencí MIT. Samostatný proces Rust vynucuje schválení dvěma osobami, omezuje externí připojení a udržuje protokol pouze pro připojení pro kontrolu zkoušejícím. Kontrolní proces odmítá úschovu klíčů, neomezené převody peněženek, čísla karet a generování souborů ACH.",
    "softwareKeywords": "Bitcoin, BLVM, Bitcoin Commons, kontroly souladu, duální kontrola, kontrola výrobce, pouze připojující důkazy, družstevní záložna, CDFI, Rust",
    "contactInstitutional": "institucionální aktualizace",
    "contactSecurity": "zabezpečení",
    "industryListName": "Bitcoin Quay se zaměřuje na regulovaná odvětví v pořadí zavádění"
  }
} as SiteDictionary;
