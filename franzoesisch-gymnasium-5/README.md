# French 5 · Bavarian Gymnasium

A published ZAM Academy learning package for French as the **first foreign language** at [https://academy.zam-os.org/franzoesisch-gymnasium-5/](https://academy.zam-os.org/franzoesisch-gymnasium-5/), based on the [official LehrplanPLUS curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/5/franzoesisch/1-fremdsprache), checked on 14 November 2026. Learner guidance is German; examples and practice materials are French.

The package has 40 lessons in eight stages, 120 workshop rounds, 120 required practice tasks (the quick check and the two short answers of each lesson, with tips, unchanged since version 0.0), 80 harder voluntary bonus tasks without tips, 40 production tasks with a voluntary second text and 120 ZAM cards. The saved curriculum and `coverage.json` trace all 47 top-level expectations and topic blocks. Grammar sublists remain within their parent expectation. The official page gives no hours per learning area.

The path starts with greetings, pronunciation and numbers, then covers family, possessions, articles, present-tense verbs, questions, negation, direct and indirect noun objects, school, leisure, time and near-future plans. France, Paris and Brittany introduce geography and everyday culture. Reading, listening, mediation, correspondence, festivals, an original rhyme and learning techniques complete the path.

## How a lesson works

The start page is a map of France. Lina from Lyon and Noé from Paris travel by train through eight towns, one for each stage: Strasbourg, Lyon, Marseille, Toulouse, Bordeaux, Paris, Rennes and Lille. The towns are the scenery of a stage, not its curriculum topic. Every finished lesson adds a page to the travel diary. All lessons are open from the start and run in the same five steps:

1. **Entdecken**: touch a picture that answers at once. Examples: exchange words in a sentence and see who appears, push a number and watch the 60/80 pattern build up, set a clock, choose a greeting.
2. **Verstehen**: short pieces with one idea each, coloured sentence parts and the key rule on a card.
3. **Werkstatt**: three rounds, for example sorting cards, marking places in a text, coupling a sentence train, searching a picture, setting a model or holding a conversation.
4. **Üben**: one single row of tasks — the quick check and two required tasks with tips, followed by two harder voluntary bonus tasks without tips (help appears only after a wrong answer).
5. **Zeigen**: write or speak freely, then compare with a possible model; a collapsible second text is voluntary.

The three stars stand for solved tasks only: workshop, required tasks and bonus. A lesson is finished when the workshop and the required tasks are done — completion never depends on the bonus tasks. The three listening lessons also need completed local speech or the confirmation that a partner has read the text; „Tu viens samedi ?“ and „Un petit message“ also need an own text (first or voluntary second) that was compared with the model. Editing a text withdraws its comparison. A later wrong click takes nothing away, and saved progress from versions 0.0 and 0.1 — including lessons previously completed on former Level 2 and old `&level=` links — keeps counting. Completion records practice, not assessed language proficiency.

| Folder | Content |
| --- | --- |
| `src/curriculum/` | curriculum binding, materials, quiz and gap items, production tasks with models, sources |
| `src/studio/content/` | explanations, rounds and tasks of the lessons, one file for each stage |
| `src/studio/scenes/` | the pictures, all drawn in this repository |
| `src/studio/engine.ts` | the rules of the rounds and tasks, without a page |
| `src/studio/lesson.ts`, `journey.ts` | the lesson page and the map |

## Use

Open `dist/index.html` or extract `release/ZAM-Academy-Franzoesisch-Gymnasium-5-offline.zip` and open its HTML. The ZIP includes Windows, macOS and Linux launchers. Lessons need no server or internet. Source links open only on a click. There are no video embeds, remote fonts, remote speech voices or background third-party requests.

Progress and texts stay in `localStorage` of this browser (`franzoesisch_gym5_academy_progress_v1`, theme `franzoesisch_gym5_theme`, calm view `franzoesisch_gym5_motion`). Next to every text field, „Wo bleibt mein Text?“ explains what to do with a shared account; „Fortschritt zurücksetzen“ deletes the texts as well.

Only installed French speech voices are accepted. A partner can read every listening transcript if speech is unavailable. Natural listening and audiovisual material, spontaneous conversation, pronunciation feedback, actual drawing, current-event research and a sustained vocabulary programme remain additional work. The coverage matrix marks these expectations `supported` and names the limits. The package neither records nor sends learner speech.

Published regularly at [https://academy.zam-os.org/franzoesisch-gymnasium-5/](https://academy.zam-os.org/franzoesisch-gymnasium-5/) and listed in the public catalog, atlas and Pages build. Teacher review and teacher videos remain open. No cards are installed in a personal library simply by using this app in the browser.

## Develop and verify

```sh
npm ci
npm run typecheck
npm test
npm run package:zip
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-cell.mjs
node scripts/verify-browser.mjs
```

`npm test` checks both source hashes and all 47 verbatim coverage rows before running Vitest. The cell script uses a disposable library: installation does not enrol, 120 cards start fresh, and repeated installation/enrolment preserves a submitted recall record. Use `zam-core` 0.54.0, the version pinned in repository CI.

`verify-browser.mjs` (`npm run test:browser`) launches installed headless Chrome with an empty profile through its debugging pipe. Its default executable is the macOS Chrome path; set `CHROME_BIN` elsewhere. It opens every step of every lesson as it unfolds and measures it: at most 120 words at once, at most 40 before the first action, no text under 14 px (in pictures too), contrast 4.5:1, no sideways scrolling at 320 px, in both themes. In windows of 1280×800, 1366×650 and 375×700 it checks that the first action is in sight when a lesson opens, and that a card and the hint are in sight after a wrong card. It also plays quiz, text comparison, reload, partner reading and the dialogs.

`BROWSER_QA_PART` (`positions`, `studio` or `lessons`) and `BROWSER_QA_VIEWS` (for example `light-1280,dark-320`) check only one part, so the parts can run at the same time. `BROWSER_QA_DIR` chooses the folder for screenshots and the JSON report. The real OS launchers and actual installed speech playback still require manual checks.

For a local server: `npm run dev` uses port 5245. If occupied, choose a free port with `--port`.

## Cell and curriculum boundaries

Cards live only in `cell.json`. The 160 atom/item ULIDs, lesson anchors and slugs are pinned in `tests/fixtures/public-contract.json`. Keep them stable and edit the cell directly. Soft prerequisite edges support remediation without locking access. The cell binds Gymnasium grade 5 without a Realschule track.

The checked grade 6 curriculum introduces object pronouns, adjective agreement/position and passé composé; these are not grade 5 teaching targets here. The local legacy inventory has no Gymnasium French grade 5 or 6 cell. The composite grade-7 card includes a quantity-rule facet, but also several later grammar targets; Thomas explicitly left it with grade 7. `replaces-de-by.json` records that decision and proposes no replacements or retirements. See [the curriculum and inventory record](../docs/franzoesisch-gymnasium-5-coverage.md).
