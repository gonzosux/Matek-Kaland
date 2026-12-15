# A hídépítő prototípus

## Indítás és ellenőrzés

Node.js 24, npm és a repóban rögzített csomagverziók szükségesek. A fejlesztői kiszolgálót az `npm run dev` indítja. Az offline játékot a lefordított változaton próbáld.

```sh
npm ci
npm run typecheck
npm test
npm run build
npx playwright install --with-deps chromium webkit
npm run test:e2e
npm run preview -- --base /Matek-Kaland/
```

A Playwright saját helyi szervert indít a 4173-as porton a teszt idejére. A képek újragenerálásához használd a `SCREENSHOTS=1 npm run test:e2e -- --project=chromium` parancsot. A válaszok sorrendje változhat.

## Működés

- A Phaser 3 Canvas a 1448 × 1086 méretű falut, a díszleteket, négy falubeli szereplőt és a híd három állapotát rajzolja, 30 fps célértékkel. Fekvő 4:3-ban a teljes kép látható. Szélesebb kijelzőn a felső és alsó szélekből levágunk. A kezelőszervek HTML-gombok, legalább 44 CSS képpontos érintési területtel. A fogaskerékkel csökkenthető a mozgás az aktuális játék idejére.
- A TypeScript feladatgenerátor a 0–20 tartományban működik. A két történetbeli példa 12 + ? = 20 és 14 − 6 = ?. Téves válasz után biztatás, kiemelés, majd megoldás és hasonló feladat következik. A gyakorlás más számokkal indul.
- A helyi mentés kulcsa `matekaland.bridge`. A séma első változatában a `step` értéke 0 induláskor, 1 az első megoldás után, 2 a kész híd és az egyetlen jutalomcsillag esetén. Hibás adatot a következő helyes válasz javít. Újabb séma esetén a játék védi a mentést. Tiltott tárhelynél magyar figyelmeztetés jelenik meg. Az iOS törölheti a helyi adatokat, nincs felhőmentés.
- A Vite Safari 17-re fordít. A build után a `scripts/cache.mjs` a fájlok tartalma és a service worker alapján készít verziózott gyorsítótárat. Új verzió a régi lapok bezárása után lép életbe. A mentés külön marad. A játék futás közben nem igényel külső szolgáltatást, hangot vagy bejelentkezést.

## GitHub Pages és iPad

A GitHub Actions ellenőrzi a kódot, majd a `dist` könyvtárat Pages-csomagként adja át. Nincs automatikus közzététel. Jóváhagyás után a GitHub Pages beállításában a GitHub Actions forrás és egy külön engedélyezett telepítési lépés használható. Más statikus HTTPS-kiszolgálón a `dist` teljes tartalma azonos alkönyvtárba kerüljön a `sw.js` fájllal együtt. Az útvonal végén legyen perjel.

A helyi előnézet saját gépen a `http://localhost:4173/Matek-Kaland/` címen érhető el. iPadre telepítéshez használj HTTPS-címet. A hálózati IP-címen kiszolgált sima HTTP nem elegendő a service workerhez.

### Fizikai próba – függőben

1. iPad Pro 12,9″, 2. generáció, iPadOS 17 alatt nyisd meg a jóváhagyott HTTPS-címet Safariban. Válaszd a Megosztás → Főképernyőhöz adás lehetőséget.
2. A főképernyőről indítsd el online. A fogaskerék alatt várd meg az „A játék internet nélkül is elérhető ezen az eszközön.” jelzést. A Safari és a telepített alkalmazás tárhelye eltérhet.
3. Ellenőrizd a fekvő elrendezést, az elforgatási útmutatót, a tündért és a nyuszit. Téves válaszok után ellenőrizd a tippeket. Az első jó válasz után zárd be és nyisd meg újra a játékot.
4. Fejezd be a hídépítést. Repülő üzemmódban, kikapcsolt Wi-Fi mellett nyisd meg újra az ikonnal. Ellenőrizd a hidat és az egy csillagot gyakorlás után is.
5. Jegyezd fel az iPadOS-verziót, a képfrissítés folyamatosságát és az esetleges érintési, újraindítási vagy tárhelyhibákat. Valós eszközön még nincs teljesítménymérés.

A [v0.2 HTTPS-terv](HTTPS_TEST.md) az androidos telepítést és a visszaállítást is leírja.

## A v0.1 helyi tesztjegyzőkönyve

A v0.2 ellenőrzéseit a [vizuális beszámoló](VISUAL_V0_2.md) tartalmazza.

A tiszta npm-telepítés, a típusellenőrzés, mind a hat egységteszt és a build sikerült Node.js 24 alatt. A Vite méretfigyelmeztetést adott a Phaserrel együtt körülbelül 1,20 MB-os JavaScript-fájlra (gzip használatával kb. 322 kB).

A nyolc böngészős próba sikerült Linuxon, Playwright Chromium és WebKit alatt, a lefordított játék /Matek-Kaland/ útvonalán. Az alapnézet 1366 × 1024 CSS képpont volt.

| Próba | Chromium | WebKit |
| --- | --- | --- |
| Érintés, segítség, részmentés, offline újranyitás, híd és jutalom megtartása | sikeres | sikeres |
| Hibás mentés, egér, álló nézet, bemutatott megoldás | sikeres | sikeres |
| Tiltott tárhely és 667 × 375 nézetben a feladatgombok mérete | sikeres | sikeres |
| Nyuszi, házikó, építés bekapcsolt animációval | sikeres | sikeres |

A képernyőképek Chromium alatt készültek. Az iPadOS 17 Safari és a fizikai eszköz ellenőrzése továbbra is nyitott.
