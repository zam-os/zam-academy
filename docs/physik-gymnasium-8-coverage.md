# Grade 8 Gymnasium Physics curriculum and legacy cards

The package follows the [Bavarian Grade 8 Physics curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/physik), retrieved on 2026-11-28. [coverage.json](../physik-gymnasium-8/coverage.json) records the SHA-256 of the HTML, the hours per section and all 33 competence statements in their published order. Its lesson mappings distinguish work implemented in the app from activities for which the app provides preparation or support.

The 17 common lessons build on the light and circuit topics from [Natur und Technik 7](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/7/nt_gym). The curriculum gives 14 hours each to electric current and optics and 28 to mechanics, split into 17 for dynamics and 11 for forces. The NTG path adds Section 4.1 (10 hours) and offers a project on two-dimensional sports motion for Section 4.2 (18 hours). Schools select the topics for Section 4.2 and may choose related topics from technology. The scope note in the coverage matrix lists the four other suggested projects. Mechanical and electrical energy are treated in [Physics 9](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/physik). The spring worksheet specifies spreadsheet columns and a reference line, and the lens app presents the construction and comparison of distances without requiring the thin-lens equation from learners.

The curriculum calls for at least four of the six common student experiments to be carried out by learners. Classroom demonstrations cover any of the six that remain. Digital plots, circuit and ray diagrams, worksheet prompts and notebook fields support these activities. Section 4.1 also calls for hands-on NTG experiments with solar modules and other sources.

## Legacy card migration

The [approved mapping](../physik-gymnasium-8/replaces-de-by.json) inventories 24 items in six legacy card sets from Grades 7–9. The recorded hashes refer to the exact fixture bytes in zam-os/zam. Seven category A rows transfer their histories: four from the Grade 7 forces and optics sets and three from the Grade 9 circuit and dynamics sets. The current curriculum teaches those retrievals in Grade 8. The Grade 8 energy, machines and thermodynamics sets and the other out-of-scope or differently scoped prompts account for the 17 keep-active entries.

The [Grade 7 proposal](../physik-gymnasium-7/replaces-de-by.json) lists the four overlapping IDs as keep-active and assigns them no successor. Their approved transfers are recorded here in Grade 8.

Cell version `2026.11.2` binds each approved old ID to its existing Academy successor. The 20 atom IDs, all 60 card IDs, and their lesson anchors remain stable. The migration check installs the cell in temporary libraries, tests an upgrade from the first Academy cell, and compares card state and reviews. If the same learner has both cards for any proposed replacement, the cell update fails atomically and preserves both histories.
