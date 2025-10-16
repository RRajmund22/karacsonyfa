# 🎄 Karácsonyfák Birodalma - Weboldal

## Projekt Leírása

Egy professzionális, interaktív weboldal karácsonyfaárusításra, amely tartalmaz:

- **Katalógus**: Különböző fenyőfajták bemutatása
- **Videó bemutató**: Karácsonyfaválasztási tippek
- **Reklám és akciók**: Aktuális ajánlatok
- **Eladási pontok**: Interaktív térkép
- **Visszaszámláló**: Karácsonyig hátra lévő idő
- **Érdekességek**: Karácsonyi tudnivalók
- **Karácsonyi hangulat**: Hóesés effekt, animációk

## 📁 Projekt Struktúra

```
Karacsonyfa/
├── html/
│   └── index.html          # Fő HTML oldal
├── css/
│   ├── style.css           # Fő CSS stílusok
│   ├── responsive.css      # Responsive design
│   └── animations.css      # CSS animációk
├── javascript/
│   ├── main.js             # Fő JavaScript funkcionalitás
│   ├── countdown.js        # Visszaszámláló
│   ├── snow.js            # Hóesés effekt
│   └── animations.js       # Animáció vezérlő
├── images/                 # Képek mappája
├── videos/                 # Videók mappája
└── README.md              # Ez a fájl
```

## 🎯 Funkciók

### ✅ Megvalósított Funkciók

1. **Responsive Design**
   - Mobil, tablet és desktop optimalizált
   - Modern CSS Grid és Flexbox layout
   - Retina képernyő támogatás

2. **Interaktív Katalógus**
   - Szűrés termékek szerint
   - Hover effektek
   - Modal ablakok termék részletekkel

3. **Karácsonyi Visszaszámláló**
   - Valós idejű visszaszámlálás
   - Animált számváltozások
   - Speciális üzenetek milestoneokhoz

4. **Hóesés Effekt**
   - Teljesítmény optimalizált
   - Be/ki kapcsolható
   - Többféle hópehely típus

5. **Animációk**
   - Scroll-based animációk
   - Hover effektek
   - Karácsonyi csillogás effekt

6. **Navigáció**
   - Smooth scrolling
   - Aktív szekció jelzése
   - Mobil hamburger menü

7. **Eladási Pontok**
   - Interaktív térkép
   - Klikkelhető pin-ek
   - Elérhetőségi információk

8. **Kapcsolati Űrlap**
   - Validáció
   - Értesítési rendszer
   - Responsive design

## 🚀 Használat

### Alapvető Futtatás

1. Nyissa meg a `html/index.html` fájlt böngészőben
2. Vagy használjon egy helyi webszervert (pl. Live Server)

### Fejlesztői Mód

```bash
# VS Code-ban Live Server extension használata ajánlott
# Vagy Python simple server:
python -m http.server 8000
```

## 🎨 Testreszabás

### Színek Módosítása

A `css/style.css` fájl `:root` szelektorában:

```css
:root {
    --christmas-red: #c41e3a;
    --christmas-green: #0d5d3e;
    --christmas-gold: #ffd700;
    /* ... további színek */
}
```

### Hóesés Beállítások

A `javascript/snow.js` fájlban:

```javascript
// Maximális hópelyhek száma
this.maxSnowflakes = 80;

// Hóesés intenzitása
this.intensity = 1;
```

### Visszaszámláló Dátum

A `javascript/countdown.js` fájlban:

```javascript
// Karácsony dátuma
let christmasThisYear = new Date(currentYear, 11, 24, 18, 0, 0);
```

## 📱 Kompatibilitás

### Támogatott Böngészők

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

### Mobil Eszközök

- ✅ iOS Safari 12+
- ✅ Chrome Mobile 60+
- ✅ Samsung Internet 8+

## 🔧 Fejlesztői Funkcionalitás

### JavaScript API

```javascript
// Hóesés vezérlése
window.snowController.toggle();
window.updateSnowIntensity(2);

// Értesítések megjelenítése
window.ChristmasTreeApp.showNotification('Üzenet', 'success');

// Animációk triggerelése
window.animateElement(element, 'fadeIn');
```

### Billentyűparancsok

- `Ctrl + S`: Hóesés be/ki kapcsolása
- `Ctrl + Shift + S`: Hóvihar indítása
- `Escape`: Modal ablak bezárása

## 🎄 Karácsonyi Funkciók

### Speciális Effektek

1. **Automatikus Hóesés**: Teljesítmény-optimalizált részecske rendszer
2. **Karácsonyi Csillogás**: Klikkelésre aktiválódó sparkle effekt
3. **Lebegő Díszek**: CSS animációval mozgó karácsonyfadíszek
4. **Visszaszámláló Üzenetek**: Speciális üzenetek különböző időpontokban

### Szezonális Adaptációk

- Karácsony előtt: Intenzívebb animációk
- Karácsony napján: Speciális üzenet és konfetti
- Január után: Automatikus dátum frissítés következő évre

## 📊 Teljesítmény

### Optimalizációk

1. **Lazy Loading**: Képek betöltése szükség szerint
2. **Throttling/Debouncing**: Scroll és resize események optimalizálása
3. **Intersection Observer**: Hatékony scroll animációk
4. **Reduced Motion**: Akadálymentességi támogatás

### Teljesítmény Monitoring

A hóesés effekt automatikusan figyeli az FPS-t és csökkenti az intenzitást ha szükséges.

## 🌟 Jövőbeli Fejlesztések

### Tervezett Funkciók

- [ ] Online rendelési rendszer
- [ ] Felhasználói fiók kezelés
- [ ] Árkalkulátor
- [ ] 360°-os termékképek
- [ ] Valós idejű készlet információ
- [ ] Szállítási költség kalkulátor
- [ ] Értékelési rendszer
- [ ] Blog szekció
- [ ] Többnyelvű támogatás
- [ ] Progressive Web App (PWA)

### Technikai Fejlesztések

- [ ] Service Worker offline támogatás
- [ ] WebP képformátum támogatás
- [ ] CSS Custom Properties wider használat
- [ ] TypeScript migráció
- [ ] Jest unit tesztek
- [ ] Webpack build rendszer

## 🎁 Licensz

Ez a projekt oktatási és demonstrációs célokra készült.

## 👥 Közreműködés

Hibák jelentése és fejlesztési javaslatok szívesen fogadottak!

## 📞 Támogatás

Ha segítségre van szüksége a projekt használatában:

1. Ellenőrizze a böngésző kompatibilitást
2. Nézze meg a konzol hibaüzeneteket (F12)
3. Próbálja újratölteni az oldalt (Ctrl+F5)

---

**Kellemes karácsonyi készülődést! 🎄✨**