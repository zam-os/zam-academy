# History 9 Gymnasium curriculum and legacy cards

The package follows the common Bavarian LehrplanPLUS for Grade 9 Gymnasium.
The [subject curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/geschichte)
was read on 3 December 2026. The SHA-256 of the live HTML and all 39
competence rows are recorded in [coverage.json](../geschichte-gymnasium-9/coverage.json).

| Area | Hours in the curriculum | Lessons | Evidence in the package |
| --- | ---: | ---: | --- |
| 1 · Weimar Republic | 13 | 5 | The 1918 proclamation, constitutional checks, campaign material and Reichstag election results |
| 2 · National Socialism, World War II and the Holocaust | 18 | 6 | Legislative excerpts, propaganda analysis, Dachau correspondence, escalation and resistance |
| 3 · Human rights past and present | 6 | 3 | Parallel excerpts from 1776 and 1789, constitutional rights, the ECHR and the KlimaSeniorinnen case |
| 4 · Germany and the victorious powers, 1945–1949 | 9 | 3 | Occupation and statehood map comparisons, a displacement biography and the Bavarian constitution |
| 5 · World politics in the Cold War | 10 | 5 | Alliance and East Bloc map views, diplomatic messages, Vietnam photographs and partition in South Asia |

A memorial visit, independent archival inquiry, oral presentations and
class discussions use the app's preparation tasks. Five rows that require
these activities are marked `supported` in the matrix.

The chronology builds on World War I and the Paris settlement in
[Grade 8](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/geschichte).
It introduces the two German states and the 1989–1991 system change. Detailed
comparison of the two states, the construction of the Berlin Wall and the
steps to German unity belong to
[Grade 10](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/geschichte).

## Legacy inventory

[The approved mapping](../geschichte-gymnasium-9/replaces-de-by.json) records the
four cards in the same-grade legacy cell and four cards from the adjacent
Grade 10 cell. Each fixture is a byte-for-byte copy from the ZAM commit
identified in the mapping.

| Source | A · same retrieval | B · complete compound prompt | C · keep active |
| --- | ---: | ---: | ---: |
| Grade 9 · Weimar Republic, National Socialism and Shoa | 2 | 0 | 2 |
| Grade 10 · Postwar Germany, Cold War and unity | 0 | 0 | 4 |

Thomas approved both Grade 9 transfers on 4 December 2026. The successors
retrieve Article 48 of the Weimar Constitution and the Enabling Act
promulgated on 24 March 1933. Each of the two old Grade 9 synthesis prompts
spans several new tasks, so both histories stay active. Grade 10 has two
cards on later material and two composites that
combine Grade 9 material with detailed treatment of the divided German
states. All four Grade 10 histories stay active.
The Grade 12 and 13 subject cells were checked for overlap and stay with
their upper-secondary scope, including their more extensive compound
prompts on Weimar, National Socialism and German unity.

Academy cell version `2026.12.2` declares the two transfers. The package's
`validate-migration.mjs` check uses the pinned zam-core to verify first
installation, an upgrade, preservation of schedules and review logs,
repeat installation, and rollback when a learner has both cards in a pair.
