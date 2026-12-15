# MateKaland

Magyar nyelvű, mesés matematikai kalandjáték második osztályos gyerekeknek. A játékos matematikai küldetésekkel építi és díszíti saját varázsfaluját. Az élmény célja a kíváncsiság és a sikerélmény, nem a gyorsaság vagy a verseny.

**Állapot** – A tervezési szakasz után elkészült az első játszható v0.1 prototípus, ideiglenes grafikával. **Célplatform:** érintős iPad Safari, telepíthető PWA, első online betöltés után offline játék. Android és asztali böngésző másodlagos cél.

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

A jóváhagyott második logó grafikai része a vizuális etalon: [approved-branding.png](assets/concepts/approved-branding.png). A dokumentációs alsó rész levágva. A repó nyilvános: személyes gyermekadatokat, API-kulcsokat vagy tisztázatlan licencű anyagokat nem tárolunk benne. A projekt megnevezése mindig MateKaland (nagy K). A licenc és a terjesztés végleges feltételei még eldöntendők.

## A v0.1 kipróbálása

Node.js 24 és npm szükséges. A projekt gyökerében futtasd az alábbi parancsokat.

```sh
npm ci
npm run dev
```

Nyisd meg a Vite által kiírt helyi címet fekvő nézetben. Koppints a kalapácsra, számold meg a hiányzó deszkákat, majd segíts Mogyorónak az almákkal. A híd és a csillag megmarad újranyitás után. A zöld nyíllal új jutalom nélkül gyakorolhatsz.

- [Telepítés, tesztek és iPad-ellenőrzőlista](docs/PROTOTYPE.md)
- [A végleges grafikák gyártási listája](docs/ASSETS_V0_1.md)
- Képernyőképek a [faluról](docs/screenshots/falu.jpg), a [deszkákról](docs/screenshots/deszkak.jpg), az [almákról](docs/screenshots/almak.jpg) és az [elkészült hídról](docs/screenshots/hid.jpg)

![MateKaland – A hídépítés kezdete](docs/screenshots/falu.jpg)
