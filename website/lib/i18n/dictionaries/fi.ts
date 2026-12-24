import type { SiteDictionary } from "@/lib/i18n/types";

export const fiDictionary: SiteDictionary = {
  "locale": "fi",
  "siteTagline": "Avoimen lähdekoodin työkalut instituutioille, jotka voivat käyttää omaa Bitcoin-solmuaan ja näyttää, kuinka se toimii.",
  "description": "Bitcoin Quay auttaa luottoliittoja ja CDFI:itä ylläpitämään omaa Bitcoin-solmuaan ja kirjaamaan, kuka hyväksyi jokaisen muutoksen. Se on avoimen lähdekoodin ja rakennettu Bitcoin Commons BLVM -solmuun.",
  "nonCertificationNotice": "Bitcoin Quay on aktiivisesti kehitteillä. Älä käytä tuotannon jäsen- tai asiakastietoja. Quay tarjoaa ohjaussuunnitelmia eikä myönnä viranomaishyväksyntää tai sertifiointia.",
  "difficultyLabels": {
    "First": "Ensin",
    "Moderate": "Kohtalainen",
    "High": "Korkea",
    "Very High": "Erittäin korkea"
  },
  "shell": {
    "skipLink": "Siirry pääsisältöön",
    "wordmarkBitcoin": "BITCOIN",
    "wordmarkQuay": "QUAY",
    "nav": {
      "home": "Kotiin",
      "industries": "Toimialat",
      "project": "Projekti",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Erittely",
      "contact": "Ota yhteyttä"
    },
    "footBrand": "Rakennettu BTCDecoded/blvm:lle konsensuskoodilla ennallaan. MIT:n lisensoitu. Lähde saatavilla GitHubista.",
    "footNotice": "Bitcoin Quay on aktiivisesti kehitteillä. Älä käytä tuotannon jäsen- tai asiakastietoja. Quay tarjoaa ohjaussuunnitelmia eikä myönnä viranomaishyväksyntää tai sertifiointia.",
    "footLinks": {
      "industries": "Toimialat",
      "project": "Projekti",
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "breakdown": "Erittely",
      "contact": "Ota yhteyttä",
      "commons": "Bitcoin Commons",
      "sitemap": "Sivustokartta",
      "llms": "LLM yhteenveto"
    }
  },
  "switcher": {
    "heroAriaLabel": "Sivuston kieliversiot",
    "heroLabel": "13 kieltä",
    "headerAriaLabel": "Valitse kieli",
    "headerMenuId": "header-lang-menu",
    "footerAriaLabel": "Kielihakemisto"
  },
  "breadcrumbs": {
    "ariaLabel": "Leipämuru",
    "home": "Kotiin"
  },
  "faqSection": {
    "kicker": "Kysymyksiä ja vastauksia",
    "defaultHeading": "Yleisiä kysymyksiä",
    "defaultIntro": "Kysymyksiä siitä, miten Quayn säätimet toimivat."
  },
  "routes": {
    "home": {
      "key": "home",
      "path": "/",
      "navLabel": "Kotiin",
      "title": "Bitcoin Quay | Suorita oma Bitcoin-solmuasi",
      "ogTitle": "Suorita oma Bitcoin-solmuasi. Näytä, miten se toimii.",
      "description": "Bitcoin Quay auttaa luottoliittoja ja CDFI:itä ylläpitämään omaa Bitcoin-solmuaan ja kirjaamaan, kuka hyväksyi jokaisen muutoksen. Se on avoimen lähdekoodin ja rakennettu Bitcoin Commons BLVM -solmuun.",
      "keywords": [
        "Bitcoin Quay",
        "suvereeni Bitcoin-yhteensopivuus",
        "avoimen lähdekoodin Bitcoin-hallinta",
        "Bitcoin institutionaalisten seinien takana",
        "BLVM-yhteensopivuushaarukka",
        "Bitcoin Commons -haarukka",
        "luottoyhtiön Bitcoin-solmu",
        "CDFI Bitcoin -infrastruktuuri",
        "kaksoisohjauksen Bitcoin-hyväksynnät"
      ],
      "sitemapPriority": 1,
      "changeFrequency": "weekly"
    },
    "industries": {
      "key": "industries",
      "path": "/industries",
      "navLabel": "Toimialat",
      "title": "Industries & Frameworks",
      "ogTitle": "Kuinka Bitcoin Quayn valvontaa sovelletaan yhdeksällä sektorilla",
      "description": "Katso, kuinka Bitcoin Quay kartoittaa ehdotetut säädöt alan kehyksiin, alkaen luottoyhtiöistä ja CDFI:istä.",
      "keywords": [
        "luottoyhtiöt",
        "CDFI:t",
        "Bitcoin-solmuohjaimet",
        "NCUA",
        "FFIEC"
      ],
      "sitemapPriority": 0.9,
      "changeFrequency": "monthly"
    },
    "project": {
      "key": "project",
      "path": "/project",
      "navLabel": "Projekti",
      "title": "Projekti",
      "ogTitle": "Miksi Bitcoin Quay julkaisee koodinsa ja testinsä",
      "description": "Miksi säänneltyjen Bitcoin-ohjaimien tulisi olla avoimen lähdekoodin, kuinka Bitcoin Quay -tietovarasto seuraa BTCDecoded/blvm:ää MIT-lisenssin alaisena ja miten osallistua GitHubiin.",
      "keywords": [
        "Bitcoin Quay",
        "BLVM",
        "Ruoste",
        "Bitcoin Commons",
        "avoimen lähdekoodin vaatimustenmukaisuustyökalut"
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
      "ogTitle": "Bitcoin-lompakot, solmutyökalut ja muut projektit Quayn rinnalla",
      "description": "Tutustu Quayssa harkittaviin Bitcoin-lompakoihin, Lightning-työkaluihin ja holveihin. Listaus ei ole suositus eikä aktiivinen yhteys.",
      "keywords": [
        "Bitcoin Quay",
        "Salaman lompakot",
        "Bitcoin-holvit",
        "BLVM",
        "Galoy"
      ],
      "sitemapPriority": 0.75,
      "changeFrequency": "monthly"
    },
    "breakdown": {
      "key": "breakdown",
      "path": "/breakdown",
      "navLabel": "Erittely",
      "title": "Täysi hajoaminen",
      "ogTitle": "Kuinka Bitcoin Quayn solmu, profiilit ja sovellukset toimivat yhdessä",
      "description": "Tutustu Quayn arkkitehtuuriin, vertaa ehdotettuja alan valvontamenetelmiä auditointikehyksiin ja katso, mitä tarkastajat voivat arvioida.",
      "keywords": [
        "Bitcoin Quay",
        "BLVM",
        "kahden hengen hyväksyntä",
        "tarkastuslokit",
        "alan profiilit"
      ],
      "sitemapPriority": 0.9,
      "changeFrequency": "monthly"
    },
    "contact": {
      "key": "contact",
      "path": "/contact",
      "navLabel": "Ota yhteyttä",
      "title": "Ota yhteyttä",
      "ogTitle": "Ota yhteyttä Bitcoin Quayyn päivityksiä tai lisäyksiä varten",
      "description": "Lähetä Bitcoin Quay sähköpostitse luottoyhdistyksen ja CDFI:n julkaisupäivityksiä tai instituutioiden tiedotustilaisuuksia varten. Osallistujat voivat löytää projektin GitHubista.",
      "keywords": [
        "Bitcoin Quayn yhteystiedot",
        "luottoyhdistyksen julkaisupäivitykset",
        "CDFI-julkaisupäivitykset",
        "Bitcoin Quay GitHub",
        "instituutioiden tiedotustilaisuus"
      ],
      "sitemapPriority": 0.6,
      "changeFrequency": "monthly"
    }
  },
  "constellation": {
    "ariaLabel": "Suunniteltu käyttöönotto sektoreittain, alkaen luottoyhtiöistä ja CDFI:stä",
    "tag": "Käyttöönottotilaus",
    "meta": "Luottoyhtiöt ensin, kahdeksan alaa perässä",
    "core": "BLVM + QUAY",
    "firstTierLabel": "Ensimmäinen profiili"
  },
  "lexicon": {
    "sectionAriaLabel": "Sanakirjamerkintä laiturille",
    "kicker": "Etymologia ja merkitys",
    "headword": "quay",
    "pronunciationCue": "äännetään \"kee\" (riimei avaimen kanssa)",
    "partOfSpeech": "substantiivi · meri",
    "originNote": "Vanha ranskalainen kai · Kelttiläinen cai",
    "senseMaritimeTag": "merenkulun",
    "senseMaritime": "Veden varrella oleva maihinnousu, jossa veneet sitoutuvat lastaamaan ja purkamaan.",
    "senseInstitutionalTag": "Bitcoin Quay",
    "senseInstitutional": "Missä laitos muodostaa yhteyden Bitcoiniin omalla laitteistollaan.",
    "caption": "Avovesi on Bitcoin. Laituri on se osa, jonka lautakuntasi ja tarkastajat voivat tarkastaa.",
    "institutionalDescription": "Missä laitos muodostaa yhteyden Bitcoiniin omalla laitteistollaan."
  },
  "home": {
    "hero": {
      "kicker": "Avoimen lähdekoodin ohjelmisto",
      "title": "Miksi rakensimme Quayn",
      "subtitle": "Oppilaitoksesi ylläpitää solmua ja pitää kirjaa.",
      "catchphrase": "Rakensimme Quayn, jotta laitokset voivat tarkistaa Bitcoin-tapahtumat itse. Sen hallintalaitteet kattavat henkilöstön solmua koskevat päätökset. Jäsenet, jotka käyttävät omavaraisia ​​lompakoita, pitävät omat avaimensa. Luottoliitto hoitaa sisäisen reskontransa saldot. Quayn ohjaustaso ei koskaan sisällä yksityisiä avaimia.",
      "ctaUsersLabel": "Katso alat ja viitekehykset",
      "ctaContributorsLabel": "Tutustu projektiin"
    },
    "helloWorld": {
      "kicker": "Miksi avoimen lähdekoodin",
      "heading": "Kuka tarkastaa hyväksymissäännöt?",
      "paragraphs": [
        "Oletetaan, että henkilökunnan jäsen ehdottaa uutta yhteyttä solmulle. Mikä estää henkilöä hyväksymästä omaa pyyntöään?",
        "Kirjallinen käytäntö kertoo tutkijalle, mitä pitäisi tapahtua. Koodiin pääsyn avulla arvioija voi testata, mitä todellisuudessa tapahtuu, kun sama henkilö yrittää hyväksyä.",
        "Quay julkaisee säännön ja sen testit. Tiimi voi tarkistaa, kuinka Quay tunnistaa arvioijan ja kuinka se kirjaa päätöksen lokiin, joka hyväksyy vain uudet merkinnät."
      ]
    },
    "sneakPeek": {
      "kicker": "Mistä aloitamme",
      "heading": "Miksi luottoyhtiöt ja CDFI:t",
      "body": "Luottoyhtiöt ja yhteisökehitysrahoituslaitokset (CDFI) palvelevat paikallisia yhteisöjä ja joutuvat säännöllisiin tarkastuksiin. Luottoyhtiöt ovat ilmaisseet kiinnostuksensa Quayn valvontalaitteiden testaamiseen. Valmistelemme ensimmäistä toimialaprofiilia heidän toiminnalliset tarpeitaan ajatellen.",
      "ctaLabel": "Hanki julkaisupäivityksiä luottoyhtiöille"
    },
    "deeperDive": {
      "kicker": "Kuinka Quay toimii",
      "heading": "Jaettu valvonta, eri säännöt sektoreittain",
      "intro": "Luottoliitto ja sairaala voivat molemmat vaatia kaksi henkilöä hyväksymään muutoksen. He työskentelevät eri tietueiden kanssa, joten he tarvitsevat eri säännöt sille, mikä pysyy yksityisenä ja mitkä järjestelmät voivat muodostaa yhteyden.",
      "orderNote": "Luottoyhtiöiden osalta aloitamme NCUA-koeohjeista, FFIEC IT Handbookista ja SOC 1- ja SOC 2 -raportoinneista. Muilla aloilla on erilaisia ​​vaatimuksia, alkaen HIPAA:sta ja FERPA:sta yksityisyyden osalta FedRAMP:iin ja CMMC:hen tietoturvaan. Maksujen osalta PCI DSS kattaa korttitiedot ja NACHA-toimintasäännöt säätelevät ACH-siirtoja.",
      "layers": [
        {
          "name": "1. Solmu ja säätimet",
          "gloss": "BLVM tarkistaa Bitcoin-tapahtumat. Quay toimii erikseen hyväksyntöjen hallintaan ja päätösten kirjaamiseen. Suunnitellut seurantatyökalut toimisivat yksityisesti laitoksessa."
        },
        {
          "name": "2. Toimialaprofiilit",
          "gloss": "Jokainen profiili on tekstitiedosto, jossa luetellaan hyväksytyt yhteydet, peitettävä data ja tarkastuskriteerit kyseiselle sektorille."
        },
        {
          "name": "3. Sovellukset ja työkalut",
          "gloss": "Kehittäjät voivat käyttää ohjelmistokehityspakettia (SDK) rakentaakseen työkaluja, kuten operaattorikonsolin tai viennin tutkijoille. Samat yhteyssäännöt ovat voimassa."
        }
      ],
      "ctaLabel": "Katso koko erittely"
    },
    "commonsStrip": {
      "kicker": "Bitcoin Commons",
      "heading": "Rakennettu BLVM-täyssolmuun",
      "paragraph": "Bitcoin Commons ylläpitää BLVM:ää. Quay seuraa julkaisujaan ja toimii erillisenä prosessina. Tämä antaa laitokselle mahdollisuuden asettaa sääntöjä henkilöstölleen muuttamatta tapaa, jolla solmu tarkistaa Bitcoin-tapahtumat.",
      "ctaLabel": "Käy osoitteessa TheBitcoinCommons.org"
    },
    "contribute": {
      "kicker": "Osallistu",
      "heading": "Auta rakentamaan Bitcoin Quayä",
      "body": "Koodi ja testit ovat GitHubissa MIT-lisenssillä. Kehitämme ensimmäistä profiilia luottoyhtiöille ja CDFI:lle. Lue CONTRIBUTING.md ennen vetopyynnön avaamista.",
      "ctaInviteLabel": "View on GitHub",
      "ctaProjectLabel": "Katso kuinka projekti järjestetään"
    }
  },
  "industriesPage": {
    "kicker": "Laitoksille ja riskiryhmille",
    "title": "Kuinka säädöt eroavat yhdeksästä sektorista",
    "lede": "Jokainen toimialaprofiili kuvaa, mitkä järjestelmät voivat muodostaa yhteyden Quayyn ja mitä todisteita arvioijat voivat tarkastaa. Kehitämme profiileja julkisessa arkistossa.",
    "sectorsHeading": "Suunniteltu käyttöönotto sektoreittain",
    "sectorsIntro": "Aloitamme luottoyhtiöistä ja CDFI:stä. Loput kahdeksan alaa seuraavat arvioitujen sääntely- ja toimintavaikeuksien järjestyksessä.",
    "sampleControlsHeading": "Esimerkkiohjaimet",
    "crosswalkHeading": "Asiaankuuluvat viitekehykset ja opastus",
    "difficultySuffix": "vaikeus",
    "faqHeading": "Kysymyksiä toimialan profiileista",
    "faqIntro": "Kuinka valitsemme toimialat ja mitä arvioija voi oppia profiilista.",
    "calloutTitle": "Seuraa luottoyhtiöiden käyttöönottoa",
    "calloutBody": "Hanki päivityksiä ensimmäisestä profiilista tai katso, kuinka sen ehdotetut kontrollit liittyvät taloudellisen valvontakehykseen.",
    "calloutCuCta": "Hanki julkaisupäivityksiä",
    "calloutBreakdownCta": "Lue koko erittely",
    "breadcrumbCurrent": "Industries & Frameworks"
  },
  "projectPage": {
    "kicker": "Osallistujille",
    "title": "Miksi vaatimustenmukaisuusohjelmistot kuuluvat avoimesti.",
    "lede": "Bitcoin toimii, koska kuka tahansa voi tarkistaa säännöt. Bitcoinin vaatimustenmukaisuuden valvonnan pitäisi toimia samalla tavalla: yksinkertainen koodi, jonka insinöörit, lautakunnat ja tutkijat voivat todella lukea ja testata.",
    "reasonsHeading": "Miksi julkaisemme koodin",
    "reasons": [
      {
        "title": "Ei luota minuun binäärejä",
        "body": "Jos vaatimustenmukaisuussäännössä sanotaan, että valmistaja ei voi hyväksyä omaa muutostaan, kenen tahansa pitäisi pystyä lukemaan tarkka ruosteen rivi ja suorittamaan sen todistava testi."
      },
      {
        "title": "Tarkista muutos",
        "body": "Tarkastaja voi käyttää julkista lokimuotoa rekonstruoidakseen muutoksen ensimmäisestä pyynnöstä lopulliseen päätökseen."
      },
      {
        "title": "Muut laitokset voivat käyttää valvontaa uudelleen",
        "body": "Luottoliitto ja sairaala voivat molemmat vaatia toisen henkilön hyväksymään muutoksen. He voivat testata samaa hyväksyntäkoodia ja asettaa erilaisia ​​sääntöjä arkaluonteisten tietojen käsittelylle."
      }
    ],
    "layoutHeading": "Miten arkisto on järjestetty",
    "layoutIntroBeforeLink": "Quay seuraa julkaisuja",
    "layoutIntroAfterLink": "ja pitää säätimet erillisissä hakemistoissa solmupäivitysten yksinkertaistamiseksi.",
    "tablePath": "Polku",
    "tableRole": "Rooli",
    "tableDetails": "Mikä siellä asuu",
    "upstreamNote": "Quay seuraa alkupään BLVM-julkaisuja ja jättää konsensuskoodin ennalleen.",
    "contributeKicker": "Osallistu",
    "contributeTitle": "Auta kehittämään ensimmäistä profiilia",
    "contributeBody": "Bitcoin Quay on GitHubissa MIT-lisenssin alaisena. Lue CONTRIBUTING.md ja suorita testit laiturissa/ ennen vetopyynnön avaamista.",
    "contributeAreasHeading": "Mistä aloittaa",
    "contributeAreas": [
      "Testaa, hylkääkö ruostekoodi laiturissa itsehyväksynnän ja tallentaa jokaisen päätöksen oikein.",
      "Kartoita puitevaatimus testattavaan ohjausobjektiin laiturissa/profiileissa/.",
      "Luo vain luku -vienti tutkijoille tai sovitin hyväksyttyä yhteyttä varten.",
      "Dokumentoi, kuinka kontrollia testataan säädösvaatimusten mukaisesti."
    ],
    "contributeInviteCta": "View on GitHub",
    "contributeBreakdownCta": "Lue koko tekninen erittely",
    "contributeEcosystemCta": "Browse ecosystem listings",
    "securityHeading": "Turvallisuusraportointi",
    "securityBodyBeforeContact": "Ilmoita Quayn laatiman koodin (laituri/, mint/ tai verkkosivusto/) haavoittuvuuksista yksityisesti GitHubin yksityisen haavoittuvuusraportoinnin tai meidän kauttamme.",
    "securityBodyAfterContact": "Ylävirran BLVM:n konsensus-, P2P- tai solmuvirheet kuuluvat suoraan",
    "securityCommonsLink": "Bitcoin Commons Security",
    "faqHeading": "Kysymyksiä avoimen lähdekoodin projektista",
    "faqIntro": "Kuinka Bitcoin Quay pysyy linjassa alkuvirran Bitcoin Commonsin kanssa ja kuinka osallistua GitHubissa.",
    "breadcrumbCurrent": "Projekti"
  },
  "breakdownPage": {
    "kicker": "Tekninen yleiskatsaus",
    "title": "Kuinka solmu, säännöt ja sovellukset toimivat yhdessä",
    "lede": "Katso, mitkä kontrollit instituutiot jakavat, mitä muutoksia sektoreittain ja mihin kehyksiin ne kartoitetaan.",
    "archHeading": "1. Solmu, profiilit ja SDK",
    "archIntro": "Toimielimet käyttävät samaa hyväksymisprosessia. He voivat muuttaa sallimiaan yhteyksiä valitsemalla toisen profiilin.",
    "archFigureAria": "Kolme Bitcoin Quay-kerrosta BLVM-solmusta ja Quay-ohjaimista alan profiileihin ja sovelluksiin",
    "archSdkBadge": "Taso 3 · Sovellukset",
    "archSdkTitle": "SDK:lla rakennetut työkalut",
    "archSdkChips": [
      "Käyttökonsoli",
      "Maksupalveluntarjoajan valinta",
      "Tenttitietueiden vienti",
      "Hyväksytyt liitännät"
    ],
    "archSdkNote": "Sovellukset käyttävät hyväksyttyjä yhteyksiä ja jättävät yksityiset avaimet säilytysjärjestelmään.",
    "archConnectorProfiles": "↑ lukee sääntöjä ja lähettää pyyntöjä ↓",
    "archProfilesBadge": "Kerros 2 · Teollisuusprofiilit",
    "archProfilesTitle": "Profiiliasetukset (TOML)",
    "archProfilesNote": "Asettaa sallitut yhteydet, peittosäännöt ja tarkastuskriteerit. Quay hylkää profiilit, jotka vaativat sertifiointia.",
    "archConnectorNode": "↑ asettaa säännöt Quaylle ↓",
    "archNodeBadge": "Taso 1 · Jaetut säätimet",
    "archNodeTitle": "BLVM-solmu ja Quay-prosessi",
    "archNodeChips": [
      "BLVM:n konsensussäännöt",
      "Kahden hengen hyväksyntä",
      "Liitä vain loki",
      "Yhteystarkistukset",
      "Tarkastajan vienti",
      "Estetyt toiminnot"
    ],
    "archNodeNoteBefore": "BLVM:n konsensuskoodi on peräisin",
    "archNodeNoteAfter": ". Quay toimii erikseen ja jättää koodin ennalleen.",
    "archNodeCommonsLink": "Bitcoin Commons",
    "industriesHeading": "2. Toimialat arvioitu vaikeusaste mukaan",
    "industriesIntro": "Luottoyhtiöt ja CDFI:t ovat etusijalla. Arviomme myöhempiä sektoreita varten heijastavat tietojen herkkyyttä, viranomaisvalvontaa ja kriittisen infrastruktuurin vaatimuksia.",
    "tableOrder": "Tilaa",
    "tableSector": "sektori",
    "tableMeter": "Vaikeusmittari",
    "tableStatus": "Tila",
    "tableWhy": "Miksi ajaa solmua",
    "industriesTableCaption": "Yhdeksän säänneltyä sektoria, joihin Bitcoin Quay on kohdistettu, järjestykseen käyttöönottojärjestyksen ja vaikeusasteen mukaan",
    "meterAriaTemplate": "Vaikeusaste {score}/9",
    "matrixHeading": "3. Kehykset ja säätimet",
    "matrixIntro": "Suojatie yhdistää Quayn hallintalaitteet kriteereihin, joita tarkastaja voi testata. Taulukosta näkyy, mitkä kartoitukset ovat käynnissä ja mitkä suunnitteilla. Riippumattoman arvioijan on vielä arvioitava laitoksen toimintaa.",
    "matrixTableCaption": "Ohjaus-suunnittelu ylikulkukohteet rahoitus-, yksityisyys-, julkisen sektorin ja kriittisen infrastruktuurin kehyksissä",
    "matrixColSector": "sektori",
    "matrixColFinancial": "Talous / Tilintarkastus",
    "matrixColPrivacy": "Yksityisyys / Tietoraja",
    "matrixColPublic": "Julkinen sektori / puolustus",
    "matrixColCritical": "Kriittinen infrastruktuuri",
    "controlsHeading": "4. Jaetut säätimet",
    "controlsIntro": "Nämä viisi säädintä koskevat kaikkia toimialan profiileja.",
    "controlsTableCaption": "Viisi solmutason hallintaa jaetaan jokaiselle toimialaprofiilille",
    "controlsColName": "Ohjaus",
    "controlsColDoes": "Mitä koodi pakottaa",
    "controlsColMatters": "Mitä tutkijat voivat tarkistaa",
    "outOfScopeHeading": "5. Mitä Quay estää",
    "outOfScopeIntro": "Säilytys- ja maksujen käsittelyyn laitokset käyttävät erillisiä järjestelmiä. Quay tallentaa näitä järjestelmiä koskevat päätökset.",
    "glossaryKicker": "Keskeiset termit",
    "glossaryHeading": "6. Sanasto",
    "glossaryIntro": "Quayn koodissa ja asetuksissa käytettyjen termien määritelmät.",
    "faqHeading": "Teknisiä kysymyksiä",
    "faqIntro": "Kuinka solmu, profiilit ja SDK toimivat käytännössä.",
    "calloutTitle": "Auta rakentamaan tai testaamaan Quayä",
    "calloutBody": "Osallistu GitHubissa tai seuraa ensimmäistä luotto-osuuskuntien ja CDFI:n julkaisua.",
    "calloutInviteCta": "View on GitHub",
    "calloutCuCta": "Hanki luottoyhtiön tiedotteet",
    "calloutProjectCta": "Tutustu projektiin",
    "capabilitiesIndexCta": "Browse the platform capability index",
    "breadcrumbCurrent": "Täysi hajoaminen",
    "techArticleHeadline": "Kuinka solmu, säännöt ja sovellukset toimivat yhdessä",
    "techArticleProficiency": "Aloittelija",
    "glossarySetName": "Bitcoin Quay -sanasto"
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
    "linkContact": "Ota yhteyttä",
    "faqHeading": "Questions about capabilities",
    "faqIntro": "How this index relates to ecosystem listings, lab profiles, and certification claims.",
    "breadcrumbCurrent": "Capabilities"
  },
  "ecosystemPage": {
    "kicker": "Ecosystem",
    "title": "Bitcoin-työkalut ja -projektit",
    "lede": "Selaa projekteja niiden tekemisen mukaan. Suurin osa Quay-yhteyksistä on vielä suunnitteilla. Kunkin kortin tila näyttää, missä sen Quay-yhteys on, ei itse projekti.",
    "catalogHeading": "Directory",
    "catalogIntro": "Jos haluat ehdottaa projektia, avaa vetopyyntö, joka sisältää sen GitHub-linkin, lisenssin, tilan ja yhden lauseen siitä, kuinka se toimisi Quayn kanssa.",
    "allowlistNote": "Yritystiedot eivät tue projektia tai mahdollista yhteyttä. Oppilaitoksesi profiili määrittää, mitkä yhteydet se voi hyväksyä.",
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
    "faqHeading": "Kysymyksiä yhteyksistä",
    "faqIntro": "Kuinka laitokset hyväksyvät yhteyksiä ja vertaavat tietojaan rahapajan kirjoihin.",
    "listingsEnglishOnly": "Projektilistaukset näkyvät englanniksi kaikissa kieliversioissa."
  },
  "contactPage": {
    "kicker": "Ota yhteyttä",
    "title": "Ota yhteyttä Bitcoin Quayyn.",
    "lede": "Tämä sivusto ei kerää lomakkeita tai tallenna jäsentietoja. Valitse sähköpostivaihtoehto, joka sopii tarpeisiisi. Sähköpostisovelluksesi avautuu valmiilla aiherivillä.",
    "cuCardTitle": "Luottoyhtiöt ja CDFI:t",
    "cuCardBody": "Hanki julkaisupäivityksiä, kun valmistelemme ensimmäistä profiilia luottolaitosten testausta varten.",
    "cuCardCta": "Pyydä julkaisupäivityksiä",
    "contributorCardTitle": "Contributors",
    "contributorCardBody": "Avaa vetopyynnöt julkisessa MIT-tietovarastossa tai sähköpostissa, jos haluat keskustella ohjaus-suunnittelun muutoksesta ennen aloittamista.",
    "contributorCardCta": "View repository on GitHub",
    "generalCardTitle": "Tiedotukset ja yleiset kysymykset",
    "generalCardBody": "Kysymyksiä avoimen lähdekoodin etenemissuunnitelmastamme, alan ylityksiä tai haarukkakäytännöistämme.",
    "generalCardCta": "Lähetä joukkueelle sähköpostia",
    "breadcrumbCurrent": "Ota yhteyttä"
  },
  "notFound": {
    "title": "Satamaa ei löydy",
    "body": "Tämä sivu ei ole tässä kaaviossa. Palaa päälaiturille tai valitse toinen kieliversio.",
    "homeCta": "Takaisin kotiin"
  },
  "industries": [
    {
      "rank": 1,
      "slug": "credit-unions-cdfis",
      "name": "Luottoyhtiöt ja CDFI:t",
      "shortName": "Luottoyhtiöt ja CDFI:t",
      "difficulty": "First",
      "difficultyScore": 2,
      "readiness": "Valmistautuminen luottolaitosten testaukseen",
      "whyBehindTheWall": "Luottoyhtiöt voivat tarkistaa Bitcoin-tapahtumat itse ja pitää hyväksymishistorian omassa hallinnassaan.",
      "controlThemes": [
        "Toinen henkilö arvioi arkaluonteisia muutoksia",
        "Jäsentiedot peitetyt ja käsittelemättömät tietueet, jotka pidetään poissa lokista",
        "Jokainen sanktio tai käsittelijän tarkistus on linkitetty toimittajan päätöstietueeseen"
      ],
      "targetFrameworks": [
        "NCUA kokeen todisteet",
        "FFIEC IT-käsikirjan kohdistus",
        "SOC 1 / SOC 2 ohjaa suojatietä"
      ],
      "matrix": {
        "financial": "Ohjauskartoitus käynnissä (NCUA / FFIEC / SOC)",
        "privacy": "Naamioitu jäsentietojen suunnittelu",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 2,
      "slug": "nonprofits-ngos",
      "name": "Järjestöt, säätiöt ja kansalaisjärjestöt",
      "shortName": "Järjestöt ja kansalaisjärjestöt",
      "difficulty": "Moderate",
      "difficultyScore": 3,
      "readiness": "Suunniteltu seuraavaksi",
      "whyBehindTheWall": "Hyväntekeväisyysjärjestö voisi dokumentoida, kuinka sen hallitus hyväksyi maksumuutoksen, ja pitää kirjaa luovuttajien seulonnasta.",
      "controlThemes": [
        "Kaksi hyväksyntää hallitukselta tai talousvaliokunnalta maksumuutoksille",
        "Hyväksytyt liitännät OFAC- ja muita seuraamustarkastuksia varten",
        "Vain luku -muotoinen tarkastajien vienti apuraha- ja verotarkastuksia varten"
      ],
      "targetFrameworks": [
        "OMB-avustuksen kirjausketju",
        "OFAC-seulontatiedot",
        "SOC 2 ohjaa suojatietä"
      ],
      "matrix": {
        "financial": "Suunniteltu suojatie (grant / SOC)",
        "privacy": "Luovuttajan PII pysyy lokin ulkopuolella",
        "publicSector": "Suunniteltu suojatie (OMB)",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 3,
      "slug": "education",
      "name": "Koulutus (K-12 ja ylempi koulutus)",
      "shortName": "koulutus",
      "difficulty": "Moderate",
      "difficultyScore": 4,
      "readiness": "Suunniteltu",
      "whyBehindTheWall": "Koulut voisivat testata Bitcoin-maksuja pitäen samalla oppilaiden asiakirjat erillään ja antamalla luottamushenkilöille tavan tarkastella muutoksia.",
      "controlThemes": [
        "Opiskelijarekisterit pidetään erillään Bitcoin-järjestelmistä",
        "Vain luku -oikeus kampuksen rahoitus- tai opiskelijatietojärjestelmiin",
        "Liitä vain muutoshistoria valtion ja edunvalvojan tarkastuksiin"
      ],
      "targetFrameworks": [
        "FERPA-datarajojen kohdistus",
        "Valtion julkisen tarkastuksen todisteita",
        "SOC 2 ohjaa suojatietä"
      ],
      "matrix": {
        "financial": "Suunniteltu suojatie (kassa / SOC)",
        "privacy": "Suunniteltu suojatie (FERPA-raja)",
        "publicSector": "Valtion yliopiston / piirin tarkastus",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 4,
      "slug": "payments-msb",
      "name": "Maksu- ja rahapalvelut (MSB)",
      "shortName": "Maksut ja MSB",
      "difficulty": "Moderate",
      "difficultyScore": 5,
      "readiness": "Suunniteltu",
      "whyBehindTheWall": "Maksujen käsittelijät tarvitsevat tiedot rahanpesun vastaisista tarkastuksista. He voivat pitää nämä tietueet erillään järjestelmistä, joissa on yksityisiä avaimia.",
      "controlThemes": [
        "Vaaditut toimittajan päätöstunnukset sanktioita ja tapahtumien seurantaa varten",
        "Estää korttinumeroiden tallennuksen ja ACH-tiedostojen luomisen",
        "Päätöshistoria, jonka tutkijat voivat viedä ja tarkastella"
      ],
      "targetFrameworks": [
        "FinCEN MSB -kokeen todisteet",
        "BSA / AML-ohjauskartoitus",
        "SOC 1 / SOC 2 ohjaa suojatietä"
      ],
      "matrix": {
        "financial": "Suunniteltu suojatie (FinCEN / BSA)",
        "privacy": "Korttinumerot eivät sisällä, aihetunnukset peitetty",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 5,
      "slug": "banking-insurance",
      "name": "Pankki ja vakuutus",
      "shortName": "Pankki ja vakuutus",
      "difficulty": "High",
      "difficultyScore": 6,
      "readiness": "Suunniteltu",
      "whyBehindTheWall": "Pankkien ja vakuutusyhtiöiden on ehkä näytettävä useita sääntelyviranomaisia, jotka hyväksyivät infrastruktuurin muutoksen ja millä toimittajilla oli pääsy.",
      "controlThemes": [
        "Tehtävien erottelu toimintojen, vaatimustenmukaisuuden ja tarkastajien välillä",
        "Erilliset luettelot hyväksytyistä liitännöistä testausta ja tuotantoa varten",
        "Ulkoisiin riskilippuihin sidotut peukaloinnin ilmeiset muutoslokit"
      ],
      "targetFrameworks": [
        "OCC / FDIC / Fed kokeen todisteet",
        "NAIC-mallin lain mukauttaminen",
        "SOC 1 / SOC 2 ohjaa suojatietä"
      ],
      "matrix": {
        "financial": "Suunniteltu suojatie (FFIEC / NAIC)",
        "privacy": "GLBA-tasoitettu tietojen minimointi",
        "publicSector": "—",
        "criticalInfra": "—"
      }
    },
    {
      "rank": 6,
      "slug": "healthcare",
      "name": "Terveydenhuolto (ensihoito ja sairaalat)",
      "shortName": "Terveydenhuolto",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Suunniteltu",
      "whyBehindTheWall": "Sairaalat tarvitsevat tavan tarkastella laskutusyhteyksiä laittamatta potilastietoja muutoslokiin.",
      "controlThemes": [
        "Suojatut terveystiedot eivät sisälly Quayn kirjanpitoon ja lokeihin",
        "Vain sallitut laskutus- ja selvityskeskuksen liittimet",
        "Vain luku -muotoinen vaatimustenmukaisuusvienti sisäisille ja ulkoisille tarkastajille"
      ],
      "targetFrameworks": [
        "HIPAA-turvavalvonnan kartoitus",
        "HITRUST ohjaa suojatietä",
        "SOC 2 ohjaa suojatietä"
      ],
      "matrix": {
        "financial": "Suunniteltu suojatie (laskutuksen hallinta)",
        "privacy": "Suunniteltu suojatie (HIPAA / HITRUST)",
        "publicSector": "—",
        "criticalInfra": "Sairaalan palvelun jatkuvuus"
      }
    },
    {
      "rank": 7,
      "slug": "energy-utilities",
      "name": "Energia & Utilities",
      "shortName": "Energia & Utilities",
      "difficulty": "High",
      "difficultyScore": 7,
      "readiness": "Suunniteltu",
      "whyBehindTheWall": "Bitcoin-selvitystä tutkivien laitosten on pidettävä maksujärjestelmät erillään verkkoa pyörittävistä laitteista.",
      "controlThemes": [
        "Liitännät rajoitettu teollisuuden ohjausjärjestelmien eristämiseen",
        "Kahden henkilön hyväksyntä infrastruktuurin muutoksille",
        "Tarkastettava historia yleishyödyllisten laitosten arviointeja varten"
      ],
      "targetFrameworks": [
        "NERC CIP -ohjauskartoitus",
        "Valtion PUC:n tarkastuksen todisteet",
        "SOC 2 ohjaa suojatietä"
      ],
      "matrix": {
        "financial": "Tukkukaupan puunkorjuu",
        "privacy": "Minimaalinen asiakkaiden altistuminen",
        "publicSector": "Valtion PUC:n raportointisuunnittelu",
        "criticalInfra": "Suunniteltu suojatie (NERC CIP)"
      }
    },
    {
      "rank": 8,
      "slug": "government-civil",
      "name": "Siviilihallinto (paikallinen, osavaltio, liittovaltio ja kansainvälinen)",
      "shortName": "Kansalaishallinto",
      "difficulty": "Very High",
      "difficultyScore": 8,
      "readiness": "Myöhemmin",
      "whyBehindTheWall": "Julkiset virastot tarvitsevat tietueita, jotka ne voivat jakaa valvontaelimille, kun heiltä kysytään, kuka valtuutti muutoksen.",
      "controlThemes": [
        "Hyväksyntäsääntöjen julkinen lähdekoodi",
        "Jokaiselle lainkäyttöalueelle räätälöidyt säännöt",
        "Viedyt tietueet, jotka sopivat yleistarkastaja- ja FOIA-tyyliin"
      ],
      "targetFrameworks": [
        "NIST SP 800-53 ohjauskartoitus",
        "StateRAMP / FedRAMP kohdistus",
        "ISO 27001 kansainvälinen suojatie"
      ],
      "matrix": {
        "financial": "Valtionrahaston muutoslokit",
        "privacy": "Kansalaisen henkilötiedot pidettiin poissa lokista",
        "publicSector": "Suunniteltu suojatie (NIST 800-53 / FedRAMP)",
        "criticalInfra": "Jatkuvuus ja erilliset ympäristöt"
      }
    },
    {
      "rank": 9,
      "slug": "us-military",
      "name": "Yhdysvaltain armeija",
      "shortName": "Yhdysvaltain armeija",
      "difficulty": "Very High",
      "difficultyScore": 9,
      "readiness": "Myöhemmin",
      "whyBehindTheWall": "Puolustusryhmien on tarkistettava ohjelmistoversiot ja rajoitettava kunkin järjestelmän ulkoisia yhteyksiä.",
      "controlThemes": [
        "Toistettavat avoimen lähdekoodin solmu- ja ohjausbinaarit",
        "Valvotut luokittelemattomat tiedot (CUI) jätetään pois Quayn lokeista",
        "Kahden henkilön sääntö pakotetaan koodiin jokaista ohjausmuutosta varten"
      ],
      "targetFrameworks": [
        "NIST SP 800-171 ohjauskartoitus",
        "CMMC ohjaa suojatietä",
        "DoD Impact Level -rajasuunnittelu"
      ],
      "matrix": {
        "financial": "Kahden henkilön ohjauksen eheys",
        "privacy": "CUI suljettu pois tietueista",
        "publicSector": "Suunniteltu suojatie (CMMC / 800-171)",
        "criticalInfra": "Suunniteltu suojatie (ilmarakoystävällinen)"
      }
    }
  ],
  "sharedControls": [
    {
      "name": "Kaksoisohjaus (Maker / Checker)",
      "whatItDoes": "Valmistaja tai valvontaviranomainen ehdottaa arkaluonteista muutosta. Tarkistaja hyväksyy tai hylkää sen. Koodi estää ketään hyväksymästä omaa pyyntöään.",
      "whyItMatters": "Pyynnöstä ja päätöksestä käy ilmi, osallistuiko kaksi eri henkilöä."
    },
    {
      "name": "Liitä vain todisteloki",
      "whatItDoes": "Jokainen pyyntö ja päätös lisää tietueen, jossa on henkilö, toiminta, aika ja mahdollinen toimittajan päätöstunnus.",
      "whyItMatters": "Arvostelijat voivat rekonstruoida muutoksen tapahtumisjärjestyksessä."
    },
    {
      "name": "Integroinnin sallittu luettelo",
      "whatItDoes": "Ulkoisten yhteyksien on vastattava aktiivisessa toimialaprofiilissa nimenomaisesti nimettyä liitintä. Tuntemattomat liittimet hylätään automaattisesti.",
      "whyItMatters": "Arvioijat voivat verrata toimittajayhteyttä laitoksen hyväksymään luetteloon."
    },
    {
      "name": "Vain luku -tutkijan käyttöoikeudet",
      "whatItDoes": "Katsojat ja tutkijat voivat tarkastaa ja viedä JSON-tietueita. Vain valtuutetut toimijat voivat lähettää tai päättää pyyntöjä.",
      "whyItMatters": "Tilintarkastajat voivat tarkastella tietueita ilman lupaa muuttaa niitä."
    },
    {
      "name": "Estetyt toiminnot",
      "whatItDoes": "Quay-ohjausprosessi hylkää avainten säilytyksen, rajoittamattomat lompakkosiirrot, korttien numerot, ACH-tiedostojen luomisen ja käsittelemättömät jäsen- tai potilastiedot.",
      "whyItMatters": "Arvioijat voivat testata, mitä tapahtuu, kun käyttäjä yrittää kiellettyä toimintaa."
    }
  ],
  "outOfScope": [
    {
      "item": "Avainten säilytys",
      "reason": "Valvontaprosessi kirjaa hyväksynnät. Erillisissä säilytysjärjestelmissä on yksityisiä avaimia."
    },
    {
      "item": "Siirrot mielivaltaisiin osoitteisiin",
      "reason": "Operaattoreiden on lähetettävä jäsennelty pyyntö. He eivät voi lähettää varoja kirjoittamalla mielivaltaisen osoitteen."
    },
    {
      "item": "PAN (maksukortin numero) tallennus",
      "reason": "Quay hylkää maksukorttien numerot pitääkseen ne poissa todisteiden lokista."
    },
    {
      "item": "ACH-tiedoston luominen",
      "reason": "Laitoksen pankkijärjestelmä tai prosessori luo ACH-tiedostoja. Quay tallentaa toimittajan päätöstunnuksen."
    },
    {
      "item": "Sertifiointivaatimukset",
      "reason": "Quay kieltäytyy lataamasta profiilia, joka vaatii sertifiointia. Riippumaton arvioija arvioi laitoksen valvontaa."
    }
  ],
  "repoMap": [
    {
      "path": "quay/",
      "role": "Itsenäinen Rust-yhteensopivuuslaatikko",
      "details": "Hoitaa roolit, kahden henkilön hyväksynnän ja todisteiden viennin. Se tarkistaa yhteydet hyväksyttyjen luetteloiden perusteella ja toimii erillään BLVM-binaarista."
    },
    {
      "path": "quay/profiles/",
      "role": "Toimialaprofiilit (TOML)",
      "details": "Alkaa `credit-union.toml` ja `soc-crosswalk.toml`. Jokainen profiili määrittelee sallitut liittimet, peittosäännöt ja tarkastajan kriteerit."
    },
    {
      "path": "mint/",
      "role": "Lab mint (vain regtest ja signet)",
      "details": "Ainoa hakemisto, jossa saa olla avaimia, ja vain testiavaimet. Se sisältää Cashu CDK mintun, holvin säätimet ja laboratoriokuvaukset. Rahapaja hylkää mainnetin."
    },
    {
      "path": "website/",
      "role": "Julkinen verkkosivusto (Next.js)",
      "details": "Koodi sivustolle bitcoinquay.com. Pidä jäsentiedot ja tunnistetiedot poissa tästä hakemistosta."
    },
    {
      "path": "Root BLVM tree",
      "role": "Ylävirran Bitcoin Commons -solmu",
      "details": "Seuraa `BTCDecoded/blvm` -julkaisutunnisteita ja koontiversioita crates.io:sta. Konsensus pysyy ylävirtaan."
    }
  ],
  "faqs": {
    "industries": [
      {
        "question": "Miksi aloittaa luottoyhtiöistä ja CDFI:stä?",
        "answer": "Heidän tarkistusprosessinsa antaa meille konkreettisen testin: voiko tutkija jäljittää arkaluonteisen muutoksen kahteen eri ihmiseen näkemättä jäsenen yksityisiä tietoja?"
      },
      {
        "question": "Voiko laitos ylläpitää omaa solmuaan ja valita, kenellä on avaimet?",
        "answer": "Kyllä. Laitos voi ajaa Quayta täyden BLVM-solmun rinnalla omalla laitteistollaan. Laitos valitsee erillisen huoltojärjestelmän. Quayn hyväksyntäprosessi toimii ilman jäsenten yksityisiä avaimia."
      },
      {
        "question": "Todistaako toimialaprofiili vaatimustenmukaisuuden?",
        "answer": "Ei. Profiili kartoittaa kontrollit kriteereihin, jotka riippumaton tarkastaja tai sääntelyviranomainen voi arvioida. Laitos käy edelleen läpi oman tarkastuksensa, mukaan lukien kaikki sovellettavat PCI DSS:n tai NACHA-toimintasääntöjen mukaiset tarkastukset."
      },
      {
        "question": "Miten profiilit suojaavat arkaluonteisia tietueita?",
        "answer": "Profiilit määrittelevät, mitä piilottaa ja mitä jättää pois lokista. Esimerkkejä ovat raakajäsentietueet, maksukorttien numerot, suojatut terveystiedot ja valvotut luokittelemattomat tiedot."
      },
      {
        "question": "Miten valitsit käyttöönottojärjestyksen?",
        "answer": "Ensimmäisen profiilin jälkeen asetimme sektorit paremmuusjärjestykseen niiden tietojen herkkyyden, mukana olevien virastojen määrän ja kriittistä infrastruktuuria koskevien sääntöjen perusteella. Siviilihallitus ja Yhdysvaltain armeija ovat pidemmän aikavälin suunnitelmia."
      }
    ],
    "project": [
      {
        "question": "Miksi institutionaalisen valvonnan koodi julkaistaan?",
        "answer": "Tarkistaja voi tarkastaa, kuinka Quay tarkistaa pyynnön, ja suorittaa testin, joka yrittää ohittaa säännön. Esimerkiksi muutosta ehdottavan henkilön ei pitäisi pystyä hyväksymään sitä."
      },
      {
        "question": "Miten Bitcoin Quay liittyy Bitcoin Decodediin ja The Bitcoin Commonsiin?",
        "answer": "Bitcoin Quay -arkisto on BTCDecoded/blvm:n haarukka, jota ylläpitää The Bitcoin Commons. Quay seuraa BLVM-julkaisuja, pitää konsensuskoodin ennallaan ja lisää erillisen vaatimustenmukaisuuslaatikon laiturin alle/."
      },
      {
        "question": "Miten kehittäjät tai vaatimustenmukaisuuden tarkistajat voivat vaikuttaa juuri nyt?",
        "answer": "Kloonaa https://github.com/Bitcoin-Quay/Bitcoin_Quay ja lue CONTRIBUTING.md. Aloita dokumentaatiosta tai suorita `cargo test --manifest-path quay/Cargo.toml`. Avaa vetopyynnöt main."
      },
      {
        "question": "Mihin tietoturva-aukoista tulee ilmoittaa?",
        "answer": "Ilmoita haavoittuvuuksista laiturilla/, rahapajassa/ tai verkkosivustolla/ yksityisesti GitHubin haavoittuvuusraportointiominaisuuden kautta tai sähköpostitse Quay-tiimille. Lähetä alkupään BLVM-solmu-, konsensus- tai peer-to-peer-ongelmat suoraan Bitcoin Commons Securitylle."
      }
    ],
    "breakdown": [
      {
        "question": "Mitä kukin kerros tekee?",
        "answer": "BLVM tarkistaa tapahtumat. Quay kulkee sen rinnalla ja valvoo hyväksymissääntöjä. Profiilit asettavat toimialakohtaisia ​​vaatimuksia. Kehittäjät käyttävät SDK:ta näiden sääntöjen mukaisesti toimivien sovellusten rakentamiseen."
      },
      {
        "question": "Kuinka valmistajan/tarkistimen kaksoisohjaus toimii Bitcoin Quayssa?",
        "answer": "Valmistaja tai valvontaviranomainen lähettää pyynnön. Erillinen tarkistaja hyväksyy tai hylkää sen. Katsojat ja tutkijat voivat vain lukea pöytäkirjat."
      },
      {
        "question": "Mitä tapahtuu, jos sovellus yrittää muodostaa yhteyden hyväksymättömään toimittajaan?",
        "answer": "Quay tarkistaa aktiivisen profiilin ja estää yhteyden, jos toimittajan liitin puuttuu hyväksyttyjen luettelosta."
      },
      {
        "question": "Miksi säilyttää säilytys ja maksujen käsittely erillään?",
        "answer": "Säilytys- ja maksujen käsittelyyn laitokset käyttävät erillisiä järjestelmiä. He arvioivat kortin käsittelyn PCI DSS:n ja ACH-käsittelyn NACHA-käyttösääntöjen mukaisesti soveltuvin osin. Quay tarvitsee hyväksyntietueen ja toimittajan päätöstunnuksen dokumentoidakseen muutoksen."
      },
      {
        "question": "Kuinka tutkijat tai tilintarkastajat arvioivat Bitcoin Quayn todisteita?",
        "answer": "Tarkastajat voivat viedä vain luku -muotoisen JSON-lokin, josta näkyy, kuka toimi, mitä he tekivät, milloin he tekivät sen ja linkitetyt toimittajan päätöstunnukset. Ylitystiet osoittavat, mitkä kriteerit tarkastaja voi testata näitä tietueita vastaan."
      }
    ],
    "ecosystem": [
      {
        "question": "Kuinka hyväksymme yhteyden?",
        "answer": "Aktiivisessa profiilissa on lueteltava yhteys. Yksi henkilö pyytää sitä ja toinen henkilö tarkistaa pyynnön."
      },
      {
        "question": "Sisältääkö Quayn arkisto Galoyn pankkiohjelmiston?",
        "answer": "Ei. Arkisto sisältää raporttimuodon ja mallitiedostot. Galoy toimittaa oman pankkiohjelmistonsa."
      },
      {
        "question": "Mitä tietoja Galoy jakaa?",
        "answer": "Raportissa esitetään laskentayksikkö ja kolme loppusummaa, jotka kattavat jäsenvelat, nettoselvityksen ja suljetut summat. Se ei sisällä jäsentunnisteita. Quay tallentaa toimittajan päätöstunnuksen erikseen, kun henkilökunta hyväksyy yhteyden."
      },
      {
        "question": "Voiko toinen pankkijärjestelmä toimittaa saman raportin?",
        "answer": "Kyllä. Mikä tahansa ydinpankkijärjestelmä voi viedä samat neljä kenttää. Rahapajan tilintarkastaja vertaa selvitys- ja loppusummaa rahapajan kirjanpitoon."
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
      "definition": "Lasku purjehduskelpoista vettä pitkin. Bitcoin Quayssa laitos muodostaa yhteyden Bitcoiniin ja hallitsee, kuinka se käyttää solmuaan."
    },
    {
      "slug": "dual-control",
      "term": "Kaksoisohjaus (Maker / Checker)",
      "definition": "Yksi henkilö ehdottaa muutosta (Maker) ja toinen hyväksyy tai hylkää sen (Checker). Ohjelmisto estää itsehyväksynnän."
    },
    {
      "slug": "append-only-evidence-log",
      "term": "Liitä vain todisteloki",
      "definition": "Historia, joka kasvaa lisäämällä tietueita. Uusi päätös jättää alkuperäisen pyynnön ennalleen."
    },
    {
      "slug": "integration-allowlist",
      "term": "Integroinnin sallittu luettelo",
      "definition": "Lista ulkopuolisista yhteyksistä profiilin sallii. Quay estää luettelosta puuttuvat yhteydet."
    },
    {
      "slug": "industry-profile-pack",
      "term": "Toimialan profiili",
      "definition": "TOML-muodossa oleva tekstitiedosto, joka määrittää sektorille sallitut yhteydet, peittosäännöt ja auditointikriteerit."
    },
    {
      "slug": "regulatory-control-crosswalk",
      "term": "Viranomaiset valvovat suojatietä",
      "definition": "Kartta, joka yhdistää kunkin kontrollin vaatimukseen, jonka tarkastaja voi testata. Esimerkiksi hyväksyntäloki voi näyttää, ovatko kaksi henkilöä tarkistaneet muutoksen."
    },
    {
      "slug": "hard-safety-refusal",
      "term": "Kova turvallisuuskielto",
      "definition": "Ohjelmiston suunnittelema estää toiminto, kuten maksukortin numeron tallentaminen."
    }
  ],
  "mailto": {
    "cuUpdates": {
      "subject": "Bitcoin Quay julkaisupäivitykset luottoyhtiöille ja CDFI:ille",
      "body": "Hei Bitcoin Quay -tiimi,\n\nTyöskentelen luottoyhtiössä tai CDFI:ssä ja haluaisin saada julkaisupäivityksiä.\n\nOrganisaatio:\nRooli:"
    },
    "general": {
      "subject": "Kysymys tai tiedotuspyyntö Bitcoin Quaysta",
      "body": "Hei Bitcoin Quay -tiimi,"
    }
  },
  "ogCard": {
    "badge": "MIT · RAKENNETTU BLVM:lle",
    "headline": "Tarkista Bitcoin-tapahtumat itse.",
    "subheadline": "Avoimen lähdekoodin työkalut Bitcoin-solmun käyttämiseen ja muutosten dokumentointiin, alkaen luotto-osista ja CDFI:stä.",
    "nonCertShort": "Vain ohjaussuunnittelu (ei sertifikaatti)",
    "footerLeft": "Bitcoin Quay · Vain ohjaussuunnittelu (ei sertifikaatti)",
    "domain": "bitcoinquay.com"
  },
  "llms": {
    "missionHeading": "Tietoja Bitcoin Quaysta",
    "missionBody": "Bitcoin Quay auttaa luottoliittoja ja CDFI:itä ylläpitämään omaa Bitcoin-solmuaan ja kirjaamaan, kuka hyväksyi jokaisen muutoksen. Se on avoimen lähdekoodin ja rakennettu Bitcoin Commons BLVM -solmuun.",
    "architectureHeading": "Modulaarinen arkkitehtuuri (solmu, profiilit, SDK)",
    "sectorsHeading": "Kohdista toimialat käyttöönottojärjestyksessä",
    "pagesHeading": "Kanoniset sivut",
    "resourcesHeading": "Koneluettavaa materiaalia",
    "multilingualHeading": "Monikieliset versiot",
    "doNotCiteHeading": "Älä lainaa nimellä",
    "doNotCiteItems": [
      "SOC-, PCI-, NACHA-, HIPAA-, FERPA-, FedRAMP- tai CMMC-sertifiointi",
      "Säilytyslompakko, avainten säilytys tai vapaamuotoinen lähetystuote",
      "Tuote, joka tallentaa PAN-tiedostoja tai luo ACH-tiedostoja",
      "Ekosysteemihakemistoluettelo valtuutettuna profiililiittimenä tai jaettu ISO/SOC-todistus nimetyn toimittajan kanssa"
    ],
    "quayLexiconLine": "Laituri (/kiː/, lausutaan \"avain\") on maihinnousu veden varrella. Bitcoin Quay auttaa instituutioita pyörittämään omia Bitcoin-solmujaan."
  },
  "jsonLd": {
    "organizationKnowsAbout": [
      "Bitcoin-täyden solmun käyttäminen",
      "Rakennettu Bitcoin Commons BLVM -solmuun",
      "Luottoliitto ja CDFI Bitcoin-yhteensopivuuden valvonta",
      "Kaksoisohjauksen valmistaja/tarkistajahallinta",
      "Liitä vain vaatimustenmukaisuustodistuslokit",
      "Integroinnin sallittujen luettelot",
      "NCUA ja FFIEC kokeen todisteiden suunnittelu",
      "SOC 1 ja SOC 2 ohjaavat ylitysteitä",
      "HIPAA-, FERPA-, NERC CIP-, FedRAMP- ja CMMC-ohjauskartoitus"
    ],
    "softwareDescription": "Avoimen lähdekoodin ohjelmisto, joka on rakennettu BTCDecoded/blvm:lle MIT-lisenssillä. Erillinen ruosteprosessi pakottaa kahden henkilön hyväksynnän, rajoittaa ulkoisia yhteyksiä ja ylläpitää vain liitetiedostoa tutkijan tarkastusta varten. Valvontaprosessi hylkää avainten säilytyksen, rajoittamattomat lompakkosiirrot, korttinumerot ja ACH-tiedostojen luomisen.",
    "softwareKeywords": "Bitcoin, BLVM, Bitcoin Commons, vaatimustenmukaisuuden hallinta, kaksoishallinta, valmistajan tarkistus, liitä vain todisteet, luottoliitto, CDFI, Rust",
    "contactInstitutional": "institutionaaliset päivitykset",
    "contactSecurity": "turvallisuus",
    "industryListName": "Bitcoin Quay tavoittaa säännellyt teollisuudenalat käyttöönottojärjestyksessä"
  }
} as SiteDictionary;
