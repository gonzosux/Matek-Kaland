# MateKaland – magyar szinkron induló szövegkönyve
**Státusz:** szövegminták és munkalista; nem végleges felvételi lista. Nincs hanggenerálás, hangklónozás vagy fizetős művelet. A tündér eredeti bibliájának ellenőrzése nyitott. A táblázatból a későbbi Voice Studio CSV/JSON formátum készülhet az AUDIO_PLAN.md szerint.

| id | characterId | sceneId | emotion | textHu |
|---|---|---|---|---|
| fairy.welcome.001 | fairy | intro | welcome | Szia! Üdv a Varázsvölgyben! Segítesz egy kicsit szebbé tenni a falunkat? |
| fairy.bridge.hint.001 | fairy | bridge | encouraging | Nézd, tizenkét deszkánk már van. Számoljuk meg együtt, mennyi hiányzik a húszhoz! |
| fairy.retry.001 | fairy | bridge | encouraging | Próbáljuk meg másképpen! Nézd meg a kis deszkákat. |
| fairy.success.001 | fairy | bridge | happy | Sikerült! Most már elkészülhet a híd! |
| hedgehog.bridge.001 | hedgehog | bridge | neutral | Hoztam néhány deszkát a hídhoz. |
| hedgehog.bridge.hint.001 | hedgehog | bridge | encouraging | Semmi baj, számoljuk meg együtt újra. |
| hedgehog.bridge.success.001 | hedgehog | bridge | proud | Készen is van! Erre már át lehet kelni! |
| hedgehog.ambient.001 | hedgehog | village | neutral | A deszkák nem számolják meg magukat, az egyszer biztos. |
| rabbit.welcome.001 | rabbit | village | welcome | Sziaaa! De jó, hogy megjöttél! |
| rabbit.apples.001 | rabbit | bridge | curious | Hoztam almát az építőknek. Segítesz megszámolni, mennyi maradt? |
| rabbit.retry.001 | rabbit | garden | encouraging | Várj csak, számoljuk meg lassabban! |
| rabbit.success.001 | rabbit | garden | happy | Juhúúú! Megcsináltuk! |
| rabbit.ambient.001 | rabbit | garden | happy | Elindultam répát szedni, aztán megláttam egy pillangót. A répák még mindig ott vannak. |
| fox.welcome.001 | fox | village | welcome | Á, megérkezett a felfedezőtársam! |
| fox.quest.001 | fox | discovery | curious | A térképemen van egy hely, amelyről még semmit sem tudunk. |
| fox.retry.001 | fox | discovery | encouraging | Bontsuk kisebb részekre a feladatot! |
| fox.success.001 | fox | discovery | proud | Rejtély megoldva! Kiváló munka! |
| fox.ambient.001 | fox | workshop | happy | Három órán át terveztem egy ajtónyitó szerkezetet. Aztán Tövis megmutatta a kilincset. |
| girl.intro.001 | girl | intro | surprised | Hű, de gyönyörű itt minden! |
| girl.discover.001 | girl | discovery | curious | Vajon mi lehet arra? |
| girl.help.001 | girl | bridge | neutral | Megmutatod, hogyan kell? |
| girl.success.001 | girl | bridge | happy | Megcsináltuk! |
| girl.build.001 | girl | home | curious | Szerintem ide jól illene valami szép! |

Minden sor variant=1, status=draft. A konkrét számokat tartalmazó sor csak a hozzá tartozó feladatszámoknál játszható le. A visszajelzés ne ígérjen készen lévő hidat a félkész állapotban. A megszólítás általános; gyermeknév nem kerül forrásba vagy külső TTS-be.

## Hangpróba és becslés
Tündér kb. 350 (korábbi előzetes terv, eredeti szöveg ellenőrzendő), Tövis még nincs végleges darabszám (első körben 3–5 próbamondat), Mogyoró 300, Furfang 350, kislány 200. Ezek tervezési becslések, összesen kb. 1200 + Tövis, nem fizetési vagy gyártási kötelezettség. A végleges szövegkönyv a jóváhagyott küldetésekhez igazodik. Hangok külön engedélyezett próba után, azonos kiejtés és hangkarakter, dokumentált jogok. Hang hiányában az alkalmazás teljes értékű feliratos élményt biztosít.
