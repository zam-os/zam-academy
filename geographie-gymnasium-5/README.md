# Geographie 5 · Bavarian Gymnasium

A ZAM Academy package for Jahrgangsstufe 5 of the Bavarian Gymnasium, aligned with the [official Geographie 5 Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/5/geographie), checked on 14 November 2026. The Gymnasium has one Fachlehrplan for all Ausbildungsrichtungen in Grade 5, so lessons carry no track. Learner text is German and addresses the learner with "du".

| Lernbereich | Lessons | Focus |
| --- | ---: | --- |
| 1 · Geographische Arbeitstechniken | 5 | Map types, atlas work, reading texts, pictures, tables and diagrams, drawing column and bar charts, preparing an excursion |
| 2 · Planet Erde | 11 | Solar system, Earth's layers, continents and oceans, the Earth's uniqueness and its protection, globe and map, compass directions, graticule, height representation, scale, digital geomedia |
| 3 · Naturräume in Bayern und Deutschland | 13 | Germany's and Bavaria's natural regions, sketches and profiles, endogenous and exogenous forces, rocks, the Alps and the glacial series, tourism, natural hazards, uplands, the Bavarian Forest National Park, coasts and the Wadden Sea |
| 4 · Ländliche Räume in Bayern und Deutschland | 6 | Rural change, weather measurement, soils, natural factors of farming, agricultural regions, conventional and organic farming |
| 5 · Städtische Räume in Bayern und Deutschland | 9 | Administrative structure, conurbations, urban growth and functional zones, suburbanisation, city–hinterland relations, city maps, land-use mapping, sustainable redesign |

## How a lesson runs

The start page is „Vom Weltall bis mitten in die Stadt!“: one path with 44 stops from a space station past the globe, the Alps, the coast and the fields into a town. Malin and Kian introduce themselves and guide through the lessons. Every finished lesson puts a stamp into „Dein Reisepass“. All lessons are open from the start and run in the same five steps:

1. **Entdecken:** set or touch a picture that answers at once, for example send the Sun over the sky, melt the glacier in front of the Alps or look for a place for a furniture store.
2. **Verstehen:** three short pieces with one idea each, and the key rule. „Alles noch einmal lesen“ opens the full text.
3. **Werkstatt:** three rounds, for example sort, put in order, find on a map, set a picture, check facts or lead a dialogue.
4. **Üben** starts with a quick check and two tasks with tips. Two harder bonus tasks follow in the same row. They are optional and offer help after an incorrect answer.
5. **Zeigen** invites the learner to write a text and compare it with a model. A second text is optional. The app keeps the drafts and comparisons separate.

The three stars represent the workshop, guided practice and bonus. Completing the three workshop goals and all three guided tasks earns the passport stamp. The path, lesson and passport use the same progress record. Practice in this app leaves FSRS mastery in ZAM unchanged.

Version 0.2 includes 132 workshop rounds, 132 guided tasks, 88 bonus tasks and 88 writing prompts with models. Earlier stamps and individual answers still count. A completed set of former advanced tasks fills the required row. A partial set earns credit towards the bonus star, and only a matching question gets a filled bonus dot. New bonus answers have separate storage keys. Every drag also works by tapping and with the keyboard. A calm view switches the movement off. Each area has its own accent colour in both themes.

| Folder | Content |
| --- | --- |
| `src/curriculum/` | full texts, quick checks, writing tasks with models, sources |
| `src/studio/content/` | explanations, rounds and new tasks of the lessons |
| `src/studio/scenes/` | the pictures and maps, all drawn in this repository |
| `src/studio/engine.ts` | rules of the rounds and tasks, without a page |
| `src/studio/lesson.ts`, `way.ts`, `passport.ts` | lesson page, start page and stamps |

## Scope and evidence

[coverage.json](coverage.json) holds all 28 Kompetenzerwartungen and the 16 "Inhalte zu den Kompetenzen" verbatim with their lessons; `node scripts/check-curriculum.mjs` finds each one in the stored page (`tests/fixtures/curriculum.html`, SHA-256 in `coverage.json`). Seven rows are `supported` rather than `implemented`: real measurements, experiments with rock and soil samples, drawing own sketches, the excursion, mapping a real street and presenting own ideas. The app prepares and rehearses them; they happen in class.

