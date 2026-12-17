# Grade 13 Biology at the Bavarian Berufsoberschule

## Scope and evidence

The [matrix](../biologie-bos-13/coverage.json) follows the three regular Biology curricula retrieved from LehrplanPLUS on 17 December 2026. The modular elective *Aspekte der Biologie* has a separate curriculum. Scientific reasoning in LB 1 runs throughout the year without a separate allocation of hours.

| Track and official source | Learning areas after LB 1 and indicative hours | Lessons | Competences | Supported in class |
| --- | --- | ---: | ---: | ---: |
| [ABU](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/biologie/abu) | Information and control (50), evolution (30), applied genetics (30), applied ecology (30) | 31 | 47 | 5 |
| [Gesundheit](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/biologie/g) | Information and control (52), ecology (32) | 23 | 28 | 7 |
| [Sozialwesen](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/biologie/s) | Mechanisms and evidence of evolution (16), nerve and muscle physiology (26), immunology (14) | 18 | 26 | 2 |

The seven thematic stages group 41 distinct lessons. The track filter orders them by official learning area, including evolution before neurophysiology for Sozialwesen. The [grade 12 package](../biologie-bos-12/) supplies the foundations of cell biology and genetics across tracks. ABU also builds on grade 12 evolution and ecology. The grade 13 cases ask learners to interpret data, test models and weigh competing explanations.

The package adapts the Academy grade 13 Biology material for the Fachoberschule. Comparing the official competence lists identified five textual differences, one in ABU and four in Sozialwesen. The matrix preserves the BOS wording, including unusual grammar. The grade 13 BOS lessons have their own identifiers, progress storage and source links.

The matrix marks 87 rows as implemented and 14 as supported. The latter include independent research and presentations, practical investigations, reflection on workplace experience in ABU, water sampling and organism identification, and practical work with tissues, eyes and medicinal plants in Gesundheit. Each supported row specifies what remains for the classroom. Simulations and self-assessment cannot certify these activities.

## Reproducing the checks

From the package directory, `node scripts/check-curriculum.mjs` compares the track, learning area, hours, order and wording against the compressed extracts in `tests/fixtures/`. To repeat the original page check, run `node scripts/check-curriculum.mjs /path/to/pages` with the downloaded HTML files named `abu.html`, `g.html` and `s.html`. The script checks SHA-256 values for both pages and extracts. The source check found all 101 rows. Later page revisions can change the HTML hashes.

The source list in [outline.json](../biologie-bos-13/src/curriculum/outline.json) records the lesson links. Page titles were checked on 17 December 2026. The myopia comparison uses [He et al., JAMA 2015, Table 2](https://jamanetwork.com/journals/jama/fullarticle/2441261), verified in the publisher's article via web search after a direct command-line request returned HTTP 403. The school district in the transfer exercise is fictional. Model values illustrate relationships and are unsuitable for clinical decisions.

## Card history

At `zam-os/zam` commit `215ee0dc`, the inventory of `tests/fixtures/curriculum/de-by-bos-*` and BOS entries in `src/kernel/library/bundled-cells.ts` contained only grade 10 optics. There were no legacy BOS Biology cells for grades 12 or 13. Gymnasium and Fachoberschule materials have separate learning histories. No history transfer, retirement or mapping approval is requested.

Version 0.0 is ready for publication on merge. Teacher acceptance and the separate teacher video pass remain open.
