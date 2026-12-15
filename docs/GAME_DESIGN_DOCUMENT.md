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
 T --- O[Öreg malom]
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

A térképi összeköttetés nem azonos a küldetés előfeltételével; az öreg malom Tövis műhelye felől a 4. fejezetben elérhető, az erdei út felől később. A saját házikó kezdetben látogatható, a szabad építési funkció a történetben később nyílik meg. A helyszínek először kisméretű, külön betölthető jelenetek lehetnek. Nem kötelező egyetlen óriási folyamatos térképet megvalósítani. Térképen nagy ikonok és feliratok; nyitott, választható út, ismert de ködös hely. A köd nem sötét büntetés; lágy, színesen feloldódó fátyol. Már felfedezett hely nem záródhat vissza. Egyértelmű navigáció és hazatérés gomb.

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
| village.home M | Első otthoni építkezés | garden.finish | darabszám, tárgyelhelyezés | a kezdő telek építési funkciója |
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

## 10. Kezelőfelület és navigáció

A képernyő fekvő táblagépes, a jelenet a lehető legnagyobb teret kapja. A meglévő 1448 × 1086 belső vászon és HTML kezelőréteg maradjon a technikai kiindulópont. A végleges nézet koncepció, eszközpróbával hangolandó.

~~~text
+---------------------------------------------------------+
| [Otthon] [Térkép]        MateKaland     [Napló] [Beáll.] |
|                                                         |
|                     ÉLŐ VARÁZSFALU                      |
|   Tövis             kislány           Mogyoró           |
|                      patak                              |
|                                                         |
| [Aktuális kaland – opcionális]          [Hátizsák]       |
|                                        [Építés]         |
+---------------------------------------------------------+
~~~

A fejléc ikon + rövid magyar szöveg; a küldetésajánló elrejthető. Hátizsák és építés későbbi fázis, nem jelennek meg működés nélküli gombként a v0.2.1-ben. Ne legyen állandóan látható számtalan számláló; a hét szín a térképen/naplóban, a csillagok az emlékekben. Minimum 44 CSS px érintési cél a meglévő specifikáció szerint, bőséges térköz. Alapértelmezett olvasható magyar felirat, semmi apró szöveg a vászonban. 4:3 az elsődleges, 16:9/16:10 méretezés és safe area, álló helyzetben szelíd elforgatási útmutató; állapot megmarad.

### Első indítás
1. Rövid betöltés, utána a tündér megjelenik; már elérhető a felirat és némítás.
2. Választható név/becenév, kihagyható. Név nélkül „kis kalandor”.
3. Rövid, átugorható mese a Varázsvölgyről.
4. A játékos egy koppintással eljut a hídhoz; tündér és Tövis egyértelműen megmutatják a feladatot.
5. Első látható eredmény; szabad visszatérés a faluba.

### Visszatérés
Mentés betöltése, rövid opcionális üdvözlés, „Folytatom a kalandot” vagy „Körülnézek”. Nem kell végignézni az intrót. Az utolsó befejezett részcél és az elhelyezett díszek megmaradnak. Ha a mentés olvashatatlan, ne ígérjük a visszaállítást; szülői segítség és export/import lehetőség, nem automatikus törlés.

### Feladatpanel
Karakterportré és rövid szöveg felül, ismétlés/némítás, középen vizuális modell, alul nagy választerület és segítség. Egyszerre egy feladat, bezárás/halasztás, majd eredmény + „Tovább” vagy visszatérés. Helytelen válasz után nincs teljes képernyős piros villanás, hibahang vagy automatikus továbblépés. Helyes válasz után egyetlen jutalom és mentés. A felirat nem csak hangból érthető.

### Építés és térkép
Hátizsákban nagy ikonok és feliratok, kategóriák (növény, dísz, út/kerítés, épület), darabszám. Kiválasztás után egyszerű érvényes hely előnézete, „Ide teszem”, „Mégsem”, később „Visszavonás”. Térkép nyitott helyekkel és ismeretlen, köddel fedett részekkel; a lakóhelyek feliratozva. A gyermek nem tud véletlenül eladni, törölni vagy végleg elveszíteni tárgyat.

