# Geography 6 · Bavarian Realschule

One German-language learning path for all tracks, continuing the Grade 5 expedition with Malin (12) and Kian (11) across Europe (*„Auf Expedition durch Europa!“*). The 25 lessons cover Europe, weather and climate, agriculture and food, transport and industry, energy, tourism, and current geographical questions. The [coverage matrix](coverage.json) records how the package addresses each of the 35 official competencies. [LehrplanPLUS Bayern](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/6/geographie)

## Study and practise

- **Five short steps per lesson:** *Entdecken* (a reactive offline map or diagram per lesson using public-domain Natural Earth outlines), *Verstehen* (three bite-sized pieces plus the key takeaway and the full original text under *„Alles noch einmal lesen“*), *Werkstatt* (three varied interactive rounds: sorting cards with mouse/touch/keyboard, tapping map spots, adjusting models, comparing sources, or conversations), *Üben* (one task row: quick check + three guided tasks with tips + two voluntary harder bonus tasks whose help appears only after a wrong answer), and *Zeigen* (free local draft with model comparison, voluntary *Extra-Text* from former Level 2, and preserved country-dossier / current-event research worksheets).
- **Completion & passport:** Each lesson finishes with all three workshop rounds plus the quick check and the three guided tasks with tips — never depending on the voluntary bonus tasks or the free writing step — and adds a unique European passport stamp. Saved v0.0 progress, completed lessons, drafts, research worksheets, and `#lesson=…&level=2` deep links stay intact.
- **Offline & local-only:** The training app, all 25 reactive SVG scenes, bonus diagrams, and exercises run completely offline with zero third-party requests. Progress, drafts, and worksheets remain in `localStorage` and are fully cleared by *„Lokalen Fortschritt zurücksetzen“*. External curriculum and case links open only on request.

## Run and build

```sh
npm ci
npm run dev          # http://localhost:5257/geographie-realschule-6/
npm run verify:content
npm test
npm run package:zip
npm run verify:browser
```

The ZIP in `release/` contains a standalone HTML file, launchers for Windows/macOS/Linux, and instructions (`scripts/verify-release.mjs` checks every byte and starter syntax). The browser QA script (`scripts/verify-browser.mjs`) opens the built single-file HTML in headless Chrome with an empty profile and checks viewport positioning (`1280×800`, `1366×650`, `375×700`), all five steps across light/dark desktop, tablet, and 320 px mobile, mouse/touch drag-and-drop, legacy v0.0 migration, and solving all 150 practice/bonus tasks wrong and right.

The [ZAM cell](cell.json) has 50 review cards, each linked to its lesson. The [curriculum and legacy review](../docs/geographie-6-coverage.md) explains the three approved review-history transfers from the former Grade 7 Europe cell. Package version 0.1 awaits teacher review.
