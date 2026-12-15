# Codex – első fejlesztési feladat (v0.1)

A projektgazda által elindítandó Codex feladat, nem futó munka. Először olvasd el az AGENTS.md-t, a projektleírást és az összes docs fájlt. Ellenőrizd a referencia képeket az assets/concepts alatt. Dolgozz feature/vertical-slice-v0-1 ágon, a main megőrzésével; az elkészült változást review-ra szánt PR-ban mutasd be, ne merge-öld automatikusan.

## Konkrét cél
Készíts egy ténylegesen működő, érintéssel játszható, magyar nyelvű, offline-képes prototípust. Egy kis tisztás, ház, patak, hídhely, vezető tündér. A játékos megérinti a hídhelyet, megold két kis feladatot (hiányzó összeadandó és kivonás), jutalmat kap és a híd felépül. Mentés után újranyitva a híd megmarad. A játék nem tartalmaz reklámot, vásárlást, időnyomást vagy adatgyűjtést.

## Munkasorrend
1. Vizsgáld meg a repót és a referenciákat. Írd le röviden a technikai döntéseket és a hiányzó asseteket. A dokumentumokból ne törölj.
2. Vite + TypeScript + Phaser 3 projekt, npm scripts (dev, typecheck, test, build), lockfile, moduláris felépítés.
3. Falujelenet, pointer/egér vezérlés, magyar feladatnézet és vizuális támpont, helyes/helytelen válasz kezelése, jutalom és építés.
4. Verziózott mentés, újranyitás, magyar hibajelzések. PWA manifest és offline cache; a Pages alkönyvtárban is működjön.
5. Egységtesztek és böngészős smoke teszt, CI build, telepítési útmutató. Képernyőkép a faluról és feladatról.
6. TASKS.md frissítése a ténylegesen elkészült elemekkel; összefoglaló és PR. A még nem igazolt követelményeket jelöld külön.

## Elfogadási kritériumok
- npm ci, npm run typecheck, npm test és npm run build sikeres (a scriptnevek dokumentálva).
- A két feladat helyes válasza matematikailag valid; rossz válasz után magyar segítség, nincs büntetés.
- Híd egyszer épül és a jutalom nem duplikálható. Mentés és offline újranyitás tesztelve, hibás mentés kezelve.
- Fekvő 4:3 nézetben a nagy gombok érintéssel működnek; portréban világos útmutatás. Nem kell regisztrálni.
- A jóváhagyott kép művészeti irányát tartsd. Ha nincsenek kész sprite-ok, egyértelműen jelölt helyőrzőkkel működjön a prototípus; ezek ne váljanak végleges art stílussá. Külön assetlista méretekkel és szükséges nézetekkel.
- Ne rendelj fizetős hangot, ne készíts teljes játékot, ne használj valós gyermekadatot. A fizikai cél-iPad teszt a projektgazda feladata, amíg nem történik meg, jelöld függőnek.
