# French 6 · Bavarian Gymnasium (first foreign language)

This ZAM Academy package follows the LehrplanPLUS [Fachlehrplan Französisch 6 (1. Fremdsprache)](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/6/franzoesisch/1-fremdsprache): the second year of French for learners who began in Grade 5. Its 28 lessons in eight stages continue Lina and Noé's train tour through France across eight new destinations (**Nantes, Brest, Caen, Reims, Dijon, Grenoble, Avignon, Angoulême**) and cover daily routines, large and ordinal numbers, adjective position and agreement, demonstratives, extended negation, relative clauses, object and stressed pronouns, `-ir` and irregular present verbs, the *passé composé* with *avoir* and *être*, France and Brittany, directions, weather, exchange forms, train announcements, menus and recipes, festivals, posters, comics, pronunciation and self-editing.

Until November 2026 the package also held the second-language path (46 lessons `f6-2-…`). That path now has its own package, [`franzoesisch-2fs-gymnasium-6`](../franzoesisch-2fs-gymnasium-6/), in the atlas cell `franzoesisch-2fs`. Old lesson links `#lesson=f6-2-…` forward there online and show a link offline. Before this package first saves, it hands a learner's second-language entries to the new package once without overwriting existing second-language progress.

Each lesson guides learners through **five short steps**: *Entdecken* (a reactive SVG scene), *Verstehen* (three concise pieces, takeaway card and full text on demand), *Werkstatt* (three varied hands-on rounds with drag, tap, sliders, dialogues and sentence train), *Üben* (one row of tasks: quick check, three required tasks with tips, and two harder voluntary bonus tasks without upfront tips) and *Zeigen* (free writing with model comparison, checklist and optional Extra prompt). Guidance is in German, with French examples and local speech playback on cards and examples.

## Use

Extract the [offline bundle](release/ZAM-Academy-Franzoesisch-Gymnasium-6-offline.zip) after building it, or open `dist/index.html`. Progress and your own texts stay in this browser on this device (`franzoesisch_gym6_academy_progress_v1`). They are not sent anywhere and not synchronised. If several children share one device account, choose „Lokalen Fortschritt zurücksetzen“ at the end; that deletes the texts too.

Finishing the workshop and the required tasks with tips completes a lesson and adds a stamped travel ticket (*Reise-Ticket*) to the collection; voluntary bonus tasks earn a third star and never gate completion. Three listening lessons (*Écouter la météo*, *Un message avant le départ*, *Des sons aux accents*) additionally require an installed French browser voice or a partner reading the provided transcript. Saves from v0.2 keep finished lessons finished (matching the v0.2 completion rule with Text 1) and preserve learner texts from both slots; old links with `&level=` open the lesson directly. The package does not record speech. Source links open on demand. Natural listening and audiovisual material, spontaneous conversation, pronunciation feedback and current-event research still need practice outside the app.

The ZAM cell contains 28 atoms and 84 cards with permanent lesson links. Two matching Grade 7 cards transfer their histories to Grade 6 successors under the approved mapping (`replaces-de-by.json`). The 46 second-language atoms left this cell in version 2026.11.3 and live on unchanged, with the same ids, in `zam-academy:franzoesisch-2fs-gymnasium-6`.

## Verify locally

```sh
npm ci
npm run typecheck
npm test
npm run package:zip
node scripts/verify-browser.mjs
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-cell.mjs
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-migration.mjs
```

Browser verification uses installed headless Chrome with a fresh temporary profile. Set `CHROME_BIN` if Chrome is outside the default macOS location and `BROWSER_QA_DIR` to choose a report directory. `scripts/verify-browser.mjs` checks `positions` (`1280×800`, `1366×650`, `375×700`), `studio` (2,016 screens across `light-1280`, `dark-1280`, `light-320`, `dark-320`, `light-768`), and `lessons` (both themes, moved `f6-2-*` links, second-language hand-over and reset, bonus persistence, `#row-note` contrast, listening fallback and mobile layout). Use zam-core 0.54.0 as pinned in CI. The dev server uses port 5263.

See the [curriculum and legacy inventory record](../docs/franzoesisch-gymnasium-6-coverage.md). Package version 0.3 is awaiting teacher review.
