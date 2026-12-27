# Geography 5 · Bavarian Realschule

A ZAM Academy package for Grade 5 geography at the Bavarian Realschule, aligned with the [official Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/5/geographie), checked on 13 November 2026. The curriculum is the same for all Wahlpflichtfächergruppen. Learner text is German and addresses the learner with "du".

| Lernbereich | Lessons | Hours | Focus |
| --- | ---: | ---: | --- |
| 1 · Einführung in das Fach | 4 | 8 | Geography, media, from aerial view to map, atlas lookup |
| 2 · Planet Erde | 5 | 8 | Solar system, Earth movements, life, satellites, Earth history and structure |
| 3 · Gestalt und Gliederung der Erde | 6 | 10 | Continents and oceans, coordinates, scale, orientation, research journeys, contrasting environments |
| 4 · Veränderung der Erdoberfläche | 5 | 10 | Plates, rocks, erosion, natural hazards, land-use decisions |
| 5 · Deutschland und Bayern | 5 | 8 | Federal states, Bavarian districts, large landscapes, thematic maps, protected areas |
| 6 · Anwendung im Nahraum | 3 | 8 | Town and surroundings, fieldwork, map choice and quality of life |
| 7 · Aktuelle geographische Fragestellung | 3 | 4 | A question about a current event, sources, judgment |

## How a lesson runs

Malin and Kian guide learners from a space station to their own town. All 31 stops on the path are open from the start. Each lesson has five steps.

1. In **Entdecken**, move the Earth through the seasons or change the time of day to see where a bench will be in the shade.
2. **Verstehen** introduces one idea at a time and ends with a key rule. „Alles noch einmal lesen“ opens the full text.
3. **Werkstatt** has three goals. Learners can sort cards, find places on a map or try out a model.
4. **Üben** shows one row. The quick check and two tasks have tips. Two optional bonus tasks follow, with help after a wrong answer.
5. In **Zeigen**, learners can write a text and compare it with a model using a checklist. A second text is optional. Each text has its own draft and checklist. The app does not grade writing.

The three stars represent the workshop, the required tasks and the bonus. The first two stars earn a passport stamp. Learners can go straight to „Zeigen“ and return to the bonus later. Stamps record practice and never change FSRS mastery in ZAM.

The package has 93 workshop rounds, 93 required tasks, 62 bonus tasks and 62 writing prompts with models. Every drag also works by tapping and with the keyboard. The calm view switches off motion.

### Returning learners

Earlier links still open the lesson. A completed lesson keeps its stamp and shows all three required tasks as solved. Each earlier answer in the former second set counts towards the bonus star, including answers to retired questions. A specific bonus task appears solved only if the question matches. New bonus answers use separate storage keys, so they cannot complete a partly solved earlier set. Both drafts and the research notebook keep their original keys.

| Folder | Content |
| --- | --- |
| `src/curriculum/` | full texts, quick checks, writing tasks with models, sources |
| `src/studio/content/` | explanations, rounds and new tasks of the lessons |
| `src/studio/scenes/` | the pictures and maps, all drawn in this repository |
| `src/studio/engine.ts` | rules of the rounds and tasks, without a page |
| `src/studio/lesson.ts`, `way.ts`, `passport.ts` | lesson page, start page and stamps |
| `src/studio/notebook.ts`, `src/project.ts` | the research notebook of Lernbereich 7 |

## Scope and evidence

[coverage.json](coverage.json) holds all 30 Kompetenzerwartungen verbatim with their lessons; `npm run verify:content` finds each one in the stored curriculum page and checks its SHA-256. Fourteen rows are `supported` rather than `implemented`: atlas lookup, sketches, local observation, an accompanied excursion, conservation action, research and presentations happen in class or with the learner's own material. The app prepares them and says so; a filled field is never presented as proof of understanding.

Maps come from public-domain Natural Earth data and are stored in the package; the lines of the Bavarian districts, the large landscapes and the plates are simplified sketches ([src/data/NOTICE.md](src/data/NOTICE.md)). They are for orientation, not for measuring or for exact boundaries. The two thematic maps mark selected examples and carry no statistics. The town, its square and its bus lines are invented examples; the full texts call the town „gedacht“, and checking a real place is a task for class. Source page titles, check dates and SHA-256 values are recorded in [source-checks.json](tests/fixtures/source-checks.json); the links open only on a click.

Progress, texts and the research notebook stay in the `localStorage` of this browser (`geographie_rs5_academy_progress_v1`, colour scheme `geographie_rs5_theme`, calm view `geographie_rs5_motion`). Next to every text field, „Wo bleibt mein Text?“ explains what to do on a shared user account. Resetting the progress deletes the texts too. No accounts, analytics, external fonts, embeds or background requests. Teacher videos are not part of this version; a separate step adds and checks them.

## Develop and verify

```sh
npm ci
npm run dev             # http://localhost:5240/geographie-realschule-5/
npx tsc --noEmit
npm test
npm run verify:content
npm run package:zip     # build, ZIP and verify:release
npm run test:browser
```

`npm run package:zip` creates `release/ZAM-Academy-Geographie-5-offline.zip` with the self-contained HTML and starters for Windows, macOS and Linux and compares the ZIP with the build.

`npm run test:browser` starts the installed Chrome without a window and with an empty profile (set `CHROME_BIN` if Chrome is installed elsewhere) and checks `dist/index.html`. It opens every step of every lesson in the light and the dark theme at 1280 and 320 pixels and measures: at most 120 words at once, at most 40 before the first action, no text below 14 px (pictures included), contrast 4.5:1, no sideways scrolling. In windows of 1280×800, 1366×650 and 375×700 it checks that the first action is visible when a lesson opens and that card and tip stay visible after a wrong card. It also checks the quick check, all five positions in the row, both writing prompts and model answers, reloading and the dialogs. Page errors and external requests fail the check. `BROWSER_QA_PART` (`positions`, `studio` or `lessons`), `BROWSER_QA_VIEWS` (for example `light-1280,dark-320`) and `BROWSER_QA_SLICE` (for example `1/2`) select a part, so parts can run at the same time. `BROWSER_QA_DIR` sets the folder for pictures and the report.

## Cell and older cards

`cell.json` is the only card list: 31 atoms, one per lesson, with two cards each, 62 cards. Every card cites `https://academy.zam-os.org/geographie-realschule-5/#lesson=<id>`. ULIDs, slugs and lesson anchors are pinned in a contract fixture.

[replaces-de-by.json](replaces-de-by.json) records the mapping Thomas approved on 2026-11-14: six A transfers via `replaces` (three from the old Grade 5 cell, three from Grade 6 topics now taught in Grade 5) and ten C cards kept active without retirement. The [curriculum and inventory report](../docs/geographie-5-coverage.md) explains the scope.
