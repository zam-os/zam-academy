# German 6 Gymnasium

An offline ZAM Academy course for Grade 6 at Bavarian Gymnasium: 49 lessons in five steps, each with a picture that reacts, three workshop rounds and one row of tasks. There are 196 required tasks with a tip and 98 voluntary bonus tasks, all checked by the app, 98 writing tasks (one of the two in every lesson is voluntary) and 98 ZAM cards. The lessons follow the shared LehrplanPLUS curriculum of all Gymnasium programmes.

| Room on the ship | Learning area | Lessons | What happens there |
| --- | --- | ---: | --- |
| Funkbrücke | Speaking and listening | 8 | School radio, feedback, reading aloud, short talks, discussion and role-play |
| Lesedeck | Reading and media | 12 | Ariadne’s maze, literary forms, a reading diary, timetable and chart, source checks and a camera workshop |
| Flaschenpost-Kajüte | Writing | 8 | Writing plans, narrative, event reports, procedures, reasoned requests and editing |
| Wortwerft | Language and spelling | 21 | Tenses, active and passive, objects, adverbials, clauses, word fields, spelling and punctuation |

## How a lesson works

The start page is the ship of a school paper, the *Pausenpost*; every finished lesson becomes an article and a piece of its room. Every lesson follows the same five steps: *Entdecken* (touch a picture), *Verstehen* (short pieces, one idea each), *Werkstatt* (three rounds), *Üben* (one row of tasks) and *Zeigen* (an own text, compared with a model; a second text is voluntary).

The row holds the quick check and three tasks with a tip, then two bonus tasks. The bonus is harder and voluntary: it shows no tip, and help comes only after a wrong answer. The workshop and the required tasks complete a lesson, in the area *Schreiben* together with a text of the learner's own; the bonus never does. Three stars stand for solved work only: the workshop, the required tasks, the bonus. A later wrong click never takes an earned mark away.

Version 0.0 had two levels, which differed only in the writing task. A lesson finished on either level stays finished, both texts are kept, and old links with `&level=` open the lesson. In 18 lessons version 0.1 asks at least one new case, because the old one repeated the quick check or what the lesson had just shown, or was a case of Grade 5. `former` in the lesson files keeps the earlier right answer: whoever had solved the old case does not solve the new one again. `tests/fixtures/former-answers.json` holds all right answers of version 0.0 for the test of this.

17 topics are also part of [German 5 Gymnasium](../deutsch-gymnasium-5/). `tests/progression.test.ts` checks that they bring their own pictures, openings, rounds, cases and tasks. Four lessons still share a text or a writing task with Grade 5 and six cards ask the same as a Grade 5 card; the [curriculum review](../docs/deutsch-gymnasium-6-coverage.md) lists them.

| Folder | Content |
| --- | --- |
| `src/curriculum/` | the lesson texts, cases and writing tasks of the four areas |
| `src/studio/content/` | the pictures' texts, rounds and tasks of all lessons, one or two files per room |
| `src/studio/scenes/` | the drawings, all made in this repository |
| `src/studio/engine.ts` | the rules of the rounds and tasks, without any page |
| `src/studio/lesson.ts`, `newsroom.ts` | the lesson page and the start page |

A complete book, live talks and discussions, a library visit, external media and word processing are practice outside the app. The app does not rate free writing, speech or performance: learners compare their text with a sample and tick a checklist. Progress and drafts stay in the current browser, and "Lokalen Fortschritt zurücksetzen" deletes both.

## Commands

```sh
npm ci
npm run dev              # http://localhost:5260/deutsch-gymnasium-6/
npm test
npm run check:curriculum
npm run package:zip      # release/ZAM-Academy-Deutsch-Gymnasium-6-offline.zip
npm run test:browser
```

The ZIP contains a single HTML file and starters for Windows, macOS and Linux. The two speech recordings use a computer voice; they are embedded, with transcripts. Source pages open on request.

Run `npm run test:browser` after building the app. It starts its own headless Chrome with an empty profile. Set `CHROME_BIN` when the default macOS path does not apply. The script opens both texts of every lesson in light and dark, confirms both texts of a lesson and reloads it, decodes both recordings and fails on any request to another host. It also checks every step of every lesson against the limits of the [Grade 5 concept](../docs/plans/2026-12-24-grade-5-upgrade-concept.md): at most 120 words at once, at most 40 before the first action, no text below 14 px, also inside pictures, contrast 4.5:1, no sideways scrolling at 320 px, and a first card or button in sight at 1280 × 800, 1366 × 650 and 375 × 700. These limits depend on the fonts of the machine, so CI runs only the `lessons` part. `BROWSER_QA_PART` (`lessons`, `studio` or `positions`) and `BROWSER_QA_VIEWS` (for example `light-1280,dark-320`) run one part, so that several browsers can share the work; `BROWSER_QA_DIR` keeps the screenshots.

Teacher review is pending (version 0). [cell.json](cell.json) holds 98 ZAM review items with stable lesson links. The [curriculum and legacy review](../docs/deutsch-gymnasium-6-coverage.md) documents the evidence and the scope of the card proposal.
