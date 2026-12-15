# MateKaland v0.2.1 – telepítés és próba

**A tesztverzió még nincs közzétéve.** A játék böngészőből és kezdőképernyős ikonról is indítható. Nincs szükség alkalmazásboltra, fiókra, vásárlásra vagy fejlesztői módra. Az első indításhoz internet kell. Ha már kaptál jóváhagyott HTTPS-hivatkozást, ugorj a készülékedhez.

## A projektgazda teendői kiadás előtt

A GitHub Pages címe általában nyilvános, a link birtokában más is játszhat. Ha ez nem megfelelő, már van ott másik oldal, vagy a GitHub díjat kér, állj meg. Ne változtasd meg a repó láthatóságát. A tervezett cím `https://gonzosux.github.io/Matek-Kaland/`, egyéni domain esetén eltérhet. A tényleges címet a sikeres kiadás adja meg.

1. Hagyd jóvá külön a kódot és a közzétételt. A [kézi folyamat](../.github/workflows/pages.yml) az alapértelmezett ágra kerülve jelenik meg az Actions lapon. A projektben ez a `main`. A fejlesztési ágról közvetlenül nem telepít. A kód felülvizsgálata és a főág frissítése külön döntés. Sem a PR, sem a főágra kerülés nem indít kiadást.
2. Csak jóváhagyás után nyisd meg a GitHubon a **Settings → Pages → Build and deployment** részt. A **Source** mezőnél válaszd a **GitHub Actions** lehetőséget. Kapcsold be az **Enforce HTTPS** beállítást, ha elérhető. Ha nincs Settings menü, a repó adminisztrátora tudja beállítani.
3. A **Settings → Environments → github-pages** alatt korlátozd a telepítést a `main` ágra. Ha elérhető, a **Required reviewers** segítségével kérj külön jóváhagyást a projektgazdától. A kézi indítás önmagában nem követel meg két külön embert. Ha a saját jóváhagyás tiltott, másik jogosult indítsa a folyamatot.
4. A **Code** lapon válaszd a `main` ágat. Kattints a legutóbbi commitra. Ellenőrizd a változtatásokat, a sikeres ellenőrző futást és a kiadásra jóváhagyott változatot. A másolás ikonnal másold ki a teljes, 40 karakteres commitazonosítót. Őrizd meg az előző működő kiadás azonosítóját is.
5. A következő művelet **nyilvános közzétételt indíthat**. Az **Actions → MateKaland – kézi Pages-kiadás → Run workflow** alatt válaszd a `main` ágat és illeszd be a jóváhagyott azonosítót. Csak engedéllyel nyomd meg a **Run workflow** gombot. Eltérő azonosítónál a feladatok kimaradnak. Újabb változatot előbb ismét ellenőrizni kell.
6. A [verify](../.github/workflows/check.yml) újratelepíti a rögzített csomagokat, ellenőrzi a típusokat, lefuttatja az egységteszteket, elkészíti a buildet és böngészőkben teszteli. Csak a `dist` tartalma kerül a `github-pages` csomagba. A sikeres tesztek után, ha van **Review deployments** gomb, a kijelölt ellenőr nézze át a futást és csak ezután engedje tovább. Csak a **deploy** lépés kap kiadási jogokat.
7. Várd meg, hogy a **deploy** is zöld legyen. Nyisd meg az ott kapott HTTPS-címet a záró perjellel együtt. A fogaskerék alatt ellenőrizd a verziót és az offline jelzést. Ezt a címet használd a készülékeken. A fejlesztői gép localhost címe és egy sima HTTP-s hálózati cím erre nem alkalmas.

## iPad Pro 12,9″, 2. generáció, iPadOS 17

1. A **Beállítások → Általános → Infó** alatt jegyezd fel a modell nevét és az iPadOS verzióját. A sorozatszámra nincs szükség.
2. Csatlakozz Wi-Fi-re. A jobb felső sarokból húzd le a Vezérlőközpontot. Ha aktív, kapcsold ki a lakatot körülvevő nyíllal jelölt forgatászárat. Fordítsd fekvő helyzetbe az iPadet.
3. Nyisd meg a jóváhagyott címet a **Safari** normál lapján, teljes képernyőn, osztott nézet nélkül. Ha korábbi mentést tesztelsz, először pontosan a régi megnyitási módot használd.
4. Koppints a **Megosztás** ikonra (négyzet felfelé mutató nyíllal). Görgess a **Főképernyőhöz adás** lehetőségig, majd válaszd a **Hozzáadás** gombot.
5. Lépj a főképernyőre, és még internet mellett nyisd meg a MateKaland ikont. A Safari és az ikon tárhelye eltérhet. A lent leírt ellenőrzést mindkét módban végezd el.

## Android és Chrome

