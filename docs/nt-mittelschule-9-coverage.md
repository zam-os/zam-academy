# Natur und Technik 9 (Mittelschule): curriculum and card check

The Mittelschule teaches chemistry, biology and physics together in the subject Natur und Technik (`nt`). The request was a "Biologie 9" package for the Mittelschule. Biology there is part of Natur und Technik, so Thomas chose to cover the whole subject.

This package covers the whole Fachlehrplan of grade 9 for two classes: the Regelklasse (R9) and the Mittlere-Reife-Klasse (M9). It includes all four Lernbereiche and all 12 sections.

It is registered under the subject `nt`, so the atlas reaches it from Biologie, Chemie and Physik at Mittelschule grade 9. The package version is 0.0; teacher review is open.

## Curriculum

The official pages were fetched live on 2026-12-03 with a browser User-Agent:

- [Natur und Technik R9](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/nt/regelklasse)
- [Natur und Technik M9](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/nt/mittlere-reife-klasse)

Their SHA-256 values are in `nt-mittelschule-9/coverage.json` (`curriculum_sha256`). The pages give no hours per section.

The table counts lessons per class and coverage rows per class. A coverage row is one Kompetenzerwartung.

| Stage | Section | R9 lessons | M9 lessons | R9 rows | M9 rows | M9 additions |
| --- | --- | --- | --- | --- | --- | --- |
| 1 Wie Forschende arbeiten | LB 1 Naturwissenschaftliches Arbeiten | 3 | 3 | 10 | 10 | |
| 2 Organische Rohstoffe | 2.1 Organische Rohstoffe | 3 | 3 | 3 | 3 | |
| 3 Kohlenwasserstoffe | 2.2 Kohlenwasserstoffe | 2 | 5 | 2 | 4 | formula equation of burning methane, isoalkanes, alkenes |
| 4 Kunststoffe | 2.3 Kunststoffe | 2 | 3 | 2 | 3 | polyethylene from ethene |
| 5 Alkohole und Kohlenhydrate | 2.4 Biomoleküle: Alkohole und Kohlenhydrate | 4 | 5 | 4 | 5 | homologous series of the alkanols |
| 6 Zellen und Erbgut | 3.1 Zellen – Bausteine des Lebens | 5 | 6 | 5 | 6 | cell respiration, mitosis (R9 instead: plant and animal cell) |
| 7 Angewandte Genetik | 3.2 Angewandte Genetik | 3 | 4 | 3 | 3 | Kombinationszüchtung and Mendel's rules |
| 8 Radioaktivität | 4.1 Grundlagen der Radioaktivität | 4 | 5 | 4 | 5 | decay equations |
| 9 Kernenergie | 4.2 Kernenergie | 2 | 2 | 2 | 2 | |
| 10 Energieversorgung im Wandel | 4.3 Energieversorgung im Wandel | 2 | 2 | 2 | 2 | |
| 11 Nervensystem | 4.4 Grundlagen der Kommunikation: Informationsaufnahme und -verarbeitung beim Menschen | 3 | 5 | 3 | 5 | reflexes, vegetative nervous system |
| 12 Kommunikations- und Informationstechnik | 4.5 Kommunikations- und Informationstechnik | 3 | 4 | 3 | 4 | designing and checking circuit diagrams |

The Regelklasse path has 36 lessons. The M path has 47: 35 lessons are shared with the Regelklasse and 12 are M-only. The lesson on plant and animal cells is R9 only, because M9 3.1 asks for cell respiration and mitosis instead. Each stage has its own accent colour.

`coverage.json` maps all 43 R9 and 52 M9 expectations to lessons of their own track. Every lesson serves at least one expectation of its track.

38 R9 and 43 M9 rows are `implemented`. Five R9 and nine M9 rows are `supported`, because the activity itself happens outside the app:

- LB 1, both classes: carrying out real investigations, writing and reflecting a real protocol, the discussion itself, and research in the linked sources.
- 3.2, both classes: the human-genetics row. The lesson explains ultrasound, blood test and amniocentesis, and the Gendiagnostikgesetz. The ethical discussion stays in class.
- M9 only:
  - building real molecule models for the alkenes (2.2) and the alkanols (2.4)
  - drawing up a life-cycle assessment (2.3)
  - building the twilight alarm circuit (4.5)

Each `evidence` text says what the app provides and what stays in class.

Both pages are committed as snapshots in `nt-mittelschule-9/tests/fixtures/`. `node scripts/check-curriculum.mjs`, run from the package folder, reads these snapshots; CI runs it for every change to the package (`scripts/package-ci.json`). With two arguments, `node scripts/check-curriculum.mjs <R9.html> <M9.html>`, it checks freshly fetched pages instead. Either way it makes two checks:

- the snapshot fingerprints match `curriculum_sha256`;
- the rows of every section match the official wording and order exactly.

Result on 2026-12-03:

- "R9: 43 verbatim expectations in 12 sections; zero missing or changed."
- "M9: 52 verbatim expectations in 12 sections; zero missing or changed."

### Neighbouring grades

The neighbouring grades' pages were fetched the same day. Their hashes are in `coverage.json` (`neighbours`).

NT 8 (R8, M8) teaches these topics: atoms and ions, chemical reactions, energy in reactions, power stations, microorganisms and cells compared (M8), infections, addiction, development and sexuality, and sound and hearing. The lessons here assume some of this as prior knowledge and do not teach it again: the atom with its nucleus (radioactivity, nuclear fission) and the power station as an energy converter (nuclear energy, energy transition). The lessons do not say "Wiederholung aus NT 8" in the text.

NT 10 (M10) teaches the brain, hormones, heredity and evolution, research on the cell nucleus, the periodic table and chemical bonding, carbon chemistry and motion. This package therefore leaves these topics to NT 10:

