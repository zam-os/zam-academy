# Natur und Technik 8 (Mittelschule): curriculum and card check

The Mittelschule teaches physics, biology and chemistry together in the subject Natur und Technik (`nt`). This package covers the whole Fachlehrplan of grade 8 for the Regelklasse (R8) and the Mittlere-Reife-Klasse (M8): all four Lernbereiche and all 15 sections. It is registered under the subject `nt`, so the atlas reaches it from Biologie, Chemie and Physik at Mittelschule grade 8. The package version is 0.0; teacher review is open.

The package started as a physics-only package (`physik-mittelschule-8`, PR 241) and was widened to the whole subject before its first merge. Because nothing had been published, the folder, cell id and `localStorage` keys were renamed to `nt-mittelschule-8` and the physics atoms kept their ULIDs.

## Curriculum

The official pages [Natur und Technik R8](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/8/nt/regelklasse) and [Natur und Technik M8](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/8/nt/mittlere-reife-klasse) were fetched live on 2026-11-29 with a browser User-Agent. Their SHA-256 values are in `nt-mittelschule-8/coverage.json`. They match the fingerprints that `nt-mittelschule-7/coverage.json` recorded for the same pages on 2026-11-20. The pages give no hours per section.

| Stage | Section | R8 | M8 | M8 additions |
| --- | --- | --- | --- | --- |
| 1 Wie Forschende arbeiten | LB 1 Naturwissenschaftliches Arbeiten | 2 | 2 | |
| 2 Magnete, Elektromagnete und Motoren | 2.1 Magnetismus, Elektromagnetismus | 8 | 10 | relay, right-hand rule |
| 3 Induktion, Generator und Transformator | 2.2 Elektromagnetische Induktion | 4 | 7 | amplitude and period, motor and generator, transformer currents |
| 4 Energie und elektrische Leistung | 2.3 Energie und elektrische Leistung | 6 | 7 | E = P · t = U · I · t |
| 5 Energieversorgung durch Kraftwerke | 2.4 Energieversorgung durch Kraftwerke | 3 | 4 | comparison of plant types |
| 6 Energie bei chemischen Reaktionen | 2.5 Energetische Betrachtung von chemischen Reaktionen | 2 | 3 | reversibility (water synthesis and electrolysis) |
| 7 Mikroorganismen | 3.1 Bedeutung von Mikroorganismen | 2 | 3 | bacterial, plant and animal cells compared |
| 8 Infektionskrankheiten | 3.2 Infektionskrankheiten | 4 | 5 | antibodies, memory cells, active and passive immunisation |
| 9 Genussmittel, Drogen und Abhängigkeit | 3.3 Genussmittel und Drogen, Abhängigkeit | 4 | 4 | |
| 10 Entwicklung und Sexualität | 3.4 Individualentwicklung und Sexualität | 5 | 5 | |
| 11 Schall und Gehör | 3.5 Schall und Gehör | 4 | 5 | amplitude and loudness |
| 12 Atome, Ionen und Ionenbindung | 4.1 Aufbau der Materie | 3 | 5 | Valenzstrichschreibweise, formula equations |
| 13 Chemische Reaktionen erkennen | 4.2 Chemische Reaktionen | 2 | 3 | conservation of mass |
| 14 Säuren und Basen | 4.3 Saure und basische Lösungen | 4 | 5 | proton donors and acceptors |
| 15 Salze | 4.4 Salze | 3 | 5 | salts from metal or metal oxide and acid, chloride and sulfate tests |

The Regelklasse path has 56 lessons, the M path 73 (17 M-only lessons). Each stage has its own accent colour. `coverage.json` maps all 58 R8 and 63 M8 expectations to lessons of their own track; every lesson serves at least one expectation of its track. 48 R8 and 53 M8 rows are `implemented`. Ten rows per track are `supported`, because the activity itself happens outside the app: carrying out real investigations, writing a real protocol, handling lab equipment, discussing in groups, doing research (LB 1), sketching field lines on paper (2.1), real induction experiments (2.2), using coping strategies in a real crisis (3.3), testing real solutions with indicators (4.3) and real flame and ion tests (4.4). The labs model these steps.

`node scripts/check-curriculum.mjs <R8.html> <M8.html>` (from the package folder) checks both snapshot fingerprints and that the rows of every section match the official wording and order exactly. Result on 2026-11-29: "R8: 58 verbatim expectations in 15 sections; zero missing or changed." and "M8: 63 verbatim expectations in 15 sections; zero missing or changed."

