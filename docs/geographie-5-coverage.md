# Grade 5 Realschule geography: curriculum and legacy inventory

The package `geographie-realschule-5/` has 31 lessons and 62 cards. Thomas authorized its publication on 2026-11-14. Teacher review and videos remain open. The five steps of the [Grade 5 upgrade](plans/2026-12-24-grade-5-upgrade-concept.md) have been in place since version 0.1. Version 0.2 keeps lesson and card identifiers, sources and curriculum bindings.

## Official curriculum check

The live [ISB Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/5/geographie) was fetched on 2026-11-13 with a browser User-Agent. Its exact HTML is retained in `tests/fixtures/official-curriculum.html`; SHA-256 is `c8dc42fed435f2d7abd8c3eac44162cb941756e0bed4325d0652ce2924fe9e8c`. No archive snapshot was needed. Grade 5 has one shared Fachlehrplan and no Wahlpflichtfächergruppen distinction.

The seven areas have approximately 8, 8, 10, 10, 8, 8 and 4 hours. All 30 Kompetenz­erwartungen were extracted verbatim, copied into `coverage.json`, and checked against the downloaded page with whitespace normalisation. `node geographie-realschule-5/scripts/verify-content.mjs` reports **30 rows, 0 not found** and checks the source hashes. Per-row evidence distinguishes implemented teaching/practice from support for real-world performance.

The [Grade 6 curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/6/geographie) was also read. It proceeds to Europe, weather/climate, agriculture, transport/industry, energy and tourism. The Grade 5 package therefore gives initial land-use examples but does not reproduce the older Grade 5 cell's detailed agricultural structural-change bundle. It builds on primary-school local-environment knowledge, explicitly recalled in the first lesson. No earlier Realschule geography grade exists.

The current Geography 8 and 9 Academy packages were inspected as neighbours and references. Their published anchors and identifiers remain untouched. Shared introductory ideas can recur in Grade 5 without claiming equivalence to their older, deeper retrieval tasks.

## Teaching scope and limits

The area lesson counts are 4, 5, 6, 5, 5, 3 and 3. Every lesson has a full text with a worked example, a quick check, three workshop rounds, two guided tasks, two optional bonus tasks and two writing prompts with models and criteria.

Printed or digital atlas lookup, learner-drawn sketches, research into a real mission, real local observation, an accompanied school-town excursion, a conservation action and actual presentations cannot be completed by an offline app. Their coverage rows are marked `supported`. Applying the invented human-impact case to the learner's own environment is also supported classroom work. The research notebook of area 7 checks required text, plausible dates and two different ordinary web addresses; it neither fetches those addresses nor verifies source independence, factual accuracy, the learner's judgment or a presentation.

The maps of the world, Germany and Bavaria are equirectangular and come from Natural Earth 5.1.1. Since version 0.1 the map of Germany shows the 16 federal states and the map of Bavaria its seven districts. Natural Earth holds no district boundaries, so these lines are a simplified sketch of the package, like the edges of the large landscapes and the plate boundaries. A test checks that a list of Bavarian towns falls into the right district. The two thematic maps mark selected city regions and agricultural examples; the texts say that a missing sign never means an empty region. Provenance and hashes are in `src/data/NOTICE.md`.

Every displayed source was fetched and its actual title read. The initial LfU page was only an HTML redirect, so the final geological overview is linked. Candidate government and Wadden Sea URLs that returned errors were omitted. Teacher videos are absent, following the separate-video-step convention.

## One row of tasks in version 0.2

In each of the 31 lessons, the quick check and two guided tasks follow the three workshop goals. Finishing the workshop and all three required tasks earns a passport stamp. Learners can skip the two bonus tasks and go straight to the writing desk. Both drafts remain available, with the original second prompt offered as a voluntary second text.

Of the 62 bonus questions, 10 keep their question and answer from version 0.1 and 52 have new identifiers. Learners can, for example, use an atlas grid to locate a hut or compare two height profiles to distinguish height from steepness. Help appears after an incorrect answer. The tests in `tests/bonus.test.ts` derive 16 answers from prompts or lesson material and use a hand-written key for the other 46.

The path, task row and passport share the same completion rules. A complete earlier set still satisfies the required tasks. Partial answers still count towards their star. A new bonus answer cannot finish an earlier set. Both versions use the same local storage entry.

## Form of the lessons since version 0.1

Version 0.1 (2026-12-25, rank 12 of the [Grade 5 upgrade](plans/2026-12-24-grade-5-upgrade-concept.md)) changes how the lessons work, not what they teach:

- Every lesson runs in five steps (Entdecken, Verstehen, Werkstatt, Üben, Zeigen) around a picture that reacts. The start page is an expedition from a space station down to the learner's own town, with a stamp for every finished lesson.
- The key facts of a lesson stand in short pieces; the key rule is unchanged, and the full text of version 0.0 stays readable under „Alles noch einmal lesen“. A word search compared all 62 cards with the shown text of their lesson; no word of an answer stands only in the full text.
- The erosion lesson now locates similar processes on a world map (Grand Canyon, Nile delta, dunes in the Sahara), as the curriculum asks. Version 0.0 only mentioned rivers on other continents.
- The old drawings, the six model families and the single workshops became the reacting pictures and the 93 rounds. The research notebook of area 7 stays; it is now a voluntary part of „Zeigen“ and no longer a condition for finishing a lesson.
- Quick checks, writing tasks, models, key rules, sources, lesson ids, links, cards and the mapping are unchanged. Five full texts name the new maps instead of the old models. In `coverage.json` only `evidence` texts changed.
- A lesson completed in version 0.0 keeps its workshop and task stars. Learners keep their drafts and notebook.

## Legacy snapshots and approved mapping

Source repository: `zam-os/zam`, commit `e6a235f75fe87b9d57af38bd61011027b891492c`. Both LF snapshots are retained byte-exactly under the package's `tests/fixtures/`. Their SHA-256 values are recorded in the mapping and checked by `verify:content`.

| Source cell | Items | A | B | C |
| --- | ---: | ---: | ---: | ---: |
| `de-by:realschule-5-geographie-erde-gradnetz-orientierung` | 8 | 3 | 0 | 5 |
| `de-by:realschule-6-geographie-deutschland-bayern-raum` | 8 | 3 | 0 | 5 |
| Total | 16 | 6 | 0 | 10 |

Thomas approved this mapping on 2026-11-14 (`status: "approved"`, `approved: "2026-11-14"`), and `cell.json` `2026.11.2` declares `replaces` for the six A matches: the equator, the 500 m scale conversion, approximate axial tilt, the North German Plain, seven Bavarian districts and work commuting. Each points to exactly one successor slug. The last three come from the neighbouring-grade cell because the current official Grade 5 curriculum teaches German/Bavarian structures and city–hinterland relationships; `de-by:realschule-6-geographie-deutschland-bayern-raum` remains active in `zam-os/zam` until a Grade 6 geography Academy package arrives. All ten C items remain `keep-active` with no `retired_items`.

## Verification

In `geographie-realschule-5`: `npm ci && npx tsc --noEmit && npm test && npm run package:zip`, `npm run verify:content` ("30 competence rows; 0 not found in fetched curriculum; official and legacy SHA-256 checks pass.") and `npm run test:browser`. At the root: `node --test scripts/*.test.mjs`, `node scripts/package-version.mjs check origin/main` and `ZAM_CORE=<zam-core 0.54.0> node scripts/validate-cells.mjs geographie-realschule-5`. The PR description records the results.
