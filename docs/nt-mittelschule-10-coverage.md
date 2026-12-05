# Natur und Technik 10 (Mittelschule): curriculum and card check

The request was a "Physik 10" package for the Mittelschule. The Mittelschule teaches chemistry, biology and physics together in the subject Natur und Technik (`nt`), and physics in Grade 10 is a single section (4.3). Thomas chose to cover the whole subject, as for NT 8 and NT 9.

Only the Mittlere-Reife-Klasse has a Grade 10 at the Mittelschule. The package therefore has one learning path (track `M`) and covers the whole Fachlehrplan M10: all four Lernbereiche and all nine sections.

It is registered under the subject `nt`, so the atlas reaches it from Biologie, Chemie and Physik at Mittelschule grade 10. The package version is 0.0; teacher review is open.

## Curriculum

The official page was fetched live on 2026-12-05 with a browser User-Agent:

- [Natur und Technik M10](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/10/nt/mittlere-reife-klasse)

Its SHA-256 is in `nt-mittelschule-10/coverage.json` (`curriculum_sha256`). The page gives no hours per section.

| Stage | Section | Lessons | Rows |
| --- | --- | --- | --- |
| 1 Naturwissenschaftlich arbeiten | LB 1 Naturwissenschaftliches Arbeiten | 3 | 6 |
| 2 Lebensgrundlage digitale Technik | LB 2 Lebensgrundlage digitale Technik | 7 | 6 |
| 3 Das Gehirn | 3.1 Das Gehirn | 3 | 3 |
| 4 Steuerung durch Hormone | 3.2 Steuerung und Regelung von Körperfunktionen durch Hormone | 3 | 3 |
| 5 Vererbung und Evolution | 3.3 Vererbung, Evolution | 3 | 3 |
| 6 Zellkern im Blickpunkt der Forschung | 3.4 Zellkern im Blickpunkt der Forschung | 5 | 4 |
| 7 Periodensystem und chemische Bindungen | 4.1 Periodensystem und chemische Bindungen | 5 | 4 |
| 8 Chemie des Kohlenstoffs | 4.2 Chemie des Kohlenstoffs | 5 | 5 |
| 9 Lineare und beschleunigte Bewegungen | 4.3 Lineare und beschleunigte Bewegungen | 4 | 4 |

A row is one Kompetenzerwartung. `coverage.json` maps all 38 rows to lessons, and every lesson serves at least one row. Each stage has its own accent colour.

33 rows are `implemented`. Five rows are `supported`, because the activity itself happens outside the app:

