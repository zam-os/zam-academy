# Grade 9 English curriculum and legacy inventory

The package serves Bavarian Mittelschule Grade 9 in the Regelklasse (R9) and the Mittlere-Reife track (M9). Both official subject curricula were retrieved on 4 December 2026. The byte-exact source snapshots and their SHA-256 hashes accompany the [package coverage matrix](../englisch-mittelschule-9/coverage.json): [R9](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/englisch/regelklasse) and [M9](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/englisch/mittlere-reife-klasse).

The pages give five learning areas without area-by-area lesson hours. `npm run check:curriculum` in the package checks 62 competency and topic statements for each track in source order and with whitespace normalised. The rows include vocabulary and grammar subskills as separate expectations. Each row names the lessons that implement it or support the classroom part of it.

| Area | Shared package practice | Additional M9 depth |
| --- | --- | --- |
| 1. Communication and language | Longer listening and reading, careers and applications, service and medical encounters, note-taking, speaking, formal writing, mediation, tense choices, SVO, if-clauses type I and receptive passive | Speech fillers and reformulation, more complex exchanges and texts, and qualification-oriented transfer tasks |
| 2. Intercultural competences | English as a worldwide lingua franca and connected orientation to South Africa, India, Australia and New Zealand; critical comparison of perspectives and stereotypes | More detailed treatment of values, conflicts and misunderstandings in intercultural encounters |
| 3. Text and media competences | Structure and interpretation of longer everyday, factual and fictional texts, applications and enquiries, infographics and viewpoint-based rewriting | More complex text structures, several parallel sources and a changed text form |
| 4. Methodological competences | Dictionary choices, IPA, collocations and phrasal-verb networks, proofreading, false friends, listening/reading techniques and a learning log | Inference from interrupted or indirect evidence and wider independent selection of learning strategies |
| 5. Themes | Global work and communication, health and services, training and job-market choices, friendship, clubs, role models, celebrations and current learner interests | The same themes with more demanding application and mediation material |

The package's 36 lessons use two independent task levels and keep R9/M9 extensions separate. Natural speech with interference, spontaneous partner conversation, pronunciation feedback, independent research across varied sources and teacher assessment of free writing remain classroom tasks. The eight locally playable scripts include transcripts for partner read-aloud. The learning materials are original fictional examples; where the package cites factual background, it uses first-party or official sources and no current statistics that would age quickly.

## Neighbouring grades

[Grade 8](../englisch-mittelschule-8/) establishes productive `going to`, `for` and `since`, lexical passive recognition, application language and North American/Caribbean contexts. Grade 9 reuses those foundations, makes real-condition `if` structures productive, and moves to South Africa, India, Australia and New Zealand. [M10](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/10/englisch/mittlere-reife-klasse) adds later grammar and takes the Mittlere-Reife examination beyond this package, so those later structures stay out of scope.

R9 is bound to the Grade 9 Quali context, while M9 remains preparation for the Grade 10 Mittlere-Reife examination. The package therefore marks R9's curriculum bindings as examination-relevant and keeps M9's false.

## Legacy inventory

The active and legacy curriculum trees at [`zam-os/zam` commit `d1fcaaa`](https://github.com/zam-os/zam/tree/d1fcaaa1a391c7945f55c7808a6e68bd382706df/tests/fixtures) contain no legacy `de-by:mittelschule-…` English cell and no old Mittelschule English Grade 9 tile. Existing Gymnasium and Realschule English cells have a different school scope. The [inventory](../englisch-mittelschule-9/replaces-de-by.json) is therefore proposal-only with no source items, replacements or retirements.

The new cell contains 36 atoms and 72 cards. Every atom and card has a lesson deep link, and every curriculum binding is checked against the 124-row coverage matrix.
