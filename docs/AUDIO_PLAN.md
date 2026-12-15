# Magyar szinkron és hangrendszer

A hanganyag előre generált, helyi fájl; futásidőben nincs külső TTS vagy hálózati függőség. Első verzióban a felirat az alap, a hang opcionális. A valódi karakterhangok csak jóváhagyott szöveg és próbahang után készülnek.

## Gyártási folyamat
1. Küldetésgráf, mondatlista stabil azonosítókkal, szereplő, magyar szöveg, érzelem, jelenet, változat.
2. Ingyenes hangpróbák, magyar kiejtés és hangszín kézi ellenőrzése. A feltételeket, terjesztési jogokat és aktuális árakat az előfizetés előtt ellenőrizzük.
3. Költségbecslés modell és karakterszám alapján; tartalék újragenerálásra. Fizetős csomag csak külön jóváhagyással, lehetőleg egy gyártási hónap.
4. Voice Studio helyi segédprogram: ElevenLabs API, batch szintézis, előzetes dry-run, költségplafon, visszafogott párhuzamosság, folytatható futás, hibajegyzék, újragenerálás csak kiválasztott sorokra. Ne ismételje automatikusan a már sikeres kérést.
5. Magyar kiejtés, hangerő, karakterkonzisztencia ellenőrzése; export MP3 + manifest + licencjegyzék.

## Szövegkönyv-séma
CSV UTF-8 vagy JSON: id, characterId, textHu, emotion, sceneId, variant, status. Külön helyi voiceId mapping; API-kulcs környezeti változóban, sosem a repóban, PWA-ban, naplóban. Stabil fájlút: audio/voices/{characterId}/{id}.mp3. Manifest: szöveg, fájlút, időtartam, hash, modell, jóváhagyási állapot. Az érzelmek pontossága modellfüggő és tesztelendő. Dinamikus feladatokhoz hangosítás később (véges mondatkészlet vagy gondosan tesztelt számhangok); teljes magyar felirat mindenképp.

## Játékbeli hang
Felhasználói érintés után indulhat hang iOS-en. Külön zene, effekt, beszéd hangerő és némítás; beszéd közben zene halkul. Ne játsszon egyszerre több dialógust. Felirat, ismétlés és kihagyás; megszakításkor álljon le. Egyszerű szájmozgás és arckifejezés, nem kell teljes fonéma-szinkron az első verzióban. Jogtisztázott vagy saját zene/effekt, forrásjegyzékkel.
