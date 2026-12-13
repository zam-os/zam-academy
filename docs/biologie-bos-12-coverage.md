# Grade 12 Berufsoberschule Biology curriculum coverage

The package follows the regular Bavarian Grade 12 Biology curricula. The modular elective *Aspekte der Biologie* has a separate curriculum. The checked sources are the [ABU curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/biologie/abu), the [Gesundheit curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/biologie/g) and the [Sozialwesen curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/biologie/s).

| Track | Learning areas | Lesson placements | Competence rows |
| --- | --- | ---: | ---: |
| ABU | Scientific inquiry, foundations of evolution, ecology, cytology, genetics, microbiology, immunology, physiology | 36 | 69 |
| GH | Scientific inquiry, cell biology, genetics, metabolism, evolution | 22 | 32 |
| S | Scientific inquiry, cell biology, human genetics, humans as a factor in evolution | 16 | 28 |

The [coverage matrix](../biologie-bos-12/coverage.json) gives each competence its original wording, teaching area and hours, lesson anchors and evidence. It marks 27 competences as supported where learners work with simulations, schematic images or provided examples and complete the observation, investigation, research, presentation or discussion in class. Lessons shared across tracks count once toward the 41 distinct lessons.

The course uses the Grade 12 FOS app shell and relevant explanations. ABU adds lessons on taxonomy, microscopy and membranes, the cell cycle, microbes and fungi, immune responses, biological molecules and quantitative photosynthesis. GH includes the BOS cell biology area before genetics. S follows the four matching learning areas with BOS labels and sources. The Grade 13 programmes were checked for progression. Later emphases include applied ecology and genetics for ABU, signalling and ecology for GH, and neurophysiology and immunology for S. [ABU 13](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/biologie/abu), [GH 13](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/biologie/g), [S 13](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/biologie/s)

## Reproduce the checks

- Run `node biologie-bos-12/scripts/check-curriculum.mjs` to compare all 129 rows and area hours with the three hashed extracts of the official curricula. To check the extracts against the downloaded source HTML as well, pass the directory containing `12-abu.html`, `12-g.html` and `12-s.html`. The matrix records the page and extract SHA-256 values.
- Run `npm test` in the package for the learning paths, coverage, model goals, workshops, exercises, storage and ZAM contract.
- Run `npm run package:zip` and then `node scripts/verify-browser.mjs` in the package to verify the offline artifact and render both difficulty levels at mobile and desktop widths in light and dark mode.
- Run `ZAM_CORE=<file URL> node scripts/validate-cells.mjs biologie-bos-12` from the repository root with the zam-core version pinned in CI.

## Legacy inventory and publication

The ZAM legacy fixture paths and bundled cell registry include Biology cells for other school types. The inventory contained no `de-by` Biology cell for BOS Grade 12 or its adjacent grades. The overlapping Grade 12 and 13 Gymnasium cells on molecular genetics, genetic engineering, evolution and behavioural ecology belong to their respective Academy Gymnasium packages. The BOS tile uses its own namespace with 41 atoms and 123 cards. Package version 0.0 records that teacher review is pending.
