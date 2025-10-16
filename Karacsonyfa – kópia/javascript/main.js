// ===== FŐ JAVASCRIPT FÁJL =====

// Globális változók
let isMenuOpen = false;
let currentFilter = 'all';
let isVideoPlaying = false;
let productModal;

// DOM elemek
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const backToTopBtn = document.getElementById('back-to-top');
const loadingScreen = document.getElementById('loading-screen');
const contactForm = document.getElementById('contact-form');
const videoOverlay = document.getElementById('video-overlay');
const playButton = document.getElementById('play-button');

// ===== INICIALIZÁLÁS =====
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    startScrollAnimations();
    createSnowEffect();
    hideLoadingScreen();
    initializeProductModal();
    optimizeForMobile();
    
    console.log('🎄 App inicializálás befejezve');
});

// ===== MOBIL OPTIMALIZÁCIÓ =====
function optimizeForMobile() {
    // Touch események a termék kártyákhoz
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        // Touch start esemény
        card.addEventListener('touchstart', function() {
            this.classList.add('touch-active');
        });
        
        // Touch end esemény
        card.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('touch-active');
            }, 150);
        });
    });
    
    // Mobilbarát swipe optimalizáció
    if ('ontouchstart' in window) {
        // Touch device detektálás
        document.body.classList.add('touch-device');
        
        // Prevent double tap zoom on buttons
        const buttons = document.querySelectorAll('.btn, .filter-btn, .lang-btn');
        buttons.forEach(btn => {
            btn.addEventListener('touchend', function(e) {
                e.preventDefault();
                this.click();
            });
        });
        
        // Optimalizált scroll behavior
        document.addEventListener('touchmove', function(e) {
            if (e.target.closest('.nav-menu.active')) {
                e.preventDefault();
            }
        }, { passive: false });
    }
    
    // Screen orientation változás kezelése
    window.addEventListener('orientationchange', function() {
        setTimeout(() => {
            // Viewport magasság újraszámítása
            const vh = window.innerHeight * 0.01;
            document.documentElement.style.setProperty('--vh', `${vh}px`);
            
            // Mobile menu bezárása orientation váltáskor
            closeMobileMenu();
        }, 100);
    });
    
    // Viewport height fix iOS-hez
    const setViewportHeight = () => {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    };
    
    setViewportHeight();
    window.addEventListener('resize', setViewportHeight);
    
    // Performance optimalizáció mobil eszközökön
    if (window.innerWidth <= 768) {
        // Scroll throttling
        let scrollTimeout;
        window.addEventListener('scroll', function() {
            if (!scrollTimeout) {
                scrollTimeout = setTimeout(function() {
                    // Navbar update
                    updateNavbar();
                    scrollTimeout = null;
                }, 16); // ~60fps
            }
        });
        
        // Image lazy loading enhancement
        if ('IntersectionObserver' in window) {
            const lazyImages = document.querySelectorAll('img[loading="lazy"]');
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.style.transition = 'opacity 0.3s';
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            lazyImages.forEach(img => imageObserver.observe(img));
        }
    }
    
    // Mobil viewport magasság javítása
    function setVH() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
    
    setVH();
    window.addEventListener('resize', setVH);
    window.addEventListener('orientationchange', setVH);
    
    // Gyors kattintás mobilon
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
    }
}

