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

[The approved mapping](../physik-gymnasium-10/replaces-de-by.json) covers the four items from the Grade 10 nuclear physics cell. Thomas approved the two category A transfers for alpha-particle composition and the mass defect on 2026-12-04. The two category C synthesis items stay active. One combines separately taught retrievals. The other includes an incorrect claim about maximum binding energy per nucleon.

The review also considered five sources with twenty items that already have a disposition in other packages. Their mapping files are the records for those items.

| Existing cell | Scope and prior disposition |
| --- | --- |
| Grade 10 circular motion, gravitation and Kepler | It falls outside the current Ph10 curriculum. Follow the [Grade 11 mapping](../physik-gymnasium-11/replaces-de-by.json) for all four items. |
| Grade 10 waves, acoustics and Doppler | It falls outside the current Ph10 curriculum. Follow the [Grade 11 mapping](../physik-gymnasium-11/replaces-de-by.json) for all four items. |
| Grade 9 kinematics and Newton's laws | Follow the [Grade 8](../physik-gymnasium-8/replaces-de-by.json) and [Grade 9](../physik-gymnasium-9/replaces-de-by.json) mappings. The old velocity–time area item conflates signed displacement with distance. The kinematics synthesis is split across lessons, and Grade 8 handles the Newton II prompt. |
| Grade 11 induction and LC circuits | Follow the [Grade 11 mapping](../physik-gymnasium-11/replaces-de-by.json). Its approved C disposition keeps Lenz-rule item `01K8GB60000000000000000J01` active. Ph10 teaches the rule with its own card. |
| Grade 11 magnetic fields and particle instruments | Follow the [Grade 11 mapping](../physik-gymnasium-11/replaces-de-by.json). The work on an individual charge and the quantitative instrument questions assess different skills from the Ph10 motor lesson. |

The old Grade 9 electrical cell has published dispositions in [Grade 8](../physik-gymnasium-8/replaces-de-by.json) and [Grade 9](../physik-gymnasium-9/replaces-de-by.json). Grade 10 uses the underlying electrical concepts as prerequisites. Cell revision 2026.12.2 includes both approved history transfers. The migration check uses disposable libraries to verify preserved FSRS state, review logs, the review queue, repeat installation and rollback when a learner has both cards.
