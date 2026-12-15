# MateKaland – Game Design Document (GDD)

**Dokumentumverzió:** 0.1 – teljes első tervezet, projektgazdai jóváhagyásra  
**Dátum:** 2026-12-15  
**Játék:** MateKaland | **Nyelv:** magyar | **Műfaj:** békés 2D mesekaland, építés, felfedezés, matematikai tanulás  
**Cél:** 7–8 éves, elsősorban második osztályos gyermekek  
**Elsődleges platform:** iPad Pro 12,9″ 2. generáció, iPadOS 17 Safari/PWA; másodlagos Android Chrome és asztali böngésző.

## 0. Dokumentumstátusz és források

Ez a GDD a teljes tervezett játékot írja le, nem a jelenlegi implementációt. **Kánon:** a projektgazda által jóváhagyott öt karakterbiblia, a jóváhagyott karakterlapok és logó, a magyar nyelvű, építős, felfedezős alapélmény, a biztonságos pedagógiai elvek. **Javaslat:** az új fejezetsorrend, pályanevek, erőforrások, UI, küldetésfüggőségek, tartalmi darabszámok, egyensúly és technikai ütemezés. E dokumentum jóváhagyása előtt ezek ne váljanak automatikusan fejlesztési követelménnyé.

Elsődleges kreatív forrás: [egységes karakterbiblia v1.1](CHARACTER_BIBLE.md), benne a teljes [Szivárványtündér](characters/FAIRY.md), [Tövis](characters/HEDGEHOG.md), [Mogyoró](characters/RABBIT.md), [Furfang](characters/FOX.md), [kislány](characters/GIRL.md) biblia. Vizuális etalon: [logó](../assets/concepts/approved-branding.png), [öt hivatalos karakterlap](../assets/characters/reference-sheets/README.md). Kapcsolódó: [projektleírás](../PROJECT_BRIEF.md), [matematikai terv](MATH_DESIGN.md), [technikai terv](TECHNICAL_DESIGN.md), [hangterv](AUDIO_PLAN.md), [karakterintegráció](CHARACTER_IMPLEMENTATION.md), [backlog](CHARACTER_BACKLOG.md), [szövegminták](CHARACTER_DIALOGUE_SEED.md). Eltérés esetén a jóváhagyott karakterbiblia és eredeti grafika elsőbbséget élvez; dokumentáld az ellentmondást. A GDD csak jóváhagyás után irányadó az új mechanikákra. Nincs valódi gyermeknév a forrásban.

