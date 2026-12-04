# Grade 10 Gymnasium physics curriculum and legacy cells

The [current Bavarian Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/physik) was downloaded on 2026-12-04. [The coverage matrix](../physik-gymnasium-10/coverage.json) records the source SHA-256, teaching hours and 26 competency statements grouped by LehrplanPLUS section.

| Lernbereich | Time | Lessons | Evidence |
| --- | ---: | ---: | --- |
| 1 Electromagnetism | 20 hours | 6 | Fields, motor, induction, generator and transformer models, plus an electrification case |
| 2 Conservation of momentum | 6 hours | 3 | Vector addition, one-dimensional collisions and interaction pairs |
| 3 Modelling motion | 16 hours | 4 | Linked diagrams, free fall, horizontal projectiles and stopping distance |
| 4 Nuclear physics | 14 hours | 6 | Detection, decay equations, quarks, mass–energy balance, half-life, reactor principle and evaluation of radiation claims |
| 5.1 NTG semiconductor devices | 10 hours | 2 | Diode characteristic, transistor operating modes and a switching-circuit plan |
| 5.2 NTG methods | 18 hours | 1 optional | Eddy-current brake project with a control run, visualised predictions, documentation and a presentation prompt |

The notebook supports the three common experiments and the three NTG semiconductor investigations. Learners do at least two of the three common experiments at school, and the teacher demonstrates any remaining one. The NTG conducts the investigations in 5.1. The chosen 5.2 project is one option from the curriculum. Independent source research, real measurement, peer discussion and presentations remain classroom or homework activities.

The learning path refreshes force diagrams from Ph8 and electrical and mechanical power, energy and the atom model from [Ph9](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/physik). [Ph11](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/physik) covers circular motion, gravitation and waves.

## Legacy card dispositions

[The proposal](../physik-gymnasium-10/replaces-de-by.json) records six byte-exact snapshots and 24 old item IDs. It proposes three equivalent single retrievals, leaves 21 other items outside this package's history changes and requires Thomas's explicit approval before applying any proposal.

| Existing cell | Disposition in this package |
| --- | --- |
| Grade 10 nuclear physics and radioactivity | Propose the alpha-particle and mass-defect cards. Keep both composite prompts active. One combines separately taught retrievals. The other includes an incorrect claim about maximum binding energy per nucleon. |
| Grade 10 circular motion, gravitation and Kepler | All items already have a disposition in [Grade 11](../physik-gymnasium-11/replaces-de-by.json). This package proposes no changes. |
| Grade 10 waves, acoustics and Doppler | All items already have a disposition in [Grade 11](../physik-gymnasium-11/replaces-de-by.json). This package proposes no changes. |
| Grade 9 kinematics and Newton's laws | The old velocity–time area item conflates signed displacement with distance. The old kinematics synthesis is split across lessons, and the Grade 8 package already handles the Newton II prompt. Keep the remaining items outside this package's changes. |
| Grade 11 induction and LC circuits | Propose the Lenz-rule card for Ph10. Keep the formal induction and LC syntheses active. Confirm ownership of this single item in the PR before adoption. |
| Grade 11 magnetic fields and particle instruments | The atom overlaps on field direction and magnetic force. Its questions about work on individual charges and the quantitative instruments are different retrievals, so this package proposes no changes. |

The old Grade 9 electrical cell has published dispositions in [Grade 8](../physik-gymnasium-8/replaces-de-by.json) and [Grade 9](../physik-gymnasium-9/replaces-de-by.json). Grade 10 uses the underlying electrical concepts as prerequisites. The 0.0 cell ships without history-changing directives. Apply approved changes in a follow-up before the ZAM release bundles this cell.
