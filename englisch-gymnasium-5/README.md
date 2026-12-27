# English 5 · Bavarian Gymnasium

A ZAM Academy learning package for English in Bavarian Gymnasium grade 5, based on the [official LehrplanPLUS curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/5/englisch), checked on 14 November 2026. Learner guidance is German. Examples and practice materials are English.

The package has 40 lessons in eight stages, 120 workshop rounds (three per lesson), 120 required practice tasks with tips (the quick check and two short answers, unchanged since version 0.0), 80 harder voluntary bonus tasks without tips (two per lesson), 40 lesson writing and speaking tasks plus 40 voluntary second texts, and 120 ZAM cards. The saved curriculum and `coverage.json` trace 38 top-level expectations and topic blocks. Grammar sublists remain inside their parent expectation. The official page gives no hours per learning area.

The path starts with greetings, classroom language, numbers and the clock, then covers family, home, pets, articles, pronouns and sentence building. Simple present, the present progressive, modals and the simple past come before school, food, clothes and festivals. Maps introduce the United Kingdom, Great Britain, Ireland and North America. Listening, reading, mediation, writing, a small set of phonetic symbols and a public-domain rhyme complete the path.

There are no teacher videos. Natural listening, live conversation, pronunciation feedback, film clips and a sustained personal vocabulary list remain additional work. The coverage matrix marks those expectations `supported`.

## How a lesson runs

The start page is a map of the British Isles. Mia and Sam travel by balloon through eight stops, one per stage: York, Edinburgh, Loch Ness, Belfast, Liverpool, Cardiff, London and St Ives. The stops are the scenery of a stage, not its curriculum topic. Every finished lesson adds a postcard to the album. All lessons are open from the start and run in the same five steps:

1. **Entdecken:** touch a picture that answers at once, for example turn a clock, light the rooms of a house or swap the wagons of a sentence train.
2. **Verstehen:** short pieces with one idea each, coloured parts of a sentence and the memo card.
3. **Werkstatt:** three rounds, for example sort, mark in a text, find in a picture, set a sentence or hold a conversation.
4. **Üben:** one row of tasks without a level choice — the quick check and two tasks with a tip, followed by two harder voluntary bonus tasks without a tip (help appears only after a wrong answer).
5. **Zeigen:** write or speak freely and compare with a possible model, with an optional second text below.

The three stars stand for solved tasks only: workshop, required tasks, bonus. A lesson is finished with its workshop and the three required tasks with a tip; the bonus is voluntary. The two listening lessons also require listening (local speech or a partner reading the transcript). The lessons on mediation and on writing also require a text of the learner's own, compared with the model. A later wrong click takes nothing away, and everything finished before version 0.2 (including lessons solved on the former Level 2) still counts. Completion records practice, not assessed proficiency.

| Folder | Content |
| --- | --- |
| `src/curriculum/` | curriculum references, reading texts, quick checks, short answers, writing tasks with models, sources |
| `src/studio/content/` | explanations, rounds and bonus tasks of the lessons |
| `src/studio/scenes/` | the pictures, all drawn in this repository |
| `src/studio/engine.ts` | rules of the rounds and tasks, without a page |
| `src/studio/lesson.ts`, `journey.ts` | lesson page and map |

## Use

Open `dist/index.html` or extract `release/ZAM-Academy-Englisch-Gymnasium-5-offline.zip` and open its HTML. Lessons need no server. Source links open only on a click.

Progress and texts stay in the `localStorage` of this browser (`englisch_gym5_academy_progress_v1`, colour scheme `englisch_gym5_theme`, calm view `englisch_gym5_motion`). Next to every text field, „Wo bleibt mein Text?“ explains what to do on a shared user account. „Lokalen Fortschritt zurücksetzen“ deletes the texts too.

## Develop and verify

```sh
npm ci
npm test
npm run package:zip
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-cell.mjs
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-migration.mjs
npm run test:browser
```

`npm test` checks the saved curriculum hashes and all 38 verbatim coverage rows before Vitest. Use `zam-core` 0.54.0, the version pinned in repository CI. `npm run dev` uses port 5247.

`npm run test:browser` starts the installed Chrome without a window and with an empty profile (set `CHROME_BIN` on systems other than macOS) and checks `dist/index.html`. It opens every step of every lesson in the light and the dark theme and measures: at most 120 words at once, at most 40 before the first action, no text below 14 px (pictures included), contrast 4.5:1, no sideways scrolling at 320 px. In windows of 1280×800, 1366×650 and 375×700 it checks that the first action is visible when a lesson opens and that card and tip stay visible after a wrong card. It also checks the quick check, the comparison with a model, reloading, a partner reading aloud and the dialogs.

`BROWSER_QA_PART` (`positions`, `studio` or `lessons`) and `BROWSER_QA_VIEWS` (for example `light-1280,dark-320`) select a part, so parts can run at the same time. `BROWSER_QA_DIR` sets the folder for pictures and the report. Speech with a real voice still needs a check by hand.

## Curriculum boundary and old cards

Grade 6 as the first foreign language introduces present perfect simple, past tense progressive, futures, question tags, adjective comparison, defining relative clauses and the modals could, may, might and should. Those targets are not taught here; a test searches all lesson texts and picture lettering for typical forms. The current Grundschule English page for the two-lesson track was checked on the same day. The expired Grundschule link on the grade 5 page redirected to the LehrplanPLUS homepage.

`replaces-de-by.json` maps `de-by:gymnasium-5-englisch-starter-grammar-tenses`: 4 rows A and 4 rows C, approved by Thomas on 2026-11-15. From cell version 2026.11.2 each A successor declares `replaces`; the C cards stay active and there are no `retired_items`. The neighbouring grade 6 legacy cell still holds simple past and much/many together with later grammar. Whether that cell belongs in this mapping is a question for Thomas. See [the curriculum and inventory record](../docs/englisch-gymnasium-5-coverage.md).
