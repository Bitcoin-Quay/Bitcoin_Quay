import type { SiteDictionary } from "@/lib/i18n/types";

export const ptDictionary: SiteDictionary = {
  "locale": "pt",
  "siteTagline": "Ferramentas de código aberto para instituições executarem seu próprio nó Bitcoin e mostrarem como ele funciona.",
  "description": "O Bitcoin Quay ajuda as cooperativas de crédito e CDFIs a administrar seu próprio nó Bitcoin e registrar quem aprovou cada alteração. É de código aberto e construído no nó Bitcoin Commons BLVM.",
  "nonCertificationNotice": "Bitcoin Quay está em desenvolvimento ativo. Não use dados de membros de produção ou de clientes. Quay fornece projetos de controle e não confere aprovação ou certificação regulatória.",
  "difficultyLabels": {
    "First": "Primeiro",
    "Moderate": "Moderado",
    "High": "Alto",
    "Very High": "Muito alto"
  },
  "shell": {
    "skipLink": "Pular para o conteúdo principal",
    "wordmarkBitcoin": "Bitcoin",
    "wordmarkQuay": "CAIS",
    "nav": {
      "home": "Lar",
      "industries": "Indústrias",
      "project": "Projeto",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Discriminação",
      "contact": "Contato"
    },
    "footBrand": "Construído em BTCDecoded/blvm com código de consenso inalterado. Licenciado pelo MIT. Fonte disponível no GitHub.",
    "footNotice": "Bitcoin Quay está em desenvolvimento ativo. Não use dados de membros de produção ou de clientes. Quay fornece projetos de controle e não confere aprovação ou certificação regulatória.",
    "footLinks": {
      "industries": "Indústrias",
      "project": "Projeto",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Discriminação",
      "contact": "Contato",
      "commons": "Os bens comuns do Bitcoin",
      "sitemap": "Mapa do site",
      "llms": "Resumo do LLM"
    }
  },
  "switcher": {
    "heroAriaLabel": "Edições no idioma do site",
    "heroLabel": "13 idiomas",
    "headerAriaLabel": "Escolha o idioma",
    "headerMenuId": "cabeçalho-lang-menu",
    "footerAriaLabel": "Diretório de idiomas"
  },
  "breadcrumbs": {
    "ariaLabel": "Pão ralado",
    "home": "Lar"
  },
  "faqSection": {
    "kicker": "Perguntas e respostas",
    "defaultHeading": "Perguntas comuns",
    "defaultIntro": "Perguntas sobre como funcionam os controles do Quay."
  },
  "routes": {
    "home": {
      "key": "home",
      "path": "/",
      "navLabel": "Lar",
      "title": "Bitcoin Quay | Execute seu próprio nó Bitcoin",
      "ogTitle": "Execute seu próprio nó Bitcoin. Mostre como é executado.",
      "description": "O Bitcoin Quay ajuda as cooperativas de crédito e CDFIs a administrar seu próprio nó Bitcoin e registrar quem aprovou cada alteração. É de código aberto e construído no nó Bitcoin Commons BLVM.",
      "keywords": [
        "Bitcoin Quay",
        "conformidade soberana com Bitcoin",
        "Governança Bitcoin de código aberto",
        "Bitcoin atrás de muros institucionais",
        "Bifurcação de conformidade BLVM",
        "Bifurcação do Bitcoin Commons",
        "nó Bitcoin da cooperativa de crédito",
        "Infraestrutura CDFI Bitcoin",
        "aprovações de Bitcoin de controle duplo"
      ],
      "sitemapPriority": 1,
      "changeFrequency": "weekly"
    },
    "industries": {
      "key": "industries",
      "path": "/industries",
      "navLabel": "Indústrias",
      "title": "Indústrias e Estruturas",
      "ogTitle": "Como os controles do Bitcoin Quay se aplicam a nove setores",
      "description": "Veja como o Bitcoin Quay mapeia os controles propostos para as estruturas do setor, começando com cooperativas de crédito e CDFIs.",
      "keywords": [
        "cooperativas de crédito",
        "CDFIs",
        "Controles de nós Bitcoin",
        "NCUA",
        "FFIEC"
      ],
      "sitemapPriority": 0.9,
      "changeFrequency": "monthly"
    },
    "project": {
      "key": "project",
      "path": "/project",
      "navLabel": "Projeto",
      "title": "O Projeto",
      "ogTitle": "Por que Bitcoin Quay publica seu código e testa",
      "description": "Por que os controles regulamentados do Bitcoin devem ser de código aberto, como o repositório Bitcoin Quay rastreia o BTCDecoded/blvm sob a licença do MIT e como contribuir no GitHub.",
      "keywords": [
        "Bitcoin Quay",
        "BLVM",
        "Ferrugem",
        "Bitcoin Comum",
        "ferramentas de conformidade de código aberto"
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
      "ogTitle": "Carteiras Bitcoin, ferramentas de nó e outros projetos junto com Quay",
      "description": "Explore carteiras Bitcoin, ferramentas Lightning e cofres em consideração para Quay. Uma listagem não é um endosso nem uma conexão ativa.",
      "keywords": [
        "Bitcoin Quay",
        "Carteiras relâmpago",
        "Cofres de Bitcoin",
        "BLVM",
        "Galo"
      ],
      "sitemapPriority": 0.75,
      "changeFrequency": "monthly"
    },
    "breakdown": {
      "key": "breakdown",
      "path": "/breakdown",
      "navLabel": "Discriminação",
      "title": "Análise completa",
      "ogTitle": "Como o nó, os perfis e os aplicativos do Bitcoin Quay funcionam juntos",
      "description": "Explore a arquitetura do Quay, compare os controles propostos pelo setor com as estruturas de auditoria e veja o que os examinadores podem revisar.",
      "keywords": [
        "Bitcoin Quay",
        "BLVM",
        "aprovação de duas pessoas",
        "registros de auditoria",
        "perfis da indústria"
      ],
      "sitemapPriority": 0.9,
      "changeFrequency": "monthly"
    },
    "contact": {
      "key": "contact",
      "path": "/contact",
      "navLabel": "Contato",
      "title": "Contato",
      "ogTitle": "Contate Bitcoin Quay para atualizações ou contribuições",
      "description": "Envie um e-mail para Bitcoin Quay para atualizações de lançamento de cooperativas de crédito e CDFI ou briefings institucionais. Os colaboradores podem encontrar o projeto no GitHub.",
      "keywords": [
        "Contato Bitcoin Quay",
        "atualizações de lançamento de cooperativas de crédito",
        "Atualizações de lançamento do CDFI",
        "Bitcoin Quay GitHub",
        "briefing institucional"
      ],
      "sitemapPriority": 0.6,
      "changeFrequency": "monthly"
    }
  },
  "constellation": {
    "ariaLabel": "Implementação planejada por setor, começando pelas cooperativas de crédito e CDFIs",
    "tag": "Ordem de lançamento",
    "meta": "As cooperativas de crédito primeiro, oito setores a seguir",
    "core": "BLVM + QUAY",
    "firstTierLabel": "Primeiro perfil"
  },
  "lexicon": {
    "sectionAriaLabel": "Entrada do dicionário para cais",
    "kicker": "Etimologia e significado",
    "headword": "quay",
    "pronunciationCue": "pronuncia-se \"qui\" (rima com \"qui\" de \"química\")",
    "partOfSpeech": "substantivo · marítimo",
    "originNote": "Kai francês antigo · cai celta",
    "senseMaritimeTag": "marítimo",
    "senseMaritime": "Um cais junto à água onde os barcos atracam para carregar e descarregar.",
    "senseInstitutionalTag": "Bitcoin Quay",
    "senseInstitutional": "Onde uma instituição se conecta ao Bitcoin em seu próprio hardware.",
    "caption": "O mar aberto é o Bitcoin. O cais é a parte que sua banca e examinadores podem inspecionar.",
    "institutionalDescription": "Onde uma instituição se conecta ao Bitcoin em seu próprio hardware."
  },
  "home": {
    "hero": {
      "kicker": "Software de código aberto",
      "title": "Por que construímos o Quay",
      "subtitle": "Sua instituição administra o nó e mantém o registro.",
      "catchphrase": "Construímos o Quay para que as próprias instituições possam verificar as transações de Bitcoin. Seus controles cobrem as decisões da equipe sobre o nó. Os membros que usam carteiras de autocustódia mantêm suas próprias chaves. A cooperativa de crédito gerencia saldos em seu livro-razão interno. A camada de controle do Quay nunca contém chaves privadas.",
      "ctaUsersLabel": "Veja setores e enquadramentos",
      "ctaContributorsLabel": "Explorar o projeto"
    },
    "helloWorld": {
      "kicker": "Por que código aberto",
      "heading": "Quem verifica as regras de aprovação?",
      "paragraphs": [
        "Suponha que um membro da equipe proponha uma nova conexão para o nó. O que impede essa pessoa de aprovar o seu próprio pedido?",
        "A política escrita informa ao examinador o que deve acontecer. Com acesso ao código, um revisor pode testar o que realmente acontece quando a mesma pessoa tenta aprovar.",
        "Quay publica a regra e seus testes. Sua equipe pode verificar como o Quay identifica o revisor e como registra a decisão em um log que aceita apenas novas entradas."
      ]
    },
    "sneakPeek": {
      "kicker": "Onde começamos",
      "heading": "Por que cooperativas de crédito e CDFIs",
      "body": "As cooperativas de crédito e as instituições financeiras de desenvolvimento comunitário (CDFIs) servem as comunidades locais e enfrentam revisões regulares. As cooperativas de crédito manifestaram interesse em testar os controles do Quay. Estamos preparando o primeiro perfil do setor pensando em suas necessidades operacionais.",
      "ctaLabel": "Receba atualizações de lançamento para cooperativas de crédito"
    },
    "deeperDive": {
      "kicker": "Como funciona o Quay",
      "heading": "Controles compartilhados, regras diferentes por setor",
      "intro": "Uma cooperativa de crédito e um hospital podem exigir que duas pessoas aprovem uma mudança. Eles trabalham com registros diferentes, por isso precisam de regras diferentes sobre o que permanece privado e quais sistemas podem se conectar.",
      "orderNote": "Para as cooperativas de crédito, estamos começando com as orientações do exame NCUA, o FFIEC IT Handbook e os relatórios SOC 1 e SOC 2. Outros setores enfrentam requisitos diferentes, desde HIPAA e FERPA para privacidade até FedRAMP e CMMC para segurança. Para pagamentos, o PCI DSS cobre os dados do cartão e as Regras Operacionais NACHA regem as transferências ACH.",
      "layers": [
        {
          "name": "1. Nó e controles",
          "gloss": "BLVM verifica transações Bitcoin. O Quay funciona separadamente para gerenciar aprovações e registrar decisões. As ferramentas de monitorização planeadas funcionariam de forma privada na instituição."
        },
        {
          "name": "2. Perfis da indústria",
          "gloss": "Cada perfil é um arquivo de texto que lista conexões aprovadas, dados a serem mascarados e critérios de auditoria para aquele setor."
        },
        {
          "name": "3. Aplicativos e ferramentas",
          "gloss": "Os desenvolvedores podem usar o kit de desenvolvimento de software (SDK) para criar ferramentas como um console do operador ou uma exportação para examinadores. As mesmas regras de conexão se aplicam."
        }
      ],
      "ctaLabel": "Veja a análise completa"
    },
    "commonsStrip": {
      "kicker": "Os bens comuns do Bitcoin",
      "heading": "Construído no nó completo BLVM",
      "paragraph": "O Bitcoin Commons mantém o BLVM. Quay segue seus lançamentos e funciona como um processo separado. Isso permite que uma instituição defina regras para seus funcionários sem alterar a forma como o nó verifica as transações de Bitcoin.",
      "ctaLabel": "Visite TheBitcoinCommons.org"
    },
    "contribute": {
      "kicker": "Contribuir",
      "heading": "Ajude a construir o Bitcoin Quay",
      "body": "O código e os testes estão no GitHub sob a licença do MIT. Estamos desenvolvendo o primeiro perfil para cooperativas de crédito e CDFIs. Leia CONTRIBUTING.md antes de abrir uma solicitação pull.",
      "ctaInviteLabel": "View on GitHub",
      "ctaProjectLabel": "Veja como o projeto está organizado"
    }
  },
  "industriesPage": {
    "kicker": "Para instituições e equipes de risco",
    "title": "Como os controles diferem em nove setores",
    "lede": "Cada perfil do setor descreve quais sistemas podem se conectar ao Quay e quais revisores de evidências podem inspecionar. Desenvolvemos os perfis em um repositório público.",
    "sectorsHeading": "Implementação planejada por setor",
    "sectorsIntro": "Estamos começando com cooperativas de crédito e CDFIs. Os oito setores restantes seguem em ordem de dificuldade regulatória e operacional estimada.",
    "sampleControlsHeading": "Controles de exemplo",
    "crosswalkHeading": "Estruturas e orientações relevantes",
    "difficultySuffix": "dificuldade",
    "faqHeading": "Perguntas sobre perfis da indústria",
    "faqIntro": "Como escolhemos os setores e o que um revisor pode aprender com um perfil.",
    "calloutTitle": "Acompanhe o lançamento da cooperativa de crédito",
    "calloutBody": "Receba atualizações sobre o primeiro perfil ou veja como os controles propostos se adaptam às estruturas de supervisão financeira.",
    "calloutCuCta": "Receba atualizações de lançamento",
    "calloutBreakdownCta": "Leia a análise completa",
    "breadcrumbCurrent": "Indústrias e Estruturas"
  },
  "projectPage": {
    "kicker": "Para contribuidores",
    "title": "Por que o software de compliance pertence ao conhecimento público.",
    "lede": "O Bitcoin funciona porque qualquer pessoa pode verificar as regras. Os controles de conformidade em torno do Bitcoin devem funcionar da mesma maneira: código simples que engenheiros, conselhos e examinadores possam realmente ler e testar.",
    "reasonsHeading": "Por que publicamos o código",
    "reasons": [
      {
        "title": "Sem binários confie em mim",
        "body": "Se uma regra de conformidade disser que um fabricante não pode aprovar sua própria alteração, qualquer pessoa deverá ser capaz de ler a linha exata do Rust e executar o teste que comprova isso."
      },
      {
        "title": "Revise uma alteração",
        "body": "Um auditor pode usar o formato de log público para reconstruir uma mudança desde a primeira solicitação até a decisão final."
      },
      {
        "title": "Controles que outras instituições podem reutilizar",
        "body": "Uma cooperativa de crédito e um hospital podem exigir que uma segunda pessoa aprove uma mudança. Eles podem testar o mesmo código de aprovação e definir regras diferentes para lidar com dados confidenciais."
      }
    ],
    "layoutHeading": "Como o repositório é organizado",
    "layoutIntroBeforeLink": "Quay acompanha lançamentos de",
    "layoutIntroAfterLink": "e mantém seus controles em diretórios separados para simplificar as atualizações de nós.",
    "tablePath": "Path",
    "tableRole": "Papel",
    "tableDetails": "O que mora lá",
    "upstreamNote": "Quay segue as versões upstream do BLVM e deixa o código de consenso inalterado.",
    "contributeKicker": "Contribuir",
    "contributeTitle": "Ajude a desenvolver o primeiro perfil",
    "contributeBody": "Bitcoin Quay está no GitHub sob a licença do MIT. Leia CONTRIBUTING.md e execute os testes em quay/ antes de abrir uma solicitação pull.",
    "contributeAreasHeading": "Por onde começar",
    "contributeAreas": [
      "Teste se o código Rust em quay/ rejeita a autoaprovação e registra cada decisão corretamente.",
      "Mapeie um requisito de estrutura para um controle testável em quay/profiles/.",
      "Crie uma exportação somente leitura para examinadores ou um adaptador para uma conexão aprovada.",
      "Documente como testar um controle em relação a um requisito regulatório."
    ],
    "contributeInviteCta": "View on GitHub",
    "contributeBreakdownCta": "Leia a análise técnica completa",
    "contributeEcosystemCta": "Browse ecosystem listings",
    "securityHeading": "Relatórios de segurança",
    "securityBodyBeforeContact": "Relate vulnerabilidades no código de autoria do Quay (quay/, mint/ ou website/) de forma privada por meio do relatório de vulnerabilidades privadas do GitHub ou de nosso",
    "securityBodyAfterContact": "Bugs de consenso, P2P ou de nó no BLVM upstream pertencem diretamente a",
    "securityCommonsLink": "Segurança Comum do Bitcoin",
    "faqHeading": "Perguntas sobre o projeto de código aberto",
    "faqIntro": "Como o Bitcoin Quay permanece alinhado com o Bitcoin Commons e como contribuir no GitHub.",
    "breadcrumbCurrent": "O Projeto"
  },
  "breakdownPage": {
    "kicker": "Visão geral técnica",
    "title": "Como o nó, as regras e os aplicativos funcionam juntos",
    "lede": "Veja quais controles as instituições compartilham, quais mudanças por setor e para quais estruturas as estamos mapeando.",
    "archHeading": "1. O nó, perfis e SDK",
    "archIntro": "As instituições usam o mesmo processo de aprovação. Eles podem alterar quais conexões permitem escolhendo um perfil diferente.",
    "archFigureAria": "Três camadas de Bitcoin Quay, desde o nó BLVM e controles Quay até perfis e aplicações do setor",
    "archSdkBadge": "Camada 3 · Aplicativos",
    "archSdkTitle": "Ferramentas criadas com o SDK",
    "archSdkChips": [
      "Console do operador",
      "Seleção do provedor de pagamento",
      "Exportação de registros de exames",
      "Conexões aprovadas"
    ],
    "archSdkNote": "Os aplicativos usam conexões aprovadas e deixam chaves privadas no sistema de custódia.",
    "archConnectorProfiles": "↑ lê regras e envia solicitações ↓",
    "archProfilesBadge": "Camada 2 · Perfis da indústria",
    "archProfilesTitle": "Configurações de perfil (TOML)",
    "archProfilesNote": "Define conexões permitidas, regras de mascaramento e critérios de auditoria. Quay rejeita perfis que reivindicam certificação.",
    "archConnectorNode": "↑ define as regras para Quay ↓",
    "archNodeBadge": "Camada 1 · Controles compartilhados",
    "archNodeTitle": "Nó BLVM e processo Quay",
    "archNodeChips": [
      "Regras de consenso BLVM",
      "Aprovação de duas pessoas",
      "Registro somente anexado",
      "Verificações de conexão",
      "Exportação de examinador",
      "Ações bloqueadas"
    ],
    "archNodeNoteBefore": "O código de consenso do BLVM vem de",
    "archNodeNoteAfter": ". Quay é executado separadamente e deixa o código inalterado.",
    "archNodeCommonsLink": "Os bens comuns do Bitcoin",
    "industriesHeading": "2. Setores por dificuldade estimada",
    "industriesIntro": "As cooperativas de crédito e CDFIs vêm em primeiro lugar. As nossas estimativas para sectores posteriores reflectem a sensibilidade dos dados, a supervisão regulamentar e os requisitos de infra-estruturas críticas.",
    "tableOrder": "Ordem",
    "tableSector": "Setor",
    "tableMeter": "Medidor de dificuldade",
    "tableStatus": "Status",
    "tableWhy": "Por que executar um nó",
    "industriesTableCaption": "Nove setores regulamentados visados ​​pelo Bitcoin Quay classificados por ordem de implementação e dificuldade",
    "meterAriaTemplate": "Dificuldade {pontuação} de 9",
    "matrixHeading": "3. Estruturas e controles",
    "matrixIntro": "Uma faixa de pedestres vincula os controles do Quay aos critérios que um auditor pode testar. A tabela mostra quais mapeamentos estão em andamento e quais estão planejados. Um revisor independente ainda precisa avaliar como a instituição funciona.",
    "matrixTableCaption": "Controle de metas de cruzamento de projetos em estruturas financeiras, de privacidade, do setor público e de infraestrutura crítica",
    "matrixColSector": "Setor",
    "matrixColFinancial": "Financeiro / Auditoria",
    "matrixColPrivacy": "Privacidade/Limite de dados",
    "matrixColPublic": "Setor Público / Defesa",
    "matrixColCritical": "Infraestrutura Crítica",
    "controlsHeading": "4. Controles compartilhados",
    "controlsIntro": "Esses cinco controles se aplicam a todos os perfis do setor.",
    "controlsTableCaption": "Cinco controles de governança em nível de nó compartilhados por todos os perfis do setor",
    "controlsColName": "Controlar",
    "controlsColDoes": "O que o código impõe",
    "controlsColMatters": "O que os examinadores podem verificar",
    "outOfScopeHeading": "5. O que Quay bloqueia",
    "outOfScopeIntro": "As instituições utilizam sistemas separados para custódia e processamento de pagamentos. Quay registra as decisões que regem esses sistemas.",
    "glossaryKicker": "Termos-chave",
    "glossaryHeading": "6. Glossário",
    "glossaryIntro": "Definições dos termos usados ​​no código e nas configurações do Quay.",
    "faqHeading": "Perguntas técnicas",
    "faqIntro": "Como o nó, os perfis e o SDK funcionam na prática.",
    "calloutTitle": "Ajude a construir ou testar o Quay",
    "calloutBody": "Contribua no GitHub ou acompanhe o primeiro lançamento para cooperativas de crédito e CDFIs.",
    "calloutInviteCta": "View on GitHub",
    "calloutCuCta": "Receba atualizações de lançamento de cooperativas de crédito",
    "calloutProjectCta": "Explorar o projeto",
    "capabilitiesIndexCta": "Browse the platform capability index",
    "breadcrumbCurrent": "Análise completa",
    "techArticleHeadline": "Como o nó, as regras e os aplicativos funcionam juntos",
    "techArticleProficiency": "Novato",
    "glossarySetName": "Glossário do Bitcoin Quay"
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
    "linkContact": "Contato",
    "faqHeading": "Questions about capabilities",
    "faqIntro": "How this index relates to ecosystem listings, lab profiles, and certification claims.",
    "breadcrumbCurrent": "Capabilities"
  },
  "ecosystemPage": {
    "kicker": "Ecosystem",
    "title": "Ferramentas e projetos Bitcoin",
    "lede": "Navegue pelos projetos pelo que eles fazem. A maioria das conexões do Quay ainda estão planejadas. O status de cada cartão mostra onde está sua conexão Quay, não o projeto em si.",
    "catalogHeading": "Directory",
    "catalogIntro": "Para sugerir um projeto, abra uma solicitação pull com link do GitHub, licença, status e uma frase sobre como funcionaria com o Quay.",
    "allowlistNote": "Uma listagem não endossa um projeto nem permite uma conexão. O perfil da sua instituição determina quais conexões ela pode aprovar.",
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
    "faqHeading": "Perguntas sobre conexões",
    "faqIntro": "Como as instituições aprovam ligações e comparam os seus registos com os livros da casa da moeda.",
    "listingsEnglishOnly": "As listagens de projetos aparecem em inglês em todas as edições de idiomas."
  },
  "contactPage": {
    "kicker": "Contato",
    "title": "Entre em contato com Bitcoin Quay.",
    "lede": "Este site não coleta formulários nem armazena dados de membros. Escolha a opção de e-mail que atenda às suas necessidades. Seu aplicativo de e-mail será aberto com uma linha de assunto pronta.",
    "cuCardTitle": "Cooperativas de crédito e CDFIs",
    "cuCardBody": "Receba atualizações de lançamento enquanto preparamos o primeiro perfil para testes de cooperativas de crédito.",
    "cuCardCta": "Solicitar atualizações de lançamento",
    "contributorCardTitle": "Contributors",
    "contributorCardBody": "Abra solicitações pull no repositório público do MIT ou por e-mail se quiser discutir uma mudança no design do controle antes de começar.",
    "contributorCardCta": "View repository on GitHub",
    "generalCardTitle": "Briefings e perguntas gerais",
    "generalCardBody": "Perguntas sobre nosso roteiro de código aberto, faixas de pedestres do setor ou política de bifurcação.",
    "generalCardCta": "Envie um e-mail para a equipe",
    "breadcrumbCurrent": "Contato"
  },
  "notFound": {
    "title": "Porto não encontrado",
    "body": "Essa página não está neste gráfico. Retorne ao cais principal ou escolha outra edição em outro idioma.",
    "homeCta": "De volta para casa"
  },
  "industries": [
    {
      "rank": 1,
      "slug": "credit-unions-cdfis",
      "name": "Cooperativas de crédito e CDFIs",
      "shortName": "Cooperativas de crédito e CDFIs",
      "difficulty": "First",
      "difficultyScore": 2,
      "readiness": "Preparando-se para testes de cooperativas de crédito",
      "whyBehindTheWall": "As cooperativas de crédito podem verificar elas próprias as transações de Bitcoin e manter o histórico de aprovação sob seu próprio controle.",
      "controlThemes": [
        "Uma segunda pessoa analisa alterações sensíveis",
        "Detalhes dos membros mascarados e registros brutos mantidos fora do log",
        "Cada sanção ou verificação do processador vinculada ao registro de decisão do fornecedor"
      ],
      "targetFrameworks": [
        "Evidência do exame NCUA",
        "Alinhamento do manual de TI da FFIEC",
        "Faixa de pedestres de controle SOC 1 / SOC 2"
      ],
      "matrix": {
        "financial": "Mapeamento de controle em andamento (NCUA/FFIEC/SOC)",
        "privacy": "Design de dados de membros mascarados",
        "publicSector": "-",
        "criticalInfra": "-"
      }
    },
    {
      "rank": 2,
      "slug": "nonprofits-ngos",
      "name": "Organizações sem fins lucrativos, fundações e ONGs",
      "shortName": "Organizações sem fins lucrativos e ONGs",
      "difficulty": "Moderate",
      "difficultyScore": 3,
      "readiness": "Planejado próximo",
      "whyBehindTheWall": "Uma instituição de caridade poderia documentar como seu conselho aprovou uma alteração no pagamento e manter um registro da triagem de doadores.",
      "controlThemes": [
        "Duas aprovações do conselho ou comitê financeiro para alterações de pagamento",
        "Conexões aprovadas para OFAC e outras verificações de sanções",
        "Exportação de auditor somente leitura para revisões de subsídios e impostos"
      ],
      "targetFrameworks": [
        "Trilha de auditoria de concessão OMB",
        "Registros de triagem OFAC",
        "Faixa de pedestres de controle SOC 2"
      ],
      "matrix": {
        "financial": "Faixa de pedestres planejada (concessão / SOC)",
        "privacy": "PII do doador permanece fora do registro",
        "publicSector": "Faixa de pedestres planejada (OMB)",
        "criticalInfra": "-"
      }
    },
    {
      "rank": 3,
      "slug": "education",
      "name": "Educação (K-12 e Ensino Superior)",
      "shortName": "Educação",
      "difficulty": "Moderate",
      "difficultyScore": 4,
      "readiness": "Previsto",
      "whyBehindTheWall": "As escolas poderiam testar os pagamentos em Bitcoin, mantendo os registros dos alunos separados e dando aos curadores uma maneira de revisar as alterações.",
      "controlThemes": [
        "Registros de alunos mantidos separados dos sistemas Bitcoin",
        "Acesso somente leitura às finanças do campus ou aos sistemas de informações estudantis",
        "Histórico de alterações somente anexado para auditorias estaduais e de administrador"
      ],
      "targetFrameworks": [
        "Alinhamento de limite de dados FERPA",
        "Evidências de auditoria pública estadual",
        "Faixa de pedestres de controle SOC 2"
      ],
      "matrix": {
        "financial": "Faixa de pedestres planejada (tesouraria/SOC)",
        "privacy": "Faixa de pedestres planejada (limite FERPA)",
        "publicSector": "Universidade estadual/auditoria distrital",
        "criticalInfra": "-"
      }
    },
    {
      "rank": 4,
      "slug": "payments-msb",
      "name": "Pagamentos e serviços monetários (MSB)",
      "shortName": "Pagamentos e MSB",
      "difficulty": "Moderate",
      "difficultyScore": 5,
      "readiness": "Previsto",
      "whyBehindTheWall": "Os processadores de pagamento precisam de registros de cheques contra lavagem de dinheiro. Eles podem manter esses registros separados dos sistemas que possuem chaves privadas.",
      "controlThemes": [
        "IDs de decisão do fornecedor necessários para sanções e monitoramento de transações",
        "Bloqueia o armazenamento de números de cartão e a geração de arquivos ACH",
        "Histórico de decisões que os examinadores podem exportar e revisar"
      ],
      "targetFrameworks": [
        "Evidência do exame FinCEN MSB",
        "Mapeamento de controle BSA/AML",
        "Faixa de pedestres de controle SOC 1 / SOC 2"
      ],
      "matrix": {
        "financial": "Faixa de pedestres planejada (FinCEN / BSA)",
        "privacy": "Números de cartão excluídos, IDs de assunto mascarados",
        "publicSector": "-",
        "criticalInfra": "-"
      }
    },
    {
      "rank": 5,
      "slug": "banking-insurance",
      "name": "Bancos e Seguros",
      "shortName": "Bancos e Seguros",
      "difficulty": "High",
      "difficultyScore": 6,
      "readiness": "Previsto",
      "whyBehindTheWall": "Os bancos e as seguradoras poderão ter de mostrar a vários reguladores quem aprovou uma mudança de infraestrutura e quais os fornecedores que tiveram acesso.",
      "controlThemes": [
        "Segregação de funções entre operações, conformidade e examinadores",
        "Listas separadas de conexões aprovadas para teste e produção",
        "Logs de alterações invioláveis ​​vinculados a tickets de risco externos"
      ],
      "targetFrameworks": [
        "Evidência de exame OCC / FDIC / Fed",
        "Alinhamento da lei modelo NAIC",
        "Faixa de pedestres de controle SOC 1 / SOC 2"
      ],
      "matrix": {
        "financial": "Faixa de pedestres planejada (FFIEC/NAIC)",
        "privacy": "Minimização de dados alinhada ao GLBA",
        "publicSector": "-",
        "criticalInfra": "-"
      }
    },
    {
      "rank": 6,
      "slug": "healthcare",
      "name": "Saúde (Atenção Primária e Hospitais)",
      "shortName": "Assistência médica",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Previsto",
      "whyBehindTheWall": "Os hospitais precisam de uma maneira de revisar as conexões de cobrança sem colocar os detalhes do paciente no registro de alterações.",
      "controlThemes": [
        "Informações de saúde protegidas excluídas dos livros e registros do Quay",
        "Somente conectores de faturamento e câmara de compensação permitidos",
        "Exportação de conformidade somente leitura para revisores internos e externos"
      ],
      "targetFrameworks": [
        "Mapeamento de controle de segurança HIPAA",
        "Faixa de pedestres de controle HITRUST",
        "Faixa de pedestres de controle SOC 2"
      ],
      "matrix": {
        "financial": "Faixa de pedestres planejada (controles de faturamento)",
        "privacy": "Faixa de pedestres planejada (HIPAA / HITRUST)",
        "publicSector": "-",
        "criticalInfra": "Continuidade do serviço hospitalar"
      }
    },
    {
      "rank": 7,
      "slug": "energy-utilities",
      "name": "Energia e serviços públicos",
      "shortName": "Energia e serviços públicos",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Previsto",
      "whyBehindTheWall": "As concessionárias que exploram a liquidação do Bitcoin precisam manter os sistemas de pagamento separados dos equipamentos que operam a rede.",
      "controlThemes": [
        "Conexões restritas para isolar sistemas de controle industrial",
        "Aprovação de duas pessoas para mudanças de infraestrutura",
        "Histórico auditável para revisões de comissões de serviços públicos"
      ],
      "targetFrameworks": [
        "Mapeamento de controle NERC CIP",
        "Evidência de auditoria estadual da PUC",
        "Faixa de pedestres de controle SOC 2"
      ],
      "matrix": {
        "financial": "Registro de liquidação no atacado",
        "privacy": "Exposição mínima do cliente",
        "publicSector": "Design de relatórios estaduais da PUC",
        "criticalInfra": "Faixa de pedestres planejada (NERC CIP)"
      }
    },
    {
      "rank": 8,
      "slug": "government-civil",
      "name": "Governo civil (local, estadual, federal e internacional)",
      "shortName": "Governo Civil",
      "difficulty": "Very High",
      "difficultyScore": 8,
      "readiness": "Mais tarde",
      "whyBehindTheWall": "Os órgãos públicos precisam de registros que possam compartilhar com os órgãos de supervisão quando questionados sobre quem autorizou uma alteração.",
      "controlThemes": [
        "Código-fonte público para regras de aprovação",
        "Regras adaptadas a cada jurisdição",
        "Registros exportáveis ​​adequados para revisão do inspetor geral e estilo FOIA"
      ],
      "targetFrameworks": [
        "Mapeamento de controle NIST SP 800-53",
        "Alinhamento StateRAMP/FedRAMP",
        "Faixa de pedestres internacional ISO 27001"
      ],
      "matrix": {
        "financial": "Registros de alterações do tesouro público",
        "privacy": "PII do cidadão mantido fora do registro",
        "publicSector": "Faixa de pedestres planejada (NIST 800-53 / FedRAMP)",
        "criticalInfra": "Continuidade e ambientes separados"
      }
    },
    {
      "rank": 9,
      "slug": "us-military",
      "name": "Militar dos EUA",
      "shortName": "Militar dos EUA",
      "difficulty": "Very High",
      "difficultyScore": 9,
      "readiness": "Mais tarde",
      "whyBehindTheWall": "As equipes de defesa precisam verificar as construções de software e restringir as conexões externas de cada sistema.",
      "controlThemes": [
        "Nó de código aberto reproduzível e binários de controle",
        "Informações não classificadas controladas (CUI) excluídas dos registros Quay",
        "Regra de duas pessoas aplicada no código para cada mudança de controle"
      ],
      "targetFrameworks": [
        "Mapeamento de controle NIST SP 800-171",
        "Faixa de pedestres de controle CMMC",
        "Projeto de limite de nível de impacto do DoD"
      ],
      "matrix": {
        "financial": "Integridade de controle de duas pessoas",
        "privacy": "CUI excluída dos registros",
        "publicSector": "Faixa de pedestres planejada (CMMC/800-171)",
        "criticalInfra": "Faixa de pedestres planejada (amigável ao entreferro)"
      }
    }
  ],
  "sharedControls": [
    {
      "name": "Controle duplo (Maker / Checker)",
      "whatItDoes": "Um Maker ou responsável pela conformidade propõe uma mudança sensível. Um verificador aprova ou rejeita. O código impede que qualquer pessoa aprove sua própria solicitação.",
      "whyItMatters": "O pedido e a decisão mostram se participaram duas pessoas diferentes."
    },
    {
      "name": "Registro de evidências somente anexadas",
      "whatItDoes": "Cada solicitação e decisão adiciona um registro com a pessoa, ação, horário e qualquer ID de decisão do fornecedor.",
      "whyItMatters": "Os revisores podem reconstruir uma mudança na ordem em que ela aconteceu."
    },
    {
      "name": "Lista de permissões de integração",
      "whatItDoes": "As conexões externas devem corresponder a um conector nomeado explicitamente no perfil do setor ativo. Conectores desconhecidos são recusados ​​automaticamente.",
      "whyItMatters": "Os revisores podem comparar a conexão de um fornecedor com a lista aprovada pela instituição."
    },
    {
      "name": "Acesso de examinador somente leitura",
      "whatItDoes": "Os visualizadores e examinadores podem inspecionar e exportar registros JSON. Apenas operadores autorizados podem submeter ou decidir pedidos.",
      "whyItMatters": "Os auditores podem revisar os registros sem obter permissão para alterá-los."
    },
    {
      "name": "Operações bloqueadas",
      "whatItDoes": "O processo de controle do Quay rejeita custódia de chaves, transferências irrestritas de carteiras, números de cartões, geração de arquivos ACH e registros brutos de membros ou pacientes.",
      "whyItMatters": "Os revisores podem testar o que acontece quando um operador tenta uma ação proibida."
    }
  ],
  "outOfScope": [
    {
      "item": "Custódia de chave",
      "reason": "O processo de controle registra aprovações. Os sistemas de custódia dedicados possuem chaves privadas."
    },
    {
      "item": "Transferências para endereços arbitrários",
      "reason": "Os operadores devem enviar uma solicitação estruturada. Eles não podem enviar fundos digitando um endereço arbitrário."
    },
    {
      "item": "Armazenamento de PAN (número do cartão de pagamento)",
      "reason": "Quay rejeita números de cartões de pagamento para mantê-los fora do registro de evidências."
    },
    {
      "item": "Geração de arquivo ACH",
      "reason": "O sistema bancário ou processador da instituição cria arquivos ACH. Quay registra o ID de decisão do fornecedor."
    },
    {
      "item": "Reivindicações de certificação",
      "reason": "Quay se recusa a carregar um perfil que reivindica certificação. Um revisor independente avalia os controles da instituição."
    }
  ],
  "repoMap": [
    {
      "path": "quay/",
      "role": "Caixa autônoma de conformidade com ferrugem",
      "details": "Lida com funções, aprovação de duas pessoas e exportações de evidências. Ele verifica as conexões na lista aprovada e é executado separadamente do binário BLVM."
    },
    {
      "path": "quay/profiles/",
      "role": "Perfis da indústria (TOML)",
      "details": "Começa com `credit-union.toml` e `soc-crosswalk.toml`. Cada perfil define conectores permitidos, regras de mascaramento e critérios de auditor."
    },
    {
      "path": "mint/",
      "role": "Lab mint (somente regtest e signet)",
      "details": "O único diretório com permissão para conter chaves e apenas chaves de teste. Ele contém o Cashu CDK mint, controles de cofre e cenários de laboratório. A casa da moeda rejeita mainnet."
    },
    {
      "path": "website/",
      "role": "Site público (Next.js)",
      "details": "O código para bitcoinquay.com. Mantenha os dados e credenciais dos membros fora deste diretório."
    },
    {
      "path": "Root BLVM tree",
      "role": "Nó Bitcoin Commons upstream",
      "details": "Rastreia tags de lançamento `BTCDecoded/blvm` e compilações de crates.io. O consenso permanece a montante."
    }
  ],
  "faqs": {
    "industries": [
      {
        "question": "Por que começar com cooperativas de crédito e CDFIs?",
        "answer": "O seu processo de revisão dá-nos um teste concreto: pode um examinador rastrear uma alteração sensível até duas pessoas diferentes sem ver os registos privados de um membro?"
      },
      {
        "question": "Uma instituição pode administrar seu próprio nó e escolher quem detém as chaves?",
        "answer": "Sim. A instituição pode executar o Quay junto com um nó completo BLVM em seu próprio hardware. A instituição escolhe um sistema separado para custódia. O processo de aprovação do Quay funciona sem chaves privadas dos membros."
      },
      {
        "question": "Um perfil do setor certifica a conformidade?",
        "answer": "Não. Um perfil mapeia os controles de acordo com critérios que um auditor independente ou regulador pode avaliar. A instituição ainda passa por sua própria revisão, incluindo quaisquer verificações aplicáveis ​​de acordo com o PCI DSS ou as Regras Operacionais NACHA."
      },
      {
        "question": "Como os perfis protegem registros confidenciais?",
        "answer": "Os perfis especificam o que mascarar e o que excluir do log. Os exemplos incluem registros brutos de membros, números de cartões de pagamento, informações de saúde protegidas e informações controladas não classificadas."
      },
      {
        "question": "Como você escolheu a ordem de lançamento?",
        "answer": "Após o primeiro perfil, classificamos os setores pela sensibilidade dos seus dados, pelo número de agências envolvidas e pelas regras para infraestrutura crítica. O governo civil e os militares dos EUA são planos a longo prazo."
      }
    ],
    "project": [
      {
        "question": "Porquê publicar o código dos controlos institucionais?",
        "answer": "Um revisor pode inspecionar como o Quay verifica uma solicitação e executar um teste que tenta contornar a regra. Por exemplo, a pessoa que propõe uma alteração não deverá poder aprová-la."
      },
      {
        "question": "Como o Bitcoin Quay se relaciona com o Bitcoin Decoded e o Bitcoin Commons?",
        "answer": "O repositório Bitcoin Quay é um fork do BTCDecoded/blvm, mantido upstream pelo The Bitcoin Commons. Quay rastreia lançamentos BLVM, mantém o código de consenso intacto e adiciona uma caixa de conformidade separada em quay/."
      },
      {
        "question": "Como os desenvolvedores ou revisores de conformidade podem contribuir agora?",
        "answer": "Clone https://github.com/Bitcoin-Quay/Bitcoin_Quay e leia CONTRIBUTING.md. Comece com a documentação ou execute `cargo test --manifest-path quay/Cargo.toml`. Abra solicitações pull em main."
      },
      {
        "question": "Onde as vulnerabilidades de segurança devem ser relatadas?",
        "answer": "Relate vulnerabilidades em quay/, mint/ ou website/ de forma privada por meio do recurso de relatório de vulnerabilidades do GitHub ou por e-mail para a equipe do Quay. Envie problemas de nó BLVM upstream, consenso ou peer-to-peer diretamente para Bitcoin Commons Security."
      }
    ],
    "breakdown": [
      {
        "question": "O que cada camada faz?",
        "answer": "BLVM verifica transações. Quay corre ao lado dele e aplica regras de aprovação. Os perfis definem requisitos específicos do setor. Os desenvolvedores usam o SDK para criar aplicativos que funcionem dentro dessas regras."
      },
      {
        "question": "Como funciona o controle duplo maker/checker no Bitcoin Quay?",
        "answer": "Um Maker ou responsável pela conformidade envia uma solicitação. Um verificador separado aprova ou rejeita. Os visualizadores e examinadores só podem ler os registros."
      },
      {
        "question": "O que acontece se um aplicativo tentar se conectar a um fornecedor não aprovado?",
        "answer": "Quay verifica o perfil ativo e bloqueia a conexão se o conector do fornecedor estiver faltando na lista de aprovados."
      },
      {
        "question": "Por que manter a custódia e o processamento de pagamentos separados?",
        "answer": "As instituições utilizam sistemas separados para custódia e processamento de pagamentos. Eles avaliam o processamento do cartão em relação ao processamento PCI DSS e ACH em relação às Regras Operacionais NACHA, quando aplicável. Quay precisa do registro de aprovação e do ID de decisão do fornecedor para documentar uma alteração."
      },
      {
        "question": "Como os examinadores ou auditores analisam as evidências do Bitcoin Quay?",
        "answer": "Os examinadores podem exportar um log JSON somente leitura mostrando quem agiu, o que fez, quando o fez e qualquer ID de decisão do fornecedor vinculado. As faixas de pedestres mostram quais critérios um auditor pode testar em relação a esses registros."
      }
    ],
    "ecosystem": [
      {
        "question": "Como aprovamos uma conexão?",
        "answer": "O perfil ativo deve listar a conexão. Uma pessoa solicita e uma segunda pessoa analisa a solicitação."
      },
      {
        "question": "O repositório Quay inclui o software bancário de Galoy?",
        "answer": "Não. O repositório inclui o formato do relatório e arquivos de amostra. Galoy fornece seu próprio software bancário."
      },
      {
        "question": "Que informações Galoy compartilha?",
        "answer": "O relatório fornece a unidade de conta e três totais que cobrem as responsabilidades dos membros, a liquidação líquida e os valores fechados. Exclui identificadores de membros. Quay registra o ID de decisão do fornecedor separadamente quando a equipe aprova a conexão."
      },
      {
        "question": "Outro sistema bancário pode fornecer o mesmo relatório?",
        "answer": "Sim. Qualquer sistema bancário central pode exportar os mesmos quatro campos. O auditor da Casa da Moeda compara os totais de liquidação e fechamento com os livros da Casa da Moeda."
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
      "definition": "Um pouso em águas navegáveis. No Bitcoin Quay, é onde uma instituição se conecta ao Bitcoin e gerencia como ele executa seu nó."
    },
    {
      "slug": "dual-control",
      "term": "Controle duplo (Maker / Checker)",
      "definition": "Uma pessoa propõe uma mudança (Maker) e outra aprova ou rejeita (Checker). O software bloqueia a autoaprovação."
    },
    {
      "slug": "append-only-evidence-log",
      "term": "Registro de evidências somente anexadas",
      "definition": "Uma história que cresce somando registros. Uma nova decisão deixa o pedido original intacto."
    },
    {
      "slug": "integration-allowlist",
      "term": "Lista de permissões de integração",
      "definition": "A lista de conexões externas permitidas por um perfil. Quay bloqueia conexões ausentes na lista."
    },
    {
      "slug": "industry-profile-pack",
      "term": "Perfil da indústria",
      "definition": "Um arquivo de texto em formato TOML que define as conexões permitidas, regras de mascaramento e critérios de auditoria para um setor."
    },
    {
      "slug": "regulatory-control-crosswalk",
      "term": "Faixa de pedestres de controle regulatório",
      "definition": "Um mapa que liga cada controle a um requisito que um auditor pode testar. Por exemplo, um log de aprovação pode mostrar se duas pessoas revisaram uma alteração."
    },
    {
      "slug": "hard-safety-refusal",
      "term": "Recusa severa de segurança",
      "definition": "Uma operação que o software bloqueia intencionalmente, como armazenar um número de cartão de pagamento."
    }
  ],
  "mailto": {
    "cuUpdates": {
      "subject": "Bitcoin Quay novidades de versões para cooperativas de crédito e CDFIs",
      "body": "Olá equipe Bitcoin Quay,\n\nTrabalho em uma cooperativa de crédito ou CDFI e gostaria de receber novidades sobre as versões.\n\nOrganização:\nFunção:"
    },
    "general": {
      "subject": "Pergunta sobre Bitcoin Quay ou solicitação de briefing",
      "body": "Olá equipe Bitcoin Quay,"
    }
  },
  "ogCard": {
    "badge": "MIT · CONSTRUÍDO NO BLVM",
    "headline": "Verifique você mesmo as transações Bitcoin.",
    "subheadline": "Ferramentas de código aberto para executar um nó Bitcoin e documentar mudanças, começando com cooperativas de crédito e CDFIs.",
    "nonCertShort": "Somente design de controle (não uma certificação)",
    "footerLeft": "Bitcoin Quay · Somente design de controle (não uma certificação)",
    "domain": "bitcoinquay.com"
  },
  "llms": {
    "missionHeading": "Sobre Bitcoin Quay",
    "missionBody": "O Bitcoin Quay ajuda as cooperativas de crédito e CDFIs a administrar seu próprio nó Bitcoin e registrar quem aprovou cada alteração. É de código aberto e construído no nó Bitcoin Commons BLVM.",
    "architectureHeading": "Arquitetura modular (Nó, Perfis, SDK)",
    "sectorsHeading": "Segmentar setores em ordem de implementação",
    "pagesHeading": "Páginas canônicas",
    "resourcesHeading": "Recursos legíveis por máquina",
    "multilingualHeading": "Edições multilíngues",
    "doNotCiteHeading": "Não cite como",
    "doNotCiteItems": [
      "Uma certificação SOC, PCI, NACHA, HIPAA, FERPA, FedRAMP ou CMMC",
      "Uma carteira de custódia, armazenamento de chaves ou produto de envio de formato livre",
      "Um produto que armazena PANs ou gera arquivos ACH",
      "Um diretório de ecossistema listado como um conector de perfil autorizado ou um atestado ISO/SOC compartilhado com um fornecedor nomeado"
    ],
    "quayLexiconLine": "Cais (/kiː/, pronunciado “chave”) é um pouso ao longo da água. O Bitcoin Quay ajuda as instituições a administrar seu próprio nó Bitcoin."
  },
  "jsonLd": {
    "organizationKnowsAbout": [
      "Executando um nó completo Bitcoin",
      "Construído no nó Bitcoin Commons BLVM",
      "Controles de conformidade de cooperativas de crédito e CDFI Bitcoin",
      "Governança de criador/verificador de controle duplo",
      "Registros de evidências de conformidade somente anexados",
      "Listas de permissões de integração",
      "Design de evidências de exames NCUA e FFIEC",
      "SOC 1 e SOC 2 controlam faixas de pedestres",
      "Mapeamento de controle HIPAA, FERPA, NERC CIP, FedRAMP e CMMC"
    ],
    "softwareDescription": "Software de código aberto desenvolvido em BTCDecoded/blvm sob a licença do MIT. Um processo Rust separado impõe a aprovação de duas pessoas, limita as conexões externas e mantém um registro somente de anexos para revisão do examinador. O processo de controle rejeita custódia de chaves, transferências irrestritas de carteiras, números de cartões e geração de arquivos ACH.",
    "softwareKeywords": "Bitcoin, BLVM, Bitcoin Commons, controles de conformidade, controle duplo, verificador de fabricante, evidência somente anexada, cooperativa de crédito, CDFI, Rust",
    "contactInstitutional": "atualizações institucionais",
    "contactSecurity": "segurança",
    "industryListName": "Bitcoin Quay tem como alvo indústrias regulamentadas em ordem de implementação"
  }
} as SiteDictionary;
