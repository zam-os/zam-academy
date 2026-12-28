# English 6 for Bavarian Gymnasium

The [first foreign language curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/6/englisch/1-fremdsprache) covers the second year of English in all Gymnasium branches. It specifies no hours per learning area. Checked 28 December 2026.

## Curriculum and sources

The [matrix](../englisch-gymnasium-6/coverage.json) follows the 40 top-level expectations and topic blocks in source order. Grammar lists stay within their parent expectation. E6-01 through E6-40 are local identifiers.

| Learning area | 1.1 | 1.2 | 2 | 3 | 4 | 5 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Rows | 11 | 9 | 3 | 6 | 3 | 8 |

The [source record](../englisch-gymnasium-6/source-checks.json) lists all 29 page titles and URLs checked, including the 26 [lesson sources](../englisch-gymnasium-6/src/curriculum/outline.json) and three neighbouring curricula. It includes the four response hashes. The corresponding saved file hashes are separate in the matrix. On this check, the normalised text matched all four older files. The [validator](../englisch-gymnasium-6/scripts/check-curriculum.mjs) compares the saved pages against the recorded fixture hashes, verifies source coverage and looks up every quoted expectation in the target page. To repeat the content comparison with the checked downloads, put them in a separate directory under the same filenames and run `CURRICULUM_DIR=/path/to/downloads node scripts/check-curriculum.mjs` in the package.

| Saved page | Boundary |
| --- | --- |
| [Grade 5](../englisch-gymnasium-6/tests/fixtures/lehrplanplus-e5.html) | The present forms, simple past, early modals and UK and North America foundations provide the starting point. |
| [Grade 6, first language](../englisch-gymnasium-6/tests/fixtures/lehrplanplus-e6.html) | Includes future forms, past progressive, resultative present perfect, comparisons, relatives, modal substitutes and conditions. |
| [Grade 6, second language](../englisch-gymnasium-6/tests/fixtures/lehrplanplus-e6-2fs.html) | Separate beginner course with Grade 5 foundations, going-to future and question tags. |
| [Grade 7](../englisch-gymnasium-6/tests/fixtures/lehrplanplus-e7.html) | The first-language course adds adverbs, pronoun work, present perfect progressive, past perfect simple, further conditionals and new historical and geographical topics. Experience with *ever* and *never* is explicitly marked as a Grade 7 preview. |

## What learners do

The [railway journey](englisch-gymnasium-6/journey.jpg) links 40 lessons in eight stages. The [previous station lesson](englisch-gymnasium-6/before.jpg) and [new entry](englisch-gymnasium-6/after.jpg) show the same topic. The new path includes a picture search, three short explanations and a takeaway, matching, marking and a dialogue, a practice row and optional writing. Longer readings and practice materials remain available on demand. A learner can move a pin on the map, compare scores, switch between events on a timeline and explore a park scene. Fictional people, exchanges, prices and timetables are marked as examples. The poem is attributed separately.

The matrix marks 19 rows as implemented through the explanations, examples, guided and transfer tasks or original writing. It marks 21 as supported. E6-11 includes both written and live oral mediation. E6-33 requires independent communication across skills. The app provides rehearsal and models for both. Authentic recordings, film clips, fluent exchanges, sustained independent reading, a personal vocabulary record, external dictionary work and current events require further material or a partner. There are no teacher videos. An installed local voice or a partner can read the two listening scripts. The app records practice and self-assessment only.

In the place-name lesson, Avon provides a Celtic example. The account of [English place names](https://en.wikipedia.org/wiki/Toponymy_of_England) allows an earlier origin for the Thames name. The existing card `e6-bath-names-apply` groups the two names together without that qualification. Its wording awaits a separate card review.

## Measurement

The browser audit opens the built file with a fresh headless Chrome profile. The same `measure` part counted visible text nodes under `main` on 40 old pages and 640 new steps and subpages at 1280 × 800. It includes navigation and headings, excludes SVG and select elements and leaves optional readings and feedback closed. It measures the first learning action on the entry page only. The separate `studio` audit also checks the scaled text in pictures, layout, target size, contrast on solid backgrounds and word breaks. The new drawings keep their text labels in HTML.

| Measure | Version 0.0 | Version 0.1 |
| --- | ---: | ---: |
| Lessons with an interactive opening picture | 12 / 40 | 40 / 40 |
| Visible words, median / maximum | 519 / 611 | 66 / 120 |
| Words before the first learning action, median / maximum | 204 / 284 | 26 / 28 |
| Text nodes below 14 px, median / maximum share | 30% / 32% | 0% / 0% |

## Card inventory and progress

The [cell](../englisch-gymnasium-6/cell.json) retains 40 atoms, 40 binary fast checks and 80 recall items with sample answers. The [public contract](../englisch-gymnasium-6/tests/fixtures/public-contract.json) pins the identifiers and source links. The [mapping](../englisch-gymnasium-6/replaces-de-by.json) retains Thomas's approval of 18 November 2026. There are no retired items or new transfers.

The [eight legacy items](../englisch-gymnasium-6/tests/fixtures/de-by-gymnasium-6-englisch-past-tenses-present-perfect-adjectives-kvt.json) come from `zam-os/zam` at `e517a1ef709e0e6ee5f968c342affeb5b14cef35`, cell version `2026.08.1`. The fixture SHA-256 is `bc6e93f93d8c66e9b1e4c82357ee6fe448c5597cdd50b3800801505fd3c7429d`.

| Category | Count | Legacy item and action |
| --- | ---: | --- |
| A | 3 | J03 → `e6-past-progressive-check`, J05 → `e6-present-perfect-check`, J07 → `e6-adjectives-check` |
| B | 0 | None |
| C | 5 | J01, J02 stay active as Grade 5 simple past. J04, J06 and J08 stay active as composite prompts. |

In `de-by:gymnasium-7-englisch-grammar-present-perfect-modals-conditionals`, J03 and part of J04 overlap with Grade 6 modal substitutes and Type I conditionals. J01, J02 and the rest of J04 cover later targets such as *since/for* and Type II. This neighbouring cell stays in Grade 7 pending a separate scope decision.

Local lesson progress is independent of card history. Version 0.0 recorded the two short inputs together. The old group earns both guided marks. A previously assessed first text earns the third mark once. A partially completed save stays partial after either bonus, even when the learner has already assessed the extra text. Listening evidence remains a separate requirement. The [tests](../englisch-gymnasium-6/tests/bonus.test.ts) exercise both old writing slots and both legacy level values for every lesson.
