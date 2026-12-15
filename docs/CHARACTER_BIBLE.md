# MateKaland – egységes karakterbiblia
**Verzió:** 1.0, dokumentációs átadás | **Dátum:** 2026-12-15
Mind az öt karakter és kreatív irány projektgazdai jóváhagyást kapott. A négy teljesen hozzáférhető biblia tartalmi egységesítését elvégeztük; a tündér eredeti teljes szövege nem hozzáférhető, rekonstrukciója külön jelölt ellenőrzési tétel. Ez a kötet a közös szabályok és az öt részletes fájl belépőpontja, nem kész játékfunkciók listája.

## Szereplők
| ID | Név | Egyedi szerep | Fő érték | Részletes biblia |
|---|---|---|---|---|
| fairy | Szivárvány tündér | kísérő, útmutató, segítség | biztonság, varázslat | [FAIRY](characters/FAIRY.md) |
| hedgehog | Tövis | építő, javító | türelem, kitartás | [HEDGEHOG](characters/HEDGEHOG.md) |
| rabbit | Mogyoró | kertész, játszótárs | kíváncsiság, játék | [RABBIT](characters/RABBIT.md) |
| fox | Furfang | felfedező, térképész, feltaláló | leleményesség, logika | [FOX](characters/FOX.md) |
| girl | Kislány (helyi becenév) | irányítható játékos | kreativitás, önállóság | [GIRL](characters/GIRL.md) |

## Vizuális és tartalmi hierarchia
1. [Öt jóváhagyott karakterlap](../assets/characters/reference-sheets/README.md): a konkrét szereplő külseje.
2. [Jóváhagyott logó](../assets/concepts/approved-branding.png): világ, színvilág és márka.
3. Ez a dokumentum és a részletes bibliák: személyiség, kommunikáció, szerepkör, pedagógiai és játékmeneti szabály.
4. Prototípus-exportok és hangulati inspirációk: nem automatikusan jóváhagyott végleges assetek. Az eredeti PNG-k változatlanok. Konfliktusnál ne változtass találomra; jelentsd és kérj kreatív döntést. A tündér hiányzó eredeti bibliáját nem írhatja felül rekonstrukció.
## Közös kánon
- A Varázsvölgy békés mesevilág, a varázsköd nem gonosz. Nincs fenyegetés, határidő, megszégyenítés, bűntudatkeltés.
- A játékos a főhős; az állatok társak, a tündér útmutató. Számolásból kézzelfogható világváltozás születik.
- A varázsfalu közös hely, a Varázsvölgy a tágabb világ. A nevek magyar megjelenítése a táblázat szerint; a kódbeli ID stabil, nem lokalizált. A játékos neve nem kerül a nyilvános repóba.
- A matematikai hiba nem büntetendő: elsőre biztatás, másodszor konkrét szemléltetés, végül bemutatott megoldás és hasonló feladat. A segítséggel elért siker is siker. Nincs időnyomás, ranglista, jegy, negatív pont.
- Szabad játék, önálló választás, visszavonható építés, tartós jutalmak. Nincs energia, napi sorozat, várakozási kényszer, mikrotranzakció, távolléti büntetés.
- Magyar UI, felirat, kihagyható/ismételhető hang, visszafogott animáció, csökkentett mozgás. Az avatár hangja külön némítható. Nincs külső TTS futásidőben.
## Kapcsolati háló
| Páros | Dinamika |
|---|---|
| Tündér–Tövis | lelkesítés és megvalósítás |
| Tündér–Mogyoró | útmutatás és játékosság |
| Tündér–Furfang | csoda és tudomány |
| Tövis–Mogyoró | rendezett munka és kedves káosz |
| Tövis–Furfang | kivitelezés és tervezés |
| Mogyoró–Furfang | spontán és tervezett felfedezés |
| Kislány–mind | egyenrangú együttműködés, önálló döntés |
## Összekötő történet
Érkezés → hídépítés (Tövis, Mogyoró) → kert és otthon → térkép és új ösvények (Furfang) → varázsköd feloldása → közös völgyi kaland → folytatható szabad játék. A gondolatvarázs vizuális visszajelzés, nem valuta. A Mogyoró-csodakert, Furfang-műhely, kislány otthona egymással összekapcsolható, nem egymást kizáró fejlődési utak. A pontos fejezetgráf és grafikák még gyártási tervek.
## Kapcsolódó dokumentáció
- [Fejlesztői integrációs specifikáció](CHARACTER_IMPLEMENTATION.md)
- [Kreatív és fejlesztési backlog](CHARACTER_BACKLOG.md)
- [Szinkrontervezési indulókészlet](CHARACTER_DIALOGUE_SEED.md)
- [Történeti alap](STORYBOARD.md), [matematikai terv](MATH_DESIGN.md), [hangterv](AUDIO_PLAN.md), [vizuális útmutató](VISUAL_GUIDE.md)
