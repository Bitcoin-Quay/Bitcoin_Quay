import type { SiteDictionary } from "@/lib/i18n/types";

export const plDictionary: SiteDictionary = {
  "locale": "pl",
  "siteTagline": "Narzędzia typu open source dla instytucji umożliwiające uruchomienie własnego węzła Bitcoin i pokazanie, jak on działa.",
  "description": "Bitcoin Quay pomaga spółdzielczym kasom oszczędnościowo-kredytowym i CDFI prowadzić własne węzły Bitcoin i rejestrować, kto zatwierdził każdą zmianę. Jest to oprogramowanie typu open source zbudowane na węźle BLVM Bitcoin Commons.",
  "nonCertificationNotice": "Bitcoin Quay jest w fazie aktywnego rozwoju. Nie używaj danych członków produkcji ani klientów. Quay dostarcza projekty kontroli i nie udziela zatwierdzeń ani certyfikacji organów regulacyjnych.",
  "difficultyLabels": {
    "First": "Pierwszy",
    "Moderate": "Umiarkowany",
    "High": "Wysoki",
    "Very High": "Bardzo wysoki"
  },
  "shell": {
    "skipLink": "Przejdź do głównej treści",
    "wordmarkBitcoin": "BITCOINA",
    "wordmarkQuay": "NADBRZEŻE",
    "nav": {
      "home": "Dom",
      "industries": "Przemysły",
      "project": "Projekt",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Załamanie",
      "contact": "Kontakt"
    },
    "footBrand": "Zbudowany na BTCDecoded/blvm z niezmienionym kodem konsensusu. Licencja MIT. Źródło dostępne na GitHubie.",
    "footNotice": "Bitcoin Quay jest w fazie aktywnego rozwoju. Nie używaj danych członków produkcji ani klientów. Quay dostarcza projekty kontroli i nie udziela zatwierdzeń ani certyfikacji organów regulacyjnych.",
    "footLinks": {
      "industries": "Przemysły",
      "project": "Projekt",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Załamanie",
      "contact": "Kontakt",
      "commons": "Wspólna własność Bitcoina",
      "sitemap": "Mapa witryny",
      "llms": "Podsumowanie LLM"
    }
  },
  "switcher": {
    "heroAriaLabel": "Wersje językowe serwisu",
    "heroLabel": "13 języków",
    "headerAriaLabel": "Wybierz język",
    "headerMenuId": "menu-nagłówka",
    "footerAriaLabel": "Katalog języków"
  },
  "breadcrumbs": {
    "ariaLabel": "Bułka tarta",
    "home": "Dom"
  },
  "faqSection": {
    "kicker": "Pytania i odpowiedzi",
    "defaultHeading": "Często zadawane pytania",
    "defaultIntro": "Pytania dotyczące działania elementów sterujących Quay."
  },
  "routes": {
    "home": {
      "key": "home",
      "path": "/",
      "navLabel": "Dom",
      "title": "Bitcoin Quay | Uruchom własny węzeł Bitcoin",
      "ogTitle": "Uruchom własny węzeł Bitcoin. Pokaż jak to działa.",
      "description": "Bitcoin Quay pomaga spółdzielczym kasom oszczędnościowo-kredytowym i CDFI prowadzić własne węzły Bitcoin i rejestrować, kto zatwierdził każdą zmianę. Jest to oprogramowanie typu open source zbudowane na węźle BLVM Bitcoin Commons.",
      "keywords": [
        "Bitcoin Quay",
        "suwerenna zgodność z Bitcoinem",
        "Zarządzanie Bitcoinem o otwartym kodzie źródłowym",
        "Bitcoin za murami instytucji",
        "Widelec zgodny z BLVM",
        "Widelec Bitcoin Commons",
        "Węzeł Bitcoin kasy kredytowej",
        "Infrastruktura Bitcoin CDFI",
        "Zatwierdzenia Bitcoin o podwójnej kontroli"
      ],
      "sitemapPriority": 1,
      "changeFrequency": "weekly"
    },
    "industries": {
      "key": "industries",
      "path": "/industries",
      "navLabel": "Przemysły",
      "title": "Branże i struktury",
      "ogTitle": "Jak kontrole Bitcoin Quay obowiązują w dziewięciu sektorach",
      "description": "Zobacz, jak Bitcoin Quay odwzorowuje proponowane kontrole na ramy branżowe, zaczynając od spółdzielczych kas oszczędnościowo-kredytowych i CDFI.",
      "keywords": [
        "spółdzielcze kasy pożyczkowe",
        "CDFI",
        "Kontrola węzła Bitcoin",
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
      "ogTitle": "Dlaczego Bitcoin Quay publikuje swój kod i testy",
      "description": "Dlaczego regulowane kontrole Bitcoina powinny być open source, w jaki sposób repozytorium Bitcoin Quay śledzi BTCDecoded/blvm na licencji MIT i jak wnosić swój wkład w GitHub.",
      "keywords": [
        "Bitcoin Quay",
        "BLVM",
        "Rdza",
        "Wspólne Bitcoiny",
        "narzędzia zgodności typu open source"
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
      "ogTitle": "Portfele Bitcoin, narzędzia węzłowe i inne projekty wraz z Quay",
      "description": "Przeglądaj portfele Bitcoin, narzędzia Lightning i skarbce rozważane dla Quay. Ogłoszenie nie jest ani poparciem, ani aktywnym połączeniem.",
      "keywords": [
        "Bitcoin Quay",
        "Błyskawiczne portfele",
        "Skarbce Bitcoinów",
        "BLVM",
        "Galoy"
      ],
      "sitemapPriority": 0.75,
      "changeFrequency": "monthly"
    },
    "breakdown": {
      "key": "breakdown",
      "path": "/breakdown",
      "navLabel": "Załamanie",
      "title": "Pełny podział",
      "ogTitle": "Jak węzeł, profile i aplikacje Bitcoin Quay współpracują ze sobą",
      "description": "Poznaj architekturę Quay, porównaj proponowane kontrole branżowe ze strukturami audytu i zobacz, co mogą sprawdzić egzaminatorzy.",
      "keywords": [
        "Bitcoin Quay",
        "BLVM",
        "zgoda dwóch osób",
        "dzienniki audytu",
        "profile branżowe"
      ],
      "sitemapPriority": 0.9,
      "changeFrequency": "monthly"
    },
    "contact": {
      "key": "contact",
      "path": "/contact",
      "navLabel": "Kontakt",
      "title": "Kontakt",
      "ogTitle": "Skontaktuj się z Bitcoin Quay, aby uzyskać aktualizacje lub wkłady",
      "description": "Wyślij e-mail do Bitcoin Quay, aby uzyskać aktualizacje wersji unii kredytowych i CDFI lub odprawy instytucjonalne. Współautorzy mogą znaleźć projekt na GitHubie.",
      "keywords": [
        "Styk Bitcoin Quay",
        "aktualizacje wersji unii kredytowych",
        "Aktualizacje wersji CDFI",
        "Bitcoin Quay GitHub",
        "odprawa instytucjonalna"
      ],
      "sitemapPriority": 0.6,
      "changeFrequency": "monthly"
    }
  },
  "constellation": {
    "ariaLabel": "Planowane wdrożenie według sektorów, począwszy od spółdzielczych kas oszczędnościowo-kredytowych i CDFI",
    "tag": "Zamówienie wdrożenia",
    "meta": "Najpierw unie kredytowe, potem osiem sektorów",
    "core": "BLVM + QUAY",
    "firstTierLabel": "Pierwszy profil"
  },
  "lexicon": {
    "sectionAriaLabel": "Wpis słownikowy dotyczący nabrzeża",
    "kicker": "Etymologia i znaczenie",
    "headword": "quay",
    "pronunciationCue": "wymawiane „kee” (rymuje się z kluczem)",
    "partOfSpeech": "rzeczownik · morski",
    "originNote": "Starofrancuskie kai · Celtyckie cai",
    "senseMaritimeTag": "morski",
    "senseMaritime": "Lądowisko wzdłuż wody, gdzie przywiązują łodzie w celu załadunku i rozładunku.",
    "senseInstitutionalTag": "Bitcoin Quay",
    "senseInstitutional": "Gdzie instytucja łączy się z Bitcoinem na własnym sprzęcie.",
    "caption": "Otwarta woda to Bitcoin. Nabrzeże to część, którą może sprawdzić komisja i egzaminatorzy.",
    "institutionalDescription": "Gdzie instytucja łączy się z Bitcoinem na własnym sprzęcie."
  },
  "home": {
    "hero": {
      "kicker": "Oprogramowanie typu open source",
      "title": "Dlaczego zbudowaliśmy Quay",
      "subtitle": "Twoja instytucja obsługuje węzeł i prowadzi rejestr.",
      "catchphrase": "Zbudowaliśmy Quay, aby instytucje mogły samodzielnie weryfikować transakcje Bitcoin. Jego kontrole obejmują decyzje personelu dotyczące węzła. Członkowie korzystający z portfeli samoobsługowych zachowują własne klucze. Kasa zarządza saldami w swojej księdze wewnętrznej. Warstwa kontrolna Quay nigdy nie przechowuje kluczy prywatnych.",
      "ctaUsersLabel": "Zobacz sektory i ramy",
      "ctaContributorsLabel": "Poznaj projekt"
    },
    "helloWorld": {
      "kicker": "Dlaczego open source",
      "heading": "Kto sprawdza zasady zatwierdzania?",
      "paragraphs": [
        "Załóżmy, że pracownik proponuje nowe połączenie dla węzła. Co powstrzymuje tę osobę przed zatwierdzeniem własnej prośby?",
        "Pisemna polityka mówi egzaminatorowi, co powinno się wydarzyć. Mając dostęp do kodu, recenzent może sprawdzić, co faktycznie się dzieje, gdy ta sama osoba próbuje zatwierdzić kod.",
        "Quay publikuje regułę i jej testy. Twój zespół może sprawdzić, w jaki sposób Quay identyfikuje recenzenta i w jaki sposób zapisuje decyzję w dzienniku, w którym akceptowane są tylko nowe wpisy."
      ]
    },
    "sneakPeek": {
      "kicker": "Gdzie zaczynamy",
      "heading": "Dlaczego SKOK-i i CDFI",
      "body": "SKOK-i i instytucje finansowe na rzecz rozwoju społeczności (CDFI) służą społecznościom lokalnym i podlegają regularnym przeglądom. SKOK-i wyraziły zainteresowanie przetestowaniem mechanizmów kontrolnych Quay. Przygotowujemy pierwszy profil branżowy z myślą o ich potrzebach operacyjnych.",
      "ctaLabel": "Otrzymuj aktualizacje wersji dla spółdzielczych kas oszczędnościowo-kredytowych"
    },
    "deeperDive": {
      "kicker": "Jak działa Quay",
      "heading": "Wspólna kontrola, różne zasady w zależności od sektora",
      "intro": "Zarówno kasa pożyczkowa, jak i szpital mogą wymagać od dwóch osób zatwierdzenia zmiany. Pracują z różnymi rekordami, więc potrzebują różnych reguł określających, co pozostaje prywatne i które systemy mogą się łączyć.",
      "orderNote": "W przypadku spółdzielczych kas oszczędnościowo-kredytowych zaczynamy od wytycznych dotyczących egzaminów NCUA, podręcznika IT FFIEC oraz raportowania SOC 1 i SOC 2. Inne sektory stoją przed różnymi wymaganiami, od HIPAA i FERPA w zakresie prywatności po FedRAMP i CMMC w zakresie bezpieczeństwa. W przypadku płatności PCI DSS obejmuje dane karty, a zasady operacyjne NACHA regulują przelewy ACH.",
      "layers": [
        {
          "name": "1. Węzeł i sterowanie",
          "gloss": "BLVM sprawdza transakcje Bitcoin. Quay działa oddzielnie w celu zarządzania zezwoleniami i rejestrowania decyzji. Planowane narzędzia monitorowania będą działać prywatnie w instytucji."
        },
        {
          "name": "2. Profile branżowe",
          "gloss": "Każdy profil to plik tekstowy zawierający listę zatwierdzonych połączeń, dane do maskowania i kryteria audytu dla tego sektora."
        },
        {
          "name": "3. Aplikacje i narzędzia",
          "gloss": "Programiści mogą używać zestawu programistycznego (SDK) do tworzenia narzędzi takich jak konsola operatora lub eksport dla egzaminatorów. Obowiązują te same zasady połączeń."
        }
      ],
      "ctaLabel": "Zobacz pełny podział"
    },
    "commonsStrip": {
      "kicker": "Wspólna własność Bitcoina",
      "heading": "Zbudowany na pełnym węźle BLVM",
      "paragraph": "Bitcoin Commons utrzymuje BLVM. Quay śledzi jego wydania i działa jako oddzielny proces. Dzięki temu instytucja może ustalać zasady obowiązujące swoich pracowników bez zmiany sposobu, w jaki węzeł sprawdza transakcje Bitcoin.",
      "ctaLabel": "Odwiedź TheBitcoinCommons.org"
    },
    "contribute": {
      "kicker": "Brać w czymś udział",
      "heading": "Pomóż zbudować Bitcoin Quay",
      "body": "Kod i testy znajdują się na GitHubie na licencji MIT. Pracujemy nad pierwszym profilem dla SKOK-ów i CDFI. Przeczytaj plik CONTRIBUTING.md przed otwarciem żądania ściągnięcia.",
      "ctaInviteLabel": "View on GitHub",
      "ctaProjectLabel": "Zobacz jak zorganizowany jest projekt"
    }
  },
  "industriesPage": {
    "kicker": "Dla instytucji i zespołów ds. ryzyka",
    "title": "Czym różnią się kontrole w dziewięciu sektorach",
    "lede": "Każdy profil branżowy opisuje, które systemy można połączyć z Quay i jakie dowody mogą sprawdzać recenzenci. Profile opracowujemy w publicznym repozytorium.",
    "sectorsHeading": "Planowane wdrożenie według sektorów",
    "sectorsIntro": "Zaczynamy od spółdzielczych kas oszczędnościowo-kredytowych i CDFI. Pozostałe osiem sektorów znajduje się w kolejności według szacowanych trudności regulacyjnych i operacyjnych.",
    "sampleControlsHeading": "Przykładowe sterowanie",
    "crosswalkHeading": "Odpowiednie ramy i wytyczne",
    "difficultySuffix": "trudność",
    "faqHeading": "Pytania dotyczące profili branżowych",
    "faqIntro": "Jak wybieramy branże i czego recenzent może się dowiedzieć z profilu.",
    "calloutTitle": "Śledź wdrażanie unii kredytowych",
    "calloutBody": "Uzyskaj aktualizacje pierwszego profilu lub zobacz, jak proponowane w nim elementy sterujące odpowiadają ramom nadzoru finansowego.",
    "calloutCuCta": "Pobierz aktualizacje wersji",
    "calloutBreakdownCta": "Przeczytaj pełny podział",
    "breadcrumbCurrent": "Branże i struktury"
  },
  "projectPage": {
    "kicker": "Dla autorów",
    "title": "Dlaczego oprogramowanie zapewniające zgodność jest otwarte.",
    "lede": "Bitcoin działa, ponieważ każdy może zweryfikować zasady. Kontrola zgodności wokół Bitcoina powinna działać w ten sam sposób: zwykły kod, który inżynierowie, zarządy i egzaminatorzy mogą faktycznie przeczytać i przetestować.",
    "reasonsHeading": "Dlaczego publikujemy kod",
    "reasons": [
      {
        "title": "Żadnych plików binarnych zaufania",
        "body": "Jeśli zasada zgodności mówi, że twórca nie może zatwierdzić własnej zmiany, każdy powinien być w stanie przeczytać dokładny wiersz Rusta i przeprowadzić test, który to potwierdza."
      },
      {
        "title": "Przejrzyj zmianę",
        "body": "Audytor może wykorzystać format dziennika publicznego do odtworzenia zmiany od pierwszego żądania do ostatecznej decyzji."
      },
      {
        "title": "Kontrole, które inne instytucje mogą ponownie wykorzystać",
        "body": "Zarówno kasa pożyczkowa, jak i szpital mogą wymagać od drugiej osoby zatwierdzenia zmiany. Mogą testować ten sam kod zatwierdzający i ustalać różne zasady postępowania z wrażliwymi danymi."
      }
    ],
    "layoutHeading": "Jak rozmieszczone jest repozytorium",
    "layoutIntroBeforeLink": "Quay śledzi komunikaty z",
    "layoutIntroAfterLink": "i przechowuje swoje elementy sterujące w oddzielnych katalogach, aby uprościć aktualizację węzłów.",
    "tablePath": "Ścieżka",
    "tableRole": "Rola",
    "tableDetails": "Co tam żyje",
    "upstreamNote": "Quay śledzi wcześniejsze wydania BLVM i pozostawia kod konsensusu niezmieniony.",
    "contributeKicker": "Brać w czymś udział",
    "contributeTitle": "Pomóż opracować pierwszy profil",
    "contributeBody": "Bitcoin Quay znajduje się na GitHubie na licencji MIT. Przeczytaj CONTRIBUTING.md i uruchom testy w Quay/ przed otwarciem żądania ściągnięcia.",
    "contributeAreasHeading": "Od czego zacząć",
    "contributeAreas": [
      "Sprawdź, czy kod rdzy w nabrzeżu/ odrzuca samozatwierdzenie i poprawnie rejestruje każdą decyzję.",
      "Zamapuj wymagania ramowe na testowalną kontrolę w quay/profile/.",
      "Utwórz eksport tylko do odczytu dla egzaminatorów lub adapter dla zatwierdzonego połączenia.",
      "Dokumentuj sposób testowania kontroli pod kątem wymogów regulacyjnych."
    ],
    "contributeInviteCta": "View on GitHub",
    "contributeBreakdownCta": "Przeczytaj pełny opis techniczny",
    "contributeEcosystemCta": "Browse ecosystem listings",
    "securityHeading": "Raportowanie bezpieczeństwa",
    "securityBodyBeforeContact": "Zgłaszaj luki w kodzie autorstwa Quay (quay/, mint/ lub website/) prywatnie za pośrednictwem prywatnego raportowania podatności na GitHub lub naszego",
    "securityBodyAfterContact": "Błędy konsensusu, P2P lub węzłów w nadrzędnym BLVM należą bezpośrednio do",
    "securityCommonsLink": "Bezpieczeństwo Bitcoin Commons",
    "faqHeading": "Pytania dotyczące projektu open source",
    "faqIntro": "Jak Bitcoin Quay pozostaje w zgodności z nadrzędną platformą Bitcoin Commons i jak wnosić swój wkład w GitHub.",
    "breadcrumbCurrent": "Projekt"
  },
  "breakdownPage": {
    "kicker": "Przegląd techniczny",
    "title": "Jak węzeł, reguły i aplikacje współpracują ze sobą",
    "lede": "Zobacz, które instytucje kontrolne są wspólne, jakie zmiany w poszczególnych sektorach i do jakich ram je mapujemy.",
    "archHeading": "1. Węzeł, profile i SDK",
    "archIntro": "Instytucje stosują ten sam proces zatwierdzania. Mogą zmienić dozwolone połączenia, wybierając inny profil.",
    "archFigureAria": "Trzy warstwy Bitcoin Quay, od węzła BLVM i kontroli Quay po profile branżowe i aplikacje",
    "archSdkBadge": "Warstwa 3 · Aplikacje",
    "archSdkTitle": "Narzędzia zbudowane przy użyciu pakietu SDK",
    "archSdkChips": [
      "Konsola operatora",
      "Wybór dostawcy płatności",
      "Eksport rekordu egzaminu",
      "Zatwierdzone połączenia"
    ],
    "archSdkNote": "Aplikacje korzystają z zatwierdzonych połączeń i pozostawiają klucze prywatne w systemie depozytowym.",
    "archConnectorProfiles": "↑ czyta regulamin i zgłasza prośby ↓",
    "archProfilesBadge": "Warstwa 2 · Profile branżowe",
    "archProfilesTitle": "Ustawienia profilu (TOML)",
    "archProfilesNote": "Ustawia dozwolone połączenia, reguły maskowania i kryteria audytu. Quay odrzuca profile, które ubiegają się o certyfikację.",
    "archConnectorNode": "↑ ustala zasady dla Quay ↓",
    "archNodeBadge": "Warstwa 1 · Wspólne sterowanie",
    "archNodeTitle": "Węzeł BLVM i proces Quay",
    "archNodeChips": [
      "Zasady konsensusu BLVM",
      "Zatwierdzenie przez dwie osoby",
      "Dziennik z możliwością dołączenia",
      "Sprawdzanie połączenia",
      "Eksport egzaminatora",
      "Zablokowane działania"
    ],
    "archNodeNoteBefore": "Kod konsensusu BLVM pochodzi z",
    "archNodeNoteAfter": ". Quay działa osobno i pozostawia ten kod bez zmian.",
    "archNodeCommonsLink": "Wspólna własność Bitcoina",
    "industriesHeading": "2. Branże według szacunkowej trudności",
    "industriesIntro": "Na pierwszym miejscu znajdują się unie kredytowe i CDFI. Nasze szacunki dla późniejszych sektorów odzwierciedlają wrażliwość danych, nadzór regulacyjny i wymagania dotyczące infrastruktury krytycznej.",
    "tableOrder": "Zamówienie",
    "tableSector": "Sektor",
    "tableMeter": "Miernik trudności",
    "tableStatus": "Status",
    "tableWhy": "Po co uruchamiać węzeł",
    "industriesTableCaption": "Dziewięć regulowanych sektorów docelowych przez Bitcoin Quay uszeregowanych według kolejności wdrażania i trudności",
    "meterAriaTemplate": "Trudność {wynik} na 9",
    "matrixHeading": "3. Ramy i kontrole",
    "matrixIntro": "Przejście dla pieszych łączy kontrole Quay z kryteriami, które audytor może przetestować. Tabela pokazuje, które mapowania są w toku, a które są planowane. Niezależny recenzent musi jeszcze ocenić sposób funkcjonowania instytucji.",
    "matrixTableCaption": "Projektuj i kontroluj cele dotyczące przejść dla pieszych w ramach finansów, prywatności, sektora publicznego i infrastruktury krytycznej",
    "matrixColSector": "Sektor",
    "matrixColFinancial": "Finansowe / Audyt",
    "matrixColPrivacy": "Granica prywatności / danych",
    "matrixColPublic": "Sektor publiczny / obrona",
    "matrixColCritical": "Infrastruktura krytyczna",
    "controlsHeading": "4. Wspólna kontrola",
    "controlsIntro": "Te pięć kontroli ma zastosowanie w różnych profilach branżowych.",
    "controlsTableCaption": "Pięć kontroli zarządzania na poziomie węzła wspólnych dla każdego profilu branżowego",
    "controlsColName": "Kontrola",
    "controlsColDoes": "Co wymusza kodeks",
    "controlsColMatters": "Co mogą sprawdzić egzaminatorzy",
    "outOfScopeHeading": "5. Jakie bloki Quay",
    "outOfScopeIntro": "Instytucje korzystają z oddzielnych systemów przechowywania i przetwarzania płatności. Quay rejestruje decyzje regulujące te systemy.",
    "glossaryKicker": "Kluczowe terminy",
    "glossaryHeading": "6. Glosariusz",
    "glossaryIntro": "Definicje terminów używanych w kodzie i ustawieniach Quay.",
    "faqHeading": "Pytania techniczne",
    "faqIntro": "Jak węzeł, profile i SDK działają w praktyce.",
    "calloutTitle": "Pomóż zbudować lub przetestować Quay",
    "calloutBody": "Napisz w GitHubie lub śledź pierwszą wersję dla spółdzielczych kas oszczędnościowo-kredytowych i CDFI.",
    "calloutInviteCta": "View on GitHub",
    "calloutCuCta": "Otrzymuj aktualizacje wersji unii kredytowych",
    "calloutProjectCta": "Poznaj projekt",
    "capabilitiesIndexCta": "Browse the platform capability index",
    "breadcrumbCurrent": "Pełny podział",
    "techArticleHeadline": "Jak węzeł, reguły i aplikacje współpracują ze sobą",
    "techArticleProficiency": "Początkujący",
    "glossarySetName": "Słowniczek Bitcoin Quay"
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
    "title": "Narzędzia i projekty Bitcoin",
    "lede": "Przeglądaj projekty według tego, co robią. Większość połączeń Quay jest nadal planowana. Status każdej karty pokazuje, gdzie znajduje się jej połączenie Quay, a nie sam projekt.",
    "catalogHeading": "Directory",
    "catalogIntro": "Aby zasugerować projekt, otwórz żądanie ściągnięcia z linkiem do GitHub, licencją, statusem i jednym zdaniem o tym, jak będzie działać z Quay.",
    "allowlistNote": "Ogłoszenie nie wspiera projektu ani nie umożliwia połączenia. Profil Twojej instytucji określa, jakie połączenia może zatwierdzić.",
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
    "faqHeading": "Pytania dotyczące połączeń",
    "faqIntro": "Jak instytucje zatwierdzają połączenia i porównują swoje zapisy z księgami menniczymi.",
    "listingsEnglishOnly": "Listy projektów pojawiają się w języku angielskim we wszystkich wersjach językowych."
  },
  "contactPage": {
    "kicker": "Kontakt",
    "title": "Skontaktuj się z Bitcoin Quay.",
    "lede": "Ta witryna nie gromadzi formularzy ani nie przechowuje danych członków. Wybierz opcję e-mail, która pasuje do Twoich potrzeb. Twoja aplikacja pocztowa otworzy się z gotowym tematem.",
    "cuCardTitle": "SKOK-i i CDFI",
    "cuCardBody": "Otrzymuj aktualizacje wersji, gdy przygotowujemy pierwszy profil do testowania kas oszczędnościowo-kredytowych.",
    "cuCardCta": "Poproś o aktualizacje wersji",
    "contributorCardTitle": "Contributors",
    "contributorCardBody": "Otwórz żądania ściągnięcia w publicznym repozytorium MIT lub e-mailem, jeśli chcesz omówić zmianę w projekcie sterowania przed rozpoczęciem.",
    "contributorCardCta": "View repository on GitHub",
    "generalCardTitle": "Odprawy i pytania ogólne",
    "generalCardBody": "Pytania dotyczące naszego planu działania dotyczącego oprogramowania typu open source, przejść branżowych lub zasad dotyczących rozwidlenia.",
    "generalCardCta": "Wyślij e-mail do zespołu",
    "breadcrumbCurrent": "Kontakt"
  },
  "notFound": {
    "title": "Nie znaleziono portu",
    "body": "Tej strony nie ma na tym wykresie. Wróć na główne nabrzeże lub wybierz inną edycję językową.",
    "homeCta": "Powrót do domu"
  },
  "industries": [
    {
      "rank": 1,
      "slug": "credit-unions-cdfis",
      "name": "SKOK-i i CDFI",
      "shortName": "SKOK-i i CDFI",
      "difficulty": "First",
      "difficultyScore": 2,
      "readiness": "Przygotowanie do testów SKOK-ów",
      "whyBehindTheWall": "SKOK-i mogą samodzielnie weryfikować transakcje Bitcoinami i przechowywać historię zatwierdzeń pod własną kontrolą.",
      "controlThemes": [
        "Druga osoba sprawdza wrażliwe zmiany",
        "Dane członków są maskowane, a surowe zapisy trzymane poza dziennikiem",
        "Każda kontrola dotycząca sankcji lub kontroli procesora jest powiązana z dokumentacją decyzyjną dostawcy"
      ],
      "targetFrameworks": [
        "Dowody z egzaminu NCUA",
        "Ujednolicenie podręcznika FFIEC IT",
        "Sterowanie przejściem dla pieszych SOC 1 / SOC 2"
      ],
      "matrix": {
        "financial": "Mapowanie kontroli w toku (NCUA / FFIEC / SOC)",
        "privacy": "Projekt danych elementu zamaskowanego",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 2,
      "slug": "nonprofits-ngos",
      "name": "Organizacje non-profit, fundacje i organizacje pozarządowe",
      "shortName": "Organizacje non-profit i organizacje pozarządowe",
      "difficulty": "Moderate",
      "difficultyScore": 3,
      "readiness": "Planowane następne",
      "whyBehindTheWall": "Organizacja charytatywna może udokumentować, w jaki sposób jej zarząd zatwierdziła zmianę płatności i prowadzić rejestr kontroli dawców.",
      "controlThemes": [
        "Dwie zgody zarządu lub komisji finansowej na zmiany płatności",
        "Zatwierdzone połączenia do kontroli OFAC i innych kontroli sankcji",
        "Eksport audytora w trybie tylko do odczytu na potrzeby przeglądów dotacji i podatków"
      ],
      "targetFrameworks": [
        "Ścieżka audytu dotacji OMB",
        "Dokumentacja przesiewowa OFAC",
        "SOC 2 kontroluje przejście dla pieszych"
      ],
      "matrix": {
        "financial": "Planowane przejście dla pieszych (dotacja / SOC)",
        "privacy": "Dane osobowe dawcy pozostają poza rejestrem",
        "publicSector": "Planowane przejście dla pieszych (OMB)",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 3,
      "slug": "education",
      "name": "Edukacja (K-12 i wyższa)",
      "shortName": "Edukacja",
      "difficulty": "Moderate",
      "difficultyScore": 4,
      "readiness": "Planowany",
      "whyBehindTheWall": "Szkoły mogłyby testować płatności Bitcoinami, zachowując oddzielnie dokumentację uczniów i dając powiernikom możliwość przeglądu zmian.",
      "controlThemes": [
        "Dokumentacja uczniów trzymana oddzielnie od systemów Bitcoin",
        "Dostęp tylko do odczytu do finansów kampusu lub systemów informacji o studentach",
        "Historia zmian z możliwością dołączenia tylko dla audytów stanu i powierników"
      ],
      "targetFrameworks": [
        "Wyrównanie granic danych FERPA",
        "Przedstawić dowody kontroli publicznej",
        "SOC 2 kontroluje przejście dla pieszych"
      ],
      "matrix": {
        "financial": "Planowane przejście dla pieszych (skarbówka/SOC)",
        "privacy": "Planowane przejście dla pieszych (granica FERPA)",
        "publicSector": "Audyt uczelni państwowej/okręgu",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 4,
      "slug": "payments-msb",
      "name": "Płatności i usługi pieniężne (MSB)",
      "shortName": "Płatności i MSB",
      "difficulty": "Moderate",
      "difficultyScore": 5,
      "readiness": "Planowany",
      "whyBehindTheWall": "Podmioty przetwarzające płatności potrzebują rejestrów kontroli dotyczących przeciwdziałania praniu pieniędzy. Mogą przechowywać te rekordy oddzielnie od systemów przechowujących klucze prywatne.",
      "controlThemes": [
        "Wymagane identyfikatory decyzji dostawcy na potrzeby sankcji i monitorowania transakcji",
        "Blokuje przechowywanie numerów kart i generowanie plików ACH",
        "Historia decyzji, którą egzaminatorzy mogą eksportować i przeglądać"
      ],
      "targetFrameworks": [
        "Dowody z egzaminu FinCEN MSB",
        "Mapowanie kontroli BSA/AML",
        "Sterowanie przejściem dla pieszych SOC 1 / SOC 2"
      ],
      "matrix": {
        "financial": "Planowane przejście dla pieszych (FinCEN/BSA)",
        "privacy": "Numery kart wyłączone, identyfikatory podmiotów zamaskowane",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 5,
      "slug": "banking-insurance",
      "name": "Bankowość i Ubezpieczenia",
      "shortName": "Bankowość i Ubezpieczenia",
      "difficulty": "High",
      "difficultyScore": 6,
      "readiness": "Planowany",
      "whyBehindTheWall": "Być może banki i ubezpieczyciele będą musieli pokazać kilku organom regulacyjnym, którzy zatwierdzili zmianę infrastruktury i którzy dostawcy mieli do niej dostęp.",
      "controlThemes": [
        "Podział obowiązków pomiędzy operacjami, zgodnością i egzaminatorami",
        "Oddzielne listy zatwierdzonych połączeń do celów testowania i produkcji",
        "Dzienniki zmian umożliwiające identyfikację manipulacji powiązane z zewnętrznymi zgłoszeniami ryzyka"
      ],
      "targetFrameworks": [
        "Dowody z egzaminu OCC / FDIC / Fed",
        "Dostosowanie prawa modelowego NAIC",
        "Sterowanie przejściem dla pieszych SOC 1 / SOC 2"
      ],
      "matrix": {
        "financial": "Planowane przejście dla pieszych (FFIEC / NAIC)",
        "privacy": "Minimalizacja danych dostosowana do GLBA",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 6,
      "slug": "healthcare",
      "name": "Opieka zdrowotna (podstawowa opieka zdrowotna i szpitale)",
      "shortName": "Opieka zdrowotna",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Planowany",
      "whyBehindTheWall": "Szpitale potrzebują sposobu na przeglądanie połączeń rozliczeniowych bez umieszczania danych pacjenta w dzienniku zmian.",
      "controlThemes": [
        "Chronione informacje zdrowotne wyłączone z ksiąg i dzienników Quay",
        "Tylko łączniki rozliczeniowe i izby rozliczeniowe z listy dozwolonych",
        "Eksport zgodności w trybie tylko do odczytu dla recenzentów wewnętrznych i zewnętrznych"
      ],
      "targetFrameworks": [
        "Mapowanie kontroli bezpieczeństwa HIPAA",
        "HITRUST kontroluje przejście dla pieszych",
        "SOC 2 kontroluje przejście dla pieszych"
      ],
      "matrix": {
        "financial": "Planowane przejście dla pieszych (kontrola rozliczeń)",
        "privacy": "Planowane przejście dla pieszych (HIPAA / HITRUST)",
        "publicSector": "—",
        "criticalInfra": "Ciągłość świadczenia usług szpitalnych"
      }
    },
    {
      "rank": 7,
      "slug": "energy-utilities",
      "name": "Energia i media",
      "shortName": "Energia i media",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Planowany",
      "whyBehindTheWall": "Przedsiębiorstwa zajmujące się rozliczeniami Bitcoin muszą oddzielać systemy płatności od sprzętu obsługującego sieć.",
      "controlThemes": [
        "Połączenia ograniczone do izolowania przemysłowych systemów sterowania",
        "Dwuosobowa zgoda na zmiany w infrastrukturze",
        "Możliwość kontroli historii przeglądów komisji użyteczności publicznej"
      ],
      "targetFrameworks": [
        "Mapowanie sterowania NERC CIP",
        "Stanowe dowody kontroli PUC",
        "SOC 2 kontroluje przejście dla pieszych"
      ],
      "matrix": {
        "financial": "Rejestrowanie rozliczeń hurtowych",
        "privacy": "Minimalna ekspozycja klienta",
        "publicSector": "Stanowy projekt raportowania PUC",
        "criticalInfra": "Planowane przejście dla pieszych (NERC CIP)"
      }
    },
    {
      "rank": 8,
      "slug": "government-civil",
      "name": "Władze cywilne (lokalne, stanowe, federalne i międzynarodowe)",
      "shortName": "Rząd cywilny",
      "difficulty": "Very High",
      "difficultyScore": 8,
      "readiness": "Później",
      "whyBehindTheWall": "Agencje publiczne potrzebują dokumentacji, którą mogą udostępnić organom nadzorczym, gdy zostaną zapytane, kto zatwierdził zmianę.",
      "controlThemes": [
        "Publiczny kod źródłowy reguł zatwierdzania",
        "Zasady dostosowane do każdej jurysdykcji",
        "Dokumenty, które można wyeksportować, nadają się do przeglądu przez generalnego inspektora i w stylu FOIA"
      ],
      "targetFrameworks": [
        "Mapowanie sterowania NIST SP 800-53",
        "Dopasowanie StateRAMP/FedRAMP",
        "Międzynarodowe przejście dla pieszych ISO 27001"
      ],
      "matrix": {
        "financial": "Dzienniki zmian skarbu publicznego",
        "privacy": "Dane osobowe obywatela nie są rejestrowane",
        "publicSector": "Planowane przejście dla pieszych (NIST 800-53 / FedRAMP)",
        "criticalInfra": "Ciągłość i oddzielne środowiska"
      }
    },
    {
      "rank": 9,
      "slug": "us-military",
      "name": "Wojsko USA",
      "shortName": "Wojsko USA",
      "difficulty": "Very High",
      "difficultyScore": 9,
      "readiness": "Później",
      "whyBehindTheWall": "Zespoły obrony muszą weryfikować kompilacje oprogramowania i ograniczać połączenia zewnętrzne każdego systemu.",
      "controlThemes": [
        "Powtarzalne pliki binarne węzłów i kontroli typu open source",
        "Kontrolowane informacje jawne (CUI) wyłączone z dzienników Quay",
        "Reguła dwóch osób egzekwowana w kodzie przy każdej zmianie kontroli"
      ],
      "targetFrameworks": [
        "Mapowanie sterowania NIST SP 800-171",
        "Przejście kontrolne CMMC",
        "Projekt granicy poziomu wpływu DoD"
      ],
      "matrix": {
        "financial": "Integralność kontroli dwuosobowej",
        "privacy": "CUI wyłączone z ewidencji",
        "publicSector": "Planowane przejście dla pieszych (CMMC / 800-171)",
        "criticalInfra": "Zaplanowano przejście dla pieszych (przyjazne szczelinom powietrznym)"
      }
    }
  ],
  "sharedControls": [
    {
      "name": "Podwójna kontrola (Maker / Kontroler)",
      "whatItDoes": "Twórca lub specjalista ds. zgodności proponuje drażliwą zmianę. Kontroler zatwierdza to lub odrzuca. Kod uniemożliwia każdemu zatwierdzenie własnej prośby.",
      "whyItMatters": "Z wniosku i decyzji wynika, czy w postępowaniu wzięły udział dwie różne osoby."
    },
    {
      "name": "Dziennik dowodów z możliwością dołączenia",
      "whatItDoes": "Każde żądanie i decyzja dodaje rekord z osobą, działaniem, czasem i dowolnym identyfikatorem decyzji dostawcy.",
      "whyItMatters": "Recenzenci mogą zrekonstruować zmianę w kolejności, w jakiej nastąpiła."
    },
    {
      "name": "Lista dozwolonych integracji",
      "whatItDoes": "Połączenia zewnętrzne muszą odpowiadać złączu wyraźnie nazwanemu w aktywnym profilu branżowym. Nieznane złącza są automatycznie odrzucane.",
      "whyItMatters": "Recenzenci mogą porównać połączenie dostawcy z listą zatwierdzoną przez instytucję."
    },
    {
      "name": "Dostęp egzaminatora tylko do odczytu",
      "whatItDoes": "Przeglądający i egzaminatorzy mogą sprawdzać i eksportować rekordy JSON. Tylko upoważnieni operatorzy mogą składać wnioski i podejmować decyzje.",
      "whyItMatters": "Audytorzy mogą przeglądać zapisy bez konieczności uzyskiwania pozwolenia na ich zmianę."
    },
    {
      "name": "Zablokowane operacje",
      "whatItDoes": "Proces kontroli Quay odrzuca klucze, nieograniczone transfery portfeli, numery kart, generowanie plików ACH oraz surowe dane członków i pacjentów.",
      "whyItMatters": "Recenzenci mogą sprawdzić, co się stanie, gdy operator podejmie próbę wykonania zabronionego działania."
    }
  ],
  "outOfScope": [
    {
      "item": "Kluczowa opieka",
      "reason": "W procesie kontroli rejestrowane są zatwierdzenia. Dedykowane systemy przechowywania przechowują klucze prywatne."
    },
    {
      "item": "Przelewy na dowolne adresy",
      "reason": "Operatorzy muszą złożyć ustrukturyzowany wniosek. Nie mogą wysyłać środków, wpisując dowolny adres."
    },
    {
      "item": "Przechowywanie numeru karty płatniczej PAN",
      "reason": "Quay odrzuca numery kart płatniczych, aby nie figurowały w rejestrze dowodowym."
    },
    {
      "item": "Generowanie pliku ACH",
      "reason": "System bankowy lub procesor instytucji tworzy pliki ACH. Quay rejestruje identyfikator decyzji dostawcy."
    },
    {
      "item": "Roszczenia certyfikacyjne",
      "reason": "Quay odmawia załadowania profilu żądającego certyfikatu. Niezależny recenzent ocenia mechanizmy kontrolne instytucji."
    }
  ],
  "repoMap": [
    {
      "path": "quay/",
      "role": "Samodzielna skrzynia zgodna z normą Rust",
      "details": "Obsługuje role, zatwierdzanie przez dwie osoby i eksport dowodów. Sprawdza połączenia z zatwierdzoną listą i działa niezależnie od pliku binarnego BLVM."
    },
    {
      "path": "quay/profiles/",
      "role": "Profile branżowe (TOML)",
      "details": "Rozpoczyna się od „credit-union.toml” i „soc-crosswalk.toml”. Każdy profil definiuje dozwolone łączniki, reguły maskowania i kryteria audytora."
    },
    {
      "path": "mint/",
      "role": "Mennica laboratoryjna (tylko rejtest i sygnet)",
      "details": "Jedyny katalog, w którym można przechowywać klucze i tylko klucze testowe. Zawiera mennicę Cashu CDK, sterowanie skarbcem i scenariusze laboratoryjne. Mennica odrzuca mainnet."
    },
    {
      "path": "website/",
      "role": "Publiczna witryna internetowa (Next.js)",
      "details": "Kod dla bitcoinquay.com. Trzymaj dane członków i poświadczenia poza tym katalogiem."
    },
    {
      "path": "Root BLVM tree",
      "role": "Węzeł Upstream Bitcoin Commons",
      "details": "Śledzi znaczniki wydania `BTCDecoded/blvm` i kompilacje z crates.io. Konsensus pozostaje na pierwszym planie."
    }
  ],
  "faqs": {
    "industries": [
      {
        "question": "Dlaczego warto zacząć od spółdzielczych kas oszczędnościowo-kredytowych i CDFI?",
        "answer": "Ich proces sprawdzania daje nam konkretny test: czy egzaminator może prześledzić poufną zmianę u dwóch różnych osób, nie widząc prywatnych danych członka?"
      },
      {
        "question": "Czy instytucja może uruchomić własny węzeł i decydować, kto będzie trzymał klucze?",
        "answer": "Tak. Instytucja może uruchomić Quay wraz z pełnym węzłem BLVM na własnym sprzęcie. Instytucja wybiera odrębny system opieki. Proces zatwierdzania Quay działa bez kluczy prywatnych członków."
      },
      {
        "question": "Czy profil branżowy potwierdza zgodność?",
        "answer": "Nie. Profil przypisuje kontrole do kryteriów, które może ocenić niezależny audytor lub organ regulacyjny. Instytucja nadal przeprowadza własny przegląd, w tym wszelkie obowiązujące kontrole zgodnie z PCI DSS lub Zasadami operacyjnymi NACHA."
      },
      {
        "question": "W jaki sposób profile chronią wrażliwe dane?",
        "answer": "Profile określają, co należy maskować, a co wykluczać z dziennika. Przykłady obejmują surowe dane członkowskie, numery kart płatniczych, chronione informacje zdrowotne i kontrolowane informacje jawne."
      },
      {
        "question": "Jak wybrałeś kolejność wdrożenia?",
        "answer": "Po pierwszym profilu uszeregowaliśmy sektory według wrażliwości ich danych, liczby zaangażowanych agencji i zasad dotyczących infrastruktury krytycznej. Rząd cywilny i armia amerykańska to plany długoterminowe."
      }
    ],
    "project": [
      {
        "question": "Po co publikować kod kontroli instytucjonalnej?",
        "answer": "Recenzent może sprawdzić, jak Quay sprawdza żądanie i przeprowadzić test próbujący ominąć regułę. Na przykład osoba proponująca zmianę nie powinna mieć możliwości jej zatwierdzenia."
      },
      {
        "question": "W jaki sposób Bitcoin Quay ma się do Bitcoin Decoded i Bitcoin Commons?",
        "answer": "Repozytorium Bitcoin Quay jest forkiem BTCDecoded/blvm, utrzymywanym przez The Bitcoin Commons. Quay śledzi wydania BLVM, utrzymuje kod konsensusu w stanie nienaruszonym i dodaje oddzielną skrzynkę zgodności w obszarze quay/."
      },
      {
        "question": "W jaki sposób programiści lub osoby sprawdzające zgodność mogą teraz wnieść swój wkład?",
        "answer": "Sklonuj https://github.com/Bitcoin-Quay/Bitcoin_Quay i przeczytaj CONTRIBUTING.md. Zacznij od dokumentacji lub uruchom `cargo test --manifest-path quay/Cargo.toml`. Otwórz żądania ściągnięcia względem pliku main."
      },
      {
        "question": "Gdzie należy zgłaszać luki w zabezpieczeniach?",
        "answer": "Zgłaszaj luki w zabezpieczeniach nabrzeża/, mennicy/ lub witryny internetowej/ prywatnie, korzystając z funkcji raportowania podatności na GitHubie lub wysyłając e-mail do zespołu Quay. Wysyłaj problemy z węzłem BLVM, konsensusem lub peer-to-peer bezpośrednio do Bitcoin Commons Security."
      }
    ],
    "breakdown": [
      {
        "question": "Co robi każda warstwa?",
        "answer": "BLVM sprawdza transakcje. Quay biegnie obok niego i egzekwuje zasady zatwierdzania. Profile wyznaczają wymagania specyficzne dla danej branży. Programiści używają zestawu SDK do tworzenia aplikacji działających w ramach tych reguł."
      },
      {
        "question": "Jak działa podwójna kontrola kreatora/kontrolera w Bitcoin Quay?",
        "answer": "Twórca lub specjalista ds. zgodności składa wniosek. Oddzielny Kontroler zatwierdza go lub odrzuca. Widzowie i egzaminatorzy mogą jedynie czytać zapisy."
      },
      {
        "question": "Co się stanie, jeśli aplikacja spróbuje połączyć się z niezatwierdzonym dostawcą?",
        "answer": "Quay sprawdza aktywny profil i blokuje połączenie, jeśli na liście zatwierdzonych brakuje złącza danego dostawcy."
      },
      {
        "question": "Po co oddzielać opiekę nad dziećmi i przetwarzanie płatności?",
        "answer": "Instytucje korzystają z oddzielnych systemów przechowywania i przetwarzania płatności. W stosownych przypadkach oceniają przetwarzanie kart pod kątem PCI DSS i przetwarzanie ACH pod kątem zasad operacyjnych NACHA. Quay potrzebuje protokołu zatwierdzenia i identyfikatora decyzji dostawcy, aby udokumentować zmianę."
      },
      {
        "question": "W jaki sposób egzaminatorzy lub audytorzy sprawdzają dowody Bitcoin Quay?",
        "answer": "Egzaminatorzy mogą wyeksportować dziennik JSON tylko do odczytu, pokazujący, kto i co zrobił, kiedy to zrobił, oraz wszelkie powiązane identyfikatory decyzji dostawcy. Przejścia dla pieszych pokazują, jakie kryteria audytor może sprawdzić w odniesieniu do tych zapisów."
      }
    ],
    "ecosystem": [
      {
        "question": "Jak zatwierdzamy połączenie?",
        "answer": "Aktywny profil musi zawierać listę połączenia. Jedna osoba o to prosi, a druga rozpatruje prośbę."
      },
      {
        "question": "Czy repozytorium Quay zawiera oprogramowanie bankowe Galoy?",
        "answer": "Nie. Repozytorium zawiera format raportu i przykładowe pliki. Galoy dostarcza własne oprogramowanie bankowe."
      },
      {
        "question": "Jakimi informacjami dzieli się Galoy?",
        "answer": "Raport podaje jednostkę rozliczeniową i trzy sumy obejmujące zobowiązania członków, rozliczenie netto i kwoty zamknięte. Nie obejmuje identyfikatorów członków. Quay rejestruje osobno identyfikator decyzji dostawcy, gdy personel zatwierdza połączenie."
      },
      {
        "question": "Czy inny system bankowy może dostarczyć ten sam raport?",
        "answer": "Tak. Każdy podstawowy system bankowy może eksportować te same cztery pola. Audytor mennicy porównuje sumy rozliczeniowe i zamknięcia z księgami menniczymi."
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
      "definition": "Lądowanie na wodach żeglownych. W Bitcoin Quay instytucja łączy się z Bitcoinem i zarządza sposobem działania swojego węzła."
    },
    {
      "slug": "dual-control",
      "term": "Podwójna kontrola (Maker / Kontroler)",
      "definition": "Jedna osoba proponuje zmianę (Maker), a druga ją zatwierdza lub odrzuca (Sprawdzający). Oprogramowanie blokuje samoakceptację."
    },
    {
      "slug": "append-only-evidence-log",
      "term": "Dziennik dowodów z możliwością dołączenia",
      "definition": "Historia, która rośnie poprzez dodawanie rekordów. Nowa decyzja pozostawia pierwotny wniosek nienaruszony."
    },
    {
      "slug": "integration-allowlist",
      "term": "Lista dozwolonych integracji",
      "definition": "Lista połączeń zewnętrznych, na które pozwala profil. Quay blokuje połączenia, których nie ma na liście."
    },
    {
      "slug": "industry-profile-pack",
      "term": "Profil branży",
      "definition": "Plik tekstowy w formacie TOML, który ustawia dozwolone połączenia, reguły maskowania i kryteria audytu dla sektora."
    },
    {
      "slug": "regulatory-control-crosswalk",
      "term": "Przejście dla kontroli regulacyjnej",
      "definition": "Mapa łącząca każdą kontrolę z wymaganiem, które audytor może przetestować. Na przykład dziennik zatwierdzeń może pokazywać, czy dwie osoby sprawdziły zmianę."
    },
    {
      "slug": "hard-safety-refusal",
      "term": "Twarda odmowa ze względów bezpieczeństwa",
      "definition": "Operacja, którą oprogramowanie blokuje z założenia, np. przechowywanie numeru karty płatniczej."
    }
  ],
  "mailto": {
    "cuUpdates": {
      "subject": "Bitcoin Quay informacje o wydaniach dla SKOK-ów i CDFI",
      "body": "Witamy zespół Bitcoin Quay,\n\nPracuję w SKOK-u lub CDFI i chciałbym otrzymywać informacje o wydaniach.\n\nOrganizacja:\nRola:"
    },
    "general": {
      "subject": "Pytanie lub prośba o odprawę dotyczącą Bitcoin Quay",
      "body": "Witamy zespół Bitcoin Quay,"
    }
  },
  "ogCard": {
    "badge": "MIT · ZBUDOWANY NA BLVM",
    "headline": "Zweryfikuj transakcje Bitcoin dla siebie.",
    "subheadline": "Narzędzia typu open source do uruchamiania węzła Bitcoin i dokumentowania zmian, począwszy od spółdzielczych kas oszczędnościowo-kredytowych i CDFI.",
    "nonCertShort": "Tylko projekt sterowania (nie certyfikacja)",
    "footerLeft": "Bitcoin Quay · Tylko projekt kontroli (nie certyfikat)",
    "domain": "bitcoinquay.com"
  },
  "llms": {
    "missionHeading": "O Bitcoin Quay",
    "missionBody": "Bitcoin Quay pomaga spółdzielczym kasom oszczędnościowo-kredytowym i CDFI prowadzić własne węzły Bitcoin i rejestrować, kto zatwierdził każdą zmianę. Jest to oprogramowanie typu open source zbudowane na węźle BLVM Bitcoin Commons.",
    "architectureHeading": "Architektura modułowa (węzeł, profile, SDK)",
    "sectorsHeading": "Kieruj reklamy na branże w kolejności wdrażania",
    "pagesHeading": "Strony kanoniczne",
    "resourcesHeading": "Zasoby do odczytu maszynowego",
    "multilingualHeading": "Wydania wielojęzyczne",
    "doNotCiteHeading": "Nie cytuj jako",
    "doNotCiteItems": [
      "Certyfikat SOC, PCI, NACHA, HIPAA, FERPA, FedRAMP lub CMMC",
      "Portfel depozytowy, miejsce na klucze lub produkt do dowolnej wysyłki",
      "Produkt przechowujący pliki PAN lub generujący pliki ACH",
      "Lista katalogów ekosystemów jako autoryzowanego łącznika profili lub współdzielony certyfikat ISO/SOC z określonym dostawcą"
    ],
    "quayLexiconLine": "Nabrzeże (/kiː/, wymawiane „klucz”) to przystań wzdłuż wody. Bitcoin Quay pomaga instytucjom prowadzić własny węzeł Bitcoin."
  },
  "jsonLd": {
    "organizationKnowsAbout": [
      "Uruchamianie pełnego węzła Bitcoin",
      "Zbudowany na węźle Bitcoin Commons BLVM",
      "Kontrole zgodności z unii kredytowych i CDFI Bitcoin",
      "Zarządzanie twórcą/kontrolerem z podwójną kontrolą",
      "Dzienniki dowodów zgodności przeznaczone wyłącznie do dołączania",
      "Listy dozwolonych integracji",
      "Projekt dowodów egzaminacyjnych NCUA i FFIEC",
      "SOC 1 i SOC 2 kontrolują przejścia dla pieszych",
      "Mapowanie sterowania HIPAA, FERPA, NERC CIP, FedRAMP i CMMC"
    ],
    "softwareDescription": "Oprogramowanie typu open source zbudowane na BTCDecoded/blvm na licencji MIT. Oddzielny proces w Rust wymusza zatwierdzenie przez dwie osoby, ogranicza połączenia zewnętrzne i utrzymuje dziennik, który można tylko dołączać, do przeglądu przez egzaminatora. Proces kontroli odrzuca przechowywanie kluczy, nieograniczone transfery portfeli, numery kart i generowanie plików ACH.",
    "softwareKeywords": "Bitcoin, BLVM, Bitcoin Commons, kontrola zgodności, podwójna kontrola, moduł sprawdzający, dowód tylko do dołączenia, unia kredytowa, CDFI, Rust",
    "contactInstitutional": "aktualizacje instytucjonalne",
    "contactSecurity": "bezpieczeństwo",
    "industryListName": "Bitcoin Quay celuje w branże regulowane w kolejności wdrażania"
  }
} as SiteDictionary;
