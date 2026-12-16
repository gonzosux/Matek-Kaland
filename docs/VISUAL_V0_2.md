# MateKaland v0.2 – a hídépítés látványterve

**Jóváhagyásra vár.** A v0.1 működő küldetését folytattuk az öt hivatalos karakterlappal. Az alap a v0.1 `d24333f` változata és a főág `88c527f` állapota. A [logó](../assets/concepts/approved-branding.png) és az [öt karakterlap](../assets/characters/reference-sheets/README.md) eredeti képfájljai változatlanok.

![A teljes falu építés előtt](screenshots/falu.jpg)

## Mit érdemes kipróbálni?

A kislány az átkelőre mutat, a süni hozza a deszkákat. A kalapács megérintésével indul a küldetés. A deszkás feladat után az építés láthatóan félúton tart. A második példában Mogyoró almáit számoljuk meg. A végén a tündér tapsol, a híd elkészül, és a játékos egyetlen csillagot kap. A szereplők és a házikó érintésre rövid magyar szöveget jelenítenek meg. A zöld nyíllal lehet visszatérni a feladathoz vagy később gyakorolni.

| Kiindulás | Első megoldás | Második megoldás |
| --- | --- | --- |
| [Hídfők](screenshots/falu.jpg) | [Tartók és félkész híd](screenshots/epites.jpg) | [Kész híd és jutalom](screenshots/hid.jpg) |
| [Tündér](screenshots/tunder.jpg) | [Deszkák](screenshots/deszkak.jpg) | [Mogyoró](screenshots/mogyoro.jpg) |
| [Széles mobilnézet](screenshots/mobil.jpg) | [Almák](screenshots/almak.jpg) | [Karakterek összevetése](screenshots/karakterek.jpg) |

## Karakterek és eltérések

![Az eredeti lapok, a kiválasztott részletek és a kivágott alakok](screenshots/karakterek.jpg)

A [helyi összehasonlító oldal](compare.html) megnyitásakor az első oszlopból elérhetők a teljes felbontású lapok. A középső oszlop a kijelölt eredeti részlet, a jobb oldali a játék által használt export sötét háttéren. A megjelenítési méretek eltérnek.

| Szereplő | Forrás szerinti megjelenés | Fájl a public/art/characters alatt és méret |
| --- | --- | --- |
| Szivárványtündér | Barna konty fehér virággal, zöld szem, zöld-arany köpeny, türkiz csat, krémszínű ruha, mintás szárny. A korábbi szőke figura helyén a lap két akciópóza szerepel. | fairy/point.webp 236 × 283, fairy/clap.webp 206 × 281 |
| Mogyoró | Mézbarna bunda, krémszínű pofi, vörös kendő, zöld hátizsák. A kosár helyett a lap szerinti két almát tartja, a párbeszédnél integet. A számoláshoz csak a panelen lévő almák tartoznak. | rabbit/apples.webp 203 × 235, rabbit/wave.webp 175 × 253 |
| Kislány | Sárga bojtos sapka, vöröses kabát, zöld hátizsák, farmer és bakancs. A logó rózsaszín ruhás változatától a karakterlap szerint tér el. | girl/point.webp 243 × 348 |
| Süni | Réteges barna tüskék, narancsvörös sál, zöld hátizsák, összekötött lécek. | hedgehog/carry.webp 276 × 241 |
| Róka | Balra néző oldalnézet, zöld kendő, kék hátizsák térképpel, krémszínű farokvég. | fox/side.webp 208 × 308 |

A [karakterexport](../scripts/characters.mjs) az eredeti képpontok színét megtartja. A papírt összefüggő háttérként választja le, a talaj és a világos szőr találkozásánál kézzel megadott kontúrokkal. A hét veszteségmentes WebP összesen körülbelül 390 KiB. A teljes lapokat a játék nem tölti le. Újraexportálás a gyökérből Node.js 24 és ImageMagick 6 mellett a `node scripts/characters.mjs` paranccsal lehetséges. Az összevetést a `node scripts/compare.mjs` készíti telepített Playwright Chromiummal. A normál build a kész fájlokat használja.

