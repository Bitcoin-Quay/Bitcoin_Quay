import type { SiteDictionary } from "@/lib/i18n/types";

export const esDictionary: SiteDictionary = {
  "locale": "es",
  "siteTagline": "Herramientas de código abierto para que las instituciones ejecuten su propio nodo Bitcoin y muestren cómo se ejecuta.",
  "description": "Bitcoin Quay ayuda a las cooperativas de crédito y CDFI a administrar su propio nodo Bitcoin y registrar quién aprobó cada cambio. Es de código abierto y está construido sobre el nodo BLVM de Bitcoin Commons.",
  "nonCertificationNotice": "Bitcoin Quay está en desarrollo activo. No utilice datos de miembros de producción o de clientes. Quay proporciona diseños de control y no otorga aprobación ni certificación regulatoria.",
  "difficultyLabels": {
    "First": "Primero",
    "Moderate": "Moderado",
    "High": "Alto",
    "Very High": "muy alto"
  },
  "shell": {
    "skipLink": "Saltar al contenido principal",
    "wordmarkBitcoin": "Bitcoin",
    "wordmarkQuay": "MUELLE",
    "nav": {
      "home": "Hogar",
      "industries": "Industrias",
      "project": "Proyecto",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Descomponer",
      "contact": "Contacto"
    },
    "footBrand": "Construido sobre BTCDecoded/blvm con código de consenso sin cambios. Con licencia del MIT. Fuente disponible en GitHub.",
    "footNotice": "Bitcoin Quay está en desarrollo activo. No utilice datos de miembros de producción o de clientes. Quay proporciona diseños de control y no otorga aprobación ni certificación regulatoria.",
    "footLinks": {
      "industries": "Industrias",
      "project": "Proyecto",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Descomponer",
      "contact": "Contacto",
      "commons": "Los bienes comunes de Bitcoin",
      "sitemap": "Mapa del sitio",
      "llms": "Resumen del Máster en Derecho"
    }
  },
  "switcher": {
    "heroAriaLabel": "Ediciones de idiomas del sitio",
    "heroLabel": "13 idiomas",
    "headerAriaLabel": "Elige idioma",
    "headerMenuId": "menú-idioma-encabezado",
    "footerAriaLabel": "Directorio de idiomas"
  },
  "breadcrumbs": {
    "ariaLabel": "Migaja de pan",
    "home": "Hogar"
  },
  "faqSection": {
    "kicker": "Preguntas y respuestas",
    "defaultHeading": "Preguntas comunes",
    "defaultIntro": "Preguntas sobre cómo funcionan los controles de Quay."
  },
  "routes": {
    "home": {
      "key": "home",
      "path": "/",
      "navLabel": "Hogar",
      "title": "Bitcoin Quay | Ejecute su propio nodo Bitcoin",
      "ogTitle": "Ejecute su propio nodo Bitcoin. Muestre cómo se ejecuta.",
      "description": "Bitcoin Quay ayuda a las cooperativas de crédito y CDFI a administrar su propio nodo Bitcoin y registrar quién aprobó cada cambio. Es de código abierto y está construido sobre el nodo BLVM de Bitcoin Commons.",
      "keywords": [
        "Bitcoin Quay",
        "Cumplimiento soberano de Bitcoin",
        "Gobernanza de Bitcoin de código abierto",
        "Bitcoin detrás de muros institucionales",
        "Bifurcación de cumplimiento BLVM",
        "Bifurcación de Bitcoin Commons",
        "cooperativa de crédito nodo bitcoin",
        "Infraestructura CDFI Bitcoin",
        "aprobaciones de Bitcoin de doble control"
      ],
      "sitemapPriority": 1,
      "changeFrequency": "weekly"
    },
    "industries": {
      "key": "industries",
      "path": "/industries",
      "navLabel": "Industrias",
      "title": "Industrias y marcos",
      "ogTitle": "Cómo se aplican los controles de Bitcoin Quay en nueve sectores",
      "description": "Vea cómo Bitcoin Quay asigna los controles propuestos a los marcos de la industria, comenzando con las cooperativas de crédito y las CDFI.",
      "keywords": [
        "cooperativas de crédito",
        "CDFI",
        "Controles de nodos de Bitcoin",
        "NCUA",
        "FFIEC"
      ],
      "sitemapPriority": 0.9,
      "changeFrequency": "monthly"
    },
    "project": {
      "key": "project",
      "path": "/project",
      "navLabel": "Proyecto",
      "title": "El proyecto",
      "ogTitle": "Por qué Bitcoin Quay publica su código y pruebas",
      "description": "Por qué los controles regulados de Bitcoin deberían ser de código abierto, cómo el repositorio de Bitcoin Quay rastrea BTCDecoded/blvm bajo la licencia del MIT y cómo contribuir en GitHub.",
      "keywords": [
        "Bitcoin Quay",
        "BLVM",
        "Óxido",
        "Bienes comunes de Bitcoin",
        "herramientas de cumplimiento de código abierto"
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
      "ogTitle": "Carteras Bitcoin, herramientas de nodos y otros proyectos junto con Quay",
      "description": "Explore las carteras de Bitcoin, las herramientas Lightning y las bóvedas que se están considerando para Quay. Un listado no es ni un respaldo ni una conexión activa.",
      "keywords": [
        "Bitcoin Quay",
        "Carteras relámpago",
        "Bóvedas de Bitcoin",
        "BLVM",
        "galoy"
      ],
      "sitemapPriority": 0.75,
      "changeFrequency": "monthly"
    },
    "breakdown": {
      "key": "breakdown",
      "path": "/breakdown",
      "navLabel": "Descomponer",
      "title": "Desglose completo",
      "ogTitle": "Cómo funcionan juntos el nodo, los perfiles y las aplicaciones de Bitcoin Quay",
      "description": "Explore la arquitectura de Quay, compare los controles industriales propuestos con los marcos de auditoría y vea qué pueden revisar los examinadores.",
      "keywords": [
        "Bitcoin Quay",
        "BLVM",
        "aprobación de dos personas",
        "registros de auditoría",
        "perfiles de la industria"
      ],
      "sitemapPriority": 0.9,
      "changeFrequency": "monthly"
    },
    "contact": {
      "key": "contact",
      "path": "/contact",
      "navLabel": "Contacto",
      "title": "Contacto",
      "ogTitle": "Póngase en contacto con Bitcoin Quay para obtener actualizaciones o contribuciones",
      "description": "Envíe un correo electrónico a Bitcoin Quay para obtener actualizaciones sobre las publicaciones de cooperativas de crédito y CDFI o informes institucionales. Los contribuyentes pueden encontrar el proyecto en GitHub.",
      "keywords": [
        "Contacto de Bitcoin Quay",
        "actualizaciones de lanzamiento de cooperativas de crédito",
        "Actualizaciones de lanzamiento de CDFI",
        "Bitcoin Quay GitHub",
        "sesión informativa institucional"
      ],
      "sitemapPriority": 0.6,
      "changeFrequency": "monthly"
    }
  },
  "constellation": {
    "ariaLabel": "Implementación planificada por sector, comenzando con las cooperativas de crédito y las CDFI",
    "tag": "Orden de lanzamiento",
    "meta": "Primero las cooperativas de crédito, luego ocho sectores",
    "core": "BLVM + MUELLE",
    "firstTierLabel": "Primer perfil"
  },
  "lexicon": {
    "sectionAriaLabel": "Entrada de diccionario para muelle",
    "kicker": "Etimología y significado",
    "headword": "quay",
    "pronunciationCue": "pronunciado \"kee\" (rima con clave)",
    "partOfSpeech": "sustantivo · marítimo",
    "originNote": "Antiguo kai francés · Cai celta",
    "senseMaritimeTag": "marítimo",
    "senseMaritime": "Un desembarcadero junto al agua donde amarran los barcos para cargar y descargar.",
    "senseInstitutionalTag": "Bitcoin Quay",
    "senseInstitutional": "Donde una institución se conecta a Bitcoin en su propio hardware.",
    "caption": "El agua abierta es Bitcoin. El muelle es la parte que la junta y los examinadores pueden inspeccionar.",
    "institutionalDescription": "Donde una institución se conecta a Bitcoin en su propio hardware."
  },
  "home": {
    "hero": {
      "kicker": "Software de código abierto",
      "title": "Por qué construimos Quay",
      "subtitle": "Su institución ejecuta el nodo y mantiene el registro.",
      "catchphrase": "Construimos Quay para que las instituciones puedan verificar ellas mismas las transacciones de Bitcoin. Sus controles cubren las decisiones del personal sobre el nodo. Los miembros que utilizan billeteras con custodia propia conservan sus propias claves. La cooperativa de crédito gestiona los saldos en su libro de contabilidad interno. La capa de control de Quay nunca posee claves privadas.",
      "ctaUsersLabel": "Ver sectores y marcos",
      "ctaContributorsLabel": "Explora el proyecto"
    },
    "helloWorld": {
      "kicker": "¿Por qué código abierto?",
      "heading": "¿Quién verifica las reglas de aprobación?",
      "paragraphs": [
        "Supongamos que un miembro del personal propone una nueva conexión para el nodo. ¿Qué impide que esa persona apruebe su propia solicitud?",
        "La política escrita le dice al examinador lo que debería suceder. Con acceso al código, un revisor puede probar qué sucede realmente cuando la misma persona intenta aprobar.",
        "Quay publica la regla y sus pruebas. Su equipo puede comprobar cómo Quay identifica al revisor y cómo registra la decisión en un registro que solo acepta nuevas entradas."
      ]
    },
    "sneakPeek": {
      "kicker": "donde empezamos",
      "heading": "Por qué las cooperativas de crédito y las CDFI",
      "body": "Las cooperativas de crédito y las instituciones financieras de desarrollo comunitario (CDFI) prestan servicios a las comunidades locales y se enfrentan a revisiones periódicas. Las cooperativas de crédito han expresado interés en probar los controles de Quay. Estamos preparando el primer perfil de la industria teniendo en cuenta sus necesidades operativas.",
      "ctaLabel": "Obtenga actualizaciones de lanzamiento para cooperativas de crédito"
    },
    "deeperDive": {
      "kicker": "Cómo funciona Quay",
      "heading": "Controles compartidos, reglas diferentes por sector",
      "intro": "Tanto una cooperativa de crédito como un hospital pueden requerir que dos personas aprueben un cambio. Trabajan con diferentes registros, por lo que necesitan reglas diferentes sobre qué permanece privado y qué sistemas pueden conectarse.",
      "orderNote": "Para las cooperativas de crédito, estamos comenzando con la guía para el examen de la NCUA, el manual de TI de FFIEC y los informes SOC 1 y SOC 2. Otros sectores enfrentan requisitos diferentes, desde HIPAA y FERPA para privacidad hasta FedRAMP y CMMC para seguridad. Para los pagos, PCI DSS cubre los datos de la tarjeta y las Reglas operativas de NACHA rigen las transferencias ACH.",
      "layers": [
        {
          "name": "1. Nodo y controles",
          "gloss": "BLVM verifica las transacciones de Bitcoin. Quay se ejecuta por separado para gestionar aprobaciones y registrar decisiones. Las herramientas de seguimiento previstas se ejecutarían de forma privada en la institución."
        },
        {
          "name": "2. Perfiles de la industria",
          "gloss": "Cada perfil es un archivo de texto que enumera las conexiones aprobadas, los datos a enmascarar y los criterios de auditoría para ese sector."
        },
        {
          "name": "3. Aplicaciones y herramientas",
          "gloss": "Los desarrolladores pueden utilizar el kit de desarrollo de software (SDK) para crear herramientas como una consola de operador o una exportación para examinadores. Se aplican las mismas reglas de conexión."
        }
      ],
      "ctaLabel": "Ver el desglose completo"
    },
    "commonsStrip": {
      "kicker": "Los bienes comunes de Bitcoin",
      "heading": "Construido en el nodo completo BLVM",
      "paragraph": "Bitcoin Commons mantiene BLVM. Quay sigue sus lanzamientos y se ejecuta como un proceso separado. Eso permite a una institución establecer reglas para su personal sin cambiar la forma en que el nodo verifica las transacciones de Bitcoin.",
      "ctaLabel": "Visita TheBitcoinCommons.org"
    },
    "contribute": {
      "kicker": "Contribuir",
      "heading": "Ayude a construir Bitcoin Quay",
      "body": "El código y las pruebas están en GitHub bajo la licencia MIT. Estamos desarrollando el primer perfil para cooperativas de crédito y CDFI. Lea CONTRIBUTING.md antes de abrir una solicitud de extracción.",
      "ctaInviteLabel": "View on GitHub",
      "ctaProjectLabel": "Mira cómo está organizado el proyecto"
    }
  },
  "industriesPage": {
    "kicker": "Para instituciones y equipos de riesgo",
    "title": "En qué se diferencian los controles en nueve sectores",
    "lede": "Cada perfil de la industria describe qué sistemas pueden conectarse a Quay y qué pruebas pueden inspeccionar los revisores. Desarrollamos los perfiles en un repositorio público.",
    "sectorsHeading": "Despliegue previsto por sector",
    "sectorsIntro": "Estamos empezando con las cooperativas de crédito y las CDFI. Los ocho sectores restantes siguen en orden de dificultad regulatoria y operativa estimada.",
    "sampleControlsHeading": "Controles de ejemplo",
    "crosswalkHeading": "Marcos y orientaciones pertinentes",
    "difficultySuffix": "dificultad",
    "faqHeading": "Preguntas sobre perfiles de la industria",
    "faqIntro": "Cómo elegimos sectores y qué puede aprender un revisor de un perfil.",
    "calloutTitle": "Siga el lanzamiento de la cooperativa de crédito",
    "calloutBody": "Obtenga actualizaciones sobre el primer perfil o vea cómo los controles propuestos se corresponden con los marcos de supervisión financiera.",
    "calloutCuCta": "Obtener actualizaciones de lanzamiento",
    "calloutBreakdownCta": "Lea el desglose completo",
    "breadcrumbCurrent": "Industrias y marcos"
  },
  "projectPage": {
    "kicker": "Para contribuyentes",
    "title": "Por qué el software de cumplimiento debe ser público.",
    "lede": "Bitcoin funciona porque cualquiera puede verificar las reglas. Los controles de cumplimiento en torno a Bitcoin deberían funcionar de la misma manera: código simple que los ingenieros, juntas directivas y examinadores puedan leer y probar.",
    "reasonsHeading": "Por qué publicamos el código",
    "reasons": [
      {
        "title": "No hay binarios de confianza",
        "body": "Si una regla de cumplimiento dice que un fabricante no puede aprobar su propio cambio, cualquiera debería poder leer la línea exacta de Rust y ejecutar la prueba que lo demuestre."
      },
      {
        "title": "Revisar un cambio",
        "body": "Un auditor puede utilizar el formato de registro público para reconstruir un cambio desde la primera solicitud hasta la decisión final."
      },
      {
        "title": "Controles que otras instituciones pueden reutilizar",
        "body": "Tanto una cooperativa de crédito como un hospital pueden requerir que una segunda persona apruebe un cambio. Pueden probar el mismo código de aprobación y establecer reglas diferentes para el manejo de datos confidenciales."
      }
    ],
    "layoutHeading": "Cómo está diseñado el repositorio",
    "layoutIntroBeforeLink": "Quay sigue los lanzamientos de",
    "layoutIntroAfterLink": "y mantiene sus controles en directorios separados para simplificar las actualizaciones de los nodos.",
    "tablePath": "Camino",
    "tableRole": "Role",
    "tableDetails": "que vive alli",
    "upstreamNote": "Quay sigue las versiones anteriores de BLVM y deja el código de consenso sin cambios.",
    "contributeKicker": "Contribuir",
    "contributeTitle": "Ayuda a desarrollar el primer perfil.",
    "contributeBody": "Bitcoin Quay está en GitHub bajo la licencia MIT. Lea CONTRIBUTING.md y ejecute las pruebas en quay/ antes de abrir una solicitud de extracción.",
    "contributeAreasHeading": "Por donde empezar",
    "contributeAreas": [
      "Pruebe si el código Rust en muelle/rechaza la autoaprobación y registra cada decisión correctamente.",
      "Asigne un requisito de marco a un control comprobable en muelle/perfiles/.",
      "Cree una exportación de solo lectura para examinadores o un adaptador para una conexión aprobada.",
      "Documente cómo probar un control frente a un requisito reglamentario."
    ],
    "contributeInviteCta": "View on GitHub",
    "contributeBreakdownCta": "Lea el desglose técnico completo",
    "contributeEcosystemCta": "Browse ecosystem listings",
    "securityHeading": "Informes de seguridad",
    "securityBodyBeforeContact": "Informar vulnerabilidades en el código escrito por Quay (quay/, mint/ o sitio web/) de forma privada a través de informes de vulnerabilidad privados de GitHub o nuestro",
    "securityBodyAfterContact": "Los errores de consenso, P2P o nodos en BLVM ascendente pertenecen directamente a",
    "securityCommonsLink": "Seguridad de los bienes comunes de Bitcoin",
    "faqHeading": "Preguntas sobre el proyecto de código abierto",
    "faqIntro": "Cómo Bitcoin Quay se mantiene alineado con Bitcoin Commons y cómo contribuir en GitHub.",
    "breadcrumbCurrent": "El proyecto"
  },
  "breakdownPage": {
    "kicker": "Descripción técnica",
    "title": "Cómo funcionan juntos el nodo, las reglas y las aplicaciones",
    "lede": "Vea qué controles comparten las instituciones, qué cambios por sector y a qué marcos los estamos asignando.",
    "archHeading": "1. El nodo, perfiles y SDK",
    "archIntro": "Las instituciones utilizan el mismo proceso de aprobación. Pueden cambiar las conexiones que permiten eligiendo un perfil diferente.",
    "archFigureAria": "Tres capas de Bitcoin Quay, desde el nodo BLVM y los controles de Quay hasta perfiles y aplicaciones de la industria",
    "archSdkBadge": "Capa 3 · Aplicaciones",
    "archSdkTitle": "Herramientas creadas con el SDK",
    "archSdkChips": [
      "Consola del operador",
      "Selección de proveedor de pago",
      "Exportación de registros de exámenes",
      "Conexiones aprobadas"
    ],
    "archSdkNote": "Las aplicaciones utilizan conexiones aprobadas y dejan claves privadas en el sistema de custodia.",
    "archConnectorProfiles": "↑ lee reglas y envía solicitudes ↓",
    "archProfilesBadge": "Capa 2 · Perfiles de la industria",
    "archProfilesTitle": "Configuración de perfil (TOML)",
    "archProfilesNote": "Establece conexiones permitidas, reglas de enmascaramiento y criterios de auditoría. Quay rechaza perfiles que pretendan estar certificados.",
    "archConnectorNode": "↑ establece las reglas para Quay ↓",
    "archNodeBadge": "Capa 1 · Controles compartidos",
    "archNodeTitle": "Nodo BLVM y proceso Quay",
    "archNodeChips": [
      "Reglas de consenso BLVM",
      "Aprobación de dos personas",
      "Registro de solo agregar",
      "Comprobaciones de conexión",
      "Exportación del examinador",
      "Acciones bloqueadas"
    ],
    "archNodeNoteBefore": "El código de consenso de BLVM proviene de",
    "archNodeNoteAfter": ". Quay se ejecuta por separado y deja ese código sin cambios.",
    "archNodeCommonsLink": "Los bienes comunes de Bitcoin",
    "industriesHeading": "2. Industrias por dificultad estimada",
    "industriesIntro": "Las cooperativas de crédito y las CDFI son lo primero. Nuestras estimaciones para sectores posteriores reflejan la sensibilidad de los datos, la supervisión regulatoria y los requisitos de infraestructura crítica.",
    "tableOrder": "Orden",
    "tableSector": "Sector",
    "tableMeter": "medidor de dificultad",
    "tableStatus": "Estado",
    "tableWhy": "¿Por qué ejecutar un nodo?",
    "industriesTableCaption": "Nueve sectores regulados a los que se dirige Bitcoin Quay clasificados por orden de implementación y dificultad",
    "meterAriaTemplate": "Dificultad {puntuación} sobre 9",
    "matrixHeading": "3. Marcos y controles",
    "matrixIntro": "Un cruce de peatones vincula los controles de Quay con criterios que un auditor puede probar. La tabla muestra qué mapeos están en marcha y cuáles están planificados. Un revisor independiente aún necesita evaluar cómo opera la institución.",
    "matrixTableCaption": "Objetivos de cruce de control y diseño en marcos financieros, de privacidad, del sector público y de infraestructura crítica",
    "matrixColSector": "Sector",
    "matrixColFinancial": "Financiero / Auditoría",
    "matrixColPrivacy": "Privacidad / Límite de datos",
    "matrixColPublic": "Sector Público / Defensa",
    "matrixColCritical": "Infraestructura crítica",
    "controlsHeading": "4. Controles compartidos",
    "controlsIntro": "Estos cinco controles se aplican en todos los perfiles de la industria.",
    "controlsTableCaption": "Cinco controles de gobernanza a nivel de nodo compartidos por cada perfil de la industria",
    "controlsColName": "Control",
    "controlsColDoes": "Lo que impone el código",
    "controlsColMatters": "Qué pueden comprobar los examinadores",
    "outOfScopeHeading": "5. Qué bloquea Quay",
    "outOfScopeIntro": "Las instituciones utilizan sistemas separados para la custodia y el procesamiento de pagos. Quay registra las decisiones que gobiernan esos sistemas.",
    "glossaryKicker": "Términos clave",
    "glossaryHeading": "6. Glosario",
    "glossaryIntro": "Definiciones de los términos utilizados en el código y la configuración de Quay.",
    "faqHeading": "Preguntas técnicas",
    "faqIntro": "Cómo funcionan en la práctica el nodo, los perfiles y el SDK.",
    "calloutTitle": "Ayude a construir o probar Quay",
    "calloutBody": "Contribuya en GitHub o siga el primer lanzamiento para cooperativas de crédito y CDFI.",
    "calloutInviteCta": "View on GitHub",
    "calloutCuCta": "Obtenga actualizaciones sobre las publicaciones de las cooperativas de crédito",
    "calloutProjectCta": "Explora el proyecto",
    "capabilitiesIndexCta": "Browse the platform capability index",
    "breadcrumbCurrent": "Desglose completo",
    "techArticleHeadline": "Cómo funcionan juntos el nodo, las reglas y las aplicaciones",
    "techArticleProficiency": "Principiante",
    "glossarySetName": "Glosario de Bitcoin Quay"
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
    "linkContact": "Contacto",
    "faqHeading": "Questions about capabilities",
    "faqIntro": "How this index relates to ecosystem listings, lab profiles, and certification claims.",
    "breadcrumbCurrent": "Capabilities"
  },
  "ecosystemPage": {
    "kicker": "Ecosystem",
    "title": "Herramientas y proyectos de Bitcoin",
    "lede": "Explore proyectos según lo que hacen. La mayoría de las conexiones de Quay todavía están previstas. El estado de cada tarjeta muestra dónde se encuentra su conexión Quay, no el proyecto en sí.",
    "catalogHeading": "Directory",
    "catalogIntro": "Para sugerir un proyecto, abra una solicitud de extracción con su enlace de GitHub, licencia, estado y una oración sobre cómo funcionaría con Quay.",
    "allowlistNote": "Un listado no respalda un proyecto ni permite una conexión. El perfil de su institución determina qué conexiones puede aprobar.",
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
    "faqHeading": "Preguntas sobre conexiones",
    "faqIntro": "Cómo las instituciones aprueban conexiones y comparan sus registros con los libros de la casa de moneda.",
    "listingsEnglishOnly": "Los listados de proyectos aparecen en inglés en todas las ediciones de idiomas."
  },
  "contactPage": {
    "kicker": "Contacto",
    "title": "Póngase en contacto con Bitcoin Quay.",
    "lede": "Este sitio no recopila formularios ni almacena datos de los miembros. Elija la opción de correo electrónico que se ajuste a sus necesidades. Su aplicación de correo se abrirá con una línea de asunto lista.",
    "cuCardTitle": "Cooperativas de crédito y CDFI",
    "cuCardBody": "Obtenga actualizaciones de lanzamiento mientras preparamos el primer perfil para las pruebas de las cooperativas de crédito.",
    "cuCardCta": "Solicitar actualizaciones de lanzamiento",
    "contributorCardTitle": "Contributors",
    "contributorCardBody": "Abra las solicitudes de extracción en el repositorio público del MIT o envíe un correo electrónico si desea discutir un cambio en el diseño del control antes de comenzar.",
    "contributorCardCta": "View repository on GitHub",
    "generalCardTitle": "Sesiones informativas y preguntas generales",
    "generalCardBody": "Preguntas sobre nuestra hoja de ruta de código abierto, cruces de la industria o política de bifurcaciones.",
    "generalCardCta": "Envíe un correo electrónico al equipo",
    "breadcrumbCurrent": "Contacto"
  },
  "notFound": {
    "title": "Puerto no encontrado",
    "body": "Esa página no está en este gráfico. Regrese al muelle principal o elija la edición en otro idioma.",
    "homeCta": "De vuelta a casa"
  },
  "industries": [
    {
      "rank": 1,
      "slug": "credit-unions-cdfis",
      "name": "Cooperativas de crédito y CDFI",
      "shortName": "Cooperativas de crédito y CDFI",
      "difficulty": "First",
      "difficultyScore": 2,
      "readiness": "Preparándose para las pruebas de la cooperativa de crédito",
      "whyBehindTheWall": "Las cooperativas de crédito pueden verificar las transacciones de Bitcoin por sí mismas y mantener el historial de aprobación bajo su propio control.",
      "controlThemes": [
        "Una segunda persona revisa los cambios sensibles.",
        "Los detalles de los miembros están enmascarados y los registros sin procesar se mantienen fuera del registro.",
        "Cada verificación de sanciones o procesador vinculada al registro de decisiones del proveedor"
      ],
      "targetFrameworks": [
        "evidencia del examen NCUA",
        "Alineación del manual de TI de FFIEC",
        "Paso de peatones de control SOC 1 / SOC 2"
      ],
      "matrix": {
        "financial": "Mapeo de control en progreso (NCUA / FFIEC / SOC)",
        "privacy": "Diseño de datos de miembros enmascarados",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 2,
      "slug": "nonprofits-ngos",
      "name": "Organizaciones sin fines de lucro, fundaciones y ONG",
      "shortName": "Organizaciones sin fines de lucro y ONG",
      "difficulty": "Moderate",
      "difficultyScore": 3,
      "readiness": "Planeado a continuación",
      "whyBehindTheWall": "Una organización benéfica podría documentar cómo su junta aprobó un cambio de pago y mantener un registro de la selección de donantes.",
      "controlThemes": [
        "Dos aprobaciones de la junta directiva o del comité de finanzas para cambios de pago",
        "Conexiones aprobadas para controles de sanciones de la OFAC y otros",
        "Exportación de auditor de solo lectura para revisiones de impuestos y subvenciones"
      ],
      "targetFrameworks": [
        "Pista de auditoría de subvenciones de la OMB",
        "Registros de evaluación de la OFAC",
        "Paso de peatones de control SOC 2"
      ],
      "matrix": {
        "financial": "Paso de peatones previsto (subvención/SOC)",
        "privacy": "La PII del donante permanece fuera del registro",
        "publicSector": "Paso de peatones planificado (OMB)",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 3,
      "slug": "education",
      "name": "Educación (K-12 y educación superior)",
      "shortName": "Educación",
      "difficulty": "Moderate",
      "difficultyScore": 4,
      "readiness": "Planificado",
      "whyBehindTheWall": "Las escuelas podrían probar los pagos de Bitcoin mientras mantienen separados los registros de los estudiantes y brindan a los administradores una forma de revisar los cambios.",
      "controlThemes": [
        "Los registros de los estudiantes se mantienen separados de los sistemas Bitcoin",
        "Acceso de solo lectura a las finanzas del campus o a los sistemas de información estudiantil",
        "Historial de cambios de solo anexar para auditorías estatales y fiduciarias"
      ],
      "targetFrameworks": [
        "Alineación de límites de datos de FERPA",
        "Evidencia de auditoría pública estatal",
        "Paso de peatones de control SOC 2"
      ],
      "matrix": {
        "financial": "Paso de peatones previsto (tesorería / SOC)",
        "privacy": "Cruce de peatones planificado (límite de FERPA)",
        "publicSector": "Auditoría de universidad estatal/distrito",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 4,
      "slug": "payments-msb",
      "name": "Pagos y servicios monetarios (MSB)",
      "shortName": "Pagos y MSB",
      "difficulty": "Moderate",
      "difficultyScore": 5,
      "readiness": "Planificado",
      "whyBehindTheWall": "Los procesadores de pagos necesitan registros de controles contra el lavado de dinero. Pueden mantener esos registros separados de los sistemas que contienen claves privadas.",
      "controlThemes": [
        "ID de decisión de proveedor requeridos para sanciones y monitoreo de transacciones",
        "Bloquea el almacenamiento de números de tarjetas y la generación de archivos ACH",
        "Historial de decisiones que los examinadores pueden exportar y revisar"
      ],
      "targetFrameworks": [
        "Evidencia del examen FinCEN MSB",
        "Mapeo de controles BSA/AML",
        "Paso de peatones de control SOC 1 / SOC 2"
      ],
      "matrix": {
        "financial": "Paso de peatones planeado (FinCEN / BSA)",
        "privacy": "Números de tarjeta excluidos, ID de sujetos enmascarados",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 5,
      "slug": "banking-insurance",
      "name": "Banca y Seguros",
      "shortName": "Banca y Seguros",
      "difficulty": "High",
      "difficultyScore": 6,
      "readiness": "Planificado",
      "whyBehindTheWall": "Es posible que los bancos y las aseguradoras deban mostrar a varios reguladores quiénes aprobaron un cambio de infraestructura y qué proveedores tuvieron acceso.",
      "controlThemes": [
        "Segregación de funciones entre operaciones, cumplimiento y examinadores.",
        "Listas separadas de conexiones aprobadas para pruebas y producción.",
        "Registros de cambios a prueba de manipulaciones vinculados a tickets de riesgo externos"
      ],
      "targetFrameworks": [
        "Evidencia del examen OCC / FDIC / Fed",
        "Alineación de la ley modelo NAIC",
        "Paso de peatones de control SOC 1 / SOC 2"
      ],
      "matrix": {
        "financial": "Paso de peatones previsto (FFIEC / NAIC)",
        "privacy": "Minimización de datos alineada con GLBA",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 6,
      "slug": "healthcare",
      "name": "Atención sanitaria (atención primaria y hospitales)",
      "shortName": "Cuidado de la salud",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Planificado",
      "whyBehindTheWall": "Los hospitales necesitan una forma de revisar las conexiones de facturación sin incluir los detalles del paciente en el registro de cambios.",
      "controlThemes": [
        "Información de salud protegida excluida de los libros y registros de Quay",
        "Solo conectores de facturación y cámara de compensación incluidos en la lista permitida",
        "Exportación de cumplimiento de solo lectura para revisores internos y externos"
      ],
      "targetFrameworks": [
        "Mapeo de control de seguridad HIPAA",
        "Paso de peatones de control HITRUST",
        "Paso de peatones de control SOC 2"
      ],
      "matrix": {
        "financial": "Paso de peatones previsto (controles de facturación)",
        "privacy": "Paso de peatones planificado (HIPAA / HITRUST)",
        "publicSector": "—",
        "criticalInfra": "Continuidad del servicio hospitalario"
      }
    },
    {
      "rank": 7,
      "slug": "energy-utilities",
      "name": "Energía y servicios públicos",
      "shortName": "Energía y servicios públicos",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Planificado",
      "whyBehindTheWall": "Las empresas de servicios públicos que exploran la liquidación de Bitcoin deben mantener los sistemas de pago separados del equipo que hace funcionar la red.",
      "controlThemes": [
        "Conexiones restringidas para aislar sistemas de control industrial.",
        "Aprobación por dos personas para cambios de infraestructura",
        "Historial auditable para revisiones de comisiones de servicios públicos"
      ],
      "targetFrameworks": [
        "Mapeo de control NERC CIP",
        "Evidencia de auditoría estatal de la PUC",
        "Paso de peatones de control SOC 2"
      ],
      "matrix": {
        "financial": "Registro de asentamientos al por mayor",
        "privacy": "Exposición mínima al cliente",
        "publicSector": "Diseño de informes estatales de la PUC",
        "criticalInfra": "Cruce de peatones planificado (NERC CIP)"
      }
    },
    {
      "rank": 8,
      "slug": "government-civil",
      "name": "Gobierno civil (local, estatal, federal e internacional)",
      "shortName": "Gobierno civil",
      "difficulty": "Very High",
      "difficultyScore": 8,
      "readiness": "Más tarde",
      "whyBehindTheWall": "Las agencias públicas necesitan registros que puedan compartir con los organismos de supervisión cuando se les pregunte quién autorizó un cambio.",
      "controlThemes": [
        "Código fuente público para reglas de aprobación",
        "Normas adaptadas a cada jurisdicción",
        "Registros exportables adecuados para revisión del inspector general y estilo FOIA"
      ],
      "targetFrameworks": [
        "Mapeo de control NIST SP 800-53",
        "Alineación StateRAMP/FedRAMP",
        "Paso de peatones internacional ISO 27001"
      ],
      "matrix": {
        "financial": "Registros de cambios del tesoro público",
        "privacy": "La PII del ciudadano se mantiene fuera del registro",
        "publicSector": "Paso de peatones planificado (NIST 800-53 / FedRAMP)",
        "criticalInfra": "Continuidad y ambientes separados."
      }
    },
    {
      "rank": 9,
      "slug": "us-military",
      "name": "Ejército de EE. UU.",
      "shortName": "Ejército de EE. UU.",
      "difficulty": "Very High",
      "difficultyScore": 9,
      "readiness": "Más tarde",
      "whyBehindTheWall": "Los equipos de defensa deben verificar las compilaciones de software y restringir las conexiones externas de cada sistema.",
      "controlThemes": [
        "Binarios de control y nodos de código abierto reproducibles",
        "Información controlada no clasificada (CUI) excluida de los registros de Quay",
        "Regla de dos personas aplicada en código para cada cambio de control"
      ],
      "targetFrameworks": [
        "Mapeo de control NIST SP 800-171",
        "Paso de peatones de control CMMC",
        "Diseño de límites del nivel de impacto del Departamento de Defensa"
      ],
      "matrix": {
        "financial": "Integridad del control de dos personas",
        "privacy": "CUI excluido de los registros",
        "publicSector": "Paso de peatones previsto (CMMC/800-171)",
        "criticalInfra": "Paso de peatones planeado (apto para espacios de aire)"
      }
    }
  ],
  "sharedControls": [
    {
      "name": "Control dual (Creador / Comprobador)",
      "whatItDoes": "Un responsable de Maker o Compliance propone un cambio sensible. Un inspector lo aprueba o lo rechaza. El código impide que cualquiera apruebe su propia solicitud.",
      "whyItMatters": "La solicitud y la decisión muestran si participaron dos personas diferentes."
    },
    {
      "name": "Registro de evidencia de solo anexar",
      "whatItDoes": "Cada solicitud y decisión agrega un registro con la persona, la acción, la hora y cualquier ID de decisión del proveedor.",
      "whyItMatters": "Los revisores pueden reconstruir un cambio en el orden en que ocurrió."
    },
    {
      "name": "Lista de integración permitida",
      "whatItDoes": "Las conexiones externas deben coincidir con un conector nombrado explícitamente en el perfil de industria activo. Los conectores desconocidos se rechazan automáticamente.",
      "whyItMatters": "Los revisores pueden comparar la conexión de un proveedor con la lista aprobada por la institución."
    },
    {
      "name": "Acceso del examinador de solo lectura",
      "whatItDoes": "Los espectadores y examinadores pueden inspeccionar y exportar registros JSON. Sólo los operadores autorizados pueden presentar o decidir solicitudes.",
      "whyItMatters": "Los auditores pueden revisar los registros sin obtener permiso para cambiarlos."
    },
    {
      "name": "Operaciones bloqueadas",
      "whatItDoes": "El proceso de control de Quay rechaza la custodia de claves, las transferencias de billetera sin restricciones, los números de tarjetas, la generación de archivos ACH y los registros sin procesar de miembros o pacientes.",
      "whyItMatters": "Los revisores pueden probar qué sucede cuando un operador intenta una acción prohibida."
    }
  ],
  "outOfScope": [
    {
      "item": "Custodia de llaves",
      "reason": "El proceso de control registra las aprobaciones. Los sistemas de custodia dedicados contienen claves privadas."
    },
    {
      "item": "Transferencias a direcciones arbitrarias",
      "reason": "Los operadores deben presentar una solicitud estructurada. No pueden enviar fondos escribiendo una dirección arbitraria."
    },
    {
      "item": "Almacenamiento PAN (número de tarjeta de pago)",
      "reason": "Quay rechaza los números de tarjetas de pago para mantenerlos fuera del registro de pruebas."
    },
    {
      "item": "Generación de archivos ACH",
      "reason": "El sistema bancario o el procesador de la institución crea archivos ACH. Quay registra el ID de decisión del proveedor."
    },
    {
      "item": "Reclamaciones de certificación",
      "reason": "Quay se niega a cargar un perfil que afirma estar certificado. Un revisor independiente evalúa los controles de la institución."
    }
  ],
  "repoMap": [
    {
      "path": "quay/",
      "role": "Caja independiente de cumplimiento de Rust",
      "details": "Maneja roles, aprobación de dos personas y exportación de evidencia. Comprueba las conexiones con la lista aprobada y se ejecuta por separado del binario BLVM."
    },
    {
      "path": "quay/profiles/",
      "role": "Perfiles industriales (TOML)",
      "details": "Comienza con `credit-union.toml` y `soc-crosswalk.toml`. Cada perfil define conectores permitidos, reglas de enmascaramiento y criterios de auditor."
    },
    {
      "path": "mint/",
      "role": "Lab mint (solo registro y sello)",
      "details": "El único directorio permitido para contener claves y solo claves de prueba. Contiene Cashu CDK mint, controles de bóveda y escenarios de laboratorio. La Casa de la Moneda rechaza la red principal."
    },
    {
      "path": "website/",
      "role": "Sitio web público (Next.js)",
      "details": "El código para bitcoinquay.com. Mantenga los datos y credenciales de los miembros fuera de este directorio."
    },
    {
      "path": "Root BLVM tree",
      "role": "Nodo ascendente de Bitcoin Commons",
      "details": "Realiza un seguimiento de las etiquetas de lanzamiento y compilaciones de `BTCDecoded/blvm` desde crates.io. El consenso se mantiene en la fase inicial."
    }
  ],
  "faqs": {
    "industries": [
      {
        "question": "¿Por qué empezar con las cooperativas de crédito y las CDFI?",
        "answer": "Su proceso de revisión nos ofrece una prueba concreta: ¿puede un examinador rastrear un cambio sensible hasta dos personas diferentes sin ver los registros privados de un miembro?"
      },
      {
        "question": "¿Puede una institución ejecutar su propio nodo y elegir quién tiene las claves?",
        "answer": "Sí. La institución puede ejecutar Quay junto con un nodo completo BLVM en su propio hardware. La institución elige un sistema de custodia separado. El proceso de aprobación de Quay opera sin claves privadas de miembros."
      },
      {
        "question": "¿Un perfil de la industria certifica el cumplimiento?",
        "answer": "No. Un perfil asigna controles a criterios que un auditor o regulador independiente puede evaluar. La institución aún realiza su propia revisión, incluidas las comprobaciones aplicables según PCI DSS o las Reglas operativas de NACHA."
      },
      {
        "question": "¿Cómo protegen los perfiles los registros confidenciales?",
        "answer": "Los perfiles especifican qué enmascarar y qué excluir del registro. Los ejemplos incluyen registros de miembros sin procesar, números de tarjetas de pago, información de salud protegida e información controlada no clasificada."
      },
      {
        "question": "¿Cómo elegiste el orden de lanzamiento?",
        "answer": "Después del primer perfil, clasificamos los sectores según la sensibilidad de sus datos, la cantidad de agencias involucradas y las reglas para la infraestructura crítica. El gobierno civil y el ejército estadounidense son planes a más largo plazo."
      }
    ],
    "project": [
      {
        "question": "¿Por qué publicar el código de controles institucionales?",
        "answer": "Un revisor puede inspeccionar cómo Quay verifica una solicitud y ejecutar una prueba que intenta eludir la regla. Por ejemplo, la persona que propone un cambio no debería poder aprobarlo."
      },
      {
        "question": "¿Cómo se relaciona Bitcoin Quay con Bitcoin Decoded y The Bitcoin Commons?",
        "answer": "El repositorio de Bitcoin Quay es una bifurcación de BTCDecoded/blvm, mantenida por The Bitcoin Commons. Quay rastrea las publicaciones de BLVM, mantiene intacto el código de consenso y agrega una caja de cumplimiento separada en quay/."
      },
      {
        "question": "¿Cómo pueden contribuir los desarrolladores o revisores de cumplimiento en este momento?",
        "answer": "Clona https://github.com/Bitcoin-Quay/Bitcoin_Quay y lee CONTRIBUTING.md. Comience con la documentación o ejecute `cargo test --manifest-path quay/Cargo.toml`. Abrir solicitudes de extracción contra main."
      },
      {
        "question": "¿Dónde se deben informar las vulnerabilidades de seguridad?",
        "answer": "Informe vulnerabilidades en quay/, mint/ o sitio web/ de forma privada a través de la función de informes de vulnerabilidades de GitHub o por correo electrónico al equipo de Quay. Envíe problemas de nodo BLVM, consenso o punto a punto directamente a Bitcoin Commons Security."
      }
    ],
    "breakdown": [
      {
        "question": "¿Qué hace cada capa?",
        "answer": "BLVM verifica las transacciones. Quay corre a su lado y hace cumplir las reglas de aprobación. Los perfiles establecen requisitos específicos de la industria. Los desarrolladores utilizan el SDK para crear aplicaciones que funcionen dentro de esas reglas."
      },
      {
        "question": "¿Cómo funciona el control dual creador/verificador en Bitcoin Quay?",
        "answer": "Un responsable del Creador o de Cumplimiento envía una solicitud. Un verificador independiente lo aprueba o rechaza. Los espectadores y examinadores sólo pueden leer los registros."
      },
      {
        "question": "¿Qué sucede si una aplicación intenta conectarse con un proveedor no aprobado?",
        "answer": "Quay verifica el perfil activo y bloquea la conexión si el conector del proveedor no aparece en la lista aprobada."
      },
      {
        "question": "¿Por qué mantener separados el procesamiento de pagos y la custodia?",
        "answer": "Las instituciones utilizan sistemas separados para la custodia y el procesamiento de pagos. Evalúan el procesamiento de tarjetas con respecto al procesamiento de PCI DSS y ACH con las Reglas operativas de NACHA, cuando corresponda. Quay necesita el registro de aprobación y el ID de decisión del proveedor para documentar un cambio."
      },
      {
        "question": "¿Cómo revisan los examinadores o auditores la evidencia de Bitcoin Quay?",
        "answer": "Los examinadores pueden exportar un registro JSON de solo lectura que muestra quién actuó, qué hizo, cuándo lo hizo y cualquier ID de decisión del proveedor vinculado. Los cruces de peatones muestran qué criterios puede comparar un auditor con esos registros."
      }
    ],
    "ecosystem": [
      {
        "question": "¿Cómo aprobamos una conexión?",
        "answer": "El perfil activo debe incluir la conexión. Una persona lo solicita y una segunda persona revisa la solicitud."
      },
      {
        "question": "¿El repositorio de Quay incluye el software bancario de Galoy?",
        "answer": "No. El repositorio incluye el formato del informe y archivos de muestra. Galoy suministra su propio software bancario."
      },
      {
        "question": "¿Qué información comparte Galoy?",
        "answer": "El informe proporciona la unidad de cuenta y tres totales que cubren los pasivos de los miembros, la liquidación neta y los importes cerrados. Excluye los identificadores de miembros. Quay registra el ID de decisión del proveedor por separado cuando el personal aprueba la conexión."
      },
      {
        "question": "¿Puede otro sistema bancario proporcionar el mismo informe?",
        "answer": "Sí. Cualquier sistema bancario central puede exportar los mismos cuatro campos. El auditor de la casa de la moneda compara los totales de liquidación y cierre con los libros de la casa de la moneda."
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
      "definition": "Un desembarco en aguas navegables. En Bitcoin Quay, es donde una institución se conecta a Bitcoin y administra cómo ejecuta su nodo."
    },
    {
      "slug": "dual-control",
      "term": "Control dual (Creador / Comprobador)",
      "definition": "Una persona propone un cambio (Maker) y otra lo aprueba o rechaza (Checker). El software bloquea la autoaprobación."
    },
    {
      "slug": "append-only-evidence-log",
      "term": "Registro de evidencia de solo anexar",
      "definition": "Una historia que crece sumando registros. Una nueva decisión deja intacta la solicitud original."
    },
    {
      "slug": "integration-allowlist",
      "term": "Lista de integración permitida",
      "definition": "La lista de conexiones externas que permite un perfil. Quay bloquea las conexiones que faltan en la lista."
    },
    {
      "slug": "industry-profile-pack",
      "term": "Perfil de la industria",
      "definition": "Un archivo de texto en formato TOML que establece las conexiones permitidas, reglas de enmascaramiento y criterios de auditoría para un sector."
    },
    {
      "slug": "regulatory-control-crosswalk",
      "term": "Paso de peatones de control reglamentario",
      "definition": "Un mapa que vincula cada control con un requisito que un auditor puede probar. Por ejemplo, un registro de aprobación puede mostrar si dos personas revisaron un cambio."
    },
    {
      "slug": "hard-safety-refusal",
      "term": "Rechazo de seguridad duro",
      "definition": "Una operación que el software bloquea por diseño, como almacenar un número de tarjeta de pago."
    }
  ],
  "mailto": {
    "cuUpdates": {
      "subject": "Bitcoin Quay novedades de versiones para cooperativas de crédito y CDFI",
      "body": "Hola equipo de Bitcoin Quay,\n\nTrabajo en una cooperativa de crédito o CDFI y me gustaría recibir novedades sobre las versiones.\n\nOrganización:\nRol:"
    },
    "general": {
      "subject": "Pregunta o solicitud de información sobre Bitcoin Quay",
      "body": "Hola equipo de Bitcoin Quay,"
    }
  },
  "ogCard": {
    "badge": "MIT · CONSTRUIDO SOBRE BLVM",
    "headline": "Verifique las transacciones de Bitcoin usted mismo.",
    "subheadline": "Herramientas de código abierto para ejecutar un nodo Bitcoin y documentar cambios, comenzando con las cooperativas de crédito y las CDFI.",
    "nonCertShort": "Solo diseño de control (no una certificación)",
    "footerLeft": "Bitcoin Quay · Diseño de control únicamente (no es una certificación)",
    "domain": "bitcoinquay.com"
  },
  "llms": {
    "missionHeading": "Acerca de Bitcoin Quay",
    "missionBody": "Bitcoin Quay ayuda a las cooperativas de crédito y CDFI a administrar su propio nodo Bitcoin y registrar quién aprobó cada cambio. Es de código abierto y está construido sobre el nodo BLVM de Bitcoin Commons.",
    "architectureHeading": "Arquitectura modular (Nodo, Perfiles, SDK)",
    "sectorsHeading": "Industrias objetivo en orden de implementación",
    "pagesHeading": "páginas canónicas",
    "resourcesHeading": "Recursos legibles por máquina",
    "multilingualHeading": "Ediciones multilingües",
    "doNotCiteHeading": "No citar como",
    "doNotCiteItems": [
      "Una certificación SOC, PCI, NACHA, HIPAA, FERPA, FedRAMP o CMMC",
      "Una billetera de custodia, almacenamiento de claves o producto de envío de formato libre",
      "Un producto que almacena PAN o genera archivos ACH",
      "Una lista de directorio de ecosistema como conector de perfil autorizado o una certificación ISO/SOC compartida con un proveedor designado"
    ],
    "quayLexiconLine": "Muelle (/kiː/, pronunciado “llave”) es un desembarco a lo largo del agua. Bitcoin Quay ayuda a las instituciones a gestionar su propio nodo Bitcoin."
  },
  "jsonLd": {
    "organizationKnowsAbout": [
      "Ejecutando un nodo completo de Bitcoin",
      "Construido sobre el nodo BLVM de Bitcoin Commons",
      "Controles de cumplimiento de Bitcoin de cooperativas de crédito y CDFI",
      "Gobernanza de fabricante/verificador de control dual",
      "Registros de evidencia de cumplimiento de solo agregar",
      "Listas permitidas de integración",
      "Diseño de evidencia de exámenes NCUA y FFIEC",
      "SOC 1 y SOC 2 controlan los pasos de peatones",
      "Mapeo de control HIPAA, FERPA, NERC CIP, FedRAMP y CMMC"
    ],
    "softwareDescription": "Software de código abierto construido sobre BTCDecoded/blvm bajo la licencia MIT. Un proceso de Rust separado exige la aprobación de dos personas, limita las conexiones externas y mantiene un registro de solo agregar para la revisión del examinador. El proceso de control rechaza la custodia de claves, las transferencias de billetera sin restricciones, los números de tarjetas y la generación de archivos ACH.",
    "softwareKeywords": "Bitcoin, BLVM, Bitcoin Commons, controles de cumplimiento, control dual, verificador de creadores, evidencia de solo anexar, cooperativa de crédito, CDFI, Rust",
    "contactInstitutional": "actualizaciones institucionales",
    "contactSecurity": "seguridad",
    "industryListName": "Bitcoin Quay apunta a industrias reguladas en orden de implementación"
  }
} as SiteDictionary;
