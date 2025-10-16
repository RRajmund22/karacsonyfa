// ===== HÓESÉS EFFEKT =====

class SnowEffect {
    constructor() {
        this.container = document.getElementById('snow-container');
        this.snowflakes = [];
        this.maxSnowflakes = this.getMaxSnowflakes();
        this.isActive = true;
        this.intensity = 1;
        
        this.snowflakeEmojis = ['❄', '❅', '❆', '⛄', '🌨'];
        this.animationId = null;
        
        this.init();
    }
    
    init() {
        if (!this.container) {
            console.warn('Hóesés container nem található');
            return;
        }
        
        this.createInitialSnowflakes();
        this.startAnimation();
        this.setupEventListeners();
        
        console.log('❄ Hóesés effekt inicializálva');
    }
    
    getMaxSnowflakes() {
        const width = window.innerWidth;
        const height = window.innerHeight;
        const area = (width * height) / 10000; // 10000 pixel per hópehely
        
        // Teljesítmény alapján korlátozás
        if (width < 768) return Math.min(area, 30); // Mobil
        if (width < 1200) return Math.min(area, 50); // Tablet
        return Math.min(area, 80); // Desktop
    }
    
    createInitialSnowflakes() {
        for (let i = 0; i < this.maxSnowflakes; i++) {
            setTimeout(() => {
                this.createSnowflake();
            }, i * 100); // Fokozatos megjelenés
        }
    }
    
    createSnowflake() {
        if (!this.isActive || this.snowflakes.length >= this.maxSnowflakes * this.intensity) {
            return;
        }
        
        const snowflake = {
            element: this.createSnowflakeElement(),
            x: Math.random() * window.innerWidth,
            y: -20,
            speed: Math.random() * 2 + 1,
            drift: Math.random() * 2 - 1,
            rotation: 0,
            rotationSpeed: Math.random() * 4 - 2,
            size: Math.random() * 0.8 + 0.7,
            opacity: Math.random() * 0.6 + 0.4,
            emoji: this.snowflakeEmojis[Math.floor(Math.random() * this.snowflakeEmojis.length)]
        };
        
        this.updateSnowflakeStyle(snowflake);
        this.container.appendChild(snowflake.element);
        this.snowflakes.push(snowflake);
    }
    
    createSnowflakeElement() {
        const element = document.createElement('div');
        element.classList.add('snowflake-fall');
        return element;
    }
    
    updateSnowflakeStyle(snowflake) {
        snowflake.element.style.cssText = `
            position: absolute;
            color: white;
            font-size: ${snowflake.size}rem;
            opacity: ${snowflake.opacity};
            transform: translate(${snowflake.x}px, ${snowflake.y}px) rotate(${snowflake.rotation}deg);
            pointer-events: none;
            user-select: none;
            z-index: 1;
            text-shadow: 0 0 10px rgba(255, 255, 255, 0.8);
        `;
        snowflake.element.textContent = snowflake.emoji;
    }
    
    startAnimation() {
        const animate = () => {
            if (!this.isActive) return;
            
            this.updateSnowflakes();
            this.animationId = requestAnimationFrame(animate);
        };
        
        animate();
    }
    
    updateSnowflakes() {
        for (let i = this.snowflakes.length - 1; i >= 0; i--) {
            const snowflake = this.snowflakes[i];
            
            // Pozíció frissítése
            snowflake.y += snowflake.speed * this.intensity;
            snowflake.x += snowflake.drift * 0.5;
            snowflake.rotation += snowflake.rotationSpeed;
            
            // Oldalsó határok kezelése
            if (snowflake.x > window.innerWidth + 20) {
                snowflake.x = -20;
            } else if (snowflake.x < -20) {
                snowflake.x = window.innerWidth + 20;
            }
            
            // Hópehely eltávolítása, ha elhagyta a képernyőt
            if (snowflake.y > window.innerHeight + 20) {
                this.removeSnowflake(i);
                continue;
            }
            
            // Stílus frissítése
            this.updateSnowflakeStyle(snowflake);
        }
        
        // Új hópelyhek létrehozása
        if (Math.random() < 0.1 * this.intensity) {
            this.createSnowflake();
        }
    }
    
    removeSnowflake(index) {
        const snowflake = this.snowflakes[index];
        if (snowflake.element.parentNode) {
            snowflake.element.parentNode.removeChild(snowflake.element);
        }
        this.snowflakes.splice(index, 1);
    }
    
