# Geschichte/Politik/Geographie 6 · Bavarian Mittelschule

The German-language path for Grade 6 Regelklasse has 19 lessons, 19 atoms and 38 cards. The published app path, cell identifier, storage keys and LB 3 links remain `politik-mittelschule-6`.

| Learning area | Lessons | Topics |
| --- | ---: | --- |
| Lebensraum Erde | 4 | Europe including Türkiye, tourism, Central and South America, colonisation, natural hazards |
| Zeit und Wandel | 5 | Medieval work and town life, knowledge exchange, ocean voyages, Reformation |
| Politik und Gesellschaft | 7 | Castles, monasteries, education, power, estates, livelihoods and freedoms |
| Lebenswelt | 3 | Choosing a home, municipal government and local participation |

## Learning world and five-step lessons (v0.3)

Samira (12) and Toni (11) continue their journey from Grade 5 GPG across a new Grade 6 illustrated journey map (*Weiter durch Welt und Zeit!*) with 19 collectible finds arranged chronologically on *Deine Zeitleiste*. Every lesson runs in five short steps:

1. **Entdecken:** an interactive inline SVG drawing that reacts to taps or choices.
2. **Verstehen:** three short pieces plus a *Merkkarte*; the full curriculum text stays under *Alles noch einmal lesen*.
3. **Werkstatt:** three varied rounds (drag/tap classification, dialogues, marking statements with maps/scenes where referenced).
4. **Üben:** one row of tasks without level switching — quick check plus three required tasks with a tip, followed by two harder voluntary bonus tasks without a tip (help appears only after a wrong try).
5. **Zeigen:** free writing with sentence starters and model comparison; the former Level 2 prompt remains available as voluntary *Extra* (Text 2).

A lesson is complete (and adds its find to the timeline) once its three workshop goals and four required tasks are solved; completion never depends on the bonus or Text 2. Existing v0.2 saves (`politik_ms6_academy_progress_v1`), saved drafts, and old `&level=` links continue to work. The [coverage matrix](coverage.json) marks three expectations as `supported` (`stadtspuren`, `wohnort`, `mitreden`), because exploring a real townscape, conducting a voluntary family interview and participating locally belong outside the app.

Progress and drafts stay in the local browser profile (`localStorage`, serialized across open tabs via Web Locks with an opaque-origin fallback). On a shared device account, use “Lokalen Fortschritt zurücksetzen” at the bottom of the page to delete both. The single-file build and ZIP work offline without third-party requests. Only deliberate clicks open source links. See the [coverage notes](../docs/politik-mittelschule-6-coverage.md) for curriculum, maps, illustrations and card history.

## Develop and verify

```sh
npm ci
npm run dev
npm run typecheck
npm test
npm run package:zip
node scripts/check-curriculum.mjs
node scripts/verify-browser.mjs
ZAM_CORE=file:///absolute/path/to/zam-core/dist/index.js node scripts/validate-cell.mjs
```

Vite serves the package at `http://localhost:5261/politik-mittelschule-6/`. The ZIP is `release/ZAM-Academy-Politik-6-offline.zip`.
