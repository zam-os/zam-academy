# Informatik 8 Mittelschule

An offline-ready German learning package for Grade 8 computer science in
Bavarian Mittelschule. The Regelklasse (R8) and the Mittlere-Reife-Klasse
(M8) share 13 lessons, with guided and transfer practice in each lesson.

| Learning area | Lessons | Workshops |
| --- | ---: | --- |
| Digitaler Informationsaustausch | 4 | Follow a portal request, filter fictional placements, compare data permissions and explore click statistics. |
| Datenverarbeitung | 4 | Select spreadsheet cells, combine values with formulas, and copy relative and absolute references. |
| Programmieren | 5 | Assemble object commands, assign typed values, build a comparison, run nested loops and repair a points game with test cases. |

Each lesson has an interactive diagram, a worked example, a quick check and
three workshop goals. Progress stays in the browser. The linked ZAM cell
provides 39 retrieval cards, three per lesson.

## Development

```sh
npm ci
npm run dev         # http://localhost:5352/informatik-mittelschule-8/
npm run typecheck
npm test
npm run build
npm run package:zip
node scripts/verify-release.mjs
```

Open `dist/index.html` directly or unpack the ZIP in `release/` and open its
HTML file. See the [curriculum coverage and legacy inventory](../docs/informatik-mittelschule-8-coverage.md)
for source snapshots, classroom transfer and publication status.
