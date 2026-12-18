# Grade 13 chemistry at the Bavarian Berufsoberschule

The [Technik](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/chemie/t)
and [ABU](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/chemie/abu)
pages were retrieved directly on 18 December 2026. Both page titles identify
Berufsoberschule, grade 13, Chemie. The GH, S, W and IW paths returned the
LehrplanPLUS start page. The two subject syllabuses have four learning areas.

| Learning area | Hours T / ABU | Competences T / ABU | Lessons T / ABU |
| --- | ---: | ---: | ---: |
| Scientific methods | Unspecified | 8 / 8 | 5 / 5 |
| Biomolecules, plus surfactants in ABU | 24 / 42 | 11 / 16 | 9 / 15 |
| Polymers | 12 / 20 | 6 / 10 | 6 / 9 |
| Delocalised electrons | 20 / 22 | 5 / 5 | 7 / 7 |

Run `node scripts/check-curriculum.mjs` in [the package](../chemie-bos-13/).
It decompresses the two HTML snapshots, checks their SHA-256 digests and
compares the headings, hours and ordered competency lists for each area with
[coverage.json](../chemie-bos-13/coverage.json). The verbatim ABU quotation
on starch film retains the source spelling “mitfilfe”. The curriculum test
checks both directions of the mapping between lessons and competencies.

## Teaching sequence and limits

Both [Technik 12](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/chemie/t)
and [ABU 12](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/chemie/abu)
introduce functional groups and ester formation. The
[previous package](../chemie-bos-12/) also covers hydrolysis, reaction rates
and equilibrium for ABU. Grade 13 revisits nucleophilic attack in polymers
and uses ester cleavage to explain soap formation in ABU. Grade 13 is the
final BOS year.

The two grade 13 syllabuses align in scope with the corresponding
[FOS paths](../chemie-fos-13/). This package adapts their lessons, models and
practice content with independent BOS links, storage, identifiers and
curriculum bindings. The additional ring model shows relative directing
effects within a molecule. It cannot predict reaction rates or product
percentages. Other simplifications include illustrative enzyme activity
data, a container energy comparison without transport, idealised tensile
responses and two glucose pyranoses connected via the open chain.

Nine Technik and thirteen ABU rows are marked `supported`. Safety instruction,
independent experimental design, collecting and preparing data, presentations,
drawing complete mechanisms and supervised laboratory work remain in class.
Both tracks practise interpreting protein tests and denaturation. ABU also
prepares learners for making soap, comparing surfactants, testing starch
films with iodine and synthesising polylactic acid.

## Existing cards

At zam-os/zam commit `215ee0dc470436bc38286b52fad5e5f8630db8d4`,
`git ls-files tests/fixtures/curriculum` and a search of
`src/kernel/library/bundled-cells.ts` found no legacy BOS chemistry cell,
including the neighbouring grade. The BOS optics fixture and the Gymnasium
chemistry cells belong to different courses. The
[proposal](../chemie-bos-13/replaces-de-by.json) therefore has no rows and
no approval. No review history moves and no items are retired.
