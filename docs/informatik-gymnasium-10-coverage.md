# Grade 10 Computer Science curriculum coverage and legacy cards

The Bavarian [Grade 10 Computer Science curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/informatik)
applies to the naturwissenschaftlich-technologisches Gymnasium (NTG). The
[subject profile](https://www.lehrplanplus.bayern.de/fachprofil/gymnasium/informatik)
places Computer Science in grades 9 and 10 at the NTG and describes the separate
routes that start in grade 11.

## Curriculum

| Area | Approximate curriculum hours | Lessons |
| --- | ---: | ---: |
| Datenmodellierung und relationale Datenbanksysteme | 17 | 6 |
| Objektorientierte Modellierung und Programmierung | 27 | 6 |
| Projekt | 12 | 4 |

The [coverage matrix](../informatik-gymnasium-10/coverage.json) links the 15 official competences
and 13 content entries to the lessons and records the SHA-256 of the live curriculum
page retrieved on 2026-12-05. Run `node informatik-gymnasium-10/scripts/check-curriculum.mjs`
for the source and lesson ID checks.

The matrix marks implementation in an actual development or database environment and
the team deliverables as `supported`. The app provides worked Java examples, a runnable
SQLite schema and query, a simulated booking test, and prompts for the team plan and
handover. Work with a real team and documenting that team's implementation take place
in class. The query simulator uses its fixed library datasets, and the SQLite project
handles fixed time slots within one day.

The path builds on single-table queries, classes, methods and inheritance from
[Grade 9 Computer Science](../informatik-gymnasium-9/). Graphs and their traversal
appear in grade 11 at the NTG. The subject profile locates recursion, lists and binary
trees in grade 12 at basic level.

## Legacy cards

The [proposal-only mapping](../informatik-gymnasium-10/replaces-de-by.json) references
a byte-for-byte snapshot from the recorded zam-os/zam commit. Every card in the old
`de-by:gymnasium-10-informatik-rekursion-dynamische-datenstrukturen-baeume` tile has an
explicit disposition.

| Card suffix | Topic | Disposition |
| --- | --- | --- |
| J01 | Missing recursive base case and stack overflow | Approved Grade 12 transfer |
| J02 | Compound recursion, call stack, factorial and complexity | C, keep active |
| J03 | Stack and LIFO retrieval | Approved Grade 12 transfer |
| J04 | Compound list, stack, queue, tree and traversal exercise | C, keep active |

The [Grade 9 review](informatik-gymnasium-9-coverage.md) already recorded all cards of the
legacy grade-8 SQL and grade-9 OOP tiles. A few rows that the review kept active overlap
with grade 10. The foreign-key and SQL synthesis cards include additional concepts
combined in the old prompts. The grade-9 atomic encapsulation card overlaps with controlled
attribute access and is a candidate for a dedicated follow-up ownership decision.

The legacy grade-11 database tile also overlaps through an anomaly exercise and a JOIN
exercise. Both are compound prompts that also retrieve normal forms, aggregates or
transaction semantics beyond this package. The grade-11 algorithms tile requires
graph or sorting knowledge beyond this package.

The [Grade 12 mapping](../informatik-gymnasium-12/replaces-de-by.json) owns the
approved J01 and J03 transfers. Grade 10 retains J02 and J04 as category C
and leaves both compound prompts active.
