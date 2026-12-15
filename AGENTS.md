# Codex munkaszabályok

Minden feladat előtt olvasd el a README.md, PROJECT_BRIEF.md, ROADMAP.md, TASKS.md és az érintett docs fájlokat. A v0.1 eredeti feladatát a docs/CODEX_FIRST_TASK.md, a v0.2 látványtervét a docs/VISUAL_V0_2.md dokumentálja. A már meglévő fájlokat és munkát őrizd meg.

- A játék neve MateKaland. Magyar UI, eredeti mesés rajzfilmstílus; a jóváhagyott képek a vizuális igazságforrás. Ha hiányoznak, jelezd, használj egyértelműen ideiglenes grafikát; ne állítsd véglegesnek és ne találj ki eltérő stílust.
- Ellenőrizd vizuálisan az assets/concepts/approved-branding.png képet és az assets/characters/reference-sheets/README.md mind az öt jóváhagyott PNG-jét. Az eredetiek változatlanul maradnak. A karakterlap határozza meg a karakter pontos megjelenését. A játékba külön átlátszó pózokat exportálj a public/art/characters alatt. A játékbeli változatokat a projektgazda külön hagyja jóvá.
- Célhardver: iPad Pro 12,9″ 2. gen, iPadOS 17 Safari. Érintés elsődleges. Offline első sikeres cache után; ne igényelj backend szolgáltatást.
- Kis lépések, jól tesztelt TypeScript, minimális függőség, lockfile. Ne generálj feleslegesen nagy binárisokat.
- Nincs gyermekadat, API-kulcs, hitelesítő adat, telemetria, reklám vagy fizetős szolgáltatás automatikus használata. Ne adj hozzá tisztázatlan licencű anyagot.
- Matematikai hibánál türelmes segítség; nincs büntetés. A feladatgenerátor mindig ellenőrizhető helyes választ adjon.
- Dolgozz feature ágon; ne írj felül főágat erőszakkal. Kérj review-t a merge előtt. Futtasd a buildet és teszteket, jelentsd az elmaradt vagy sikertelen ellenőrzéseket; ne állíts valós iPad tesztet, ha nem történt.
- Módosítsd a TASKS.md-t csak ténylegesen teljesített, ellenőrzött tételeknél. A végén add meg a változtatásokat, indítási parancsokat, teszteredményeket, fennmaradó korlátokat.
