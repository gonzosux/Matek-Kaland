# MateKaland – karakterrendszer fejlesztői specifikáció
**Státusz:** jóváhagyott kreatív irányokból származtatott megvalósítási terv; az API-k és adatsémák javaslatok, nem már létező implementáció. Olvasd el a [karakterbibliát](CHARACTER_BIBLE.md), AGENTS.md-t, a technikai és matematikai tervet. Szivárványtündér eredeti, teljes jóváhagyott bibliája a characters/FAIRY.md fájlban található.

## 1. Integrációs sorrend és hatókör
A dokumentáció külön ágon készül, a v0.2.1 eszközteszt ágát nem módosítja. A v0.2 vizuális prototípus már öt szereplőt, hét WebP-pózt, TypeScript/Vite/Phaser 3 környezetet, két feladatot és helyi mentést tartalmaz. A v0.2.1 tényleges állapotát ellenőrizd az átadáskor, ne feltételezz kész eszköztesztet. Először a jóváhagyott technikai ág integrációja és valós eszközpróba, utána a karakterrendszer kis, tesztelhető lépésekben. Új feature ág; nincs önálló merge, publikálás, fizetős generálás.
A meglévő STORYBOARD.md névtáblája történeti állapot; a kanonikus nevek és szerepek a CHARACTER_BIBLE.md-ből származnak. README, AGENTS, ROADMAP és TASKS hivatkozásait a technikai és dokumentációs ág integrációjakor célzottan frissítsd, ne írj felül más munkát.

## 2. Adatmodell (javasolt TypeScript szerződés)
~~~ts
type CharacterId = 'fairy' | 'hedgehog' | 'rabbit' | 'fox' | 'girl';
type Emotion = 'neutral' | 'welcome' | 'curious' | 'thinking' | 'encouraging' | 'happy' | 'surprised' | 'proud' | 'calm';
type Pose = 'idle' | 'walk' | 'talk' | 'wave' | 'point' | 'think' | 'celebrate' | 'carry' | 'read_map' | 'pickup' | 'place';
interface CharacterDefinition {
  id: CharacterId;
  displayNameHu: string;
  defaultPose: Pose;
  assets: Partial<Record<Pose, string>>;
  fallbackPose: Pose;
  referenceSheet: string; // tooling only; not shipped in PWA
  avatar: boolean;
}
interface DialogueLine {
  id: string;
  characterId: CharacterId;
  textHu: string;
  emotion: Emotion;
  sceneId: string;
  variant: number;
  status: 'draft' | 'approved' | 'recorded' | 'verified';
  audioPath?: string;
}
~~~
Használd a meglévő src/art.ts azonosítóit és exportjait, ne hozz létre párhuzamos igazságforrást. A megjelenített név és ID legyen külön. A karakterenkénti egyedi akciók az alaptípus bővítései lehetnek, ne kényszerítsünk minden pózt minden szereplőre. Validáció: egyedi ID, ismert szereplő, létező fájl, helyes fallback, felirat akkor is, ha nincs hang. Szereplőnév: Szivárványtündér, Tövis, Mogyoró, Furfang, Kislány vagy helyi becenév.

## 3. Állapotgép és vizuális kezelés
Állapotok: idle, walking, interacting, speaking, task, celebrating, ambient. Feladat és párbeszéd előnyt élvez a háttértevékenységgel szemben; megszakítás után visszaállás idle-ba. Egy karakter egyszerre egy fő akciót végez. Tárgyak (deszka, alma, térkép) az akcióhoz tartoznak, nem állandóan a karakterhez. Kész hídnál Tövis nem cipel. Számlálható tárgyak külön réteg, egyértelmű vizuális határ. Pózváltásnál azonos talajhorgony és méretarány; ne ugráljon a figura. Hiányzó pózhoz semleges, jóváhagyott fallback; ha nincs ilyen, maradjon a régi prototípus egyértelműen jelölt korlátozással, ne generálj eltérő külsejű figurát. Animációk megállnak vagy állóképre váltanak reduced motion esetén, háttértevékenység feladatnál visszafogott. A látható mozgás ne zavarja az olvasást. Karakterlapok nem futásidejű assetek.

## 4. Asset gyártási szerződés
Forrás: assets/characters/reference-sheets/{fairy,hedgehog,rabbit,fox,girl}-character-sheet.png. Játékbeli export: public/art/characters/{id}/{pose}.webp; átlátszó sRGB, egységes horgony, perspektíva és árnyék, eredeti oldalarány. Méretezés és tömörítés valós iPaden mért memória alapján; ne rögzítsük vakon a 2× méretet. Master PNG külön gyártási forrásként, licenc és jóváhagyás jegyzékkel. Új póz: összehasonlító előnézet, sötét és világos háttér, nagyítás, kontúr/alpha ellenőrzés, jóváhagyás. Első kör: semleges póz mindenkinek, tündér mutat/tapsol (finom lebegés, négy szárny, pálca, külön rétegezett gesztus és varázshatás a jóváhagyott lap szerint), Tövis cipel/átad/pihen, Mogyoró integet/almát tart/letesz, Furfang térkép/elrak, kislány többirányú séta/mutat/épít. A teljes animációatlasz későbbi fázis. Ne írjuk felül az eredeti lapokat.