### Kalandnapló
Küldetések és emlékek képes lapjai, felfedezett helyszínek, hét szín értéke, ruhák és építmények. Nem elektronikus ellenőrző: nincs hibaarány, jegy, rangsor, elszalasztott nap. A szülői nézet külön kezelendő. Fotómód később: UI elrejtése, saját világ helyi képe; nincs feltöltés vagy automatikus megosztás.

## 11. Irányítás és világviselkedés

Koppintás szabad pontra = séta, karakterre = rövid interakció, tárgyra = vizsgálat, üres területen húzás = kamera. Építési módban koppintásos kijelölés és lerakás, opcionális drag; kétujjas nagyítás később. A kezelőfelület ne egyidejűleg reagáljon a mögötte lévő világra. Koppintás járható helyre, egyszerű rács/waypoint útkeresés, akadálykerülés; nincs kényszerített joystick. A prototípusban a kislány álló póza maradhat; az irányíthatóság külön mérföldkő. A kamera kövesse a főhőst, de a szabad pásztázás elsőbbséget kaphat, Otthon gombbal visszaállítható. Beviteli eseményeknél megkülönböztetendő koppintás és húzás, ne legyen dupla jutalom, lezárt panel ne nyelje el a következő érintést.

A falubeliek egyszerű, időszakos, helyszínhez kötött ambient állapotai: idle, walk, interact, talk, task, celebrate. Feladat/párbeszéd megszakítja az ambient akciót; végén visszatérés a semleges állapotba. Tövis kész hídnál nem cipel, Mogyoró leteszi az almát, Furfang elrakja a térképét. A tündér lebeghet, virágot vizsgálhat, pihenhet; nem követ minden pixelen, nem beszél automatikusan állandóan. A falu nem fut tovább kötelező szimulációként bezárt alkalmazásban: nincs növénypusztulás, romló barátság, elfogyó erőforrás. A napszakváltás, időjárás és mozgó állatok opcionális hangulati bővítések, nem történeti kapuk.

## 12. Vizuális és animációs irány

Kötelező: az öt jóváhagyott PNG karakterlap és a jóváhagyott logó. Eredeti karakterek, egységes, színes, meleg rajzfilmes/mesekönyves világ, harmonikus perspektíva, világos környezet és jól olvasható sziluett. A köd világos, az erdő és barlang nem ijesztő. A táj, patak, út, növény, ház, híd, dísz, karakter és effekt külön réteg, ahol a játékmenet igényli. A távoli részletek dekoratívak, a feladat tárgyai jól elkülönítettek. Az eredeti referenciák soha nem módosíthatók automatikusan.

### Első gyártási csomag – javasolt
| Prioritás | Tartalom | Elfogadás |
|---|---|---|
| P0 | A meglévő hét prototípus-póz ellenőrzése, semleges póz mind az öt karakterhez | referencia-összevetés, éles kontúr, méretarány |
| P0 | Tündér mutat/tapsol, Tövis cipel/letesz, Mogyoró alma/nincs alma, Furfang térkép/nincs térkép | állapothoz kötött grafika, nincs hiányzó sprite |
| P1 | Kislány séta több irányba, integetés, tárgyfelvétel/lerakás; finom lebegés | mozgás és horgony konzisztens, érintés mellett sima |
| P1 | Híd három állapota, külön deszkák és almák, kert és telek alapdíszei | feladat és tárgyszám egyezik |
| P2 | Szivárványliget, szivárványfa, köd, malom, műhely, kőkapu, kastély | jelenetenként új jóváhagyás, eszközmérés |
| P2 | Ruharétegek, teljes kifejezés/animációs készlet, találmányok | karakterbiblia, licenc, performance |

Szivárványtündér négy szárnya, pálcája, haja és ruházata a referenciával egyezik; a színek a varázslásban, nem ruhaváltásban jelennek meg. Karakterenként eltérő mozgás: tündér finom lebegés, Tövis földelt lépés, Mogyoró ruganyos ugrás, Furfang céltudatos mozdulatok, kislány természetes gyermekmozgás. Az animáció részletei a bibliákban vannak. Új assetek: master + optimalizált WebP, átlátszóság és talajhorgony ellenőrzése, jóváhagyott forrás és licenc. Ne szállítsuk az eredeti nagyméretű referenciákat a PWA-ban. Kisebb sprite/atlasz és jelenetenkénti betöltés valós mérés szerint. Reduced motion állókép vagy lágy, rövid áttűnés; nincs erős villogás.

