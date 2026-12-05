# Chemistry 10 (Bavarian Gymnasium)

Choose the NTG path or the shared HG, SG, MuG, WWG and SWG path. The
German-language app contains 38 lessons overall. The NTG path has 22 lessons
across LB 1–4, including two marked profile lessons. The HG–SWG path has 34
lessons across LB 1–6, including molecular geometry and intermolecular forces.
Lessons combine worked examples, labeled diagrams, interactive models, a quick
check and guided and transfer exercises. The reference view collects rules and
formulas. Progress is stored locally in the browser.

The [coverage matrix](coverage.json) links the official competency statements
to the app. The [coverage and legacy card record](../docs/chemie-gymnasium-10-coverage.md)
describes the classroom work supported by the models and the seven approved
legacy card transfers. The [ZAM cell](cell.json) contains 115 cards with lesson links.
Package version 0.0 is open for teacher review.

```sh
npm ci
npm run dev         # http://localhost:5341/chemie-gymnasium-10/
npm run typecheck
npm test
npm run build
npm run package:zip
node scripts/verify-release.mjs
node scripts/verify-legacy-snapshots.mjs
```

Open `dist/index.html` directly or extract the single-file app and its platform
launchers from `release/ZAM-Academy-Chemie-10-Gymnasium-offline.zip`.