// ===== TERMÉK ADATOK =====
const productData = {
    'Lucfenyő': {
        name: 'Lucfenyő',
        description: 'A klasszikus karácsonyfenyő, amely évszázadok óta kedvelt választás a karácsonyi ünnepek alatt. Természetes illata és szimmetrikus alakja teszi különlegessé.',
        image: '../images/lucfenyő.jpg',
        specs: [
            'Természetes fenyőillat',
            'Szimmetrikus alak',
            'Jó tűtartási képesség',
            'Rövid tűk',
            'Fényes zöld szín'
        ],
        care: [
            'Naponta öntözze a talajt',
            'Tartsa távol a hőforrásoktól',
            'Vágja le az alsó ágakat',
            'Helyezze hideg helyre',
            'Rendszeresen porlasztózza'
        ],
        sizes: [
            { name: '150-180 cm', price: '22 €' },
            { name: '180-210 cm', price: '28 €' },
            { name: '210-240 cm', price: '35 €' }
        ]
    },
    'Nordmann Fenyő': {
        name: 'Nordmann Fenyő',
        description: 'A Nordmann fenyő a legnépszerűbb karácsonyfenyő, amely puha tűivel és kiváló tartósságával tűnik ki. Tűi nem szúrnak, így családoknak ideális.',
        image: '../images/nordmann-fenyő.jpg',
        specs: [
            'Puha tűk (nem szúrnak)',
            'Kiváló tartósság',
            'Sötétzöld szín',
            'Vastag ágak',
            'Gyenge illat'
        ],
        care: [
            'Bőségesen öntözze',
            'Kerülje a túlmelegedést',
            'Friss vágás a tövénél',
            'Stabil talp használata',
            'Rendszeres vízpótlás'
        ],
        sizes: [
            { name: '120-150 cm', price: '25 €' },
            { name: '150-180 cm', price: '32 €' },
            { name: '180-210 cm', price: '38 €' }
        ]
    },
    'Ezüstfenyő': {
        name: 'Ezüstfenyő',
        description: 'Az ezüstfenyő egyedi kékes-ezüstös színével és különleges illatával varázsolja el a karácsonyi otthonokat. Prémium kategóriás választás.',
        image: '../images/ezüstfenyő.jpg',
        specs: [
            'Kékes-ezüstös szín',
            'Különleges illat',
            'Egyenletes ágak',
            'Prémium minőség',
            'Egyedi megjelenés'
        ],
        care: [
            'Különleges gondozást igényel',
            'Hideg környezet szükséges',
            'Gyakori vízpótlás',
            'Védelem a szélsőségektől',
            'Óvatos kezelés'
        ],
        sizes: [
            { name: '150-180 cm', price: '40 €' },
            { name: '180-210 cm', price: '50 €' },
            { name: '210-240 cm', price: '60 €' }
        ]
    },
    'Kaukázusi Fenyő': {
        name: 'Kaukázusi Fenyő',
        description: 'A Kaukázusi fenyő erős, tartós fa, amely hosszú ideig megőrzi frissességét. Sötétzöld színe és erős ágai kiválóan bírják a díszeket.',
        image: '../images/kaukázusi-fenyő.jpg',
        specs: [
            'Nagyon erős ágak',
            'Hosszú tűk',
            'Sötétzöld szín',
            'Kiváló tartósság',
            'Erős növekedés'
        ],
        care: [
            'Rendszeres öntözés',
            'Erős talp szükséges',
            'Megfelelő szellőzés',
            'Víz minőségére ügyeljen',
            'Stabil elhelyezés'
        ],
        sizes: [
            { name: '150-180 cm', price: '30 €' },
            { name: '180-210 cm', price: '38 €' },
            { name: '210-240 cm', price: '45 €' }
        ]
    },
    'Nemes Fenyő': {
        name: 'Nemes Fenyő',
        description: 'A nemes fenyő prémium kategóriás karácsonyfenyő, amely hosszú, puha tűivel és elegáns megjelenésével kápráztatja el a szemlélőket.',
        image: '../images/nemes-fenyő.jpg',
        specs: [
            'Hosszú, puha tűk',
            'Prémium minőség',
            'Elegáns megjelenés',
            'Kiváló illat',
            'Tartós frissesség'
        ],
        care: [
            'Prémium gondozás',
            'Gyakori vízcsere',
            'Optimális hőmérséklet',
            'Védelem a kiszáradástól',
            'Szakértői kezelés'
        ],
        sizes: [
            { name: '150-180 cm', price: '35 €' },
            { name: '180-210 cm', price: '45 €' },
            { name: '210-240 cm', price: '55 €' }
        ]
    },
    'Fraser Fenyő': {
        name: 'Fraser Fenyő',
        description: 'A Fraser fenyő észak-amerikai eredetű prémium fenyőfaj, amely kiváló tartóssággal és természetes illattal rendelkezik. Ideális választás a hosszú ünnepekhez.',
        image: '../images/fraser-fenyő.jpg',
        specs: [
            'Kiváló tartósság',
            'Természetes illat',
            'Erős ágszerkezet',
            'Egyenletes növekedés',
            'Prémium kategória'
        ],
        care: [
            'Állandó vízellátás',
            'Hűvös környezet',
            'Rendszeres ellenőrzés',
            'Megfelelő szellőzés',
            'Gondos ápolás'
        ],
        sizes: [
            { name: '120-150 cm', price: '28 €' },
            { name: '150-180 cm', price: '36 €' },
            { name: '180-210 cm', price: '44 €' }
        ]
    },
    'Douglas Fenyő': {
        name: 'Douglas Fenyő',
        description: 'A Douglas fenyő erős ágaival és egyedi formájával tűnik ki. Különleges alakja és tartóssága miatt népszerű választás a nagyobb díszítésekhez.',
        image: '../images/douglas-fenyő.jpg',
        specs: [
            'Erős ágak',
            'Egyedi forma',
            'Tartós szerkezet',
            'Különleges illat',
            'Nagy díszek bírása'
        ],
        care: [
            'Erős vízigény',
            'Stabil rögzítés',
            'Megfelelő támasztás',
            'Rendszeres táplálás',
            'Gondos elhelyezés'
        ],
        sizes: [
            { name: '150-180 cm', price: '30 €' },
            { name: '180-210 cm', price: '38 €' },
            { name: '210-240 cm', price: '46 €' }
        ]
    },
    'Kék Lucfenyő': {
        name: 'Kék Lucfenyő',
        description: 'A kék lucfenyő különleges kékes árnyalatával és szimmetrikus alakjával varázsolja el a karácsonyi otthonokat. Egyedi szín és forma kombinációja.',
        image: '../images/kek-lucfenyő.jpg',
        specs: [
            'Kékes árnyalat',
            'Szimmetrikus alak',
            'Különleges szín',
            'Egyenletes ágak',
            'Dekoratív megjelenés'
        ],
        care: [
            'Speciális színmegőrzés',
            'Védelem a fénytől',
            'Optimális vízmennyiség',
            'Hűvös tárolás',
            'Óvatos mozgatás'
        ],
        sizes: [
            { name: '120-150 cm', price: '24 €' },
            { name: '150-180 cm', price: '30 €' },
            { name: '180-210 cm', price: '36 €' }
        ]
    },
    'Koreai Fenyő': {
        name: 'Koreai Fenyő',
        description: 'A koreai fenyő kompakt növekedése és sűrű ágai miatt ideális választás kisebb helyiségekhez. Különleges ázsiai fenyőfaj egyedi jellemzőkkel.',
        image: '../images/koreai-fenyő.jpg',
        specs: [
            'Kompakt növekedés',
            'Sűrű ágak',
            'Kisebb helyekre ideális',
            'Egyedi jellemzők',
            'Ázsiai származás'
        ],
        care: [
            'Mérsékelten öntözze',
            'Kis hely optimalizálás',
            'Rendszeres formázás',
            'Megfelelő megvilágítás',
            'Kompakt tartás'
        ],
        sizes: [
            { name: '100-120 cm', price: '32 €' },
            { name: '120-150 cm', price: '38 €' },
            { name: '150-180 cm', price: '44 €' }
        ]
    },
    'Mini Karácsonyfák': {
        name: 'Mini Karácsonyfák',
        description: 'A mini karácsonyfák tökéletes választás asztali díszítéshez vagy kisebb helyekre. Aprócska, de teljes értékű karácsonyi hangulat minden otthonba.',
        image: '../images/mini-karacsonyfak.jpg',
        specs: [
            'Asztali méret',
            'Kis helyekre tökéletes',
            'Teljes karácsonyi élmény',
            'Könnyű kezelés',
            'Dekoratív funkcionalitás'
        ],
        care: [
            'Kis mennyiségű víz',
            'Asztali elhelyezés',
            'Rendszeres porlasztás',
            'Megfelelő fényviszonyok',
            'Óvatos ápolás'
        ],
        sizes: [
            { name: '30-50 cm', price: '12 €' },
            { name: '50-80 cm', price: '18 €' },
            { name: '80-100 cm', price: '24 €' }
        ]
    }
};

