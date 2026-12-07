# Grade 11 German · Bavarian Fachoberschule

The package has 59 lessons with 118 ZAM practice cards across all four Lernbereiche of the FOS 11 (Vorklasse, all Ausbildungsrichtungen): speaking and listening (8 lessons), reading and media (20), writing (21), and language and spelling (10). The starting package version is 0.0 and Grade 11 teacher review is pending.

Each lesson has two explanatory paragraphs with a worked example, a key rule, an interactive visual workshop with live inline SVG graphics across three selectable states (3 scaled SVG bar charts, 2 three-frame storyboards, 9 figure constellations, 10 timelines, 20 comparison diagrams, 8 sentence/cohesion diagrams, and 7 hierarchical outline trees), a quick check, two cases and a writing task on each of two levels with a model answer and a three-point self-assessment. The package ships no recordings: the two listening texts are read aloud by another person and stay folded until the learner opens them. Drafts and progress stay in the current browser profile under `deutsch_fos11_progress_v1`; a small marker next to every draft field explains this, and "Lokalen Fortschritt zurücksetzen" deletes the drafts too.

The [coverage matrix](coverage.json) maps all 57 LehrplanPLUS expectations of Grade 11 verbatim (46 `implemented`, 11 `supported`). The [curriculum notes](../docs/deutsch-fos-11-coverage.md) describe the checked plan, the missing Grade 12 and 13 neighbours, what stays in class and the card inventory. The [source checks](source-checks.json) record the fetched titles and hashes. All learner texts and every `material` example are original; no existing work is quoted, and the three chart lessons use clearly labelled example data.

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

Vite uses port 5366. Open `dist/index.html` directly after the build, or extract `release/ZAM-Academy-Deutsch-FOS-11-offline.zip` and open the included HTML file. The archive also has launchers for Windows, macOS and Linux.

The browser check opens the built single-file app with a temporary Chrome profile. `CHROME_BIN` selects the Chrome executable and `BROWSER_QA_DIR` the report and screenshot directory. It verifies both levels, light and dark themes, the learning path, references, inline SVGs across all 59 lessons, keyboard activation, chart and constellation interaction, the folded read-aloud texts, mobile layouts without overflow and local progress.

Use the CI version of zam-core to verify enrolment in a disposable library:

```sh
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-cell.mjs
```

The package has no `replaces-de-by.json`: ZAM holds no `de-by` cell for Deutsch at the Fachoberschule, so the cell declares neither `replaces` nor `retired_items`.
