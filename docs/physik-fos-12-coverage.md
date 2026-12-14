# Grade 12 Physics curriculum coverage

The package follows both Bavarian LehrplanPLUS plans for the subject **Physik**
in use at the Fachoberschule in school year 2026/27. The HTML responses were
retrieved and checked on 12 December 2026. Their SHA-256 digests, official lesson
hours and verbatim competence statements are recorded in
[`coverage.json`](../physik-fos-12/coverage.json).
[Technik curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/physik/t)
[ABU curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/physik/abu)

| Track | Curriculum area | Hours | Competences | Lessons |
| --- | --- | ---: | ---: | ---: |
| T | 1 Kreisbewegung | 20 | 4 | 4 |
| T | 2 Mechanische Schwingungen und Wellen | 55 | 10 | 8 |
| T | 3 Klassische Felder | 40 | 6 | 7 |
| T | 4 Elektromagnetische Induktion | 25 | 3 | 3 |
| ABU | 1 Wärme als Energieform | 40 | 7 | 6 |
| ABU | 2 Dynamik von Flüssigkeiten und Gasen | 16 | 4 | 4 |

The Grade 11 plans establish Newton's laws and energy accounting. ABU has
already studied circular motion in Grade 11. The Grade 12 Technik path extends
those foundations to periodic motion and classical fields. Its successor in
Grade 13 includes charged particles in fields, electromagnetic waves and
quantum, atomic and nuclear physics.
[Grade 11 Technik](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/physik/t_gueltig_ab_26_27)
[Grade 11 ABU](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/physik/abu)
[Grade 13 Technik](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/physik/t)

The Technik curriculum published for 2027/28 changes the balance of waves and
fields and adds a fifth area, `Experimentelle Vertiefung`. That revision will
need its own coverage pass. The elective `Aspekte der Physik` is a separate
subject. Physics is the written profile examination in Technik. ABU has its
written profile examination in biology, so only Technik atoms carry
`exam_relevant: true`.
[Technik from 2027/28](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/physik/t_gueltig_ab_27_28)
[Aspekte der Physik](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/aph/aph12-g-s-w-gh-iw)
[Examination subjects](https://www.pi-muenchen.de/wp-content/uploads/dlm_uploads/2023/01/Fachoberschule.pdf#page=13)

The Berufsoberschule is a separate school type with its own Grade 12 plans.
Its current Technik course has seven areas and its ABU course covers a
different set of four areas. This package covers the Fachoberschule.
[BOS Technik](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/physik/t)
[BOS ABU](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/physik/abu)

## Classroom work

Five outcomes are marked `supported` in the matrix. The models and notebook
prepare oscillation measurements, capacitor discharge, calorimetry, and gas-law
experiments. Learners collect and discuss their own data with their teacher.
The heat-transfer comparison provides cooling curves and a writing task for a
classroom presentation. The app marks worked model values as simulations and
keeps planning and measurement notes local.

## Existing cards

The published Grade 11 FOS Physics cell covers a different grade contract. Its
ABU circular-motion unit remains a prerequisite learners can revisit. A scan
of Academy's `de-by` fixtures and the ZAM curriculum and legacy fixtures found
no Grade 12 FOS Physics cell. The new cell defines its own 32 atoms and 96
practice items. A canonical install is checked with the zam-core version
pinned by Academy CI.

## Reproducing the checks

From the repository root, save the two official curriculum HTML responses as
`T.html` and `ABU.html`, then run:

```sh
python3 physik-fos-12/scripts/check-curriculum.py T.html ABU.html
(cd physik-fos-12 && npm ci && npx tsc --noEmit && npm test && npm run build && npm run package:zip)
node --test scripts/*.test.mjs
node scripts/package-version.mjs check origin/main
ZAM_CORE=<file URL for zam-core dist/index.js> node scripts/validate-cells.mjs physik-fos-12
```

Open the built HTML locally to inspect both paths, the lab settings and
exercise levels, the formula reference and the notebook. Publication version
0.0 indicates that teacher review is open.
