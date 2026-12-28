# Grade 6 Realschule Biology: curriculum and inventory

Checked on 13 November 2026 against the live [LehrplanPLUS Biology 6 Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/6/biologie), titled “LehrplanPLUS - Realschule - 6 - Biologie - Fachlehrpläne”. This is one common curriculum, without separate Wahlpflichtfächergruppen. The package is `biologie-realschule-6`. Thomas authorized publication of the remaining local-only packages on 2026-11-14; it is published as version 0 (teacher review and teacher videos are open).

The fetched HTML has SHA-256 `18e3f425233be9e45765845e2b4c0aa4f44c4684909412efa6bdb2613a9930ab`. `node biologie-realschule-6/scripts/check-curriculum.mjs <saved-page>` checked all 46 competence rows: 0 not found after whitespace normalization, with the source hash matching. The matrix preserves their official German wording. Source excerpts are checked against the fetched page rather than reconstructed from memory.

Fetched again on 28 December 2026: all 46 wordings are still on the page, 0 not found. The SHA-256 of the HTML has changed (now `8ceca154…`), so the script stops at the hash for a page saved today; the recorded date and hash stay those of the check on 13 November.

| Official section | Expectations | Package treatment |
| --- | --- | --- |
| LB 1.1: scientific inquiry | 11 | Five methods lessons plus controlled germination, adjustable pictures and identification work |
| LB 1.2: communication | 7 | Sources, protocols, diagrams, terminology and a presentation plan |
| LB 1.3: evaluation | 3 | Facts versus values, decisive criteria, two actions and consequences |
| LB 2: reproduction and sexuality, about 18 hours | 13 | Ten lessons from genes and puberty to flowers, dispersal and germination |
| LB 3: vertebrate diversity, about 20 hours | 6 | Eight lessons comparing classes, development, temperature and behaviour |
| LB 4: a local ecosystem, about 18 hours | 6 | Seven lessons on habitat, seasons, niches, insects, food relations, cycles and protection |

The 30 lessons link to [coverage.json](../biologie-realschule-6/coverage.json). Each expectation names lessons and concrete exercise evidence. `supported` rows explicitly retain real observations, apparatus use, microscopy, experiments, original identification, model building, presentations or discussion in class. Digital written explanations and self-assessment are not certificates of practical competence.

## Neighbouring grades and existing Academy content

The live [Biology 5 page](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/5/biologie) covers scientific methods, biology as a science, the human body and animals/plants around people. The live [Biology 7 page](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/7/biologie) covers scientific methods, cells, plant metabolism and human organ systems. Both pages were fetched and their titles and Lernbereich headings read on the check date.

Grade 6 therefore introduces genes only as parts of hereditary material and avoids DNA coding, Mendelian crosses, detailed leaf anatomy and quantitative metabolism. Sexual development is taught through general, fictional examples; learners are never asked to disclose personal experiences. The course distinguishes pollination from fertilization and a pollen grain from a male gamete. Mammal live birth is qualified with exceptions, frog development is identified as a species example, and thermoregulation models make no precise species predictions.

Biology 8 and Biology 10 Academy packages retain their published identities and content. The Grade 6 lessons neither revise those packages nor move their histories. Version 0.0 used the Biology 10 shell with two levels and four models. Version 0.1 uses the lesson page of the Grade 5 packages (see [Form since version 0.1](#form-since-version-01)); explanations, quick checks and writing tasks are unchanged.

## Approved history migration (`2026-11-14`)

The byte-exact LF snapshots come from `zam-os/zam`; [replaces-de-by.json](../biologie-realschule-6/replaces-de-by.json) records the source commit, a SHA-256 for every file, `status: "approved"`, and `approved: "2026-11-14"`. Forty old items are inventoried once, including neighbouring-grade topics that now fall in Grade 6.

| Legacy cell | Items | Approved handling |
| --- | --- | --- |
| Grade 5 human anatomy and reproduction | 8 | C, keep active: anatomy is outside the retrieval scope; combined reproduction prompts are not retained whole |
| Grade 5 flower structure and seeds | 8 | One A row (`replace` -> `b6-bestaeubung-check`): the pollination definition; seven C keep-active rows. The stempel history already belongs to the approved Grade 5 successor. |
| Grade 6 mammals, dogs and cats | 8 | C, keep active: specialized/composite retrievals are not retained as exact successors |
| Grade 6 birds, fish, amphibians and reptiles | 8 | C, keep active: detailed old retrievals differ from the new atomic questions |
| Grade 7 vertebrates and ecology | 8 | Two A rows (`replace` -> `b6-temperatur-check`, `b6-lebensraum-check`): the two endothermic classes and the ecosystem components; six C keep-active rows |

The previous stempel candidate (`01K4B5P0000000000000000J03`) is explicitly excluded from a Grade 6 transfer: the approved Grade 5 package already transfers it to `b5-bluete-vielfalt-check`.

Total: **3 A transfers via `replaces`, 0 B, 37 C `keep-active`**, approved on `2026-11-14` (`2026.11.2`). The cell declares three explicit `replaces` mappings and no `retired_items`.

`ZAM_CORE=<published 0.54.0 file URL> node biologie-realschule-6/scripts/validate-cell.mjs` installs all five old cells into a disposable library, creates 40 cards and 80 recall reviews, and verifies on repeated installation that the 3 A histories (6 reviews) transfer cleanly onto their `replaces` targets, the 37 C cards stay active untouched, the 57 new cards enrol fresh (97 total cards), and a collision where both old and new cards already have reviews is refused. No personal library is opened.

## Source links

The following live pages were fetched and their actual HTML titles read. Links are plain references; the app fetches none in the background. No teacher videos were added, following the package standard's separate video-authoring step.

| Reference | Actual fetched title |
| --- | --- |
| [IQWiG: puberty](https://www.gesundheitsinformation.de/was-passiert-in-der-pubertaet.html) | Was passiert in der Pubertät? \| Gesundheitsinformation.de |
| [BIÖG: condom](https://www.familienplanung.de/verhuetung/verhuetungsmethoden/kondom/) | Das Kondom - familienplanung.de |
| [Federal environment ministry: insects](https://www.bundesumweltministerium.de/faqs/insektenschutz) | BMUKN: Insektenschutz \| Cluster |

## Form since version 0.1

Thomas asked on 27 December 2026 to remove level 2 from the Grade 6 packages and to raise them to the Grade 5 form ([plan](plans/2026-12-27-grade-6-upgrade.md)). Every lesson now has five steps: Entdecken (a picture that reacts), Verstehen, Werkstatt (three rounds), Üben (one row: quick check, three tasks with a tip, two voluntary bonus tasks) and Zeigen. The former level 2 was only a second writing task; it stays as a voluntary second text. The four former models became workshop rounds and discovery pictures. The field sheet stays in its three lessons and is voluntary.

Lessons finished in version 0.0 stay finished, own texts and the field sheet are kept, and old links with `&level=` open the lesson. `cell.json`, `replaces-de-by.json`, lesson ids and the quick checks did not change; in `coverage.json` only `evidence` and one entry of `limitations` did.

## Verification evidence

The numbers of the current version are in the description of its pull request; [the package README](../biologie-realschule-6/README.md#entwickeln-und-prüfen) names every command. The browser check of version 0.0 (`browser-smoke.mjs`) was replaced by `scripts/verify-browser.mjs`, which opens each step of each lesson in the built file.
