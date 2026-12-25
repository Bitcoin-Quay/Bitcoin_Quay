import type { SiteDictionary } from "@/lib/i18n/types";

export const frDictionary: SiteDictionary = {
  "locale": "fr",
  "siteTagline": "Outils open source permettant aux institutions de gérer leur propre nœud Bitcoin et de montrer comment il fonctionne.",
  "description": "Bitcoin Quay aide les coopératives de crédit et les CDFI à gérer leur propre nœud Bitcoin et à enregistrer qui a approuvé chaque modification. Il est open source et construit sur le nœud Bitcoin Commons BLVM.",
  "nonCertificationNotice": "Bitcoin Quay est en cours de développement actif. N’utilisez pas les données des membres de la production ou des clients. Quay fournit des conceptions de contrôle et ne confère aucune approbation ou certification réglementaire.",
  "difficultyLabels": {
    "First": "D'abord",
    "Moderate": "Modéré",
    "High": "Élevé",
    "Very High": "Très élevé"
  },
  "shell": {
    "skipLink": "Passer au contenu principal",
    "wordmarkBitcoin": "Bitcoin",
    "wordmarkQuay": "QUAI",
    "nav": {
      "home": "Accueil",
      "industries": "Secteurs",
      "project": "Projet",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Répartition",
      "contact": "Contacter"
    },
    "footBrand": "Construit sur BTCDecoded/blvm avec un code de consensus inchangé. Licence sous MIT. Source disponible sur GitHub.",
    "footNotice": "Bitcoin Quay est en cours de développement actif. N’utilisez pas les données des membres de la production ou des clients. Quay fournit des conceptions de contrôle et ne confère aucune approbation ou certification réglementaire.",
    "footLinks": {
      "industries": "Secteurs",
      "project": "Projet",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Répartition",
      "contact": "Contacter",
      "commons": "Les communs Bitcoin",
      "sitemap": "Plan du site",
      "llms": "Résumé du LLM"
    }
  },
  "switcher": {
    "heroAriaLabel": "Éditions dans la langue du site",
    "heroLabel": "13 langues",
    "headerAriaLabel": "Choisir la langue",
    "headerMenuId": "en-tête-lang-menu",
    "footerAriaLabel": "Répertoire des langues"
  },
  "breadcrumbs": {
    "ariaLabel": "Fil d'Ariane",
    "home": "Accueil"
  },
  "faqSection": {
    "kicker": "Questions et réponses",
    "defaultHeading": "Questions courantes",
    "defaultIntro": "Questions sur le fonctionnement des contrôles de Quay."
  },
  "routes": {
    "home": {
      "key": "home",
      "path": "/",
      "navLabel": "Accueil",
      "title": "Bitcoin Quay | Exécutez votre propre nœud Bitcoin",
      "ogTitle": "Exécutez votre propre nœud Bitcoin. Montrez comment cela se déroule.",
      "description": "Bitcoin Quay aide les coopératives de crédit et les CDFI à gérer leur propre nœud Bitcoin et à enregistrer qui a approuvé chaque modification. Il est open source et construit sur le nœud Bitcoin Commons BLVM.",
      "keywords": [
        "Bitcoin Quay",
        "Conformité souveraine au Bitcoin",
        "Gouvernance Bitcoin open source",
        "Bitcoin derrière les murs institutionnels",
        "Fourche de conformité BLVM",
        "Fourche Bitcoin Commons",
        "Nœud Bitcoin de la coopérative de crédit",
        "Infrastructure CDFI Bitcoin",
        "Approbations Bitcoin à double contrôle"
      ],
      "sitemapPriority": 1,
      "changeFrequency": "weekly"
    },
    "industries": {
      "key": "industries",
      "path": "/industries",
      "navLabel": "Secteurs",
      "title": "Industries et cadres",
      "ogTitle": "Comment les contrôles de Bitcoin Quay s'appliquent à neuf secteurs",
      "description": "Découvrez comment Bitcoin Quay mappe les contrôles proposés aux cadres de l'industrie, en commençant par les coopératives de crédit et les CDFI.",
      "keywords": [
        "coopératives de crédit",
        "CDFI",
        "Contrôles des nœuds Bitcoin",
        "NCUA",
        "FFIEC"
      ],
      "sitemapPriority": 0.9,
      "changeFrequency": "monthly"
    },
    "project": {
      "key": "project",
      "path": "/project",
      "navLabel": "Projet",
      "title": "Le projet",
      "ogTitle": "Pourquoi Bitcoin Quay publie son code et ses tests",
      "description": "Pourquoi les contrôles Bitcoin réglementés devraient être open source, comment le référentiel Bitcoin Quay suit BTCDecoded/blvm sous la licence MIT et comment contribuer sur GitHub.",
      "keywords": [
        "Bitcoin Quay",
        "BLVM",
        "Rouille",
        "Bitcoin communs",
        "outils de conformité open source"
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
      "ogTitle": "Portefeuilles Bitcoin, outils de nœuds et autres projets aux côtés de Quay",
      "description": "Explorez les portefeuilles Bitcoin, les outils Lightning et les coffres-forts envisagés pour Quay. Une annonce n’est ni une approbation ni une connexion active.",
      "keywords": [
        "Bitcoin Quay",
        "Portefeuilles éclair",
        "Coffres Bitcoin",
        "BLVM",
        "Galoy"
      ],
      "sitemapPriority": 0.75,
      "changeFrequency": "monthly"
    },
    "breakdown": {
      "key": "breakdown",
      "path": "/breakdown",
      "navLabel": "Répartition",
      "title": "Répartition complète",
      "ogTitle": "Comment le nœud, les profils et les applications de Bitcoin Quay fonctionnent ensemble",
      "description": "Explorez l'architecture de Quay, comparez les contrôles proposés par l'industrie avec les cadres d'audit et voyez ce que les examinateurs peuvent examiner.",
      "keywords": [
        "Bitcoin Quay",
        "BLVM",
        "approbation par deux personnes",
        "journaux d'audit",
        "profils d'industrie"
      ],
      "sitemapPriority": 0.9,
      "changeFrequency": "monthly"
    },
    "contact": {
      "key": "contact",
      "path": "/contact",
      "navLabel": "Contacter",
      "title": "Contacter",
      "ogTitle": "Contactez Bitcoin Quay pour des mises à jour ou des contributions",
      "description": "Envoyez un e-mail à Bitcoin Quay pour obtenir des mises à jour sur les versions des coopératives de crédit et du CDFI ou des briefings institutionnels. Les contributeurs peuvent trouver le projet sur GitHub.",
      "keywords": [
        "Contacter Bitcoin Quay",
        "mises à jour des versions des coopératives de crédit",
        "Mises à jour de la version CDFI",
        "Bitcoin Quay GitHub",
        "séance d'information institutionnelle"
      ],
      "sitemapPriority": 0.6,
      "changeFrequency": "monthly"
    }
  },
  "constellation": {
    "ariaLabel": "Déploiement prévu par secteur, en commençant par les coopératives de crédit et les CDFI",
    "tag": "Ordre de déploiement",
    "meta": "Les coopératives de crédit d’abord, huit secteurs à suivre",
    "core": "BLVM + QUAI",
    "firstTierLabel": "Premier profil"
  },
  "lexicon": {
    "sectionAriaLabel": "Entrée de dictionnaire pour quai",
    "kicker": "Étymologie et signification",
    "headword": "quay",
    "pronunciationCue": "prononcé \"kee\" (rime avec clé)",
    "partOfSpeech": "nom · maritime",
    "originNote": "Vieux kai français · Cai celtique",
    "senseMaritimeTag": "maritime",
    "senseMaritime": "Un débarcadère au bord de l'eau où les bateaux s'amarrent pour charger et décharger.",
    "senseInstitutionalTag": "Bitcoin Quay",
    "senseInstitutional": "Où une institution se connecte à Bitcoin sur son propre matériel.",
    "caption": "L’eau libre est Bitcoin. Le quai est la partie que votre conseil d'administration et les examinateurs peuvent inspecter.",
    "institutionalDescription": "Où une institution se connecte à Bitcoin sur son propre matériel."
  },
  "home": {
    "hero": {
      "kicker": "Logiciel open source",
      "title": "Pourquoi nous avons construit Quay",
      "subtitle": "Votre institution gère le nœud et conserve le dossier.",
      "catchphrase": "Nous avons construit Quay pour que les institutions puissent vérifier elles-mêmes les transactions Bitcoin. Ses contrôles couvrent les décisions du personnel concernant le nœud. Les membres qui utilisent des portefeuilles auto-dépositaires conservent leurs propres clés. La coopérative de crédit gère les soldes sur son grand livre interne. La couche de contrôle de Quay ne détient jamais de clés privées.",
      "ctaUsersLabel": "Voir les secteurs et les cadres",
      "ctaContributorsLabel": "Découvrez le projet"
    },
    "helloWorld": {
      "kicker": "Pourquoi l'open source",
      "heading": "Qui vérifie les règles d’approbation ?",
      "paragraphs": [
        "Supposons qu'un membre du personnel propose une nouvelle connexion pour le nœud. Qu’est-ce qui empêche cette personne d’approuver sa propre demande ?",
        "La politique écrite indique à un examinateur ce qui doit se passer. En accédant au code, un réviseur peut tester ce qui se passe réellement lorsque la même personne tente d'approuver.",
        "Quay publie la règle et ses tests. Votre équipe peut vérifier comment Quay identifie le réviseur et comment il enregistre la décision dans un journal qui n'accepte que les nouvelles entrées."
      ]
    },
    "sneakPeek": {
      "kicker": "Où nous commençons",
      "heading": "Pourquoi les coopératives de crédit et les CDFI",
      "body": "Les coopératives de crédit et les institutions financières de développement communautaire (CDFI) servent les communautés locales et font l'objet d'examens réguliers. Les coopératives de crédit ont exprimé leur intérêt à tester les contrôles de Quay. Nous préparons le premier profil de l’industrie en gardant à l’esprit leurs besoins opérationnels.",
      "ctaLabel": "Obtenez des mises à jour pour les coopératives de crédit"
    },
    "deeperDive": {
      "kicker": "Comment fonctionne Quay",
      "heading": "Des contrôles partagés, des règles différentes selon les secteurs",
      "intro": "Une coopérative de crédit et un hôpital peuvent tous deux exiger que deux personnes approuvent un changement. Ils travaillent avec différents enregistrements, ils ont donc besoin de règles différentes pour ce qui reste privé et quels systèmes peuvent se connecter.",
      "orderNote": "Pour les coopératives de crédit, nous commençons par les conseils d'examen NCUA, le manuel informatique FFIEC et les rapports SOC 1 et SOC 2. D'autres secteurs sont confrontés à des exigences différentes, de HIPAA et FERPA pour la confidentialité à FedRAMP et CMMC pour la sécurité. Pour les paiements, PCI DSS couvre les données de carte et les règles de fonctionnement NACHA régissent les transferts ACH.",
      "layers": [
        {
          "name": "1. Nœud et contrôles",
          "gloss": "BLVM vérifie les transactions Bitcoin. Quay fonctionne séparément pour gérer les approbations et enregistrer les décisions. Les outils de surveillance prévus fonctionneraient en privé au sein de l’institution."
        },
        {
          "name": "2. Profils d'industrie",
          "gloss": "Chaque profil est un fichier texte qui répertorie les connexions approuvées, les données à masquer et les critères d'audit pour ce secteur."
        },
        {
          "name": "3. Applications et outils",
          "gloss": "Les développeurs peuvent utiliser le kit de développement logiciel (SDK) pour créer des outils tels qu'une console opérateur ou une exportation pour les examinateurs. Les mêmes règles de connexion s'appliquent."
        }
      ],
      "ctaLabel": "Voir la répartition complète"
    },
    "commonsStrip": {
      "kicker": "Les communs Bitcoin",
      "heading": "Construit sur le nœud complet BLVM",
      "paragraph": "Le Bitcoin Commons maintient BLVM. Quay suit ses versions et s'exécute comme un processus distinct. Cela permet à une institution de fixer des règles pour son personnel sans changer la façon dont le nœud vérifie les transactions Bitcoin.",
      "ctaLabel": "Visitez TheBitcoinCommons.org"
    },
    "contribute": {
      "kicker": "Contribuer",
      "heading": "Aidez à construire Bitcoin Quay",
      "body": "Le code et les tests sont sur GitHub sous licence MIT. Nous développons le premier profil pour les coopératives de crédit et les CDFI. Lisez CONTRIBUTING.md avant d’ouvrir une pull request.",
      "ctaInviteLabel": "View on GitHub",
      "ctaProjectLabel": "Voir comment le projet est organisé"
    }
  },
  "industriesPage": {
    "kicker": "Pour les institutions et les équipes de risque",
    "title": "Comment les contrôles diffèrent dans neuf secteurs",
    "lede": "Chaque profil industriel décrit quels systèmes peuvent se connecter à Quay et quelles preuves peuvent inspecter. Nous développons les profils dans un référentiel public.",
    "sectorsHeading": "Déploiement prévu par secteur",
    "sectorsIntro": "Nous commençons par les coopératives de crédit et les CDFI. Les huit secteurs restants suivent par ordre de difficulté réglementaire et opérationnelle estimée.",
    "sampleControlsHeading": "Exemples de contrôles",
    "crosswalkHeading": "Cadres et orientations pertinents",
    "difficultySuffix": "difficulté",
    "faqHeading": "Questions sur les profils d'industrie",
    "faqIntro": "Comment nous choisissons les secteurs et ce qu'un évaluateur peut apprendre d'un profil.",
    "calloutTitle": "Suivez le déploiement des coopératives de crédit",
    "calloutBody": "Obtenez des mises à jour sur le premier profil ou voyez comment les contrôles proposés correspondent aux cadres de surveillance financière.",
    "calloutCuCta": "Obtenir les mises à jour des versions",
    "calloutBreakdownCta": "Lire la répartition complète",
    "breadcrumbCurrent": "Industries et cadres"
  },
  "projectPage": {
    "kicker": "Pour les contributeurs",
    "title": "Pourquoi les logiciels de conformité doivent être dévoilés.",
    "lede": "Bitcoin fonctionne parce que n’importe qui peut vérifier les règles. Les contrôles de conformité autour de Bitcoin devraient fonctionner de la même manière : un code simple que les ingénieurs, les conseils d'administration et les examinateurs peuvent réellement lire et tester.",
    "reasonsHeading": "Pourquoi nous publions le code",
    "reasons": [
      {
        "title": "Pas de binaires de confiance",
        "body": "Si une règle de conformité stipule qu'un fabricant ne peut pas approuver sa propre modification, n'importe qui devrait pouvoir lire la ligne exacte de Rust et exécuter le test qui le prouve."
      },
      {
        "title": "Examiner un changement",
        "body": "Un auditeur peut utiliser le format de journal public pour reconstituer un changement depuis la première demande jusqu'à la décision finale."
      },
      {
        "title": "Contrôles que d’autres institutions peuvent réutiliser",
        "body": "Une coopérative de crédit et un hôpital peuvent tous deux exiger qu'une deuxième personne approuve un changement. Ils peuvent tester le même code d'approbation et définir des règles différentes pour le traitement des données sensibles."
      }
    ],
    "layoutHeading": "Comment le référentiel est organisé",
    "layoutIntroBeforeLink": "Quay suit les rejets de",
    "layoutIntroAfterLink": "et conserve ses contrôles dans des répertoires séparés pour simplifier les mises à niveau des nœuds.",
    "tablePath": "Chemin",
    "tableRole": "Rôle",
    "tableDetails": "Qu'est-ce qui vit là-bas",
    "upstreamNote": "Quay suit les versions BLVM en amont et laisse le code de consensus inchangé.",
    "contributeKicker": "Contribuer",
    "contributeTitle": "Aider à développer le premier profil",
    "contributeBody": "Bitcoin Quay est sur GitHub sous la licence MIT. Lisez CONTRIBUTING.md et exécutez les tests dans quay/ avant d'ouvrir une pull request.",
    "contributeAreasHeading": "Par où commencer",
    "contributeAreas": [
      "Testez si le code Rust dans quay/ rejette l'auto-approbation et enregistre correctement chaque décision.",
      "Mappez une exigence de cadre à un contrôle testable dans quay/profiles/.",
      "Créez une exportation en lecture seule pour les examinateurs ou un adaptateur pour une connexion approuvée.",
      "Documentez comment tester un contrôle par rapport à une exigence réglementaire."
    ],
    "contributeInviteCta": "View on GitHub",
    "contributeBreakdownCta": "Lire la fiche technique complète",
    "contributeEcosystemCta": "Browse ecosystem listings",
    "securityHeading": "Rapports de sécurité",
    "securityBodyBeforeContact": "Signalez les vulnérabilités dans le code créé par Quay (quay/, mint/ ou website/) en privé via le rapport de vulnérabilité privé GitHub ou notre",
    "securityBodyAfterContact": "Les bogues de consensus, P2P ou de nœuds dans le BLVM en amont appartiennent directement à",
    "securityCommonsLink": "Sécurité Bitcoin Commons",
    "faqHeading": "Questions sur le projet open source",
    "faqIntro": "Comment Bitcoin Quay reste aligné avec Bitcoin Commons en amont et comment contribuer sur GitHub.",
    "breadcrumbCurrent": "Le projet"
  },
  "breakdownPage": {
    "kicker": "Aperçu technique",
    "title": "Comment le nœud, les règles et les applications fonctionnent ensemble",
    "lede": "Découvrez quels contrôles les institutions partagent, quels changements par secteur et quels cadres nous les adaptons.",
    "archHeading": "1. Le nœud, les profils et le SDK",
    "archIntro": "Les établissements utilisent le même processus d'approbation. Ils peuvent modifier les connexions qu’ils autorisent en choisissant un profil différent.",
    "archFigureAria": "Trois couches de Bitcoin Quay, du nœud BLVM et des contrôles Quay aux profils et applications industriels",
    "archSdkBadge": "Couche 3 · Applications",
    "archSdkTitle": "Outils construits avec le SDK",
    "archSdkChips": [
      "Console opérateur",
      "Sélection du prestataire de paiement",
      "Exportation des dossiers d'examen",
      "Connexions approuvées"
    ],
    "archSdkNote": "Les applications utilisent des connexions approuvées et laissent les clés privées dans le système de garde.",
    "archConnectorProfiles": "↑ lit les règles et soumet les demandes ↓",
    "archProfilesBadge": "Couche 2 · Profils industriels",
    "archProfilesTitle": "Paramètres du profil (TOML)",
    "archProfilesNote": "Définit les connexions autorisées, les règles de masquage et les critères d’audit. Quay rejette les profils qui prétendent à une certification.",
    "archConnectorNode": "↑ fixe les règles de Quay ↓",
    "archNodeBadge": "Couche 1 · Contrôles partagés",
    "archNodeTitle": "Nœud BLVM et processus Quay",
    "archNodeChips": [
      "Règles consensuelles du BLVM",
      "Approbation par deux personnes",
      "Journal en ajout uniquement",
      "Vérifications de connexion",
      "Exportation des examinateurs",
      "Actions bloquées"
    ],
    "archNodeNoteBefore": "Le code de consensus du BLVM provient de",
    "archNodeNoteAfter": ". Quay fonctionne séparément et laisse ce code inchangé.",
    "archNodeCommonsLink": "Les communs Bitcoin",
    "industriesHeading": "2. Industries par difficulté estimée",
    "industriesIntro": "Les coopératives de crédit et les CDFI passent en premier. Nos estimations pour les secteurs ultérieurs reflètent la sensibilité des données, la surveillance réglementaire et les exigences en matière d’infrastructures critiques.",
    "tableOrder": "Commande",
    "tableSector": "Secteur",
    "tableMeter": "Compteur de difficulté",
    "tableStatus": "Statut",
    "tableWhy": "Pourquoi exécuter un nœud",
    "industriesTableCaption": "Neuf secteurs réglementés ciblés par Bitcoin Quay classés par ordre de déploiement et difficulté",
    "meterAriaTemplate": "Difficulté {score} sur 9",
    "matrixHeading": "3. Cadres et contrôles",
    "matrixIntro": "Un passage pour piétons relie les contrôles de Quay aux critères qu’un auditeur peut tester. Le tableau montre quels mappages sont en cours et lesquels sont prévus. Un examinateur indépendant doit encore évaluer le fonctionnement de l’institution.",
    "matrixTableCaption": "Cibles de concordance de conception de contrôle dans les cadres financiers, de confidentialité, du secteur public et des infrastructures critiques",
    "matrixColSector": "Secteur",
    "matrixColFinancial": "Financier/Audit",
    "matrixColPrivacy": "Confidentialité / Limite des données",
    "matrixColPublic": "Secteur Public / Défense",
    "matrixColCritical": "Infrastructure critique",
    "controlsHeading": "4. Contrôles partagés",
    "controlsIntro": "Ces cinq contrôles s’appliquent à tous les profils industriels.",
    "controlsTableCaption": "Cinq contrôles de gouvernance au niveau des nœuds partagés par chaque profil industriel",
    "controlsColName": "Contrôle",
    "controlsColDoes": "Ce que le code impose",
    "controlsColMatters": "Ce que les examinateurs peuvent vérifier",
    "outOfScopeHeading": "5. Quels blocs Quay",
    "outOfScopeIntro": "Les institutions utilisent des systèmes distincts pour la conservation et le traitement des paiements. Quay enregistre les décisions qui régissent ces systèmes.",
    "glossaryKicker": "Termes clés",
    "glossaryHeading": "6. Glossaire",
    "glossaryIntro": "Définitions des termes utilisés dans le code et les paramètres de Quay.",
    "faqHeading": "Questions techniques",
    "faqIntro": "Comment fonctionnent le nœud, les profils et le SDK dans la pratique.",
    "calloutTitle": "Aidez à construire ou à tester Quay",
    "calloutBody": "Contribuez sur GitHub ou suivez la première version pour les coopératives de crédit et les CDFI.",
    "calloutInviteCta": "View on GitHub",
    "calloutCuCta": "Obtenez les mises à jour des versions des coopératives de crédit",
    "calloutProjectCta": "Découvrez le projet",
    "capabilitiesIndexCta": "Browse the platform capability index",
    "breadcrumbCurrent": "Répartition complète",
    "techArticleHeadline": "Comment le nœud, les règles et les applications fonctionnent ensemble",
    "techArticleProficiency": "Débutant",
    "glossarySetName": "Glossaire Bitcoin Quay"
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
    "linkContact": "Contacter",
    "faqHeading": "Questions about capabilities",
    "faqIntro": "How this index relates to ecosystem listings, lab profiles, and certification claims.",
    "breadcrumbCurrent": "Capabilities"
  },
  "ecosystemPage": {
    "kicker": "Ecosystem",
    "title": "Outils et projets Bitcoin",
    "lede": "Parcourez les projets en fonction de ce qu'ils font. La plupart des connexions Quay sont encore prévues. Le statut de chaque carte indique où en est sa connexion Quay, et non le projet lui-même.",
    "catalogHeading": "Directory",
    "catalogIntro": "Pour suggérer un projet, ouvrez une pull request avec son lien GitHub, sa licence, son statut et une phrase sur la façon dont il fonctionnerait avec Quay.",
    "allowlistNote": "Une annonce ne soutient pas un projet et ne permet pas une connexion. Le profil de votre institution détermine les connexions qu’elle peut approuver.",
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
    "faqHeading": "Questions sur les connexions",
    "faqIntro": "Comment les institutions approuvent les connexions et comparent leurs dossiers avec les livres de la Monnaie.",
    "listingsEnglishOnly": "Les listes de projets apparaissent en anglais dans toutes les éditions linguistiques."
  },
  "contactPage": {
    "kicker": "Contacter",
    "title": "Entrez en contact avec Bitcoin Quay.",
    "lede": "Ce site ne collecte pas de formulaires et ne stocke pas les données des membres. Choisissez l'option de courrier électronique qui correspond à vos besoins. Votre application de messagerie s'ouvrira avec une ligne d'objet prête.",
    "cuCardTitle": "Coopératives de crédit et CDFI",
    "cuCardBody": "Recevez les mises à jour de la version alors que nous préparons le premier profil pour les tests des coopératives de crédit.",
    "cuCardCta": "Demander des mises à jour de version",
    "contributorCardTitle": "Contributors",
    "contributorCardBody": "Ouvrez les demandes d'extraction sur le référentiel public du MIT ou par courrier électronique si vous souhaitez discuter d'une modification de conception de contrôle avant de commencer.",
    "contributorCardCta": "View repository on GitHub",
    "generalCardTitle": "Briefings et questions générales",
    "generalCardBody": "Questions sur notre feuille de route open source, les carrefours de l'industrie ou la politique de fork.",
    "generalCardCta": "Envoyer un email à l'équipe",
    "breadcrumbCurrent": "Contacter"
  },
  "notFound": {
    "title": "Port introuvable",
    "body": "Cette page ne figure pas sur ce graphique. Retournez au quai principal ou choisissez une autre édition linguistique.",
    "homeCta": "Retour à la maison"
  },
  "industries": [
    {
      "rank": 1,
      "slug": "credit-unions-cdfis",
      "name": "Coopératives de crédit et CDFI",
      "shortName": "Coopératives de crédit et CDFI",
      "difficulty": "First",
      "difficultyScore": 2,
      "readiness": "Préparation aux tests des coopératives de crédit",
      "whyBehindTheWall": "Les coopératives de crédit peuvent vérifier elles-mêmes les transactions Bitcoin et conserver l’historique des approbations sous leur propre contrôle.",
      "controlThemes": [
        "Une deuxième personne examine les modifications sensibles",
        "Détails des membres masqués et enregistrements bruts conservés hors du journal",
        "Chaque sanction ou contrôle de processeur lié au dossier de décision du fournisseur"
      ],
      "targetFrameworks": [
        "Preuve d'examen NCUA",
        "Alignement du manuel informatique FFIEC",
        "Passage pour piétons de contrôle SOC 1 / SOC 2"
      ],
      "matrix": {
        "financial": "Cartographie de contrôle en cours (NCUA / FFIEC / SOC)",
        "privacy": "Conception de données de membres masquées",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 2,
      "slug": "nonprofits-ngos",
      "name": "Associations, fondations et ONG",
      "shortName": "Organisations à but non lucratif et ONG",
      "difficulty": "Moderate",
      "difficultyScore": 3,
      "readiness": "Planifié ensuite",
      "whyBehindTheWall": "Un organisme de bienfaisance pourrait documenter la manière dont son conseil d'administration a approuvé une modification de paiement et conserver un registre de la sélection des donateurs.",
      "controlThemes": [
        "Deux approbations du conseil d'administration ou du comité des finances pour les modifications de paiement",
        "Connexions approuvées pour l'OFAC et d'autres contrôles de sanctions",
        "Exportation d'auditeur en lecture seule pour les examens des subventions et des taxes"
      ],
      "targetFrameworks": [
        "Piste d'audit des subventions de l'OMB",
        "Dossiers de dépistage de l'OFAC",
        "Passage pour piétons de contrôle SOC 2"
      ],
      "matrix": {
        "financial": "Passage piéton prévu (subvention / SOC)",
        "privacy": "Les données personnelles du donateur restent en dehors du journal",
        "publicSector": "Passage piéton prévu (OMB)",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 3,
      "slug": "education",
      "name": "Éducation (K-12 et enseignement supérieur)",
      "shortName": "Éducation",
      "difficulty": "Moderate",
      "difficultyScore": 4,
      "readiness": "Prévu",
      "whyBehindTheWall": "Les écoles pourraient tester les paiements Bitcoin tout en gardant les dossiers des élèves séparés et en donnant aux administrateurs un moyen d'examiner les modifications.",
      "controlThemes": [
        "Les dossiers des étudiants sont conservés séparément des systèmes Bitcoin",
        "Accès en lecture seule aux systèmes financiers du campus ou aux systèmes d'information sur les étudiants",
        "Historique des modifications en annexe uniquement pour les audits d'État et d'administrateur"
      ],
      "targetFrameworks": [
        "Alignement des limites des données FERPA",
        "Éléments probants d’audit public de l’État",
        "Passage pour piétons de contrôle SOC 2"
      ],
      "matrix": {
        "financial": "Passage piéton prévu (trésorerie/SOC)",
        "privacy": "Passage piéton prévu (limite FERPA)",
        "publicSector": "Audit des universités d'État/de district",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 4,
      "slug": "payments-msb",
      "name": "Paiements et services monétaires (MSB)",
      "shortName": "Paiements et MSB",
      "difficulty": "Moderate",
      "difficultyScore": 5,
      "readiness": "Prévu",
      "whyBehindTheWall": "Les processeurs de paiement ont besoin d’enregistrements des contrôles anti-blanchiment d’argent. Ils peuvent conserver ces enregistrements séparés des systèmes qui détiennent les clés privées.",
      "controlThemes": [
        "ID de décision du fournisseur requis pour les sanctions et la surveillance des transactions",
        "Bloque le stockage du numéro de carte et la génération de fichiers ACH",
        "Historique des décisions que les examinateurs peuvent exporter et examiner"
      ],
      "targetFrameworks": [
        "Preuve de l'examen FinCEN MSB",
        "Cartographie des contrôles BSA/AML",
        "Passage pour piétons de contrôle SOC 1 / SOC 2"
      ],
      "matrix": {
        "financial": "Passage piéton prévu (FinCEN / BSA)",
        "privacy": "Numéros de carte exclus, identifiants de sujet masqués",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 5,
      "slug": "banking-insurance",
      "name": "Banque & Assurance",
      "shortName": "Banque & Assurance",
      "difficulty": "High",
      "difficultyScore": 6,
      "readiness": "Prévu",
      "whyBehindTheWall": "Les banques et les assureurs devront peut-être montrer plusieurs régulateurs qui ont approuvé un changement d'infrastructure et quels fournisseurs y ont eu accès.",
      "controlThemes": [
        "Séparation des tâches entre les opérations, la conformité et les examinateurs",
        "Listes séparées de connexions approuvées pour les tests et la production",
        "Journaux de modifications inviolables liés aux tickets de risque externes"
      ],
      "targetFrameworks": [
        "Preuves d'examen OCC / FDIC / Fed",
        "Alignement de la loi modèle NAIC",
        "Passage pour piétons de contrôle SOC 1 / SOC 2"
      ],
      "matrix": {
        "financial": "Passage piéton prévu (FFIEC/NAIC)",
        "privacy": "Minimisation des données alignée sur GLBA",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 6,
      "slug": "healthcare",
      "name": "Soins de santé (soins primaires et hôpitaux)",
      "shortName": "Soins de santé",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Prévu",
      "whyBehindTheWall": "Les hôpitaux ont besoin d'un moyen d'examiner les connexions de facturation sans inscrire les détails du patient dans le journal des modifications.",
      "controlThemes": [
        "Informations de santé protégées exclues des registres et journaux Quay",
        "Connecteurs de facturation et de centre d'échange autorisés uniquement",
        "Exportation de conformité en lecture seule pour les réviseurs internes et externes"
      ],
      "targetFrameworks": [
        "Cartographie des contrôles de sécurité HIPAA",
        "HITRUST contrôle passage pour piétons",
        "Passage pour piétons de contrôle SOC 2"
      ],
      "matrix": {
        "financial": "Passage piéton prévu (contrôles de facturation)",
        "privacy": "Passage piéton prévu (HIPAA / HITRUST)",
        "publicSector": "—",
        "criticalInfra": "Continuité des services hospitaliers"
      }
    },
    {
      "rank": 7,
      "slug": "energy-utilities",
      "name": "Énergie et services publics",
      "shortName": "Énergie et services publics",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Prévu",
      "whyBehindTheWall": "Les services publics explorant le règlement Bitcoin doivent séparer les systèmes de paiement des équipements qui font fonctionner le réseau.",
      "controlThemes": [
        "Connexions restreintes pour isoler les systèmes de contrôle industriels",
        "Approbation par deux personnes pour les modifications d'infrastructure",
        "Historique vérifiable pour les examens des commissions de services publics"
      ],
      "targetFrameworks": [
        "Cartographie des contrôles NERC CIP",
        "Éléments probants d'audit de l'État PUC",
        "Passage pour piétons de contrôle SOC 2"
      ],
      "matrix": {
        "financial": "Journalisation des règlements en gros",
        "privacy": "Exposition client minimale",
        "publicSector": "Conception des rapports PUC de l’État",
        "criticalInfra": "Passage piéton prévu (NERC CIP)"
      }
    },
    {
      "rank": 8,
      "slug": "government-civil",
      "name": "Gouvernement civil (local, étatique, fédéral et international)",
      "shortName": "Gouvernement civil",
      "difficulty": "Very High",
      "difficultyScore": 8,
      "readiness": "Plus tard",
      "whyBehindTheWall": "Les agences publiques ont besoin de dossiers qu'elles peuvent partager avec les organismes de contrôle lorsqu'on leur demande qui a autorisé un changement.",
      "controlThemes": [
        "Code source public pour les règles d'approbation",
        "Des règles adaptées à chaque juridiction",
        "Dossiers exportables adaptés à l'examen par l'inspecteur général et à la FOIA"
      ],
      "targetFrameworks": [
        "Cartographie de contrôle NIST SP 800-53",
        "Alignement StateRAMP / FedRAMP",
        "Passage piéton international ISO 27001"
      ],
      "matrix": {
        "financial": "Journaux des modifications du Trésor public",
        "privacy": "Citoyen PII tenu hors du journal",
        "publicSector": "Passage pour piétons prévu (NIST 800-53 / FedRAMP)",
        "criticalInfra": "Continuité et environnements séparés"
      }
    },
    {
      "rank": 9,
      "slug": "us-military",
      "name": "Militaire américain",
      "shortName": "Militaire américain",
      "difficulty": "Very High",
      "difficultyScore": 9,
      "readiness": "Plus tard",
      "whyBehindTheWall": "Les équipes de défense doivent vérifier les versions logicielles et restreindre les connexions externes de chaque système.",
      "controlThemes": [
        "Nœuds open source reproductibles et binaires de contrôle",
        "Informations non classifiées contrôlées (CUI) exclues des journaux Quay",
        "Règle de deux personnes appliquée dans le code pour chaque changement de contrôle"
      ],
      "targetFrameworks": [
        "Cartographie de contrôle NIST SP 800-171",
        "Passage pour piétons contrôle CMMC",
        "Conception des limites du niveau d'impact du DoD"
      ],
      "matrix": {
        "financial": "Intégrité du contrôle à deux personnes",
        "privacy": "CUI exclu des enregistrements",
        "publicSector": "Passage pour piétons prévu (CMMC/800-171)",
        "criticalInfra": "Passage pour piétons prévu (compatible avec l'entrefer)"
      }
    }
  ],
  "sharedControls": [
    {
      "name": "Double contrôle (Maker / Checker)",
      "whatItDoes": "Un Maker ou un Compliance Officer propose un changement sensible. Un vérificateur l'approuve ou le rejette. Le code empêche quiconque d’approuver sa propre demande.",
      "whyItMatters": "La demande et la décision indiquent si deux personnes différentes ont participé."
    },
    {
      "name": "Journal des preuves en annexe uniquement",
      "whatItDoes": "Chaque demande et décision ajoute un enregistrement avec la personne, l'action, l'heure et tout ID de décision du fournisseur.",
      "whyItMatters": "Les examinateurs peuvent reconstituer un changement dans l’ordre dans lequel il s’est produit."
    },
    {
      "name": "Liste autorisée d'intégration",
      "whatItDoes": "Les connexions externes doivent correspondre à un connecteur explicitement nommé dans le profil industriel actif. Les connecteurs inconnus sont automatiquement refusés.",
      "whyItMatters": "Les évaluateurs peuvent comparer une connexion avec un fournisseur avec la liste approuvée par l’institution."
    },
    {
      "name": "Accès examinateur en lecture seule",
      "whatItDoes": "Les visualiseurs et les examinateurs peuvent inspecter et exporter les enregistrements JSON. Seuls les opérateurs autorisés peuvent soumettre ou décider des demandes.",
      "whyItMatters": "Les auditeurs peuvent examiner les enregistrements sans obtenir l'autorisation de les modifier."
    },
    {
      "name": "Opérations bloquées",
      "whatItDoes": "Le processus de contrôle de Quay rejette la garde des clés, les transferts de portefeuille sans restriction, les numéros de carte, la génération de fichiers ACH et les dossiers bruts des membres ou des patients.",
      "whyItMatters": "Les évaluateurs peuvent tester ce qui se passe lorsqu'un opérateur tente une action interdite."
    }
  ],
  "outOfScope": [
    {
      "item": "Garde des clés",
      "reason": "Le processus de contrôle enregistre les approbations. Les systèmes de garde dédiés détiennent des clés privées."
    },
    {
      "item": "Transferts vers des adresses arbitraires",
      "reason": "Les opérateurs doivent soumettre une demande structurée. Ils ne peuvent pas envoyer de fonds en saisissant une adresse arbitraire."
    },
    {
      "item": "Stockage PAN (numéro de carte de paiement)",
      "reason": "Quay rejette les numéros de carte de paiement pour les garder hors du journal des preuves."
    },
    {
      "item": "Génération de fichiers ACH",
      "reason": "Le système bancaire ou le processeur de l’institution crée des fichiers ACH. Quay enregistre l'ID de décision du fournisseur."
    },
    {
      "item": "Allégations de certification",
      "reason": "Quay refuse de charger un profil prétendant être certifié. Un examinateur indépendant évalue les contrôles de l’institution."
    }
  ],
  "repoMap": [
    {
      "path": "quay/",
      "role": "Caisse de conformité Rust autonome",
      "details": "Gère les rôles, l’approbation à deux et les exportations de preuves. Il vérifie les connexions par rapport à la liste approuvée et s'exécute séparément du binaire BLVM."
    },
    {
      "path": "quay/profiles/",
      "role": "Profils d'industrie (TOML)",
      "details": "Commence par « credit-union.toml » et « soc-crosswalk.toml ». Chaque profil définit les connecteurs autorisés, les règles de masquage et les critères d'auditeur."
    },
    {
      "path": "mint/",
      "role": "Menthe de laboratoire (regtest et signet uniquement)",
      "details": "Le seul répertoire autorisé à contenir des clés et uniquement des clés de test. Il contient la menthe Cashu CDK, les contrôles du coffre-fort et les scénarios de laboratoire. La Monnaie rejette le réseau principal."
    },
    {
      "path": "website/",
      "role": "Site Web public (Next.js)",
      "details": "Le code de bitcoinquay.com. Conservez les données et informations d’identification des membres en dehors de ce répertoire."
    },
    {
      "path": "Root BLVM tree",
      "role": "Nœud Bitcoin Commons en amont",
      "details": "Suit les balises de version « BTCDecoded/blvm » et les builds à partir de crates.io. Le consensus reste en amont."
    }
  ],
  "faqs": {
    "industries": [
      {
        "question": "Pourquoi commencer par les coopératives de crédit et les CDFI ?",
        "answer": "Leur processus d’examen nous donne un test concret : un examinateur peut-il retracer un changement sensible jusqu’à deux personnes différentes sans consulter les dossiers privés d’un membre ?"
      },
      {
        "question": "Une institution peut-elle gérer son propre nœud et choisir qui détient les clés ?",
        "answer": "Oui. L'institution peut exécuter Quay avec un nœud complet BLVM sur son propre matériel. L'établissement choisit un système de garde distinct. Le processus d’approbation de Quay fonctionne sans clés privées de membre."
      },
      {
        "question": "Un profil industriel certifie-t-il la conformité ?",
        "answer": "Non. Un profil associe les contrôles aux critères qu’un auditeur indépendant ou un régulateur peut évaluer. L'institution procède toujours à son propre examen, y compris toutes les vérifications applicables en vertu de la norme PCI DSS ou des règles de fonctionnement NACHA."
      },
      {
        "question": "Comment les profils protègent-ils les enregistrements sensibles ?",
        "answer": "Les profils spécifient ce qu'il faut masquer et ce qu'il faut exclure du journal. Les exemples incluent les dossiers bruts des membres, les numéros de carte de paiement, les informations de santé protégées et les informations contrôlées non classifiées."
      },
      {
        "question": "Comment avez-vous choisi l’ordre de déploiement ?",
        "answer": "Après le premier profil, nous avons classé les secteurs en fonction de la sensibilité de leurs données, du nombre d'agences impliquées et des règles relatives aux infrastructures critiques. Le gouvernement civil et l’armée américaine sont des projets à plus long terme."
      }
    ],
    "project": [
      {
        "question": "Pourquoi publier le code des contrôles institutionnels ?",
        "answer": "Un réviseur peut inspecter la façon dont Quay vérifie une demande et exécuter un test qui tente de contourner la règle. Par exemple, la personne qui propose un changement ne devrait pas être en mesure de l'approuver."
      },
      {
        "question": "Quel est le rapport entre Bitcoin Quay et Bitcoin Decoded et The Bitcoin Commons ?",
        "answer": "Le référentiel Bitcoin Quay est un fork de BTCDecoded/blvm, maintenu en amont par The Bitcoin Commons. Quay suit les versions de BLVM, conserve le code de consensus intact et ajoute une caisse de conformité distincte sous quay/."
      },
      {
        "question": "Comment les développeurs ou les réviseurs de conformité peuvent-ils contribuer dès maintenant ?",
        "answer": "Clonez https://github.com/Bitcoin-Quay/Bitcoin_Quay et lisez CONTRIBUTING.md. Commencez par la documentation ou exécutez `cargo test --manifest-path quay/Cargo.toml`. Ouvrez les demandes d'extraction contre main."
      },
      {
        "question": "Où signaler les failles de sécurité ?",
        "answer": "Signalez les vulnérabilités dans Quay/, Mint/ ou Website/ en privé via la fonction de rapport de vulnérabilité de GitHub ou par e-mail à l'équipe Quay. Envoyez les problèmes de nœud BLVM, de consensus ou peer-to-peer en amont directement à Bitcoin Commons Security."
      }
    ],
    "breakdown": [
      {
        "question": "Que fait chaque couche ?",
        "answer": "BLVM vérifie les transactions. Quay le longe et applique les règles d'approbation. Les profils définissent des exigences spécifiques au secteur. Les développeurs utilisent le SDK pour créer des applications qui fonctionnent selon ces règles."
      },
      {
        "question": "Comment fonctionne le double contrôle maker/checker dans Bitcoin Quay ?",
        "answer": "Un Maker ou un Compliance Officer soumet une demande. Un vérificateur distinct l’approuve ou le rejette. Les téléspectateurs et les examinateurs peuvent uniquement lire les enregistrements."
      },
      {
        "question": "Que se passe-t-il si une application tente de se connecter à un fournisseur non approuvé ?",
        "answer": "Quay vérifie le profil actif et bloque la connexion si le connecteur du fournisseur est absent de la liste approuvée."
      },
      {
        "question": "Pourquoi séparer le traitement de la garde et celui des paiements ?",
        "answer": "Les institutions utilisent des systèmes distincts pour la conservation et le traitement des paiements. Ils évaluent le traitement des cartes par rapport au traitement PCI DSS et ACH par rapport aux règles de fonctionnement NACHA, le cas échéant. Quay a besoin du dossier d'approbation et de l'ID de décision du fournisseur pour documenter un changement."
      },
      {
        "question": "Comment les examinateurs ou les auditeurs examinent-ils les preuves Bitcoin Quay ?",
        "answer": "Les examinateurs peuvent exporter un journal JSON en lecture seule indiquant qui a agi, ce qu'il a fait, quand il l'a fait et tout ID de décision du fournisseur associé. Les passages pour piétons montrent quels critères un auditeur peut tester par rapport à ces enregistrements."
      }
    ],
    "ecosystem": [
      {
        "question": "Comment approuver une connexion ?",
        "answer": "Le profil actif doit répertorier la connexion. Une personne en fait la demande et une deuxième personne examine la demande."
      },
      {
        "question": "Le référentiel Quay inclut-il le logiciel bancaire de Galoy ?",
        "answer": "Non. Le référentiel comprend le format de rapport et des exemples de fichiers. Galoy fournit son propre logiciel bancaire."
      },
      {
        "question": "Quelles informations Galoy partage-t-il ?",
        "answer": "Le rapport donne l'unité de compte et trois totaux couvrant les dettes des membres, le règlement net et les montants clôturés. Il exclut les identifiants des membres. Quay enregistre séparément l'ID de décision du fournisseur lorsque le personnel approuve la connexion."
      },
      {
        "question": "Un autre système bancaire peut-il fournir le même rapport ?",
        "answer": "Oui. Tout système bancaire central peut exporter les quatre mêmes champs. L’auditeur de la Monnaie compare les totaux de règlement et de clôture avec les livres de la Monnaie."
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
      "definition": "Un atterrissage sur des eaux navigables. Dans Bitcoin Quay, c’est là qu’une institution se connecte à Bitcoin et gère la façon dont elle gère son nœud."
    },
    {
      "slug": "dual-control",
      "term": "Double contrôle (Maker / Checker)",
      "definition": "Une personne propose un changement (Maker) et une autre l'approuve ou le rejette (Checker). Le logiciel bloque l'auto-approbation."
    },
    {
      "slug": "append-only-evidence-log",
      "term": "Journal des preuves en annexe uniquement",
      "definition": "Une histoire qui s’agrandit en ajoutant des records. Une nouvelle décision laisse la demande initiale intacte."
    },
    {
      "slug": "integration-allowlist",
      "term": "Liste autorisée d'intégration",
      "definition": "La liste des connexions externes autorisées par un profil. Quay bloque les connexions manquantes dans la liste."
    },
    {
      "slug": "industry-profile-pack",
      "term": "Profil de l'industrie",
      "definition": "Un fichier texte au format TOML qui définit les connexions autorisées, les règles de masquage et les critères d'audit pour un secteur."
    },
    {
      "slug": "regulatory-control-crosswalk",
      "term": "Passage pour piétons du contrôle réglementaire",
      "definition": "Une carte reliant chaque contrôle à une exigence qu'un auditeur peut tester. Par exemple, un journal d'approbation peut indiquer si deux personnes ont examiné une modification."
    },
    {
      "slug": "hard-safety-refusal",
      "term": "Refus dur de sécurité",
      "definition": "Une opération que le logiciel bloque par conception, comme le stockage d'un numéro de carte de paiement."
    }
  ],
  "mailto": {
    "cuUpdates": {
      "subject": "Bitcoin Quay actualités des versions pour coopératives de crédit et CDFI",
      "body": "Bonjour l'équipe Bitcoin Quay,\n\nJe travaille dans une coopérative de crédit ou une CDFI et j'aimerais recevoir les actualités des versions.\n\nOrganisation :\nRôle :"
    },
    "general": {
      "subject": "Question ou demande de briefing sur Bitcoin Quay",
      "body": "Bonjour l'équipe Bitcoin Quay,"
    }
  },
  "ogCard": {
    "badge": "MIT · CONSTRUIT SUR BLVM",
    "headline": "Vérifiez les transactions Bitcoin par vous-même.",
    "subheadline": "Outils open source pour exécuter un nœud Bitcoin et documenter les modifications, en commençant par les coopératives de crédit et les CDFI.",
    "nonCertShort": "Conception de contrôle uniquement (pas de certification)",
    "footerLeft": "Bitcoin Quay · Conception de contrôle uniquement (pas une certification)",
    "domain": "bitcoinquay.com"
  },
  "llms": {
    "missionHeading": "À propos de Bitcoin Quay",
    "missionBody": "Bitcoin Quay aide les coopératives de crédit et les CDFI à gérer leur propre nœud Bitcoin et à enregistrer qui a approuvé chaque modification. Il est open source et construit sur le nœud Bitcoin Commons BLVM.",
    "architectureHeading": "Architecture modulaire (Nœud, Profils, SDK)",
    "sectorsHeading": "Industries cibles dans l’ordre de déploiement",
    "pagesHeading": "Pages canoniques",
    "resourcesHeading": "Ressources lisibles par machine",
    "multilingualHeading": "Éditions multilingues",
    "doNotCiteHeading": "Ne citez pas comme",
    "doNotCiteItems": [
      "Une certification SOC, PCI, NACHA, HIPAA, FERPA, FedRAMP ou CMMC",
      "Un portefeuille de garde, un stockage de clés ou un produit d'envoi de forme libre",
      "Un produit qui stocke les PAN ou génère des fichiers ACH",
      "Un répertoire d'écosystème répertorié en tant que connecteur de profil autorisé ou une attestation ISO/SOC partagée avec un fournisseur nommé"
    ],
    "quayLexiconLine": "Quay (/kiː/, prononcé « clé ») est un atterrissage au bord de l’eau. Bitcoin Quay aide les institutions à gérer leur propre nœud Bitcoin."
  },
  "jsonLd": {
    "organizationKnowsAbout": [
      "Exécuter un nœud complet Bitcoin",
      "Construit sur le nœud Bitcoin Commons BLVM",
      "Contrôles de conformité Bitcoin des coopératives de crédit et CDFI",
      "Gouvernance maker/checker à double contrôle",
      "Journaux de preuves de conformité en annexe uniquement",
      "Listes autorisées d'intégration",
      "Conception des preuves des examens NCUA et FFIEC",
      "SOC 1 et SOC 2 contrôlent les passages pour piétons",
      "Cartographie des contrôles HIPAA, FERPA, NERC CIP, FedRAMP et CMMC"
    ],
    "softwareDescription": "Logiciel open source construit sur BTCDecoded/blvm sous licence MIT. Un processus Rust distinct impose l'approbation de deux personnes, limite les connexions externes et maintient un journal en annexe uniquement pour l'examen par l'examinateur. Le processus de contrôle rejette la garde des clés, les transferts de portefeuille sans restriction, les numéros de carte et la génération de fichiers ACH.",
    "softwareKeywords": "Bitcoin, BLVM, Bitcoin Commons, contrôles de conformité, double contrôle, vérificateur de fabricant, preuves en annexe uniquement, coopérative de crédit, CDFI, Rust",
    "contactInstitutional": "mises à jour institutionnelles",
    "contactSecurity": "sécurité",
    "industryListName": "Bitcoin Quay cible les industries réglementées dans l'ordre de déploiement"
  }
} as SiteDictionary;