- LB 1: the discussion itself (defending a position, answering objections)
- LB 2: researching the history of one's own devices; planning and building real logic circuits
- 3.1: researching a brain disease in selected media (the lesson presents Parkinson's disease and dementia)
- 3.4: discussing reproductive medicine and taking one's own position (the lesson presents IVF and the Embryonenschutzgesetz)

Each `evidence` text says what the app provides and what stays in class. Where an implemented row has a part that stays in class, the evidence says so as well: drawing structural formulas by hand (4.2), the class discussion on plastics (4.2) and real measurements (4.3).

The page is committed as a snapshot in `nt-mittelschule-10/tests/fixtures/curriculum-m10.html`. `node scripts/check-curriculum.mjs`, run from the package folder, reads this snapshot; CI runs it for every change to the package (`scripts/package-ci.json`). With one argument, `node scripts/check-curriculum.mjs <M10.html>`, it checks a freshly fetched page instead. Either way it makes two checks:

- the snapshot fingerprint matches `curriculum_sha256`;
- the rows of every section match the official wording and order exactly, including the non-breaking hyphen U+2011 in "‑speicherung" and "‑prävention".

Result on 2026-12-05: "M10: 38 verbatim expectations in 9 sections; zero missing or changed."

### Neighbouring grade

NT 9 (M9) is the grade below. Its page hash in `coverage.json` (`neighbours`) comes from the check of `nt-mittelschule-9` on 2026-12-03. The live page fetched again on 2026-12-05 has the same SHA-256.

NT 9 teaches crude oil and its distillation, alkanes, plastics (thermoplastics, thermosets, elastomers), alcohols, cells, mitosis, Mendel's rules, radioactivity, the nervous system with reflexes, and electronic components. This package builds on that:

- the cracking lesson starts from the distillation of crude oil ("Wiederholung aus M9");
- the plastics lesson starts from the three plastic types ("Wiederholung aus M9");
- the brain and synapse lessons go beyond the nervous system of M9 and mention reflexes only in passing.

The NT 9 package leaves the brain in detail, hormones, evolution and bonding theory to NT 10, as its notes say. These topics are taught here. There is no Grade 11 at the Mittelschule.

### Sensitive topics

The lessons on brain diseases (3.1) and reproductive medicine (3.4) are factual. The disease lesson describes Parkinson's disease and dementia by cause, symptoms, therapy and prevention, and makes no promise of a cure. The reproductive-medicine lesson states what the Embryonenschutzgesetz allows and forbids and leaves the ethical judgement to the learner.

Two points where school rules have limits are named in the lessons:

- Homo sapiens and Neanderthals had fertile offspring. The human-evolution lesson calls this a limit of the biological species concept, which the evolution lesson teaches.
- Meiosis yields four cells with a single chromosome set. In men these become four sperm cells; in women one egg cell and three polar bodies.

No lesson links an external page.

### Models and reference values

The labs use simplified models and say so in their texts.

**Digital technology**

- an A/D converter with 4 to 32 samples per oscillation and 1 to 6 bits
- typical data rates (rounded): Bluetooth 2, DSL 50, WLAN 100, 5G 300 and fibre 1000 Mbit/s

**Biology**

- impulse conduction at up to about 100 m/s; the example uses 50 m/s
- a Parkinson model in which L‑Dopa lets the remaining cells make 2,5 times as much dopamine, with symptoms below 30 %
- blood sugar from a fasting value of 85 mg/dl; without insulin (type 1 diabetes) from 130 mg/dl and rising
- stress strain lowered by 25 points each for sport and breaks and by 10 points per hour of sleep above 6 h
- peppered moths starting at 5 % dark, with birds eating 30 % of the moths that stand out
- rounded dates of six hominins, with Homo erectus leaving Africa about 1,8 million years ago
- 277 attempts for Dolly (the published figure); the other clone rates in the tasks are model values
- IVF tasks with a model success rate

**Chemistry**

- the first 36 elements with electron shells; transition elements from scandium (21)
- Pauling electronegativities rounded to one decimal, and the rule of thumb ΔEN below 0,5 unpolar, 0,5 to 1,7 polar, above 1,7 ionic. The lesson names two exceptions: HF (ΔEN = 1,8) forms molecules, and sodium hydride (ΔEN = 1,3) is a salt of Na⁺ and H⁻; the lab shows NaH as an ionic bond marked as an exception
- boron, silicon, germanium and arsenic are shown as semimetals; ions of transition metals such as Fe³⁺ have no noble-gas configuration, as the ion lab says
- rounded boiling points of the unbranched alkanes (C1 to C16) and alkanols (C1 to C10)
- a surfactant model in which each drop removes 25 % of the fat

**Physics**

- road surfaces with μ = 0,8 (dry), 0,5 (wet), 0,2 (snow) and 0,1 (ice), deceleration a = μ · 9,81 m/s²
- measurement series of a toy car, a cart on an incline and a cyclist

## Existing ZAM cells

The tile fixtures of `zam-os/zam` were checked at `d1fcaaa1a391c7945f55c7808a6e68bd382706df`, in `tests/fixtures/curriculum/`. There is no `de-by` cell for the Mittelschule. The only Mittelschule cells are the Academy's own `zam-academy-*-mittelschule-*` cells, and none of them covers Natur und Technik 10.

Gymnasium and Realschule cells on the same topics stay with their school type, as for earlier Mittelschule packages. Examples:

- `de-by-gymnasium-10-biologie-evolutionstheorie-belege-humanevolution`
- `de-by-gymnasium-10-chemie-organik-alkane-alkene-aromaten`

The cell `zam-academy:nt-mittelschule-10` therefore has no `replaces`, no `retired_items` and no `replaces-de-by.json`; no history transfer needs approval. This follows `nt-mittelschule-7` to `nt-mittelschule-9`. The package tests pin that the cell declares neither `replaces` (on the cell or on any item) nor `retired_items`.

## Cell

The cell has one atom per lesson (38), with three cards each (114):

- two tier-1 cards with a binary fast check
- one tier-2 card with a sample solution

Atom and item ids are ULIDs, drawn once.

Every atom binds `lehrplanplus-bayern`, `mittelschule`, grade 10, subject `nt`, track `M` and the Lernbereich `lb1` to `lb4`.

No atom sets `exam_relevant`. It was not checked which parts of Natur und Technik the Mittlerer Schulabschluss examines.

Soft prerequisites follow the learning path within a stage and add a few links across stages (for example the water dipole before molecule properties). They point only to earlier atoms. Every card cites its lesson.

Teacher videos are not part of this package; a separate step adds and checks them.
