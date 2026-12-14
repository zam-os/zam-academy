# Grade 12 Fachoberschule Biology curriculum coverage

The package follows the regular Bavarian Grade 12 Biology curricula. The modular Grade 12/13 elective *Aspekte der Biologie* has a separate curriculum. The checked source pages are the [ABU curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/biologie/abu), the [Gesundheit curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/biologie/g) and the [Sozialwesen curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/biologie/s).

| Track | Path | Lessons | Competence rows |
| --- | --- | ---: | ---: |
| ABU | Scientific inquiry, ecology, genetics, physiology with enzymes, photosynthesis, dissimilation and nutrition | 23 | 46 |
| GH | Scientific inquiry, genetics, metabolism and evolution | 18 | 28 |
| S | Scientific inquiry, cell biology, human genetics and humans as a factor in evolution | 15 | 28 |

The [coverage matrix](../biologie-fos-12/coverage.json) records the source wording, area, subject hours, lesson anchors and evidence for each competence. It marks fieldwork, laboratory work, use of authentic medical images, independent research and presentations as supported where the app provides preparation or sample material. The corresponding rows identify the work to do in class. Lessons shared across tracks count once toward the package total.

Grade 11 ABU introduces evolution, cells, biomolecules, chromosome organisation and practical inquiry. Grade 12 revisits those foundations while moving to quantitative ecological modelling, molecular genetics and detailed metabolism. Courses with health and social-science profiles use shared models at the required level and add human genetics, cell biology or evolution where their curricula call for them.

## Reproduce the checks

- Run `node biologie-fos-12/scripts/check-curriculum.mjs` to compare all 102 rows, teaching-hour labels and source hashes with the three captured pages.
- Run `npm test` in the package to verify track routes, coverage references, model goals, exercises, feedback, storage and ZAM anchors.
- Run `npm run package:zip` and `node scripts/verify-browser.mjs` in the package to verify the offline artifact and render both difficulty levels at mobile and desktop widths in light and dark mode.
- Run `ZAM_CORE=<file URL> node scripts/validate-cells.mjs biologie-fos-12` from the repository root with the zam-core version pinned in CI.

## Legacy inventory and publication

The ZAM curriculum fixture inventory and bundled cell registry contain legacy Biology cells for Gymnasium curricula. The inventory contained no `de-by` Biology cell for FOS Grade 12 or its adjacent grades. The Academy Grade 11 ABU package keeps its own anchors and cards. This new cell adds 29 atoms and 87 cards. Package version 0.0 records that teacher review is pending.