Maps come from public-domain Natural Earth data and are stored in the package; the lines of the Bavarian Regierungsbezirke, the natural regions and the large landscapes are simplified sketches ([src/data/NOTICE.md](src/data/NOTICE.md)). They are for orientation, not for measuring or for exact boundaries. The valley, the town, the village and the main street in the pictures are invented examples; the amounts in the climate, planet and farm models are qualitative. Source links were opened once and their real page titles read (see the [documentation](../docs/geographie-gymnasium-5-coverage.md)); they open only on a click.

Progress and texts stay in the `localStorage` of this browser (`geo_gym5_academy_progress_v1`, colour scheme `geo_gym5_theme`, calm view `geo_gym5_motion`). Next to every text field, „Wo bleibt mein Text?“ explains what to do on a shared user account. Resetting the progress deletes the texts too. No accounts, analytics, external fonts, embeds or background requests. Teacher videos are not part of this version; a separate step adds and checks them.

## Develop and verify

```sh
npm ci
npm run dev           # http://localhost:5244/geographie-gymnasium-5/
npx tsc --noEmit
npm test
npm run build
npm run package:zip     # build, ZIP and verify:release
npm run test:browser
node scripts/check-curriculum.mjs
ZAM_CORE=file:///absolute/path/to/zam-core/dist/index.js node scripts/validate-migration.mjs
```

`npm run package:zip` creates `release/ZAM-Academy-Geographie-Gymnasium-5-offline.zip` with the self-contained HTML and starters for Windows, macOS and Linux, and verifies it. `validate-migration.mjs` uses disposable libraries only.

`npm run test:browser` starts the installed Chrome without a window and with an empty profile (set `CHROME_BIN` if Chrome is installed elsewhere) and checks `dist/index.html`. It opens every step of every lesson in the light and the dark theme at 1280 and 320 pixels and measures: at most 120 words at once, at most 40 before the first action, no text below 14 px (pictures included), contrast 4.5:1, no sideways scrolling. In windows of 1280×800, 1366×650 and 375×700 it checks that the first action is visible when a lesson opens and that card and tip stay visible after a wrong card. It also checks the quick check, the comparison with a model, reloading and the dialogs, and rejects page errors and external requests. `BROWSER_QA_PART` (`positions`, `studio` or `lessons`), `BROWSER_QA_VIEWS` (for example `light-1280,dark-320`) and `BROWSER_QA_SLICE` (for example `1/2`) select a part, so parts can run at the same time. `BROWSER_QA_DIR` sets the folder for pictures and the report.

`scripts/build-map-data.mjs` is a one-off preparation step for `src/data/maps.json` and needs the Natural Earth files listed in the NOTICE; the shape of Greenland was added afterwards. CI does not run it.

## Cell contract and mapping

`cell.json` is the only card list: 44 atoms, one per lesson, with two cards each (a binary fast check and a short recall), 88 cards, and 30 soft prerequisites. Every card cites `https://academy.zam-os.org/geographie-gymnasium-5/#lesson=<id>`. Lesson ids use the prefix `geogym5-`, distinct from the Realschule package's `geo5-`. Atom and item ULIDs and lesson anchors are pinned in `tests/fixtures/public-contract.json` and become a contract on first publication.

[replaces-de-by.json](replaces-de-by.json) maps the eight items of `de-by:gymnasium-5-geographie-erde-gradnetz-orientierung`: 3 A (prime meridian, contour spacing, Main and Danube drainage) and 5 C kept active. Thomas approved this mapping on 2026-11-14; the three successor fast checks carry `replaces` from the first publication, and no card is retired. `node scripts/validate-migration.mjs` (with `ZAM_CORE`) moves reviewed histories unchanged in a disposable library, keeps the C cards in review, checks that repeated installs change nothing and that a learner holding both an old card and its successor makes the install refuse.
