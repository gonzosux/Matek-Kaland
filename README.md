# MateKaland

Magyar nyelvű, mesés matematikai kalandjáték második osztályos gyerekeknek. A játékos matematikai küldetésekkel építi és díszíti saját varázsfaluját. Az élmény célja a kíváncsiság és a sikerélmény, nem a gyorsaság vagy a verseny.

**Állapot** – A v0.2.1 az eszközpróbát készíti elő. A v0.2 látványterve jóváhagyásra vár. A v0.1 mentése és két feladata megmaradt. **Célplatform:** érintős iPad Safari, telepíthető PWA, első online betöltés után offline játék. Android és asztali böngésző másodlagos cél.

## Dokumentáció
- [Projektleírás](PROJECT_BRIEF.md)
- [Fejlesztési ütemterv](ROADMAP.md)
- [Feladatlista](TASKS.md)
- [Codex munkaszabályok](AGENTS.md)
- [Vizuális irány](docs/VISUAL_GUIDE.md)
- [Történet és karakterek](docs/STORYBOARD.md)
- [Matematikai tartalom](docs/MATH_DESIGN.md)
- [Szinkron és hang](docs/AUDIO_PLAN.md)
- [Technikai terv](docs/TECHNICAL_DESIGN.md)
- [Első Codex feladat](docs/CODEX_FIRST_TASK.md)

A világ stílusát a [jóváhagyott logó](assets/concepts/approved-branding.png), a szereplők külsejét az [öt jóváhagyott karakterlap](assets/characters/reference-sheets/README.md) határozza meg. A repó nyilvános: személyes gyermekadatokat, API-kulcsokat vagy tisztázatlan licencű anyagokat nem tárolunk benne. A projekt megnevezése mindig MateKaland (nagy K). A licenc és a terjesztés végleges feltételei még eldöntendők.

## A v0.2.1 kipróbálása

Node.js 24 és npm szükséges. A projekt gyökerében futtasd az alábbi parancsokat.

```sh
npm ci
npm run dev
```

Nyisd meg a Vite által kiírt helyi címet fekvő nézetben. Koppints a kalapácsra, számold meg a hiányzó deszkákat, majd segíts Mogyorónak az almákkal. A híd és a csillag megmarad újranyitás után. A zöld nyíllal új jutalom nélkül gyakorolhatsz.

- [v0.2.1 – mérések és teszteredmények](docs/DEVICE_V0_2_1.md)
- [Vizuális beszámoló és képernyőképek](docs/VISUAL_V0_2.md)
- [A karakterlapok és a játékbeli grafikák összevetése](docs/screenshots/karakterek.jpg)
- [Kézi kiadás és telepítés iPadre és Androidra, lépésről lépésre](docs/HTTPS_TEST.md)
- [Telepítés, tesztek és iPad-ellenőrzőlista](docs/PROTOTYPE.md)
- [A végleges grafikák gyártási listája](docs/ASSETS_V0_1.md)
- Képernyőképek a [faluról](docs/screenshots/falu.jpg), a [deszkákról](docs/screenshots/deszkak.jpg), az [almákról](docs/screenshots/almak.jpg) és az [elkészült hídról](docs/screenshots/hid.jpg)

![MateKaland – A hídépítés kezdete](docs/screenshots/falu.jpg)