// ===== APP INICIALIZÁLÁS =====
function initializeApp() {
    console.log('🎄 Karácsonyfák Birodalma - Weboldal betöltve');
    
    // Smooth scroll polyfill régebbi böngészőkhöz
    if (!('scrollBehavior' in document.documentElement.style)) {
        loadSmoothScrollPolyfill();
    }
    
    // Lazy loading képekhez
    if ('IntersectionObserver' in window) {
        setupLazyLoading();
    }
    
    // Service Worker regisztrálása (offline támogatás)
    if ('serviceWorker' in navigator) {
        registerServiceWorker();
    }
}

// ===== EVENT LISTENERS BEÁLLÍTÁSA =====
function setupEventListeners() {
    // Navigáció
    if (navToggle) {
        navToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // Scroll események
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('scroll', throttle(updateActiveNavLink, 100));
    
    // Vissza a tetejére gomb
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', scrollToTop);
    }
    
    // Katalógus szűrők
    setupCatalogFilters();
    
    // Kapcsolati űrlap
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Videó lejátszás
    if (videoOverlay && playButton) {
        videoOverlay.addEventListener('click', playVideo);
    }
    
    // Smooth scroll linkekhez
    setupSmoothScrollLinks();
    
    // Térkép interakciók
    setupMapInteractions();
    
    // Termék modal
    setupProductModals();
    
    // Escape billentyű kezelése
    document.addEventListener('keydown', handleKeyDown);
    
    // Ablak átméretezés
    window.addEventListener('resize', debounce(handleResize, 250));
}