1. A **Beállítások → A telefonról** vagy **A táblagépről** menüben írd fel az Android verzióját. A Chrome verzióját a **⋮ → Beállítások → A Chrome névjegye** alatt találod.
2. Csatlakozz az internethez, a gyorsbeállításoknál engedélyezd az automatikus forgatást. Nyisd meg a jóváhagyott címet a **Chrome** normál lapján. Az **Asztali webhely** legyen kikapcsolva.
3. A **⋮ → Hozzáadás a kezdőképernyőhöz** alatt válaszd a **Telepítés** gombot. Egyes változatokon közvetlenül az **Alkalmazás telepítése** menüpont látható. Ha csak parancsikon készíthető, azt is kipróbálhatod. Jegyezd fel, hogy böngészőben vagy külön ablakban nyílik-e meg.
4. Az ikonról indítsd újra online, fekvő helyzetben. Próbáld ki az alábbiakat a böngészőben és az ikonról is. Figyeld meg a kezelősávok és a kamerakivágás melletti gombokat.

## Végigjátszási próba

| Lépés | Mit kell látnod? |
| --- | --- |
| 1. Mérd az időt az indítástól az első használható gombig. Nyisd meg a jobb felső fogaskereket. | A Beállításokban **MateKaland v0.2.1** látszik. Várd meg az „A játék internet nélkül is elérhető ezen az eszközön.” üzenetet. Ha mentési figyelmeztetés van a térképen, jegyezd fel, mert az offline fájlok és a mentés külön működnek. |
| 2. Kapcsold be és ki a **Kevesebb mozgás** lehetőséget, majd zárd be az ablakot az × gombbal. Érintsd meg a házat és a négy falubeli szereplőt. | A megfelelő szöveg vagy portré jelenik meg. A zöld nyíllal visszatérhetsz. Nincs levágott gomb vagy elnyújtott kép. |
| 3. Új játékban koppints a kalapácsra. Fordítsd állóba, majd vissza. Válassz kétszer hibás számot. | Álló helyzetben elforgatási kérés látható. A feladat megmarad. Először biztatás, aztán kiemelés segít. |
| 4. A 12 + ? = 20 példánál válaszd a **8**-at. A Tovább megnyomása előtt lépj ki. | A félkész híd látható. A megoldást már elmentette a játék. |
| 5. Zárd be a játéklapot vagy az alkalmazásváltóban húzd el a játékot. Kapcsold be a repülő üzemmódot, kapcsold ki külön a Wi-Fi-t is. Indítsd ugyanonnan újra, mérd az időt. | A félkész híd töltődik be. A kalapácsra az almák jönnek, 14 − 6 = ?. A helyes szám **8**. |
| 6. Fejezd be a hidat, majd zárd be és nyisd újra még mindig offline. | A híd áll, **1 csillag** van. A zöld nyíllal gyakorolj (az első gyakorlópár megoldása 6 és 9). A csillagok száma marad 1. |
| 7. Kapcsold vissza az internetet. Válts többször alkalmazást, zárd le és oldd fel a kijelzőt. Ismételd a gyakorlást 10–15 percig. | Visszatéréskor a térkép látható. Figyeld meg az akadozást, késői vagy dupla érintést, melegedést, elsötétülést, önálló újratöltést. |

**Régi mentésnél** az első megnyitáskor a korábbi állapotot keresd. Ha már áll a híd, kezdj a 6. lépéssel. Új játékhoz külön tesztprofilt vagy másik eszközt használj. Ne töröld az előzményeket vagy a webhelyadatokat. A mentés helyi, másik eszközre nincs automatikus átvitel. Azonos protokoll, gépnév, port és tárhely szükséges. Azonos webhely másik útvonala is használhatja ugyanazt a mentést. Az operációs rendszer tárhelyhiány esetén adatokat törölhet.

## Frissítés, hibák és visszaállítás

- Ha régi verzió látszik, internet mellett nyisd meg a játékot, majd zárd be az összes régi játékablakot, a böngészőlapokat is. Nyisd meg újra, és nézd meg a verziót. A frissítés a korábbi példányok bezárása után válhat aktívvá.
- Ha nincs offline jelzés, ellenőrizd a HTTPS-címet, a szabad helyet és a normál böngészőmódot. Kapcsolódj hálózatra, nyisd meg megint a beállításokat, szükség esetén töltsd újra. Várd meg a sikeres jelzést, mielőtt újra kikapcsolod a hálózatot.
- Ha a mentés tiltott, az adott lapon még játszhatsz. A bezáráskor elveszhet az új eredmény. Újabb mentési verzióra figyelmeztető üzenetnél ne töröld az adatot.
- Kiadási hibánál a projektgazda állítsa le a további terjesztést. A korábbi működő forrást változatlan mentési sémával, a kézi folyamat megtartásával, felülvizsgált javító PR-ban állítsa vissza. Az új főági azonosítóhoz új jóváhagyás kell. Ugyanarra a címre telepítsen, majd ellenőrizze újra a verziót, a mentést és az offline indítást.

Hibajelzéshez írd fel a modellt, a rendszer és böngésző verzióját, a játék verzióját, az indítás módját, a hálózat állapotát, az érintett lépést, az elvárt és tapasztalt eredményt és a mért időt. Képernyőképről takard ki az értesítéseket és személyes adatokat. Gyermekadat ne kerüljön a hibajegybe.
