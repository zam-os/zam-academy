# Chemistry 13 at the Bavarian Fachoberschule

The [Technik syllabus](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/chemie/t)
and [ABU syllabus](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/chemie/abu)
were retrieved on 16 December 2026. The [matrix](../chemie-fos-13/coverage.json)
records the page digests, hours, verbatim competency statements and lesson
evidence. Run `node scripts/check-curriculum.mjs` inside the package to check
both compressed HTML snapshots. The curriculum tests also check lesson
membership and coverage in both directions for each path.

| Learning area | T hours | ABU hours | T / ABU statements | T / ABU lessons |
| --- | ---: | ---: | ---: | ---: |
| Scientific methods | Unspecified | Unspecified | 8 / 8 | 5 / 5 |
| Biomolecules and, for ABU, surfactants | 24 | 42 | 11 / 16 | 9 / 15 |
| Polymers | 12 | 20 | 6 / 10 | 6 / 9 |
| Delocalised electron systems | 20 | 22 | 5 / 5 | 7 / 7 |

The [T](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/chemie/t)
and [ABU](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/chemie/abu)
syllabuses for the previous year and the [grade 12 package](../chemie-fos-12/)
introduce organic mechanisms, equilibria and catalysis. Here those ideas
support ester cleavage, enzyme activity and comparisons of reaction paths.
Grade 13 is the final FOS year. The app adapts the chemistry shell and eight
relevant topics from [Gymnasium 13](../chemie-gymnasium-13/). Both FOS
paths include Fischer projections and polyurethane formation.

## What the models can show

The activity comparison uses invented means for one enzyme, measured after
pretreatment at a common temperature. The container comparison uses illustrative
energy units and excludes transport. The glucose model isolates the two
pyranose anomers and the open form without predicting equilibrium fractions.
The tensile test illustrates three idealised responses under a fixed load.

Nine T and thirteen ABU rows are marked `supported`. Students still need
safety instruction, independent planning, data collection, presentations,
structural drawings and supervised experiments. These include the Biuret
test and denaturation on both paths. ABU also requires soap production,
surfactant comparisons, starch films and their iodine test, and PLA synthesis.
The tasks practise individual decisions and calculations. They do not grade
a full written mechanism.

## Review histories

At zam-os/zam commit `215ee0dc470436bc38286b52fad5e5f8630db8d4`, searching
`tests/fixtures/curriculum/` and `src/kernel/library/bundled-cells.ts` found
no de-by chemistry cell for FOS. The Gymnasium inventory includes related
grade 11 biomolecules and plastics, grade 12 equilibria and grade 13 dyes
and complexes. Their school and retrieval contexts differ. See the existing
[grade 11](../chemie-gymnasium-11/replaces-de-by.json),
[grade 12](../chemie-gymnasium-12/replaces-de-by.json) and
[grade 13](../chemie-gymnasium-13/replaces-de-by.json) records.
The [FOS proposal](../chemie-fos-13/replaces-de-by.json) has no rows and
no approval. Installation transfers no history and retires no items.