## 13. Zene, hanghatás és szinkron

Minden karakter magyar hangot kap, nem külső TTS futásidőben. A v0.2.1 hangtalan prototípus marad. A játék minden információja felirattal is megjelenik. Egyidejűleg egy beszéd, megszakításkor azonnal leáll, ismételhető/kihagyható. Külön zene, effekt, beszéd és kislányhang szabályozása. A szinkron nem használ valós gyermekhangot, nem tárol nevet külső szolgáltatásban. iOS-en első felhasználói interakció után induljon hang. Hosszabb szöveg tagolt és szüneteltethető, a feladatszámok nem változhatnak a hanghoz képest. Dinamikus feladatok hangosításához tesztelt számhangok vagy véges előállított készlet; teljes felirat mindenképpen.

| Szereplő | Hangkarakter | Előzetes teljes darabszám |
|---|---|---|
| Szivárványtündér | fiatalos, női, meleg, enyhén csilingelő; tíz érzelmi változat | kb. 350 |
| Tövis | telt, nyugodt, enyhén rekedtes, gyakorlatias | még meghatározandó |
| Mogyoró | fiatalos, világos, élénk, de nem sipító | kb. 300 |
| Furfang | fiatal férfias, megfontolt, finom önirónia | kb. 350 |
| Kislány | természetes, magyar gyermekkarakter, kevesebb megszólalás | kb. 200 |

Ezek becslések, nem végleges felvételek. Jelenleg 36 szövegminta van a [szinkronmagban](CHARACTER_DIALOGUE_SEED.md). Először karakterenként 3–5 hangpróba, jóváhagyás, aztán működő küldetésekhez végleges mondatlista. Jogtisztázott hangok, zene, effektek, költségterv és külön fizetési jóváhagyás. Voice Studio csak később: stabil mondat-ID, UTF-8 CSV/JSON, dry-run, karakterszám/költségbecslés, újrafelhasználható fájlok, megszakítható köteg, QA. API-kulcs csak helyi környezeti változó.

Zene: visszafogott, instrumentális, mesés motívumok, változatos, nem folyamatosan harsány; helyszínenként később külön rövid hurkok, zene halkul beszédkor. Hanghatások: fa illeszkedése, virágzás, víz, madarak, finom csilingelés, szárnysuhogás, kristályhang, emelkedő szivárványdallam, meleg ünnepi hang. Nincs riasztásszerű hibahang; a csend is elfogadható. Nem kötelező minden animációhoz hang.

## 14. Adatmodell és mentés

A konkrét TypeScript interfészek a [karakterintegrációs specifikációban](CHARACTER_IMPLEMENTATION.md) szerepelnek. Új struktúrák javaslatai (nem meglévő implementáció):

~~~ts
type RainbowColorId = 'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'indigo' | 'violet';
type QuestStatus = 'locked' | 'available' | 'active' | 'completed';
interface QuestDefinition {
  id: string;
  prerequisites: string[];
  hostCharacterId: CharacterId;
  taskIds: string[];
  rewardIds: string[];
  worldChanges: string[];
  dialogueIds: string[];
  optional: boolean;
  rainbowColor?: RainbowColorId;
}
interface Placement {
  id: string;
  itemId: string;
  areaId: string;
  x: number;
  y: number;
  rotation: number;
}
interface WorldProgress {
  quests: Record<string, QuestStatus>;
  claimedRewardIds: string[];
  awakenedColors: RainbowColorId[];
  unlockedAreaIds: string[];
  inventory: Record<string, number>;
  placements: Placement[];
}
~~~

A kód az aktuális src/art.ts, src/math.ts, src/save.ts, src/main.ts, src/village.ts és offline rendszer szerződéseiből induljon, ne az egész projektet írja újra. Egyetlen igazságforrás a stabil ID-khez, magyar megjelenített név külön. A küldetésfüggőségek érvényesek és körmentesek, főút minden engedélyezett tudásszinten bejárható; egy jutalom és szín egyszer adható. Feladatgenerálás ellenőrzött seed/teszt lehetőséggel, opciók egyértelműsége. Az inventárium és elhelyezések tranzakciós egységként mentődnek. Fejlesztői JSON-validáció és ellenőrző teszt.