// ===== LOADING SCREEN =====
function hideLoadingScreen() {
    setTimeout(() => {
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }
    }, 2000); // 2 másodperc után eltűnik
}

// ===== MOBIL MENÜ KEZELÉSE =====
function toggleMobileMenu() {
    isMenuOpen = !isMenuOpen;
    
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
    
    if (navToggle) {
        navToggle.classList.toggle('active');
    }
    
    // Body scroll letiltása/engedélyezése
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
}

function closeMobileMenu() {
    if (isMenuOpen) {
        isMenuOpen = false;
        navMenu?.classList.remove('active');
        navToggle?.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ===== SCROLL KEZELÉSE =====
function handleScroll() {
    const scrollY = window.scrollY;
    
    // Navbar háttér változtatása
    if (navbar) {
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    // Vissza a tetejére gomb megjelenítése/elrejtése
    if (backToTopBtn) {
        if (scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ===== AKTÍV NAV LINK FRISSÍTÉSE =====
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// ===== SMOOTH SCROLL LINKEK =====
function setupSmoothScrollLinks() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Navbar magasság figyelembevétele
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Mobil menü bezárása
                closeMobileMenu();
            }
        });
    });
}

// ===== KATALÓGUS SZŰRŐK =====
function setupCatalogFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            currentFilter = filter;
            
            // Aktív gomb frissítése
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Termékek szűrése
            filterProducts(filter, productCards);
        });
    });
}

function filterProducts(filter, productCards) {
    productCards.forEach((card, index) => {
        const category = card.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
            card.style.display = 'block';
            // Animáció késleltetése
            setTimeout(() => {
                card.classList.add('animate-fade-in-scale');
            }, index * 100);
        } else {
            card.style.display = 'none';
            card.classList.remove('animate-fade-in-scale');
        }
    });
}

// ===== TERMÉK MODAL INICIALIZÁLÁS =====
function initializeProductModal() {
    productModal = document.getElementById('productModal');
    
    if (productModal) {
        const closeBtn = productModal.querySelector('.close-modal');
        if (closeBtn) {
            closeBtn.addEventListener('click', closeProductModal);
        }
        
        // Kattintás a modal háttérre
        productModal.addEventListener('click', function(e) {
            if (e.target === productModal) {
                closeProductModal();
            }
        });
    }
}

// ===== TERMÉK MODAL =====
function setupProductModals() {
    // Frissített selector a product-details-btn class-hoz
    const detailButtons = document.querySelectorAll('.product-details-btn');
    
    detailButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productCard = this.closest('.product-card');
            const productNameElement = productCard.querySelector('.product-name');
            
            // Eredeti termék azonosító megkeresése a data-lang-key alapján
            const langKey = productNameElement.getAttribute('data-lang-key');
            const originalProductKey = getOriginalProductKey(langKey);
            
            const productImage = productCard.querySelector('.product-image img').src;
            
            if (originalProductKey && productData[originalProductKey]) {
                showProductModal(productData[originalProductKey], productImage, langKey);
            }
        });
    });
}

