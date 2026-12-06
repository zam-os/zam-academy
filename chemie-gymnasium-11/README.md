# Chemistry 11 (Bavarian Gymnasium, NTG)

Chemie 11 is taught only in the naturwissenschaftlich-technologisches
Gymnasium. The German-language app follows the LehrplanPLUS in 31 lessons
across four stages: chemical practices (LB 1), food chemistry (LB 2),
medicines in the digestive system (LB 3.1) and painkillers (LB 3.2). Lessons
combine worked examples, structure drawings, a three-part diagram, an
interactive model with goals, a quick check and guided and transfer
exercises. The reference view collects rules and models. Progress is stored
locally in the browser.

The [coverage matrix](coverage.json) links the 38 official competency
statements to the app. The [coverage and legacy card record](../docs/chemie-gymnasium-11-coverage.md)
describes the classroom work the models support and the approved card
mapping. The [ZAM cell](cell.json) contains 94 cards with lesson links; one
of them takes over the review history of a legacy Grade 11 card. Package version 0.0 is open for teacher review.

```sh
npm ci
npm run dev         # http://localhost:5354/chemie-gymnasium-11/
npm run typecheck
npm test
npm run build
npm run package:zip
node scripts/verify-release.mjs
node scripts/verify-legacy-snapshots.mjs
ZAM_CORE=<file URL to zam-core dist/index.js> node scripts/validate-migration.mjs
```

Open `dist/index.html` directly or extract the single-file app and its platform
launchers from `release/ZAM-Academy-Chemie-11-Gymnasium-offline.zip`.
