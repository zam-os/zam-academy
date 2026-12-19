# Informatik 8 Mittelschule curriculum coverage

Both Fachlehrpläne were fetched live from LehrplanPLUS Bayern on
2026-12-05. Each track specifies three learning areas, seven competency
expectations and six content bullets. The pages specify no hours per area.
The SHA-256 digests cover the decompressed bytes of the stored HTML.

| Track | Snapshot | SHA-256 |
| --- | --- | --- |
| [Informatik R8](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/8/informatik/regelklasse) | [`curriculum-r.html.gz`](../informatik-mittelschule-8/tests/fixtures/curriculum-r.html.gz) | `68dd2acbb9e1ba507801f2a549057d5dddae616fa0817d447ad8a911a739b96b` |
| [Informatik M8](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/8/informatik/mittlere-reife-klasse) | [`curriculum-m.html.gz`](../informatik-mittelschule-8/tests/fixtures/curriculum-m.html.gz) | `37d9c8ed24f3a83655edd4e3dd5f94228bf925873423288ec304000afead42b1` |

The [coverage matrix](../informatik-mittelschule-8/coverage.json) records the
exact wording, lesson links and evidence.
`node informatik-mittelschule-8/scripts/check-curriculum.mjs` compares the
rows against the stored snapshots.

| Learning area | Lessons | Scope |
| --- | --- | --- |
| LB 1 · Digitaler Informationsaustausch | 4 | Browser–service–data flow, finding and checking information in fictional portals, privacy notices and permissions, and the difference between group statistics and profiles. |
| LB 2 · Datenverarbeitung | 4 | Spreadsheet navigation, the formula bar, four arithmetic operators and parentheses, copying relative references, and fixing a reference with dollar signs. |
| LB 3 · Programmieren | 5 | Creating and changing objects, typed variables and assignments, input and output, conditional branches, nested loops, and comparing expected and actual output in tests. |

R8 and M8 share the path. Level 1 provides cues and intermediate steps.
Level 2 asks students to choose among reasoned privacy decisions, write
formulas and trace new programs with fewer cues. The M8 expectations call
for greater independence and for evaluating privacy measures. The matrix
marks the expectations in both tracks as supported. In class, pupils
describe portal structure and defend their own privacy judgments. The
fictional portals and spreadsheet model prepare them to use real systems.
The block workshops prepare them to implement and test an application in a
development environment, including independent work from a blank project.

The [R7](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/7/informatik/regelklasse)
and [M7](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/7/informatik/mittlere-reife-klasse)
lessons introduce objects and basic algorithms. Grade 8 applies these to
typed input, output and testing. The
[R9](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/informatik/regelklasse)
and [M9](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/informatik/mittlere-reife-klasse)
packages extend spreadsheet work to predefined functions and charts and
programming to submethods.

## Existing ZAM histories

The [ZAM inventory](https://github.com/zam-os/zam/tree/d1fcaaa1a391c7945f55c7808a6e68bd382706df)
contains no legacy `de-by` Informatik cells for Mittelschule grades 7, 8
or 9. The inventory covers Mittelschule cells.
The [migration inventory](../informatik-mittelschule-8/replaces-de-by.json)
therefore records zero legacy sources and zero proposed history transfers.
The new cell has 13 atoms and 39 cards with links to their respective
lessons.

The initial package version is 0.0. Teacher acceptance and teacher videos
are pending.
