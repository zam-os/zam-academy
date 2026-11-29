# Physik in Natur und Technik 8 (Mittelschule): curriculum and card check

The Mittelschule has no subject Physik. Physics is part of the combined subject Natur und Technik (`nt`). This package covers the physics part of Natur und Technik 8 for the Regelklasse (R8) and the Mittlere-Reife-Klasse (M8). It is registered under the combined subject `nt`, so the atlas reaches it from Biologie, Chemie and Physik at Mittelschule grade 8. Its title, "Natur und Technik 8 · Physik", says which part it covers. The package version is 0.0; teacher review is open.

## Curriculum

The official pages [Natur und Technik R8](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/8/nt/regelklasse) and [Natur und Technik M8](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/8/nt/mittlere-reife-klasse) were fetched live on 2026-11-29 with a browser User-Agent. Their SHA-256 values are in `physik-mittelschule-8/coverage.json`. They match the fingerprints that `nt-mittelschule-7/coverage.json` recorded for the same pages on 2026-11-20. The pages give no hours per section.

| Section | Perspective | R8 | M8 additions | Lessons |
| --- | --- | --- | --- | --- |
| LB 1 Naturwissenschaftliches Arbeiten | all three | hypotheses, fair tests, data, models, safety, factual and evaluative statements | | 2 |
| 2.1 Magnetismus, Elektromagnetismus | physics | permanent magnets, field lines, field of a wire, electromagnet, bell and lifting magnet, conductor swing, DC motor, motors in everyday life | field direction, relay as second application, Lorentz force and right-hand rule, Stator/Rotor/Kommutator | 8 R, 10 M |
| 2.2 Elektromagnetische Induktion | physics | induction voltage, AC and DC with the electron model, hertz, generator, transformer with U₁ : U₂ = N₁ : N₂ | amplitude and period, motor and generator compared, I₁ : I₂ = N₂ : N₁ | 4 R, 7 M |
| 2.3 Energie und elektrische Leistung | physics | energy forms and units, energy chains, conservation and devaluation, four-stroke engine, P = U · I, energy meter and costs, saving energy | 1 J = 1 Nm = 1 Ws, mW to GW and VA, E = P · t = U · I · t | 6 R, 7 M |
| 2.4 Energieversorgung durch Kraftwerke | physics | energy chains and components of power plants, efficiency, high-voltage transmission | comparison by efficiency, economic efficiency and environmental impact | 3 R, 4 M |
| 3.5 Schall und Gehör | biology and physics | sound and its propagation, the ear, frequency and pitch, noise protection | amplitude and loudness | 4 R, 5 M |

The Regelklasse path has 27 lessons, the M path 35. `coverage.json` maps all 32 R8 and 33 M8 expectations of these sections to lessons of their own track. 25 R8 and 26 M8 rows are `implemented`. Seven rows per track are `supported`: carrying out real investigations, writing a real protocol, handling lab equipment and chemical reagents, discussing in groups, doing research, sketching field-line pictures on paper (2.1) and explaining induction with real experiments (2.2). The app models these steps; the activities themselves stay in class.

`node scripts/check-curriculum.mjs <R8.html> <M8.html>` (from the package folder) checks both snapshot fingerprints. It also checks that the rows of the covered sections match the official wording and order exactly. Result on 2026-11-29: "R8: 32 verbatim expectations in 6 sections; zero missing or changed." and "M8: 33 verbatim expectations in 6 sections; zero missing or changed."

### What is not covered

Section 2.5 (energetics of chemical reactions: exothermic and endothermic reactions, activation energy, catalysts) is listed under both the chemistry and the physics perspective. Its content is chemistry and links to 4.2 Chemische Reaktionen, so it is left out here. The biology sections 3.1 to 3.4 and the chemistry sections 4.1 to 4.4 are also left out. `coverage.json` lists them under `scope.not_covered`. If they are wanted, they can be added later as a chemistry and biology package for Natur und Technik 8, or as additional stages of this one.

### Neighbouring grades

NT 7 (R7, M7) teaches voltage, current and resistance in 4.1 and 4.2. The lessons here build on that: circuits, the technical current direction and the electron model. NT 9 teaches radioactivity, nuclear energy and "Energieversorgung im Wandel" in 4.1 to 4.3. This package names nuclear energy only as an energy form and compares power-plant types only as far as M8 2.4 asks. It gives no current statistics on shares or prices. Tasks use example prices and send learners to the electricity bill or to official sources for real figures.

### Models and reference values

The labs use simplified models and say so in their texts: field strength of a coil N · I : 100 with a factor 8 for the iron core, induction voltage proportional to turns, speed and field, a dipole field for the bar magnet, an ideal transformer, a 10 MW line with 20 Ω, and a string tuned to 440 Hz at 60 cm. Efficiencies (coal about 40 %, combined cycle about 60 %, hydro about 90 %) and sound levels (conversation about 60 dB, discotheque about 105 dB, 85 dB as the limit for long exposure) are rounded textbook reference values.

## Existing ZAM cells

The tile fixtures of `zam-os/zam` were checked at `9befcb949a97ebdf9fc95c3cfa8a3befabc31244` (`tests/fixtures/curriculum/` and `tests/fixtures/legacy/`). There is no `de-by` cell for the Mittelschule. The only Mittelschule cells are the Academy's own `zam-academy-*-mittelschule-*` cells; none of them covers grade 8 physics. Realschule and Gymnasium cells on electricity, induction and energy (for example `de-by-realschule-9-physik-elektrik`, `de-by-realschule-10-physik-induktion-wechselstrom`) stay with their school type, as for earlier Mittelschule packages. The new cell `zam-academy:physik-mittelschule-8` therefore has no `replaces`, no `retired_items` and no `replaces-de-by.json`; no history transfer needs approval. Some sibling packages keep an empty proposal file instead; this package follows `nt-mittelschule-7`, which also had no predecessor and ships without one. The package tests pin that the cell declares neither `replaces` (on the cell or on any item) nor `retired_items`.

## Cell

One atom per lesson (35) with three cards each (105): two tier-1 cards with a binary fast check and one tier-2 card with a sample solution. The six tier-1 formula cards also carry a one-line note as `sample_solution`. Formula cards (f = 1 : T, U₁ : U₂ = N₁ : N₂, I₁ : I₂ = N₂ : N₁, P = U · I, E = P · t, η) carry TeX segments with German speech. Atom and item ids are ULIDs drawn once. Every atom binds `lehrplanplus-bayern`, `mittelschule`, grade 8, subject `nt`, `lb1`/`lb2`/`lb3` per track. Every card cites its lesson.
