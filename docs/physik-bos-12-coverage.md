# Grade 12 Physics at the Bavarian Berufsoberschule

The [Technik plan](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/physik/t)
and [ABU plan](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/physik/abu)
were checked on 13 December 2026 for school year 2026/27.
[The coverage matrix](../physik-bos-12/coverage.json) stores source digests,
section anchors, lesson links, the original German competence statements
and evidence. A row marked `supported` requires additional classroom work.

| Track | Area | Approx. hours | Outcomes | Lessons |
| --- | --- | ---: | ---: | ---: |
| T | 1 Motion | 18 | 5 | 10 |
| T | 2 Dynamics | 17 | 4 | 8 |
| T | 3 Energy and work | 14 | 3 | 5 |
| T | 4 Circular motion | 17 | 4 | 5 |
| T | 5 Mechanical oscillations and waves | 46 | 10 | 8 |
| T | 6 Classical fields | 34 | 6 | 7 |
| T | 7 Electromagnetic induction | 22 | 3 | 3 |
| ABU | 1 Linear motion | 20 | 4 | 7 |
| ABU | 2 Dynamics | 10 | 3 | 6 |
| ABU | 3 Circular motion | 14 | 4 | 5 |
| ABU | 4 Energy, work and power | 12 | 4 | 7 |

The paths share 19 lessons. The application orders and numbers their areas
separately. The 46 Technik lessons include oblique launch, the Atwood machine,
momentum, banking and satellites. ABU has 25 lessons including impact
protection, speed limits on rotating machinery, power and energy efficiency.
Only Technik bindings carry the written physics examination flag. See
[FOBOSO section 32](https://www.gesetze-bayern.de/Content/Document/BayFOBOSO-32)
and [the profile subjects in Annex 1](https://www.gesetze-bayern.de/Content/Document/BayFOBOSO-ANL_1).

## Scope and evidence

The [Vorklasse](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/10/physik)
has variable hours. The package introduces the relevant mechanics and field
concepts without assuming the full preparatory course.
[Grade 13 Technik](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/physik/t)
takes up charged particles, electromagnetic waves, quantum and nuclear
physics. The [revised Technik curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/physik/t_gueltig_ab_27_28)
starts in 2027/28 and needs a separate review. The elective *Aspekte der Physik*
is a different course.

Seven outcomes require work beyond the app. Students measure linear motion
in both tracks. Technik students also check a trajectory against video, test
force predictions, present an energy and momentum analysis, measure an
oscillation and investigate a capacitor. The notebook and model comparisons
prepare this work. A completed exercise cannot certify practical work.

## Existing card histories

The audit of `tests/fixtures/curriculum/` and
`src/kernel/library/bundled-cells.ts` in zam-os/zam found no legacy BOS
Grade 12 Physics cell. The preparatory cell `de-by:bos-10-optik` covers optics
and stays active. Academy's FOS 11 and 12 Physics packages supply reusable
models and exercises under different school contracts. This BOS cell has
fresh ULIDs and declares no replacements or retirements.

## Reproducing the source comparison

Save the original HTML responses for Technik and ABU, then run the comparison
from the repository root.

```sh
python3 physik-bos-12/scripts/check-curriculum.py T.html ABU.html
```

The check compares response hashes and every outcome in source order after
normalising whitespace. A later retrieval may have different bytes. Inspect
the source changes before updating the recorded digests. The
[package README](../physik-bos-12/README.md) lists the app checks.
