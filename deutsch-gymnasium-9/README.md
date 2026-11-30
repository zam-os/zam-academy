# Grade 9 German · Bavarian Gymnasium

The package has 49 lessons with 98 ZAM practice cards. The four common units cover listening and speaking (9 lessons), reading and media (15), writing (11), and language and spelling (10). Four lessons form the profile area of the Musisches Gymnasium (MuG). The starting package version is 0.0 and Grade 9 teacher review is pending.

Each lesson has two explanatory paragraphs with a worked example, a key rule, three selectable model states with goals that start open, a quick check, two cases and a writing task on each of two levels with a model answer and a three-point self-assessment. Besides the text and sentence models, learners work with a scaled bar chart, two storyboards, two figure constellations, three timelines and a formal outline. The package ships no recordings: the two listening texts are read aloud by another person and stay folded until the learner opens them. Drafts and progress stay in the current browser profile under `deutsch_gym9_progress_v1`; a small marker next to every draft field explains this, and "Lokalen Fortschritt zurücksetzen" deletes the drafts too.

The [coverage matrix](coverage.json) maps all 48 LehrplanPLUS expectations of Grade 9. The [curriculum and history notes](../docs/deutsch-gymnasium-9-coverage.md) describe the Grade 8 and 10 boundaries, classroom practice and the approved history transfer recorded in [replaces-de-by.json](replaces-de-by.json). The [source checks](source-checks.json) record the fetched titles and hashes. The learner texts are original except for short quotations from Franz Kafka's "Vor dem Gesetz" (1915) and Heinrich Heine's "Die schlesischen Weber" (1847) in the spelling of the Wikisource editions.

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

Vite uses port 5321. Open `dist/index.html` directly after the build, or extract `release/ZAM-Academy-Deutsch-Gymnasium-9-offline.zip` and open the included HTML file. The archive also has launchers for Windows, macOS and Linux.

The browser check opens the built single-file app with a temporary Chrome profile. `CHROME_BIN` selects the Chrome executable and `BROWSER_QA_DIR` the report and screenshot directory. It checks both levels, light and dark themes, the learning path, references, keyboard activation, the chart and constellation models, the folded read-aloud texts and local progress.

Use the CI version of zam-core to verify enrolment and the approved history transfer in disposable libraries.

```sh
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-cell.mjs
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-migration.mjs
```