### Neighbouring grades

NT 7 (R7, M7) teaches voltage, current and resistance, the particle model of air, atoms and the composition of air, and breathing and circulation. The lessons here build on that: circuits, the electron model, the atom and the immune system's place in the body. NT 9 teaches organic chemistry (hydrocarbons, plastics, alcohols and carbohydrates), cells and applied genetics, radioactivity, nuclear energy and the energy transition, and the nervous system. This package names nuclear energy only as an energy form, compares cells only as far as M8 3.1 asks and keeps the cycle at the overview level of 3.4. It gives no current statistics on shares, prices, drug use or infection numbers; tasks use example values and link official sources.

### Sensitive topics

Sections 3.3 and 3.4 are taught factually and without moralising. The lessons link only state or non-profit services and were opened before linking: `schulberatung.bayern.de`, Nummer gegen Kummer (116 111), `drugcom.de` and `ins-netz-gehen.de` (Bundesinstitut für Öffentliche Gesundheit, BIÖG, formerly BZgA), `stmgp.bayern.de/vorsorge/sucht/`, `infektionsschutz.de`, `liebesleben.de`, `familienplanung.de` and the Hilfetelefon Schwangere in Not (0800 40 40 020). Medication, emergency contraception and test questions are answered with "ask a doctor, pharmacy or counselling service", not with doses or brand names.

### Models and reference values

The labs use simplified models and say so in their texts. Physics: field strength of a coil N · I : 100 with a factor 8 for the iron core, induction voltage proportional to turns, speed and field, an ideal transformer, a 10 MW line with 20 Ω, a string tuned to 440 Hz at 60 cm. Chemistry: inner energies in model units, the exhaust reaction with an activation energy of 60 without and 25 with catalyst, 104 g on the balance with 1 g of carbon dioxide from a fizzing tablet, the titration of 10 ml hydrochloric acid (0,1 mol/l) with sodium hydroxide solution of the same concentration, rounded pH values of household solutions and the colours of universal indicator and red-cabbage juice. Biology: bacteria doubling every 20 minutes, an apple core losing a quarter per week in compost, lactic acid bacteria working best at 42 °C and dying from about 55 °C, antibody curves for first and second contact and active and passive immunisation, a 28-day cycle with ovulation on day 14 and 38 weeks from fertilisation to birth. Efficiencies, sound levels and flame colours are rounded textbook values. The salt lesson links the [DGE FAQ on Speisesalz](https://www.dge.de/gesunde-ernaehrung/faq/speisesalz/) for its guideline of up to 6 g salt a day and uses its table value of about 0,6 g salt per slice of bread.

## Existing ZAM cells

The tile fixtures of `zam-os/zam` were checked at `9befcb949a97ebdf9fc95c3cfa8a3befabc31244` (`tests/fixtures/curriculum/` and `tests/fixtures/legacy/`). There is no `de-by` cell for the Mittelschule; the only Mittelschule cells are the Academy's own `zam-academy-*-mittelschule-*` cells, and none of them covers Natur und Technik 8. Realschule and Gymnasium cells on the same topics (for example `de-by-realschule-9-physik-elektrik`, `de-by-realschule-10-physik-induktion-wechselstrom`, `de-by-gymnasium-8-chemie`, `de-by-realschule-10-biologie`) stay with their school type, as for earlier Mittelschule packages. The cell `zam-academy:nt-mittelschule-8` therefore has no `replaces`, no `retired_items` and no `replaces-de-by.json`; no history transfer needs approval. This follows `nt-mittelschule-7`, which also had no predecessor. The package tests pin that the cell declares neither `replaces` (on the cell or on any item) nor `retired_items`.

## Cell

One atom per lesson (73) with three cards each (219): two tier-1 cards with a binary fast check and one tier-2 card with a sample solution. Formula cards (f = 1 : T, U₁ : U₂ = N₁ : N₂, I₁ : I₂ = N₂ : N₁, P = U · I, E = P · t, η) carry TeX segments with German speech and a one-line note as `sample_solution`. Atom and item ids are ULIDs drawn once; the 35 physics atoms kept the ids they had before the package was widened. Every atom binds `lehrplanplus-bayern`, `mittelschule`, grade 8, subject `nt` and `lb1` to `lb4` per track. Soft prerequisites follow the learning path and add links across stages (for example induction after the electromagnet, Dalton's model after atoms and ions, neutralisation after the pH scale). Every card cites its lesson.