Meglévő `matekaland.bridge` v1 (step=0/1/2) kompatibilitása kötelező. Migrációkor step=1 félkész híd, step=2 kész híd és meglévő egyszeri csillag; ne duplázzunk jutalmat, ne adjunk hozzá automatikusan nem jóváhagyott színrendszert. A szín bevezetésekor külön, tesztelt migrációs döntés szükséges. Verziózott mentés, sémaellenőrzés, ismeretlen újabb séma esetén védelem, hiba esetén magyar figyelmeztetés. Helyi mentés minden lezárt részcél, jutalom, elhelyezés, beállítás után; mentési hiba ne jelezzen hamis sikert. Azonos webhelyen és tárolóban folytatható; iOS törölheti az adatot. Export/import későbbi fontos funkció, előnézet, visszaállítás megerősítése és korábbi mentés mentése. Nincs automatikus felhőszinkron.

## 15. Szülői felület és hozzáférhetőség

Egyszerű elkülönített szülői beállítások: aktuális műveletek és számkör, segítség és hang, csökkentett mozgás, helyi tanulási áttekintés, mentés-export/import, adat törlése megerősítéssel, verzió/offline státusz. A gyermek számára a némítás, mozgás és segítség közvetlenül elérhető. A szülői nézet opcionális, nem igényel fiókot; véletlen törlés ellen szöveges megerősítés és lehetőleg export. A helyi áttekintés témakörönkénti gyakorlást, önálló és támogatott megoldásokat mutat, nem gyermekértékelő pontszámot vagy időnyomást. Nem szolgál orvosi/pedagógiai diagnózisra.

Olvasható betű, megfelelő kontraszt, ikon és szöveg együtt, nem kizárólag szín; skálázható HTML felirat. Minden húzásnak koppintásos alternatíva; fókusz és billentyűzet asztali böngészőn; a fontos dialógusok és gombok értelmes hozzáférhető címkéi. Nincs szükség precíz gyors érintésre. Csökkentett mozgás, némítható zene/effekt/hang. A tévedéshez nem kapcsolódik ijesztő animáció, a világ nem sérül meg tartósan. Adatvédelem: nincs követés, hirdetés, külső gyermekprofil, nyilvános eredménylista, analitika vagy automatikus hálózati feltöltés. A nyilvános statikus hoszt szolgáltatói hálózati naplóit nem állíthatjuk teljesen kizártnak; a játék maga ne gyűjtsön azonosítható adatot. Hibajegyben se szerepeljen valódi gyermeknév, arc, sorozatszám vagy személyes adat. A végleges terjesztési feltételek és licencjogok még ellenőrizendők.

## 16. Technikai és eszközterv

Phaser 3 + TypeScript + Vite, statikus PWA, jelenlegi lockfile és minimális függőség, nincs WebGPU-követelmény, backend vagy külső TTS. Cél: stabil 30 fps az animált jeleneteknél a fizikai régi iPaden, ahol lehetséges több; nyugalomban rajzolási szünet, feladatnál háttérmozgás csökkentve. A v0.2.1 Linux-mérései (nem fizikai iPad): kb. 2,93 MB teljes dist, első térkép medián 1579 ms, offline újranyitás 998 ms, üresjárati újrarajzolás 0/s. A későbbi tartalom miatt ezek nem végleges célértékek. Eszközteszt alapján határozzunk meg betöltési, memória- és assetköltségkeretet; első játékjelenethez csak a szükséges fájlok, új területek és hangcsomagok külön. Az alapjáték első sikeres cache után offline; a még le nem töltött opcionális tartalomhoz internet szükséges, ezt egyértelműen jelezni kell. Az offline elérhetőség ellenőrzése területenként is szükséges, ne ígérjünk teljes offline működést hiányos csomagnál. A frissítés ne törölje a mentést, régi példányok bezárása után aktiválható. HTTPS, helyes scope és base path, jelenlegi kézi GitHub Pages jóváhagyási folyamat. A GDD nem telepítési engedély.

## 17. Megvalósítási szakaszok és függőségek

