# Geschichte/Politik/Geographie 5 · Bavarian Mittelschule

A ZAM Academy package for Jahrgangsstufe 5 of the Bavarian Mittelschule, aligned with the [official GPG 5 Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/5/gpg), checked on 13 November 2026. At the Mittelschule, history is taught inside the combined subject Geschichte/Politik/Geographie, so this one package covers all four Lernbereiche; the Academy registers it once as `fach: "gpg"` and reaches it through the Geschichte, Politik und Gesellschaft and Geographie paths. Learner text is German and addresses the learner with "du".

| Lernbereich | Lessons | Focus |
| --- | ---: | --- |
| 1 · Lebensraum Erde | 11 | Planets, origin of the Earth, continents and oceans, globe and map, climate zones, map reading, Germany, Bavaria, Bavaria compared with the North Sea coast, energy saving, regional purchasing and waste |
| 2 · Zeit und Wandel | 10 | Timeline (v. Chr./n. Chr.), Old and New Stone Age, the change to farming, the Nile then and now, the Roman Empire, the Limes and Roman remains in Bavaria |
| 3 · Politik und Gesellschaft | 5 | Everyday life in Egypt, the society pyramid, the Athenian assembly, Athens as a first approach to democracy, the Greek legacy |
| 4 · Lebenswelt | 8 | Conflicts, I-messages and mediation, rules, class representative election, class council, family forms and family change, inclusion |

## How a lesson runs

The start page is „Die Zeitreise“: a winding trail with 34 stones through four areas, one per Lernbereich. Samira and Toni introduce themselves and guide through the lessons. Every finished lesson puts its find on its stone and a card into „Deine Zeitleiste“, which is sorted by time. All lessons are open from the start and run in the same five steps:

1. **Entdecken:** touch a picture that answers at once, for example fly past the planets, let the Nile rise or open the gate of the Limes.
2. **Verstehen:** three short pieces with one idea each, and the key rule. „Alles noch einmal lesen“ opens the full text.
3. **Werkstatt:** three rounds, for example sort, put in order, find on a map, set a picture, build a sentence or lead a dialogue.
4. **Üben** starts with a quick check and two tasks with tips. Two harder bonus tasks follow in the same row. The learner can skip them. Help appears after an incorrect answer.
5. **Zeigen** opens the first writing prompt. Learners can compare their text with a model and choose a second, optional prompt. Each prompt keeps its own draft and self-assessment. The app does not grade writing.

The three stars represent the workshop, guided practice and bonus work. Completing three workshop goals and all three guided tasks earns a find on the timeline. A later wrong answer keeps earlier credit intact. The app records practice independently of FSRS mastery in ZAM.

Across 34 lessons there are 102 workshop rounds, 102 guided tasks, 68 optional bonus tasks and 68 writing prompts with models. Every drag also works by tapping or using the keyboard. The calm view switches movement off.

| Folder | Content |
| --- | --- |
| `src/curriculum/` | full texts, quick checks, writing tasks with models, sources |
| `src/studio/content/` | explanations, rounds and new tasks of the lessons |
| `src/studio/scenes/` | the pictures and maps, all drawn in this repository |
| `src/studio/engine.ts` | rules of the rounds and tasks, without a page |
| `src/studio/lesson.ts`, `trail.ts` | lesson page and start page |

## Scope and evidence

[coverage.json](coverage.json) holds all 15 Kompetenzerwartungen verbatim with their lessons; `scripts/check-curriculum.mjs` finds each one in the stored page (`tests/fixtures/curriculum.html`, SHA-256 in `coverage.json`). Four rows are `supported` rather than `implemented`: comparing the learner's own region with another German region and checking one's own environmental behaviour (LB 1), applying democratic behaviour in a real election and class council (LB 4) and cooperating respectfully with people with disabilities (LB 4). The app prepares and reflects these; they happen in class and everyday life.

Maps are drawn locally from public-domain Natural Earth data ([src/data/NOTICE.md](src/data/NOTICE.md)); the Roman Empire around 117 AD and the Limes line are simplified sketches and say so. Scenes are drawn in SVG and labelled as simplified. The optional second text on family change asks for a dated figure from the Federal Statistical Office so learners can work with current data. Source links were opened once and their real page titles read (see the [documentation](../docs/gpg-mittelschule-5-coverage.md)); they open only on a click.

Progress and texts stay in the `localStorage` of this browser (`gpg_ms5_academy_progress_v1`, colour scheme `gpg_ms5_theme`, calm view `gpg_ms5_motion`). Next to every text field, „Wo bleibt mein Text?“ explains what to do on a shared user account. Resetting the progress deletes the texts too. No accounts, analytics, external fonts, embeds or background requests. Teacher videos are not part of this version; a separate step adds and checks them.

### Returning learners

Earlier links still open their lesson. The app removes the obsolete setting from the address. A workshop and either complete set of tasks from version 0.1 keep the find and all three guided marks. Previous solves from the harder set count towards the bonus star, including retired questions. Only a retained question can inherit an individual bonus mark. New answers have separate storage keys, so they cannot fill gaps in the old set. Finds from version 0.0 also stay on the timeline.

## Develop and verify

```sh
npm ci
npm run dev           # http://localhost:5241/gpg-mittelschule-5/
npm test
npm run typecheck
npm run build
npm run package:zip
npm run check:curriculum
npm run test:browser
ZAM_CORE=file:///absolute/path/to/zam-core/dist/index.js node scripts/validate-cell.mjs
```

`npm run package:zip` creates `release/ZAM-Academy-GPG-5-offline.zip` with the self-contained HTML and starters for Windows, macOS and Linux. `validate-cell.mjs` installs the cell twice in a disposable library, enrols every card and checks idempotence and source links; it never touches a personal library.

`npm run test:browser` starts the installed Chrome without a window and with an empty profile (set `CHROME_BIN` if Chrome is installed elsewhere) and checks `dist/index.html`. It opens every step of every lesson in both themes at 1280 and 320 pixels. The checks cover word counts, type size, contrast, horizontal overflow, both writing prompts and the one-row layout. In windows of 1280×800, 1366×650 and 375×700 it checks that the first action is visible when a lesson opens and that card and tip stay visible after a wrong card. It also checks the quick check, the comparison with a model, reloading and the dialogs, and rejects page errors and external requests. `BROWSER_QA_PART` (`positions`, `studio` or `lessons`), `BROWSER_QA_VIEWS` (for example `light-1280,dark-320`) and `BROWSER_QA_SLICE` (for example `1/2`) select a part, so parts can run at the same time. `BROWSER_QA_DIR` sets the folder for pictures and the report.

`scripts/build-map-data.mjs` is a one-off preparation step for `src/data/maps.json` and needs the Natural Earth files listed in the NOTICE; CI does not run it.

## Cell contract and publication

`cell.json` is the only card list: 34 atoms, one per lesson, with two cards each (a binary fast check and a short recall), 68 cards. Every card cites `https://academy.zam-os.org/gpg-mittelschule-5/#lesson=<id>`. Atom and item ULIDs and lesson anchors are pinned in `tests/fixtures/public-contract.json` and become a contract on first publication.

zam-os/zam holds no Mittelschule GPG cells, so `replaces-de-by.json` is an empty, unapproved proposal and the cell declares no `replaces` and no `retired_items`. Overlapping Realschule and Gymnasium cells stay active; whether any of them belongs to this mapping is a question for Thomas.