// Termék kulcs mapping a fordításokhoz
function getOriginalProductKey(langKey) {
    const keyMapping = {
        'product-nordmann-name': 'Nordmann Fenyő',
        'product-spruce-name': 'Lucfenyő',
        'product-silver-name': 'Ezüstfenyő',
        'product-noble-name': 'Nemes Fenyő',
        'product-fraser-name': 'Fraser Fenyő',
        'product-douglas-name': 'Douglas Fenyő',
        'product-blue-spruce-name': 'Kék Lucfenyő',
        'product-korean-name': 'Koreai Fenyő',
        'product-mini-name': 'Mini Karácsonyfák'
    };
    
    return keyMapping[langKey];
}

// Modal tartalom kulcsok generálása
function getModalContentKey(productLangKey, contentType) {
    // Termék név alapján modal kulcs generálása
    const productKeyMap = {
        'product-nordmann-name': 'nordmann',
        'product-spruce-name': 'spruce',
        'product-silver-name': 'silver',
        'product-noble-name': 'noble',
        'product-fraser-name': 'fraser',
        'product-douglas-name': 'douglas',
        'product-blue-spruce-name': 'blue-spruce',
        'product-korean-name': 'korean',
        'product-mini-name': 'mini'
    };
    
    const productKey = productKeyMap[productLangKey];
    return productKey ? `modal-${productKey}-${contentType}` : null;
}

function showProductModal(product, imageUrl, langKey) {
    if (!productModal) return;
    
    // Debug: ellenőrizzük a kép URL-t
    console.log('🖼️ Modal kép URL:', imageUrl);
    console.log('📦 Termék adatok:', product.name);
    console.log('🌍 Nyelvi kulcs:', langKey);
    
    // Modal elemek kitöltése
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalSpecs = document.getElementById('modalSpecs');
    const modalCare = document.getElementById('modalCare');
    const modalSizes = document.getElementById('modalSizes');
    
    // Aktuális nyelv lekérése
    const currentLang = window.LanguageSystem ? window.LanguageSystem.getCurrentLanguage() : 'hu';
    const translations = window.LanguageSystem ? window.LanguageSystem.translations : null;
    
    // Adatok beállítása - JAVÍTOTT KÉP RÉSZ
    modalImage.src = imageUrl || product.image;
    modalImage.alt = product.name;
    
    // Kép betöltési hiba kezelése
    modalImage.onerror = function() {
        console.log('❌ Kép betöltési hiba:', this.src);
        this.src = '../images/default-tree.jpg';
        this.style.backgroundColor = '#f0f0f0';
        this.style.display = 'flex';
        this.style.alignItems = 'center';
        this.style.justifyContent = 'center';
    };
    
    // Termék név és leírás fordítása
    if (translations && translations[currentLang]) {
        const productNameKey = langKey;
        const productDescKey = langKey.replace('-name', '-desc');
        
        modalTitle.textContent = translations[currentLang][productNameKey] || product.name;
        modalDescription.textContent = translations[currentLang][productDescKey] || product.description;
    } else {
        modalTitle.textContent = product.name;
        modalDescription.textContent = product.description;
    }
    
    // Jellemzők fordítása
    modalSpecs.innerHTML = '';
    const specsKey = getModalContentKey(langKey, 'specs');
    const specsContent = (translations && translations[currentLang] && translations[currentLang][specsKey]) || product.specs;
    
    if (Array.isArray(specsContent)) {
        specsContent.forEach(spec => {
            const li = document.createElement('li');
            li.textContent = spec;
            modalSpecs.appendChild(li);
        });
    }
    
    // Ápolási tanácsok fordítása
    modalCare.innerHTML = '';
    const careKey = getModalContentKey(langKey, 'care');
    const careContent = (translations && translations[currentLang] && translations[currentLang][careKey]) || product.care;
    
    if (Array.isArray(careContent)) {
        careContent.forEach(care => {
            const li = document.createElement('li');
            li.textContent = care;
            modalCare.appendChild(li);
        });
    }
    
    // Méretek és árak - FRISSÍTETT RÉSZ
    modalSizes.innerHTML = '';
    product.sizes.forEach((size, index) => {
        const sizeDiv = document.createElement('div');
        sizeDiv.className = 'size-option';
        
        // Első méret alapértelmezetten kiválasztva
        if (index === 0) {
            sizeDiv.classList.add('selected');
        }
        
        sizeDiv.innerHTML = `
            <span class="size-name">${size.name}</span>
            <span class="size-price">${size.price}</span>
        `;
        
        // Kattintás esemény hozzáadása
        sizeDiv.addEventListener('click', function() {
            // Eltávolítjuk a kiválasztást az összes opcióról
            modalSizes.querySelectorAll('.size-option').forEach(option => {
                option.classList.remove('selected');
            });
            // Hozzáadjuk a kiválasztást az aktuális opcióhoz
            this.classList.add('selected');
        });
        
        modalSizes.appendChild(sizeDiv);
    });
    
    // Modal megjelenítése
    productModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Animáció
    setTimeout(() => {
        productModal.classList.add('active');
    }, 10);
}