A meglévő ROADMAP 0.3/0.4/0.5/1.0 szerkezetét megtartó javaslat; a részverziók nem dátumok és nem kiadási ígéretek.

| Mérföldkő | Minimális játszható tartalom | Elfogadási kapu |
|---|---|---|
| 0.2.1 – technikai próba | jelenlegi két feladat, híd, öt prototípus-karakter, mentés | PR #5 review, Pages, valós iPad/Android, hibajegyzék |
| 0.3a – karakteralap | helyes nevek, állapotgép, dialógus/felirat, első élő küldetés | #4 és jóváhagyott GDD integráció, regresszió, grafikai review |
| 0.3b – főhős és első szabad alkotás | rövid intro, koppintásos mozgás, 1 kis telek és 3–5 dísztípus, undo | valós gyerek/érintéspróba, mentés, inventory |
| 0.4a – kert és felfedezés | Mogyoró első ágyása, Furfang egy ösvénye, köd, első szín(ek) | új helyszín, tartós jutalom, feladatmodellek, vizuális review |
| 0.4b – tanulási bővítés | 20-as/100-as számkör, egyenlő csoportok, szorzás/osztás alap, adaptáció | tanítói/szülői ellenőrzés, generátortesztek |
| 0.4c – további fejezetek | Szivárványliget, műhely, malom, kapu, kastély a jóváhagyott tartalom szerint | küldetésgráf, teljes történeti út és választható mellékutak |
| 0.5 – használhatóság és hang | szülői beállítások, export/import, hozzáférhetőség, jóváhagyott magyar hangcsomag, napló | audio és mentés regresszió, eszközteszt, jogok |
| 1.0 – stabil játék | hét fejezet, négy alapművelet, barátságos szabad játék, tartós offline tartalom | nulla nyitott kritikus hiba, fizikai eszközpróba, tananyag és grafika review, licencjegyzék |

A hét fejezetet nem egyszerre kell leprogramozni. Először egy teljes, valóban élvezhető játékkör (híd → kert → saját dísz elhelyezése → tartós mentés) validálása. A teljes animációatlasz és százszámra gyártott szinkronmondatok előtt a megfelelő grafikai és hangpróbát kell jóváhagyni. A fotómód, részletes házbelső, évszakok és extra ruhák opcionális későbbi bővítések, ne blokkolják az 1.0-t. Ha a fizikai eszközteszt problémát mutat, előbb stabilizálás. Ne fejlesszünk meg egy mechanikát teljes méretben a működő kis játékszelet elfogadása nélkül.

## 18. Ellenőrzési és játékpróbaterv

### Automatizált
- npm ci, typecheck, unit, build, e2e; CI WebKit/Chromium. Ne állítsunk iPad tesztet emuláció alapján.
- Matematikai szélsőértékek, nulla, különböző érvényes opciók, szöveg és vizuális darabszám egyezése, osztó nem nulla, maradék nélkül.
- Küldetésgráf: minden hivatkozás létezik, nincs kör, minden főút elérhető, opcionális út kihagyható.
- Egyszeri jutalom, hét szín jelentése és tartóssága, ismételt gyakorlás nem duplikál, hiba és kilépés nem von vissza.
- Póz/fallback, hiányzó asset, dialógus ismétlés/kihagyás, hang és felirat egyezés.
- Építés: határ, ütközés, forgatás, visszavonás, készletállapot, mentés újranyitáskor.
- Migráció, sérült/újabb mentés, több ablak, kvóta, offline cache, frissítés, hibás hálózat, helyi export/import.
- Reduced motion, képarány, forgatás, nagy gombok, billentyűzet/fókusz, színfüggetlen jelölés.

