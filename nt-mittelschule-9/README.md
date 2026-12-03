# Natur und Technik 9 · Bavarian Mittelschule

An offline German-language learning package for the whole subject Natur und Technik in Grade 9 (LehrplanPLUS Bayern): chemistry, biology and physics in all four Lernbereiche. The Regelklasse path (R9) has 36 lessons. The Mittlere-Reife-Klasse path (M9) has 47: it shares 35 lessons with the Regelklasse and adds 12 of its own. One lesson, plant and animal cell, belongs to R9 only. The ZAM cell has 48 atoms with 144 recall cards.

| Stage | Section | R9 | M9 |
| --- | --- | --- | --- |
| 1 Wie Forschende arbeiten | LB 1 Naturwissenschaftliches Arbeiten | 3 | 3 |
| 2 Organische Rohstoffe | 2.1 Organische Rohstoffe | 3 | 3 |
| 3 Kohlenwasserstoffe | 2.2 Kohlenwasserstoffe | 2 | 5 |
| 4 Kunststoffe | 2.3 Kunststoffe | 2 | 3 |
| 5 Alkohole und Kohlenhydrate | 2.4 Biomoleküle: Alkohole und Kohlenhydrate | 4 | 5 |
| 6 Zellen und Erbgut | 3.1 Zellen – Bausteine des Lebens | 5 | 6 |
| 7 Angewandte Genetik | 3.2 Angewandte Genetik | 3 | 4 |
| 8 Radioaktivität | 4.1 Grundlagen der Radioaktivität | 4 | 5 |
| 9 Kernenergie | 4.2 Kernenergie | 2 | 2 |
| 10 Energieversorgung im Wandel | 4.3 Energieversorgung im Wandel | 2 | 2 |
| 11 Nervensystem | 4.4 Grundlagen der Kommunikation: Informationsaufnahme und -verarbeitung beim Menschen | 3 | 5 |
| 12 Kommunikations- und Informationstechnik | 4.5 Kommunikations- und Informationstechnik | 3 | 4 |

Each lesson has these parts:

- an explanation with a worked example and a Merksatz
- entries for the Merksätze view
- a quick check
- a drawn model with controls and three lab goals
- three exercise generators, each with a guided Level 1 and a transfer Level 2

A lesson is complete after the quick check, the three lab goals and three correct Level 1 tasks. Three correct Level 2 tasks on top mark the transfer as mastered (🦅).

Choose your class in **Lernpfad**. Each lesson has a direct link, for example `#lesson=halbwertszeit&level=2`. Progress stays in the browser. In ZAM Studio, choose **Lern-Karten → Importieren → Aus der ZAM Academy** to find the cell `zam-academy:nt-mittelschule-9`.

The lessons on alcohol link only state or non-profit services. The [curriculum and card notes](../docs/nt-mittelschule-9-coverage.md) describe the scope, the models and the check against existing ZAM cells.

```sh
npm ci
npm run dev          # http://localhost:5330/nt-mittelschule-9/
npm run typecheck
npm test
npm run build
npm run package:zip  # release/ZAM-Academy-Natur-und-Technik-9-Mittelschule-offline.zip
node scripts/check-curriculum.mjs                   # committed snapshots in tests/fixtures (CI runs this)
node scripts/check-curriculum.mjs R9.html M9.html   # live pages, fetched with a browser User-Agent
```

Version 0.0. Teacher review is open.
