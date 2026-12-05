# Grade 10 Informatics at Bavarian Mittelschule

A seven-lesson browser app for the Mittlere-Reife-Klasse (M10). It follows
LehrplanPLUS Inf10 LB 1, “Datenverarbeitung und Programmieren”. The app uses a
fictional school library to connect database modelling, relational tables,
queries, forms and a guided application.

| Lesson | Workbench |
| --- | --- |
| Wozu eine Datenbank? | Switch between the circulation report and underlying tables. |
| Ein ER-Diagramm zeichnen | Label both relationships and test their cardinalities against records. |
| Tabellen mit Schlüsseln verknüpfen | Build the schema in SQLite and test key constraints by inserting a loan. |
| Abfragen über mehrere Tabellen | Run joined queries with AND and OR and write a join condition in practice. |
| Formulare für flexible Abfragen | Assemble a search form and bind both filters to the query. |
| Datenbank oder Tabellenkalkulation? | Choose a tool for record keeping or a calculation. |
| Eine Bücherei-Auskunft bauen | Assemble and test the input, query and output of a database application. |

Each lesson has a keyboard-operable diagram, worked example, quick check,
three workbench goals, guided practice and transfer practice. The 21 German
ZAM cards in [cell.json](cell.json) link directly to their lessons. The
[coverage matrix](coverage.json) gives the official competency wording and
the lesson evidence. The [coverage notes](../docs/informatik-mittelschule-10-coverage.md)
document scope and the legacy inventory.

The SQLite engine uses the same sql.js dependency as the Academy SQL package.
The production build includes its WebAssembly binary in the HTML. The
workbench data lives in memory and lesson progress is stored in this
browser's local storage. All records are fictional.

## Run locally

```sh
npm ci
npm run dev
npm test
npm run build
npm run package:zip
node scripts/verify-release.mjs
```

Vite defaults to port 5349. Open `dist/index.html` in a current browser for
the offline app, or distribute the ZIP in `release/`, which includes
launchers for Windows, macOS and Linux. A lesson link accepts a practice
level, for example `#lesson=ms10-abfragen&level=2`.

Package version 0.0 records that teacher acceptance is pending.
