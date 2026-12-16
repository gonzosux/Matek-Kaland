# MateKaland v0.2.1 – technikai beszámoló

A `feature/device-testing-v0-2-1` ág a `feature/visual-prototype-v0-2` ág [dc866f2](https://github.com/gonzosux/Matek-Kaland/commit/dc866f2b1b12c54ecab269d7b7ef9d508774490c) változatából indult. A kiadás felülvizsgálatra készült. Nem történt Pages-telepítés vagy főági összeolvasztás.

**A fizikai eszközpróba nyitott.** A Linuxon futó böngészőmotorokkal ellenőrizhető a játék működése és a képernyő-elrendezés. A második generációs iPad Pro, az iPadOS 17 Safari és a valódi Android Chrome viselkedéséhez kell a [lépésenkénti eszközpróba](HTTPS_TEST.md).

## Átvizsgálás és módosítások

- A játék kódját, a matematikai feladatokat, a megjelenítést, a mentést, az offline csomagot, az ikonokat és a manifestet, a buildet, a teszteket és a kiadási útvonalat ellenőriztem. Az `assets` és a `public` teljes tartalma, a szereplők leírása, képei, párbeszédei, a feladatgenerátor és a történet változatlan. Nincs új függőség, hang, követés vagy külső szolgáltatás a játékban.
- A Phaser az álló falu utolsó képkockáját megtartja. Az építési állapot változása, a visszatérés és a vászon helyreállítása új rajzolást kér. A meglévő építési animáció célja 30 képkocka másodpercenként. A kezelőfelület külön HTML-rétegben fogadja az érintéseket. Nyitott párbeszédablaknál szünetel a háttérben a lebegés.
- A böngésző korábban kezdheti el betölteni a völgyet. A térkép képei közvetlenül képelemként töltődnek. A Phaser kisebb, Matter motor nélküli gyári változata került a csomagba. Megszűnt a teljes képernyős elmosás. A széles kijelzők szélén sötétített táj látszik.
- A játékteret továbbra is egy 1448 × 1086 képpontos vászon adja. Képpontonként négy bájttal számolva egyetlen képpuffer körülbelül 6,0 MiB. A kétszeres vagy háromszoros pixelsűrűség nem duplázza vagy triplázza meg mindkét belső méretet. A feliratok és gombok a kijelző felbontásával jelennek meg. A nagyított háttér a legélesebb kijelzőkön lágyabb lehet.
- A Beállítások és a térkép verziószáma ugyanabból a `package.json` fájlból származik. A 640 × 360-as képen a félkész hídnál a bezárógomb részben fedte a Tovább gombot. A két érintési terület most külön helyet kap.

## Offline játék és a korábbi mentések

A service worker telepítéskor az adott build 28 fájlját gyorsítótárazza. Mindegyikhez SHA-256 ellenőrzőösszeg készül. A jelzés indításkor, a beállítások megnyitásakor és a kapcsolat változásakor a gyorsítótár fájllistáját vizsgálja. A hiányzó fájlok pótlásához az adott builddel egyező tartalom kell. A meglévő fájlokat a játék nem olvassa végig minden ellenőrzéskor. Ha a tárhely nem olvasható, a hálózati betöltés továbbra is megkísérelhető. Az új változat megvárja a régi ablakok bezárását. A gyorsítótár és a mentés külön él.

A `matekaland.bridge` kulcs és a `{"version":1,"step":1}` alak megmaradt. A 0 az induló állapot, az 1 a félkész híd, a 2 a kész híd egyetlen csillaggal. Mentés előtt és az oldalra visszatérve a játék ellenőrzi a korábbi eredményt. Másik ablak előrelépésekor bezárja az elavult feladatot. Sikertelen olvasás után nem ír vakon, a következő megoldáskor újra próbálkozik. A későbbi sémával készült mentést védi. A hibás adatot a következő helyes válasz javíthatja. A sérült tartalomból az elveszett előrehaladás nem rekonstruálható.

## Mérési eredmények

Node.js 24.22.3, Playwright 1.66, Chromium 160.0.8195.19, Linux. Helyi Vite-kiszolgáló, `/Matek-Kaland/`, 1366 × 1024 CSS képpont, kétszeres pixelsűrűség, érintéses mobilnézet. Változatonként öt új böngészőkörnyezet mediánja. A mérést a teljesítményjavítás után végeztem, a kisméretű Tovább gomb térközének és a kezdeti mentésolvasásnak az utolsó igazítása előtt. A fájlméretek a végső buildből származnak.

| Mutató | v0.2 | v0.2.1 |
| --- | ---: | ---: |
| Első térkép új környezetben | 2518 ms | 1579 ms |
| Offline újranyitás | 1988 ms | 998 ms |
| Térkép újrarajzolása 1 másodperc üresjáratban | 22 | 0 |
| Használt JavaScript-memória nyugalomban | 4991 KiB | 4344 KiB |
| Ugyanez 30 feladatnyitás és bezárás után | 5040 KiB | 4513 KiB |
| JavaScript, tömörítetlen | 1203,43 kB | 1091,07 kB |
| JavaScript, gzip | 322,93 kB | 290,41 kB |
| Teljes dist, összes fájl | 3 041 813 bájt | 2 931 998 bájt |

Az első térképet a megjelenő kalapács mellett észlelt első vászonrajzolás utáni böngésző-képkockával közelítjük. A v0.2.1 indulásai 864–2900 ms, az offline próbák 801–2088 ms közé estek. Öt mérésnél és ekkora szórással a gyorsulás mértéke csak tájékoztató jellegű. A legbiztosabb eredmény az üresjárati újrarajzolás megszűnése mind az öt futásban.

A memóriamérés a Chromium által használt JavaScript-heapet mutatja kényszerített szemétgyűjtés után. A 30 programozott nyitás és zárás után mért medián a v0.2.1-ben 169 KiB-tal nagyobb a kezdetinél. A teljes memóriaigényhez a dekódolt képeket, a vásznat és a böngésző folyamatait is mérni kell. Ez a rövid sorozat nem zárja ki a hosszú távú növekedést. A mérőkód csak helyben fut.

## Ellenőrzési jegyzőkönyv

Az eredeti v0.2 build és mind a hat egységteszt sikerült. A 12 eredeti böngészőteszt közül az első futáskor a WebKit offline gyakorlása a Tovább gombnál elérte a 60 másodperces tesztkorlátot. A rajzolási módosítás után ugyanaz a teszt 43,5 másodperc alatt végigment, mind a 12 eredeti teszt sikerült. Ez a teljes teszt ideje, nem egyetlen érintés válaszideje.

A végső tiszta telepítés (`npm ci`), a típusellenőrzés (`npm run typecheck`) és a build (`npm run build`) sikerült. Az `npm test` eredménye **8/8**, a `npm run test:e2e` eredménye **26/26** (13 Chromium és 13 WebKit, összesen 4,1 perc). A 12 korábbi böngészőteszt változatlanul része a 26-nak. Az offline gyakorlás WebKit alatt 45,7 másodperc alatt teljesült.

A 26 teszten felül külön frissítési próba is sikerült Chromium 160 és WebKit 27.2 alatt. Helyben, azonos címen a v0.2 builddel elmentettem az első feladatot, majd a szervert átállítottam a v0.2.1 buildre és frissítést kértem. Az új service worker a régi ablak bezárásáig várt. Hálózat nélkül újranyitva a v0.2.1 jelent meg, egy gyorsítótár maradt, az almás feladat folytatható volt és a kész hídért egy csillag járt.

A végeredmény ellenőrzéséhez a [helyi parancslista](PROTOTYPE.md) használható. Az `npm run profile` a 4192-es porton indítja a lefordított játékot. A `node scripts/profile.mjs /útvonal/a/régi/dist/mappához` a régebbi buildet méri ugyanazzal a szkripttel. Képernyőképek készítéséhez Linuxon vagy macOS-en futtasd a `DEVICE_SHOTS=/tmp/matekteszt npm run test:e2e -- tests/device.spec.ts` parancsot.

| Fekvő nézet CSS képpontban | Képarány | Képpontsűrűség | Kimeneti méret |
| --- | --- | --- | --- |
| 1366 × 1024 | iPad, közel 4:3 | 2× | 2732 × 2048 |
| 1024 × 768 | 4:3 | 2× | 2048 × 1536 |
| 1280 × 800 | 16:10 | 2× | 2560 × 1600 |
| 640 × 360 | 16:9 | 3× | 1920 × 1080 |

A [Beállítások WebKitben](screenshots/v021-beallitasok.jpg) és a [javított kis képernyős hídépítés Chromiumban](screenshots/v021-mobil.jpg) eredeti felbontásban is ellenőrizhető. Mindkét kép emulált nézetből származik.

A mátrix mindkét motorban mobilnézetet és érintést használ. Chromiumban a Pixel 7 Android 14 Chrome böngészőazonosítójával futott. A teszt ellenőrzi a belső vászonméretet, a megjelenített arányt, a fontos kezelőszervek legalább 44 × 44 CSS képpontos területét, a középpontjuk elérhetőségét, a beállításokat, a verziót, az elfordított feladat folytatását és a félkész híd kezelőszerveit. Az eredeti próbák 667 × 375 és 844 × 390 méretet is lefednek.

A további tesztek a feladatok megoldhatóságát, a hibás válaszok utáni segítséget, az összes régi mentési állapotot, a sérült és újabb sémát, a hozzáférési és kvótahibákat, a kétablakos folytatást, a hiányos gyorsítótár felismerését és hálózati javítását, az offline folytatást, az egyszeri jutalmat, a grafikák átlátszóságát és a szimulált vászon-helyreállítást vizsgálják.

## Kiadás és nyitott kérdések

- Az [ellenőrző folyamat](../.github/workflows/check.yml) újra felhasználható. A [kézi Pages-folyamat](../.github/workflows/pages.yml) a jóváhagyott teljes commitazonosító és a kiválasztott `main` egyezésekor fut. A kiadási jogokat kizárólag a sikeres ellenőrzést követő telepítési feladat kapja meg. Mindkét fájl átment az actionlint 1.7.12 ellenőrzésén. Az éles Pages-jogosultságokat, a kiadási lépést és a tényleges HTTPS-címet csak külön engedély után lehet kipróbálni.
- A Vite továbbra is jelez egy 500 kB feletti JavaScript-fájlt. Az egész Phaser motor elkülönítése önmagában nem csökkentené az első jelenethez szükséges letöltést.
- A projektgazda az elsődleges iPaden és legalább egy Android-eszközön ellenőrizze az első indítást, a telepített ikont, az érintést, a forgatást, az építés folyamatosságát és a háttérből visszatérést. Mérje az első és az offline indulás idejét. Külön figyelje az esetleges újratöltést, melegedést és a tartós használat utáni lassulást.
- Régi mentéssel ugyanarról a címről és ugyanabból a böngészőből vagy ikonról is kell próba. Tesztelendő a repülő üzemmódban történő teljes újraindítás a félkész és az elkészült hídnál. A webhelyadatok törlése elveszítheti a mentést. Nincs felhőmentés vagy export.
- A játékbeli grafikák jóváhagyása és a karakterbibliák elkészítése a kreatív vezetésnél marad.