## 5. Küldetés, építés, tanulás
A feladatmotor legyen UI-független; egyértelmű helyes válasz, tesztelt generálás. Szereplő és jelenet azonosító kapcsolja össze a dialógust, matematikai feladatot és világváltozást. Javasolt küldetésmezők: id, prerequisites, hostCharacterId, taskIds, rewardIds, worldChanges, dialogueIds, replayable. Küldetés állapota: locked → available → active → completed. A gyakorlás nem duplikál történeti jutalmat. Idempotens teljesítés; segítséggel is jár a jutalom. Első függőleges szelet: meglévő két feladat (12 + ? = 20; 14 − 6 = ?) → híd három állapota → tartós egy csillag → szabad gyakorlás. Később szorzás egyenlő csoporttal, osztás maradék nélkül, adaptáció, varázsköd és kert. Szabad építés: inventory itemId/quantity, placementId/position/rotation; foglaltság- és területi ellenőrzés; visszavonás, tárolóba visszahelyezés; ne veszítsünk elemet hibás helyezéskor. Nincs időkorlát vagy véletlenszerű fizetős jutalom.

### Szivárványmágia és a hét szín (későbbi mérföldkő)
A [teljes tündérbiblia](characters/FAIRY.md) szerint a színek történeti értékeket képviselnek. Javasolt stabil ID-k: red (bátorság), orange (lelkesedés), yellow (öröm), green (fejlődés), blue (nyugalom), indigo (kíváncsiság), violet (képzelet). Egyedi, tartós, idempotens felébresztési állapot; hiba, kilépés és gyakorlás nem vonhatja vissza. Nincs költés, energia vagy időzített nyomás. Mind a hét szín egyesülése külön történeti esemény lehet; konkrét küldetéshozzárendelés még tervezendő. Szöveg és ikon is jelölje az értéket; reduced motion esetén álló fény, villogás nélkül. A tündér ruhája nem színeződik át. A Szivárványliget külön fejlesztendő terület, nem követelmény az első hídprototípushoz.
## 6. Mentés és adatvédelem
Őrizd meg a matekaland.bridge v1 mentést (step 0/1/2), és a v0.2.1 által esetleg hozzáadott mezőket. Új verzió csak dokumentált migrációval, hibás és ismeretlen újabb séma biztonságos kezelése, visszaállítási teszt. Később külön séma a történet, inventory, placement, journal, avatar kozmetika és helyi preferenciák számára. Csak helyi tárolás, nincs név alapú telemetria, nincs gyermekadat a repóban, felhőmentés nem feltétel. Becenév opcionális, módosítható és törölhető, a hangban általános megszólítás. Eltérő origin vagy böngészőprofil nem garantál mentésátvitelt. Offline első sikeres cache után; tárolóhiba esetén magyar figyelmeztetés.

## 7. Hang és hozzáférhetőség
Feliratos dialógus-rendszer stabil azonosítóval; nincs kötelező külső hang. Hangot felhasználói érintés után indíts, egyidejűleg egy beszéd, megszakításkor álljon le, ismételhető/kihagyható. Zene, effekt, beszéd és kislány külön némítható. A tündér tíz érzelmi hangváltozatát a FAIRY.md határozza meg; a javasolt Emotion típus bővíthető (pl. mysterious, farewell), a hanghatások ne nyomják el a beszédet. A felolvasott számok egyezzenek a feladattal; dinamikus feladatok teljes felirattal működjenek. Jogtiszta, engedélyezett magyar hangpróba, külön költségjóváhagyás. API-kulcs soha PWA-ban vagy repóban. Legalább 44 CSS px érintési cél, felirat kontraszt, billentyűzet/fókusz, ne csak szín kódolja a választ. Koppintásos alternatíva a húzáshoz. Csökkentett mozgás és villogásmentes varázshatások.

## 8. Elfogadási kritériumok
- Pontosan öt stabil ID; helyes magyar név; minden új asset a megfelelő referenciához hasonlítható.
- Minden jelenetben érvényes póz/fallback, nincs hiányzó kép, ugráló horgony vagy tartós deszka a kész híd után.
- Minden párbeszéd felirattal fut hang nélkül is, kihagyható/ismételhető; nincs negatív minősítés vagy időnyomás.
- A két meglévő feladat, részmentés, kész híd és jutalom régi mentésből is működik, offline újranyitás után is; nincs dupla csillag.
- npm ci, typecheck, unit teszt, build, e2e; új teszt: karakter-ID, fallback, dialógus, animációs megszakítás, reduced motion, mentés. A futtatott tesztek és valódi eszközmérések eredménye külön riport.
- Fizikai iPadOS 17 Safari/PWA és Android Chrome; 4:3, 16:9, 16:10; érintés, betöltés, memória, offline és vizuális ellenőrzés. Emuláció nem valós eszközteszt.
- A későbbi színmechanika tesztje: hét egyedi szín, helyes jelentések, mentés, nincs színvesztés hibánál, ismételt teljesítés nem duplikál eseményt; a varázshatás nem pusztán színnel közöl információt.
- A játékos számára a híd, kert, új ösvény és díszítés látható fejlődés, nem kényszer. Szülői/gyermekteszt visszajelzése nélkül nincs végleges UX-jóváhagyás.

## 9. Későbbre halasztva
Teljes animációk, teljes kert és műhely, szabad építés, térkép/köd, ruhatár, napló, dinamikus szinkron, fényképmód és teljes matematikai feladatbank külön, kis mérföldkövek. Ne valósítsd meg egyszerre mindet. A következő feladat sorrendjét a [backlog](CHARACTER_BACKLOG.md) rögzíti.