function closeProductModal() {
    if (!productModal) return;
    
    productModal.classList.remove('active');
    document.body.style.overflow = '';
    
    setTimeout(() => {
        productModal.style.display = 'none';
    }, 300);
}

// ===== KATALÓGUS SZŰRŐK =====
function setupCatalogFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Aktív gomb frissítése
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Termékek szűrése
            filterProducts(filter, productCards);
            
            currentFilter = filter;
        });
    });
}

function filterProducts(filter, productCards) {
    productCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
            card.style.display = 'block';
            card.classList.add('fade-in');
        } else {
            card.style.display = 'none';
            card.classList.remove('fade-in');
        }
    });
}

// ===== VIDEÓ LEJÁTSZÁS =====
function playVideo() {
    if (isVideoPlaying) return;
    
    isVideoPlaying = true;
    const iframe = document.querySelector('.video-wrapper iframe');
    
    if (iframe && videoOverlay) {
        // Autoplay hozzáadása az URL-hez
        const currentSrc = iframe.src;
        iframe.src = currentSrc + (currentSrc.includes('?') ? '&' : '?') + 'autoplay=1';
        
        // Overlay eltüntetése
        videoOverlay.style.opacity = '0';
        setTimeout(() => {
            videoOverlay.style.display = 'none';
        }, 300);
    }
}

// ===== TÉRKÉP INTERAKCIÓK =====
function setupMapInteractions() {
    const mapPins = document.querySelectorAll('.map-pin');
    const locationCards = document.querySelectorAll('.location-card');
    
    mapPins.forEach(pin => {
        pin.addEventListener('click', function() {
            const city = this.getAttribute('data-city');
            highlightLocation(city, locationCards);
        });
        
        pin.addEventListener('mouseenter', function() {
            this.classList.add('animate-bounce');
        });
        
        pin.addEventListener('mouseleave', function() {
            this.classList.remove('animate-bounce');
        });
    });
}

function highlightLocation(city, locationCards) {
    // Város mapping az adatokhoz
    const cityMapping = {
        'halic': 'alistál',
        'velky-meder': 'nagymegyer',
        'rusovce': 'oroszvár',
        'komarno': 'komárom',
        'dunajska-streda': 'dunaszerdahely'
    };
    
    const targetCity = cityMapping[city] || city;
    
    locationCards.forEach(card => {
        const cardCity = card.querySelector('h3').textContent.toLowerCase();
        
        if (cardCity.includes(targetCity)) {
            card.classList.add('highlighted');
            card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
            setTimeout(() => {
                card.classList.remove('highlighted');
            }, 3000);
        }
    });
}

