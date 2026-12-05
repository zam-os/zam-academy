# Grade 10 German · Bavarian Gymnasium

The package has 55 lessons with 110 ZAM practice cards. The four common units cover listening and speaking (9 lessons), reading and media (19), writing (14), and language and spelling (10). Three lessons form the profile area of the Musisches Gymnasium (MuG). The starting package version is 0.0 and Grade 10 teacher review is pending.

Each lesson has two explanatory paragraphs with a worked example, a key rule, three selectable model states with goals that start open, a quick check, two cases and a writing task on each of two levels with a model answer and a three-point self-assessment. Besides the text and sentence models, learners work with three scaled bar charts, three storyboards, three figure constellations, nine timelines and a formal outline. The package ships no recordings: the two listening texts are read aloud by another person and stay folded until the learner opens them. Drafts and progress stay in the current browser profile under `deutsch_gym10_progress_v1`; a small marker next to every draft field explains this, and "Lokalen Fortschritt zurücksetzen" deletes the drafts too.

The [coverage matrix](coverage.json) maps all 49 LehrplanPLUS expectations of Grade 10. The [curriculum and history notes](../docs/deutsch-gymnasium-10-coverage.md) describe the Grade 9 and 11 boundaries, classroom practice and the card mapping in [replaces-de-by.json](replaces-de-by.json), approved by Thomas on 2026-12-05: a legacy Grade 10 card passes its review history to `d10-lyrik-modern-check` and a legacy Grade 8 card (Goethe's novella definition) to `d10-novelle-rahmen-check`; `scripts/validate-migration.mjs` checks both transfers. The [source checks](source-checks.json) record the fetched titles and hashes. The learner texts are original except for short quotations from Immanuel Kant's "Beantwortung der Frage: Was ist Aufklärung?" (1784), Gotthold Ephraim Lessing's "Nathan der Weise" (1779) and "Der Rabe und der Fuchs" (1759), Theodor Storm's "Der Schimmelreiter" (1888), Andreas Gryphius' "Es ist alles eitel" (1658), Georg Heym's "Die Stadt" (1911) and Goethe's novella definition in Eckermann's conversations (1827), in the spelling of the Wikisource and Projekt Gutenberg editions.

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

Vite uses port 5351. Open `dist/index.html` directly after the build, or extract `release/ZAM-Academy-Deutsch-Gymnasium-10-offline.zip` and open the included HTML file. The archive also has launchers for Windows, macOS and Linux.

The browser check opens the built single-file app with a temporary Chrome profile. `CHROME_BIN` selects the Chrome executable and `BROWSER_QA_DIR` the report and screenshot directory. It checks both levels, light and dark themes, the learning path, references, keyboard activation, the chart and constellation models, the folded read-aloud texts and local progress.

Use the CI version of zam-core to verify enrolment and the history transfer in disposable libraries.

```sh
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-cell.mjs
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-migration.mjs
```
