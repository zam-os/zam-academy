# Grade 11 German · Bavarian Gymnasium

The package has 50 lessons with 100 ZAM practice cards across all four common learning areas of the Einführungsphase (all Ausbildungsrichtungen; no separate MuG profile area in Grade 11): speaking and listening (10 lessons), reading and media (19), writing (13), and language and spelling (8). The starting package version is 0.0 and Grade 11 teacher review is pending.

Each lesson has two explanatory paragraphs with a worked example, a key rule, an interactive visual workshop with live inline SVG graphics across three selectable states (4 scaled SVG bar charts, 2 three-frame storyboards, 6 figure/communication constellations, 7 timelines, 17 comparison diagrams, 7 sentence/cohesion diagrams, and 7 hierarchical outline trees), a quick check, two cases and a writing task on each of two levels with a model answer and a three-point self-assessment. The package ships no recordings: the two listening texts are read aloud by another person and stay folded until the learner opens them. Drafts and progress stay in the current browser profile under `deutsch_gym11_progress_v1`; a small marker next to every draft field explains this, and "Lokalen Fortschritt zurücksetzen" deletes the drafts too.

The [coverage matrix](coverage.json) maps all 43 LehrplanPLUS expectations of Grade 11 verbatim. The [curriculum and history notes](../docs/deutsch-gymnasium-11-coverage.md) describe the Grade 10 and 12/13 boundaries, classroom practice and the approved inventory in [replaces-de-by.json](replaces-de-by.json) (`approved: "2026-12-06"`, all four legacy Grade 11 Romanticism/Realism items kept active for Q12/13). The [source checks](source-checks.json) record the fetched titles and hashes. The learner texts are original except for short quotations from Andreas Gryphius' "Thränen deß Vaterlandes Anno 1636" and "Abend" (1650), Gotthold Ephraim Lessing's "Emilia Galotti" (1772), Johann Wolfgang von Goethe's "Prometheus", "Willkommen und Abschied" (1775) and "Die Leiden des jungen Werther" (1774), and Friedrich Schiller's "Kabale und Liebe" (1784) in the spelling of the Wikisource and Projekt Gutenberg editions.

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

Vite uses port 5361. Open `dist/index.html` directly after the build, or extract `release/ZAM-Academy-Deutsch-Gymnasium-11-offline.zip` and open the included HTML file. The archive also has launchers for Windows, macOS and Linux.

The browser check opens the built single-file app with a temporary Chrome profile. `CHROME_BIN` selects the Chrome executable and `BROWSER_QA_DIR` the report and screenshot directory. It verifies both levels, light and dark themes, the learning path, references, inline SVGs across all 50 lessons, keyboard activation, chart and constellation interaction, the folded read-aloud texts, mobile layouts without overflow and local progress.

Use the CI version of zam-core to verify enrolment and non-interference with the legacy Grade 11 cell in disposable libraries:

```sh
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-cell.mjs
```
