# German at the Bavarian Fachoberschule, grade 13

## Scope and evidence

On 16 December 2026 both subject pages were fetched directly from LehrplanPLUS with a browser user agent. Both editions give one plan for all specialisations and specify no hours per area. Each edition has its own numbering. Lessons show both sets of section numbers. The 25 workshops combine related competencies and return to some writing skills across several genres.

| Edition | Mapping | Implemented | Supported in class | Total |
| --- | --- | ---: | ---: | ---: |
| [Deutsch 13](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/deutsch/gueltig_bis_26_27) | [Earlier edition](../deutsch-fos-13/coverage-previous.json) | 29 | 19 | 48 |
| [Deutsch 13 from 2028/29](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/deutsch/gueltig_ab_28_29) | [Revised edition](../deutsch-fos-13/coverage.json) | 37 | 24 | 61 |

The earlier page is headed *Deutsch 13*. Its URL suffix is recorded as supplied by the site. No transition date is inferred from that suffix. The revised plan marks scenic work as optional. The shared path retains it for both editions.

Run `npm run check:curriculum` in the package. The check decompresses the four snapshots in `tests/fixtures`, verifies SHA-256 against the matrices and compares each grade 13 heading and ordered expectation after entity and whitespace normalization. It checks all lesson links in both directions. The source titles, URLs and response hashes are in [source-checks.json](../deutsch-fos-13/source-checks.json).

The two grade 12 snapshots cover [the earlier plan](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/deutsch/gueltig_bis_26_27) and [the revision from 2027/28](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/deutsch/gueltig_ab_27_28). Learners build on grade 12 note-taking, source evaluation and literary analysis. Grade 13 adds independent moderation, comparisons across periods, a sustained essay and language philosophy.

## Workshops and limits

| Area | Lessons | Evidence and classroom work |
| --- | ---: | --- |
| Speaking and listening | 5 | A hearing, a poem and announcement, a chart presentation, a debate and a staged scene. Partners read the scripts aloud. The group supplies the audience and feedback. |
| Reading and media | 9 | Compare original works from the Baroque onwards, evaluate a corpus and plan a film sequence. Read Lessing’s drama and Kafka’s novella in full, compare further historical works and produce the film in class. |
| Writing | 6 | Develop hypotheses, plan a decision brief, write an essay, compare stylistic revisions, hold a writing conference and interpret across genres. The conference and live tool practice happen outside the app. |
| Language | 5 | Contrast philosophical perspectives on word use, analyse indirect requests and revise syntax, register and spelling. Real conversations, a personal glossary and delayed practice require follow-up. |

The historical miniatures are labelled teaching examples. They do not stand in for primary sources. Survey and corpus figures are fictional. Learners compare their own drafts with possible solutions. The browser check exercises the interface and cannot judge the quality of an interpretation.

## Existing cards

The inventory check used `git ls-files 'tests/fixtures/curriculum/de-by-*'` and inspected `src/kernel/library/bundled-cells.ts` at zam-os/zam commit `215ee0dc470436bc38286b52fad5e5f8630db8d4`. No German FOS or BOS legacy cell was present, including grade 12. Should the German Gymnasium cells for grades 11–13 also be mapped here because the readings overlap? Thomas answered the same cross-school question on 14 December 2026 in the [grade 12 FOS decision record](deutsch-fos-12-coverage.md#bestandsabgleich-der-alten-karten) with “Ja, dort lassen”. The [Gymnasium mapping](../deutsch-gymnasium-12/replaces-de-by.json) already accounts for those items, including Kafka and Romanticism. The same separation applies here. This package proposes no history transfer or retirement.

The cell contains one atom and two items per lesson. The first item supplies the in-app quick check. With the CI version of zam-core, run `node scripts/validate-cells.mjs deutsch-fos-13` and `node deutsch-fos-13/scripts/validate-cell.mjs` from the repository root with `ZAM_CORE` set to the file URL of its built entry point. The second check enrols the cards and verifies the links, prerequisite graph and repeated installation.
