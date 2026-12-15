# Chemistry 12 (Bavarian Berufsoberschule: T, ABU, GH)

LehrplanPLUS has three Fachlehrpläne for Chemie 12 at the Berufsoberschule:
Technik (T), Agrarwirtschaft, Bio- und Umwelttechnologie (ABU) and
Gesundheit (GH). The German-language app follows all three in 49 lessons
across seven stages; the learner picks the Ausbildungsrichtung on the
learning path (T: 36 lessons, ABU: 45, GH: 36).

| Stage | T | ABU | GH |
| --- | --- | --- | --- |
| Wie Chemiker denken und arbeiten | LB 1 | LB 1 | LB 1 |
| Aufbau des Periodensystems | LB 2 | LB 2 | LB 2 |
| Salze und Ionenbindung | LB 3 | LB 3 | LB 3 |
| Molekulare Stoffe und Elektronenpaarbindung | LB 4 | LB 4 | LB 4 |
| Säure-Base-Reaktionen | LB 5 | LB 5 | LB 5 |
| Funktionelle Gruppen, Ester und Biomoleküle | LB 6 | LB 6 | LB 6 |
| Reaktionsgeschwindigkeit und chemisches Gleichgewicht | – | LB 7 | – |

Each lesson has a worked example, a Merksatz, a three-part diagram, an
interactive model with three goals, a quick check with three options and
guided (Level 1) and transfer (Level 2) exercises. The reference view
collects rules and models. Progress stays in the browser (`localStorage`).

The [coverage matrix](coverage.json) links all 126 competency statements
(T 40, ABU 49, GH 37) verbatim to the lessons;
`node scripts/check-curriculum.mjs` checks them against the stored page
snapshots in `tests/fixtures/`. The
[coverage record](../docs/chemie-bos-12-coverage.md) explains the decisions,
the boundary to BOS 13 and *Aspekte der Chemie*, and what stays in class.
The [ZAM cell](cell.json) has 49 atoms with 147 cards; there are no legacy
`de-by` cards for Chemie at the Berufsoberschule, so the cell declares no
`replaces`. Package version 0.0 is open for teacher review.

```sh
npm ci
npm run dev         # http://localhost:5397/chemie-bos-12/
npm run typecheck
npm test
npm run build
npm run package:zip
node scripts/verify-release.mjs
node scripts/check-curriculum.mjs
```

Open `dist/index.html` directly or extract the single-file app and its platform
launchers from `release/ZAM-Academy-Chemie-12-BOS-offline.zip`.
