# Chemistry at the Bavarian Gymnasium, grade 13

On 2026-12-12 the [basic](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/chemie/grundlegend) and [advanced](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/chemie/erhoeht) Fachlehrpläne were retrieved directly from LehrplanPLUS. The [matrix](../chemie-gymnasium-13/coverage.json) stores hours, raw HTML hashes, verbatim expectations and lesson links for each course. Run `node scripts/check-curriculum.mjs` inside the package to compare 74 and 88 rows with the compressed sources. The curriculum test checks links in both directions.

| Area | Shared lessons | Advanced extensions |
| --- | --- | --- |
| 1 | Four workshops adapted from grade 12 on controls, data, communication and decisions | Applied across the subject areas |
| 2 | Light, absorption and everyday exposure | Substituents, dye synthesis, textiles and indicators |
| 3 | Proton transfer, pH, structure, titration, half-equivalence and buffers | Multiple stages and buffer selection |
| 4 | Amino acids, separation, detection, proteins, polymer structure, synthesis and recycling | Fischer projections, polyaddition and OLEDs |
| 5 | Photosynthesis, storage, corrosion and protection | Electrolysis, Faraday calculations and energy technology |

The course builds on grade 12 equilibrium, orbitals and redox chemistry. The titration plots solve electroneutrality with water autoionisation at 25 °C and ideal concentrations. The acetate model uses a rounded acid exponent of 4.8 and stays within the buffer region. The illustrative spectrum represents a single band. Its colour strip locates wavelengths and does not predict the perceived colour of a real sample.

Rows marked `supported` require additional work. Learners still need supervised experiments, independent research, presentation and discussion, full structural mechanisms and practice with unfamiliar substances. The cases provide guided comparisons and short transfers. They do not constitute a complete mock examination.

## Previous cards

[Chemistry 12](../chemie-gymnasium-12/replaces-de-by.json) retains ownership of the complex chemistry and acid/base sets under its approved mapping. The acid/base material now belongs to the grade 13 syllabus. Its four older cards remain active under grade 12 to avoid duplicate ownership.

The [grade 13 mapping](../chemie-gymnasium-13/replaces-de-by.json) records Thomas’s approval on 2026-12-12. Its four dye items remain active (category C). The new prompts differ in scope, direction or required derivation, so no learner history moves and no card is retired.
