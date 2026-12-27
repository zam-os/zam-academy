# Mathematics 5 Mittelschule

Bavarian Grade 5 mathematics, following the common LehrplanPLUS Fachlehrplan.
The app provides 32 lessons and its ZAM cell contains 64 cards: one
lasting rule and one worked transfer question per lesson. Learner text is German.

| Learning area | Topic | Lessons |
| --- | --- | ---: |
| 1 | Natürliche Zahlen | 9 |
| 2 | Ganze Zahlen | 3 |
| 3 | Geometrische Figuren und Lagebeziehungen | 7 |
| 4 | Flächeninhalt – Rechtecke | 4 |
| 5 | Größen im Alltag | 5 |
| 6 | Daten | 2 |
| 7 | Gleichungen und Formeln | 2 |

## How a lesson runs

The start page is „Hier wächst deine Stadt!“: a town under construction with
seven districts, one per learning area, and one road with 32 building plots.
Ida and Deniz introduce themselves and guide through the lessons. Every finished
lesson becomes a building, and the child's own plan goes into a folder. All
lessons are open from the start and run in the same five steps:

1. **Entdecken:** touch a picture that answers at once, for example add another
   floor to a tower, roll balls down a hill, tie a ribbon around a field or
   raise a gate.
2. **Verstehen:** three short pieces with one idea each (four in „Runden“) and
   the key rule. „Alles noch einmal lesen“ opens the full text with its worked
   example and formulas.
3. **Werkstatt:** a model to drag, slide or type into, and three orders to
   build with it. They are the three goals the lesson had before.
4. **Üben:** one row with the quick check, three generated tasks with a tip and
   two bonus tasks. The bonus tasks are harder and show no tip; help comes after
   a wrong answer. The building of the lesson grows beside the tasks.
   „Rechenweg zeigen“ solves a task and then offers a new one.
5. **Zeigen:** an own plan with the model and an own sentence, then a possible
   solution to compare with. The app does not grade the text.

The three stars stand for solved tasks only: workshop, tasks, bonus. A lesson is
finished with its workshop, the quick check and the three tasks; the bonus is
voluntary. A later wrong answer takes nothing away. Work saved in the versions
with two levels still counts, also where only Level 2 was solved.
Completion records practice, not demonstrated mastery, and never changes FSRS
mastery in ZAM.

Every drag also works with the keyboard and with the controls beside the model;
a calm view switches the movement off. Each area has its own accent colour in
both themes. Prices, temperatures, survey results and measurements in pictures
and tasks are invented examples.

| Folder | Content |
| --- | --- |
| `src/curriculum/` | full texts, key rules, quick checks, model parameters with goals, task generators |
| `src/studio/content/` | first pictures, short pieces, hints and own plans of the lessons |
| `src/studio/scenes/` | pictures and models, all drawn in this repository |
| `src/studio/bench.ts`, `tasks.ts` | working with a model, answering a task |
| `src/studio/lesson.ts`, `way.ts`, `site.ts`, `folder.ts` | lesson page, town, building site and folder of plans |

## Scope and evidence

The [coverage matrix](coverage.json) maps 35 verbatim curriculum
clauses. Rows marked `supported` identify activities that still require
classroom work, including measuring, construction and presentation. The live
page is preserved byte-for-byte in `tests/fixtures/curriculum.html`; its SHA-256
and every clause are checked by `npm run check:curriculum`. The curriculum
supplies no hour allocations. See the [curriculum and legacy audit](../docs/mathematik-mittelschule-5-6-coverage.md).

The curriculum texts and task generators were adapted from Mathematics 5
Realschule; the curriculum selection and supplements are specific to the
Mittelschule. The five steps come from the other upgraded Grade 5 packages.
Teacher videos are left for the separate video step required by the package
standard.

## Run and verify

```sh
npm ci
npm run dev                 # http://localhost:5228/mathematik-mittelschule-5/
npm run typecheck
npm test
npm run check:curriculum
npm run package:zip         # includes the production build
npm run verify:release
npm run test:browser        # needs dist/ and an installed Chrome
```

`npm run test:browser` starts the installed Chrome without a window and with an
empty profile (set `CHROME_BIN` if Chrome is installed elsewhere). It opens
every step of every lesson in both themes at 1280 and 320 pixels and measures:
at most 120 words at once, at most 40 before the first action, no text below
14 px (pictures included), contrast 4.5:1, no sideways scrolling, no step name
broken inside a word and nothing below the row of dots or the picture of the
building. The steps with dots are also opened at 768 and 641 pixels. The five
tasks are looked at once more with the solution open; it alone may exceed 120
words. In windows of 1280×800, 1366×650 and 375×700 it checks that the first
action is visible when a lesson opens, and that model and hint are visible
together after a wrong try. It also checks the quick check, a typed answer, the comparison with a sample,
reloading and the dialogs, and rejects page errors and external requests.
`BROWSER_QA_PART` (`positions`, `studio` or `lessons`), `BROWSER_QA_VIEWS` (for
example `light-1280,dark-320`) and `BROWSER_QA_SLICE` (for example `1/2`) select
a part, so parts can run at the same time. `BROWSER_QA_DIR` sets the folder for
pictures and the report.

The single-file production build is `dist/index.html`. The offline archive is
`release/ZAM-Academy-Mathematik-5-Mittelschule-offline.zip`; extract it and open
the HTML file or a launcher. No server, account or network connection is needed
to learn. Progress and texts stay in the `localStorage` of this browser
(`mathe_ms5_academy_progress_v1`, colour scheme `mathe_ms5_theme`, calm view
`mathe_ms5_motion`). Next to every text field, „Wo bleibt mein Text?“ explains
what to do on a shared user account; resetting the progress deletes the texts too.
External source links open only when selected; there are no media embeds or
background third-party requests.

Every card lives in [cell.json](cell.json), with its lesson URL as `source_link`.
The cell id is `zam-academy:mathematik-mittelschule-5`. Its lesson ids, random
ULIDs and item slugs are pinned in `tests/fixtures/public-contract.json`.
The [legacy inventory](replaces-de-by.json) has no history transfers or
retirements: no Grade 5–7 Mittelschule mathematics fixtures exist in the checked
ZAM source. Realschule and Gymnasium histories are not used as substitutes.

At the Academy root, validate all cells with the CI-pinned core:

```sh
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-cells.mjs
node --test scripts/build-catalog.test.mjs scripts/academy-registry.test.mjs
```

The packages are registered for the existing Pages pipeline. Building them
locally does not publish them; publishing follows the repository's normal merge
and release process.
