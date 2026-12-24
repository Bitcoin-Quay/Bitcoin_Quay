import type { SiteDictionary } from "@/lib/i18n/types";

export const ruDictionary: SiteDictionary = {
  "locale": "ru",
  "siteTagline": "Инструменты с открытым исходным кодом, позволяющие учреждениям запускать собственный биткойн-нод и показывать, как он работает.",
  "description": "Bitcoin Quay помогает кредитным союзам и CDFI управлять собственными биткойн-узлами и регистрировать, кто одобрил каждое изменение. Он имеет открытый исходный код и построен на узле Bitcoin Commons BLVM.",
  "nonCertificationNotice": "Bitcoin Quay находится в стадии активной разработки. Не используйте данные участников производства или клиентов. Компания Quay предоставляет проекты средств управления и не предоставляет одобрения или сертификации регулирующих органов.",
  "difficultyLabels": {
    "First": "Первый",
    "Moderate": "Умеренный",
    "High": "Высокий",
    "Very High": "Очень высокий"
  },
  "shell": {
    "skipLink": "Перейти к основному содержанию",
    "wordmarkBitcoin": "БИТКОИН",
    "wordmarkQuay": "НАБЕРЕЖНАЯ",
    "nav": {
      "home": "Главная",
      "industries": "Отрасли",
      "project": "Проект",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Разбивка",
      "contact": "Контакт"
    },
    "footBrand": "Построен на BTCDecoded/blvm с неизмененным консенсусным кодом. Лицензия MIT. Исходный код доступен на GitHub.",
    "footNotice": "Bitcoin Quay находится в стадии активной разработки. Не используйте данные участников производства или клиентов. Компания Quay предоставляет проекты средств управления и не предоставляет одобрения или сертификации регулирующих органов.",
    "footLinks": {
      "industries": "Отрасли",
      "project": "Проект",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Разбивка",
      "contact": "Контакт",
      "commons": "Биткойн Коммонс",
      "sitemap": "Карта сайта",
      "llms": "Краткое описание LLM"
    }
  },
  "switcher": {
    "heroAriaLabel": "Языковые версии сайта",
    "heroLabel": "13 языков",
    "headerAriaLabel": "Выберите язык",
    "headerMenuId": "заголовок-язык-меню",
    "footerAriaLabel": "Языковой каталог"
  },
  "breadcrumbs": {
    "ariaLabel": "хлебные крошки",
    "home": "Главная"
  },
  "faqSection": {
    "kicker": "Вопросы и ответы",
    "defaultHeading": "Общие вопросы",
    "defaultIntro": "Вопросы о том, как работают элементы управления Quay."
  },
  "routes": {
    "home": {
      "key": "home",
      "path": "/",
      "navLabel": "Главная",
      "title": "Bitcoin Quay | Запустите свой собственный биткойн-узел",
      "ogTitle": "Запустите свой собственный биткойн-узел. Покажите, как это работает.",
      "description": "Bitcoin Quay помогает кредитным союзам и CDFI управлять собственными биткойн-узлами и регистрировать, кто одобрил каждое изменение. Он имеет открытый исходный код и построен на узле Bitcoin Commons BLVM.",
      "keywords": [
        "Bitcoin Quay",
        "суверенное соответствие биткойнам",
        "управление биткойнами с открытым исходным кодом",
        "Биткойн за институциональными стенами",
        "Вилка соответствия BLVM",
        "Форк Bitcoin Commons",
        "Биткойн-узел кредитного союза",
        "CDFI Биткойн-инфраструктура",
        "одобрения биткойнов с двойным контролем"
      ],
      "sitemapPriority": 1,
      "changeFrequency": "weekly"
    },
    "industries": {
      "key": "industries",
      "path": "/industries",
      "navLabel": "Отрасли",
      "title": "Отрасли и структуры",
      "ogTitle": "Как контроль Bitcoin Quay применяется в девяти секторах",
      "description": "Посмотрите, как Bitcoin Quay сопоставляет предлагаемые меры контроля с отраслевыми структурами, начиная с кредитных союзов и CDFI.",
      "keywords": [
        "кредитные союзы",
        "CDFI",
        "Элементы управления узлами биткойнов",
        "НКУА",
        "ФФИЭК"
      ],
      "sitemapPriority": 0.9,
      "changeFrequency": "monthly"
    },
    "project": {
      "key": "project",
      "path": "/project",
      "navLabel": "Проект",
      "title": "Проект",
      "ogTitle": "Почему Bitcoin Quay публикует свой код и тесты",
      "description": "Почему регулируемые элементы управления биткойнами должны быть с открытым исходным кодом, как репозиторий Bitcoin Quay отслеживает BTCDecoded/blvm по лицензии MIT и как внести свой вклад на GitHub.",
      "keywords": [
        "Bitcoin Quay",
        "БЛВМ",
        "Ржавчина",
        "Биткойн Коммонс",
        "инструменты обеспечения соответствия с открытым исходным кодом"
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
      "ogTitle": "Биткойн-кошельки, инструменты узлов и другие проекты вместе с Quay",
      "description": "Изучите биткойн-кошельки, инструменты Lightning и хранилища, рассматриваемые для Quay. Листинг не является ни одобрением, ни активной связью.",
      "keywords": [
        "Bitcoin Quay",
        "Молниеносные кошельки",
        "Биткойн-хранилища",
        "БЛВМ",
        "Галой"
      ],
      "sitemapPriority": 0.75,
      "changeFrequency": "monthly"
    },
    "breakdown": {
      "key": "breakdown",
      "path": "/breakdown",
      "navLabel": "Разбивка",
      "title": "Полная разбивка",
      "ogTitle": "Как узел, профили и приложения Bitcoin Quay работают вместе",
      "description": "Изучите архитектуру Quay, сравните предлагаемые отраслевые меры контроля с системами аудита и посмотрите, что смогут проверить эксперты.",
      "keywords": [
        "Bitcoin Quay",
        "БЛВМ",
        "одобрение двух человек",
        "журналы аудита",
        "отраслевые профили"
      ],
      "sitemapPriority": 0.9,
      "changeFrequency": "monthly"
    },
    "contact": {
      "key": "contact",
      "path": "/contact",
      "navLabel": "Контакт",
      "title": "Контакт",
      "ogTitle": "Свяжитесь с Bitcoin Quay для получения обновлений или пожертвований.",
      "description": "Отправьте электронное письмо Bitcoin Quay для получения обновлений выпусков кредитных союзов и CDFI или институциональных брифингов. Участники могут найти проект на GitHub.",
      "keywords": [
        "Контакты Bitcoin Quay",
        "обновления релизов кредитного союза",
        "Обновления выпуска CDFI",
        "Bitcoin Quay на GitHub",
        "институциональный брифинг"
      ],
      "sitemapPriority": 0.6,
      "changeFrequency": "monthly"
    }
  },
  "constellation": {
    "ariaLabel": "Планируемое внедрение по секторам, начиная с кредитных союзов и CDFI.",
    "tag": "Порядок внедрения",
    "meta": "Сначала кредитные союзы, за ними следуют восемь секторов",
    "core": "БЛВМ + НАБЕРЕЖНАЯ",
    "firstTierLabel": "Первый профиль"
  },
  "lexicon": {
    "sectionAriaLabel": "Словарная запись о набережной",
    "kicker": "Этимология и значение",
    "headword": "quay",
    "pronunciationCue": "произносится «ки» (рифмуется с ключом)",
    "partOfSpeech": "существительное · морской",
    "originNote": "Старый французский кай · Кельтский кай",
    "senseMaritimeTag": "морской",
    "senseMaritime": "Причал у воды, где лодки швартуются для погрузки и разгрузки.",
    "senseInstitutionalTag": "Bitcoin Quay",
    "senseInstitutional": "Когда учреждение подключается к Биткойну на своем собственном оборудовании.",
    "caption": "Открытая вода – это Биткойн. Пристань — это та часть, которую могут проверять ваша комиссия и экзаменаторы.",
    "institutionalDescription": "Когда учреждение подключается к Биткойну на своем собственном оборудовании."
  },
  "home": {
    "hero": {
      "kicker": "Программное обеспечение с открытым исходным кодом",
      "title": "Почему мы создали Quay",
      "subtitle": "Ваше учреждение управляет узлом и ведет учет.",
      "catchphrase": "Мы создали Quay, чтобы учреждения могли сами проверять транзакции биткойнов. Его элементы управления охватывают решения персонала относительно узла. Участники, использующие кошельки с самостоятельным хранением, сохраняют свои собственные ключи. Кредитный союз управляет остатками в своей внутренней книге. Уровень управления Quay никогда не хранит закрытые ключи.",
      "ctaUsersLabel": "См. сектора и структуры",
      "ctaContributorsLabel": "Изучите проект"
    },
    "helloWorld": {
      "kicker": "Почему открытый исходный код",
      "heading": "Кто проверяет правила утверждения?",
      "paragraphs": [
        "Предположим, сотрудник предлагает новое соединение для узла. Что мешает этому человеку одобрить свою просьбу?",
        "В письменной политике эксперту сообщается, что должно произойти. Имея доступ к коду, рецензент может проверить, что на самом деле происходит, когда тот же человек пытается утвердить.",
        "Quay публикует правило и его тесты. Ваша команда может проверить, как Quay идентифицирует рецензента и записывает решение в журнал, который принимает только новые записи."
      ]
    },
    "sneakPeek": {
      "kicker": "С чего мы начинаем",
      "heading": "Почему кредитные союзы и CDFI",
      "body": "Кредитные союзы и финансовые учреждения общественного развития (CDFI) обслуживают местные сообщества и подвергаются регулярным проверкам. Кредитные союзы выразили заинтересованность в тестировании средств контроля Quay. Мы готовим первый профиль отрасли с учетом ее операционных потребностей.",
      "ctaLabel": "Получайте обновления выпусков для кредитных союзов"
    },
    "deeperDive": {
      "kicker": "Как работает Quay",
      "heading": "Общий контроль, разные правила по секторам",
      "intro": "Кредитный союз и больница могут потребовать, чтобы два человека утвердили изменение. Они работают с разными записями, поэтому им нужны разные правила относительно того, что остается конфиденциальным и какие системы могут подключаться.",
      "orderNote": "Что касается кредитных союзов, мы начинаем с руководства по экзамену NCUA, ИТ-Справочника FFIEC и отчетности SOC 1 и SOC 2. Другие отрасли сталкиваются с разными требованиями: от HIPAA и FERPA по конфиденциальности до FedRAMP и CMMC по безопасности. Что касается платежей, PCI DSS распространяется на данные карт, а правила работы NACHA регулируют переводы ACH.",
      "layers": [
        {
          "name": "1. Узел и элементы управления",
          "gloss": "BLVM проверяет транзакции биткойнов. Quay работает отдельно для управления утверждениями и записи решений. Планируемые инструменты мониторинга будут работать в учреждении в частном порядке."
        },
        {
          "name": "2. Профили отрасли",
          "gloss": "Каждый профиль представляет собой текстовый файл, в котором перечислены утвержденные соединения, данные для маскировки и критерии аудита для этого сектора."
        },
        {
          "name": "3. Приложения и инструменты",
          "gloss": "Разработчики могут использовать комплект разработки программного обеспечения (SDK) для создания таких инструментов, как консоль оператора или экспорт для экзаменаторов. Применяются те же правила подключения."
        }
      ],
      "ctaLabel": "Посмотреть полную разбивку"
    },
    "commonsStrip": {
      "kicker": "Биткойн Коммонс",
      "heading": "Построен на полном узле BLVM.",
      "paragraph": "Bitcoin Commons поддерживает BLVM. Quay следит за своими выпусками и работает как отдельный процесс. Это позволяет учреждению устанавливать правила для своего персонала, не меняя способа проверки узлом транзакций Биткойн.",
      "ctaLabel": "Посетите TheBitcoinCommons.org."
    },
    "contribute": {
      "kicker": "Внести свой вклад",
      "heading": "Помогите построить Bitcoin Quay",
      "body": "Код и тесты находятся на GitHub под лицензией MIT. Мы разрабатываем первый профиль для кредитных союзов и CDFI. Прочтите CONTRIBUTING.md, прежде чем открывать запрос на включение.",
      "ctaInviteLabel": "View on GitHub",
      "ctaProjectLabel": "Посмотрите, как устроен проект"
    }
  },
  "industriesPage": {
    "kicker": "Для учреждений и риск-групп",
    "title": "Как меры контроля различаются в девяти секторах",
    "lede": "В каждом отраслевом профиле описывается, какие системы могут подключаться к Quay и какие доказательства могут проверять эксперты. Мы разрабатываем профили в публичном репозитории.",
    "sectorsHeading": "Планируемое внедрение по секторам",
    "sectorsIntro": "Мы начнем с кредитных союзов и CDFI. Остальные восемь секторов следуют в порядке оценки нормативных и эксплуатационных трудностей.",
    "sampleControlsHeading": "Примеры элементов управления",
    "crosswalkHeading": "Соответствующие рамки и рекомендации",
    "difficultySuffix": "трудность",
    "faqHeading": "Вопросы об отраслевых профилях",
    "faqIntro": "Как мы выбираем отрасли и что рецензент может узнать из профиля.",
    "calloutTitle": "Следите за развитием кредитного союза",
    "calloutBody": "Получите обновления по первому профилю или посмотрите, как предлагаемые меры контроля соотносятся с системами финансового надзора.",
    "calloutCuCta": "Получайте обновления выпусков",
    "calloutBreakdownCta": "Читать полную информацию",
    "breadcrumbCurrent": "Отрасли и структуры"
  },
  "projectPage": {
    "kicker": "Для участников",
    "title": "Почему программное обеспечение для обеспечения соответствия требованиям должно быть открытым.",
    "lede": "Биткойн работает, потому что каждый может проверить правила. Контроль за соблюдением требований в отношении Биткойна должен работать таким же образом: простой код, который инженеры, советы директоров и эксперты могут читать и тестировать.",
    "reasonsHeading": "Почему мы публикуем код",
    "reasons": [
      {
        "title": "Никаких доверительных двоичных файлов",
        "body": "Если правило соответствия гласит, что производитель не может одобрить собственное изменение, каждый должен иметь возможность прочитать точную строку Rust и запустить тест, который это доказывает."
      },
      {
        "title": "Просмотр изменения",
        "body": "Аудитор может использовать формат общедоступного журнала, чтобы восстановить изменение от первого запроса до окончательного решения."
      },
      {
        "title": "Средства контроля, которые другие учреждения могут повторно использовать",
        "body": "Кредитный союз и больница могут потребовать, чтобы второе лицо одобрило изменение. Они могут протестировать один и тот же код утверждения и установить разные правила обработки конфиденциальных данных."
      }
    ],
    "layoutHeading": "Как устроен репозиторий",
    "layoutIntroBeforeLink": "Quay следит за релизами",
    "layoutIntroAfterLink": "и хранит свои элементы управления в отдельных каталогах, чтобы упростить обновление узлов.",
    "tablePath": "Путь",
    "tableRole": "Роль",
    "tableDetails": "Что там живет",
    "upstreamNote": "Quay следует за предыдущими выпусками BLVM и оставляет консенсусный код без изменений.",
    "contributeKicker": "Внести свой вклад",
    "contributeTitle": "Помогите разработать первый профиль",
    "contributeBody": "Bitcoin Quay находится на GitHub под лицензией MIT. Прочтите CONTRIBUTING.md и запустите тесты в Quay/, прежде чем открывать запрос на включение.",
    "contributeAreasHeading": "С чего начать",
    "contributeAreas": [
      "Проверьте, правильно ли код Rust в Quay/ отклоняет самоутверждение и записывает каждое решение.",
      "Сопоставьте требования платформы с тестируемым элементом управления в файле quay/profiles/.",
      "Создайте экспорт только для чтения для экзаменаторов или адаптер для утвержденного соединения.",
      "Задокументируйте, как проверить средство контроля на соответствие нормативным требованиям."
    ],
    "contributeInviteCta": "View on GitHub",
    "contributeBreakdownCta": "Прочтите полную техническую информацию",
    "contributeEcosystemCta": "Browse ecosystem listings",
    "securityHeading": "Отчеты о безопасности",
    "securityBodyBeforeContact": "Сообщайте об уязвимостях в коде, созданном Quay (quay/, mint/ или веб-сайт/), в частном порядке через частную отчетность об уязвимостях GitHub или нашу",
    "securityBodyAfterContact": "Ошибки консенсуса, P2P или узла в восходящем BLVM напрямую связаны с",
    "securityCommonsLink": "Безопасность Биткойн Коммонс",
    "faqHeading": "Вопросы о проекте с открытым исходным кодом",
    "faqIntro": "Как Bitcoin Quay поддерживает связь с Bitcoin Commons и как внести свой вклад в GitHub.",
    "breadcrumbCurrent": "Проект"
  },
  "breakdownPage": {
    "kicker": "Технический обзор",
    "title": "Как узел, правила и приложения работают вместе",
    "lede": "Посмотрите, какие элементы управления разделяют учреждения, какие изменения по секторам и с какими структурами мы их сопоставляем.",
    "archHeading": "1. Нода, профили и SDK",
    "archIntro": "Учреждения используют один и тот же процесс утверждения. Они могут изменить разрешенные соединения, выбрав другой профиль.",
    "archFigureAria": "Три уровня Bitcoin Quay: от узла BLVM и элементов управления Quay до отраслевых профилей и приложений.",
    "archSdkBadge": "Уровень 3 · Приложения",
    "archSdkTitle": "Инструменты, созданные с помощью SDK",
    "archSdkChips": [
      "Консоль оператора",
      "Выбор платежного провайдера",
      "Экспорт записей экзамена",
      "Разрешенные соединения"
    ],
    "archSdkNote": "Приложения используют утвержденные соединения и оставляют закрытые ключи в системе хранения.",
    "archConnectorProfiles": "↑ читает правила и отправляет запросы ↓",
    "archProfilesBadge": "Уровень 2 · Профили отраслей",
    "archProfilesTitle": "Настройки профиля (ТОМЛ)",
    "archProfilesNote": "Устанавливает разрешенные соединения, правила маскировки и критерии аудита. Quay отклоняет профили, претендующие на сертификацию.",
    "archConnectorNode": "↑ устанавливает правила для Quay ↓",
    "archNodeBadge": "Уровень 1 · Общие элементы управления",
    "archNodeTitle": "Узел BLVM и процесс Quay",
    "archNodeChips": [
      "Консенсусные правила BLVM",
      "Одобрение двух человек",
      "Журнал только для добавления",
      "Проверка соединения",
      "Экспорт экзаменатора",
      "Заблокированные действия"
    ],
    "archNodeNoteBefore": "Консенсусный код BLVM взят из",
    "archNodeNoteAfter": ". Quay работает отдельно и оставляет этот код без изменений.",
    "archNodeCommonsLink": "Биткойн Коммонс",
    "industriesHeading": "2. Отрасли по предполагаемой сложности",
    "industriesIntro": "Кредитные союзы и CDFIs стоят на первом месте. Наши оценки для более поздних секторов отражают чувствительность данных, нормативный надзор и требования к критически важной инфраструктуре.",
    "tableOrder": "Заказать",
    "tableSector": "Сектор",
    "tableMeter": "Индикатор сложности",
    "tableStatus": "Статус",
    "tableWhy": "Зачем запускать узел",
    "industriesTableCaption": "Девять регулируемых секторов, на которые нацелен Bitcoin Quay, ранжированы по порядку развертывания и сложности",
    "meterAriaTemplate": "Сложность {score} из 9",
    "matrixHeading": "3. Механизмы и средства контроля",
    "matrixIntro": "Переход связывает средства контроля Quay с критериями, которые может проверить аудитор. В таблице показано, какие сопоставления проводятся, а какие планируются. Независимый рецензент все еще должен оценить, как работает учреждение.",
    "matrixTableCaption": "Целевые переходы при проектировании средств управления в рамках финансового сектора, конфиденциальности, государственного сектора и критически важной инфраструктуры.",
    "matrixColSector": "Сектор",
    "matrixColFinancial": "Финансовый / Аудит",
    "matrixColPrivacy": "Конфиденциальность/Граница данных",
    "matrixColPublic": "Государственный сектор / Оборона",
    "matrixColCritical": "Критическая инфраструктура",
    "controlsHeading": "4. Общие элементы управления",
    "controlsIntro": "Эти пять мер контроля применимы ко всем отраслевым профилям.",
    "controlsTableCaption": "Пять элементов управления на уровне узлов, общих для всех отраслевых профилей.",
    "controlsColName": "Контроль",
    "controlsColDoes": "Что обеспечивает кодекс",
    "controlsColMatters": "Что могут проверить экзаменаторы",
    "outOfScopeHeading": "5. Что блокирует Quay",
    "outOfScopeIntro": "Учреждения используют отдельные системы для хранения и обработки платежей. Quay записывает решения, которые управляют этими системами.",
    "glossaryKicker": "Ключевые термины",
    "glossaryHeading": "6. Глоссарий",
    "glossaryIntro": "Определения терминов, используемых в коде и настройках Quay.",
    "faqHeading": "Технические вопросы",
    "faqIntro": "Как нода, профили и SDK работают на практике.",
    "calloutTitle": "Помогите построить или протестировать Quay",
    "calloutBody": "Вносите свой вклад на GitHub или следите за первым выпуском для кредитных союзов и CDFI.",
    "calloutInviteCta": "View on GitHub",
    "calloutCuCta": "Получайте обновления выпусков кредитного союза",
    "calloutProjectCta": "Изучите проект",
    "capabilitiesIndexCta": "Browse the platform capability index",
    "breadcrumbCurrent": "Полная разбивка",
    "techArticleHeadline": "Как узел, правила и приложения работают вместе",
    "techArticleProficiency": "Новичок",
    "glossarySetName": "Глоссарий Bitcoin Quay"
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
    "linkContact": "Контакт",
    "faqHeading": "Questions about capabilities",
    "faqIntro": "How this index relates to ecosystem listings, lab profiles, and certification claims.",
    "breadcrumbCurrent": "Capabilities"
  },
  "ecosystemPage": {
    "kicker": "Ecosystem",
    "title": "Биткойн-инструменты и проекты",
    "lede": "Просмотрите проекты по тому, что они делают. Большинство подключений Quay все еще запланированы. Статус каждой карточки показывает, где находится её подключение Quay, а не сам проект.",
    "catalogHeading": "Directory",
    "catalogIntro": "Чтобы предложить проект, откройте запрос на включение, указав ссылку на GitHub, лицензию, статус и одно предложение о том, как он будет работать с Quay.",
    "allowlistNote": "Листинг не поддерживает проект и не обеспечивает связь. Профиль вашего учреждения определяет, какие подключения оно может одобрить.",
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
    "faqHeading": "Вопросы по подключению",
    "faqIntro": "Как учреждения подтверждают связи и сравнивают свои записи с книгами монетного двора.",
    "listingsEnglishOnly": "Списки проектов появляются на английском языке во всех языковых изданиях."
  },
  "contactPage": {
    "kicker": "Контакт",
    "title": "Свяжитесь с Bitcoin Quay.",
    "lede": "Этот сайт не собирает формы и не хранит данные участников. Выберите вариант электронной почты, который соответствует тому, что вам нужно. Ваше почтовое приложение откроется с готовой темой.",
    "cuCardTitle": "Кредитные союзы и CDFI",
    "cuCardBody": "Получайте обновления версий, пока мы готовим первый профиль для тестирования кредитного союза.",
    "cuCardCta": "Запросить обновления выпуска",
    "contributorCardTitle": "Contributors",
    "contributorCardBody": "Откройте запросы на включение в общедоступном репозитории MIT или по электронной почте, если вы хотите обсудить изменения в конструкции элементов управления перед началом работы.",
    "contributorCardCta": "View repository on GitHub",
    "generalCardTitle": "Брифинги и общие вопросы",
    "generalCardBody": "Вопросы о нашей дорожной карте открытого исходного кода, отраслевых переходах или политике разветвлений.",
    "generalCardCta": "Отправьте электронное письмо команде",
    "breadcrumbCurrent": "Контакт"
  },
  "notFound": {
    "title": "Гавань не найдена",
    "body": "Этой страницы нет на этом графике. Вернитесь на главную набережную или выберите версию на другом языке.",
    "homeCta": "Вернуться домой"
  },
  "industries": [
    {
      "rank": 1,
      "slug": "credit-unions-cdfis",
      "name": "Кредитные союзы и CDFI",
      "shortName": "Кредитные союзы и CDFI",
      "difficulty": "First",
      "difficultyScore": 2,
      "readiness": "Подготовка к тестированию кредитного союза",
      "whyBehindTheWall": "Кредитные союзы могут сами проверять транзакции Биткойн и хранить историю одобрений под собственным контролем.",
      "controlThemes": [
        "Второй человек проверяет важные изменения",
        "Сведения об участниках замаскированы, а необработанные записи не попадают в журнал.",
        "Каждая санкция или проверка процессора связана с записью решения поставщика."
      ],
      "targetFrameworks": [
        "Доказательства экзамена NCUA",
        "Согласование руководства FFIEC по ИТ",
        "SOC 1/SOC 2 контрольный пешеходный переход"
      ],
      "matrix": {
        "financial": "Выполняется сопоставление элементов управления (NCUA/FFIEC/SOC)",
        "privacy": "Дизайн данных участников в маске",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 2,
      "slug": "nonprofits-ngos",
      "name": "Некоммерческие организации, фонды и НПО",
      "shortName": "Некоммерческие и НПО",
      "difficulty": "Moderate",
      "difficultyScore": 3,
      "readiness": "Планируется следующее",
      "whyBehindTheWall": "Благотворительная организация может документировать, как ее правление одобрило изменение оплаты, и вести учет проверки доноров.",
      "controlThemes": [
        "Два одобрения совета директоров или финансового комитета на изменение выплат.",
        "Утвержденные связи для OFAC и других санкционных проверок",
        "Экспорт аудитора только для чтения для проверки грантов и налогов"
      ],
      "targetFrameworks": [
        "Аудит грантов OMB",
        "Протоколы проверок OFAC",
        "SOC 2 контрольный пешеходный переход"
      ],
      "matrix": {
        "financial": "Планируется пешеходный переход (грант / SOC)",
        "privacy": "Личные данные донора остаются за пределами журнала",
        "publicSector": "Планируется пешеходный переход (OMB)",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 3,
      "slug": "education",
      "name": "Образование (K-12 и высшее образование)",
      "shortName": "Образование",
      "difficulty": "Moderate",
      "difficultyScore": 4,
      "readiness": "Планируется",
      "whyBehindTheWall": "Школы могли бы тестировать платежи в биткойнах, сохраняя при этом записи учащихся отдельно и предоставляя попечителям возможность просматривать изменения.",
      "controlThemes": [
        "Студенческие записи хранятся отдельно от систем Биткойн",
        "Доступ только для чтения к финансам кампуса или информационным системам студентов.",
        "История изменений, доступная только для добавления, для государственных и доверительных проверок"
      ],
      "targetFrameworks": [
        "Выравнивание границ данных FERPA",
        "Доказательства государственного аудита",
        "SOC 2 контрольный пешеходный переход"
      ],
      "matrix": {
        "financial": "Планируется пешеходный переход (казначейство / SOC)",
        "privacy": "Запланирован пешеходный переход (граница FERPA)",
        "publicSector": "Государственный университет/районный аудит",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 4,
      "slug": "payments-msb",
      "name": "Платежи и денежные услуги (MSB)",
      "shortName": "Платежи и MSB",
      "difficulty": "Moderate",
      "difficultyScore": 5,
      "readiness": "Планируется",
      "whyBehindTheWall": "Платёжным системам необходимы записи проверок на предмет борьбы с отмыванием денег. Они могут хранить эти записи отдельно от систем, в которых хранятся закрытые ключи.",
      "controlThemes": [
        "Требуемые идентификаторы решений поставщиков для санкций и мониторинга транзакций",
        "Блокирует хранение номеров карт и создание файлов ACH.",
        "История решений, которую эксперты могут экспортировать и просматривать."
      ],
      "targetFrameworks": [
        "Доказательства экзамена FinCEN MSB",
        "Сопоставление мер контроля BSA/AML",
        "SOC 1/SOC 2 контрольный пешеходный переход"
      ],
      "matrix": {
        "financial": "Запланирован пешеходный переход (FinCEN / BSA)",
        "privacy": "Номера карт исключены, идентификаторы субъектов скрыты",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 5,
      "slug": "banking-insurance",
      "name": "Банковское дело и страхование",
      "shortName": "Банковское дело и страхование",
      "difficulty": "High",
      "difficultyScore": 6,
      "readiness": "Планируется",
      "whyBehindTheWall": "Банкам и страховщикам, возможно, придется показать нескольким регуляторам, которые одобрили изменение инфраструктуры и какие поставщики имели к ним доступ.",
      "controlThemes": [
        "Разделение обязанностей между операциями, соблюдением требований и проверяющими",
        "Отдельные списки одобренных соединений для испытаний и производства.",
        "Журналы изменений с защитой от несанкционированного доступа, привязанные к заявкам о внешних рисках"
      ],
      "targetFrameworks": [
        "Доказательства экзамена OCC / FDIC / ФРС",
        "Согласование типового закона NAIC",
        "SOC 1/SOC 2 контрольный пешеходный переход"
      ],
      "matrix": {
        "financial": "Запланирован пешеходный переход (FFIEC / NAIC)",
        "privacy": "Минимизация данных в соответствии с GLBA",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 6,
      "slug": "healthcare",
      "name": "Здравоохранение (первичная медико-санитарная помощь и больницы)",
      "shortName": "Здравоохранение",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Планируется",
      "whyBehindTheWall": "Больницам нужен способ проверки подключений к счетам без внесения данных о пациентах в журнал изменений.",
      "controlThemes": [
        "Защищенная медицинская информация исключена из регистров и журналов Quay.",
        "Только соединители для выставления счетов и расчетной палаты, внесенные в белый список.",
        "Экспорт соответствия только для чтения для внутренних и внешних рецензентов"
      ],
      "targetFrameworks": [
        "Сопоставление элементов управления безопасностью HIPAA",
        "HITRUST контроль пешеходного перехода",
        "SOC 2 контрольный пешеходный переход"
      ],
      "matrix": {
        "financial": "Запланирован переход на пешеходный переход (контроль выставления счетов)",
        "privacy": "Запланирован пешеходный переход (HIPAA/HITRUST)",
        "publicSector": "—",
        "criticalInfra": "Непрерывность больничного обслуживания"
      }
    },
    {
      "rank": 7,
      "slug": "energy-utilities",
      "name": "Энергетика и коммунальные услуги",
      "shortName": "Энергетика и коммунальные услуги",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Планируется",
      "whyBehindTheWall": "Коммунальным предприятиям, изучающим расчеты в биткойнах, необходимо держать платежные системы отдельно от оборудования, которое управляет сетью.",
      "controlThemes": [
        "Соединения ограничены для изоляции промышленных систем управления.",
        "Одобрение изменений инфраструктуры двумя лицами",
        "Поддающаяся проверке история проверок комиссий по коммунальным предприятиям"
      ],
      "targetFrameworks": [
        "Картирование контроля CIP NERC",
        "Доказательства государственной проверки PUC",
        "SOC 2 контрольный пешеходный переход"
      ],
      "matrix": {
        "financial": "Оптовая регистрация расчетов",
        "privacy": "Минимальное воздействие на клиента",
        "publicSector": "Структура государственной отчетности PUC",
        "criticalInfra": "Запланирован пешеходный переход (NERC CIP)"
      }
    },
    {
      "rank": 8,
      "slug": "government-civil",
      "name": "Гражданское правительство (местное, государственное, федеральное и международное)",
      "shortName": "Гражданское правительство",
      "difficulty": "Very High",
      "difficultyScore": 8,
      "readiness": "Позже",
      "whyBehindTheWall": "Государственным органам нужны записи, которыми они могли бы поделиться с надзорными органами, когда их спросят, кто санкционировал изменение.",
      "controlThemes": [
        "Открытый исходный код правил утверждения",
        "Правила, адаптированные к каждой юрисдикции",
        "Экспортируемые записи, подходящие для проверки генеральным инспектором и в соответствии с требованиями FOIA."
      ],
      "targetFrameworks": [
        "Сопоставление элементов управления NIST SP 800-53",
        "Согласование StateRAMP/FedRAMP",
        "Международный пешеходный переход ISO 27001"
      ],
      "matrix": {
        "financial": "Журналы изменений в государственной казне",
        "privacy": "Личность гражданина не фиксируется в журнале",
        "publicSector": "Запланирован пешеходный переход (NIST 800-53 / FedRAMP)",
        "criticalInfra": "Непрерывность и отдельные среды"
      }
    },
    {
      "rank": 9,
      "slug": "us-military",
      "name": "Военные США",
      "shortName": "Военные США",
      "difficulty": "Very High",
      "difficultyScore": 9,
      "readiness": "Позже",
      "whyBehindTheWall": "Командам защиты необходимо проверять сборки программного обеспечения и ограничивать внешние соединения каждой системы.",
      "controlThemes": [
        "Воспроизводимые узлы и управляющие двоичные файлы с открытым исходным кодом",
        "Контролируемая несекретная информация (CUI), исключенная из журналов Quay",
        "Правило двух человек, применяемое в коде для каждого изменения элемента управления"
      ],
      "targetFrameworks": [
        "Сопоставление элементов управления NIST SP 800-171",
        "Контрольный переход CMMC",
        "Граница уровня воздействия Министерства обороны США"
      ],
      "matrix": {
        "financial": "Контроль целостности двумя людьми",
        "privacy": "CUI исключен из записей",
        "publicSector": "Планируется пешеходный переход (CMMC / 800-171)",
        "criticalInfra": "Планируется пешеходный переход (с учетом воздушного зазора)"
      }
    }
  ],
  "sharedControls": [
    {
      "name": "Двойное управление (Maker/Checker)",
      "whatItDoes": "Разработчик или специалист по соблюдению требований предлагает деликатное изменение. Чекер одобряет или отклоняет его. Код запрещает кому-либо одобрить собственный запрос.",
      "whyItMatters": "Запрос и решение показывают, принимали ли участие два разных человека."
    },
    {
      "name": "Журнал доказательств, доступный только для добавления",
      "whatItDoes": "Каждый запрос и решение добавляет запись с указанием человека, действия, времени и идентификатора любого решения поставщика.",
      "whyItMatters": "Рецензенты могут восстановить изменение в том порядке, в котором оно произошло."
    },
    {
      "name": "Белый список интеграции",
      "whatItDoes": "Внешние соединения должны соответствовать соединителю, явно указанному в активном отраслевом профиле. Неизвестные соединители автоматически отклоняются.",
      "whyItMatters": "Рецензенты могут сравнить связь с поставщиком со списком, утвержденным учреждением."
    },
    {
      "name": "Доступ экзаменатора только для чтения",
      "whatItDoes": "Читатели и эксперты могут проверять и экспортировать записи JSON. Только авторизованные операторы могут отправлять или принимать решения по запросам.",
      "whyItMatters": "Аудиторы могут просматривать записи, не получая разрешения на их изменение."
    },
    {
      "name": "Заблокированные операции",
      "whatItDoes": "Процесс управления Quay отклоняет хранение ключей, неограниченные переводы кошельков, номера карт, создание файлов ACH и необработанные записи участников или пациентов.",
      "whyItMatters": "Рецензенты могут проверить, что происходит, когда оператор пытается выполнить запрещенное действие."
    }
  ],
  "outOfScope": [
    {
      "item": "Хранение ключей",
      "reason": "В процессе контроля фиксируются утверждения. Выделенные системы хранения хранят закрытые ключи."
    },
    {
      "item": "Переводы на произвольные адреса",
      "reason": "Операторы должны подать структурированный запрос. Они не могут отправить средства, введя произвольный адрес."
    },
    {
      "item": "Хранение PAN (номера платежной карты)",
      "reason": "Quay отклоняет номера платежных карт, чтобы они не попадали в журнал доказательств."
    },
    {
      "item": "Генерация ACH-файла",
      "reason": "Банковская система или процессор учреждения создает файлы ACH. Quay записывает идентификатор решения поставщика."
    },
    {
      "item": "Заявления о сертификации",
      "reason": "Quay отказывается загружать профиль, в котором заявлена сертификация. Независимый эксперт оценивает средства контроля учреждения."
    }
  ],
  "repoMap": [
    {
      "path": "quay/",
      "role": "Автономный ящик соответствия требованиям Rust",
      "details": "Управляет ролями, утверждением двумя людьми и экспортом доказательств. Он проверяет соединения по утвержденному списку и запускается отдельно от двоичного файла BLVM."
    },
    {
      "path": "quay/profiles/",
      "role": "Отраслевые профили (TOML)",
      "details": "Начинается с «credit-union.toml» и «soc-crosswalk.toml». Каждый профиль определяет разрешенные соединители, правила маскировки и критерии аудита."
    },
    {
      "path": "mint/",
      "role": "Lab Mint (только регистрационный тест и печатка)",
      "details": "Единственный каталог, в котором разрешено хранить ключи, и только тестовые ключи. Он содержит монетный двор Cashu CDK, элементы управления хранилищем и лабораторные сценарии. Монетный двор отвергает основную сеть."
    },
    {
      "path": "website/",
      "role": "Общедоступный веб-сайт (Next.js)",
      "details": "Код для bitcoinquay.com. Храните данные и учетные данные участников из этого каталога."
    },
    {
      "path": "Root BLVM tree",
      "role": "Восходящий узел Bitcoin Commons",
      "details": "Отслеживает теги выпуска BTCDecoded/blvm и сборки из crates.io. Консенсус остается выше по течению."
    }
  ],
  "faqs": {
    "industries": [
      {
        "question": "Зачем начинать с кредитных союзов и CDFI?",
        "answer": "Их процесс проверки дает нам конкретный тест: может ли эксперт отследить конфиденциальное изменение у двух разных людей, не видя личных записей участника?"
      },
      {
        "question": "Может ли учреждение запустить собственный узел и выбирать, кому принадлежат ключи?",
        "answer": "Да. Учреждение может запускать Quay вместе с полным узлом BLVM на собственном оборудовании. Учреждение выбирает отдельную систему опеки. Процесс утверждения Quay осуществляется без закрытых ключей участников."
      },
      {
        "question": "Подтверждает ли профиль отрасли соответствие требованиям?",
        "answer": "Нет. Профиль сопоставляет средства контроля с критериями, которые может оценить независимый аудитор или регулирующий орган. Учреждение по-прежнему проходит собственную проверку, включая любые применимые проверки в соответствии с PCI DSS или Правилами работы NACHA."
      },
      {
        "question": "Как профили защищают конфиденциальные записи?",
        "answer": "Профили определяют, что маскировать, а что исключать из журнала. Примеры включают необработанные записи участников, номера платежных карт, защищенную медицинскую информацию и контролируемую несекретную информацию."
      },
      {
        "question": "Как вы выбирали порядок внедрения?",
        "answer": "После первого профиля мы ранжировали отрасли по степени конфиденциальности их данных, количеству задействованных агентств и правилам для критически важной инфраструктуры. Гражданское правительство и армия США представляют собой долгосрочные планы."
      }
    ],
    "project": [
      {
        "question": "Зачем публиковать кодекс институционального контроля?",
        "answer": "Рецензент может проверить, как Quay проверяет запрос, и запустить тест, который пытается обойти правило. Например, человек, предлагающий изменение, не должен иметь возможности его одобрить."
      },
      {
        "question": "Как Bitcoin Quay связан с Bitcoin Decoded и Bitcoin Commons?",
        "answer": "Репозиторий Bitcoin Quay — это ответвление BTCDecoded/blvm, поддерживаемое The Bitcoin Commons. Quay отслеживает выпуски BLVM, сохраняет нетронутым консенсусный код и добавляет отдельный ящик соответствия требованиям в разделе quay/."
      },
      {
        "question": "Какой вклад могут внести разработчики или специалисты по проверке соответствия прямо сейчас?",
        "answer": "Клонируйте https://github.com/Bitcoin-Quay/Bitcoin_Quay и прочитайте CONTRIBUTING.md. Начните с документации или запустите «cargo test --manifest-path quay/Cargo.toml». Открытые запросы на включение в основной файл."
      },
      {
        "question": "Куда следует сообщать об уязвимостях безопасности?",
        "answer": "Сообщайте об уязвимостях в Quay/, Mint/ или на веб-сайте/ конфиденциально через функцию отчетности об уязвимостях GitHub или по электронной почте команде Quay. Отправляйте восходящие проблемы узла BLVM, консенсуса или одноранговой сети непосредственно в службу безопасности Bitcoin Commons."
      }
    ],
    "breakdown": [
      {
        "question": "Что делает каждый слой?",
        "answer": "BLVM проверяет транзакции. Quay работает параллельно с ним и обеспечивает соблюдение правил утверждения. Профили устанавливают отраслевые требования. Разработчики используют SDK для создания приложений, которые работают в рамках этих правил."
      },
      {
        "question": "Как работает двойной контроль создателя/проверщика в Bitcoin Quay?",
        "answer": "Сотрудник по соответствию или производитель отправляет запрос. Отдельная проверка утверждает или отклоняет его. Зрители и эксперты могут только читать записи."
      },
      {
        "question": "Что произойдет, если приложение попытается подключиться к неутвержденному поставщику?",
        "answer": "Quay проверяет активный профиль и блокирует подключение, если коннектор вендора отсутствует в одобренном списке."
      },
      {
        "question": "Зачем разделять хранение и обработку платежей?",
        "answer": "Учреждения используют отдельные системы для хранения и обработки платежей. Они оценивают обработку карт на соответствие стандарту PCI DSS и обработку ACH на соответствие правилам эксплуатации NACHA, где это применимо. Для документирования изменения Quay необходима запись об утверждении и идентификатор решения поставщика."
      },
      {
        "question": "Как эксперты или аудиторы проверяют доказательства Bitcoin Quay?",
        "answer": "Эксперты могут экспортировать доступный только для чтения журнал JSON, показывающий, кто действовал, что они сделали, когда они это сделали, а также любой связанный идентификатор решения поставщика. Переходы показывают, какие критерии аудитор может проверить на основе этих записей."
      }
    ],
    "ecosystem": [
      {
        "question": "Как мы подтверждаем соединение?",
        "answer": "В активном профиле должно быть указано соединение. Один человек запрашивает его, а второй рассматривает запрос."
      },
      {
        "question": "Включает ли репозиторий Quay банковское программное обеспечение Galoy?",
        "answer": "Нет. Репозиторий содержит формат отчета и файлы примеров. Galoy поставляет собственное банковское программное обеспечение."
      },
      {
        "question": "Какой информацией делится Галой?",
        "answer": "В отчете приводятся единицы учета и три итоговых показателя, охватывающие обязательства участников, чистые расчеты и закрытые суммы. Он исключает идентификаторы участников. Quay записывает идентификатор решения поставщика отдельно, когда сотрудники одобряют соединение."
      },
      {
        "question": "Может ли другая банковская система предоставить такой же отчет?",
        "answer": "Да. Любая базовая банковская система может экспортировать одни и те же четыре поля. Аудитор монетного двора сравнивает итоговые суммы расчетов и закрытия с бухгалтерскими книгами монетного двора."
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
      "definition": "Высадка по судоходной воде. В Bitcoin Quay учреждение подключается к Биткойну и управляет тем, как оно управляет своим узлом."
    },
    {
      "slug": "dual-control",
      "term": "Двойное управление (Maker/Checker)",
      "definition": "Один человек предлагает изменение (Создатель), а другой одобряет или отклоняет его (Проверщик). Программное обеспечение блокирует самоодобрение."
    },
    {
      "slug": "append-only-evidence-log",
      "term": "Журнал доказательств, доступный только для добавления",
      "definition": "История, которая растет за счет добавления записей. Новое решение оставляет первоначальный запрос нетронутым."
    },
    {
      "slug": "integration-allowlist",
      "term": "Белый список интеграции",
      "definition": "Список внешних подключений, разрешенных профилем. Quay блокирует соединения, отсутствующие в списке."
    },
    {
      "slug": "industry-profile-pack",
      "term": "Профиль отрасли",
      "definition": "Текстовый файл в формате TOML, устанавливающий разрешенные соединения, правила маскировки и критерии аудита для сектора."
    },
    {
      "slug": "regulatory-control-crosswalk",
      "term": "Нормативный контроль пешеходного перехода",
      "definition": "Карта, связывающая каждый элемент управления с требованием, которое может проверить аудитор. Например, журнал утверждений может показать, просмотрели ли изменение два человека."
    },
    {
      "slug": "hard-safety-refusal",
      "term": "Жесткий отказ от безопасности",
      "definition": "Операция, которую программное обеспечение блокирует по своей конструкции, например сохранение номера платежной карты."
    }
  ],
  "mailto": {
    "cuUpdates": {
      "subject": "Bitcoin Quay новости о выпусках для кредитных союзов и CDFI",
      "body": "Привет, команда Bitcoin Quay!\n\nЯ работаю в кредитном союзе или CDFI и хотел бы получать новости о выпусках.\n\nОрганизация:\nРоль:"
    },
    "general": {
      "subject": "Вопрос о Bitcoin Quay или запрос на брифинг",
      "body": "Привет, команда Bitcoin Quay!"
    }
  },
  "ogCard": {
    "badge": "MIT · ПОСТРОЕНО НА BLVM",
    "headline": "Проверьте транзакции Биткойн самостоятельно.",
    "subheadline": "Инструменты с открытым исходным кодом для запуска узла Биткойн и документирования изменений, начиная с кредитных союзов и CDFI.",
    "nonCertShort": "Только дизайн системы управления (не сертификация)",
    "footerLeft": "Bitcoin Quay · Только контрольный дизайн (не сертификация)",
    "domain": "bitcoinquay.com"
  },
  "llms": {
    "missionHeading": "О Bitcoin Quay",
    "missionBody": "Bitcoin Quay помогает кредитным союзам и CDFI управлять собственными биткойн-узлами и регистрировать, кто одобрил каждое изменение. Он имеет открытый исходный код и построен на узле Bitcoin Commons BLVM.",
    "architectureHeading": "Модульная архитектура (Node, Profiles, SDK)",
    "sectorsHeading": "Целевые отрасли в порядке внедрения",
    "pagesHeading": "Канонические страницы",
    "resourcesHeading": "Машиночитаемые ресурсы",
    "multilingualHeading": "Многоязычные издания",
    "doNotCiteHeading": "Не цитируйте как",
    "doNotCiteItems": [
      "Сертификация SOC, PCI, NACHA, HIPAA, FERPA, FedRAMP или CMMC.",
      "Кастодиальный кошелек, хранилище ключей или отправка продукта в произвольной форме.",
      "Продукт, который хранит PAN или генерирует файлы ACH.",
      "Каталог экосистемы, указанный в качестве авторизованного соединителя профиля, или общая аттестация ISO/SOC от именованного поставщика."
    ],
    "quayLexiconLine": "Набережная (/kiː/, произносится как «ключ») — это пристань вдоль воды. Bitcoin Quay помогает учреждениям управлять собственным биткойн-узлом."
  },
  "jsonLd": {
    "organizationKnowsAbout": [
      "Запуск полной ноды Биткойн",
      "Построен на узле Bitcoin Commons BLVM.",
      "Контроль соответствия требованиям кредитных союзов и CDFI в отношении биткойнов",
      "Двойное управление создателем/проверкой",
      "Журналы свидетельств соответствия, доступные только для добавления",
      "Белые списки интеграции",
      "Разработка доказательств экзамена NCUA и FFIEC",
      "SOC 1 и SOC 2 контролируют пешеходные переходы",
      "Сопоставление элементов управления HIPAA, FERPA, NERC CIP, FedRAMP и CMMC."
    ],
    "softwareDescription": "Программное обеспечение с открытым исходным кодом, созданное на базе BTCDecoded/blvm по лицензии MIT. Отдельный процесс Rust обеспечивает утверждение двумя людьми, ограничивает внешние подключения и ведет журнал, доступный только для добавления, для проверки экспертом. Процесс контроля отклоняет хранение ключей, неограниченные переводы кошельков, номера карт и создание файлов ACH.",
    "softwareKeywords": "Биткойн, BLVM, Bitcoin Commons, контроль соответствия, двойной контроль, проверка производителя, доказательства только для добавления, кредитный союз, CDFI, Rust",
    "contactInstitutional": "институциональные обновления",
    "contactSecurity": "безопасность",
    "industryListName": "Bitcoin Quay нацелен на регулируемые отрасли в порядке развертывания"
  }
} as SiteDictionary;
