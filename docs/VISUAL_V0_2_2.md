# MateKaland v0.2.2 – kreatív és műszaki ellenőrzés

**Döntésre vár** a híd illesztése, a karakterkivágások, a szárnyak áttetszősége és a két sikerpanel. A főág és a nyilvános játék ezen az átadáson belül változatlan. A képek helyi buildből készültek.

Az alap a [GitHub Pagesre telepített](https://github.com/gonzosux/Matek-Kaland/actions/runs/49728571313) [4ee74ca](https://github.com/gonzosux/Matek-Kaland/commit/4ee74caf18e40b144fa90141575f1cd232fe6b71). A [#4 karakterbibliák](https://github.com/gonzosux/Matek-Kaland/pull/4) alapján igazítottuk a megszólalásokat. A [#6 GDD](https://github.com/gonzosux/Matek-Kaland/pull/6) tervezési háttér. Egyik dokumentációs ágat sem olvasztottuk be. Nincs új fejezet, szabad építés, szinkron, fizetős szolgáltatás vagy új függőség.

[Nyitókép](screenshots/v0.2.2/falu.jpg) · [Teljes falu korábban](screenshots/v0.2.2/elotte.jpg) · [Teljes falu most](screenshots/v0.2.2/utana.jpg) · [Mobilnézet](screenshots/v0.2.2/mobil.jpg)

## Híd

**Forráskorlát.** Az üzenetben a csatolt kép látható volt, az eredeti PNG fájl bájtjaihoz nem volt hozzáférés. A [nagy felbontású munkapéldány](../assets/bridge/bridge-working.png) a melléklet alapján képgenerálással készült, átlátszó, 1877 × 838 képpontos PNG, 2 027 205 bájt. A kötélfonat, az erezet, a szegek, a növények és a szélek apró részletei eltérhetnek. Az eredeti archiválása nyitott tétel. ZIP-ben vagy közvetlen repófájlként átvéve meg kell őrizni az eredetit, ellenőrizni a maszkok illeszkedését, majd újraexportálni és összevetni a három állapotot.

| v0.2.1 – keresztkötések | v0.2.2 – nyitott hídfők |
| --- | --- |
| ![Korábbi híd](screenshots/v0.2.2/hid-regi.jpg) | ![Új híd](screenshots/v0.2.2/hid-uj.jpg) |

| Alapozás | Részleges deszkázat |
| --- | --- |
| ![Négy szélső cölöp](screenshots/v0.2.2/colopok.jpg) | ![Megnyitott deszkaközök](screenshots/v0.2.2/vaz.jpg) |

A cölöpök a négy sarokban állnak. A két kötél a patak fölött párhuzamosan ível át. A belépés vonalát egyik sem keresztezi. A híd mindhárom fázisában ugyanaz a méretarány, alsó középpont és négy érintkezési árnyék. A deszkázat a két sárga ösvényre fut ki. A völgy, a patak, az épületek és a növényzet képeit változatlanul hagytuk.

Az 1448 × 1086-os jelenetben a híd alsó középpontja (724, 754), szélessége 410. A javasolt talppontok balról jobbra (556, 650), (724, 646), (892, 650). A tényleges járás és útvonaltervezés későbbi feladat. A [külön előtérpróba](../assets/bridge/foreground-preview.webp) tartalmazza az első kötelet, a közeli cölöpöket és az alsó ívet. A kész híd fölé, a mozgó karakter elé illeszthető ugyanazzal a rögzítési ponttal. A kötél felső széle mentén a maszk néhány képpontnyi deszkát is fedhet. A próbaréteg és a PNG kimarad az offline csomagból.

| Híd WebP | v0.2.1 px | bájt | v0.2.2 px | bájt |
| --- | ---: | ---: | ---: | ---: |
| scenery/post, korábban egy oszlop | 184 × 225 | 17 538 | 430 × 192 | 17 824 |
| scenery/frame | 750 × 249 | 65 966 | 645 × 288 | 68 784 |
| bridge | 750 × 335 | 96 534 | 860 × 384 | 112 556 |
| foreground-preview, csak forrásanyag | – | – | 860 × 384 | 61 426 |

## Szereplők

Az alábbi táblák a két build tényleges WebP-fájljait mutatják azonos háttereken. A képekre koppintva a finom hajszálak és szőrperemek nagyíthatók. A JPEG előnézet saját tömörítést is tartalmaz. A [veszteségmentes WebP-k](../public/art/characters/) és az [eredeti lapok](../assets/characters/reference-sheets/) közvetlenül is megvizsgálhatók.

![Öt szereplő világos és sötét háttéren, v0.2.1 és v0.2.2](screenshots/v0.2.2/karakterek.jpg)
![Tövis új nyugalmi póza, Mogyoró integetése és Szivárványtündér tapsa](screenshots/v0.2.2/pozok.jpg)

| Eredeti karakterlap | PNG px | bájt | Kiválasztott részlet px, vágás előtt |
| --- | ---: | ---: | --- |
| Kislány | 1448 × 1086 | 2 402 427 | 246 × 349 |
| Szivárványtündér | 1448 × 1086 | 2 735 909 | 245 × 280, 214 × 290 |
| Tövis | 1448 × 1086 | 3 031 506 | 281 × 243, 232 × 278 |
| Mogyoró | 1448 × 1086 | 3 055 660 | 212 × 239, 184 × 257 |
| Furfang | 1448 × 1086 | 3 018 805 | 215 × 312 |

| WebP a public/art/characters alatt | v0.2.1 px | bájt | v0.2.2 px | bájt |
| --- | ---: | ---: | ---: | ---: |
| girl/point | 243 × 348 | 73 726 | 242 × 344 | 78 810 |
| fairy/point | 236 × 283 | 71 554 | 235 × 283 | 79 126 |
| fairy/clap | 206 × 281 | 71 346 | 206 × 281 | 78 666 |
| hedgehog/carry | 276 × 241 | 64 324 | 276 × 241 | 68 242 |
| hedgehog/idle | – | – | 222 × 275 | 77 172 |
| rabbit/apples | 203 × 235 | 41 970 | 203 × 235 | 44 822 |
| rabbit/wave | 175 × 253 | 40 488 | 175 × 253 | 43 714 |
| fox/side | 208 × 308 | 55 240 | 208 × 308 | 59 194 |

- A karakterlapokon több póz osztozik a felbontáson. A kivágások méretét a körbevágás és a 3 pixeles átlátszó keret is befolyásolja. Nincs mesterséges részletpótlás vagy élesítőszűrő. Az öt karakterlap és a jóváhagyott logó változatlan.
- A kivágóprogram külön kezeli a zárt papírfoltokat, köztük a Kislány karja, álla és hajtincsei közti réseket. A peremen a papír színkeveredéséből becsli a fedettséget. A szárnyakon a halvány membrán részben átlátszó, az arany mintázat és a csillanások hangsúlyosabbak maradnak. A papíron eredetileg nincs valódi szárnyalfa, ezért az áttetszőség művészeti jóváhagyást igényel.
- A térképen a négy álló szereplőt a böngésző közvetlenül a WebP-ből rajzolja az érintési célon belül. Ezzel kiesik a köztes, fix felbontású vászonra kicsinyítés. Az aránytartó képek alsó széle a talppont, a lágy árnyék enyhén jobbra vetül. A lapokra festett fényeket nem festettük át. A portré magassága legfeljebb 283 CSS-pixel. Kétszeres pixelsűrűségnél 566 fizikai pixelre is szükség lehet, ezért a portrék még lágyak lehetnek.
- Tövis az első feladatig viszi a deszkát, utána a lapján szereplő hátizsákos, üres kezű pózra vált. Mogyoró csak az almás szakaszban visz almát. A gyakorlás segítője viseli a feladathoz tartozó kelléket, a kész faluban közben mindenki pihen. Furfang térképe feltekerve a táskában van, a rajz része. A külön elrakható változat a gyártási listán szerepel.
- Tövis a kész hídnál már az átkelésnek örül. A Kislány kíváncsi, Furfang megfigyelésre hív, Mogyoró játékos, Szivárványtündér közös gondolkodásra biztat. A Kislány későbbi személyre szabása nem igényelt új mentési mezőt.

## Feladatok és kezelőfelület

| Összeadás | Kivonás |
| --- | --- |
| ![12 + 8 = 20, húsz deszka](screenshots/v0.2.2/deszkak.jpg) | ![14 − 6 = 8, nyolc megmaradt alma](screenshots/v0.2.2/almak.jpg) |

A nyolc helyre bekerülnek a deszkák. A második példában az átadott almák eltűnnek, a megmaradt nyolc két sorban látszik. Az egyenlet, a számszerű visszajelzés és az építési állapot egyszerre látható. A rövid kiemelést a Kevesebb mozgás kikapcsolja. A megoldás kézi továbblépésig vagy bezárásig látható. [Kis kijelzős példa](screenshots/v0.2.2/mobil-siker.jpg).

A hibák után közös próbálkozás, kiemelés, majd megoldás és hasonló új példa következik. A történeti előrelépés már a helyes válasznál mentődik. A Tovább megnyomása előtt bezárt játék is folytatható. A gyakorlás nem írja át az állást. A csillag továbbra is a 2-es állapotból származik.

A lila lefelé nyíl elrejti a beszélgetést, a Beszélgetés visszahívja. A feladat közben mindkettő rejtett. A zöld gombok felirata Kezdés, Folytatás, Vissza vagy Gyakorlás. A logó szélessége a panel elrejtésekor és a kész hídnál 23%-ról 15%-ra csökken. A gombok enyhe benyomódással és fényváltozással reagálnak.

## Ellenőrzések és teljesítmény

A v0.2.1 tiszta telepítésből újraépült, 8 egységteszt és 26 böngészőteszt sikerült. A v0.2.2 típusellenőrzése és Safari 17-et célzó buildje sikeres. A Vite továbbra is figyelmeztet az 500 kB feletti, Phasert tartalmazó JavaScript-csomagra.

| Helyi ellenőrzés | Eredmény |
| --- | --- |
| Node.js 24.22.3 | 9/9 egységteszt |
| Chromium 160.0.8195.19 | 15/15 Playwright-próba |
| WebKit 27.2 Linuxon | 15/15 Playwright-próba |
| Külön frissítés a v0.2.1 buildről v0.2.2-re | 2/2 motor, mindkettőn offline részmentés és egy csillag |
| Git-összevetés a kiadással | Az öt karakterlap, a márkakép, a völgy, a mentési séma és a feladatgenerátor változatlan |

A böngészőtesztekben 1366 × 1024 és 1024 × 768 (4:3), 1280 × 800 (16:10), 640 × 360 (16:9), 2× és 3× pixelsűrűség szerepelt. Ellenőriztük a minimum 44 CSS-pixeles érintési célokat, az álló helyzetből visszafordítást, a párbeszédet, a megoldás utáni tárgyakat, a segítséget, a pózokat, a csökkentett mozgást, az átlátszóságot, a sérült és régi mentéseket, a többablakos folytatást, a hiányzó offline fájl pótlását és a vászon helyreállítását.

A külön frissítési próba azonos helyi címen először a régi builddel mentette az első megoldást. Ezután az új service worker a régi ablak bezárásáig várt. **Az azonnali újranyitás egyszer még v0.2.1-et adott.** A teszt most a játék hatókörén kívülről megvárja az aktiválást, és csak azután kapcsolja le a hálózatot. A megmaradt egyetlen gyorsítótárral a 14 − 6 feladat folytatható volt. A játék frissítési szabálya nem változott. Későbbi kiadáskor minden ablakot zárjunk be, várjunk néhány másodpercet, ellenőrizzük a beállításokban a verziót és az offline jelzést. A webhelyadatokat ne töröljük.

### A két build mérése

Azonos helyi gépen, egymás után, verziónként öt új Chromium-környezet mediánja, 1366 × 1024 CSS-pixel, kétszeres pixelsűrűség. A betöltés mérőpontja az első térképrajzolás utáni képkocka. A mérés nem várja meg minden külön HTML-kép dekódolását. A helyi időadatok terhelésfüggők, belőlük iPad-gyorsulás nem következik.

| Mutató | v0.2.1 | v0.2.2 |
| --- | ---: | ---: |
| Első térkép | 476 ms | 400 ms |
| Offline újranyitás | 321 ms | 286 ms |
| Álló vászon újrarajzolása 1 másodperc alatt | 0 | 0 |
| JavaScript-memória nyugalomban | 4335 KiB | 4294 KiB |
| JavaScript-memória 30 feladatnyitás után | 4501 KiB | 4459 KiB |
| Teljes dist, tömörítés nélkül | 2 931 998 bájt | 3 066 104 bájt |
| Előre tárazott fájlok a worker nélkül | 28 | 29 |
| Az összes WebP egyszeri RGBA-felülete | 14,51 MiB | 15,19 MiB |

A többlet a buildben 134 106 bájt, körülbelül 4,6%. A köztes hídállapotok kisebb exportjaival az összes WebP szélesség × magasság × 4 becslése 0,68 MiB-tal nőtt. A térkép rajzfelülete változatlanul kb. 6 MiB. A JavaScript-memória és az RGBA-becslés külön mutatók. A böngésző képmásolatai, az eszköz grafikus memóriája és a teljes memória csúcsértéke fizikai próbát igényelnek.

### Megismétlés

Node.js 24 alatt az indítás `npm ci`, majd `npm run dev`. A helyi ellenőrzéshez a projekt gyökeréből futtathatók az alábbiak.

```sh
npm run typecheck
npm test
npm run build
npx playwright install chromium webkit
npm run test:e2e
npm run profile
```

A korábbi buildhez külön könyvtárban a 4ee74ca forrást kell felépíteni az `npm ci` és az `npm run build` parancsokkal. Az alábbi példában a régi könyvtár a projekt mellett van. Az első három parancs a már elkészült buildet használja. Az utolsó kettő a grafika külön újraexportálására szolgál ImageMagick 6-tal. Újraexportálás után új build szükséges.

```sh
npm run profile -- ../v021/dist
node scripts/upgrade.mjs ../v021/dist
node scripts/review.mjs ../v021/dist
node scripts/characters.mjs
node scripts/bridge.mjs
```

## Grafikai gyártási lista és nyitott kérdések

**Elsőbbség a következő vizuális ellenőrzéshez**

1. Eredeti híd-PNG archiválása, a három változat illesztése az eredetihez. Kérünk azonos vászonra igazított hátsó korlátot, összefüggő járófelületet, két parti támaszt, részleges deszkázatot, első korlátot és külön árnyékmaszkot. A járás előtt a legmagasabb és legalacsonyabb karakter talpánál is ellenőrizni kell a takarást.
2. A nyolc használt pózhoz külön átlátszó, valóban új részletet tartalmazó mesterek szükségesek. Javaslatként pózonként legalább 768 pixel magas sRGB RGBA PNG, azonos talpponttal, külön árnyékkal és szerkeszthető rétegekkel. A jelenlegi lapok felnagyítása nem oldja meg a hiányzó részleteket. Jóváhagyás után a tényleges megjelenítési méretekhez igazodó WebP-k készülhetnek.
3. **Kislány** – mutató és semleges álló póz, külön hajtincs- és karhézagmaszk, tiszta bakancstalp, közeli kíváncsi és örömteli portré.
4. **Szivárványtündér** – mutatás, taps, nyugodt lebegés. Külön arany erezet, csillanás és festett szárnyalfa. A szárnyak olvashatóságát a sötét víz és a világos ösvény fölött is ellenőrizni kell.
5. **Tövis** – azonos nézőpontú üres kéz, deszkavitel, deszkalerakás és kész hídnak örülő póz. A jelenlegi szembenéző és oldalra forduló kivágás között feltűnő a váltás.
6. **Mogyoró** – integetés, pihenő, almaszállítás, átadás és üres kéz. Az almákhoz külön tárgyréteg és mancsmaszk kell, hogy a számolt mennyiséget később pontosan követhessék. A bajuszvégek és a világos lábujjak még kézi ellenőrzést igényelnek.
7. **Furfang** – üres kéz zárt táskával, külön feltekert és nyitott térkép, táskába helyező póz, megfigyelő portré. A mostani, táskából kilátszó tekercs külön mozgatásához hiányzik a mögöttes táskarész.

**Későbbi animációs lehetőségek.** A víz és a vízesések a háttérbe vannak festve. Helyi maszk és rövid, önálló hullám- vagy habréteg kell hozzájuk. A malom lapátkerekét külön tengelyponttal és kitakart házfallal lehet forgatni. A lomb és virágok kis, ritkán frissített részletekre bonthatók. A pillangókhoz külön szárnypár és rövid pálya, a karakterekhez egységes talppontú képsor kell. Az álló Phaser-vászon maradjon alvó állapotban, a mozgó részleteket célszerű külön rétegen mérni. Rejtett lapon és csökkentett mozgásnál álljanak meg. Ezek tervek, a rendszer és a képsorok nem készültek el ebben a körben.

**Következő eszközpróba, csak a kreatív ellenőrzés után.** A v0.2.2-t még nem próbáltuk fizikai készüléken. iPad Pro 12,9″ második generációs modellen, iPadOS 17 Safariban és a főképernyős példányban külön ellenőrizendő a régi mentés, a valódi portréélesség, az érintési találat, a két sikerpanel és az offline visszatérés. Android Chrome-ban ismétlendő kisebb fekvő kijelzőn is. A böngésző és a főképernyős példány tárhelye eltérhet. A nyilvános cím jelenleg a korábbi verziót szolgálja ki.