// ===== KAPCSOLATI ŰRLAP =====
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Validáció
    if (!validateContactForm(data)) {
        return;
    }
    
    // Loading állapot
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Küldés...';
    submitBtn.disabled = true;
    
    // Szimulált form küldés (valós implementációban AJAX hívás lenne)
    setTimeout(() => {
        showNotification('Üzenet sikeresen elküldve!', 'success');
        contactForm.reset();
        
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

function validateContactForm(data) {
    const errors = [];
    
    if (!data.name || data.name.trim().length < 2) {
        errors.push('A név mező kitöltése kötelező (min. 2 karakter)');
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        errors.push('Érvényes e-mail cím megadása kötelező');
    }
    
    if (!data.subject) {
        errors.push('Kérjük válasszon témát');
    }
    
    if (!data.message || data.message.trim().length < 10) {
        errors.push('Az üzenet mező kitöltése kötelező (min. 10 karakter)');
    }
    
    if (errors.length > 0) {
        showNotification(errors.join('<br>'), 'error');
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== ÉRTESÍTÉSEK =====
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <div class="notification-icon">
                ${type === 'success' ? '<i class="fas fa-check-circle"></i>' : 
                  type === 'error' ? '<i class="fas fa-exclamation-circle"></i>' : 
                  '<i class="fas fa-info-circle"></i>'}
            </div>
            <div class="notification-message">${message}</div>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Stílusok beállítása
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 1rem;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        z-index: 10000;
        max-width: 400px;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animáció
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Bezárás gomb
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => closeNotification(notification));
    
    // Automatikus bezárás
    setTimeout(() => {
        closeNotification(notification);
    }, 5000);
}

function closeNotification(notification) {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// ===== SCROLL ANIMÁCIÓK =====
function startScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);
    
    // Animálandó elemek
    const animatedElements = document.querySelectorAll(`
        .product-card,
        .promotion-card,
        .fact-card,
        .location-card,
        .section-header,
        .hero-text,
        .hero-image,
        .countdown-container
    `);
    
    animatedElements.forEach((el, index) => {
        // Animáció osztály hozzáadása
        if (index % 3 === 0) {
            el.classList.add('scroll-fade-in');
        } else if (index % 3 === 1) {
            el.classList.add('scroll-slide-left');
        } else {
            el.classList.add('scroll-slide-right');
        }
        
        observer.observe(el);
    });
}

// ===== LAZY LOADING =====
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== BILLENTYŰZET KEZELÉSE =====
function handleKeyDown(e) {
    // Escape billentyű - modal/menü bezárása
    if (e.key === 'Escape') {
        if (productModal && productModal.style.display === 'block') {
            closeProductModal();
        } else if (isMenuOpen) {
            closeMobileMenu();
        }
    }
    
    // Enter billentyű a gombokon
    if (e.key === 'Enter' && e.target.classList.contains('btn')) {
        e.target.click();
    }
}

// ===== ABLAK ÁTMÉRETEZÉS =====
function handleResize() {
    // Mobil menü bezárása desktop nézetben
    if (window.innerWidth > 768 && isMenuOpen) {
        closeMobileMenu();
    }
    
    // Hóesés újraszámítása
    updateSnowEffect();
}

// ===== UTILITY FÜGGVÉNYEK =====

// Throttle függvény
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Debounce függvény
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Random szám generálás
function random(min, max) {
    return Math.random() * (max - min) + min;
}

// Smooth scroll polyfill betöltése
function loadSmoothScrollPolyfill() {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/smoothscroll-polyfill@0.4.4/dist/smoothscroll.min.js';
    script.onload = function() {
        window.__forceSmoothScrollPolyfill__ = true;
        window.smoothScroll.polyfill();
    };
    document.head.appendChild(script);
}

// Service Worker regisztrálása
function registerServiceWorker() {
    navigator.serviceWorker.register('/sw.js')
        .then(function(registration) {
            console.log('SW regisztrálva:', registration.scope);
        })
        .catch(function(error) {
            console.log('SW regisztráció sikertelen:', error);
        });
}

// ===== HÓESÉS EFFEKT FÜGGVÉNYEK =====
function createSnowEffect() {
    // A snow.js fájlban implementálva
    console.log('Hóesés effekt inicializálása...');
}

function updateSnowEffect() {
    // A snow.js fájlban implementálva
    console.log('Hóesés effekt frissítése...');
}

// ===== EXPORT FÜGGVÉNYEK (moduláris használathoz) =====
window.ChristmasTreeApp = {
    showNotification,
    showProductModal,
    toggleMobileMenu,
    scrollToTop,
    filterProducts,
    playVideo
};

console.log('🎄 Karácsonyfák Birodalma JavaScript betöltve');