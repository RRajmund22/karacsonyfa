// ===== KARÁCSONYI VISSZASZÁMLÁLÓ =====

class ChristmasCountdown {
    constructor() {
        this.countdownElement = document.getElementById('countdown');
        this.daysElement = document.getElementById('days');
        this.hoursElement = document.getElementById('hours');
        this.minutesElement = document.getElementById('minutes');
        this.secondsElement = document.getElementById('seconds');
        
        this.christmasDate = this.getNextChristmas();
        this.interval = null;
        
        this.init();
    }
    
    init() {
        if (!this.countdownElement) {
            console.warn('Countdown elem nem található');
            return;
        }
        
        this.updateCountdown();
        this.startCountdown();
        this.addCountdownAnimations();
    }
    
    getNextChristmas() {
        const now = new Date();
        const currentYear = now.getFullYear();
        let christmasThisYear = new Date(currentYear, 11, 24, 18, 0, 0); // December 24, 18:00
        
        // Ha már elmúlt az idei karácsony, akkor a következő évi
        if (now > christmasThisYear) {
            christmasThisYear = new Date(currentYear + 1, 11, 24, 18, 0, 0);
        }
        
        return christmasThisYear;
    }
    
    startCountdown() {
        this.interval = setInterval(() => {
            this.updateCountdown();
        }, 1000);
    }
    
    updateCountdown() {
        const now = new Date().getTime();
        const christmasTime = this.christmasDate.getTime();
        const difference = christmasTime - now;
        
        if (difference > 0) {
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);
            
            this.updateDisplay(days, hours, minutes, seconds);
        } else {
            this.showChristmasMessage();
        }
    }
    
    updateDisplay(days, hours, minutes, seconds) {
        if (this.daysElement) {
            this.animateNumberChange(this.daysElement, this.formatNumber(days));
        }
        if (this.hoursElement) {
            this.animateNumberChange(this.hoursElement, this.formatNumber(hours));
        }
        if (this.minutesElement) {
            this.animateNumberChange(this.minutesElement, this.formatNumber(minutes));
        }
        if (this.secondsElement) {
            this.animateNumberChange(this.secondsElement, this.formatNumber(seconds));
        }
    }
    
    formatNumber(num) {
        return num.toString().padStart(2, '0');
    }
    
    animateNumberChange(element, newValue) {
        if (element.textContent !== newValue) {
            element.style.transform = 'scale(1.1)';
            element.style.color = 'var(--christmas-gold)';
            
            setTimeout(() => {
                element.textContent = newValue;
                element.style.transform = 'scale(1)';
                element.style.color = '';
            }, 150);
        }
    }
    
    addCountdownAnimations() {
        if (!this.countdownElement) return;
        
        const countdownItems = this.countdownElement.querySelectorAll('.countdown-item');
        
        countdownItems.forEach((item, index) => {
            // Pulzáló animáció minden 5. másodpercben
            setInterval(() => {
                item.classList.add('animate-pulse');
                setTimeout(() => {
                    item.classList.remove('animate-pulse');
                }, 1000);
            }, 5000 + (index * 1000));
            
            // Hover effekt
            item.addEventListener('mouseenter', () => {
                item.classList.add('animate-heartbeat');
            });
            
            item.addEventListener('mouseleave', () => {
                item.classList.remove('animate-heartbeat');
            });
        });
    }
    
    showChristmasMessage() {
        if (this.interval) {
            clearInterval(this.interval);
        }
        
        if (this.countdownElement) {
            this.countdownElement.innerHTML = `
                <div class="christmas-message">
                    <div class="christmas-emoji">🎄🎅🎁</div>
                    <h3>Boldog Karácsonyt!</h3>
                    <p>Kellemes ünnepeket kívánunk!</p>
                </div>
            `;
            
            this.countdownElement.classList.add('animate-fade-in-scale');
        }
        
        // Konfetti effekt
        this.showConfetti();
    }
    
    showConfetti() {
        // Egyszerű konfetti effekt
        const colors = ['var(--christmas-red)', 'var(--christmas-green)', 'var(--christmas-gold)'];
        
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                this.createConfettiParticle(colors[Math.floor(Math.random() * colors.length)]);
            }, i * 50);
        }
    }
    
    createConfettiParticle(color) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${color};
            top: -10px;
            left: ${Math.random() * window.innerWidth}px;
            z-index: 9999;
            border-radius: 50%;
            pointer-events: none;
            animation: confetti-fall 3s linear forwards;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 3000);
    }
    
    destroy() {
        if (this.interval) {
            clearInterval(this.interval);
        }
    }
}

// Speciális countdown események
class CountdownEvents {
    constructor(countdown) {
        this.countdown = countdown;
        this.setupSpecialEvents();
    }
    
    setupSpecialEvents() {
        // Minden nap éjfélkor speciális animáció
        this.checkMidnight();
        
        // Heti milestoneok
        this.checkWeeklyMilestones();
        
        // Utolsó 24 óra speciális effekt
        this.checkFinalCountdown();
    }
    
