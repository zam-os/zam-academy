# Chemistry 11 (Bavarian Fachoberschule: T, ABU, S)

LehrplanPLUS has three Fachlehrpläne for Chemie 11 at the Fachoberschule:
Technik (T), Agrarwirtschaft, Bio- und Umwelttechnologie (ABU) and
Sozialwesen (S). The German-language app follows all three in 49 lessons
across eight stages; the learner picks the Ausbildungsrichtung on the
learning path (T: 43 lessons, ABU: 41, S: 36).

| Stage | T | ABU | S |
| --- | --- | --- | --- |
| Wie Chemiker denken und arbeiten | LB 1 | LB 1 | LB 1 |
| Aufbau des Periodensystems | LB 2 | LB 2 | LB 2 |
| Salze und Ionenbindung | LB 3 | LB 3 | LB 3 |
| Molekulare Stoffe und Elektronenpaarbindung | LB 4 | LB 4 | LB 4 |
| Stöchiometrie | LB 5 | LB 5 | – |
| Säure-Base-Reaktionen | LB 6 | LB 6 | LB 5 |
| Biomoleküle | – | – | LB 6 |
| Chemisches Praktikum | LB 7 | LB 7 | – |

Each lesson has a worked example, a Merksatz, a three-part diagram, an
interactive model with three goals, a quick check with three options and
guided (Level 1) and transfer (Level 2) exercises. The reference view
collects rules and models. Progress stays in the browser (`localStorage`).

The [coverage matrix](coverage.json) links all 143 competency statements
(T 52, ABU 51, S 40) verbatim to the lessons;
`node scripts/check-curriculum.mjs` checks them against the stored page
snapshots in `tests/fixtures/`. The
[coverage record](../docs/chemie-fos-11-coverage.md) explains the decisions
and what stays in class. The [ZAM cell](cell.json) has 49 atoms with 147
cards; there are no legacy `de-by` cards for this subject and school type, so
the cell declares no `replaces`. Package version 0.0 is open for teacher
review.

```sh
npm ci
npm run dev         # http://localhost:5360/chemie-fos-11/
npm run typecheck
npm test
npm run build
npm run package:zip
node scripts/verify-release.mjs
node scripts/check-curriculum.mjs
```

Open `dist/index.html` directly or extract the single-file app and its platform
launchers from `release/ZAM-Academy-Chemie-11-FOS-offline.zip`.
