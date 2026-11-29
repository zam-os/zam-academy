# Grade 8 Gymnasium biology curriculum and existing ZAM cards

The Bavarian Gymnasium has one Grade 8 biology Fachlehrplan for all
Ausbildungsrichtungen. The source was fetched on 29 November 2026. The
[coverage matrix](../biologie-gymnasium-8/coverage.json) retains the exact
wording of 33 expectations and records the HTML snapshot’s SHA-256. The
package’s `npm test` checks all 33 statements against the snapshot and
validates each lesson reference. The official curriculum gives suggested
hours for areas 2–6. [LehrplanPLUS Biologie 8](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/biologie)

| Area | Suggested hours | Expectations | Lessons | Models |
| --- | ---: | ---: | ---: | ---: |
| Inquiry, communication and evaluation | Integrated | 10 | 5 | 3 |
| Senses, nerves and hormones | 20 | 7 | 7 | 7 |
| Reproduction and individual development | 10 | 7 | 6 | 3 |
| Inherited and learned behaviour | 10 | 3 | 3 | 2 |
| Addiction and health | 6 | 3 | 3 | 1 |
| Ecosystems under human influence | 10 | 3 | 3 | 3 |
| Total | 56 plus integrated inquiry | 33 | 27 | 19 |

Six expectations have classroom or field components. The matrix marks those
as supported and gives evidence and the practical work still to do. Learners
plan a real investigation, document field observations, use a field guide
with actual specimens, practise respectful communication in discussion,
observe real animal behaviour under suitable guidance and examine change in
a nearby ecosystem.

The course builds on Grade 6 scientific inquiry, vertebrate senses and the
pond ecosystem, and revisits the optical phenomena introduced in Grade 7.
Grade 9 brings genetics, evolution and invertebrates. Grade 10 covers
digestion and circulation, the topics of the old bundled Grade 8 cell.
[NT6](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/6/nt_gym),
[NT7](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/7/nt_gym),
[Biologie 9](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/biologie),
[Biologie 10](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/biologie)

## Source checks

The lesson and reference links were fetched and their page titles checked.
The formal curriculum and earlier-grade links are supplemented by sources from
WHO (safe listening), diabinfo (diabetes), BIÖG (cycle hormones, contraception,
pregnancy and alcohol prevention), LIEBESLEBEN (STI transmission), the
Hilfe-Portal Sexueller Missbrauch (support) and the Umweltbundesamt
(renatured rivers). Their URLs are recorded in the
[course outline](../biologie-gymnasium-8/src/curriculum/outline.json). Local
diagrams, sample data and cases are authored learning materials. The course
labels illustrative values, separates evidence from model assumptions and
uses qualitative rather than clinical scales for health models.

## Legacy card migration

The mapping records the source commit and SHA-256 of each byte-exact fixture.
On 29 November 2026, Thomas approved the two Grade 7 transfers in the Codex
chat for Academy PR #242 with the words “Ich gebe die beiden vorgeschlagenen
Kartenübernahmen zu Zapfen und Gehörknöchelchen frei.” The item-by-item review
records two A, zero B and six C rows. [Approved mapping](../biologie-gymnasium-8/replaces-de-by.json)

| Existing tile | Treatment | Reason |
| --- | --- | --- |
| `de-by:gymnasium-7-biologie-sinnesorgane-auge-ohr-nervensystem-skelett` | Two A transfers and two C keep-active | The foveal cones and ossicle order cards retrieve the same atomic knowledge in LB 2. The composite questions span more material. |
| `de-by:gymnasium-8-biologie-verdauung-stoffwechsel-blutkreislauf-herz` | Four C keep-active | The digestion, circulation and immunity prompts fit the current Grade 10 curriculum. Their histories stay with the original cards. |

Cell version 2026.11.2 declares the two replacements on the existing Academy
item IDs. The migration check installs the official snapshots with real
review events and compares the full card and review rows before and after
installation. It also checks a repeated install, histories belonging to a
different learner and rollback when the same learner holds both cards.
[Migration check](../biologie-gymnasium-8/scripts/validate-migration.mjs)

The Academy cell introduces 27 atoms with 81 practice items. The Grade 8
bindings set `exam_relevant: false` because this is a year course.