**Külön ellenőrizendő.** A papírra rajzolt világos szárny belseje fedő színű. A sötét háttéren nagyítva vékony világos perem maradhat a haj, a bajusz és a talp mellett. A tündér és a nyuszi nagy portréi a forráspóz méreténél nagyobbak lehetnek, ezért Retina kijelzőn lágynak tűnhetnek. A karakterlapok festett, finoman szemcsés felülete kevésbé fényes, mint a környezet. A karaktereket nem színeztük át. A süni az építés végén is léceket visz. A jelenet nyugalmi képeit és a pózváltásokat kérjük ellenőrizni.

## A világ felépítése

A [Phaser-jelenet](../src/village.ts) 1448 × 1086 logikai képponton, külön képekkel dolgozik. Az alakokat a talajhoz igazítja, oldalarányukat megtartja. A tündér és a párbeszéd alatt kiemelt alak HTML-képként jelenik meg. A [szereplőjegyzék](../src/art.ts) azonos fájlokra hivatkozik a faluban és a párbeszédeknél.

| Réteg | Fájlok a public/art alatt | Eredet |
| --- | --- | --- |
| Táj | valley.webp | A v0.1 világa és az eredeti logó alapján generált üres völgy. A patak, a talaj, a távoli erdő és az ösvény még közös kép. |
| Épületek | scenery/castle.webp, mill.webp, cottage.webp, fence.webp | Külön átlátszó elemek. A házikó koppintásra reagál. |
| Növények | scenery/tree.webp, flowers.webp, canopy.webp | Almafa, virágcsoportok és előtéri lomb. A virágcsoport több helyen ismétlődik. |
| Építés | scenery/post.webp, scenery/frame.webp, bridge.webp | A hídfő és a félkész átkelő új rajz. A kész híd a v0.1-ből maradt meg. A hídfők pontos vonala változik az állapotok között. |
| Feladatok | scenery/board.webp, scenery/apple.webp | A hídhoz és az almafához illő képek, üres helyek és áthúzott almák. |
| Felirat és ikon | logo.webp és a public/icon-*.png fájlok | A v0.1 ideiglenes felirata és az új tündérből készített ikonok. |

Az új környezeti elemek az OpenAI képgenerátorával készültek, a projekt referenciáival. A szereplők a projektgazda forráslapjainak kiválasztott rajzai. A végleges kiadásnál még szükséges a források és felhasználási jogok rögzítése. Nem készült új fejezet, beszédhang vagy animációsorozat.

## Ellenőrzések és nyitott tételek

- Node.js 24 alatt sikerült az `npm ci`, `npm run typecheck`, `npm test` (6/6), `npm run build` és `npm run test:e2e` (12/12). A build kb. 3 MB. A Vite a Phaserrel együtt 1,20 MB-os JavaScript-fájlra méretfigyelmeztetést adott, gzip használatával kb. 323 kB.
- Chromium és WebKit alatt megmaradtak a korábbi próbák. A kiegészítések a karakterek képszéleit, az átlátszóságot, az offline tárat, a falubeli érintéseket és a v0.1 részmentését vizsgálják. A híd, a csillag és a gyakorlás offline újranyitás után is működött. A mentési kulcs és a séma változatlan.
- A képek Chromium alatt készültek 1366 × 1024, illetve 844 × 390 nézetben. A teszt ellenőrzi a kis képernyős válaszgombokat 667 × 375 méretben is. Ezek böngészős próbák. A fizikai iPadOS 17 és Android telepítés, az éles érintési próba és a teljesítménymérés még hátravan.
- Következő döntés a hét póz, a szereplők egymáshoz viszonyított mérete, a színek és a három hídállapot jóváhagyása. A [HTTPS-terv](HTTPS_TEST.md) tartalmazza a tesztcím, telepítés és visszaállítás lépéseit. Publikálás nem történt.