    setupEventListeners() {
        // Ablak átméretezés
        window.addEventListener('resize', () => {
            this.maxSnowflakes = this.getMaxSnowflakes();
        });
        
        // Teljesítmény optimalizáció - tab váltáskor
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.pause();
            } else {
                this.resume();
            }
        });
        
        // Scroll-alapú intenzitás
        window.addEventListener('scroll', this.throttle(() => {
            this.updateIntensityBasedOnScroll();
        }, 100));
    }
    
    updateIntensityBasedOnScroll() {
        const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
        const baseIntensity = 1;
        const maxIntensity = 2;
        
        // Hero szekciónál intenzívebb hóesés
        if (scrollPercent < 0.2) {
            this.intensity = maxIntensity;
        } else {
            this.intensity = baseIntensity + (1 - scrollPercent) * 0.5;
        }
    }
    
    setIntensity(newIntensity) {
        this.intensity = Math.max(0.1, Math.min(3, newIntensity));
        
        // Ha túl sok hópehely van, távolítsunk el néhányat
        while (this.snowflakes.length > this.maxSnowflakes * this.intensity) {
            this.removeSnowflake(this.snowflakes.length - 1);
        }
    }
    
    pause() {
        this.isActive = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }
    
    resume() {
        if (!this.isActive) {
            this.isActive = true;
            this.startAnimation();
        }
    }
    
    stop() {
        this.pause();
        this.clearAllSnowflakes();
    }
    
    clearAllSnowflakes() {
        this.snowflakes.forEach(snowflake => {
            if (snowflake.element.parentNode) {
                snowflake.element.parentNode.removeChild(snowflake.element);
            }
        });
        this.snowflakes = [];
    }
    
    // Speciális effektek
    createSnowstorm() {
        const originalIntensity = this.intensity;
        this.intensity = 3;
        
        // 10 másodperc után vissza az eredeti intenzitásra
        setTimeout(() => {
            this.intensity = originalIntensity;
        }, 10000);
        
        // Értesítés
        if (window.ChristmasTreeApp) {
            window.ChristmasTreeApp.showNotification('❄ Hóvihar érkezett!', 'info');
        }
    }
    
    createMagicalSnow() {
        // Színes hópelyhek rövid időre
        const originalEmojis = [...this.snowflakeEmojis];
        this.snowflakeEmojis = ['✨', '🌟', '⭐', '💫', '🔮'];
        
        setTimeout(() => {
            this.snowflakeEmojis = originalEmojis;
        }, 5000);
        
        if (window.ChristmasTreeApp) {
            window.ChristmasTreeApp.showNotification('✨ Varázslatos hó!', 'success');
        }
    }
    
    // Utility függvény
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
    
    // Debug info
    getStats() {
        return {
            activeSnowflakes: this.snowflakes.length,
            maxSnowflakes: this.maxSnowflakes,
            intensity: this.intensity,
            isActive: this.isActive
        };
    }
}

// Hóesés vezérlő osztály
class SnowController {
    constructor() {
        this.snowEffect = null;
        this.isEnabled = this.getSnowPreference();
        this.setupControls();
    }
    
    init() {
        if (this.isEnabled && !this.snowEffect) {
            this.snowEffect = new SnowEffect();
        }
    }
    
    setupControls() {
        // Hóesés be/ki kapcsoló gomb létrehozása
        this.createToggleButton();
        
        // Billentyűparancsok
        document.addEventListener('keydown', (e) => {
            // Ctrl + S = hóesés toggle
            if (e.ctrlKey && e.key === 's') {
                e.preventDefault();
                this.toggle();
            }
            
            // Ctrl + Shift + S = hóvihar
            if (e.ctrlKey && e.shiftKey && e.key === 'S') {
                e.preventDefault();
                this.createSnowstorm();
            }
        });
    }
    
