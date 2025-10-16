// ===== NYELVVÁLTÓ RENDSZER =====

// Nyelvi fordítások
const translations = {
    hu: {
        // Navigáció
        'nav-home': 'Főoldal',
        'nav-catalog': 'Katalógus',
        'nav-video': 'Videó',
        'nav-promotions': 'Akciók',
        'nav-facts': 'Érdekességek',
        'nav-locations': 'Eladási pontok',
        'nav-contact': 'Kapcsolat',
        
        // Hero szekció
        'hero-title-1': 'Varázslatos',
        'hero-title-2': 'Karácsonyfák',
        'hero-title-3': 'Minden Otthonba',
        'hero-subtitle': 'Prémium minőségű karácsonyfák frissen vágva, hogy az ünnepek még szebbek legyenek',
        'hero-btn-catalog': 'Katalógus megtekintése',
        'hero-btn-video': 'Videó megtekintése',
        
        // Katalógus szekció
        'catalog-title': 'Karácsonyfák Katalógusa',
        'catalog-subtitle': 'Válasszon a prémium minőségű karácsonyfák széles választékából',
        'filter-all': 'Összes',
        'filter-spruce': 'Lucfenyő',
        'filter-noble': 'Nemes fenyő',
        'filter-nordmann': 'Nordmann',
        'filter-silver': 'Ezüstfenyő',
        'filter-caucasian': 'Kaukázusi',
        'filter-fraser': 'Fraser fenyő',
        'filter-douglas': 'Douglas fenyő',
        'details-btn': 'Részletek',
        'price-from': 'Ártól:',
        
        // Videó szekció
        'video-title': 'Így válassza ki a tökéletes karácsonyfát',
        'video-subtitle': 'Szakértő tippek a legjobb karácsonyfa kiválasztásához',
        'video-learning-title': 'Mit fogunk megtanulni?',
        'video-point-1': 'Hogyan válasszunk megfelelő méretet',
        'video-point-2': 'Mire figyeljünk a tűlevél minőségénél',
        'video-point-3': 'Hogyan tartsuk frissen a fát',
        'video-point-4': 'Biztonsági tudnivalók',
        'video-point-5': 'Díszítési ötletek',
        
        // Akciók
        'promo-family-desc': 'Tökéletes nagyobb családoknak vagy ajándékozásra',
        'promotions-title': 'Aktuális Akciók',
        'promotions-subtitle': 'Ne hagyja ki fantasztikus ajánlatainkat!',
        'promo-top-badge': 'TOPAKCIÓ',
        'promo-early-title': 'Korai madár akció',
        'promo-early-period': 'November 15-ig rendelt karácsonyfákra',
        'promo-early-desc': 'Rendelje meg karácsonyfáját időben és spóroljon!',
        'promo-family-title': 'Családi csomag',
        'promo-family-condition': '2 fa vásárlása esetén',
        'promo-shipping-title': 'Ingyenes szállítás',
        'promo-shipping-condition': '70 € feletti vásárlás esetén',
        'promo-shipping-desc': 'Házhoz szállítjuk karácsonyfáját Pozsonyban',
        'order-btn': 'Rendelés',
        'details-btn-promo': 'Részletek',
        
        // Érdekességek
        'facts-title': 'Karácsonyi Érdekességek',
        'facts-subtitle': 'Tudta-e, hogy...?',
        'fact-1-title': 'A karácsonyfa eredete',
        'fact-1-desc': 'Az első karácsonyfát Strasbourgban állították fel 1605-ben. A hagyomány Németországból terjedt el világszerte.',
        'fact-2-title': 'A legmagasabb karácsonyfa',
        'fact-2-desc': 'A világ legmagasabb természetes karácsonyfája 67 méter magas volt, és Washingtonban állították fel.',
        'fact-3-title': 'Az első világítás',
        'fact-3-desc': 'Eredetileg gyertyákkal világították meg a karácsonyfákat. Az első elektromos fények 1882-ben jelentek meg.',
        'fact-4-title': 'Magyarországi hagyomány',
        'fact-4-desc': 'Magyarországon a 19. század második felében terjedt el a karácsonyfa díszítésének szokása.',
        'fact-5-title': 'Fenntarthatóság',
        'fact-5-desc': 'A karácsonyfák termesztése során minden kivágott fára 2-3 új csemetét ültetnek a termelők.',
        'fact-6-title': 'Frissességi tippek',
        'fact-6-desc': 'A karácsonyfa tovább marad friss, ha vágás után azonnal vízbe tesszük és hűvös helyen tároljuk.',
        
        // Eladási pontok
        'locations-title': 'Eladási Pontjaink',
        'locations-subtitle': 'Találja meg a legközelebbi árusítási helyet Szlovákiában',
        'location-1-name': 'Alistál (Dolný Štál)',
        'location-1-address': 'Hlavná ulica 12',
        'location-1-hours': 'Hétfő-Vasárnap: 8:00-20:00',
        'location-1-pin': 'Alistál',
        'location-2-name': 'Nagymegyer (Veľký Meder)',
        'location-2-address': 'Thermal út 8',
        'location-2-hours': 'Hétfő-Vasárnap: 8:00-19:00',
        'location-2-pin': 'Nagymegyer',
        'location-3-name': 'Oroszvár (Rusovce)',
        'location-3-address': 'Školská ulica 5',
        'location-3-hours': 'Hétfő-Vasárnap: 9:00-18:00',
        'location-3-pin': 'Oroszvár',
        'location-4-name': 'Komárom (Komárno)',
        'location-4-address': 'Európa námestie 15',
        'location-4-hours': 'Hétfő-Vasárnap: 8:30-19:30',
        'location-4-pin': 'Komárom',
        'location-5-name': 'Dunaszerdahely (Dunajská Streda)',
        'location-5-address': 'Hlavná ulica 22',
        'location-5-hours': 'Hétfő-Vasárnap: 8:00-20:00',
        'location-5-pin': 'Dunaszerdahely',
        
        // Kapcsolat
        'contact-title': 'Kapcsolat',
        'contact-subtitle': 'Vegye fel velünk a kapcsolatot bármilyen kérdéssel',
        'contact-phone': 'Telefon',
        'contact-hours': 'Hétfő-Vasárnap: 8:00-20:00',
        'contact-email': 'E-mail',
        'contact-office': 'Központi iroda',
        'contact-follow': 'Kövessen minket:',
        'form-name': 'Teljes név',
        'form-email': 'E-mail cím',
        'form-phone': 'Telefon',
        'form-subject-select': 'Válasszon témát',
        'form-subject-general': 'Általános kérdés',
        'form-subject-order': 'Rendelés',
        'form-subject-complaint': 'Reklamáció',
        'form-subject-partnership': 'Partnerség',
        'form-message': 'Üzenet',
        'form-submit': 'Üzenet küldése',
        
        // Footer
        'footer-title': 'Karácsonyfák Birodalma',
        'footer-description': 'Prémium minőségű karácsonyfák a legjobb áron. Tegye szebbé ünnepeit velünk!',
        'footer-quick-links': 'Gyors linkek',
        'footer-information': 'Információk',
        'footer-terms': 'ÁSZF',
        'footer-privacy': 'Adatvédelem',
        'footer-shipping': 'Szállítási információk',
        'footer-refund': 'Visszatérítés',
        'footer-contact': 'Elérhetőség',
        'footer-copyright': '© 2024 Karácsonyfák Birodalma. Minden jog fenntartva.',
        
        // Termékek
        'product-nordmann-name': 'Nordmann Fenyő',
        'product-nordmann-desc': 'Lágy tűk, tartós illat',
        'product-spruce-name': 'Lucfenyő',
        'product-spruce-desc': 'Hagyományos karácsonyfa',
        'product-silver-name': 'Ezüst Fenyő',
        'product-silver-desc': 'Kékes ezüst árnyalat',
        'product-noble-name': 'Nemes Fenyő',
        'product-noble-desc': 'Exkluzív megjelenés',
        'product-fraser-name': 'Fraser Fenyő',
        'product-fraser-desc': 'Amerikai premium',
        'product-douglas-name': 'Douglas Fenyő',
        'product-douglas-desc': 'Sötétzöld, lágy tűk',
        'product-blue-spruce-name': 'Kék Lucfenyő',
        'product-blue-spruce-desc': 'Kékes árnyalat, szimmetrikus',
        'product-korean-name': 'Koreai Fenyő',
        'product-korean-desc': 'Kompakt növekedés, sűrű ágak',
        'product-mini-name': 'Mini Karácsonyfák',
        'product-mini-desc': 'Asztali vagy kisebb helyekre',
        
        // Modal
        'modal-specs': 'Jellemzők:',
        'modal-care': 'Ápolási tanácsok:',
        'modal-sizes': 'Elérhető méretek és árak:',
        'modal-order': 'Megrendelés',
        'modal-contact': 'Kapcsolat',
        
        // Modal tartalmak
        'modal-nordmann-specs': ['Puha tűk (nem szúrnak)', 'Kiváló tartósság', 'Sötétzöld szín', 'Vastag ágak', 'Gyenge illat'],
        'modal-nordmann-care': ['Bőségesen öntözze', 'Kerülje a túlmelegedést', 'Friss vágás a tövénél', 'Stabil talp használata', 'Rendszeres vízpótlás'],
        'modal-spruce-specs': ['Természetes fenyőillat', 'Szimmetrikus alak', 'Jó tűtartási képesség', 'Rövid tűk', 'Fényes zöld szín'],
        'modal-spruce-care': ['Naponta öntözze a talajt', 'Tartsa távol a hőforrásoktól', 'Vágja le az alsó ágakat', 'Helyezze hideg helyre', 'Rendszeresen porlasztózza'],
        'modal-silver-specs': ['Kékes-ezüstös szín', 'Különleges illat', 'Egyenletes ágak', 'Prémium minőség', 'Egyedi megjelenés'],
        'modal-silver-care': ['Különleges gondozást igényel', 'Hideg környezet szükséges', 'Gyakori vízpótlás', 'Védelem a szélsőségektől', 'Óvatos kezelés'],
        'modal-noble-specs': ['Hosszú, puha tűk', 'Prémium minőség', 'Elegáns megjelenés', 'Kiváló illat', 'Tartós frissesség'],
        'modal-noble-care': ['Prémium gondozás', 'Gyakori vízcsere', 'Optimális hőmérséklet', 'Védelem a kiszáradástól', 'Szakértői kezelés'],
        'modal-fraser-specs': ['Kiváló tartósság', 'Természetes illat', 'Erős ágszerkezet', 'Egyenletes növekedés', 'Prémium kategória'],
        'modal-fraser-care': ['Állandó vízellátás', 'Hűvös környezet', 'Rendszeres ellenőrzés', 'Megfelelő tárolás', 'Gondos kezelés'],
        
        // Footer
        'footer-about': 'Rólunk',
        'footer-services': 'Szolgáltatások',
        'footer-contact-info': 'Kapcsolat',
        'footer-rights': 'Minden jog fenntartva.'
    },
    
    sk: {
        // Navigácia
        'nav-home': 'Domov',
        'nav-catalog': 'Katalóg',
        'nav-video': 'Video',
        'nav-promotions': 'Akcie',
        'nav-facts': 'Zaujímavosti',
        'nav-locations': 'Predajné miesta',
        'nav-contact': 'Kontakt',
        
        // Hero sekcia
        'hero-title-1': 'Čarovné',
        'hero-title-2': 'Vianočné stromčeky',
        'hero-title-3': 'Do každého domova',
        'hero-subtitle': 'Prémiové vianočné stromčeky čerstvo narubané, aby boli sviatky ešte krajšie',
        'hero-btn-catalog': 'Zobraziť katalóg',
        'hero-btn-video': 'Pozrieť video',
        
        // Katalóg sekcia
        'catalog-title': 'Katalóg vianočných stromčekov',
        'catalog-subtitle': 'Vyberte si z širokej ponuky prémiových vianočných stromčekov',
        'filter-all': 'Všetky',
        'filter-spruce': 'Smrek',
        'filter-noble': 'Jedľa vznešená',
        'filter-nordmann': 'Nordmann',
        'filter-silver': 'Strieborná jedľa',
        'filter-caucasian': 'Kaukázska jedľa',
        'filter-fraser': 'Fraser jedľa',
        'filter-douglas': 'Douglas jedľa',
        'details-btn': 'Podrobnosti',
        'price-from': 'Od:',
        
        // Video sekcia
        'video-title': 'Ako si vybrať dokonalý vianočný stromček',
        'video-subtitle': 'Odborné tipy na výber najlepšieho vianočného stromčeka',
        'video-learning-title': 'Čo sa naučíme?',
        'video-point-1': 'Ako si vybrať správnu veľkosť',
        'video-point-2': 'Na čo si dať pozor pri kvalite ihličia',
        'video-point-3': 'Ako udržať stromček čerstvý',
        'video-point-4': 'Bezpečnostné informácie',
        'video-point-5': 'Nápady na ozdobovanie',
        
        // Akcie
        'promo-family-desc': 'Dokonalé pre väčšie rodiny alebo darovanie',
        'promotions-title': 'Aktuálne akcie',
        'promotions-subtitle': 'Nenechajte si ujsť naše fantastické ponuky!',
        'promo-top-badge': 'TOPAKCIA',
        'promo-early-title': 'Akcia skorý vtáčik',
        'promo-early-period': 'Na vianočné stromčeky objednané do 15. novembra',
        'promo-early-desc': 'Objednajte si vianočný stromček včas a ušetrite!',
        'promo-family-title': 'Rodinný balík',
        'promo-family-condition': 'Pri kúpe 2 stromčekov',
        'promo-shipping-title': 'Bezplatné doručenie',
        'promo-shipping-condition': 'Pri nákupe nad 70 €',
        'promo-shipping-desc': 'Doručíme vám stromček až domov v Bratislave',
        'order-btn': 'Objednať',
        'details-btn-promo': 'Podrobnosti',
        
        // Zaujímavosti
        'facts-title': 'Vianočné zaujímavosti',
        'facts-subtitle': 'Vedeli ste, že...?',
        'fact-1-title': 'Pôvod vianočného stromčeka',
        'fact-1-desc': 'Prvý vianočný stromček bol postavený v Štrasburgu v roku 1605. Tradícia sa z Nemecka rozšírila po celom svete.',
        'fact-2-title': 'Najvyšší vianočný stromček',
        'fact-2-desc': 'Najvyšší prírodný vianočný stromček na svete mal 67 metrov a bol postavený vo Washingtone.',
        'fact-3-title': 'Prvé osvetlenie',
        'fact-3-desc': 'Pôvodne sa vianočné stromčeky osvetľovali sviečkami. Prvé elektrické svetlá sa objavili v roku 1882.',
        'fact-4-title': 'Slovenská tradícia',
        'fact-4-desc': 'Na Slovensku sa zvyk zdobiť vianočné stromčeky rozšíril v druhej polovici 19. storočia.',
        'fact-5-title': 'Udržateľnosť',
        'fact-5-desc': 'Pri pestovaní vianočných stromčekov sa na každý pokácaný strom vysadzujú 2-3 nové sadenice.',
        'fact-6-title': 'Tipy na sviežosť',
        'fact-6-desc': 'Vianočný stromček zostane dlhšie čerstvý, ak ho po pokácaní okamžite dáme do vody a uložíme na chladnom mieste.',
        
        // Predajné miesta
        'locations-title': 'Naše predajné miesta',
        'locations-subtitle': 'Nájdite najbližšie predajné miesto na Slovensku',
        'location-1-name': 'Dolný Štál',
        'location-1-address': 'Hlavná ulica 12',
        'location-1-hours': 'Pondelok-Nedeľa: 8:00-20:00',
        'location-1-pin': 'Dolný Štál',
        'location-2-name': 'Veľký Meder',
        'location-2-address': 'Thermal út 8',
        'location-2-hours': 'Pondelok-Nedeľa: 8:00-19:00',
        'location-2-pin': 'Veľký Meder',
        'location-3-name': 'Rusovce',
        'location-3-address': 'Školská ulica 5',
        'location-3-hours': 'Pondelok-Nedeľa: 9:00-18:00',
        'location-3-pin': 'Rusovce',
        'location-4-name': 'Komárno',
        'location-4-address': 'Európa námestie 15',
        'location-4-hours': 'Pondelok-Nedeľa: 8:30-19:30',
        'location-4-pin': 'Komárno',
        'location-5-name': 'Dunajská Streda',
        'location-5-address': 'Hlavná ulica 22',
        'location-5-hours': 'Pondelok-Nedeľa: 8:00-20:00',
        'location-5-pin': 'Dunajská Streda',
        
        // Kontakt
        'contact-title': 'Kontakt',
        'contact-subtitle': 'Spojte sa s nami s akýmikoľvek otázkami',
        'contact-phone': 'Telefón',
        'contact-hours': 'Pondelok-Nedeľa: 8:00-20:00',
        'contact-email': 'E-mail',
        'contact-office': 'Centrála',
        'contact-follow': 'Sledujte nás:',
        'form-name': 'Celé meno',
        'form-email': 'E-mailová adresa',
        'form-phone': 'Telefón',
        'form-subject-select': 'Vyberte tému',
        'form-subject-general': 'Všeobecná otázka',
        'form-subject-order': 'Objednávka',
        'form-subject-complaint': 'Reklamácia',
        'form-subject-partnership': 'Partnerstvo',
        'form-message': 'Správa',
        'form-submit': 'Odoslať správu',
        
        // Päta
        'footer-title': 'Kráľovstvo vianočných stromčekov',
        'footer-description': 'Prémiové vianočné stromčeky za najlepšie ceny. Urobte svoje sviatky krajšie s nami!',
        'footer-quick-links': 'Rýchle odkazy',
        'footer-information': 'Informácie',
        'footer-terms': 'Všeobecné podmienky',
        'footer-privacy': 'Ochrana údajov',
        'footer-shipping': 'Informácie o doručení',
        'footer-refund': 'Vrátenie tovaru',
        'footer-contact': 'Kontakt',
        'footer-copyright': '© 2024 Kráľovstvo vianočných stromčekov. Všetky práva vyhradené.',
        
        // Produkty
        'product-nordmann-name': 'Nordmann jedľa',
        'product-nordmann-desc': 'Mäkké ihličie, dlhotrvajúca vôňa',
        'product-spruce-name': 'Smrek',
        'product-spruce-desc': 'Tradičný vianočný stromček',
        'product-silver-name': 'Strieborná jedľa',
        'product-silver-desc': 'Modrý strieborný odtieň',
        'product-noble-name': 'Jedľa vznešená',
        'product-noble-desc': 'Exkluzívny vzhľad',
        'product-fraser-name': 'Fraser jedľa',
        'product-fraser-desc': 'Americká prémiová',
        'product-douglas-name': 'Douglas jedľa',
        'product-douglas-desc': 'Tmavozelená, mäkké ihličie',
        'product-blue-spruce-name': 'Modrý smrek',
        'product-blue-spruce-desc': 'Modravý odtieň, symetrický',
        'product-korean-name': 'Kórejská jedľa',
        'product-korean-desc': 'Kompaktný rast, husté konáre',
        'product-mini-name': 'Mini vianočné stromčeky',
        'product-mini-desc': 'Pre stôl alebo menšie priestory',
        
        // Modal
        'modal-specs': 'Vlastnosti:',
        'modal-care': 'Tipy na starostlivosť:',
        'modal-sizes': 'Dostupné veľkosti a ceny:',
        'modal-order': 'Objednať',
        'modal-contact': 'Kontakt',
        
        // Modal obsahy
        'modal-nordmann-specs': ['Mäkké ihličie (nebodajú)', 'Vynikajúca trvanlivosť', 'Tmavozelená farba', 'Hrubé konáre', 'Slabá vôňa'],
        'modal-nordmann-care': ['Bohatá zálievka', 'Vyhýbajte sa prehriatiu', 'Čerstvý rez na spodku', 'Stabilný stojan', 'Pravidelné dopĺňanie vody'],
        'modal-spruce-specs': ['Prírodná vôňa smreka', 'Symetrický tvar', 'Dobrá schopnosť držania ihličia', 'Krátke ihličie', 'Lesklá zelená farba'],
        'modal-spruce-care': ['Denne zalievajte pôdu', 'Držte ďaleko od zdrojov tepla', 'Odrežte spodné konáre', 'Umiestnite na chladné miesto', 'Pravidelne striekajte'],
        'modal-silver-specs': ['Modro-strieborná farba', 'Osobitná vôňa', 'Rovnomerné konáre', 'Prémiová kvalita', 'Jedinečný vzhľad'],
        'modal-silver-care': ['Vyžaduje špeciálnu starostlivosť', 'Chladné prostredie', 'Časté dopĺňanie vody', 'Ochrana pred extrémami', 'Opatrné zaobchádzanie'],
        'modal-noble-specs': ['Dlhé, mäkké ihličie', 'Prémiová kvalita', 'Elegantný vzhľad', 'Vynikajúca vôňa', 'Trvanlivá sviežosť'],
        'modal-noble-care': ['Prémiová starostlivosť', 'Časté výmeny vody', 'Optimálna teplota', 'Ochrana pred vysušením', 'Odborné zaobchádzanie'],
        'modal-fraser-specs': ['Vynikajúca trvanlivosť', 'Prírodná vôňa', 'Silná štruktúra konárov', 'Rovnomerný rast', 'Prémiová kategória'],
        'modal-fraser-care': ['Stály prívod vody', 'Chladné prostredie', 'Pravidelná kontrola', 'Vhodné skladovanie', 'Starostlivé zaobchádzanie'],
        
        // Footer
        'footer-about': 'O nás',
        'footer-services': 'Služby',
        'footer-contact-info': 'Kontakt',
        'footer-rights': 'Všetky práva vyhradené.'
    },
    
    en: {
        // Navigation
        'nav-home': 'Home',
        'nav-catalog': 'Catalog',
        'nav-video': 'Video',
        'nav-promotions': 'Promotions',
        'nav-facts': 'Fun Facts',
        'nav-locations': 'Locations',
        'nav-contact': 'Contact',
        
        // Hero section
        'hero-title-1': 'Magical',
        'hero-title-2': 'Christmas Trees',
        'hero-title-3': 'For Every Home',
        'hero-subtitle': 'Premium quality Christmas trees freshly cut to make your holidays even more beautiful',
        'hero-btn-catalog': 'View Catalog',
        'hero-btn-video': 'Watch Video',
        
        // Catalog section
        'catalog-title': 'Christmas Tree Catalog',
        'catalog-subtitle': 'Choose from our wide selection of premium quality Christmas trees',
        'filter-all': 'All',
        'filter-spruce': 'Spruce',
        'filter-noble': 'Noble Fir',
        'filter-nordmann': 'Nordmann',
        'filter-silver': 'Silver Fir',
        'filter-caucasian': 'Caucasian Fir',
        'filter-fraser': 'Fraser Fir',
        'filter-douglas': 'Douglas Fir',
        'details-btn': 'Details',
        'price-from': 'From:',
        
        // Video section
        'video-title': 'How to Choose the Perfect Christmas Tree',
        'video-subtitle': 'Expert tips for selecting the best Christmas tree',
        'video-learning-title': 'What will we learn?',
        'video-point-1': 'How to choose the right size',
        'video-point-2': 'What to look for in needle quality',
        'video-point-3': 'How to keep the tree fresh',
        'video-point-4': 'Safety information',
        'video-point-5': 'Decoration ideas',
        
        // Promotions
        'promo-family-desc': 'Perfect for larger families or gift giving',
        'promotions-title': 'Current Promotions',
        'promotions-subtitle': 'Don\'t miss our fantastic offers!',
        'promo-top-badge': 'TOP DEAL',
        'promo-early-title': 'Early bird discount',
        'promo-early-period': 'For Christmas trees ordered by November 15',
        'promo-early-desc': 'Order your Christmas tree early and save!',
        'promo-family-title': 'Family package',
        'promo-family-condition': 'When buying 2 trees',
        'promo-shipping-title': 'Free shipping',
        'promo-shipping-condition': 'For purchases over 70 €',
        'promo-shipping-desc': 'We deliver your tree to your home in Bratislava',
        'order-btn': 'Order',
        'details-btn-promo': 'Details',
        
        // Fun Facts
        'facts-title': 'Christmas Fun Facts',
        'facts-subtitle': 'Did you know that...?',
        'fact-1-title': 'Origin of Christmas trees',
        'fact-1-desc': 'The first Christmas tree was set up in Strasbourg in 1605. The tradition spread worldwide from Germany.',
        'fact-2-title': 'The tallest Christmas tree',
        'fact-2-desc': 'The world\'s tallest natural Christmas tree was 67 meters high and was set up in Washington.',
        'fact-3-title': 'First lighting',
        'fact-3-desc': 'Originally, Christmas trees were lit with candles. The first electric lights appeared in 1882.',
        'fact-4-title': 'European tradition',
        'fact-4-desc': 'In Europe, the custom of decorating Christmas trees spread in the second half of the 19th century.',
        'fact-5-title': 'Sustainability',
        'fact-5-desc': 'When growing Christmas trees, farmers plant 2-3 new seedlings for every tree cut down.',
        'fact-6-title': 'Freshness Tips',
        'fact-6-desc': 'Your Christmas tree will stay fresh longer if you put it in water immediately after cutting and store it in a cool place.',
        
        // Sales points
        'locations-title': 'Our Sales Points',
        'locations-subtitle': 'Find the nearest sales point in Slovakia',
        'location-1-name': 'Dolný Štál',
        'location-1-address': 'Main Street 12',
        'location-1-hours': 'Monday-Sunday: 8:00-20:00',
        'location-1-pin': 'Dolný Štál',
        'location-2-name': 'Veľký Meder',
        'location-2-address': 'Thermal Street 8',
        'location-2-hours': 'Monday-Sunday: 8:00-19:00',
        'location-2-pin': 'Veľký Meder',
        'location-3-name': 'Rusovce',
        'location-3-address': 'School Street 5',
        'location-3-hours': 'Monday-Sunday: 9:00-18:00',
        'location-3-pin': 'Rusovce',
        'location-4-name': 'Komárno',
        'location-4-address': 'Europe Square 15',
        'location-4-hours': 'Monday-Sunday: 8:30-19:30',
        'location-4-pin': 'Komárno',
        'location-5-name': 'Dunajská Streda',
        'location-5-address': 'Main Street 22',
        'location-5-hours': 'Monday-Sunday: 8:00-20:00',
        'location-5-pin': 'Dunajská Streda',
        
        // Contact
        'contact-title': 'Contact',
        'contact-subtitle': 'Get in touch with us for any questions',
        'contact-phone': 'Phone',
        'contact-hours': 'Monday-Sunday: 8:00-20:00',
        'contact-email': 'E-mail',
        'contact-office': 'Head Office',
        'contact-follow': 'Follow us:',
        'form-name': 'Full name',
        'form-email': 'Email address',
        'form-phone': 'Phone',
        'form-subject-select': 'Select subject',
        'form-subject-general': 'General question',
        'form-subject-order': 'Order',
        'form-subject-complaint': 'Complaint',
        'form-subject-partnership': 'Partnership',
        'form-message': 'Message',
        'form-submit': 'Send message',
        
        // Footer
        'footer-title': 'Christmas Trees Kingdom',
        'footer-description': 'Premium quality Christmas trees at the best prices. Make your holidays more beautiful with us!',
        'footer-quick-links': 'Quick Links',
        'footer-information': 'Information',
        'footer-terms': 'Terms & Conditions',
        'footer-privacy': 'Privacy Policy',
        'footer-shipping': 'Shipping Information',
        'footer-refund': 'Returns',
        'footer-contact': 'Contact',
        'footer-copyright': '© 2024 Christmas Trees Kingdom. All rights reserved.',
        
        // Products
        'product-nordmann-name': 'Nordmann Fir',
        'product-nordmann-desc': 'Soft needles, lasting fragrance',
        'product-spruce-name': 'Spruce',
        'product-spruce-desc': 'Traditional Christmas tree',
        'product-silver-name': 'Silver Fir',
        'product-silver-desc': 'Blue-silver shade',
        'product-noble-name': 'Noble Fir',
        'product-noble-desc': 'Exclusive appearance',
        'product-fraser-name': 'Fraser Fir',
        'product-fraser-desc': 'American premium',
        'product-douglas-name': 'Douglas Fir',
        'product-douglas-desc': 'Dark green, soft needles',
        'product-blue-spruce-name': 'Blue Spruce',
        'product-blue-spruce-desc': 'Bluish shade, symmetrical',
        'product-korean-name': 'Korean Fir',
        'product-korean-desc': 'Compact growth, dense branches',
        'product-mini-name': 'Mini Christmas Trees',
        'product-mini-desc': 'For table or smaller spaces',
        
        // Modal
        'modal-specs': 'Features:',
        'modal-care': 'Care Tips:',
        'modal-sizes': 'Available sizes and prices:',
        'modal-order': 'Order',
        'modal-contact': 'Contact',
        
        // Modal contents
        'modal-nordmann-specs': ['Soft needles (no pricking)', 'Excellent durability', 'Dark green color', 'Thick branches', 'Mild fragrance'],
        'modal-nordmann-care': ['Water abundantly', 'Avoid overheating', 'Fresh cut at base', 'Use stable stand', 'Regular water refilling'],
        'modal-spruce-specs': ['Natural spruce fragrance', 'Symmetrical shape', 'Good needle retention', 'Short needles', 'Bright green color'],
        'modal-spruce-care': ['Water soil daily', 'Keep away from heat sources', 'Cut lower branches', 'Place in cool location', 'Spray regularly'],
        'modal-silver-specs': ['Blue-silver color', 'Special fragrance', 'Even branches', 'Premium quality', 'Unique appearance'],
        'modal-silver-care': ['Requires special care', 'Cool environment needed', 'Frequent watering', 'Protection from extremes', 'Careful handling'],
        'modal-noble-specs': ['Long, soft needles', 'Premium quality', 'Elegant appearance', 'Excellent fragrance', 'Lasting freshness'],
        'modal-noble-care': ['Premium care', 'Frequent water changes', 'Optimal temperature', 'Protection from drying', 'Expert handling'],
        'modal-fraser-specs': ['Excellent durability', 'Natural fragrance', 'Strong branch structure', 'Even growth', 'Premium category'],
        'modal-fraser-care': ['Constant water supply', 'Cool environment', 'Regular monitoring', 'Proper storage', 'Careful handling'],
        
        // Footer
        'footer-about': 'About Us',
        'footer-services': 'Services',
        'footer-contact-info': 'Contact',
        'footer-rights': 'All rights reserved.'
    }
};

