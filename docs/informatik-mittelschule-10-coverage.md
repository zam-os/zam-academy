# Grade 10 Mittelschule Informatics coverage

The [ISB LehrplanPLUS Fachlehrplan Informatik M10](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/10/informatik/mittlere-reife-klasse)
specifies one learning area, **Inf10 LB 1, Datenverarbeitung und
Programmieren**, for the Mittlere-Reife-Klasse. The page lists seven
competencies and five content bullets. It gives no lesson-hour allocation.
The snapshot was downloaded on 2026-12-05 with a browser user agent. Its
decoded HTML SHA-256 is recorded in
[coverage.json](../informatik-mittelschule-10/coverage.json) and verified by
`node informatik-mittelschule-10/scripts/check-curriculum.mjs`.

| Focus | Lesson | Evidence |
| --- | --- | --- |
| Uses and structure of databases | `ms10-datenbank` | Compare complete inventories with the joined school-library circulation list. |
| Graphical data model | `ms10-er-modell` | Draw and validate the model with two one-to-many relationships. |
| Relational implementation in a DBMS | `ms10-relational` | Choose foreign-key targets, create the table in SQLite and test a valid insert and constraint failures. |
| Parameterized forms | `ms10-formular` | Assemble a form and submit selected values as SQLite parameters. |
| Targeted relational queries | `ms10-abfragen` | Join tables, compare AND and OR, inspect result rows and write an ON condition. |
| Choice of storage tool | `ms10-vergleich` | Choose and justify a spreadsheet or database for three tasks. |
| Guided database application | `ms10-anwendung` | Assemble a programme from the input, query and output steps and run it with different category inputs. |

The [M9 curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/informatik/mittlere-reife-klasse)
provides the spreadsheet and input/output foundations revisited in the
package. The new material focuses on relational databases and the guided
application. SQLite is the teaching DBMS. The workbenches guide learners
through constrained operations on fictional data. Classroom projects can
extend them to learner-designed data and their own applications.

## Legacy card inventory

At ZAM revision `d1fcaaa1a391c7945f55c7808a6e68bd382706df`,
`git ls-tree -r --name-only HEAD -- tests/fixtures` and the imports in
`src/kernel/library/bundled-cells.ts` list no Grade 10 Mittelschule Informatics
cell or equivalent Mittelschule database cell. The database fixtures for
Gymnasium grades 8 and 11, Realschule grade 9, and the standalone Academy SQL
cell belong to their existing scopes. This package creates 21 new items.
The [inventory](../informatik-mittelschule-10/replaces-de-by.json) records
zero proposed history transfers.
