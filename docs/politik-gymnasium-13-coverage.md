# Politics and society in grade 13 at a Bavarian Gymnasium

The two official LehrplanPLUS pages were retrieved on 12 December 2026. Each course applies across Gymnasium specialisations. The [coverage matrix](../politik-gymnasium-13/coverage.json) stores the original German competences, positions, evidence and SHA-256 digests. The package keeps both HTML responses as fixtures. Run `node politik-gymnasium-13/scripts/check-curriculum.mjs` from the repository root to verify the digests and compare all 62 entries after normalising whitespace.

| Learning path | [Basic course](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/pug/grundlegend) | [Advanced course](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/pug/erhoeht) | Lessons shared / advanced only |
| --- | --- | --- | --- |
| Sociological theories | — | LB 1 · 12 hours | 0 / 7 |
| Modernisation, families and work | LB 1 · 12 hours | LB 2 · 20 hours | 7 / 3 |
| Inequality and mobility | LB 2 · 6 hours | LB 3 · 6 hours | 4 / 0 |
| Welfare state | LB 3 · 6 hours | LB 4 · 10 hours | 4 / 2 |
| Conflict and international law | LB 4 · 18 hours | LB 5 · 36 hours | 8 / 4 |

The timetable gives approximate hours. Each of the 23 shared lessons carries two official curriculum bindings because the area numbers differ. The other 16 bind only to eA. The lesson on international conflict builds on the grade 12 distinction between the absence of violence and addressing its causes. The basic course has no advanced prerequisites.

## Evidence and limits

The matrix marks 40 rows as implemented and 22 as supported. The latter include the university talk, discussions, field research, interviews, evaluation of real policy outcomes, diagrams produced by learners and project presentations. The app supplies cases, methods and self-assessment. Teachers organise those activities and assess the resulting work. The advanced project asks groups to update the case using dated evidence from multiple perspectives.

The diagrams and cases use original teaching material. Source labels and destinations are listed in [the outline](../politik-gymnasium-13/src/curriculum/outline.json). The parliamentary cases refer to the debates in 2020/21 and 2023. They illustrate competing proposals at the time. The economic models use invented figures, and the Nile diagram is schematic. Learners need current sources to evaluate changing conditions.

## Prior learning records

Checked `tests/fixtures/curriculum/` and `src/kernel/library/bundled-cells.ts` at zam-os/zam commit `215ee0dc470436bc38286b52fad5e5f8630db8d4`. No grade 12 or 13 Gymnasium de-by PuG or Sozialkunde cell was present. The history cell on the Cold War and the economics cell on trade belong to other subjects. No legacy item is claimed. The proposal stays empty and unapproved. The new cell has 39 atoms and 78 items without replacements or retirements. The public contract fixture pins the new identifiers.