    createToggleButton() {
        const button = document.createElement('button');
        button.id = 'snow-toggle';
        button.innerHTML = this.isEnabled ? '❄' : '🌤';
        button.title = 'Hóesés be/kikapcsolása';
        button.style.cssText = `
            position: fixed;
            top: 100px;
            right: 30px;
            width: 50px;
            height: 50px;
            border: none;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.9);
            font-size: 1.5rem;
            cursor: pointer;
            z-index: 1000;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            transition: all 0.3s ease;
        `;
        
        button.addEventListener('click', () => this.toggle());
        
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'scale(1.1)';
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'scale(1)';
        });
        
        document.body.appendChild(button);
    }
    
    toggle() {
        this.isEnabled = !this.isEnabled;
        this.saveSnowPreference(this.isEnabled);
        
        const button = document.getElementById('snow-toggle');
        if (button) {
            button.innerHTML = this.isEnabled ? '❄' : '🌤';
        }
        
        if (this.isEnabled) {
            if (!this.snowEffect) {
                this.snowEffect = new SnowEffect();
            } else {
                this.snowEffect.resume();
            }
        } else {
            if (this.snowEffect) {
                this.snowEffect.stop();
            }
        }
        
        if (window.ChristmasTreeApp) {
            window.ChristmasTreeApp.showNotification(
                this.isEnabled ? '❄ Hóesés bekapcsolva' : '🌤 Hóesés kikapcsolva',
                'info'
            );
        }
    }
    
    createSnowstorm() {
        if (this.snowEffect && this.isEnabled) {
            this.snowEffect.createSnowstorm();
        } else if (!this.isEnabled) {
            if (window.ChristmasTreeApp) {
                window.ChristmasTreeApp.showNotification(
                    'Először kapcsolja be a hóesést!', 
                    'error'
                );
            }
        }
    }
    
    createMagicalSnow() {
        if (this.snowEffect && this.isEnabled) {
            this.snowEffect.createMagicalSnow();
        }
    }
    
    setIntensity(intensity) {
        if (this.snowEffect) {
            this.snowEffect.setIntensity(intensity);
        }
    }
    
    getSnowPreference() {
        // Ellenőrizzük, hogy a felhasználó preferálja-e a csökkentett mozgást
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return false;
        }
        
        // LocalStorage ellenőrzése
        const saved = localStorage.getItem('christmasSnowEnabled');
        return saved !== null ? JSON.parse(saved) : true;
    }
    
    saveSnowPreference(enabled) {
        localStorage.setItem('christmasSnowEnabled', JSON.stringify(enabled));
    }
}

// Teljesítmény monitoring
class SnowPerformanceMonitor {
    constructor(snowController) {
        this.snowController = snowController;
        this.fpsHistory = [];
        this.lastFrameTime = performance.now();
        this.monitoring = false;
        
        this.startMonitoring();
    }
    
    startMonitoring() {
        this.monitoring = true;
        this.monitorFrame();
    }
    
    monitorFrame() {
        if (!this.monitoring) return;
        
        const now = performance.now();
        const fps = 1000 / (now - this.lastFrameTime);
        this.lastFrameTime = now;
        
        this.fpsHistory.push(fps);
        if (this.fpsHistory.length > 60) { // Utolsó 60 frame
            this.fpsHistory.shift();
        }
        
        // Teljesítmény ellenőrzése minden 5 másodpercben
        if (this.fpsHistory.length === 60) {
            this.checkPerformance();
        }
        
        requestAnimationFrame(() => this.monitorFrame());
    }
    
    checkPerformance() {
        const avgFps = this.fpsHistory.reduce((a, b) => a + b) / this.fpsHistory.length;
        
        // Ha az FPS 30 alá esik, csökkentsük a hóesés intenzitását
        if (avgFps < 30 && this.snowController.snowEffect) {
            const currentIntensity = this.snowController.snowEffect.intensity;
            if (currentIntensity > 0.5) {
                this.snowController.setIntensity(currentIntensity * 0.8);
                console.warn('Hóesés intenzitás csökkentve teljesítmény miatt:', currentIntensity * 0.8);
            }
        }
        
        this.fpsHistory = []; // Reset
    }
    
    stop() {
        this.monitoring = false;
    }
}

// Inicializálás
document.addEventListener('DOMContentLoaded', function() {
    // Ellenőrizzük, hogy támogatja-e a böngésző
    if (!window.requestAnimationFrame) {
        console.warn('A böngésző nem támogatja a hóesés effektet');
        return;
    }
    
    const snowController = new SnowController();
    const performanceMonitor = new SnowPerformanceMonitor(snowController);
    
    // Kis késleltetés a többi elem betöltése után
    setTimeout(() => {
        snowController.init();
    }, 1000);
    
    // Globális hozzáférés
    window.snowController = snowController;
    window.snowPerformanceMonitor = performanceMonitor;
    
    // API függvények
    window.updateSnowIntensity = (intensity) => {
        snowController.setIntensity(intensity);
    };
    
    window.createSnowstorm = () => {
        snowController.createSnowstorm();
    };
    
    window.createMagicalSnow = () => {
        snowController.createMagicalSnow();
    };
    
    console.log('❄ Hóesés vezérlő inicializálva');
});

// Cleanup
window.addEventListener('beforeunload', function() {
    if (window.snowController && window.snowController.snowEffect) {
        window.snowController.snowEffect.stop();
    }
    if (window.snowPerformanceMonitor) {
        window.snowPerformanceMonitor.stop();
    }
});

// Export
window.SnowEffect = SnowEffect;
window.SnowController = SnowController;