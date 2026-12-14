# Grade 12 German · Bavarian Berufsoberschule

The package has 63 lessons with 126 ZAM practice cards across all four Lernbereiche of the BOS 12 (all Ausbildungsrichtungen): speaking and listening (10 lessons), reading and media (19), writing (24), and language and spelling (10). The starting package version is 0.0 and Grade 12 teacher review is pending.

The BOS 12 plan, valid from 2027/28, states the same 61 expectations as the FOS 12 plan word for word. The package therefore adapts the lessons of [`deutsch-fos-12`](../deutsch-fos-12/) and keeps its own lesson ids, card ids, storage keys and school bindings. Three lessons whose examples assumed the practical training of FOS Grade 11 now start from the vocational training that BOS learners have completed.

Each lesson has two explanatory paragraphs with a worked example, a key rule, an interactive visual workshop with live inline SVG graphics across three selectable states (3 scaled SVG bar charts, 2 three-frame storyboards, 4 figure constellations, 11 timelines, 30 comparison diagrams, 6 sentence/cohesion diagrams, and 7 hierarchical outline trees), a quick check, two cases and a writing task on each of two levels with a model answer and a three-point self-assessment. The package ships no recordings: the two listening texts are read aloud by another person and stay folded until the learner opens them. Drafts and progress stay in the current browser profile under `deutsch_bos12_progress_v1`; a small marker next to every draft field explains this, and "Lokalen Fortschritt zurücksetzen" deletes the drafts too.

The [coverage matrix](coverage.json) maps all 61 LehrplanPLUS expectations of Grade 12 verbatim (46 `implemented`, 15 `supported`). The [curriculum notes](../docs/deutsch-bos-12-coverage.md) describe the checked plan, the Vorklasse and Grade 13 neighbours, what stays in class and the card inventory. The [source checks](source-checks.json) record the fetched titles and hashes. All learner texts and every `material` example are original; no existing work is quoted, and the three chart lessons use clearly labelled example data.

## Run and verify

```sh
npm ci
npm run dev
npm run typecheck
npm test
npm run check:curriculum
npm run package:zip
npm run test:browser
```

Vite uses port 5410. Open `dist/index.html` directly after the build, or extract `release/ZAM-Academy-Deutsch-BOS-12-offline.zip` and open the included HTML file. The archive also has launchers for Windows, macOS and Linux.

The browser check opens the built single-file app with a temporary Chrome profile. `CHROME_BIN` selects the Chrome executable and `BROWSER_QA_DIR` the report and screenshot directory. It verifies both levels, light and dark themes, the learning path, references, inline SVGs across all 63 lessons, keyboard activation, chart and constellation interaction, the folded read-aloud texts, mobile layouts without overflow and local progress.

Use the CI version of zam-core to verify enrolment in a disposable library:

```sh
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-cell.mjs
```

The package has no `replaces-de-by.json`: ZAM holds no `de-by` cell for Deutsch at the Berufsoberschule, so the cell declares neither `replaces` nor `retired_items`.
