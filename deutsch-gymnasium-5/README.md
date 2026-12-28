# German 5 Gymnasium, Bavaria

50 lessons follow the shared Bavarian LehrplanPLUS Grade 5 German curriculum:
7 on speaking and listening, 13 on reading and media, 8 on writing and 22 on
language and spelling. The package has 150 workshop rounds (three per lesson),
200 required tasks (the quick check, two cases and one more task of each
lesson), 100 voluntary bonus tasks, 100 writing and speaking tasks with a model
(two per lesson, the second one voluntary) and 100 ZAM cards.

## How a lesson runs

The start page is the newsroom of the school paper „Pausenpost“ with four
rooms, one per learning area: Hörstudio, Archiv, Schreibtisch and Korrektorat.
Juna and Emre introduce themselves and guide through the lessons. Every
finished lesson becomes an article in the paper. All lessons are open from the
start and run in the same five steps:

1. **Entdecken:** touch a picture that answers at once, for example move a torch
   through a dark hall, set the bars of a chart or shunt the wagons of a
   sentence train.
2. **Verstehen:** short pieces with one idea each, coloured words and the key rule.
3. **Werkstatt:** three rounds, for example sort, put in order, mark in a text or
   choose the words that work.
4. **Üben:** one row of tasks: the quick check and three tasks with a tip, then
   two harder bonus tasks.
5. **Zeigen:** write or speak freely, then compare with a possible solution and
   three criteria. The app does not grade free writing. A second text is
   voluntary.

The bonus shows no tip, help comes only after a wrong answer. Learners choose,
tap, put sentences in order or type the answer, and the app checks all of it.

The three stars stand for solved tasks only: workshop, required tasks, bonus. A
lesson is finished with its workshop and the required tasks; the bonus never
finishes it. The eight writing lessons also require a text of the learner's own,
compared with the model. A later wrong click takes nothing away. Completion
records practice, not demonstrated mastery.

Until version 0.2 the lessons had two levels. Every task solved on either level
still counts, a finished lesson stays finished, and old links with `&level=`
open the lesson. `src/studio/former-level.ts` keeps the ids of the former
Level 2 for this; a bonus answer never completes a Level 2 that was only half
done.

In eight lessons one of the two cases only repeated the quick check, so version
0.5 asks something new there. `former` in `src/curriculum/lessons.json` keeps
the earlier right answer: whoever had solved the old case does not solve the new
one again. `tests/fixtures/former-answers.json` holds all right answers of
version 0.4 for the test of this.

| Folder | Content |
| --- | --- |
| `src/curriculum/` | materials, quick checks, cases, writing tasks with models, sources |
| `src/studio/content/` | explanations, rounds and new tasks of the lessons |
| `src/studio/scenes/` | the pictures, all drawn in this repository |
| `src/studio/engine.ts` | rules of the rounds and tasks, without a page |
| `src/studio/lesson.ts`, `newsroom.ts` | lesson page and start page |

## Use

The package is published in ZAM Academy (`https://academy.zam-os.org/deutsch-gymnasium-5/`).
Teacher review and teacher videos remain open.

Build and open `dist/index.html` directly, or extract
`release/ZAM-Academy-Deutsch-Gymnasium-5-offline.zip` and open
`ZAM-Academy-Deutsch-Gymnasium-5.html`. The ZIP includes Windows, macOS and Linux
starters. Audio, diagrams and styles are embedded in the HTML; no server or
account is needed. Sources open only on a click.

Progress and texts stay in the `localStorage` of this browser
(`deutsch_gym5_progress_v1`, colour scheme `deutsch_gym5_theme`, calm view
`deutsch_gym5_motion`). Next to every text field, „Wo bleibt mein Text?“
explains what to do on a shared user account. „Lokalen Fortschritt
zurücksetzen“ deletes the texts too.

## Develop and verify

```sh
npm ci
npm run dev                 # port 5249
npm run typecheck
npm test
node scripts/check-curriculum.mjs
npm run package:zip
npm run test:browser
```

`npm run test:browser` starts the installed Chrome without a window and with an
empty profile (set `CHROME_BIN` if Chrome is installed elsewhere) and checks
`dist/index.html`. It opens every step of every lesson in the light and the dark
theme at 1280 and 320 pixels and measures: at most 120 words at once, at most 40
before the first action, no text below 14 px (pictures included), contrast
4.5:1, no sideways scrolling. At 1280, 320 and 768 pixels no text may lie below
the row of dots. In windows of 1280×800, 1366×650 and 375×700 it
checks that the first action is visible when a lesson opens and that card and
tip stay visible after a wrong card. It also checks the quick check, the
comparison with a model, reloading, both recordings and the dialogs, and
rejects page errors and external requests.

`BROWSER_QA_PART` (`positions`, `studio` or `lessons`), `BROWSER_QA_VIEWS` (for
example `light-1280,dark-320`) and `BROWSER_QA_SLICE` (for example `1/2`) select
a part, so parts can run at the same time. `BROWSER_QA_DIR` sets the folder for
pictures and the report.

## Curriculum, cards and origin

The [coverage matrix](coverage.json) maps all 42 official expectations. Its
`supported` rows identify work that still requires other people, a whole
children's or youth book, authentic sources or a library. A model comparison
and self-assessment record practice, not demonstrated mastery. See the
[curriculum and legacy inventory](../docs/deutsch-gymnasium-5-coverage.md) for
the neighbouring-grade check and publication limits.

50 lessons and 100 ZAM practice items live only in [cell.json](cell.json), two per lesson.
The [approved mapping](replaces-de-by.json) transfers one review history for the traditional fairy-tale numbers. The other 15 legacy cards retain their histories on their existing IDs.

Validate installation and enrolment using the published zam-core version
pinned in the repository CI:

```sh
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-cell.mjs
```

This uses disposable libraries, tests 100 fresh cards and repeated installation,
and verifies the approved transfer and the histories of the other legacy cards. It never opens a configured learner library.

The app shell and announcement derive from `deutsch-realschule-5`; the original
computer-voiced story *Die Maus und das Blatt* derives from
`deutsch-mittelschule-5`. Both listening passages have matching transcripts;
[media provenance](src/media/provenance.json) pins their bytes and transcript
hashes. The build needs no speech engine. The lesson form comes from
`deutsch-mittelschule-5`, `deutsch-realschule-5` and `englisch-gymnasium-5`; all
pictures are local SVG.
