# Natur und Technik 8 · Bavarian Mittelschule

An offline German-language learning package for the whole subject Natur und Technik in Grade 8 (LehrplanPLUS Bayern): physics, biology and chemistry in all four Lernbereiche. The Regelklasse path has 56 lessons; the Mittlere-Reife-Klasse path adds 17 lessons. The ZAM cell has 73 atoms with 219 recall and transfer cards.

| Stage | Section | R8 | M8 |
| --- | --- | --- | --- |
| 1 Wie Forschende arbeiten | LB 1 Naturwissenschaftliches Arbeiten | 2 | 2 |
| 2 Magnete, Elektromagnete und Motoren | 2.1 Magnetismus, Elektromagnetismus | 8 | 10 |
| 3 Induktion, Generator und Transformator | 2.2 Elektromagnetische Induktion | 4 | 7 |
| 4 Energie und elektrische Leistung | 2.3 Energie und elektrische Leistung | 6 | 7 |
| 5 Energieversorgung durch Kraftwerke | 2.4 Energieversorgung durch Kraftwerke | 3 | 4 |
| 6 Energie bei chemischen Reaktionen | 2.5 Energetische Betrachtung von chemischen Reaktionen | 2 | 3 |
| 7 Mikroorganismen | 3.1 Bedeutung von Mikroorganismen | 2 | 3 |
| 8 Infektionskrankheiten | 3.2 Infektionskrankheiten | 4 | 5 |
| 9 Genussmittel, Drogen und Abhängigkeit | 3.3 Genussmittel und Drogen, Abhängigkeit | 4 | 4 |
| 10 Entwicklung und Sexualität | 3.4 Individualentwicklung und Sexualität | 5 | 5 |
| 11 Schall und Gehör | 3.5 Schall und Gehör | 4 | 5 |
| 12 Atome, Ionen und Ionenbindung | 4.1 Aufbau der Materie | 3 | 5 |
| 13 Chemische Reaktionen erkennen | 4.2 Chemische Reaktionen | 2 | 3 |
| 14 Säuren und Basen | 4.3 Saure und basische Lösungen | 4 | 5 |
| 15 Salze | 4.4 Salze | 3 | 5 |

Each lesson has an explanation with a worked example and a Merksatz, entries for the Merksätze view, a quick check, a drawn model with controls and three lab goals, and three exercise generators with a guided Level 1 and a transfer Level 2. A lesson is complete after the quick check, the three lab goals and three Level-1 tasks. Each stage has its own accent colour.

Choose your class in **Lernpfad**. Each lesson has a direct link, for example `#lesson=neutralisation&level=2`. Progress stays in the browser. In ZAM Studio, choose **Lern-Karten → Importieren → Aus der ZAM Academy** to find the cell `zam-academy:nt-mittelschule-8`.

The lessons on addiction and sexuality link only state or non-profit help services. The [curriculum and card notes](../docs/nt-mittelschule-8-coverage.md) describe the scope, the models and the check against existing ZAM cells.

```sh
npm ci
npm run dev          # http://localhost:5312/nt-mittelschule-8/
npm run typecheck
npm test
npm run build
npm run package:zip  # release/ZAM-Academy-Natur-und-Technik-8-Mittelschule-offline.zip
node scripts/check-curriculum.mjs R8.html M8.html   # official pages, fetched with a browser User-Agent
```

Version 0.0. Teacher review is open.
