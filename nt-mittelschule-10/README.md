# Natur und Technik 10 · Bavarian Mittelschule

An offline German-language learning package for the whole subject Natur und Technik in Grade 10 of the Mittelschule (LehrplanPLUS Bayern). Only the Mittlere-Reife-Klasse (M10) has a Grade 10, so there is one learning path. It has 38 lessons in nine stages, covering chemistry, biology and physics in all four Lernbereiche. The ZAM cell has 38 atoms with 114 recall cards.

| Stage | Section | Lessons |
| --- | --- | --- |
| 1 Naturwissenschaftlich arbeiten | LB 1 Naturwissenschaftliches Arbeiten | 3 |
| 2 Lebensgrundlage digitale Technik | LB 2 Lebensgrundlage digitale Technik | 7 |
| 3 Das Gehirn | 3.1 Das Gehirn | 3 |
| 4 Steuerung durch Hormone | 3.2 Steuerung und Regelung von Körperfunktionen durch Hormone | 3 |
| 5 Vererbung und Evolution | 3.3 Vererbung, Evolution | 3 |
| 6 Zellkern im Blickpunkt der Forschung | 3.4 Zellkern im Blickpunkt der Forschung | 5 |
| 7 Periodensystem und chemische Bindungen | 4.1 Periodensystem und chemische Bindungen | 5 |
| 8 Chemie des Kohlenstoffs | 4.2 Chemie des Kohlenstoffs | 5 |
| 9 Lineare und beschleunigte Bewegungen | 4.3 Lineare und beschleunigte Bewegungen | 4 |

Each lesson has these parts:

- an explanation with a worked example and a Merksatz
- entries for the Merksätze view
- a quick check
- a drawn model with controls and three lab goals
- three exercise generators, each with a guided Level 1 and a transfer Level 2

A lesson is complete after the quick check, the three lab goals and three correct Level 1 tasks. Three correct Level 2 tasks on top mark the transfer as mastered (🦅).

Each lesson has a direct link, for example `#lesson=bremsweg&level=2`. Progress stays in the browser. In ZAM Studio, choose **Lern-Karten → Importieren → Aus der ZAM Academy** to find the cell `zam-academy:nt-mittelschule-10`.

The [curriculum and card notes](../docs/nt-mittelschule-10-coverage.md) describe the scope, the models and the check against existing ZAM cells.

```sh
npm ci
npm run dev          # http://localhost:5344/nt-mittelschule-10/
npm run typecheck
npm test
npm run build
npm run package:zip  # release/ZAM-Academy-Natur-und-Technik-10-Mittelschule-offline.zip
node scripts/check-curriculum.mjs            # committed snapshot in tests/fixtures (CI runs this)
node scripts/check-curriculum.mjs M10.html   # live page, fetched with a browser User-Agent
```

Version 0.0. Teacher review is open.