- the brain in detail
- hormones (the blood-sugar lesson in 2.4 names insulin only as the hormone that lowers blood sugar)
- evolution
- bonding theory beyond structural formulas

### Sensitive topics

The alcohol lessons (2.4) and the lesson on prenatal diagnostics (3.2) are taught factually and without moralising. The alcohol lessons give the legal limits as they stand: Jugendschutzgesetz § 9, and the 0,5 ‰ and novice-driver rules of the StVG. They link only state or non-profit services:

- `kenn-dein-limit.de` and `drugcom.de` (Bundesinstitut für Öffentliche Gesundheit, BIÖG)
- the Deutsche Gesellschaft für Ernährung for the sugar recommendations

The prenatal lesson names the methods, what they can show and their risks. The decision itself is left to the parents and their counselling. Other lessons link official sources so that learners can do their own research: Umweltbundesamt, AG Energiebilanzen, Bundesamt für Strahlenschutz and Bundesgesellschaft für Endlagerung. The lessons give no current shares of energy sources from memory.

Every link was opened on 2026-12-03 with `curl -sL -A "Mozilla/5.0" <url>`, and its real page title was read:

| Link | Page title |
| --- | --- |
| `ag-energiebilanzen.de` | Über uns » AG Energiebilanzen e. V. |
| `bfs.de/…/umwelt_node.html` | BfS - Radioaktivität in der Umwelt |
| `bge.de/de/endlagersuche/` | Endlagersuche für hochradioaktive Abfälle |
| `dge.de/…/lebensmittelbezogene-ernaehrungsempfehlungen-dge/` | Ausgewählte Fragen und Antworten zu den Lebensmittelbezogenen Ernährungsempfehlungen \| DGE |
| `drugcom.de` | drugcom.de: Drogen und Sucht – Infos, Tests und Beratung |
| `kenn-dein-limit.de` | Alkohol? Kenn dein Limit: Bewusst mit Alkohol umgehen |
| `umweltbundesamt.de/daten/energie/primaerenergieverbrauch` | Primärenergieverbrauch \| Umweltbundesamt |

### Models and reference values

The labs use simplified models and say so in their texts.

**Chemistry**

- 4 ml of yeast gas per gram of sugar in 20 minutes at 35 °C
- rounded textbook boiling ranges of the crude-oil fractions and of the alkanes and alkanols
- biogas best at 38 °C and stopped by air
- CH₄ + 2 O₂ → CO₂ + 2 H₂O counted in whole molecules
- alcohol as volume · share · 0,8 g/ml
- blood alcohol by the Widmark model with r = 0,7 or 0,6 and 0,1 ‰ breakdown per hour; the texts say that real values vary from person to person
- blood sugar from a base of 90 mg/dl with faster and slower rises for glucose, white bread and whole-grain bread

**Biology**

- a model cell with four chromosomes for mitosis
- a "building plan" sentence read in groups of three letters for mutations
- Mendel's crosses on four offspring
- the inheritance of haemophilia with a healthy father
- the reaction time from the ruler drop, t = √(2 · s : g)
- a forgetting curve in which each spaced repetition makes the memory three times as stable

**Physics**

- a background of 20 pulses per minute
- rounded transmission through paper, 3 mm aluminium and 5 cm lead
- half-lives on 1000 nuclei
- carbon-14 dating with 5730 years
- the chain reaction with k = 0,5, 1 or 2
- control rods and decay heat in the reactor
- a model country's energy mix
- photovoltaics, wind, biomass and hydropower for a model town with a demand of 70 units
- the twilight alarm as a voltage divider at 9 V that switches at 0,7 V at the base

## Existing ZAM cells

The tile fixtures of `zam-os/zam` were checked at `d1fcaaa1a391c7945f55c7808a6e68bd382706df`, in `tests/fixtures/curriculum/` and `tests/fixtures/legacy/`. There is no `de-by` cell for the Mittelschule. The only Mittelschule cells are the Academy's own `zam-academy-*-mittelschule-*` cells, and none of them covers Natur und Technik 9.

Realschule and Gymnasium cells on the same topics stay with their school type, as for earlier Mittelschule packages. Examples:

- `de-by-realschule-9-biologie-genetik-vererbung`
- `de-by-realschule-9-biologie-nervensystem-sinne`
- `de-by-realschule-10-chemie-organik-kohlenwasserstoffe`
- `de-by-realschule-10-physik-kernphysik-strahlung`
- `de-by-gymnasium-9-biologie-molekulargenetik-mendel-proteinbiosynthese`

The cell `zam-academy:nt-mittelschule-9` therefore has no `replaces`, no `retired_items` and no `replaces-de-by.json`; no history transfer needs approval. This follows `nt-mittelschule-7` and `nt-mittelschule-8`. The package tests pin that the cell declares neither `replaces` (on the cell or on any item) nor `retired_items`.

## Cell

The cell has one atom per lesson (48), with three cards each (144):

- two tier-1 cards with a binary fast check
- one tier-2 card with a sample solution

Atom and item ids are ULIDs, drawn once.

Every atom binds `lehrplanplus-bayern`, `mittelschule`, grade 9, subject `nt`, and the Lernbereich `lb1` to `lb4` for each track it serves. An M-only lesson binds only track `M`, and the R-only cell lesson only track `R`.

No atom sets `exam_relevant`. It was not checked whether Natur und Technik is part of the Quali or the Mittlerer Schulabschluss at the Mittelschule.

Soft prerequisites follow the learning path and point only to earlier atoms whose tracks fit. Every card cites its lesson.

Teacher videos are not part of this package; a separate step adds and checks them.
