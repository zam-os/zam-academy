# German 6 Realschule

An offline ZAM Academy course for Grade 6 at Bavarian Realschule: 50 lessons in five steps, each with a picture that reacts, three workshop rounds and one row of tasks. There are 200 required tasks with a tip and 100 voluntary bonus tasks, all checked by the app, 100 writing tasks (one of the two in every lesson is voluntary) and 100 ZAM cards. The lessons follow the LehrplanPLUS curriculum, which is the same for all Wahlpflichtfächergruppen.

| Room on the ship | Learning area | Lessons | What happens there |
| --- | --- | ---: | --- |
| Funkbrücke | Speaking and listening | 8 | Route sketch, school radio, feedback, short talk, reading aloud, conversation, interview and a scene |
| Lesedeck | Reading and media | 13 | Key words, sagas, schwank, a figure and its viewpoint, a poem, the reading roll, factual texts, timetable and chart, sources and media |
| Flaschenpost-Kajüte | Writing | 8 | Plan, paragraphs, narrative, describing an object, a reasoned request, event report, instructions and editing |
| Wortwerft | Language and spelling | 21 | Foreign words, idioms, verb forms, six tenses, passive, prepositions, objects, adverbials, clauses, spelling and punctuation |

## How a lesson works

The start page is the ship of a school paper, the *Pausenpost*; every finished lesson becomes an article and a piece of its room. Every lesson follows the same five steps: *Entdecken* (touch a picture), *Verstehen* (short pieces, one idea each), *Werkstatt* (three rounds), *Üben* (one row of tasks) and *Zeigen* (an own text, compared with a model; a second text is voluntary).

The row holds the quick check and three tasks with a tip, then two bonus tasks. The bonus is harder and voluntary: it shows no tip, and help comes only after a wrong answer. The workshop and the required tasks complete a lesson, in the area *Schreiben* together with a text of the learner's own; the bonus never does. Three stars stand for solved work only: the workshop, the required tasks, the bonus. A later wrong click never takes an earned mark away.

Version 0.1 had two levels, which differed only in the writing task. A lesson finished on either level stays finished, both texts are kept, and old links with `&level=` open the lesson. In six lessons version 0.2 asks one new case, because the old one repeated the quick check or what the lesson had just shown. `former` in `src/curriculum/lessons.json` keeps the earlier right answer: whoever had solved the old case does not solve the new one again. `tests/fixtures/former-answers.json` holds all right answers of version 0.1 for the test of this.

Ten topics are also part of [German 5 Realschule](../deutsch-realschule-5/). `tests/progression.test.ts` checks that they bring their own pictures, openings, rounds, cases and tasks.

| Folder | Content |
| --- | --- |
| `src/curriculum/` | the lesson texts, cases and writing tasks |
| `src/studio/content/` | the pictures' texts, rounds and tasks of all lessons, one or two files per room |
| `src/studio/scenes/` | the drawings, all made in this repository |
| `src/studio/engine.ts` | the rules of the rounds and tasks, without any page |
| `src/studio/lesson.ts`, `newsroom.ts` | the lesson page and the start page |

Real conversations, interviews, talks and performances, at least two complete books by different authors, a library visit and a real film or podcast are practice outside the app. The app does not rate free writing, speech or performance: learners compare their text with a sample and tick a checklist. Progress and drafts stay in the current browser, and "Lokalen Fortschritt zurücksetzen" deletes both.

## Commands

```sh
npm ci
npm run dev              # http://localhost:5254/deutsch-realschule-6/
npm test
npm run check:curriculum
npm run package:zip      # release/ZAM-Academy-Deutsch-Realschule-6-offline.zip
npm run test:browser
```

The ZIP contains a single HTML file and starters for Windows, macOS and Linux. The three speech recordings use a computer voice; they are embedded, with transcripts, and [media provenance](src/media/provenance.json) pins their hashes. They are practice models, not authentic radio or news. Source pages open on request; [source checks](source-checks.json) record their real titles.

Run `npm run test:browser` after building the app. It starts its own headless Chrome with an empty profile. Set `CHROME_BIN` when the default macOS path does not apply. The script opens both texts of every lesson in light and dark, confirms both texts of a lesson and reloads it, decodes the recordings and fails on any request to another host. It also checks every step of every lesson against the limits of the [Grade 5 concept](../docs/plans/2026-12-24-grade-5-upgrade-concept.md): at most 120 words at once, at most 40 before the first action, no text below 14 px, also inside pictures, contrast 4.5:1, no sideways scrolling at 320 px, and a first card or button in sight at 1280 × 800, 1366 × 650 and 375 × 700. These limits depend on the fonts of the machine, so CI runs only the `lessons` part. `BROWSER_QA_PART` (`lessons`, `studio` or `positions`) and `BROWSER_QA_VIEWS` (for example `light-1280,dark-320`) run one part, so that several browsers can share the work; `BROWSER_QA_DIR` keeps the screenshots.

## Curriculum and cards

The [coverage matrix](coverage.json) holds all 61 official expectations. `supported` rows tell practice in the app from listening, talking, reading and research that still happen outside it. The [curriculum and legacy inventory](../docs/deutsch-realschule-6-coverage.md) documents the evidence.

100 ZAM practice items live only in [cell.json](cell.json), two per lesson, with stable lesson links. Thomas approved the [mapping](replaces-de-by.json) of the twelve older cards on 2026-11-19: four review histories move to the corresponding Academy cards and eight cards stay active under their own ids. `scripts/validate-cell.mjs` checks this with the zam-core version pinned in CI, in disposable libraries:

```sh
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-cell.mjs
```

Teacher review and teacher videos are pending (version 0).
