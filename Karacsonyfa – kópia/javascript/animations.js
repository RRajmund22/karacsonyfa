// ===== ANIMÁCIÓS JAVASCRIPT FÁJL =====

class AnimationController {
    constructor() {
        this.observers = new Map();
        this.animatedElements = new Set();
        this.isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        this.init();
    }
    
    init() {
        if (this.isReducedMotion) {
            console.log('Csökkentett mozgás preferencia aktív - animációk korlátozva');
            return;
        }
        
        this.setupIntersectionObserver();
        this.setupScrollAnimations();
        this.setupHoverAnimations();
        this.setupClickAnimations();
        this.setupParallaxEffects();
        this.setupTextAnimations();
        
        console.log('🎭 Animáció vezérlő inicializálva');
    }
    
    // ===== INTERSECTION OBSERVER BEÁLLÍTÁSA =====
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: [0.1, 0.3, 0.5],
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.animatedElements.has(entry.target)) {
                    this.triggerAnimation(entry.target, entry.intersectionRatio);
                    this.animatedElements.add(entry.target);
                }
            });
        }, observerOptions);
        
        this.observers.set('main', observer);
        this.observeElements();
    }
    
    observeElements() {
        const elementsToObserve = document.querySelectorAll(`
            .product-card,
            .promotion-card,
            .fact-card,
            .location-card,
            .section-header,
            .countdown-container,
            .video-container,
            .contact-form,
            .hero-ornaments .ornament
        `);
        
        const observer = this.observers.get('main');
        elementsToObserve.forEach(el => observer.observe(el));
    }
    
    triggerAnimation(element, ratio) {
        const animationType = this.getAnimationType(element);
        const delay = this.getAnimationDelay(element);
        
        setTimeout(() => {
            this.applyAnimation(element, animationType);
        }, delay);
    }
    
    getAnimationType(element) {
        if (element.classList.contains('product-card')) return 'slideUp';
        if (element.classList.contains('promotion-card')) return 'fadeInScale';
        if (element.classList.contains('fact-card')) return 'slideLeft';
        if (element.classList.contains('location-card')) return 'slideRight';
        if (element.classList.contains('section-header')) return 'fadeInUp';
        if (element.classList.contains('countdown-container')) return 'bounceIn';
        if (element.classList.contains('ornament')) return 'float';
        
        return 'fadeIn';
    }
    
    getAnimationDelay(element) {
        // Indexalapú késleltetés
        const siblings = Array.from(element.parentNode.children).filter(
            child => child.tagName === element.tagName && child.classList.contains(element.classList[0])
        );
        const index = siblings.indexOf(element);
        
        return index * 100; // 100ms késleltetés per elem
    }
    
    applyAnimation(element, type) {
        switch(type) {
            case 'slideUp':
                this.slideUpAnimation(element);
                break;
            case 'slideLeft':
                this.slideLeftAnimation(element);
                break;
            case 'slideRight':
                this.slideRightAnimation(element);
                break;
            case 'fadeInScale':
                this.fadeInScaleAnimation(element);
                break;
            case 'fadeInUp':
                this.fadeInUpAnimation(element);
                break;
            case 'bounceIn':
                this.bounceInAnimation(element);
                break;
            case 'float':
                this.floatAnimation(element);
                break;
            default:
                this.fadeInAnimation(element);
        }
    }
    
    // ===== ANIMÁCIÓ TÍPUSOK =====
    fadeInAnimation(element) {
        element.style.opacity = '0';
        element.style.transition = 'opacity 0.8s ease';
        
        setTimeout(() => {
            element.style.opacity = '1';
        }, 50);
    }
    
    fadeInUpAnimation(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 50);
    }
    
    slideUpAnimation(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(50px)';
        element.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 50);
    }
    
    slideLeftAnimation(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateX(-50px)';
        element.style.transition = 'all 0.8s ease';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateX(0)';
        }, 50);
    }
    
    slideRightAnimation(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateX(50px)';
        element.style.transition = 'all 0.8s ease';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateX(0)';
        }, 50);
    }
    
    fadeInScaleAnimation(element) {
        element.style.opacity = '0';
        element.style.transform = 'scale(0.8)';
        element.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'scale(1)';
        }, 50);
    }
    
    bounceInAnimation(element) {
        element.style.opacity = '0';
        element.style.transform = 'scale(0.3)';
        element.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'scale(1)';
        }, 50);
    }
    
    floatAnimation(element) {
        element.style.animation = 'float 3s ease-in-out infinite';
        
        // Véletlenszerű késleltetés
        const delay = Math.random() * 2;
        element.style.animationDelay = `${delay}s`;
    }
    
    // ===== HOVER ANIMÁCIÓK =====
    setupHoverAnimations() {
        // Gomb hover effektek
        this.setupButtonHovers();
        
        // Kártya hover effektek
        this.setupCardHovers();
        
        // Ikon hover effektek
        this.setupIconHovers();
        
        // Navigáció hover effektek
        this.setupNavHovers();
    }
    
    setupButtonHovers() {
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(btn => {
            btn.addEventListener('mouseenter', () => {
                if (!btn.classList.contains('no-hover')) {
                    btn.style.transform = 'translateY(-2px)';
                    btn.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                }
            });
            
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
                btn.style.boxShadow = '';
            });
        });
    }
    
    setupCardHovers() {
        const cards = document.querySelectorAll('.product-card, .promotion-card, .fact-card, .location-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                if (!this.isReducedMotion) {
                    card.style.transform = 'translateY(-10px)';
                    card.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
                    card.style.transition = 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                }
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
                card.style.boxShadow = '';
            });
        });
    }
    
    setupIconHovers() {
        const icons = document.querySelectorAll('.social-icon, .contact-item i, .map-pin');
        
        icons.forEach(icon => {
            icon.addEventListener('mouseenter', () => {
                if (!this.isReducedMotion) {
                    icon.style.transform = 'scale(1.2) rotate(5deg)';
                    icon.style.transition = 'transform 0.3s ease';
                }
            });
            
            icon.addEventListener('mouseleave', () => {
                icon.style.transform = '';
            });
        });
    }
    
    setupNavHovers() {
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('mouseenter', () => {
                if (!this.isReducedMotion) {
                    link.style.transform = 'translateY(-2px)';
                    link.style.transition = 'transform 0.2s ease';
                }
            });
            
            link.addEventListener('mouseleave', () => {
                link.style.transform = '';
            });
        });
    }
    
    // ===== KLIKK ANIMÁCIÓK =====
    setupClickAnimations() {
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn') || e.target.closest('.btn')) {
                this.createRippleEffect(e);
            }
        });
    }
    
    createRippleEffect(e) {
        const button = e.target.classList.contains('btn') ? e.target : e.target.closest('.btn');
        const rect = button.getBoundingClientRect();
        const ripple = document.createElement('span');
        
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.4);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }
    
    // ===== PARALLAX EFFEKTEK =====
    setupParallaxEffects() {
        const parallaxElements = document.querySelectorAll('.hero, .facts');
        
        window.addEventListener('scroll', this.throttle(() => {
            if (!this.isReducedMotion) {
                this.updateParallax(parallaxElements);
            }
        }, 16)); // ~60fps
    }
    
    updateParallax(elements) {
        const scrolled = window.pageYOffset;
        
        elements.forEach(element => {
            const rate = scrolled * -0.5;
            element.style.transform = `translate3d(0, ${rate}px, 0)`;
        });
    }
    
    // ===== SZÖVEG ANIMÁCIÓK =====
    setupTextAnimations() {
        this.setupTypewriterEffect();
        this.setupCountingNumbers();
        this.setupTextGlow();
    }
    
    setupTypewriterEffect() {
        const typewriterElements = document.querySelectorAll('.typewriter');
        
        typewriterElements.forEach(element => {
            this.typewriterAnimation(element);
        });
    }
    
    typewriterAnimation(element) {
        const text = element.textContent;
        element.textContent = '';
        element.style.borderRight = '2px solid var(--christmas-red)';
        
        let i = 0;
        const timer = setInterval(() => {
            element.textContent += text.charAt(i);
            i++;
            
            if (i === text.length) {
                clearInterval(timer);
                // Kurzor eltávolítása 1 másodperc után
                setTimeout(() => {
                    element.style.borderRight = 'none';
                }, 1000);
            }
        }, 50);
    }
    
    setupCountingNumbers() {
        const countElements = document.querySelectorAll('.count-up');
        
        countElements.forEach(element => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.countUpAnimation(element);
                        observer.unobserve(element);
                    }
                });
            });
            
            observer.observe(element);
        });
    }
    
    countUpAnimation(element) {
        const target = parseInt(element.getAttribute('data-count') || element.textContent);
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            element.textContent = Math.floor(current);
            
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            }
        }, 16);
    }
    
    setupTextGlow() {
        const glowElements = document.querySelectorAll('.text-glow');
        
        glowElements.forEach(element => {
            element.style.animation = 'textGlow 2s ease-in-out infinite alternate';
        });
    }
    
    // ===== KARÁCSONYI SPECIÁLIS ANIMÁCIÓK =====
    createChristmasSparkle(x, y) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            font-size: 1.5rem;
            pointer-events: none;
            z-index: 9999;
            animation: sparkle 1s ease-out forwards;
        `;
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 1000);
    }
    
    addChristmasSparkles() {
        document.addEventListener('click', (e) => {
            if (Math.random() < 0.3) { // 30% esély
                this.createChristmasSparkle(e.clientX, e.clientY);
            }
        });
    }
    
    animateChristmasElements() {
        // Karácsonyfadíszek animálása
        const ornaments = document.querySelectorAll('.ornament');
        ornaments.forEach((ornament, index) => {
            ornament.style.animation = `float ${3 + index * 0.5}s ease-in-out infinite`;
            ornament.style.animationDelay = `${index * 0.2}s`;
        });
        
        // Csillagok villogtatása
        const stars = document.querySelectorAll('.star, .christmas-star');
        stars.forEach((star, index) => {
            star.style.animation = `twinkle ${1.5 + index * 0.2}s ease-in-out infinite`;
            star.style.animationDelay = `${index * 0.3}s`;
        });
    }
    
    // ===== TELJESÍTMÉNY OPTIMALIZÁLÁS =====
    throttle(func, limit) {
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
    
    debounce(func, wait) {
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
    
    // ===== CLEANUP =====
    destroy() {
        this.observers.forEach(observer => observer.disconnect());
        this.observers.clear();
        this.animatedElements.clear();
    }
}

// ===== CSS ANIMÁCIÓK HOZZÁADÁSA =====
function addCustomAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        @keyframes sparkle {
            0% {
                transform: scale(0) rotate(0deg);
                opacity: 1;
            }
            50% {
                transform: scale(1) rotate(180deg);
                opacity: 1;
            }
            100% {
                transform: scale(0) rotate(360deg);
                opacity: 0;
            }
        }
        
        .highlighted {
            background: linear-gradient(45deg, var(--christmas-gold), transparent) !important;
            animation: highlight-pulse 0.8s ease-in-out;
        }
        
        @keyframes highlight-pulse {
            0%, 100% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.02);
            }
        }
        
        /* Parallax optimalizáció */
        .parallax-element {
            transform: translate3d(0, 0, 0);
            will-change: transform;
        }
        
        /* Smooth transitions */
        .smooth-transition {
            transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        /* Reduced motion overrides */
        @media (prefers-reduced-motion: reduce) {
            .animate-float,
            .animate-bounce,
            .animate-spin,
            .parallax-element {
                animation: none !important;
                transform: none !important;
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== INICIALIZÁLÁS =====
document.addEventListener('DOMContentLoaded', function() {
    addCustomAnimationStyles();
    
    const animationController = new AnimationController();
    
    // Karácsonyi extra animációk
    animationController.addChristmasSparkles();
    animationController.animateChristmasElements();
    
    // Globális hozzáférés
    window.animationController = animationController;
    
    // API függvények
    window.triggerSparkle = (x, y) => {
        animationController.createChristmasSparkle(x, y);
    };
    
    window.animateElement = (element, type) => {
        animationController.applyAnimation(element, type);
    };
    
    console.log('🎭 Animáció vezérlő teljesen betöltve');
});

// Cleanup esemény
window.addEventListener('beforeunload', function() {
    if (window.animationController) {
        window.animationController.destroy();
    }
});

// Export
window.AnimationController = AnimationController;