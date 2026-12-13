# Geography 13 for Bavarian Gymnasien

The [basic course](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/geographie/grundlegend) and [advanced course](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/geographie/erhoeht) share 21 lessons. Twelve advanced lessons extend the path to 33. The [matrix](../geographie-gymnasium-13/coverage.json) records the learning areas, hours, competence statements and content entries in page order. Run `node scripts/check-curriculum.mjs` inside the package to compare the matrix with both SHA-256-pinned HTML snapshots retrieved on 13 December 2026.

| Learning area | gA hours | eA hours | Shared lessons | Extra eA lessons |
| --- | ---: | ---: | --- | --- |
| Geographical methods | Integrated | Integrated | Map layers, seasonal colour interpretation, climate diagrams, causal sketches and weighted rates | Field investigation with fronts, soil horizons and a competing hypothesis |
| World economy and tourism | 14 | 20 | HDI, supply interruption, fragmented development, Bali and German destinations | Location decisions in Germany, production networks and platform rankings |
| Resources and sustainable development | 10 | 22 | Reserves, Chilean lithium, gas transit and hourly electricity balances | Oil sands and Arctic extraction, cobalt contracts in DR Congo and bus charging |
| Population and migration | 10 | 22 | Demographic transition, the Sahel, displacement and German internal migration | Population scenarios, care work and pensions, cross-border protection and media framing |
| Urban development | 8 | 20 | Spatial models, Lagos and Tokyo, global services and participation in Freiburg | Urban heat and runoff, post-event use in London and Dubai, digital transport and building reuse |

The shared methods area spans Grades 12 and 13. Three review lessons adapt the [Grade 12](../geographie-gymnasium-12/) map, climate and fieldwork material. New checks, examples and diagrams connect that work with spatial inequalities and urban planning. The two practice levels within a lesson are available to both course paths.

The matrix marks 12 of 71 course-specific statements as supported. Tasks provide briefs for research, fieldwork, presentations and local evidence gathering. Students and teachers carry out the actual investigations and presentations, including at least one field day in gA or two in eA across Grades 12 and 13. The exercises use schematic illustrations and model inputs. The Berlin and Brandenburg case uses the [Destatis 2025 interstate migration table](https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Bevoelkerung/Wanderungen/Tabellen/binnenwanderungen-jahr-01.html). Refresh displacement figures from the linked UNHCR portals during teaching. Teacher acceptance and video curation remain open.

## Legacy inventory

At ZAM commit `215ee0dc470436bc38286b52fad5e5f8630db8d4` the neighbouring Grade 11 globalisation items already have a [Grade 11 inventory](../geographie-gymnasium-11/replaces-de-by.json). The [Grade 12 inventory](../geographie-gymnasium-12/replaces-de-by.json) kept the four older Grade 12 urban items and the four Grade 13 climate items active. The [Grade 13 cross-check](../geographie-gymnasium-13/replaces-de-by.json) revisits those eight without transferring any history.

The urban material overlaps with LB 5. The historical planning charter, full cycle recall and compound syntheses differ from the new comparison and application prompts. The older climate prompts cover Grade 12 mechanisms or broader policy claims. All eight rows are C, keep-active. Thomas approved this cross-check on 13 December 2026. Grade 12 remains the inventory of record for both source cells. Any future reassignment would require an explicit new mapping. The new cell declares neither replacements nor retirements. The curriculum check also verifies both source snapshots and the inventory against their item IDs.
