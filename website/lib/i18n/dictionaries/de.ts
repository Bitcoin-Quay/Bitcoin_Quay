import type { SiteDictionary } from "@/lib/i18n/types";

export const deDictionary: SiteDictionary = {
  "locale": "de",
  "siteTagline": "Open-Source-Tools für Institutionen, um ihren eigenen Bitcoin-Knoten zu betreiben und zu zeigen, wie er funktioniert.",
  "description": "Bitcoin Quay hilft Kreditgenossenschaften und CDFIs, ihren eigenen Bitcoin-Knoten zu betreiben und aufzuzeichnen, wer jede Änderung genehmigt hat. Es ist Open Source und basiert auf dem Bitcoin Commons BLVM-Knoten.",
  "nonCertificationNotice": "Bitcoin Quay befindet sich in aktiver Entwicklung. Verwenden Sie keine Produktionsmitglieder- oder Kundendaten. Quay liefert Steuerungsdesigns und erteilt keine behördliche Genehmigung oder Zertifizierung.",
  "difficultyLabels": {
    "First": "Erstens",
    "Moderate": "Mäßig",
    "High": "Hoch",
    "Very High": "Sehr hoch"
  },
  "shell": {
    "skipLink": "Zum Hauptinhalt springen",
    "wordmarkBitcoin": "BITCOIN",
    "wordmarkQuay": "KAI",
    "nav": {
      "home": "Zuhause",
      "industries": "Branchen",
      "project": "Projekt",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Zusammenbruch",
      "contact": "Kontakt"
    },
    "footBrand": "Basierend auf BTCDecoded/blvm mit unverändertem Konsenscode. Lizenziert unter MIT. Quelle verfügbar auf GitHub.",
    "footNotice": "Bitcoin Quay befindet sich in aktiver Entwicklung. Verwenden Sie keine Produktionsmitglieder- oder Kundendaten. Quay liefert Steuerungsdesigns und erteilt keine behördliche Genehmigung oder Zertifizierung.",
    "footLinks": {
      "industries": "Branchen",
      "project": "Projekt",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Zusammenbruch",
      "contact": "Kontakt",
      "commons": "Die Bitcoin Commons",
      "sitemap": "Sitemap",
      "llms": "LLM-Zusammenfassung"
    }
  },
  "switcher": {
    "heroAriaLabel": "Sprachausgaben der Website",
    "heroLabel": "13 Sprachen",
    "headerAriaLabel": "Sprache wählen",
    "headerMenuId": "header-lang-menu",
    "footerAriaLabel": "Sprachverzeichnis"
  },
  "breadcrumbs": {
    "ariaLabel": "Semmelbrösel",
    "home": "Zuhause"
  },
  "faqSection": {
    "kicker": "Fragen und Antworten",
    "defaultHeading": "Häufige Fragen",
    "defaultIntro": "Fragen zur Funktionsweise der Quay-Steuerungen."
  },
  "routes": {
    "home": {
      "key": "home",
      "path": "/",
      "navLabel": "Zuhause",
      "title": "Bitcoin Quay | Betreiben Sie Ihren eigenen Bitcoin-Knoten",
      "ogTitle": "Betreiben Sie Ihren eigenen Bitcoin-Knoten. Zeigen Sie, wie es läuft.",
      "description": "Bitcoin Quay hilft Kreditgenossenschaften und CDFIs, ihren eigenen Bitcoin-Knoten zu betreiben und aufzuzeichnen, wer jede Änderung genehmigt hat. Es ist Open Source und basiert auf dem Bitcoin Commons BLVM-Knoten.",
      "keywords": [
        "Bitcoin Quay",
        "souveräne Bitcoin-Compliance",
        "Open-Source-Bitcoin-Governance",
        "Bitcoin hinter institutionellen Mauern",
        "BLVM-Compliance-Fork",
        "Bitcoin-Commons-Fork",
        "Bitcoin-Knoten der Kreditgenossenschaft",
        "CDFI Bitcoin-Infrastruktur",
        "Bitcoin-Genehmigungen mit doppelter Kontrolle"
      ],
      "sitemapPriority": 1,
      "changeFrequency": "weekly"
    },
    "industries": {
      "key": "industries",
      "path": "/industries",
      "navLabel": "Branchen",
      "title": "Branchen und Rahmenbedingungen",
      "ogTitle": "Wie die Kontrollen von Bitcoin Quay in neun Sektoren gelten",
      "description": "Sehen Sie, wie Bitcoin Quay die vorgeschlagenen Kontrollen den Branchenrahmen zuordnet, angefangen bei Kreditgenossenschaften und CDFIs.",
      "keywords": [
        "Kreditgenossenschaften",
        "CDFIs",
        "Bitcoin-Knotenkontrollen",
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
      "title": "Das Projekt",
      "ogTitle": "Warum Bitcoin Quay seinen Code und seine Tests veröffentlicht",
      "description": "Warum regulierte Bitcoin-Kontrollen Open Source sein sollten, wie das Bitcoin Quay-Repository BTCDecoded/blvm unter der MIT-Lizenz verfolgt und wie man auf GitHub Beiträge leistet.",
      "keywords": [
        "Bitcoin Quay",
        "BLVM",
        "Rost",
        "Bitcoin Commons",
        "Open-Source-Compliance-Tools"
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
      "ogTitle": "Bitcoin-Wallets, Node-Tools und andere Projekte neben Quay",
      "description": "Entdecken Sie Bitcoin-Wallets, Lightning-Tools und Tresore, die für Quay in Betracht gezogen werden. Eine Auflistung stellt weder eine Empfehlung noch eine aktive Verbindung dar.",
      "keywords": [
        "Bitcoin Quay",
        "Blitzgeldbörsen",
        "Bitcoin-Tresore",
        "BLVM",
        "Galoy"
      ],
      "sitemapPriority": 0.75,
      "changeFrequency": "monthly"
    },
    "breakdown": {
      "key": "breakdown",
      "path": "/breakdown",
      "navLabel": "Zusammenbruch",
      "title": "Vollständige Panne",
      "ogTitle": "Wie die Knoten, Profile und Apps von Bitcoin Quay zusammenarbeiten",
      "description": "Entdecken Sie die Architektur von Quay, vergleichen Sie vorgeschlagene Branchenkontrollen mit Audit-Frameworks und sehen Sie, was Prüfer überprüfen können.",
      "keywords": [
        "Bitcoin Quay",
        "BLVM",
        "Genehmigung durch zwei Personen",
        "Audit-Protokolle",
        "Branchenprofile"
      ],
      "sitemapPriority": 0.9,
      "changeFrequency": "monthly"
    },
    "contact": {
      "key": "contact",
      "path": "/contact",
      "navLabel": "Kontakt",
      "title": "Kontakt",
      "ogTitle": "Kontaktieren Sie Bitcoin Quay für Updates oder Beiträge",
      "description": "Senden Sie eine E-Mail an Bitcoin Quay, um Aktualisierungen der Kreditgenossenschaften und CDFI oder institutionelle Briefings zu erhalten. Mitwirkende können das Projekt auf GitHub finden.",
      "keywords": [
        "Kontakt zu Bitcoin Quay",
        "Aktualisierungen der Veröffentlichung von Kreditgenossenschaften",
        "CDFI-Release-Updates",
        "Bitcoin Quay GitHub",
        "institutionelles Briefing"
      ],
      "sitemapPriority": 0.6,
      "changeFrequency": "monthly"
    }
  },
  "constellation": {
    "ariaLabel": "Geplante Einführung nach Sektoren, beginnend mit Kreditgenossenschaften und CDFIs",
    "tag": "Rollout-Auftrag",
    "meta": "Zuerst die Kreditgenossenschaften, dann folgen acht Sektoren",
    "core": "BLVM + KAI",
    "firstTierLabel": "Erstes Profil"
  },
  "lexicon": {
    "sectionAriaLabel": "Wörterbucheintrag für Kai",
    "kicker": "Etymologie und Bedeutung",
    "headword": "quay",
    "pronunciationCue": "ausgesprochen „kee“ (reimt sich auf Schlüssel)",
    "partOfSpeech": "Substantiv · maritim",
    "originNote": "Altfranzösisches Kai · Keltisches Cai",
    "senseMaritimeTag": "maritim",
    "senseMaritime": "Eine Anlegestelle am Wasser, an der Boote zum Be- und Entladen festmachen.",
    "senseInstitutionalTag": "Bitcoin Quay",
    "senseInstitutional": "Wo eine Institution auf ihrer eigenen Hardware eine Verbindung zu Bitcoin herstellt.",
    "caption": "Das offene Wasser ist Bitcoin. Der Kai ist der Teil, den Ihr Vorstand und Ihre Prüfer inspizieren können.",
    "institutionalDescription": "Wo eine Institution auf ihrer eigenen Hardware eine Verbindung zu Bitcoin herstellt."
  },
  "home": {
    "hero": {
      "kicker": "Open-Source-Software",
      "title": "Warum wir Quay gebaut haben",
      "subtitle": "Ihre Institution betreibt den Knoten und führt die Aufzeichnung.",
      "catchphrase": "Wir haben Quay entwickelt, damit Institutionen Bitcoin-Transaktionen selbst überprüfen können. Seine Kontrollen umfassen Personalentscheidungen über den Knoten. Mitglieder, die Self-Custodial Wallets verwenden, behalten ihre eigenen Schlüssel. Die Kreditgenossenschaft verwaltet die Salden in ihrem internen Hauptbuch. Die Kontrollschicht von Quay enthält niemals private Schlüssel.",
      "ctaUsersLabel": "Siehe Sektoren und Frameworks",
      "ctaContributorsLabel": "Entdecken Sie das Projekt"
    },
    "helloWorld": {
      "kicker": "Warum Open Source",
      "heading": "Wer prüft die Genehmigungsregeln?",
      "paragraphs": [
        "Angenommen, ein Mitarbeiter schlägt eine neue Verbindung für den Knoten vor. Was hindert diese Person daran, ihre eigene Anfrage zu genehmigen?",
        "Die schriftliche Richtlinie sagt einem Prüfer, was passieren soll. Mit Zugriff auf den Code kann ein Prüfer testen, was tatsächlich passiert, wenn dieselbe Person versucht, den Code zu genehmigen.",
        "Quay veröffentlicht die Regel und ihre Tests. Ihr Team kann überprüfen, wie Quay den Prüfer identifiziert und die Entscheidung in einem Protokoll festhält, das nur neue Einträge akzeptiert."
      ]
    },
    "sneakPeek": {
      "kicker": "Wo wir anfangen",
      "heading": "Warum Kreditgenossenschaften und CDFIs",
      "body": "Kreditgenossenschaften und Community Development Financial Institutions (CDFIs) betreuen lokale Gemeinschaften und werden regelmäßig überprüft. Kreditgenossenschaften haben Interesse bekundet, die Kontrollen von Quay zu testen. Wir erstellen das erste Branchenprofil unter Berücksichtigung ihrer betrieblichen Anforderungen.",
      "ctaLabel": "Erhalten Sie Release-Updates für Kreditgenossenschaften"
    },
    "deeperDive": {
      "kicker": "So funktioniert Quay",
      "heading": "Gemeinsame Kontrollen, unterschiedliche Regeln je nach Sektor",
      "intro": "Sowohl eine Kreditgenossenschaft als auch ein Krankenhaus können verlangen, dass zwei Personen einer Änderung zustimmen. Sie arbeiten mit unterschiedlichen Datensätzen und benötigen daher unterschiedliche Regeln dafür, was privat bleibt und welche Systeme eine Verbindung herstellen können.",
      "orderNote": "Für Kreditgenossenschaften beginnen wir mit NCUA-Prüfungsleitfäden, dem FFIEC-IT-Handbuch und der SOC 1- und SOC 2-Berichterstattung. Andere Sektoren sind mit unterschiedlichen Anforderungen konfrontiert, von HIPAA und FERPA für den Datenschutz bis hin zu FedRAMP und CMMC für die Sicherheit. Für Zahlungen deckt PCI DSS Kartendaten ab und die NACHA Operating Rules regeln ACH-Übertragungen.",
      "layers": [
        {
          "name": "1. Knoten und Steuerelemente",
          "gloss": "BLVM prüft Bitcoin-Transaktionen. Quay wird separat ausgeführt, um Genehmigungen zu verwalten und Entscheidungen aufzuzeichnen. Geplante Überwachungstools würden privat in der Einrichtung laufen."
        },
        {
          "name": "2. Branchenprofile",
          "gloss": "Bei jedem Profil handelt es sich um eine Textdatei, die genehmigte Verbindungen, zu maskierende Daten und Prüfkriterien für diesen Sektor auflistet."
        },
        {
          "name": "3. Apps und Tools",
          "gloss": "Entwickler können das Software Development Kit (SDK) verwenden, um Tools wie eine Bedienerkonsole oder einen Export für Prüfer zu erstellen. Es gelten die gleichen Verbindungsregeln."
        }
      ],
      "ctaLabel": "Sehen Sie sich die vollständige Aufschlüsselung an"
    },
    "commonsStrip": {
      "kicker": "Die Bitcoin Commons",
      "heading": "Aufbauend auf dem BLVM-Vollknoten",
      "paragraph": "Die Bitcoin Commons unterhält BLVM. Quay folgt seinen Veröffentlichungen und wird als separater Prozess ausgeführt. Dadurch kann eine Institution Regeln für ihre Mitarbeiter festlegen, ohne die Art und Weise zu ändern, wie der Knoten Bitcoin-Transaktionen prüft.",
      "ctaLabel": "Besuchen Sie TheBitcoinCommons.org"
    },
    "contribute": {
      "kicker": "Mitmachen",
      "heading": "Helfen Sie mit, Bitcoin Quay zu bauen",
      "body": "Der Code und die Tests stehen auf GitHub unter der MIT-Lizenz. Wir entwickeln das erste Profil für Kreditgenossenschaften und CDFIs. Lesen Sie CONTRIBUTING.md, bevor Sie eine Pull-Anfrage öffnen.",
      "ctaInviteLabel": "View on GitHub",
      "ctaProjectLabel": "Sehen Sie, wie das Projekt organisiert ist"
    }
  },
  "industriesPage": {
    "kicker": "Für Institutionen und Risikoteams",
    "title": "Wie sich die Kontrollen in neun Sektoren unterscheiden",
    "lede": "In jedem Branchenprofil wird beschrieben, welche Systeme mit Quay verbunden werden können und welche Beweisprüfer prüfen können. Wir entwickeln die Profile in einem öffentlichen Repository.",
    "sectorsHeading": "Geplanter Rollout nach Sektoren",
    "sectorsIntro": "Wir beginnen mit Kreditgenossenschaften und CDFIs. Die übrigen acht Sektoren folgen in der Reihenfolge der geschätzten regulatorischen und betrieblichen Schwierigkeiten.",
    "sampleControlsHeading": "Beispielsteuerelemente",
    "crosswalkHeading": "Relevante Rahmenwerke und Leitlinien",
    "difficultySuffix": "Schwierigkeit",
    "faqHeading": "Fragen zu Branchenprofilen",
    "faqIntro": "Wie wir Sektoren auswählen und was ein Rezensent aus einem Profil lernen kann.",
    "calloutTitle": "Verfolgen Sie die Einführung der Kreditgenossenschaften",
    "calloutBody": "Erhalten Sie Updates zum ersten Profil oder sehen Sie, wie die vorgeschlagenen Kontrollen mit den Finanzaufsichtsrahmen übereinstimmen.",
    "calloutCuCta": "Erhalten Sie Release-Updates",
    "calloutBreakdownCta": "Lesen Sie die vollständige Aufschlüsselung",
    "breadcrumbCurrent": "Branchen und Rahmenbedingungen"
  },
  "projectPage": {
    "kicker": "Für Mitwirkende",
    "title": "Warum Compliance-Software ins Offene gehört.",
    "lede": "Bitcoin funktioniert, weil jeder die Regeln überprüfen kann. Compliance-Kontrollen rund um Bitcoin sollten auf die gleiche Weise funktionieren: einfacher Code, den Ingenieure, Gremien und Prüfer tatsächlich lesen und testen können.",
    "reasonsHeading": "Warum wir den Code veröffentlichen",
    "reasons": [
      {
        "title": "Keine Trust-Me-Binärdateien",
        "body": "Wenn eine Compliance-Regel besagt, dass ein Hersteller seine eigene Änderung nicht genehmigen kann, sollte jeder in der Lage sein, die genaue Zeile von Rust zu lesen und den Test durchzuführen, der dies beweist."
      },
      {
        "title": "Überprüfen Sie eine Änderung",
        "body": "Ein Prüfer kann das öffentliche Protokollformat verwenden, um eine Änderung von der ersten Anfrage bis zur endgültigen Entscheidung zu rekonstruieren."
      },
      {
        "title": "Steuerelemente, die andere Institutionen wiederverwenden können",
        "body": "Sowohl eine Kreditgenossenschaft als auch ein Krankenhaus können verlangen, dass eine zweite Person eine Änderung genehmigt. Sie können denselben Genehmigungscode testen und unterschiedliche Regeln für den Umgang mit sensiblen Daten festlegen."
      }
    ],
    "layoutHeading": "Wie das Repository aufgebaut ist",
    "layoutIntroBeforeLink": "Quay folgt Veröffentlichungen von",
    "layoutIntroAfterLink": "und behält seine Kontrollen in separaten Verzeichnissen, um Knoten-Upgrades zu vereinfachen.",
    "tablePath": "Pfad",
    "tableRole": "Rolle",
    "tableDetails": "Was dort lebt",
    "upstreamNote": "Quay folgt den Upstream-BLVM-Releases und lässt den Konsenscode unverändert.",
    "contributeKicker": "Mitmachen",
    "contributeTitle": "Helfen Sie mit, das erste Profil zu entwickeln",
    "contributeBody": "Bitcoin Quay ist auf GitHub unter der MIT-Lizenz verfügbar. Lesen Sie CONTRIBUTING.md und führen Sie die Tests in quay/ aus, bevor Sie eine Pull-Anfrage öffnen.",
    "contributeAreasHeading": "Wo soll ich anfangen?",
    "contributeAreas": [
      "Testen Sie, ob der Rust-Code in quay/ die Selbstgenehmigung ablehnt und jede Entscheidung korrekt aufzeichnet.",
      "Ordnen Sie eine Rahmenanforderung einer testbaren Steuerung in quay/profiles/ zu.",
      "Erstellen Sie einen schreibgeschützten Export für Prüfer oder einen Adapter für eine genehmigte Verbindung.",
      "Dokumentieren Sie, wie eine Kontrolle anhand einer gesetzlichen Anforderung getestet wird."
    ],
    "contributeInviteCta": "View on GitHub",
    "contributeBreakdownCta": "Lesen Sie die vollständige technische Aufschlüsselung",
    "contributeEcosystemCta": "Browse ecosystem listings",
    "securityHeading": "Sicherheitsberichterstattung",
    "securityBodyBeforeContact": "Melden Sie Schwachstellen in von Quay verfasstem Code (quay/, mint/ oder website/) privat über GitHub Private Vulnerability Reporting oder unsere",
    "securityBodyAfterContact": "Konsens-, P2P- oder Knotenfehler in Upstream-BLVM gehören direkt dazu",
    "securityCommonsLink": "Bitcoin Commons-Sicherheit",
    "faqHeading": "Fragen zum Open-Source-Projekt",
    "faqIntro": "Wie Bitcoin Quay mit den Upstream-Bitcoin Commons im Einklang bleibt und wie man auf GitHub Beiträge leistet.",
    "breadcrumbCurrent": "Das Projekt"
  },
  "breakdownPage": {
    "kicker": "Technischer Überblick",
    "title": "Wie Knoten, Regeln und Apps zusammenarbeiten",
    "lede": "Sehen Sie, welche Kontrollen die Institutionen gemeinsam nutzen, welche Änderungen sich je nach Sektor ergeben und welchen Rahmenwerken wir sie zuordnen.",
    "archHeading": "1. Der Knoten, die Profile und das SDK",
    "archIntro": "Institutionen nutzen das gleiche Genehmigungsverfahren. Sie können ändern, welche Verbindungen sie zulassen, indem Sie ein anderes Profil auswählen.",
    "archFigureAria": "Drei Schichten von Bitcoin Quay, vom BLVM-Knoten und den Quay-Steuerungen bis hin zu Branchenprofilen und Anwendungen",
    "archSdkBadge": "Schicht 3 · Apps",
    "archSdkTitle": "Mit dem SDK erstellte Tools",
    "archSdkChips": [
      "Bedienerkonsole",
      "Auswahl des Zahlungsanbieters",
      "Export von Prüfungsunterlagen",
      "Zugelassene Verbindungen"
    ],
    "archSdkNote": "Apps nutzen genehmigte Verbindungen und hinterlassen private Schlüssel im Verwahrungssystem.",
    "archConnectorProfiles": "↑ liest Regeln und stellt Anfragen ↓",
    "archProfilesBadge": "Schicht 2 · Branchenprofile",
    "archProfilesTitle": "Profileinstellungen (TOML)",
    "archProfilesNote": "Legt zulässige Verbindungen, Maskierungsregeln und Prüfkriterien fest. Quay lehnt Profile ab, die eine Zertifizierung beanspruchen.",
    "archConnectorNode": "↑ legt die Regeln für Quay fest ↓",
    "archNodeBadge": "Ebene 1 · Gemeinsame Kontrollen",
    "archNodeTitle": "BLVM-Knoten und Quay-Prozess",
    "archNodeChips": [
      "BLVM-Konsensregeln",
      "Genehmigung durch zwei Personen",
      "Protokoll nur zum Anhängen",
      "Verbindungsprüfungen",
      "Prüferexport",
      "Blockierte Aktionen"
    ],
    "archNodeNoteBefore": "Der Konsenscode von BLVM stammt von",
    "archNodeNoteAfter": ". Quay läuft separat und lässt den Code unverändert.",
    "archNodeCommonsLink": "Die Bitcoin Commons",
    "industriesHeading": "2. Branchen nach geschätztem Schwierigkeitsgrad",
    "industriesIntro": "Kreditgenossenschaften und CDFIs stehen an erster Stelle. Unsere Schätzungen für spätere Sektoren spiegeln Datensensibilität, behördliche Aufsicht und kritische Infrastrukturanforderungen wider.",
    "tableOrder": "Bestellen",
    "tableSector": "Sektor",
    "tableMeter": "Schwierigkeitsmesser",
    "tableStatus": "Status",
    "tableWhy": "Warum einen Knoten betreiben?",
    "industriesTableCaption": "Neun regulierte Sektoren, auf die Bitcoin Quay abzielt, sortiert nach Einführungsreihenfolge und Schwierigkeit",
    "meterAriaTemplate": "Schwierigkeit {score} von 9",
    "matrixHeading": "3. Frameworks und Kontrollen",
    "matrixIntro": "Ein Zebrastreifen verknüpft die Kontrollen von Quay mit Kriterien, die ein Prüfer testen kann. Die Tabelle zeigt, welche Kartierungen durchgeführt werden und welche geplant sind. Ein unabhängiger Gutachter muss noch die Arbeitsweise der Institution beurteilen.",
    "matrixTableCaption": "Kontrollieren Sie Crosswalk-Ziele in den Bereichen Finanzen, Datenschutz, öffentlicher Sektor und kritische Infrastruktur",
    "matrixColSector": "Sektor",
    "matrixColFinancial": "Finanzen/Prüfung",
    "matrixColPrivacy": "Datenschutz / Datengrenze",
    "matrixColPublic": "Öffentlicher Sektor / Verteidigung",
    "matrixColCritical": "Kritische Infrastruktur",
    "controlsHeading": "4. Gemeinsame Steuerelemente",
    "controlsIntro": "Diese fünf Kontrollen gelten für alle Branchenprofile.",
    "controlsTableCaption": "Fünf Governance-Kontrollen auf Knotenebene, die von jedem Branchenprofil gemeinsam genutzt werden",
    "controlsColName": "Kontrolle",
    "controlsColDoes": "Was der Code erzwingt",
    "controlsColMatters": "Was Prüfer prüfen können",
    "outOfScopeHeading": "5. Was Quay blockiert",
    "outOfScopeIntro": "Institute nutzen für die Verwahrung und Zahlungsabwicklung getrennte Systeme. Quay zeichnet die Entscheidungen auf, die diese Systeme regeln.",
    "glossaryKicker": "Schlüsselbegriffe",
    "glossaryHeading": "6. Glossar",
    "glossaryIntro": "Definitionen der in Quays Code und Einstellungen verwendeten Begriffe.",
    "faqHeading": "Technische Fragen",
    "faqIntro": "Wie der Knoten, die Profile und das SDK in der Praxis funktionieren.",
    "calloutTitle": "Helfen Sie mit, Quay aufzubauen oder zu testen",
    "calloutBody": "Tragen Sie auf GitHub bei oder verfolgen Sie die erste Veröffentlichung für Kreditgenossenschaften und CDFIs.",
    "calloutInviteCta": "View on GitHub",
    "calloutCuCta": "Erhalten Sie Veröffentlichungsaktualisierungen für Kreditgenossenschaften",
    "calloutProjectCta": "Entdecken Sie das Projekt",
    "capabilitiesIndexCta": "Browse the platform capability index",
    "breadcrumbCurrent": "Vollständige Panne",
    "techArticleHeadline": "Wie Knoten, Regeln und Apps zusammenarbeiten",
    "techArticleProficiency": "Anfänger",
    "glossarySetName": "Bitcoin Quay-Glossar"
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
    "title": "Bitcoin-Tools und -Projekte",
    "lede": "Durchsuchen Sie Projekte nach ihrer Tätigkeit. Die meisten Quay-Verbindungen sind noch geplant. Der Status jeder Karte zeigt, wo ihre Quay-Verbindung steht, nicht das Projekt selbst.",
    "catalogHeading": "Directory",
    "catalogIntro": "Um ein Projekt vorzuschlagen, öffnen Sie eine Pull-Anfrage mit GitHub-Link, Lizenz, Status und einem Satz darüber, wie es mit Quay funktionieren würde.",
    "allowlistNote": "Eine Auflistung unterstützt kein Projekt und ermöglicht keine Verbindung. Das Profil Ihrer Institution bestimmt, welche Verbindungen sie genehmigen kann.",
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
    "faqHeading": "Fragen zu Verbindungen",
    "faqIntro": "Wie Institutionen Verbindungen genehmigen und ihre Aufzeichnungen mit den Büchern der Münzanstalt vergleichen.",
    "listingsEnglishOnly": "Projektlisten erscheinen in allen Sprachausgaben auf Englisch."
  },
  "contactPage": {
    "kicker": "Kontakt",
    "title": "Nehmen Sie Kontakt mit Bitcoin Quay auf.",
    "lede": "Diese Website sammelt keine Formulare und speichert keine Mitgliedsdaten. Wählen Sie die E-Mail-Option, die Ihren Anforderungen entspricht. Ihre E-Mail-App wird mit einer fertigen Betreffzeile geöffnet.",
    "cuCardTitle": "Kreditgenossenschaften und CDFIs",
    "cuCardBody": "Erhalten Sie Release-Updates, während wir das erste Profil für den Kreditgenossenschaftstest vorbereiten.",
    "cuCardCta": "Fordern Sie Release-Updates an",
    "contributorCardTitle": "Contributors",
    "contributorCardBody": "Öffnen Sie Pull Requests im öffentlichen MIT-Repository oder senden Sie eine E-Mail, wenn Sie eine Änderung des Steuerungsdesigns besprechen möchten, bevor Sie beginnen.",
    "contributorCardCta": "View repository on GitHub",
    "generalCardTitle": "Briefings und allgemeine Fragen",
    "generalCardBody": "Fragen zu unserer Open-Source-Roadmap, Branchenkreuzungen oder Fork-Richtlinien.",
    "generalCardCta": "Schicken Sie dem Team eine E-Mail",
    "breadcrumbCurrent": "Kontakt"
  },
  "notFound": {
    "title": "Hafen nicht gefunden",
    "body": "Diese Seite befindet sich nicht in dieser Tabelle. Kehren Sie zum Hauptkai zurück oder wählen Sie eine andere Sprachversion.",
    "homeCta": "Zurück nach Hause"
  },
  "industries": [
    {
      "rank": 1,
      "slug": "credit-unions-cdfis",
      "name": "Kreditgenossenschaften und CDFIs",
      "shortName": "Kreditgenossenschaften und CDFIs",
      "difficulty": "First",
      "difficultyScore": 2,
      "readiness": "Vorbereitung auf den Kreditgenossenschaftstest",
      "whyBehindTheWall": "Kreditgenossenschaften können Bitcoin-Transaktionen selbst überprüfen und den Genehmigungsverlauf unter ihrer eigenen Kontrolle behalten.",
      "controlThemes": [
        "Eine zweite Person überprüft sensible Änderungen",
        "Mitgliederdetails werden maskiert und Rohdatensätze werden aus dem Protokoll herausgehalten",
        "Jede Sanktions- oder Prozessorprüfung ist mit dem Entscheidungsdatensatz des Anbieters verknüpft"
      ],
      "targetFrameworks": [
        "NCUA-Prüfungsnachweise",
        "Ausrichtung des FFIEC-IT-Handbuchs",
        "SOC 1 / SOC 2 Kontroll-Zebrastreifen"
      ],
      "matrix": {
        "financial": "Steuerungszuordnung in Bearbeitung (NCUA / FFIEC / SOC)",
        "privacy": "Maskiertes Mitgliedsdatendesign",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 2,
      "slug": "nonprofits-ngos",
      "name": "Gemeinnützige Organisationen, Stiftungen und NGOs",
      "shortName": "Gemeinnützige Organisationen und NGOs",
      "difficulty": "Moderate",
      "difficultyScore": 3,
      "readiness": "Als nächstes geplant",
      "whyBehindTheWall": "Eine Wohltätigkeitsorganisation könnte dokumentieren, wie ihr Vorstand eine Zahlungsänderung genehmigt hat, und Aufzeichnungen über die Spenderüberprüfung führen.",
      "controlThemes": [
        "Zwei Genehmigungen des Vorstands oder des Finanzausschusses für Zahlungsänderungen",
        "Zugelassene Verbindungen für OFAC- und andere Sanktionsprüfungen",
        "Schreibgeschützter Wirtschaftsprüfer-Export für Förder- und Steuerprüfungen"
      ],
      "targetFrameworks": [
        "Audit-Trail der OMB-Zuschüsse",
        "OFAC-Screening-Aufzeichnungen",
        "SOC 2 Kontroll-Zebrastreifen"
      ],
      "matrix": {
        "financial": "Zebrastreifen geplant (Zuschuss / SOC)",
        "privacy": "Spender-PII bleiben außerhalb des Protokolls",
        "publicSector": "Zebrastreifen geplant (OMB)",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 3,
      "slug": "education",
      "name": "Bildung (K-12 und höhere Bildung)",
      "shortName": "Bildung",
      "difficulty": "Moderate",
      "difficultyScore": 4,
      "readiness": "Geplant",
      "whyBehindTheWall": "Schulen könnten Bitcoin-Zahlungen testen, dabei die Aufzeichnungen der Schüler getrennt halten und den Treuhändern die Möglichkeit geben, Änderungen zu überprüfen.",
      "controlThemes": [
        "Die Aufzeichnungen der Studierenden werden getrennt von den Bitcoin-Systemen aufbewahrt",
        "Lesezugriff auf Campus-Finanz- oder Studenteninformationssysteme",
        "Nur anfügbarer Änderungsverlauf für staatliche und treuhänderische Prüfungen"
      ],
      "targetFrameworks": [
        "FERPA-Datengrenzenausrichtung",
        "Beweise aus der staatlichen Wirtschaftsprüfung",
        "SOC 2 Kontroll-Zebrastreifen"
      ],
      "matrix": {
        "financial": "Zebrastreifen geplant (Treasury / SOC)",
        "privacy": "Zebrastreifen geplant (FERPA-Grenze)",
        "publicSector": "Staatliche Universitäts-/Bezirksprüfung",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 4,
      "slug": "payments-msb",
      "name": "Zahlungs- und Gelddienste (MSB)",
      "shortName": "Zahlungen & MSB",
      "difficulty": "Moderate",
      "difficultyScore": 5,
      "readiness": "Geplant",
      "whyBehindTheWall": "Zahlungsabwickler benötigen Aufzeichnungen über Kontrollen zur Bekämpfung der Geldwäsche. Sie können diese Aufzeichnungen getrennt von den Systemen aufbewahren, die private Schlüssel enthalten.",
      "controlThemes": [
        "Erforderliche Lieferantenentscheidungs-IDs für Sanktionen und Transaktionsüberwachung",
        "Blockiert die Speicherung von Kartennummern und die Generierung von ACH-Dateien",
        "Entscheidungshistorie, die Prüfer exportieren und überprüfen können"
      ],
      "targetFrameworks": [
        "Nachweis der FinCEN MSB-Prüfung",
        "BSA/AML-Kontrollzuordnung",
        "SOC 1 / SOC 2 Kontroll-Zebrastreifen"
      ],
      "matrix": {
        "financial": "Zebrastreifen geplant (FinCEN / BSA)",
        "privacy": "Kartennummern ausgeschlossen, Probanden-IDs maskiert",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 5,
      "slug": "banking-insurance",
      "name": "Banken und Versicherungen",
      "shortName": "Banken und Versicherungen",
      "difficulty": "High",
      "difficultyScore": 6,
      "readiness": "Geplant",
      "whyBehindTheWall": "Banken und Versicherer müssen möglicherweise mehrere Aufsichtsbehörden nachweisen, die eine Infrastrukturänderung genehmigt haben und welche Anbieter Zugang hatten.",
      "controlThemes": [
        "Aufgabentrennung zwischen Betrieb, Compliance und Prüfern",
        "Separate Listen zugelassener Verbindungen für Test und Produktion",
        "Manipulationssichere Änderungsprotokolle, die mit externen Risikotickets verknüpft sind"
      ],
      "targetFrameworks": [
        "OCC-/FDIC-/Fed-Prüfungsnachweise",
        "Angleichung des NAIC-Modellgesetzes",
        "SOC 1 / SOC 2 Kontroll-Zebrastreifen"
      ],
      "matrix": {
        "financial": "Zebrastreifen geplant (FFIEC / NAIC)",
        "privacy": "GLBA-ausgerichtete Datenminimierung",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 6,
      "slug": "healthcare",
      "name": "Gesundheitswesen (Grundversorgung und Krankenhäuser)",
      "shortName": "Gesundheitswesen",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Geplant",
      "whyBehindTheWall": "Krankenhäuser benötigen eine Möglichkeit, Abrechnungsverbindungen zu überprüfen, ohne Patientendaten in das Änderungsprotokoll einzutragen.",
      "controlThemes": [
        "Geschützte Gesundheitsinformationen, die aus Quay-Hauptbüchern und -Protokollen ausgeschlossen sind",
        "Nur zugelassene Abrechnungs- und Clearinghouse-Konnektoren",
        "Schreibgeschützter Compliance-Export für interne und externe Prüfer"
      ],
      "targetFrameworks": [
        "HIPAA-Sicherheitskontrollzuordnung",
        "HITRUST Kontroll-Zebrastreifen",
        "SOC 2 Kontroll-Zebrastreifen"
      ],
      "matrix": {
        "financial": "Zebrastreifen geplant (Abrechnungskontrollen)",
        "privacy": "Zebrastreifen geplant (HIPAA / HITRUST)",
        "publicSector": "—",
        "criticalInfra": "Kontinuität des Krankenhausdienstes"
      }
    },
    {
      "rank": 7,
      "slug": "energy-utilities",
      "name": "Energie und Versorgung",
      "shortName": "Energie und Versorgung",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Geplant",
      "whyBehindTheWall": "Versorgungsunternehmen, die die Bitcoin-Abwicklung in Betracht ziehen, müssen ihre Zahlungssysteme von den Geräten, die das Netz betreiben, getrennt halten.",
      "controlThemes": [
        "Verbindungen sind auf die Isolierung industrieller Steuerungssysteme beschränkt",
        "Genehmigung von zwei Personen für Infrastrukturänderungen",
        "Überprüfbare Historie für Überprüfungen der Kommission für öffentliche Versorgungsunternehmen"
      ],
      "targetFrameworks": [
        "NERC CIP-Steuerungszuordnung",
        "Staatliche PUC-Prüfungsnachweise",
        "SOC 2 Kontroll-Zebrastreifen"
      ],
      "matrix": {
        "financial": "Großhandelsabrechnungsprotokollierung",
        "privacy": "Minimale Kundenpräsenz",
        "publicSector": "Staatliches PUC-Berichtsdesign",
        "criticalInfra": "Zebrastreifen geplant (NERC CIP)"
      }
    },
    {
      "rank": 8,
      "slug": "government-civil",
      "name": "Zivilverwaltung (lokal, staatlich, föderal und international)",
      "shortName": "Zivilregierung",
      "difficulty": "Very High",
      "difficultyScore": 8,
      "readiness": "Später",
      "whyBehindTheWall": "Öffentliche Behörden benötigen Aufzeichnungen, die sie an Aufsichtsbehörden weitergeben können, wenn sie gefragt werden, wer eine Änderung genehmigt hat.",
      "controlThemes": [
        "Öffentlicher Quellcode für Genehmigungsregeln",
        "Regeln, die auf jede Gerichtsbarkeit zugeschnitten sind",
        "Exportierbare Datensätze, die für die Überprüfung durch den Generalinspektor und nach dem FOIA-Standard geeignet sind"
      ],
      "targetFrameworks": [
        "NIST SP 800-53-Kontrollzuordnung",
        "StateRAMP/FedRAMP-Ausrichtung",
        "Internationaler Zebrastreifen ISO 27001"
      ],
      "matrix": {
        "financial": "Änderungsprotokolle der Staatskasse",
        "privacy": "Die personenbezogenen Daten von Bürgern werden nicht protokolliert",
        "publicSector": "Zebrastreifen geplant (NIST 800-53 / FedRAMP)",
        "criticalInfra": "Kontinuität und getrennte Umgebungen"
      }
    },
    {
      "rank": 9,
      "slug": "us-military",
      "name": "US-Militär",
      "shortName": "US-Militär",
      "difficulty": "Very High",
      "difficultyScore": 9,
      "readiness": "Später",
      "whyBehindTheWall": "Verteidigungsteams müssen Software-Builds überprüfen und die externen Verbindungen jedes Systems einschränken.",
      "controlThemes": [
        "Reproduzierbare Open-Source-Knoten- und Steuerbinärdateien",
        "Kontrollierte, nicht klassifizierte Informationen (CUI), die aus den Quay-Protokollen ausgeschlossen sind",
        "Bei jeder Steuerungsänderung wird im Code eine Zwei-Personen-Regel durchgesetzt"
      ],
      "targetFrameworks": [
        "NIST SP 800-171-Kontrollzuordnung",
        "CMMC-Kontroll-Zebrastreifen",
        "Entwurf der DoD Impact Level-Grenze"
      ],
      "matrix": {
        "financial": "Kontrollintegrität durch zwei Personen",
        "privacy": "CUI aus Aufzeichnungen ausgeschlossen",
        "publicSector": "Zebrastreifen geplant (CMMC / 800-171)",
        "criticalInfra": "Zebrastreifen geplant (luftspaltfreundlich)"
      }
    }
  ],
  "sharedControls": [
    {
      "name": "Doppelte Kontrolle (Maker / Checker)",
      "whatItDoes": "Ein Hersteller oder Compliance-Beauftragter schlägt eine sensible Änderung vor. Ein Prüfer genehmigt oder lehnt es ab. Der Code verhindert, dass jeder seine eigene Anfrage genehmigt.",
      "whyItMatters": "Aus Antrag und Entscheidung geht hervor, ob zwei verschiedene Personen teilgenommen haben."
    },
    {
      "name": "Beweisprotokoll nur zum Anhängen",
      "whatItDoes": "Zu jeder Anfrage und Entscheidung wird ein Datensatz mit der Person, der Aktion, der Zeit und einer beliebigen Lieferantenentscheidungs-ID hinzugefügt.",
      "whyItMatters": "Prüfer können eine Änderung in der Reihenfolge rekonstruieren, in der sie stattgefunden hat."
    },
    {
      "name": "Zulassungsliste für die Integration",
      "whatItDoes": "Externe Verbindungen müssen mit einem im aktiven Branchenprofil explizit genannten Connector übereinstimmen. Unbekannte Konnektoren werden automatisch abgelehnt.",
      "whyItMatters": "Prüfer können eine Lieferantenverbindung mit der von der Institution genehmigten Liste vergleichen."
    },
    {
      "name": "Schreibgeschützter Prüferzugriff",
      "whatItDoes": "Betrachter und Prüfer können JSON-Datensätze prüfen und exportieren. Nur autorisierte Betreiber können Anträge stellen oder darüber entscheiden.",
      "whyItMatters": "Prüfer können die Aufzeichnungen überprüfen, ohne die Erlaubnis einzuholen, sie zu ändern."
    },
    {
      "name": "Blockierte Operationen",
      "whatItDoes": "Der Quay-Kontrollprozess lehnt die Schlüsselverwahrung, uneingeschränkte Brieftaschenübertragungen, Kartennummern, die Erstellung von ACH-Dateien und Rohdaten von Mitgliedern oder Patienten ab.",
      "whyItMatters": "Prüfer können testen, was passiert, wenn ein Bediener eine verbotene Aktion ausführt."
    }
  ],
  "outOfScope": [
    {
      "item": "Schlüsselverwahrung",
      "reason": "Der Kontrollprozess erfasst Genehmigungen. Dedizierte Verwahrungssysteme speichern private Schlüssel."
    },
    {
      "item": "Überweisungen an beliebige Adressen",
      "reason": "Betreiber müssen eine strukturierte Anfrage einreichen. Sie können kein Geld senden, indem Sie eine beliebige Adresse eingeben."
    },
    {
      "item": "PAN-Speicherung (Zahlungskartennummer).",
      "reason": "Quay lehnt Zahlungskartennummern ab, um sie aus dem Beweisprotokoll herauszuhalten."
    },
    {
      "item": "ACH-Dateigenerierung",
      "reason": "Das Bankensystem oder der Auftragsverarbeiter des Instituts erstellt ACH-Dateien. Quay erfasst die Entscheidungs-ID des Anbieters."
    },
    {
      "item": "Zertifizierungsansprüche",
      "reason": "Quay weigert sich, ein Profil zu laden, das eine Zertifizierung beansprucht. Ein unabhängiger Gutachter bewertet die Kontrollen des Instituts."
    }
  ],
  "repoMap": [
    {
      "path": "quay/",
      "role": "Eigenständige Rust-Konformitätskiste",
      "details": "Verwaltet Rollen, Zwei-Personen-Genehmigung und Beweisexporte. Es prüft Verbindungen anhand der genehmigten Liste und wird getrennt von der BLVM-Binärdatei ausgeführt."
    },
    {
      "path": "quay/profiles/",
      "role": "Branchenprofile (TOML)",
      "details": "Beginnt mit „credit-union.toml“ und „soc-crosswalk.toml“. Jedes Profil definiert zulässige Konnektoren, Maskierungsregeln und Prüferkriterien."
    },
    {
      "path": "mint/",
      "role": "Laborminze (nur Regtest und Signet)",
      "details": "Das einzige Verzeichnis, in dem Schlüssel und nur Testschlüssel gespeichert werden dürfen. Es enthält die Cashu CDK-Prägung, Tresorkontrollen und Laborszenarien. Die Münze lehnt Mainnet ab."
    },
    {
      "path": "website/",
      "role": "Öffentliche Website (Next.js)",
      "details": "Der Code für bitcoinquay.com. Halten Sie Mitgliedsdaten und Anmeldeinformationen von diesem Verzeichnis fern."
    },
    {
      "path": "Root BLVM tree",
      "role": "Upstream-Bitcoin-Commons-Knoten",
      "details": "Verfolgt „BTCDecoded/blvm“-Release-Tags und Builds von crates.io. Der Konsens bleibt im Vordergrund."
    }
  ],
  "faqs": {
    "industries": [
      {
        "question": "Warum mit Kreditgenossenschaften und CDFIs beginnen?",
        "answer": "Ihr Überprüfungsprozess gibt uns einen konkreten Test: Kann ein Prüfer eine sensible Änderung auf zwei verschiedene Personen zurückführen, ohne die privaten Aufzeichnungen eines Mitglieds einzusehen?"
      },
      {
        "question": "Kann eine Institution ihren eigenen Knoten betreiben und entscheiden, wer die Schlüssel besitzt?",
        "answer": "Ja. Die Institution kann Quay neben einem BLVM-Vollknoten auf ihrer eigenen Hardware betreiben. Für die Verwahrung wählt die Institution ein eigenes System. Der Genehmigungsprozess von Quay funktioniert ohne private Schlüssel der Mitglieder."
      },
      {
        "question": "Zertifiziert ein Branchenprofil die Einhaltung?",
        "answer": "Nein. Ein Profil ordnet Kontrollen Kriterien zu, die ein unabhängiger Prüfer oder eine Aufsichtsbehörde bewerten kann. Die Einrichtung durchläuft weiterhin ihre eigene Prüfung, einschließlich aller anwendbaren Prüfungen gemäß PCI DSS oder den NACHA-Betriebsregeln."
      },
      {
        "question": "Wie schützen Profile sensible Datensätze?",
        "answer": "Profile geben an, was maskiert und was aus dem Protokoll ausgeschlossen werden soll. Beispiele hierfür sind Rohdaten von Mitgliedern, Zahlungskartennummern, geschützte Gesundheitsinformationen und kontrollierte, nicht klassifizierte Informationen."
      },
      {
        "question": "Wie haben Sie die Rollout-Reihenfolge ausgewählt?",
        "answer": "Nach dem ersten Profil haben wir die Sektoren nach der Sensibilität ihrer Daten, der Anzahl der beteiligten Behörden und den Regeln für kritische Infrastrukturen eingestuft. Die Zivilregierung und das US-Militär sind längerfristige Pläne."
      }
    ],
    "project": [
      {
        "question": "Warum den Kodex für institutionelle Kontrollen veröffentlichen?",
        "answer": "Ein Prüfer kann prüfen, wie Quay eine Anfrage prüft, und einen Test durchführen, der versucht, die Regel zu umgehen. Beispielsweise sollte die Person, die eine Änderung vorschlägt, nicht in der Lage sein, diese zu genehmigen."
      },
      {
        "question": "In welcher Beziehung steht Bitcoin Quay zu Bitcoin Decoded und The Bitcoin Commons?",
        "answer": "Das Bitcoin Quay-Repository ist ein Fork von BTCDecoded/blvm, der im Upstream von The Bitcoin Commons verwaltet wird. Quay verfolgt BLVM-Releases, behält den Konsenscode bei und fügt unter quay/ eine separate Compliance-Box hinzu."
      },
      {
        "question": "Welchen Beitrag können Entwickler oder Compliance-Prüfer jetzt leisten?",
        "answer": "Klonen Sie https://github.com/Bitcoin-Quay/Bitcoin_Quay und lesen Sie CONTRIBUTING.md. Beginnen Sie mit der Dokumentation oder führen Sie „cargo test --manifest-path quay/Cargo.toml“ aus. Öffnen Sie Pull-Anfragen für main."
      },
      {
        "question": "Wo sollen Sicherheitslücken gemeldet werden?",
        "answer": "Melden Sie Schwachstellen in quay/, mint/ oder website/ privat über die Schwachstellenmeldefunktion von GitHub oder per E-Mail an das Quay-Team. Senden Sie Upstream-BLVM-Knoten-, Konsens- oder Peer-to-Peer-Probleme direkt an Bitcoin Commons Security."
      }
    ],
    "breakdown": [
      {
        "question": "Was macht jede Schicht?",
        "answer": "BLVM prüft Transaktionen. Quay läuft daneben und setzt Genehmigungsregeln durch. Profile legen branchenspezifische Anforderungen fest. Entwickler verwenden das SDK, um Apps zu erstellen, die innerhalb dieser Regeln funktionieren."
      },
      {
        "question": "Wie funktioniert die Doppelkontrolle zwischen Hersteller und Prüfer in Bitcoin Quay?",
        "answer": "Ein Hersteller oder Compliance-Beauftragter reicht eine Anfrage ein. Ein separater Prüfer genehmigt oder lehnt es ab. Betrachter und Prüfer können die Aufzeichnungen nur lesen."
      },
      {
        "question": "Was passiert, wenn eine App versucht, eine Verbindung zu einem nicht genehmigten Anbieter herzustellen?",
        "answer": "Quay überprüft das aktive Profil und blockiert die Verbindung, wenn der Connector des Anbieters in der genehmigten Liste fehlt."
      },
      {
        "question": "Warum Verwahrung und Zahlungsabwicklung getrennt halten?",
        "answer": "Institute nutzen für die Verwahrung und Zahlungsabwicklung getrennte Systeme. Sie bewerten die Kartenverarbeitung im Hinblick auf PCI DSS und die ACH-Verarbeitung im Hinblick auf die NACHA-Betriebsregeln, sofern zutreffend. Quay benötigt den Genehmigungsdatensatz und die Entscheidungs-ID des Lieferanten, um eine Änderung zu dokumentieren."
      },
      {
        "question": "Wie überprüfen Prüfer oder Prüfer die Beweise von Bitcoin Quay?",
        "answer": "Prüfer können ein schreibgeschütztes JSON-Protokoll exportieren, das zeigt, wer gehandelt hat, was sie wann getan haben, sowie alle verknüpften Entscheidungs-IDs des Anbieters. Die Zebrastreifen zeigen, welche Kriterien ein Prüfer anhand dieser Aufzeichnungen prüfen kann."
      }
    ],
    "ecosystem": [
      {
        "question": "Wie genehmigen wir eine Verbindung?",
        "answer": "Das aktive Profil muss die Verbindung auflisten. Eine Person fordert die Anfrage an und eine zweite Person prüft die Anfrage."
      },
      {
        "question": "Enthält das Quay-Repository die Bankensoftware von Galoy?",
        "answer": "Nein. Das Repository enthält das Berichtsformat und Beispieldateien. Galoy liefert eine eigene Bankensoftware."
      },
      {
        "question": "Welche Informationen gibt Galoy weiter?",
        "answer": "Der Bericht gibt die Rechnungseinheit und drei Gesamtbeträge an, die die Verbindlichkeiten der Mitglieder, die Nettoabrechnung und die abgeschlossenen Beträge abdecken. Mitgliedsbezeichner sind davon ausgeschlossen. Quay erfasst die Entscheidungs-ID des Anbieters separat, wenn die Mitarbeiter die Verbindung genehmigen."
      },
      {
        "question": "Kann ein anderes Bankensystem denselben Bericht bereitstellen?",
        "answer": "Ja. Jedes Kernbankensystem kann dieselben vier Felder exportieren. Der Münzprüfer vergleicht die Abrechnungs- und Abschlusssummen mit den Büchern der Münzstätte."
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
      "definition": "Eine Landung entlang schiffbarer Gewässer. In Bitcoin Quay verbindet sich eine Institution mit Bitcoin und verwaltet, wie sie ihren Knoten betreibt."
    },
    {
      "slug": "dual-control",
      "term": "Doppelte Kontrolle (Maker / Checker)",
      "definition": "Eine Person schlägt eine Änderung vor (Maker) und eine andere Person genehmigt sie oder lehnt sie ab (Checker). Die Software blockiert die Selbstgenehmigung."
    },
    {
      "slug": "append-only-evidence-log",
      "term": "Beweisprotokoll nur zum Anhängen",
      "definition": "Eine Geschichte, die durch neue Rekorde wächst. Bei einer neuen Entscheidung bleibt der ursprüngliche Antrag bestehen."
    },
    {
      "slug": "integration-allowlist",
      "term": "Zulassungsliste für die Integration",
      "definition": "Die Liste der externen Verbindungen, die ein Profil zulässt. Quay blockiert Verbindungen, die in der Liste fehlen."
    },
    {
      "slug": "industry-profile-pack",
      "term": "Branchenprofil",
      "definition": "Eine Textdatei im TOML-Format, die die zulässigen Verbindungen, Maskierungsregeln und Prüfkriterien für einen Sektor festlegt."
    },
    {
      "slug": "regulatory-control-crosswalk",
      "term": "Zebrastreifen zur Regulierungskontrolle",
      "definition": "Eine Karte, die jede Kontrolle mit einer Anforderung verknüpft, die ein Prüfer testen kann. Ein Genehmigungsprotokoll kann beispielsweise zeigen, ob zwei Personen eine Änderung überprüft haben."
    },
    {
      "slug": "hard-safety-refusal",
      "term": "Harte Sicherheitsverweigerung",
      "definition": "Ein Vorgang, den die Software absichtlich blockiert, beispielsweise das Speichern einer Zahlungskartennummer."
    }
  ],
  "mailto": {
    "cuUpdates": {
      "subject": "Bitcoin Quay Release-Updates für Kreditgenossenschaften und CDFIs",
      "body": "Hallo Bitcoin Quay-Team,\n\nIch arbeite bei einer Kreditgenossenschaft oder einem CDFI und möchte Release-Updates erhalten.\n\nOrganisation:\nRolle:"
    },
    "general": {
      "subject": "Frage oder Briefing-Anfrage zu Bitcoin Quay",
      "body": "Hallo Bitcoin Quay-Team,"
    }
  },
  "ogCard": {
    "badge": "MIT · AUF BLVM GEBAUT",
    "headline": "Überprüfen Sie Bitcoin-Transaktionen selbst.",
    "subheadline": "Open-Source-Tools zum Betreiben eines Bitcoin-Knotens und zum Dokumentieren von Änderungen, angefangen bei Kreditgenossenschaften und CDFIs.",
    "nonCertShort": "Nur Steuerungsdesign (keine Zertifizierung)",
    "footerLeft": "Bitcoin Quay · Nur Kontrolldesign (keine Zertifizierung)",
    "domain": "bitcoinquay.com"
  },
  "llms": {
    "missionHeading": "Über Bitcoin Quay",
    "missionBody": "Bitcoin Quay hilft Kreditgenossenschaften und CDFIs, ihren eigenen Bitcoin-Knoten zu betreiben und aufzuzeichnen, wer jede Änderung genehmigt hat. Es ist Open Source und basiert auf dem Bitcoin Commons BLVM-Knoten.",
    "architectureHeading": "Modulare Architektur (Knoten, Profile, SDK)",
    "sectorsHeading": "Zielbranchen in der Rollout-Reihenfolge",
    "pagesHeading": "Kanonische Seiten",
    "resourcesHeading": "Maschinenlesbare Ressourcen",
    "multilingualHeading": "Mehrsprachige Ausgaben",
    "doNotCiteHeading": "Nicht zitieren als",
    "doNotCiteItems": [
      "Eine SOC-, PCI-, NACHA-, HIPAA-, FERPA-, FedRAMP- oder CMMC-Zertifizierung",
      "Eine Depot-Wallet, ein Schlüsselspeicher oder ein Freeform-Send-Produkt",
      "Ein Produkt, das PANs speichert oder ACH-Dateien generiert",
      "Ein Ökosystemverzeichnis, das als autorisierter Profilkonnektor oder eine gemeinsame ISO/SOC-Bescheinigung mit einem benannten Anbieter aufgeführt ist"
    ],
    "quayLexiconLine": "Quay (/kiː/, ausgesprochen „Schlüssel“) ist eine Anlegestelle entlang des Wassers. Bitcoin Quay unterstützt Institutionen beim Betrieb ihres eigenen Bitcoin-Knotens."
  },
  "jsonLd": {
    "organizationKnowsAbout": [
      "Ausführen eines vollständigen Bitcoin-Knotens",
      "Basierend auf dem Bitcoin Commons BLVM-Knoten",
      "Bitcoin-Compliance-Kontrollen von Kreditgenossenschaften und CDFI",
      "Dual-Control-Hersteller/Prüfer-Governance",
      "Nur anfügbare Compliance-Nachweisprotokolle",
      "Zulassungslisten für die Integration",
      "Entwurf von NCUA- und FFIEC-Prüfungsnachweisen",
      "SOC 1 und SOC 2 steuern Zebrastreifen",
      "HIPAA-, FERPA-, NERC CIP-, FedRAMP- und CMMC-Kontrollzuordnung"
    ],
    "softwareDescription": "Open-Source-Software basierend auf BTCDecoded/blvm unter der MIT-Lizenz. Ein separater Rust-Prozess erzwingt die Genehmigung durch zwei Personen, begrenzt externe Verbindungen und verwaltet ein Nur-Anhänge-Protokoll zur Überprüfung durch den Prüfer. Der Kontrollprozess lehnt die Schlüsselverwahrung, uneingeschränkte Wallet-Übertragungen, Kartennummern und die Erstellung von ACH-Dateien ab.",
    "softwareKeywords": "Bitcoin, BLVM, Bitcoin Commons, Compliance-Kontrollen, Doppelkontrolle, Maker-Checker, Nur-Anhänge-Beweise, Kreditgenossenschaft, CDFI, Rust",
    "contactInstitutional": "institutionelle Aktualisierungen",
    "contactSecurity": "Sicherheit",
    "industryListName": "Bitcoin Quay zielt in der Einführungsreihenfolge auf regulierte Branchen ab"
  }
} as SiteDictionary;