// Aktuális nyelv
let currentLanguage = 'hu';

// Nyelv inicializálása
function initializeLanguage() {
    // Mentett nyelv betöltése localStorage-ból
    const savedLanguage = localStorage.getItem('selectedLanguage');
    if (savedLanguage && translations[savedLanguage]) {
        currentLanguage = savedLanguage;
    }
    
    // Nyelvváltó gombok eseménykezelése
    setupLanguageSwitcher();
    
    // Nyelv alkalmazása
    changeLanguage(currentLanguage);
}

// Nyelvváltó gombok beállítása
function setupLanguageSwitcher() {
    const langButtons = document.querySelectorAll('.lang-btn');
    console.log('🌍 Nyelvváltó gombok száma:', langButtons.length);
    
    langButtons.forEach((button, index) => {
        const lang = button.getAttribute('data-lang');
        console.log(`🌍 Gomb ${index + 1}: ${lang}`);
        
        button.addEventListener('click', function() {
            const selectedLang = this.getAttribute('data-lang');
            console.log('🌍 Nyelv váltás:', selectedLang);
            changeLanguage(selectedLang);
        });
    });
}

// Nyelv váltása
function changeLanguage(language) {
    if (!translations[language]) {
        console.error('Nyelv nem található:', language);
        return;
    }
    
    currentLanguage = language;
    
    // Nyelvváltó gombok frissítése
    updateLanguageButtons(language);
    
    // Szövegek frissítése
    updateTexts(language);
    
    // Nyelv mentése localStorage-ba
    localStorage.setItem('selectedLanguage', language);
    
    console.log('Nyelv váltva:', language);
}

// Nyelvváltó gombok vizuális frissítése
function updateLanguageButtons(activeLanguage) {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(button => {
        const buttonLang = button.getAttribute('data-lang');
        
        if (buttonLang === activeLanguage) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });
}

// Szövegek frissítése az oldalon
function updateTexts(language) {
    const elements = document.querySelectorAll('[data-lang-key]');
    
    elements.forEach(element => {
        const key = element.getAttribute('data-lang-key');
        const translation = translations[language][key];
        
        if (translation) {
            element.textContent = translation;
        }
    });
    
    // Modal gombok újrainicializálása nyelvváltás után
    if (typeof setupProductModals === 'function') {
        setupProductModals();
    }
}

// Nyelv lekérése
function getCurrentLanguage() {
    return currentLanguage;
}

// Export függvények globális használathoz
window.LanguageSystem = {
    initializeLanguage,
    changeLanguage,
    getCurrentLanguage,
    translations
};

// Automatikus inicializálás DOM betöltése után
document.addEventListener('DOMContentLoaded', function() {
    initializeLanguage();
    console.log('🌍 Nyelvváltó rendszer inicializálva');
});