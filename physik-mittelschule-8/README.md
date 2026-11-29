# Physik in Natur und Technik 8 · Bavarian Mittelschule

An offline German-language learning package for the physics part of Natur und Technik in Grade 8 (LehrplanPLUS Bayern). The Regelklasse path has 27 lessons; the Mittlere-Reife-Klasse path adds eight lessons (relay, right-hand rule, amplitude and period, motor and generator, transformer currents, E = P · t, power-plant comparison, amplitude and loudness). The ZAM cell has 105 recall and transfer cards.

| Stage | Section | R8 | M8 |
| --- | --- | --- | --- |
| 1 Wie Forschende arbeiten | LB 1 Naturwissenschaftliches Arbeiten | 2 | 2 |
| 2 Magnete, Elektromagnete und Motoren | 2.1 Magnetismus, Elektromagnetismus | 8 | 10 |
| 3 Induktion, Generator und Transformator | 2.2 Elektromagnetische Induktion | 4 | 7 |
| 4 Energie und elektrische Leistung | 2.3 Energie und elektrische Leistung | 6 | 7 |
| 5 Energieversorgung durch Kraftwerke | 2.4 Energieversorgung durch Kraftwerke | 3 | 4 |
| 6 Schall und Gehör | 3.5 Schall und Gehör | 4 | 5 |

Each lesson has an explanation with a worked example and a Merksatz, formulas for the Merksätze view, a quick check, a drawn model with controls and three lab goals, and three exercise generators with a guided Level 1 and a transfer Level 2. A lesson is complete after the quick check, the three lab goals and three Level-1 tasks.

Choose your class in **Lernpfad**. Each lesson has a direct link, for example `#lesson=transformator&level=2`. Progress stays in the browser. In ZAM Studio, choose **Lern-Karten → Importieren → Aus der ZAM Academy** to find the cell `zam-academy:physik-mittelschule-8`.

Sections 2.5 and 3.1 to 4.4 of Natur und Technik 8 (chemistry and biology) are not part of this package. The [curriculum and card notes](../docs/physik-mittelschule-8-coverage.md) describe the scope, the models and the check against existing ZAM cells.

```sh
npm ci
npm run dev          # http://localhost:5312/physik-mittelschule-8/
npm run typecheck
npm test
npm run build
npm run package:zip  # release/ZAM-Academy-Physik-8-Mittelschule-offline.zip
node scripts/check-curriculum.mjs R8.html M8.html   # official pages, fetched with a browser User-Agent
```

Version 0.0. Teacher review is open.