    checkMidnight() {
        const now = new Date();
        const midnight = new Date(now);
        midnight.setHours(24, 0, 0, 0);
        
        const msUntilMidnight = midnight.getTime() - now.getTime();
        
        setTimeout(() => {
            this.showMidnightCelebration();
            // Következő éjfél beállítása
            setTimeout(() => this.checkMidnight(), 24 * 60 * 60 * 1000);
        }, msUntilMidnight);
    }
    
    showMidnightCelebration() {
        const countdownContainer = document.querySelector('.countdown-container');
        if (countdownContainer) {
            countdownContainer.classList.add('animate-glow');
            setTimeout(() => {
                countdownContainer.classList.remove('animate-glow');
            }, 3000);
        }
        
        // Értesítés megjelenítése
        if (window.ChristmasTreeApp) {
            window.ChristmasTreeApp.showNotification(
                '🌙 Újabb nap közelebb a karácsonyhoz!', 
                'info'
            );
        }
    }
    
    checkWeeklyMilestones() {
        const daysUntilChristmas = Math.ceil(
            (this.countdown.christmasDate - new Date()) / (1000 * 60 * 60 * 24)
        );
        
        // Különleges üzenetek különböző időpontokban
        const milestones = {
            30: { message: '🎄 Csak 1 hónap van hátra!', color: 'success' },
            14: { message: '⭐ Már csak 2 hét!', color: 'info' },
            7: { message: '🎅 Csak 1 hét van hátra!', color: 'success' },
            3: { message: '🎁 Már csak 3 nap!', color: 'success' },
            1: { message: '🔥 Holnap karácsony!', color: 'success' }
        };
        
        if (milestones[daysUntilChristmas]) {
            const milestone = milestones[daysUntilChristmas];
            setTimeout(() => {
                if (window.ChristmasTreeApp) {
                    window.ChristmasTreeApp.showNotification(milestone.message, milestone.color);
                }
            }, 2000);
        }
    }
    
    checkFinalCountdown() {
        const hoursUntilChristmas = Math.ceil(
            (this.countdown.christmasDate - new Date()) / (1000 * 60 * 60)
        );
        
        if (hoursUntilChristmas <= 24) {
            this.activateFinalCountdownMode();
        }
    }
    
    activateFinalCountdownMode() {
        const countdownElement = document.getElementById('countdown');
        if (countdownElement) {
            countdownElement.classList.add('final-countdown-mode');
            
            // Gyorsabb pulzálás
            const items = countdownElement.querySelectorAll('.countdown-item');
            items.forEach(item => {
                item.style.animation = 'heartbeat 0.8s ease-in-out infinite';
            });
        }
        
        // Intenzívebb hóesés
        if (window.updateSnowIntensity) {
            window.updateSnowIntensity(3); // 3x több hó
        }
        
        // Speciális üzenet
        if (window.ChristmasTreeApp) {
            window.ChristmasTreeApp.showNotification(
                '🚨 FIGYELEM: Kevesebb mint 24 óra van hátra! 🚨', 
                'success'
            );
        }
    }
}

// CSS animáció hozzáadása
function addCountdownStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes confetti-fall {
            to {
                transform: translateY(100vh) rotate(720deg);
                opacity: 0;
            }
        }
        
        .countdown.final-countdown-mode {
            background: linear-gradient(45deg, var(--christmas-red), var(--christmas-gold));
            animation: glow 1s ease-in-out infinite alternate;
        }
        
        .countdown.final-countdown-mode .countdown-item {
            background: linear-gradient(45deg, var(--christmas-green), var(--christmas-dark-green));
            animation: heartbeat 0.8s ease-in-out infinite;
        }
        
        .christmas-message {
            text-align: center;
            color: var(--christmas-green);
            padding: 2rem;
        }
        
        .christmas-emoji {
            font-size: 3rem;
            margin-bottom: 1rem;
            animation: bounce 1s ease-in-out infinite;
        }
        
        .christmas-message h3 {
            font-size: 2rem;
            margin-bottom: 0.5rem;
            color: var(--christmas-red);
            font-family: var(--font-decorative);
        }
        
        .christmas-message p {
            font-size: 1.2rem;
            opacity: 0.8;
        }
        
        /* Responsive countdown */
        @media (max-width: 480px) {
            .countdown.final-countdown-mode .countdown-item {
                animation: heartbeat 1s ease-in-out infinite;
            }
            
            .christmas-emoji {
                font-size: 2rem;
            }
            
            .christmas-message h3 {
                font-size: 1.5rem;
            }
            
            .christmas-message p {
                font-size: 1rem;
            }
        }
    `;
    document.head.appendChild(style);
}

// Inicializálás
document.addEventListener('DOMContentLoaded', function() {
    addCountdownStyles();
    
    const countdown = new ChristmasCountdown();
    const countdownEvents = new CountdownEvents(countdown);
    
    // Globális hozzáférés
    window.christmasCountdown = countdown;
    window.countdownEvents = countdownEvents;
    
    console.log('🎄 Karácsonyi visszaszámláló inicializálva');
});

// Cleanup esemény
window.addEventListener('beforeunload', function() {
    if (window.christmasCountdown) {
        window.christmasCountdown.destroy();
    }
});

// Export
window.ChristmasCountdown = ChristmasCountdown;
window.CountdownEvents = CountdownEvents;