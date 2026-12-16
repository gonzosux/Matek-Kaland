# MateKaland – a végleges grafika gyártási listája

Az aktuális [v0.2.2 gyártási lista és mérettáblázat](VISUAL_V0_2_2.md) tartalmazza a híd és a szereplők még szükséges mestereit.

A [logókép](../assets/concepts/approved-branding.png) mellett már mind az [öt jóváhagyott karakterlap](../assets/characters/reference-sheets/) rendelkezésre áll. Ezek 1448 × 1086 képpontos eredeti PNG-k. Az alábbi v0.1 leltár történeti állapot. A [v0.2 leltár](VISUAL_V0_2.md) ismerteti az új rétegeket, szereplőket és a külön jóváhagyásra váró exportokat. A korábbi falu-, völgy-, almás és nyuszis látványtervek és a réteges mesterek még hiányoznak.

## A v0.1 játékcsomag tartalma

| Fájl | Méret képpontban | Eredet és státusz |
| --- | --- | --- |
| assets/concepts/approved-branding.png | 1536 × 443 | A projektgazda eredeti referenciája, változatlan. A játékcsomagba nem kerül. |
| public/art/valley.webp | 1448 × 1086 | A referencia alapján generált ideiglenes háttér. A ház, növények, part és patak egy rétegben vannak. |
| public/art/fairy.webp | 500 × 512 | A referencia alapján generált ideiglenes tündér, egyetlen pózban. |
| public/art/rabbit.webp | 560 × 500 | Ideiglenes Mogyoró és kosár, egyben. |
| public/art/bridge.webp | 750 × 335 | Ideiglenes fahíd, vízszintes nézetben. |
| public/art/logo.webp | 800 × 455 | Ideiglenes, újrarajzolt játékfelirat. A jóváhagyott logó átlátszó eredetije hiányzik. |
| public/icon-{180,192,512}.png | 180, 192, 512 négyzetes | Ideiglenes ikonok a tündérből, lila alapon. |
| index.html, src/style.css, src/village.ts | méretezhető | Saját SVG, CSS és Phaser rajzok. Gombok, tárgyak, panelek és csillagok. Rendszerbetűk. |

Az öt WebP az OpenAI képgenerátorával ehhez a prototípushoz készült a projektgazda referenciája alapján. Az eredeti képre és a származtatott grafikára nincs külön terjesztési licenc rögzítve. A végleges kiadás előtt fájlonként dokumentálandó a forrás, szerző, felhasználási jog, jóváhagyó és verzió. Külső stockkép, fizetős hang és letöltött betűkészlet nincs.

## Első kör – ami a hídépítéshez kell

Az alábbiak javasolt exportméretek képpontban, a 1448 × 1086 logikai játéktérhez. Az önálló tárgyaknál nagyjából kétszeres felbontású, átlátszó, sRGB PNG mestert érdemes átadni. A játékban a mért memóriahasználat alapján válasszunk WebP méretet. A világ enyhén felülnézeti. Minden rétegen egyezzen a napsütés és a vetett árnyék iránya.

| Elem | Javasolt méret | Nézetek, állapotok, külön rétegek |
| --- | --- | --- |
| Szivárványtündér | 768 × 768 / póz | Balra mutató, szemből és jobbra forduló háromnegyedes nézet. Barna konty, fehér virág, hegyes fül, krémszínű ruha, zöld köpeny, világos mintás szárny. Üdvözöl, kérdez, bátorít, magyaráz, örül, pihen. Pislogás, szárny és száj külön. |
| Mogyoró | 640 × 640 / póz | Ülő nyuszi balra, szemből és jobbra fordulva. Mézbarna bunda, krémszínű pofi, vörös kendő, zöld hátizsák. Köszön, figyel, kínál, számol, örül, pihen. Külön fül-, szem- és szájállások. |
| Kosár | 320 × 240 | Üres, félig telt, tele. Külön elülső perem és fogantyú az almák takarásához. |
| Távoli völgy | 2896 × 2172 | Ég és felhők, dombok, kastély, malom és távoli házak külön rétegen. Szöveg, szereplő és kezelőfelület nélkül. |
| Tisztás és ösvény | 2896 × 2172, útrészek 512 × 512 | Tiszta talaj, külön egyenes, íves és végelem. Az ösvények vízszintesen érjenek a híd két végéhez. |
| Patak és part | 1024 × 2172 | Két külön partmaszk, kövek, vízesés, vízfelszín, hab és csillanás. Állókép és rövid ismételhető vízmozgás. |
| Házikó | 1024 × 896 | Háromnegyedes nézet lila tetővel, ajtó csukva és nyitva. Ablakfény, virágok, kéményfüst és talajárnyék külön. |
| Fák és előtér | fa 768 × 1024, bokor 512 × 384, virág 192 × 192 | Almafa gyümölccsel és nélküle, lombos fa, kerítés, oldalanként 2–3 virág- és bokorcsoport. Külön takaróréteg a négy sarokban. |
| Hídhely és híd | 852 × 380 / állapot | Középpont (724, 624). Építési hely, két hídfő, tartók, félkész és kész fahíd. Külön elülső korlát, járófelület, hátsó korlát, árnyék, virágdísz. |
| Feladatok tárgyai | deszka 128 × 192, alma 140 × 140 | Kitöltött deszka, üres körvonal, kiemelés. Piros alma, átadott áthúzott alma és kiemelés. Szín nélkül is megkülönböztethető változatok. |
| Jelölő és jutalom | kalapács 320 × 320, csillag 192 × 192 | Helyjelző alap, nyíl, kalapács, érintett állapot. Csillag, apró fények és az egyszer megszerzett dísz változata. |
| Logó, ikon | átlátszó logó 1400 × 800, ikonmester 1024 × 1024 | Az eredeti nagy K, arany betűk, könyv és négy műveleti lapka. Az ikonhoz külön jóváhagyott, kis méretben is olvasható motívum, iOS-hez fedő háttér. |
| Panelek és gombok | panel 1024 × 512, gomb 256 × 192, ikon 160 × 160 | Méretezhető keret kilenc részre osztva, névtábla, címszalag, számláló. Beállítás, bezárás, tovább, válasz és újrapróbálás alap-, lenyomott és fókuszállapota. Szám és szöveg külön marad. |

## Következő fejezetekhez

- A kislány, süni és róka kész lapjai alapján később javasolt exportonként 1024 × 1024 képpontos mestereket készíteni. Elöl, oldalról, hátul, két háromnegyedes nézetből, hat arckifejezés, pihenés, járás és beszéd. A kislánynál barna haj, sárga sapka, narancsvörös kabát, farmer, bakancs és zöld hátizsák.
- Varázsköd 1024 × 1024 méretű egymásba illő szélekkel, felfedő maszk, útelágazások és elhelyezhető díszek 256 × 256 képponttól.
- Minden animációhoz azonos rögzítési pont, képkockasorrend, időzítés, ismétlési pont és nyugalmi képkocka a csökkentett mozgáshoz. Jóváhagyás után készülhet a textúraatlasz.