**Kiinduló technikai helyzet (2026-12-15):** v0.2.1, commit 8c3b3f24ad8358ca9ed56d616260653e71900dfb; [PR #5](https://github.com/gonzosux/Matek-Kaland/pull/5) főági integrációra vár. A #1–3 eredményeit tartalmazza; #4 a karakterdokumentáció külön PR-ja. Két sikeres CI-futás, a Codex jelentése szerint 8 egységteszt és 26 böngészőteszt. Fizikai iPad-próba és HTTPS-kiadás még nincs igazolva. Ne módosítsuk a tesztelendő kódot a kreatív GDD miatt.

## 1. Játékvízió

**Egy mondatban:** Egy gyermek a Varázsvölgybe érkezik, és barátaival, matematikai gondolkodásával és saját ötleteivel visszaadja a ködbe burkolt mesevilág színeit, miközben szabadon alakítja az otthonát és a falut.

**A játék ígérete:** „Amit ma megtanultál, abból holnap is láthatóan ott marad valami a világodban.”

Tervezési pillérek:
1. **Alkotás:** a számolás eredménye híd, kert, ház, ösvény, dekoráció, működő találmány.
2. **Felfedezés:** a varázsköd mögötti helyek kíváncsiságot keltenek, nem félelmet.
3. **Barátság:** öt önálló személyiség, természetes magyar párbeszéd, kölcsönös segítség.
4. **Érthető matematika:** konkrét tárgyakból absztrakt műveletek, fokozatos segítség, nincs gyorsaságverseny.
5. **Szabadság:** a gyermek bármikor építhet, sétálhat, pihenhet vagy folytathat egy küldetést.

A Hay Day építési/dekorációs öröme, a Minecraft alkotói szabadsága és a My Little Pony területfelszabadítási élménye inspiráció, nem vizuális vagy tartalmi másolás. Eredeti karakterek, saját világ, kézzel festett mesekönyvszerű megjelenés. Nem cél nyílt világú 3D motor, harcrendszer, online multiplayer, piactér, reklám, lootbox, fizetős előny, élő szolgáltatás. A játék ne legyen feladatlap díszlettel; a feladat mindig a világban érthető célhoz kapcsolódjon.

## 2. Célcsoport és játékmeneti tempó

Elsődleges: magyarul beszélő másodikos, 7–8 éves; különböző olvasási, számolási és finommotoros készségekkel. Másodlagos: szülő, aki beállítja a gyakorlási témát, ellenőrzi a mentést, segíthet, de nem szükséges minden lépéshez. Magyar beszéd és teljes magyar felirat együtt; hang nélkül is érthető.

Javasolt természetes játékszakasz 5–15 perc, nem korlát: egy-két küldetés, építés, felfedezés. Minden feladat után van biztonságos kilépési pont. Nincs játékidő-cél, sorozat, lejárat, visszaszámlálás, napi feladatkényszer vagy veszteség távollétben. Szülő választhat rövidebb gyakorlást; a gyerek dönt a folytatásról. Az első két percben látható, megérinthető világ és egy egyértelmű ajánlott cél; ne előzze meg hosszú tutorial.

## 3. Alapvető játékhurok

~~~mermaid
flowchart TD
 A[Felfedezés vagy szabad építés] --> B[Karakter és választható küldetés]
 B --> C[Rövid világba illő feladat]
 C --> D{Megoldás?}
 D -->|Elakadás| E[Biztatás, szemléltetés, bemutatás]
 E --> C
 D -->|Siker vagy közös megoldás| F[Gondolatvarázs és tartós jutalom]
 F --> G[Világváltozás, új építőelem vagy út]
 G --> A
 B -->|Most nem| A
 C -->|Szünet| A
~~~

A küldetés nem kényszeríti a gyermeket arra, hogy egy ültében megoldja. Félbehagyott feladat visszanyitható, a lezárt részcélok mentettek. A rendszer a matematikai műveletet nem választható dekorációként kezeli: például a hiányzó deszkákat ténylegesen hozzáadjuk a készlethez, majd a szerkezet elkészül. Rövid pozitív effekt után a játékos visszakapja az irányítást. Szabad játékban nincs kötelező új feladat.

## 4. Világ, térkép és helyszínek

A **Varázsvölgy** a teljes világ; a **varázsfalu** a központi lakott terület. A táj fokozatosan nyílik meg, kezdetben kicsi, jól áttekinthető. Javasolt elrendezés, nem végleges látványterv:

~~~mermaid
flowchart TD
 V[Varázsfalu és saját házikó] --- H[Varázshíd]
 V --- T[Tövis építőműhelye]
 V --- S[Szivárványliget]
 H --- M[Mogyoró csodakertje]
 V --- F[Furfang felfedezőműhelye]
 F --- E[Elfeledett erdei ösvény]
 E --- K[Rejtélyes kőkapu]
 E --- O[Öreg malom]
 K --- C[Kristálybarlang]
 F --- A[Csillagvizsgáló]
 C --- Z[Elveszett kastély]
 O --- Z
 A --- Z
~~~

| Helyszín | Hangulat és tartalom | Játékfunkció |
|---|---|---|
| Varázsfalu | Patak, házikók, ösvények, virágok, fák | Találkozás, építés, központi navigáció |
| Saját házikó és telek | Nyugodt, személyes kert, később belső tér | Szabad építés, ruhatár, Kalandnapló |
| Varázshíd | Hiányos híd, látható építési szakaszok | Első küldetés és átkelés |
| Mogyoró csodakertje | Virágágyás, gyümölcsös, veteményes | Számolás, csoportosítás, elosztás, kertépítés |
| Tövis építőműhelye | Farakás, munkapad, biztonságos eszközök | Anyaggyűjtés, építési terv, sorrendiség |
| Szivárványliget | Tündérház, világító szivárványfa, tó, százszorszépek, szentjánosbogarak, könyv | Pihenőhely, varázslat, színek emlékei |
| Furfang felfedezőműhelye | Térképek, iránytű, könyvek, fogaskerekek | Rejtvények, találmányok, útvonaltervezés |
| Erdei ösvény/kőkapu | Lágy köd, indák, barátságos erdő | Minták, új út megnyitása |
| Öreg malom | Javítható vízimalom | Alkatrészek, szorzás, közös építés |
| Kristálybarlang | Világos, csillogó, nem ijesztő | Alakzatok, elosztás, vizuális logika |
| Csillagvizsgáló | Csillagok, távcső, nyugodt égbolt | Minták, számsorok, megfigyelés |
| Elveszett kastély | Színesen helyreállítható mesekastély | Záró együttműködés és új szabad építőhely |

A helyszínek először kisméretű, külön betölthető jelenetek lehetnek. Nem kötelező egyetlen óriási folyamatos térképet megvalósítani. Térképen nagy ikonok és feliratok; nyitott, választható út, ismert de ködös hely. A köd nem sötét büntetés; lágy, színesen feloldódó fátyol. Már felfedezett hely nem záródhat vissza. Egyértelmű navigáció és hazatérés gomb.

## 5. Történet és a szivárvány hét fejezete

A Szivárványtündér a völgy őrzője. A szivárványból alászálló csillag és egy százszorszép találkozásából született. A köd eltakarta az utakat, elhalványította a virágokat, és elszigetelte a lakókat. A tündér saját varázsa nem elég; a játékos kíváncsisága, kitartása és közös munkája adja vissza a színeket. Nincs gonosz ellenség, fenyegető narratíva vagy a gyermekre hárított felelősség.

**Javasolt fejezetrend és színhozzárendelés – jóváhagyandó.** A színek jelentése viszont már jóváhagyott, nem változtatható önkényesen.

| Fejezet/ID | Főszín és érték | Helyszín, szereplők | Fejezetsiker |
|---|---|---|---|
| 1 / bridge | Piros – bátorság | Varázshíd; tündér, Tövis, Mogyoró | Első átkelés, piros fény |
| 2 / garden | Narancs – lelkesedés | Mogyoró csodakertje | Első virágágyás és közös szüret |
| 3 / village | Sárga – öröm | Varázsfalu, saját otthon; minden barát | Közös kerti ünnep és feldíszített tér |
| 4 / workshop | Zöld – fejlődés | Tövis műhelye, öreg malom, Furfang | Új építmények és működő malom |
| 5 / grove | Kék – nyugalom | Szivárványliget; tündér | Szivárványfa, tó és nyugodt pihenőhely |
| 6 / discovery | Indigó – kíváncsiság | Furfang műhelye, erdő, kapu, barlang, csillagvizsgáló | A térkép új részei, felfedezés |
| 7 / castle | Ibolya – képzelet | Elveszett kastély; öt főszereplő | A kastély újjáéled, hét szín találkozik |

A fejezetsorrend a történet követhetőségét segíti, de a már nyitott területek között szabad a választás. A kert szorzás/osztás feladatai később visszatérő, a gyermek tudásszintjéhez igazított küldetések; nem zárják ki a kezdőt a második fejezetből. A fejezet zárásához elég a szintjének megfelelő útvonal; további feladatok választható gyakorlások. A történetbeli hét szín és a matematikai tudásszint két külön rendszer. **Piros nem hibajelzés; egyik szín sem fogy, nem költhető, nem veszhet el.** A hét szín felébresztése egyszeri, tartós mérföldkő. Szöveges és ikonjelölés is legyen. A völgy visszanyeri színeit, a kastélynál közös ünnep, rövid átugorható szivárványjelenet, majd szabad játék és további gyakorlás. Nem kell hibátlanság vagy minden szorzótábla a történet befejezéséhez.

## 6. Szereplők és egyedi feladatkörök

| ID | Megjelenített név | Fő funkció | Tipikus hely és akció |
|---|---|---|---|
| fairy | Szivárványtündér | Útmutató, szivárványmágia, segítség | Lebeg, mutat, pálcával kiemel, ünnepel; Szivárványliget |
| hedgehog | Tövis | Épít, javít, mennyiséget számol | Deszkát cipel, átad, épít, pihen; műhely |
| rabbit | Mogyoró | Kert, játékosság, megosztás | Almát szed, ültet, ugrál, locsol; csodakert |
| fox | Furfang | Térkép, logika, találmány | Térképet olvas, szerel, felismer, elrak; műhely |
| girl | Kislány (helyi becenév) | A játékos irányítható főhőse | Sétál, felvesz, elhelyez, felfedez, alkot |

A részletes megjelenés, személyiség, hang és animáció nem ismétlődik itt, a karakterbibliák az igazságforrás. A kislány saját nevet választhat, de név nélkül is játszhat; a név helyben marad, beszédben általános megszólítás. A társak rövid, önként elindítható ambient beszélgetéseket kapnak. Tövis és Furfang tervező-kivitelező párbeszédei, Mogyoró és Tövis dolgos–szétszórt ellentéte, a tündér csodája és Furfang logikája természetes humorforrás. A gyerek hibája nem poén. Nem kell mindenkinek minden feladatot tanítania; a tündér adhat segítséget bárhol. A karakterekkel való kapcsolatnak nincs mérőszáma, romlása vagy kötelező gondozása.

## 7. Küldetésgráf és első tartalomcsomag

Javasolt azonosítók. A főút (M) felold új helyet vagy történeti mérföldkövet; a mellékút (O) választható, építőelemhez vagy emlékhez vezet. A „feltétel” csak történeti hozzáférést jelöl; a matematikai nehézség külön állítható. A két prototípusfeladat változatlanul megőrzendő az első tesztben.

| ID / típus | Küldetés | Feltétel | Feladatmag | Eredmény |
|---|---|---|---|---|
| intro.welcome M | Találkozás a tündérrel | új játék | név opcionális, egy koppintás | központ és otthon |
| bridge.boards M | Hiányzó deszkák | intro | 12 + ? = 20, 8 | félkész híd |
| bridge.apples M | Alma az építőknek | bridge.boards | 14 − 6 = 8 | kész híd, első csillag, később piros |
| garden.bed M | Első virágágyás | bridge.apples | 6 + 4 = 10 vagy kisebb | virágágyás |
| garden.lost O | Elveszett almák | garden.bed | kivonás/összevetés | gyümölcsfa |
| garden.rows O | Veteményeskert | garden.bed | egyforma csoportok | új ágyás |
| garden.harvest O | Nagy szüret | garden.rows | ismételt összeadás/szorzás | kosárdísz |
| garden.share O | Mindenkinek jusson! | garden.bed | igazságos szétosztás, 12 : 4 | pad vagy kerítés |
| garden.butterfly O | Pillangók kertje | garden.bed | vegyes, mintázat | pillangódísz |
| garden.finish M | Kert megnyitása | garden.bed | választható szintű szemléletes feladat | narancs, új kerti terület |
| village.home M | Első otthoni építkezés | garden.finish | darabszám, tárgyelhelyezés | saját telek |
| village.party M | Kerti ünnep | village.home | asztalok, díszek számlálása | sárga, közös ünnep |
| workshop.plan M | Tövis terve | village.party | hiányzó anyag, sorrend | műhely |
| workshop.mill M | Öreg malom titka | workshop.plan | alkatrészek, egyenlő csoport | malom, zöld |
| grove.path M | Szivárványliget ösvénye | workshop.mill | egyszerű mintázat vagy számolás | liget |
| grove.tree M | Szivárványfa ünnepe | grove.path | növények, színek sorrendje, választás | kék, pihenőhely |
| discovery.map M | Hiányos térkép | grove.tree | irányok, rövid utak összege | erdei út |
| discovery.vines M | Varázsindák | discovery.map | összeadás/kivonás | köd oldódik |
| discovery.gate M | Rejtélyes kőkapu | discovery.vines | pl. 2,5,8,11,? | kapu nyílik |
| discovery.crystals O | Kristálybarlang | discovery.gate | alakzatok, elosztás | kristálydísz |
| discovery.stars O | Csillagvizsgáló | discovery.gate | minták és számsorok | műhelybővítés |
| discovery.finish M | Az út térképre kerül | discovery.gate | rövid, tudásszinthez illő feladat | indigó, kastélyhoz vezető út |
| castle.restore M | Elveszett kastély | discovery.finish | választható építés és vegyes feladatok | ibolya, kastély |
| castle.rainbow M | A hét szín ünnepe | castle.restore + mind a hét szín | közös, átugorható jelenet | szabad játék bővítése |
| invention.water O | Furfang automata locsolója | garden.bed + workshop.plan | 4 × 3 vagy 4 hármas csoport | működő locsoló |
| invention.lantern O | Szivárványlámpás | grove.tree | számolás, forma | elhelyezhető lámpás |

A fejezetek részletes párbeszéde és végleges feladatszáma külön szövegkönyv/quest manifest. A táblázat 26 tervezett csomópont, nem 26 kész küldetés. A kristálybarlang és csillagvizsgáló nem kötelező a főút folytatásához. A történeti jutalom csak egyszer jár, újragyakorlásnál nincs újabb azonos jutalom vagy szín. A küldetés visszautasítható: „Most inkább körülnézek.”; később visszavehető.

### Mintaküldetés – Varázshíd (részletes)

Belépés: tündér rámutat a hídhelyre, Tövis kéri a segítséget. Az első művelet 12 + ? = 20. Megjelenik 12 deszka és nyolc üres hely; kezdetben csak a feladat és a válaszlehetőségek. Első hibánál tündér biztat, másodiknál kiemeli az üres helyeket; tartós elakadásnál együtt megszámoljuk. A helyes szám után 8 deszka a helyére kerül, a félkész híd mentődik. A második részben Mogyoró 14 almából 6-ot elajándékoz; 8 marad. A játékos koppintással vagy húzással csoportosít; a prototípusban a meglévő válaszgombok elegendők. Befejezés: híd kész, egyszeri csillag, rövid tündérdicséret. A későbbi történeti változatban a túlsó ösvény és a piros szín nyílik meg; ezek NINCSENEK a v0.2.1-ben. A mentés a helyes válasz után és a következő jelenet előtt történik. Újranyitáskor a híd állapota és csillag megmarad.

### Mintaküldetés – első szabad építés

A játékos kap 1 virágágyást és 2 díszt. Kiválasztja a hátizsákot, a tárgyat, majd egy szabad helyet a saját telkén. A körvonal, ikon és szöveg jelzi a megfelelő helyet. Megerősítéssel véglegesít, utána bármikor áthelyezhet, visszavonhat, visszarakhat. A virágágyás nem igényel későbbi locsolási kötelezettséget; Mogyoró ambient locsolása látványelem. Cél: a gyermek saját döntése határozza meg a kertet.

## 8. Matematikai tanulás

A tananyag tervezet, nem ellenőrzött teljes NAT/tantervi megfelelés. A szülő és lehetőleg tanító választhatja a gyermek számára aktuális számkört, műveletet. Nem kell mindent egyszerre megnyitni.

| Fokozat | Tartalom | Példa | Segítség |
|---|---|---|---|
| A | 0–10, számfogalom, számlálás | 4 + 3 | tárgyak, ujjal jelölés |
| B | 0–20, összeadás/kivonás, hiányzó tag | 12 + ? = 20 | tízeskeret, tárgyak |
| C | 0–100, tízesek/egyesek, tízesátlépés fokozatosan | 37 + 8 | csoportok, számszalag |
| D | Egyenlő csoportok, ismételt összeadás | 3 csoportban 4 | egyesével/csoportonként számlálás |
| E | Szorzótábla, maradék nélküli osztás | 12 : 4 | csoportosítás és szétosztás |
| F | Egyszerű szöveges feladat, minták, geometria, mérés, idő, pénz | 4 + 3 + 5 lépés | rajz, részfeladat |

Fokozatok külön témaágak, nem merev lineáris vizsgák. A szorzásnak két értelmezése (csoportok száma × elemek/csoport) következetesen jelenjen meg; az osztás egyenlő részekre osztás és csoportok képzése. Magyar jelölés: +, −, ×, :; szükség esetén ÷ érthető alternatíva, de egységes UI. Nincs negatív eredmény és maradékos osztás az alapfokozatban; osztó nem nulla. Szöveg és vizuális darabszám egyezzen. Feladatgenerátor a meglévő src/math.ts-re épüljön, tiszta függvények és ellenőrzött megoldás.

**Feladattípusok:** tárgyszámlálás, hiányzó elem, számszalag, csoportosítás, egyenlő elosztás, sorrend, mintázat, egyszerű alakzat-azonosítás, rövid útvonal-összehasonlítás, feleletválasztás. A vizuális segítség nem dísz: manipulálható, értelmes modell. Nagy gombok, véletlen sorrendű különböző válaszok; ne legyen véletlenül több helyes válasz. Felolvasás és felirat szinkronja.

**Segítséglétra:** önálló próbálkozás → első hibánál nem minősítő biztatás → második hibánál konkrét vizuális tipp → szükség esetén közös lépésenkénti bemutatás → hasonló feladat lehetősége. A segítség gomb az első próbálkozás előtt is elérhető. A bemutatott megoldás nem önálló teljesítésként számít a szülői összesítésben, de a gyermek nem veszít történeti jutalmat, a történet folytatható. Nincs kötelező újrapróbálkozási ciklus. A feladat közben nincs időmérő vagy rangsor.

**Adaptáció – javasolt, kalibrálandó:** helyi statisztika művelet/számkör szerint, külön önálló, tippel megoldott, bemutatott eredmény; utolsó legfeljebb 8 próbálkozás. Kevés adatnál ne változtasson fokozatot. Ha legalább 6/8 önálló siker és az utolsó háromban nincs tartós elakadás, ajánljon eggyel nehezebb példát az engedélyezett tananyagon belül. Ha 3 vagy több feladatban kell bemutatás, vagy sorozatosan segítségre szorul, ajánljon egyszerűbb modellt. Ne használjon válaszidőt, ne címkézzen „gyenge” vagy „erős” gyermeket. Szülő felülbírálhatja; a küldetés elérhetősége ettől független. A küszöbök prototípus-javaslatok, gyermekteszt után módosíthatók.

## 9. Építkezés, tárgyak és gazdaság

A világ tartós változása a fő jutalom. A gyermek alkot, nem készletet optimalizál. Javasolt két külön tárgyrendszer: **küldetési anyagok** (pl. deszka, fogaskerék, virágmag; a feladatban láthatók, automatikusan felhasználhatók az adott építményhez) és **szabad építőelemek** (megszerzett újrafelhasználható darabok, hátizsák). A sikercsillag emlék/jelvény, nem pénz és nem kötelező vásárlóerő. Nincs fizetőeszköz, amelynek hiánya megakasztaná az alapjátékot. A hét szín sem fizetőeszköz.

**Első építési rendszer:** saját kis telek; javasolt 8 × 8 logikai cella, látható rács csak építési módban; különböző méretű tárgyak 1×1, 1×2, 2×2; később bővíthető. Rács és méretek jóváhagyandó prototípusértékek. Természetes 2D perspektíva és árnyék, nem blokkgrafika. Csak az engedélyezett területre, akadálytól mentes helyre lehet tenni. Ösvény és híd csatlakozásának külön szabálya van; történeti híd kezdetben nem mozgatható. A szabad díszek mozgathatók. Forgatás csak olyan elemeknél, ahol a grafika megfelelő irányt támogat; nem forgatjuk el a perspektívát értelmetlenül.

Állapotok: kiválasztás → előnézet → érvényesség ellenőrzése → megerősítés → mentés. A megerősítés előtt megszakítható, utána visszavonható, visszarakható. Sikertelen helyezés nem fogyaszt készletet. A tárgy azonosítója és darabszáma ellenőrzött, nem lehet kétszer felhasználni. A visszavonás az inventoryt és a placementet együtt állítja vissza; az utolsó művelet minimum visszavonható, hosszabb előzmény opcionális. Újratöltés után is konzisztens állapot. A kamera és a tárgyhúzás nem ütközhet.

| Kezdő tárgy | Javasolt megszerzés | Funkció |
|---|---|---|
| Virágágyás, 2 virág | első kertküldetés | szabad elhelyezés |
| Kerti pad | egyenlő megosztás | dísz, opcionális ülés |
| 3 kerítéselem | otthon első bővítése | szabad alakítás |
| Fa és lámpás | falu ünnepe | dísz, fény |
| Vízimalom | Tövis–Furfang küldetés | rögzített történeti szerkezet |
| Automatikus locsoló | választható találmány | ártalmatlan működő dísz |
| Mechanikus pillangó | későbbi Furfang-küldetés | mozgó dísz |
| Szökőkút | otthonfejlesztés | dísz, nyugodt vízeffekt |

A készlet nem véletlenszerű zsákmány, nem fogy az idő múlásával. Ugyanaz a történeti jutalom nem duplikálható. Gyakorlás szabadon ismételhető, alapból nem jár újabb tárgy; ha később bevezetünk gyakorlásért járó díszt, előre meghatározott, könnyen megszerezhető mérföldkő legyen, ne végtelen grind. Elhelyezett díszek eltávolítása visszaadja a darabot. Nincs kereskedelem, eladás vagy romlás az első verzióban.

### Fejleszthető otthonok
A kislány otthona öt fokozatú (Kis kalandor otthona, Barátságos otthon, Mesebeli házikó, Varázslatos birtok, Álombirodalom). Mogyoró kertje, Tövis műhelye, Szivárványliget és Furfang négyfokozatú műhelye (Felfedezőház, Feltalálóműhely, Csillagvizsgáló, Felfedezők központja) küldetéssel bővíthető. Régebbi megjelenés megmarad választhatónak. A lakóhelyek elrendezését nem kell egyformára kényszeríteni. A végleges tárgykatalógus és grafikai gyártási mennyiség külön dokumentum.
