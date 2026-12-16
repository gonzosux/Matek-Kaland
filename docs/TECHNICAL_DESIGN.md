# Technikai terv

## Alap
Phaser 3 + TypeScript + Vite, minimális függőség, rögzített verziók és lockfile. A választott verziókat a Codex ellenőrizze a cél Safari támogatásával. Statikus PWA GitHub Pages alá, relatív vagy helyes /Matek-Kaland/ base útvonalakkal. Nincs backend, fiók vagy fizetős API futásidőben.

## Szerkezet (javaslat)
src/game/scenes (boot, village, mission), src/game/entities, src/game/systems (build, quests, inventory, audio), src/math (generator, validator, hints), src/storage (schema, migrations), src/ui (Hungarian UI), src/content (quest/asset manifests), public/art, tests, .github/workflows. A forrásreferenciák az assets mappában maradnak; csak a játékhoz optimalizált fájlok kerüljenek a buildbe.

A v0.2 tényleges felépítését a [vizuális beszámoló](VISUAL_V0_2.md) és a [prototípus leírása](PROTOTYPE.md) tartalmazza.

## Megjelenítés és input
Fekvő 4:3 logikai koordinátarendszer, skálázás és safe area, kis képernyőn olvasható UI. Portréban használható elforgatási útmutató, ne igényeljen nem támogatott orientation lockot. Pointer events; koppintás, húzás, pásztázás, később pinch. Legalább 44 CSS px érintési célpont, egér támogatás. Ne legyen hover-függő interakció. A görgetés és zoom tiltása kizárólag a játékvászonra vonatkozzon, ne az egész oldalra.

## Teljesítmény
2D sprite és rétegelt hátterek, képméret-optimalizálás, jelenetenkénti betöltés, culling. Első cél 30 fps stabilan a célgépen, 60 fps ahol lehetséges. Ne igényeljen WebGPU-t; WebGL vagy ellenőrzött Canvas fallback. Mért eredmény alapján csökkentsük a felbontást és effektterhelést; ne állítsunk valódi iPad teljesítményt asztali emuláció alapján. Csökkentett animáció lehetőség.

## Mentés
Verziózott helyi mentés (0.1-ben localStorage is elég, később IndexedDB), séma-validálás, biztonsági másolat vagy export/import. Küldetésállapot, inventory, megépített tárgyak, beállítások, témahaladás. A jutalom idempotens. Hibás vagy tiltott tárhely esetén magyar figyelmeztetés, ne ígérjen mentést. Az iOS tárhelytörlése ellen nincs garancia; ezért kell export. Nincs automatikus feltöltés.

## PWA, telepítés, CI
Manifest név MateKaland, standalone, megfelelő ikonok és scope; service worker HTTPS-en, az első sikeres cache után offline. Verziózott cache, hibás frissítés ne törölje a mentést; új verzió aktiválása biztonságos ponton. GitHub Actions: npm ci, typecheck, unit tests, build, Pages artifact. Deploy csak megfelelő jóváhagyás és Pages beállítás után. Safari: Megosztás → Főképernyőhöz adás. Első online betöltés és offline ellenőrzés szükséges.

## Teszt
Feladatgenerátor, mentés, jutalom, építési állapot, responsive nézet, offline újranyitás, audio user gesture, frissítés/migráció. Böngészős smoke teszt (WebKit és Chromium ahol elérhető), manuális valós iPad teszt külön. Biztonság: nincs secret a kliensben, nincs analitika, nincs külső hálózati hívás játék közben, nincs gyermekadat a repóban.
