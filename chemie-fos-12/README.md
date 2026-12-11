# Chemistry 12 (Bavarian Fachoberschule: T, ABU)

LehrplanPLUS has two Fachlehrpläne for Chemie 12 at the Fachoberschule:
Technik (T) and Agrarwirtschaft, Bio- und Umwelttechnologie (ABU); there is
no Chemie 12 for Sozialwesen, Wirtschaft or Gestaltung. The German-language
app follows both in 38 lessons across four stages; the learner picks the
Ausbildungsrichtung on the learning path (T: 31 lessons, ABU: 38).

| Stage | T | ABU |
| --- | --- | --- |
| Wie Chemiker denken und arbeiten | LB 1 | LB 1 |
| Funktionelle Gruppen und Reaktionsmechanismen der organischen Chemie | LB 2 | LB 2 |
| Reaktionsgeschwindigkeit und chemisches Gleichgewicht | LB 3 | LB 3 |
| Redoxreaktionen und Elektrochemie | LB 4 | LB 4 |

Each lesson has a worked example, a Merksatz, a three-part diagram, an
interactive model with three goals, a quick check with three options and
guided (Level 1) and transfer (Level 2) exercises. The reference view
collects rules and models. Progress stays in the browser (`localStorage`).

The [coverage matrix](coverage.json) links all 72 competency statements
(T 32, ABU 40) verbatim to the lessons;
`node scripts/check-curriculum.mjs` checks them against the stored page
snapshots in `tests/fixtures/`. The
[coverage record](../docs/chemie-fos-12-coverage.md) explains the decisions
and what stays in class. The [ZAM cell](cell.json) has 38 atoms with 114
cards. No legacy `de-by` cell exists for Chemie at the Fachoberschule, and
the Gymnasium-12 cells on the same topics are already assigned to
`chemie-gymnasium-12`, so the cell declares no `replaces` and
[`replaces-de-by.json`](replaces-de-by.json) stays proposal-only until
Thomas decides. Package version 0.0 is open for teacher review.

```sh
npm ci
npm run dev         # http://localhost:5377/chemie-fos-12/
npm run typecheck
npm test
npm run build
npm run package:zip
node scripts/verify-release.mjs
node scripts/check-curriculum.mjs
```

Open `dist/index.html` directly or extract the single-file app and its platform
launchers from `release/ZAM-Academy-Chemie-12-FOS-offline.zip`.
