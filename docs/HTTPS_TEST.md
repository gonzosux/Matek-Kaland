# HTTPS-próba iPaden és Androidon

## Javasolt teszthely

A GitHub Pages tervezett címe `https://gonzosux.github.io/Matek-Kaland/`, ha nincs egyéni domain. Ez terv, a v0.2 átadásával nem indult nyilvános telepítés. A Pages alapértelmezésben nyilvános lehet. Zárt kipróbáláshoz használható a projektgazda saját, érvényes TLS-tanúsítványú, hozzáférés-védett statikus teszthelye is. A teljes alkalmazás ugyanarról az eredetről legyen elérhető.

1. Jóváhagyás után rögzítsük a kipróbálandó commit azonosítóját a pull requesten. A GitHub Actions ellenőrzi a kódot és feltölti a `github-pages` csomagot. Az alkalmazás könyvtára a `dist`. A forráslapokat, dokumentációt és teszteket ne másoljuk ki.
2. Ha már van éles Pages-oldal, azt hagyjuk érintetlenül, és külön teszthelyet használjunk. A Pages beállításakor a forrás a Settings → Pages → Build and deployment → GitHub Actions. A kiadás külön, kézzel indítható és jóváhagyáshoz kötött folyamat legyen. A folyamat a kiválasztott, ellenőrzött commitot építse újra Node.js 24 alatt az [ellenőrző folyamat](../.github/workflows/check.yml) lépéseivel, majd ugyanabban a futásban az `actions/deploy-pages` művelettel tegye közzé a csomagot. Csak a kiadási feladat kapjon `pages: write` és `id-token: write` jogosultságot a `github-pages` környezetben. A PR ellenőrzése olvasási jogosultságú marad. Alternatívaként a teszthelyre a jóváhagyott build teljes tartalma másolható.
3. Ellenőrizzük a kiszolgáló által visszaadott tényleges HTTPS-címet. A záró perjel, a `./` hatókör, a `sw.js` JavaScript-tartalomtípusa, az ikonok és a manifest helyes betöltése szükséges. A `sw.js` és az `index.html` frissességét a szerver ellenőrizze újra. Hosszú, változtathatatlan gyorsítótárazást csak tartalomazonosítós fájlok kapjanak.
4. Azonos webhelyen és böngészőprofilban a v0.1 `matekaland.bridge` mentése megmarad. A helyi tárhelyet a protokoll, a gépnév és a port együtt azonosítja. Másik címre, eszközre vagy külön telepített alkalmazásba nincs automatikus átvitel. Azonos eredet külön útvonalai ugyanazt a mentést érhetik el. Teszteléskor ne töröljünk meglévő mentést.

## Eszközpróba

| Eszköz | Első indítás |
| --- | --- |
| 12,9″ iPad Pro, 2. gen., iPadOS 17 | Safari → Megosztás → Főképernyőhöz adás. Első indítás az ikonról hálózattal. |
| Android | Chrome → menü → Alkalmazás telepítése vagy Hozzáadás a kezdőképernyőhöz. Indítás az ikonról hálózattal. |

- A fogaskerék alatt várjuk meg az offline elérhetőség jelzését. Fordítsuk el a készüléket mindkét irányba. Fekve ellenőrizzük a szereplők érintését, az ékezeteket és a gombok helyét.
- Új játékban oldjuk meg a deszkás példát. Zárjuk be a játékot. Repülő üzemmódban és kikapcsolt Wi-Fi mellett nyissuk meg újra. A félkész hídnak és az almás feladatnak kell következnie.
- Fejezzük be a hidat, indítsuk újra offline, majd gyakoroljunk. A híd megmarad és a számláló egy csillagot mutat. Figyeljük meg az építés folyamatosságát és a tündér szárnyának, Mogyoró bajuszának olvashatóságát.
- Jegyezzük fel a készüléket, a rendszer és böngésző verzióját, a commitot és a hibás lépést. Személyes adatot ne rögzítsünk.

## Frissítés és visszaállítás

Az előző működő csomagot és commitot őrizzük meg. Hiba esetén ugyanarra a címre az előző ellenőrzött csomagot állítsuk vissza. Hálózattal nyissuk meg, majd zárjuk be az összes régi játékablakot, hogy az új service worker aktiválódjon. Újranyitáskor ellenőrizzük a verziófeliratot, a mentést és még egyszer az offline indulást. A v0.1 és a v0.2 mentési sémája azonos.
