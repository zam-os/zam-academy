# Mathematik 10 Gymnasium curriculum coverage and legacy inventory

The live [LehrplanPLUS Mathematik 10 Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/mathematik)
was retrieved on 2026-12-04. It supplies one shared curriculum for all
Ausbildungsrichtungen. The [coverage matrix](../mathematik-gymnasium-10/coverage.json)
maps all 26 expectations to lessons and records the SHA-256 of the live HTML.
The comparison strips tags and collapses whitespace. CI checks the saved
Fachlehrplan snapshot. Run
`node mathematik-gymnasium-10/scripts/check-curriculum.mjs` locally, or pass
the path of a separately retrieved HTML copy to compare it to the same hash.

| Learning area | Hours | Expectations | Lessons |
| --- | ---: | ---: | ---: |
| Exponentielles Wachstum und Logarithmus | 18 | 5 | 4 |
| Zusammengesetzte Zufallsexperimente und stochastische Simulationen | 15 | 4 | 4 |
| Sinus- und Kosinusfunktion | 17 | 7 | 5 |
| Ganzrationale Funktionen | 12 | 3 | 3 |
| Fortführung der Raumgeometrie | 22 | 7 | 6 |
| Total | 84 | 26 | 22 |

The growth-model and solid-geometry rows that call for discussion or
presentation are marked `supported`. They provide model comparisons, guided
sketches and material for peer discussion in class. The package builds on the
[Grade 9 curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/mathematik)
for powers, quadratic equations, similarity, Pythagoras and triangle
trigonometry. The
[Grade 11 curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/mathematik)
assigns conditional probability, stochastic independence and differentiation
to the following year.

## Approved legacy card transfers

[The mapping](../mathematik-gymnasium-10/replaces-de-by.json) inventories
the four legacy cells named for Grade 10 and the legacy Grade 9 solid-geometry
cell. Its five fixture snapshots contain 20 items. One already has an approved
successor in Grade 9. On 2026-12-05 Thomas approved the five atomic matches (A)
below, including the Grade 9 sphere-volume item. The other 14 items stay active
(C). There are no full-prompt transfers (B) or retirements.

| Approved atomic match | Legacy item | Grade 10 successor |
| --- | --- | --- |
| Constant growth factor | `01K8GA10000000000000000J01` | `wachstumsvergleich-konstanter-faktor` |
| Power rule for logarithms | `01K8GA10000000000000000J03` | `logarithmus-potenzregel` |
| Full turn in radians | `01K8GA00000000000000000J03` | `bogenmass-volle-drehung` |
| Origin symmetry identity | `01K8GA20000000000000000J01` | `symmetrie-punktsymmetrie` |
| Sphere volume formula | `01K8G9B0000000000000000J01` | `kugel-volumen-kugel` |

The [approved Grade 9 mapping](../mathematik-gymnasium-9/replaces-de-by.json)
already transferred the law-of-cosines item `01K8GA00000000000000000J01`.
It left the full-turn and sphere-volume items for Grade 10. The probability
items in the Grade 9 solid-geometry cell and the differentiation items in
the Grade 10 polynomial cell stay active for existing learners. The mapping
also preserves later material on scalar products and lines in space.
The migration check verifies existing review events and FSRS state, repeated
installs, coexistence with the Grade 9 cell, and collision rollback.
