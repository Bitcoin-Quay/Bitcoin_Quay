import type { SiteDictionary } from "@/lib/i18n/types";

export const itDictionary: SiteDictionary = {
  "locale": "it",
  "siteTagline": "Strumenti open source che consentono alle istituzioni di gestire il proprio nodo Bitcoin e mostrare come viene eseguito.",
  "description": "Bitcoin Quay aiuta le cooperative di credito e i CDFI a gestire il proprio nodo Bitcoin e a registrare chi ha approvato ogni modifica. È open source e basato sul nodo BLVM di Bitcoin Commons.",
  "nonCertificationNotice": "Bitcoin Quay è in fase di sviluppo attivo. Non utilizzare i dati dei membri o dei clienti della produzione. Quay fornisce progetti di controllo e non conferisce approvazione o certificazione normativa.",
  "difficultyLabels": {
    "First": "Primo",
    "Moderate": "Moderato",
    "High": "Alto",
    "Very High": "Molto alto"
  },
  "shell": {
    "skipLink": "Passa al contenuto principale",
    "wordmarkBitcoin": "BITCOIN",
    "wordmarkQuay": "QUAY",
    "nav": {
      "home": "Casa",
      "industries": "Industrie",
      "project": "Project",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Guasto",
      "contact": "Contatto"
    },
    "footBrand": "Costruito su BTCDecoded/blvm con codice di consenso invariato. Concesso in licenza dal MIT. Fonte disponibile su GitHub.",
    "footNotice": "Bitcoin Quay è in fase di sviluppo attivo. Non utilizzare i dati dei membri o dei clienti della produzione. Quay fornisce progetti di controllo e non conferisce approvazione o certificazione normativa.",
    "footLinks": {
      "industries": "Industrie",
      "project": "Project",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Guasto",
      "contact": "Contatto",
      "commons": "I beni comuni di Bitcoin",
      "sitemap": "Mappa del sito",
      "llms": "Riepilogo LLM"
    }
  },
  "switcher": {
    "heroAriaLabel": "Edizioni nella lingua del sito",
    "heroLabel": "13 lingue",
    "headerAriaLabel": "Scegli la lingua",
    "headerMenuId": "menu-lang-intestazione",
    "footerAriaLabel": "Directory delle lingue"
  },
  "breadcrumbs": {
    "ariaLabel": "Pangrattato",
    "home": "Casa"
  },
  "faqSection": {
    "kicker": "Domande e risposte",
    "defaultHeading": "Domande comuni",
    "defaultIntro": "Domande su come funzionano i controlli di Quay."
  },
  "routes": {
    "home": {
      "key": "home",
      "path": "/",
      "navLabel": "Casa",
      "title": "Bitcoin Quay | Esegui il tuo nodo Bitcoin",
      "ogTitle": "Esegui il tuo nodo Bitcoin. Mostra come funziona.",
      "description": "Bitcoin Quay aiuta le cooperative di credito e i CDFI a gestire il proprio nodo Bitcoin e a registrare chi ha approvato ogni modifica. È open source e basato sul nodo BLVM di Bitcoin Commons.",
      "keywords": [
        "Bitcoin Quay",
        "Conformità sovrana al Bitcoin",
        "governance Bitcoin open source",
        "Bitcoin dietro i muri istituzionali",
        "Forcella di conformità BLVM",
        "Forcella Bitcoin Commons",
        "Nodo Bitcoin della cooperativa di credito",
        "Infrastruttura CDFI Bitcoin",
        "approvazioni Bitcoin a doppio controllo"
      ],
      "sitemapPriority": 1,
      "changeFrequency": "weekly"
    },
    "industries": {
      "key": "industries",
      "path": "/industries",
      "navLabel": "Industrie",
      "title": "Industrie e strutture",
      "ogTitle": "Come i controlli di Bitcoin Quay si applicano a nove settori",
      "description": "Scopri come Bitcoin Quay mappa i controlli proposti nei quadri di settore, a partire dalle cooperative di credito e dai CDFI.",
      "keywords": [
        "cooperative di credito",
        "CDFI",
        "Controlli dei nodi Bitcoin",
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
      "title": "Il progetto",
      "ogTitle": "Perché Bitcoin Quay pubblica il suo codice e i suoi test",
      "description": "Perché i controlli Bitcoin regolamentati dovrebbero essere open source, in che modo il repository Bitcoin Quay tiene traccia di BTCDecoded/blvm sotto la licenza MIT e come contribuire su GitHub.",
      "keywords": [
        "Bitcoin Quay",
        "BLVM",
        "Ruggine",
        "Beni comuni di Bitcoin",
        "strumenti di conformità open source"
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
      "ogTitle": "Portafogli Bitcoin, strumenti Node e altri progetti insieme a Quay",
      "description": "Esplora portafogli Bitcoin, strumenti Lightning e casseforti presi in considerazione da Quay. Un elenco non costituisce né un'approvazione né una connessione attiva.",
      "keywords": [
        "Bitcoin Quay",
        "Portafogli fulminei",
        "Casseforti di Bitcoin",
        "BLVM",
        "Galoy"
      ],
      "sitemapPriority": 0.75,
      "changeFrequency": "monthly"
    },
    "breakdown": {
      "key": "breakdown",
      "path": "/breakdown",
      "navLabel": "Guasto",
      "title": "Rottura completa",
      "ogTitle": "Come il nodo, i profili e le app di Bitcoin Quay funzionano insieme",
      "description": "Esplora l'architettura di Quay, confronta i controlli di settore proposti con i quadri di audit e scopri cosa possono esaminare gli esaminatori.",
      "keywords": [
        "Bitcoin Quay",
        "BLVM",
        "approvazione di due persone",
        "registri di controllo",
        "profili di settore"
      ],
      "sitemapPriority": 0.9,
      "changeFrequency": "monthly"
    },
    "contact": {
      "key": "contact",
      "path": "/contact",
      "navLabel": "Contatto",
      "title": "Contatto",
      "ogTitle": "Contatta Bitcoin Quay per aggiornamenti o contributi",
      "description": "Invia un'e-mail a Bitcoin Quay per aggiornamenti sulle versioni di cooperative di credito e CDFI o briefing istituzionali. I contributori possono trovare il progetto su GitHub.",
      "keywords": [
        "Contatto Bitcoin Quay",
        "Aggiornamenti sul rilascio delle cooperative di credito",
        "Aggiornamenti della versione CDFI",
        "Bitcoin Quay GitHub",
        "briefing istituzionale"
      ],
      "sitemapPriority": 0.6,
      "changeFrequency": "monthly"
    }
  },
  "constellation": {
    "ariaLabel": "Implementazione prevista per settore, a partire dalle cooperative di credito e dai CDFI",
    "tag": "Ordine di lancio",
    "meta": "Prima le cooperative di credito, poi otto settori",
    "core": "BLVM + BANCHINA",
    "firstTierLabel": "Primo profilo"
  },
  "lexicon": {
    "sectionAriaLabel": "Voce del dizionario per quay",
    "kicker": "Etimologia e significato",
    "headword": "quay",
    "pronunciationCue": "pronunciato \"kee\" (fa rima con chiave)",
    "partOfSpeech": "sostantivo · marittimo",
    "originNote": "Antico francese kai · Celtico cai",
    "senseMaritimeTag": "marittimo",
    "senseMaritime": "Un approdo lungo l'acqua dove le barche si attraccano per caricare e scaricare.",
    "senseInstitutionalTag": "Bitcoin Quay",
    "senseInstitutional": "Dove un'istituzione si connette a Bitcoin sul proprio hardware.",
    "caption": "Il mare aperto è Bitcoin. La banchina è la parte che la commissione e gli esaminatori possono ispezionare.",
    "institutionalDescription": "Dove un'istituzione si connette a Bitcoin sul proprio hardware."
  },
  "home": {
    "hero": {
      "kicker": "Software open source",
      "title": "Perché abbiamo costruito Quay",
      "subtitle": "Il tuo istituto gestisce il nodo e conserva il record.",
      "catchphrase": "Abbiamo costruito Quay in modo che le istituzioni possano verificare da sole le transazioni Bitcoin. I suoi controlli coprono le decisioni del personale riguardo al nodo. I membri che utilizzano portafogli autocustodiali mantengono le proprie chiavi. La cooperativa di credito gestisce i saldi sul suo libro mastro interno. Il livello di controllo di Quay non detiene mai chiavi private.",
      "ctaUsersLabel": "Vedi settori e quadri",
      "ctaContributorsLabel": "Esplora il progetto"
    },
    "helloWorld": {
      "kicker": "Perché open source",
      "heading": "Chi controlla le regole di approvazione?",
      "paragraphs": [
        "Supponiamo che un membro dello staff proponga una nuova connessione per il nodo. Cosa impedisce a quella persona di approvare la propria richiesta?",
        "La politica scritta dice all'esaminatore cosa dovrebbe accadere. Con l'accesso al codice, un revisore può verificare cosa accade effettivamente quando la stessa persona tenta di approvare.",
        "Quay pubblica la regola e i suoi test. Il tuo team può verificare come Quay identifica il revisore e come registra la decisione in un registro che accetta solo nuove voci."
      ]
    },
    "sneakPeek": {
      "kicker": "Da dove iniziamo",
      "heading": "Perché cooperative di credito e CDFI",
      "body": "Le cooperative di credito e le istituzioni finanziarie per lo sviluppo comunitario (CDFI) servono le comunità locali e sono sottoposte a revisioni periodiche. Le cooperative di credito hanno espresso interesse a testare i controlli di Quay. Stiamo preparando il primo profilo di settore tenendo presente le loro esigenze operative.",
      "ctaLabel": "Ricevi aggiornamenti sulla versione per le cooperative di credito"
    },
    "deeperDive": {
      "kicker": "Come funziona Quay",
      "heading": "Controlli condivisi, regole diverse per settore",
      "intro": "Una cooperativa di credito e un ospedale possono entrambi richiedere a due persone di approvare una modifica. Lavorano con record diversi, quindi hanno bisogno di regole diverse per ciò che rimane privato e quali sistemi possono connettersi.",
      "orderNote": "Per le cooperative di credito, stiamo iniziando con la guida agli esami NCUA, il manuale IT FFIEC e i report SOC 1 e SOC 2. Altri settori devono affrontare requisiti diversi, da HIPAA e FERPA per la privacy a FedRAMP e CMMC per la sicurezza. Per i pagamenti, PCI DSS copre i dati delle carte e le norme operative NACHA regolano i trasferimenti ACH.",
      "layers": [
        {
          "name": "1. Nodo e controlli",
          "gloss": "BLVM controlla le transazioni Bitcoin. Quay viene eseguito separatamente per gestire le approvazioni e registrare le decisioni. Gli strumenti di monitoraggio pianificati verrebbero eseguiti privatamente presso l’istituzione."
        },
        {
          "name": "2. Profili settoriali",
          "gloss": "Ogni profilo è un file di testo che elenca le connessioni approvate, i dati da mascherare e i criteri di controllo per quel settore."
        },
        {
          "name": "3. App e strumenti",
          "gloss": "Gli sviluppatori possono utilizzare il kit di sviluppo software (SDK) per creare strumenti come una console operatore o un'esportazione per gli esaminatori. Si applicano le stesse regole di connessione."
        }
      ],
      "ctaLabel": "Vedi il dettaglio completo"
    },
    "commonsStrip": {
      "kicker": "I beni comuni di Bitcoin",
      "heading": "Costruito sul nodo completo BLVM",
      "paragraph": "Bitcoin Commons mantiene BLVM. Quay segue i relativi rilasci e viene eseguito come processo separato. Ciò consente a un’istituzione di stabilire regole per il proprio personale senza modificare il modo in cui il nodo controlla le transazioni Bitcoin.",
      "ctaLabel": "Visita TheBitcoinCommons.org"
    },
    "contribute": {
      "kicker": "Contribuisci",
      "heading": "Aiuta a costruire Bitcoin Quay",
      "body": "Il codice e i test sono su GitHub sotto la licenza MIT. Stiamo sviluppando il primo profilo per cooperative di credito e CDFI. Leggi CONTRIBUTING.md prima di aprire una richiesta pull.",
      "ctaInviteLabel": "View on GitHub",
      "ctaProjectLabel": "Guarda come è organizzato il progetto"
    }
  },
  "industriesPage": {
    "kicker": "Per istituzioni e team di rischio",
    "title": "Come i controlli differiscono nei nove settori",
    "lede": "Ciascun profilo di settore descrive quali sistemi possono connettersi a Quay e quali revisori delle prove possono ispezionare. Sviluppiamo i profili in un repository pubblico.",
    "sectorsHeading": "Lancio previsto per settore",
    "sectorsIntro": "Stiamo iniziando con le cooperative di credito e i CDFI. Seguono i restanti otto settori in ordine di difficoltà normativa e operativa stimata.",
    "sampleControlsHeading": "Controlli di esempio",
    "crosswalkHeading": "Quadri e linee guida pertinenti",
    "difficultySuffix": "difficoltà",
    "faqHeading": "Domande sui profili di settore",
    "faqIntro": "Come scegliamo i settori e cosa può imparare un revisore da un profilo.",
    "calloutTitle": "Segui il lancio della cooperativa di credito",
    "calloutBody": "Ricevi aggiornamenti sul primo profilo o scopri come i controlli proposti si associano ai quadri di supervisione finanziaria.",
    "calloutCuCta": "Ricevi aggiornamenti sulla versione",
    "calloutBreakdownCta": "Leggi l'analisi completa",
    "breadcrumbCurrent": "Industrie e strutture"
  },
  "projectPage": {
    "kicker": "Per i contributori",
    "title": "Perché il software di conformità deve essere reso pubblico.",
    "lede": "Bitcoin funziona perché chiunque può verificare le regole. I controlli di conformità su Bitcoin dovrebbero funzionare allo stesso modo: codice semplice che ingegneri, commissioni ed esaminatori possano effettivamente leggere e testare.",
    "reasonsHeading": "Perché pubblichiamo il codice",
    "reasons": [
      {
        "title": "Nessun binario fidato",
        "body": "Se una regola di conformità dice che un produttore non può approvare la propria modifica, chiunque dovrebbe essere in grado di leggere la riga esatta di Rust ed eseguire il test che lo dimostra."
      },
      {
        "title": "Esaminare una modifica",
        "body": "Un revisore può utilizzare il formato del registro pubblico per ricostruire una modifica dalla prima richiesta alla decisione finale."
      },
      {
        "title": "Controlli che altre istituzioni possono riutilizzare",
        "body": "Una cooperativa di credito e un ospedale possono entrambi richiedere a una seconda persona di approvare una modifica. Possono testare lo stesso codice di approvazione e impostare regole diverse per la gestione dei dati sensibili."
      }
    ],
    "layoutHeading": "Come è strutturato il repository",
    "layoutIntroBeforeLink": "Quay segue i rilasci di",
    "layoutIntroAfterLink": "e mantiene i suoi controlli in directory separate per semplificare gli aggiornamenti dei nodi.",
    "tablePath": "Path",
    "tableRole": "Ruolo",
    "tableDetails": "Ciò che vive lì",
    "upstreamNote": "Quay segue i rilasci BLVM upstream e lascia invariato il codice di consenso.",
    "contributeKicker": "Contribuisci",
    "contributeTitle": "Aiuta a sviluppare il primo profilo",
    "contributeBody": "Bitcoin Quay è su GitHub sotto la licenza MIT. Leggi CONTRIBUTING.md ed esegui i test in quay/ prima di aprire una richiesta pull.",
    "contributeAreasHeading": "Da dove cominciare",
    "contributeAreas": [
      "Testare se il codice Rust in banchina/ rifiuta l'autoapprovazione e registra correttamente ogni decisione.",
      "Mappare un requisito quadro a un controllo verificabile in quay/profiles/.",
      "Crea un'esportazione di sola lettura per gli esaminatori o un adattatore per una connessione approvata.",
      "Documentare come testare un controllo rispetto a un requisito normativo."
    ],
    "contributeInviteCta": "View on GitHub",
    "contributeBreakdownCta": "Leggi l'analisi tecnica completa",
    "contributeEcosystemCta": "Browse ecosystem listings",
    "securityHeading": "Segnalazione di sicurezza",
    "securityBodyBeforeContact": "Segnala le vulnerabilità nel codice creato da Quay (quay/, mint/ o website/) in privato tramite la segnalazione di vulnerabilità privata di GitHub o il nostro",
    "securityBodyAfterContact": "I bug di consenso, P2P o dei nodi nel BLVM upstream appartengono direttamente a",
    "securityCommonsLink": "Sicurezza dei beni comuni di Bitcoin",
    "faqHeading": "Domande sul progetto open source",
    "faqIntro": "Come Bitcoin Quay rimane allineato con Bitcoin Commons upstream e come contribuire su GitHub.",
    "breadcrumbCurrent": "Il progetto"
  },
  "breakdownPage": {
    "kicker": "Panoramica tecnica",
    "title": "Come funzionano insieme il nodo, le regole e le app",
    "lede": "Scopri quali controlli condividono le istituzioni, cosa cambia per settore e su quali quadri li stiamo mappando.",
    "archHeading": "1. Il nodo, i profili e l'SDK",
    "archIntro": "Le istituzioni utilizzano lo stesso processo di approvazione. Possono modificare le connessioni consentite scegliendo un profilo diverso.",
    "archFigureAria": "Tre livelli di Bitcoin Quay, dal nodo BLVM e i controlli Quay ai profili e alle applicazioni di settore",
    "archSdkBadge": "Livello 3 · App",
    "archSdkTitle": "Strumenti creati con l'SDK",
    "archSdkChips": [
      "Consolle operatore",
      "Selezione del fornitore di servizi di pagamento",
      "Esportazione del record dell'esame",
      "Collegamenti approvati"
    ],
    "archSdkNote": "Le app utilizzano connessioni approvate e lasciano le chiavi private nel sistema di custodia.",
    "archConnectorProfiles": "↑ legge il regolamento e sottopone le richieste ↓",
    "archProfilesBadge": "Livello 2 · Profili di settore",
    "archProfilesTitle": "Impostazioni del profilo (TOML)",
    "archProfilesNote": "Imposta le connessioni consentite, le regole di mascheramento e i criteri di controllo. Quay rifiuta i profili che rivendicano la certificazione.",
    "archConnectorNode": "↑ stabilisce le regole per Quay ↓",
    "archNodeBadge": "Livello 1 · Controlli condivisi",
    "archNodeTitle": "Nodo BLVM e processo Quay",
    "archNodeChips": [
      "Regole di consenso BLVM",
      "Approvazione di due persone",
      "Log di sola aggiunta",
      "Verifiche di connessione",
      "Esportazione dell'esaminatore",
      "Azioni bloccate"
    ],
    "archNodeNoteBefore": "Il codice di consenso di BLVM proviene da",
    "archNodeNoteAfter": ". Quay funziona separatamente e lascia il codice invariato.",
    "archNodeCommonsLink": "I beni comuni di Bitcoin",
    "industriesHeading": "2. Industrie per difficoltà stimata",
    "industriesIntro": "Le cooperative di credito e i CDFI vengono prima di tutto. Le nostre stime per i settori successivi riflettono la sensibilità dei dati, la supervisione normativa e i requisiti delle infrastrutture critiche.",
    "tableOrder": "Order",
    "tableSector": "Settore",
    "tableMeter": "Misuratore di difficoltà",
    "tableStatus": "Stato",
    "tableWhy": "Perché eseguire un node",
    "industriesTableCaption": "Nove settori regolamentati presi di mira da Bitcoin Quay classificati per ordine di implementazione e difficoltà",
    "meterAriaTemplate": "Difficoltà {punteggio} su 9",
    "matrixHeading": "3. Strutture e controlli",
    "matrixIntro": "Un attraversamento pedonale collega i controlli di Quay ai criteri che un revisore può verificare. La tabella mostra quali mappature sono in corso e quali sono previste. Un revisore indipendente deve ancora valutare come opera l’istituzione.",
    "matrixTableCaption": "Obiettivi incrociati nella progettazione del controllo in ambito finanziario, della privacy, del settore pubblico e delle infrastrutture critiche",
    "matrixColSector": "Settore",
    "matrixColFinancial": "Finanziario/Audit",
    "matrixColPrivacy": "Privacy / Data Boundary",
    "matrixColPublic": "Settore pubblico/difesa",
    "matrixColCritical": "Infrastrutture critiche",
    "controlsHeading": "4. Controlli condivisi",
    "controlsIntro": "Questi cinque controlli si applicano a tutti i profili di settore.",
    "controlsTableCaption": "Cinque controlli di governance a livello di nodo condivisi da ogni profilo di settore",
    "controlsColName": "Controllo",
    "controlsColDoes": "Cosa impone il codice",
    "controlsColMatters": "Cosa possono verificare gli esaminatori",
    "outOfScopeHeading": "5. Cosa blocca Quay",
    "outOfScopeIntro": "Gli istituti utilizzano sistemi separati per la custodia e l'elaborazione dei pagamenti. Quay registra le decisioni che governano tali sistemi.",
    "glossaryKicker": "Termini chiave",
    "glossaryHeading": "6. Glossario",
    "glossaryIntro": "Definizioni dei termini utilizzati nel codice e nelle impostazioni di Quay.",
    "faqHeading": "Domande tecniche",
    "faqIntro": "Come funzionano nella pratica il nodo, i profili e l'SDK.",
    "calloutTitle": "Aiutaci a costruire o testare Quay",
    "calloutBody": "Contribuisci su GitHub o segui la prima versione per cooperative di credito e CDFI.",
    "calloutInviteCta": "View on GitHub",
    "calloutCuCta": "Ricevi aggiornamenti sulla versione delle cooperative di credito",
    "calloutProjectCta": "Esplora il progetto",
    "capabilitiesIndexCta": "Browse the platform capability index",
    "breadcrumbCurrent": "Rottura completa",
    "techArticleHeadline": "Come funzionano insieme il nodo, le regole e le app",
    "techArticleProficiency": "Principiante",
    "glossarySetName": "Glossario di Bitcoin Quay"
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
    "linkContact": "Contatto",
    "faqHeading": "Questions about capabilities",
    "faqIntro": "How this index relates to ecosystem listings, lab profiles, and certification claims.",
    "breadcrumbCurrent": "Capabilities"
  },
  "ecosystemPage": {
    "kicker": "Ecosystem",
    "title": "Strumenti e progetti Bitcoin",
    "lede": "Sfoglia i progetti in base a ciò che fanno. La maggior parte dei collegamenti Quay sono ancora pianificati. Lo stato di ogni scheda mostra dove si trova la sua connessione Quay, non il progetto stesso.",
    "catalogHeading": "Directory",
    "catalogIntro": "Per suggerire un progetto, apri una richiesta pull con il collegamento GitHub, la licenza, lo stato e una frase su come funzionerebbe con Quay.",
    "allowlistNote": "Un elenco non sostiene un progetto né consente una connessione. Il profilo del tuo istituto determina quali connessioni può approvare.",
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
    "faqHeading": "Domande sulle connessioni",
    "faqIntro": "Come le istituzioni approvano i collegamenti e confrontano i loro registri con i libri contabili della zecca.",
    "listingsEnglishOnly": "Gli elenchi dei progetti vengono visualizzati in inglese in tutte le edizioni linguistiche."
  },
  "contactPage": {
    "kicker": "Contatto",
    "title": "Mettiti in contatto con Bitcoin Quay.",
    "lede": "Questo sito non raccoglie moduli né memorizza i dati dei membri. Scegli l'opzione e-mail più adatta alle tue esigenze. La tua app di posta si aprirà con una riga dell'oggetto pronta.",
    "cuCardTitle": "Cooperative di credito e CDFI",
    "cuCardBody": "Ricevi aggiornamenti sulla versione mentre prepariamo il primo profilo per i test delle cooperative di credito.",
    "cuCardCta": "Richiedi aggiornamenti sulla versione",
    "contributorCardTitle": "Contributors",
    "contributorCardBody": "Apri le richieste pull nel repository pubblico del MIT o invia un'e-mail se desideri discutere una modifica alla progettazione del controllo prima di iniziare.",
    "contributorCardCta": "View repository on GitHub",
    "generalCardTitle": "Briefing e domande generali",
    "generalCardBody": "Domande sulla nostra roadmap open source, sui passaggi incrociati del settore o sulla politica della fork.",
    "generalCardCta": "Invia un'e-mail alla squadra",
    "breadcrumbCurrent": "Contatto"
  },
  "notFound": {
    "title": "Porto non trovato",
    "body": "Quella pagina non è su questo grafico. Ritorna alla banchina principale o scegli un'edizione in un'altra lingua.",
    "homeCta": "Ritorno a casa"
  },
  "industries": [
    {
      "rank": 1,
      "slug": "credit-unions-cdfis",
      "name": "Cooperative di credito e CDFI",
      "shortName": "Cooperative di credito e CDFI",
      "difficulty": "First",
      "difficultyScore": 2,
      "readiness": "Preparazione per i test sulle cooperative di credito",
      "whyBehindTheWall": "Le cooperative di credito possono verificare da sole le transazioni Bitcoin e mantenere la cronologia delle approvazioni sotto il proprio controllo.",
      "controlThemes": [
        "Una seconda persona esamina i cambiamenti sensibili",
        "Dettagli dei membri mascherati e record non elaborati tenuti fuori dal registro",
        "Ogni sanzione o controllo del responsabile è collegata al registro delle decisioni del fornitore"
      ],
      "targetFrameworks": [
        "Prova dell'esame NCUA",
        "Allineamento del manuale IT della FFIEC",
        "SOC 1 / SOC 2 controllano gli attraversamenti pedonali"
      ],
      "matrix": {
        "financial": "Mappatura dei controlli in corso (NCUA/FFIEC/SOC)",
        "privacy": "Progettazione dei dati dei membri mascherati",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 2,
      "slug": "nonprofits-ngos",
      "name": "Non-profit, fondazioni e ONG",
      "shortName": "Organizzazioni no profit e ONG",
      "difficulty": "Moderate",
      "difficultyScore": 3,
      "readiness": "Pianificato dopo",
      "whyBehindTheWall": "Un ente di beneficenza potrebbe documentare come il suo consiglio di amministrazione ha approvato una modifica del pagamento e tenere un registro dello screening dei donatori.",
      "controlThemes": [
        "Due approvazioni da parte del consiglio o del comitato finanziario per le modifiche ai pagamenti",
        "Collegamenti approvati per OFAC e altri controlli sanzionatori",
        "Esportazione di revisori di sola lettura per revisioni di sovvenzioni e tasse"
      ],
      "targetFrameworks": [
        "Traccia di controllo della concessione dell'OMB",
        "Registri di screening dell'OFAC",
        "Attraversamento pedonale di controllo SOC 2"
      ],
      "matrix": {
        "financial": "Attraversamento pedonale pianificato (sovvenzione/SOC)",
        "privacy": "Le PII del donatore rimangono esterne al registro",
        "publicSector": "Attraversamento pedonale pianificato (OMB)",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 3,
      "slug": "education",
      "name": "Istruzione (istruzione primaria e secondaria e superiore)",
      "shortName": "Istruzione",
      "difficulty": "Moderate",
      "difficultyScore": 4,
      "readiness": "Pianificato",
      "whyBehindTheWall": "Le scuole potrebbero testare i pagamenti in Bitcoin mantenendo separati i registri degli studenti e offrendo agli amministratori fiduciari un modo per rivedere le modifiche.",
      "controlThemes": [
        "I registri degli studenti sono tenuti separati dai sistemi Bitcoin",
        "Accesso in sola lettura ai sistemi finanziari del campus o ai sistemi informativi degli studenti",
        "Cronologia delle modifiche di sola aggiunta per controlli statali e fiduciari"
      ],
      "targetFrameworks": [
        "Allineamento dei confini dei dati FERPA",
        "Evidenze di audit pubblico statale",
        "Attraversamento pedonale di controllo SOC 2"
      ],
      "matrix": {
        "financial": "Attraversamento pedonale pianificato (tesoreria/SOC)",
        "privacy": "Attraversamento pedonale previsto (confine FERPA)",
        "publicSector": "Audit dell'università statale/distrettuale",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 4,
      "slug": "payments-msb",
      "name": "Pagamenti e servizi monetari (MSB)",
      "shortName": "Payments & MSB",
      "difficulty": "Moderate",
      "difficultyScore": 5,
      "readiness": "Pianificato",
      "whyBehindTheWall": "Gli elaboratori di pagamento necessitano di registrazioni di controlli antiriciclaggio. Possono mantenere tali record separati dai sistemi che detengono le chiavi private.",
      "controlThemes": [
        "ID decisione fornitore richiesti per sanzioni e monitoraggio delle transazioni",
        "Blocca la memorizzazione del numero della carta e la generazione di file ACH",
        "Cronologia delle decisioni che gli esaminatori possono esportare e rivedere"
      ],
      "targetFrameworks": [
        "Prova dell'esame FinCEN MSB",
        "Mappatura dei controlli BSA/AML",
        "SOC 1 / SOC 2 controllano gli attraversamenti pedonali"
      ],
      "matrix": {
        "financial": "Attraversamento pedonale previsto (FinCEN/BSA)",
        "privacy": "Numeri di carta esclusi, ID soggetto mascherati",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 5,
      "slug": "banking-insurance",
      "name": "Banche e assicurazioni",
      "shortName": "Banche e assicurazioni",
      "difficulty": "High",
      "difficultyScore": 6,
      "readiness": "Pianificato",
      "whyBehindTheWall": "Le banche e gli assicuratori potrebbero dover mostrare diversi regolatori che hanno approvato una modifica infrastrutturale e quali fornitori hanno avuto accesso.",
      "controlThemes": [
        "Separazione dei compiti tra operazioni, conformità ed esaminatori",
        "Elenchi separati di connessioni approvate per test e produzione",
        "Registri delle modifiche a prova di manomissione legati a ticket di rischio esterni"
      ],
      "targetFrameworks": [
        "Prova dell'esame OCC/FDIC/Fed",
        "Allineamento delle leggi del modello NAIC",
        "SOC 1 / SOC 2 controllano gli attraversamenti pedonali"
      ],
      "matrix": {
        "financial": "Attraversamento pedonale pianificato (FFIEC / NAIC)",
        "privacy": "Minimizzazione dei dati allineata al GLBA",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 6,
      "slug": "healthcare",
      "name": "Sanità (assistenza primaria e ospedali)",
      "shortName": "Sanità",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Pianificato",
      "whyBehindTheWall": "Gli ospedali necessitano di un modo per rivedere le connessioni di fatturazione senza inserire i dettagli del paziente nel registro delle modifiche.",
      "controlThemes": [
        "Informazioni sanitarie protette escluse dai registri e dai registri di Quay",
        "Solo connettori di fatturazione e di compensazione consentiti",
        "Esportazione della conformità in sola lettura per revisori interni ed esterni"
      ],
      "targetFrameworks": [
        "Mappatura dei controlli di sicurezza HIPAA",
        "Attraversamento pedonale di controllo HITRUST",
        "Attraversamento pedonale di controllo SOC 2"
      ],
      "matrix": {
        "financial": "Attraversamento pedonale pianificato (controlli di fatturazione)",
        "privacy": "Attraversamento pedonale pianificato (HIPAA / HITRUST)",
        "publicSector": "—",
        "criticalInfra": "Continuità del servizio ospedaliero"
      }
    },
    {
      "rank": 7,
      "slug": "energy-utilities",
      "name": "Energia e servizi pubblici",
      "shortName": "Energia e servizi pubblici",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Pianificato",
      "whyBehindTheWall": "Le utility che esplorano il regolamento Bitcoin devono mantenere i sistemi di pagamento separati dalle apparecchiature che gestiscono la rete.",
      "controlThemes": [
        "Connessioni limitate per isolare i sistemi di controllo industriale",
        "Approvazione di due persone per modifiche all'infrastruttura",
        "Storia verificabile per le revisioni delle commissioni di pubblica utilità"
      ],
      "targetFrameworks": [
        "Mappatura del controllo NERC CIP",
        "Prove di audit del PUC statale",
        "Attraversamento pedonale di controllo SOC 2"
      ],
      "matrix": {
        "financial": "Registrazione degli insediamenti all'ingrosso",
        "privacy": "Esposizione del cliente minima",
        "publicSector": "Progettazione del reporting PUC statale",
        "criticalInfra": "Attraversamento pedonale previsto (NERC CIP)"
      }
    },
    {
      "rank": 8,
      "slug": "government-civil",
      "name": "Governo civile (locale, statale, federale e internazionale)",
      "shortName": "Governo civile",
      "difficulty": "Very High",
      "difficultyScore": 8,
      "readiness": "Più tardi",
      "whyBehindTheWall": "Le agenzie pubbliche hanno bisogno di documenti da poter condividere con gli organismi di controllo quando viene loro chiesto chi ha autorizzato una modifica.",
      "controlThemes": [
        "Codice sorgente pubblico per le regole di approvazione",
        "Regole su misura per ciascuna giurisdizione",
        "Record esportabili adatti per l'ispettore generale e la revisione in stile FOIA"
      ],
      "targetFrameworks": [
        "Mappatura dei controlli NIST SP 800-53",
        "Allineamento StateRAMP/FedRAMP",
        "Attraversamento pedonale internazionale ISO 27001"
      ],
      "matrix": {
        "financial": "Registri delle modifiche del Tesoro pubblico",
        "privacy": "Le PII del cittadino sono state tenute fuori dal registro",
        "publicSector": "Attraversamento pedonale pianificato (NIST 800-53 / FedRAMP)",
        "criticalInfra": "Continuità e ambienti separati"
      }
    },
    {
      "rank": 9,
      "slug": "us-military",
      "name": "Militare statunitense",
      "shortName": "Militare statunitense",
      "difficulty": "Very High",
      "difficultyScore": 9,
      "readiness": "Più tardi",
      "whyBehindTheWall": "Le squadre di difesa devono verificare le build del software e limitare le connessioni esterne di ciascun sistema.",
      "controlThemes": [
        "Nodo open source riproducibile e binari di controllo",
        "Informazioni non classificate controllate (CUI) escluse dai registri Quay",
        "Regola di due persone applicata nel codice per ogni modifica del controllo"
      ],
      "targetFrameworks": [
        "Mappatura dei controlli NIST SP 800-171",
        "Attraversamento pedonale di controllo CMMC",
        "Progettazione del limite del livello di impatto del DoD"
      ],
      "matrix": {
        "financial": "Integrità del controllo da parte di due persone",
        "privacy": "CUI escluso dai record",
        "publicSector": "Attraversamento pedonale pianificato (CMMC/800-171)",
        "criticalInfra": "Attraversamento pedonale pianificato (rispettabile del traferro)"
      }
    }
  ],
  "sharedControls": [
    {
      "name": "Doppio controllo (Maker/Checker)",
      "whatItDoes": "Un Maker o un responsabile della conformità propone una modifica sensibile. Un Checker lo approva o lo rifiuta. Il codice impedisce a chiunque di approvare la propria richiesta.",
      "whyItMatters": "Dalla richiesta e dalla decisione risulta che hanno preso parte due persone diverse."
    },
    {
      "name": "Log delle prove di sola aggiunta",
      "whatItDoes": "Ogni richiesta e decisione aggiunge un record con la persona, l'azione, l'ora e qualsiasi ID decisione del fornitore.",
      "whyItMatters": "I revisori possono ricostruire una modifica nell'ordine in cui è avvenuta."
    },
    {
      "name": "Lista consentita per l'integrazione",
      "whatItDoes": "Le connessioni esterne devono corrispondere a un connettore indicato esplicitamente nel profilo di settore attivo. I connettori sconosciuti vengono rifiutati automaticamente.",
      "whyItMatters": "I revisori possono confrontare una connessione con un fornitore con l'elenco approvato dall'istituto."
    },
    {
      "name": "Accesso esaminatore di sola lettura",
      "whatItDoes": "Visualizzatori ed esaminatori possono ispezionare ed esportare record JSON. Solo gli operatori autorizzati possono presentare o decidere le richieste.",
      "whyItMatters": "I revisori possono rivedere i documenti senza ottenere il permesso di modificarli."
    },
    {
      "name": "Operazioni bloccate",
      "whatItDoes": "Il processo di controllo Quay rifiuta la custodia delle chiavi, i trasferimenti illimitati di portafogli, i numeri delle carte, la generazione di file ACH e le registrazioni grezze dei membri o dei pazienti.",
      "whyItMatters": "I revisori possono testare cosa succede quando un operatore tenta un'azione vietata."
    }
  ],
  "outOfScope": [
    {
      "item": "Custodia delle chiavi",
      "reason": "Il processo di controllo registra le approvazioni. I sistemi di custodia dedicati conservano le chiavi private."
    },
    {
      "item": "Trasferimenti a indirizzi arbitrari",
      "reason": "Gli operatori devono presentare una richiesta strutturata. Non possono inviare fondi digitando un indirizzo arbitrario."
    },
    {
      "item": "Memorizzazione PAN (numero carta di pagamento).",
      "reason": "Quay rifiuta i numeri delle carte di pagamento per tenerli fuori dal registro delle prove."
    },
    {
      "item": "Generazione di file ACH",
      "reason": "Il sistema bancario o il processore dell’istituto crea file ACH. Quay registra l'ID della decisione del fornitore."
    },
    {
      "item": "Richieste di certificazione",
      "reason": "Quay rifiuta di caricare un profilo che richieda la certificazione. Un revisore indipendente valuta i controlli dell’istituzione."
    }
  ],
  "repoMap": [
    {
      "path": "quay/",
      "role": "Cassa indipendente conforme a Rust",
      "details": "Gestisce i ruoli, l'approvazione di due persone e le esportazioni di prove. Controlla le connessioni rispetto all'elenco approvato e viene eseguito separatamente dal binario BLVM."
    },
    {
      "path": "quay/profiles/",
      "role": "Profili di settore (TOML)",
      "details": "Inizia con \"credit-union.toml\" e \"soc-crosswalk.toml\". Ciascun profilo definisce i connettori consentiti, le regole di mascheramento e i criteri del revisore."
    },
    {
      "path": "mint/",
      "role": "Lab mint (solo regtest e sigillo)",
      "details": "L'unica directory autorizzata a contenere chiavi e solo a testare le chiavi. Contiene la menta Cashu CDK, i controlli del caveau e gli scenari di laboratorio. La zecca rifiuta la mainnet."
    },
    {
      "path": "website/",
      "role": "Sito web pubblico (Next.js)",
      "details": "Il codice per bitcoinquay.com. Mantenere i dati e le credenziali dei membri fuori da questa directory."
    },
    {
      "path": "Root BLVM tree",
      "role": "Nodo Bitcoin Commons a monte",
      "details": "Tiene traccia dei tag di rilascio `BTCDecoded/blvm` e delle build da crates.io. Il consenso resta a monte."
    }
  ],
  "faqs": {
    "industries": [
      {
        "question": "Perché iniziare con le cooperative di credito e i CDFI?",
        "answer": "Il loro processo di revisione ci fornisce un test concreto: può un esaminatore far risalire un cambiamento sensibile a due persone diverse senza vedere i dati privati ​​di un membro?"
      },
      {
        "question": "Può un’istituzione gestire il proprio nodo e scegliere chi ne detiene le chiavi?",
        "answer": "Sì. L'istituto può eseguire Quay insieme a un nodo completo BLVM sul proprio hardware. L'istituzione sceglie un sistema separato per la custodia. Il processo di approvazione di Quay funziona senza le chiavi private dei membri."
      },
      {
        "question": "Un profilo di settore certifica la conformità?",
        "answer": "No. Un profilo associa i controlli ai criteri che un revisore o un regolatore indipendente può valutare. L'istituto continua a sottoporsi alla propria revisione, compresi eventuali controlli applicabili ai sensi del PCI DSS o delle norme operative NACHA."
      },
      {
        "question": "In che modo i profili proteggono i record sensibili?",
        "answer": "I profili specificano cosa mascherare e cosa escludere dal registro. Gli esempi includono dati grezzi dei membri, numeri di carte di pagamento, informazioni sanitarie protette e informazioni controllate non classificate."
      },
      {
        "question": "Come hai scelto l'ordine di lancio?",
        "answer": "Dopo il primo profilo, abbiamo classificato i settori in base alla sensibilità dei loro dati, al numero di agenzie coinvolte e alle norme per le infrastrutture critiche. Il governo civile e l’esercito americano sono piani a lungo termine."
      }
    ],
    "project": [
      {
        "question": "Perché pubblicare il codice dei controlli istituzionali?",
        "answer": "Un revisore può verificare il modo in cui Quay controlla una richiesta ed eseguire un test che tenta di aggirare la regola. Ad esempio, la persona che propone una modifica non dovrebbe essere in grado di approvarla."
      },
      {
        "question": "In che modo Bitcoin Quay si collega a Bitcoin Decoded e The Bitcoin Commons?",
        "answer": "Il repository Bitcoin Quay è un fork di BTCDecoded/blvm, gestito a monte da The Bitcoin Commons. Quay tiene traccia dei rilasci BLVM, mantiene intatto il codice di consenso e aggiunge un pacchetto di conformità separato sotto quay/."
      },
      {
        "question": "In che modo possono contribuire gli sviluppatori o i revisori della conformità in questo momento?",
        "answer": "Clona https://github.com/Bitcoin-Quay/Bitcoin_Quay e leggi CONTRIBUTING.md. Inizia con la documentazione o esegui `cargo test --manifest-path quay/Cargo.toml`. Richieste pull aperte contro main."
      },
      {
        "question": "Dove dovrebbero essere segnalate le vulnerabilità della sicurezza?",
        "answer": "Segnala le vulnerabilità in quay/, mint/ o sito web/ in privato tramite la funzione di segnalazione delle vulnerabilità di GitHub o tramite e-mail al team Quay. Invia problemi di nodo BLVM upstream, consenso o peer-to-peer direttamente a Bitcoin Commons Security."
      }
    ],
    "breakdown": [
      {
        "question": "Cosa fa ogni strato?",
        "answer": "BLVM controlla le transazioni. Quay corre accanto ad esso e applica le regole di approvazione. I profili stabiliscono requisiti specifici del settore. Gli sviluppatori utilizzano l'SDK per creare app che funzionano secondo tali regole."
      },
      {
        "question": "Come funziona il doppio controllo creatore/controllore in Bitcoin Quay?",
        "answer": "Un Maker o un responsabile della conformità invia una richiesta. Un controllore separato lo approva o lo rifiuta. Gli spettatori e gli esaminatori possono solo leggere i documenti."
      },
      {
        "question": "Cosa succede se un'app tenta di connettersi a un fornitore non approvato?",
        "answer": "Quay controlla il profilo attivo e blocca la connessione se il connettore del fornitore manca dall'elenco approvato."
      },
      {
        "question": "Perché mantenere la custodia e l'elaborazione dei pagamenti separate?",
        "answer": "Gli istituti utilizzano sistemi separati per la custodia e l'elaborazione dei pagamenti. Valutano l'elaborazione delle carte rispetto a PCI DSS e ACH rispetto alle norme operative NACHA, ove applicabile. Quay ha bisogno del record di approvazione e dell'ID della decisione del fornitore per documentare una modifica."
      },
      {
        "question": "In che modo gli esaminatori o i revisori esaminano le prove di Bitcoin Quay?",
        "answer": "Gli esaminatori possono esportare un registro JSON di sola lettura che mostra chi ha agito, cosa ha fatto, quando lo ha fatto e qualsiasi ID decisione del fornitore collegato. Le strisce pedonali mostrano quali criteri un revisore può verificare rispetto a tali registrazioni."
      }
    ],
    "ecosystem": [
      {
        "question": "Come approviamo una connessione?",
        "answer": "Il profilo attivo deve elencare la connessione. Una persona lo richiede e una seconda persona esamina la richiesta."
      },
      {
        "question": "Il repository Quay include il software bancario di Galoy?",
        "answer": "No. Il repository include il formato del report e i file di esempio. Galoy fornisce il proprio software bancario."
      },
      {
        "question": "Quali informazioni condivide Galoy?",
        "answer": "Il rapporto fornisce l'unità di conto e tre totali che coprono le passività dei membri, la liquidazione netta e gli importi chiusi. Esclude gli identificatori dei membri. Quay registra separatamente l'ID della decisione del fornitore quando il personale approva la connessione."
      },
      {
        "question": "Un altro sistema bancario può fornire lo stesso report?",
        "answer": "Sì. Qualsiasi sistema bancario principale può esportare gli stessi quattro campi. Il revisore della zecca confronta i totali di liquidazione e chiusura con i libri contabili della zecca."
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
      "definition": "Un atterraggio lungo acque navigabili. In Bitcoin Quay, è dove un'istituzione si connette a Bitcoin e gestisce il modo in cui gestisce il suo nodo."
    },
    {
      "slug": "dual-control",
      "term": "Doppio controllo (Maker/Checker)",
      "definition": "Una persona propone una modifica (Maker) e un'altra la approva o la rifiuta (Checker). Il software blocca l'autoapprovazione."
    },
    {
      "slug": "append-only-evidence-log",
      "term": "Log delle prove di sola aggiunta",
      "definition": "Una storia che cresce aggiungendo record. Una nuova decisione lascia intatta la richiesta originaria."
    },
    {
      "slug": "integration-allowlist",
      "term": "Lista consentita per l'integrazione",
      "definition": "L'elenco delle connessioni esterne consentite da un profilo. Quay blocca le connessioni mancanti nell'elenco."
    },
    {
      "slug": "industry-profile-pack",
      "term": "Profilo del settore",
      "definition": "Un file di testo in formato TOML che imposta le connessioni consentite, le regole di mascheramento e i criteri di controllo per un settore."
    },
    {
      "slug": "regulatory-control-crosswalk",
      "term": "Attraversamento del controllo normativo",
      "definition": "Una mappa che collega ciascun controllo a un requisito che un revisore può verificare. Ad esempio, un registro di approvazione può mostrare se due persone hanno rivisto una modifica."
    },
    {
      "slug": "hard-safety-refusal",
      "term": "Duro rifiuto di sicurezza",
      "definition": "Un'operazione bloccata dal software in base alla progettazione, come la memorizzazione del numero di una carta di pagamento."
    }
  ],
  "mailto": {
    "cuUpdates": {
      "subject": "Bitcoin Quay aggiornamenti sulle versioni per cooperative di credito e CDFI",
      "body": "Ciao squadra di Bitcoin Quay,\n\nLavoro in una cooperativa di credito o in una CDFI e vorrei ricevere aggiornamenti sulle versioni.\n\nOrganizzazione:\nRuolo:"
    },
    "general": {
      "subject": "Domanda o richiesta di briefing su Bitcoin Quay",
      "body": "Ciao squadra di Bitcoin Quay,"
    }
  },
  "ogCard": {
    "badge": "MIT · COSTRUITO SU BLVM",
    "headline": "Verifica tu stesso le transazioni Bitcoin.",
    "subheadline": "Strumenti open source per gestire un nodo Bitcoin e documentare le modifiche, a partire dalle cooperative di credito e dai CDFI.",
    "nonCertShort": "Solo progettazione del controllo (non una certificazione)",
    "footerLeft": "Bitcoin Quay · Solo progettazione del controllo (non una certificazione)",
    "domain": "bitcoinquay.com"
  },
  "llms": {
    "missionHeading": "A proposito di Bitcoin Quay",
    "missionBody": "Bitcoin Quay aiuta le cooperative di credito e i CDFI a gestire il proprio nodo Bitcoin e a registrare chi ha approvato ogni modifica. È open source e basato sul nodo BLVM di Bitcoin Commons.",
    "architectureHeading": "Architettura modulare (nodo, profili, SDK)",
    "sectorsHeading": "Puntare ai settori in ordine di lancio",
    "pagesHeading": "Pagine canoniche",
    "resourcesHeading": "Risorse leggibili dalla macchina",
    "multilingualHeading": "Edizioni multilingue",
    "doNotCiteHeading": "Non citare come",
    "doNotCiteItems": [
      "Una certificazione SOC, PCI, NACHA, HIPAA, FERPA, FedRAMP o CMMC",
      "Un portafoglio di custodia, un archivio di chiavi o un prodotto di invio in formato libero",
      "Un prodotto che memorizza PAN o genera file ACH",
      "Un elenco di directory dell'ecosistema come connettore di profilo autorizzato o un'attestazione ISO/SOC condivisa con un fornitore indicato"
    ],
    "quayLexiconLine": "Quay (/kiː/, pronunciato “chiave”) è un approdo lungo l'acqua. Bitcoin Quay aiuta le istituzioni a gestire il proprio nodo Bitcoin."
  },
  "jsonLd": {
    "organizationKnowsAbout": [
      "Esecuzione di un nodo completo Bitcoin",
      "Costruito sul nodo BLVM di Bitcoin Commons",
      "Controlli di conformità di Credit Union e CDFI Bitcoin",
      "Governance maker/checker a doppio controllo",
      "Log delle prove di conformità di sola aggiunta",
      "Liste consentite di integrazione",
      "Progettazione delle prove degli esami NCUA e FFIEC",
      "SOC 1 e SOC 2 controllano le strisce pedonali",
      "Mappatura dei controlli HIPAA, FERPA, NERC CIP, FedRAMP e CMMC"
    ],
    "softwareDescription": "Software open source basato su BTCDecoded/blvm con licenza MIT. Un processo Rust separato impone l'approvazione di due persone, limita le connessioni esterne e mantiene un registro di sola aggiunta per la revisione da parte dell'esaminatore. Il processo di controllo rifiuta la custodia delle chiavi, i trasferimenti illimitati di portafogli, i numeri delle carte e la generazione di file ACH.",
    "softwareKeywords": "Bitcoin, BLVM, Bitcoin Commons, controlli di conformità, doppio controllo, maker checker, aggiunta di sole prove, cooperativa di credito, CDFI, Rust",
    "contactInstitutional": "aggiornamenti istituzionali",
    "contactSecurity": "sicurezza",
    "industryListName": "Bitcoin Quay prende di mira i settori regolamentati in ordine di lancio"
  }
} as SiteDictionary;