### Fizikai iPad és Android
A [PR #5 útmutatója](https://github.com/gonzosux/Matek-Kaland/blob/8c3b3f24ad8358ca9ed56d616260653e71900dfb/docs/HTTPS_TEST.md) szerint először a változatlan 0.2.1: Safari és főképernyős ikon, első online betöltés, repülő mód, félkész/kész híd megmarad, csillag egyszeri, forgatás, 10–15 perc használat, háttérbe küldés, újraindítás, melegedés, képminőség és gombok. A későbbi verziók ugyanazt a regressziós sort plusz új funkcióikat tesztelik. A mérést eszközmodell, OS, játékverzió, hálózat és megnyitási mód szerint rögzítsük, személyes adat nélkül.

### Gyermekközpontú megfigyelés
Szülő jelenlétében rövid önkéntes próba, bármikor befejezhető. Első körben minimális magyarázat: észreveszi-e a célt, megérti-e a gombokat, kér-e segítséget, felismeri-e a világváltozást, melyik karakter vagy tevékenység érdekli. Később kérdés: „Mi tetszett?”, „Hol nem tudtad, mit kell csinálni?”, „Mit szeretnél még építeni?” Nem vizsgáztatjuk, nem mérjük a gyorsaságát, nem követünk személyazonosítható viselkedést. Szülő jegyzetelheti a konkrét UI hibát, nem szükséges videó/arc/hang. Ha a gyermek nem szeretné folytatni, a próba véget ér. Egyetlen gyermek visszajelzése értékes, de nem általános tantervi vagy hozzáférhetőségi validáció.

## 19. Gyártási felelősség, függőségek és kockázatok

| Kockázat | Hatás | Kezelés |
|---|---|---|
| Túl nagy hatókör | sok félkész funkció | kis vertical slice, fázisonkénti jóváhagyás |
| Régi iPad memóriája és Safari | akadás, újratöltés | fizikai mérés, sprite és jelenet-optimalizálás, reduced motion |
| Stílus eltérése | felismerhetetlen karakter | eredeti lapok, összehasonlító előnézet, jóváhagyás |
| Készlet/mentés inkonzisztencia | elveszett alkotás | idempotens jutalom, tranzakció, migráció, export/import |
| Túl nehéz feladat | történeti elakadás | választható szint, vizuális segítség, közös megoldás |
| Szinkron tömeges újragenerálása | költség és idő | hangpróba, stabil ID, jóváhagyott szövegkönyv, költségplafon |
| Nyilvános repó és gyermekadat | adatvédelmi kockázat | opcionális helyi becenév, nincs követés vagy gyermekadat commitban |
| PWA offline és tárhely | mentés elveszhet | egyértelmű állapot, cache ellenőrzés, export, valós próba |
| Párhuzamos fejlesztési ágak | konfliktus és véletlen overwrite | külön docs ág, review, célzott integráció, nincs automatikus merge |

Projektgazda: kreatív és kiadási döntések, eszközpróba, hang/asset jóváhagyás. Kreatív munka: GDD, küldetési és pedagógiai tartalom, grafikai brief, dialógusok. Codex: implementáció, tesztek, performance, integráció, dokumentált hibák. Minden fejlesztési feladat tartalmazzon hatókört, nem célokat, forrásreferenciákat, konkrét elfogadási teszteket. Csak ténylegesen ellenőrzött funkció jelölhető késznek. Tilos önálló kiadás, fizetős generálás, jóváhagyott karakterlap módosítása.

## 20. Nyitott döntések és következő kreatív csomag

Jóváhagyásra vár a hét fejezet sorrendje és szín-hozzárendelése, a helyszínek pontos térképe, a 26 küldetés vázának részletei, az építési rács és jutalmak arányai, a tanulási fokozat és adaptáció küszöbei, a végleges UI és első tárgykatalógus. Ezek az öt jóváhagyott karakterbibliát nem módosítják. A teljes GDD első tervezete elkészült, de a végleges tartalomhoz külön gyártási dokumentumok szükségesek:
1. Első fizikai iPad próba és a v0.2.1 vizuális elfogadása.
2. GDD jóváhagyása vagy célzott javításai; #4 karakterbibliák és GDD integrációja a technikai ág után.
3. Első játszható történeti csomag részletes quest manifestje (intro, híd, kert, saját dísz), feladatsémák, képernyőváz és grafikai leltár.
4. Működő első karakterrendszer és építés után teljes küldetésszövegkönyv, pedagógiai ellenőrzés, hangpróbák.
5. Fejezetenkénti tartalomgyártás, eszközmérés, véglegesebb ütemterv és licencjegyzék.

**A MateKaland sikerkritériuma:** a gyermek érti, hogy a saját gondolkodásával hozott létre valamit, örömmel alakíthatja tovább a világát, és nyugodtan abbahagyhatja a játékot bármikor.
