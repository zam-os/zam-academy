# Biologie 13 Gymnasium – curriculum and legacy comparison

## Source check on 12 December 2026

Both live ISB pages returned the title “LehrplanPLUS - Gymnasium - 13 - Biologie - Fachlehrpläne”. Their headings identify the respective level. The [matrix](../biologie-gymnasium-13/coverage.json) preserves the German expectations in document order, including decomposed characters and the repeated hypothesis entry at positions 2 and 3 of gA. The corresponding eA position 3 explicitly connects biological scales. Counts include both occurrences in gA.

| Level | Expectations | Classroom support rows | SHA-256 of HTML before compression |
| --- | ---: | ---: | --- |
| [gA](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/biologie/grundlegend) | 60 | 10 | `1816a730fc7fe44973cf6a95708225337932c3fe895c6f79e1e1322f958f9292` |
| [eA](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/biologie/erhoeht) | 74 | 11 | `d9ac82246e0f4d304cd45ef943306a921ab87b5b45638367b468ee16137b79dd` |

| Section | gA hours | eA hours | gA lessons | eA lessons including shared work |
| --- | ---: | ---: | ---: | ---: |
| 1 Inquiry, communication, judgement | integrated | integrated | 5 | 5 |
| 2 Neural information processing | 15 | 28 | 8 | 16 |
| 3.1 Assimilation | 17 | 24 | 6 | 9 |
| 3.2 Conversion and regulation | 5 | 10 | 2 | 4 |
| 3.3 Dissimilation | 5 | 9 | 4 | 6 |
| 4.1 Ecosystem dynamics | 11 | 19 | 5 | 8 |
| 4.2 Ecosystem management | 6 | 7 | 3 | 4 |
| 4.3 Biosphere | 4 | 8 | 1 | 3 |

LB 3 totals 27 and 43 hours. LB 4 totals 21 and 34. The shared path applies Grade 12 evolution to adaptation and biodiversity. Grade 13 completes the Gymnasium sequence. The eA additions cover integration of postsynaptic potentials, ENG and ECG, plasticity, neurological disorders, stress, vision, tracers, cyclic electron flow, C₄ plants, enzyme experiments, secondary metabolites, respiratory energetics, fatty acids, population estimates, nitrogen, predator–prey models, ecological footprints and interactions between biomes.

The app uses example data to rehearse analysis. The matrix reserves original measurements, safe operation of instruments, real field observations and surveys, pigment separation, laboratory work, independent research, presentation and debate for class. Health references in [the source list](../biologie-gymnasium-13/src/curriculum/outline.json) were checked by reading their live titles. They open only on a learner's click.

## Model boundaries

The resting potential illustration holds intracellular concentrations fixed and uses a two-ion approximation. The impulse trace interpolates example points. Synaptic summation is linear and the blockade model is binary. The photosynthesis and tolerance curves illustrate limiting factors using relative units. Respiration and fat yields depend on the stated coupling assumptions. Logistic growth assumes fixed capacity within each run. Recapture requires a representative second sample and reports no estimate at zero recaptures. The management case omits discounting and non-market benefits.

## Legacy ownership

The [approved mapping](../biologie-gymnasium-13/replaces-de-by.json) inventories all 16 items from four byte-preserved ZAM fixtures. Grade 13 snapshots come from [215ee0d](https://github.com/zam-os/zam/tree/215ee0dc470436bc38286b52fad5e5f8630db8d4/tests/fixtures/curriculum). The historical Grade 11 snapshots use [ea825d1](https://github.com/zam-os/zam/tree/ea825d1c1147fcc5f37de5817c2d6a7c05e2f7ed/tests/fixtures/curriculum), as recorded per source. The existing [B11 mapping](../biologie-gymnasium-11/replaces-de-by.json) owns the source of photosynthetic oxygen. The [B12 mapping](../biologie-gymnasium-12/replaces-de-by.json) owns the disruptive selection, bipedalism and Hamilton rule transfers. Its Grade 12 genetics cells remain outside this package.

Thomas approved the three previously unclaimed retrievals on 13 December 2026 in the Codex chat for PR #343. Both historical Grade 11 items are included.

| Old item | Retrieval | Successor |
| --- | --- | --- |
| GBG J01 | Sodium entry during depolarisation | `b13-impuls-kern` |
| GBH J03 | Final acceptor at complex IV | `b13-atmung-kern` |
| GDE J03 | Three levels of biodiversity | `b13-vielfalt-kern` |

The inventory has 3 A, 0 B and 13 C rows. A C row means no action by this package and leaves any earlier transfer intact. Multi-part prompts and corrected concepts retain their existing handling. Only the three named successors declare `replaces`. Nothing is retired. The combined biodiversity task GDE J04 stays active because no single successor preserves that synthesis. The migration test covers first installation, upgrades, repeat installation, prior B11 and B12 transfers and collision rollback.

The overall photosynthesis equation belongs to the lesson. The cards use plain language and chemical names or symbols without standalone equations.

## Reproduce the checks

From the package folder, run the [package checks](../biologie-gymnasium-13/README.md). The curriculum script verifies each quotation and both page hashes against compressed fixtures, plus the four legacy hashes. The Vitest suite checks coverage in both directions, anchors, prerequisites, independent storage, workshop solutions, all model settings and reachable goals. The offline Chrome check renders both tasks in both themes at two widths and exercises progress, reset and the ZAM dialog.

From the repository root with the published CI version of zam-core available through `ZAM_CORE`, run the following commands.

```sh
node --test scripts/*.test.mjs
node scripts/package-version.mjs check origin/main
node scripts/validate-cells.mjs biologie-gymnasium-13
node biologie-gymnasium-13/scripts/validate-migration.mjs
```
