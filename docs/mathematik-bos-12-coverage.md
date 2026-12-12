# Grade 12 BOS Mathematics curriculum and verification

The package uses the Bavarian LehrplanPLUS Pflichtunterricht in effect from
2018/19 and still applicable in school year 2026/27. The curriculum revision
for 2027/28 and the elective Mathematik Additum are outside this package's
scope. Both source pages were retrieved on 2026-12-12. [Technik](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/mathematik/t) · [ABU, S, W, GH and IW](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/mathematik/abu-s-w-gh-iw)

The BOS Vorklasse revisits algebra, geometry and probability at intermediate
school-leaving level. This package rebuilds polynomial and probability
foundations in Grade 12, then transitions to calculus and the track-specific
applications. The existing FOS 12 package supplied the app shell and relevant
examples, labs and task generators. The BOS app has its own curriculum
bindings, storage keys, Atlas entry and card IDs. [LehrplanPLUS Vorklasse](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/10/mathematik/vorklasse)

| Lernbereich | Technik hours | Non-technical hours |
| --- | ---: | ---: |
| 1 Ganzrationale Funktionen | 25 | 25 |
| 2 Differenzialrechnung bei ganzrationalen Funktionen | 44 | 40 |
| 3 Exponentialfunktion und Logarithmus | 13 | 15 |
| 4 Kurvendiskussion mit Exponentialfunktionen | 12 | 14 |
| 5 Integralrechnung | 8 | 10 |
| 6 Vektoren, lineare Unabhängigkeit und lineare Gleichungssysteme | 14 | |
| 7 Produkte von Vektoren | 9 | |
| 8 Geraden und Ebenen im Raum | 15 | |
| 6 Zufallsexperiment und Ereignis | | 5 |
| 7 Relative Häufigkeit und Wahrscheinlichkeit | | 8 |
| 8 Grundlagen der Kombinatorik | | 4 |
| 9 Bernoulli-Ketten | | 4 |
| 10 Zufallsgröße und Wahrscheinlichkeitsverteilung | | 10 |
| 11 Testen von Hypothesen | | 5 |

The [coverage matrix](../mathematik-bos-12/coverage.json) maps 38 Technik and
49 non-technical expectations to lessons. The checker extracts the complete
lists from the pinned HTML snapshots and compares their wording and order,
area titles, hours and SHA-256 hashes. The text representation preserves
superscripts as `^(…)` and subscripts as `_…`.

The app has 78 lessons in the union of the two paths. Technik has 53 lessons,
and the non-technical path has 60. The SVG labs include secant and tangent
comparisons, projected vector diagrams, branching trees, Venn diagrams,
fourfold tables and distribution charts. The urn and frequency labs also run
repeatable simulations. Learners can draw their own graphs on paper alongside
the guided diagrams. Teacher review is pending at package version 0.0.

## ZAM inventory

The cell contains one atom and three cards per lesson. The lookup in the
Academy legacy fixtures and in ZAM's `tests/fixtures/curriculum` and
`src/kernel/library/bundled-cells.ts` found a BOS optics fixture and no legacy
BOS mathematics cells. The package uses fresh ULIDs for all atoms and cards.
The FOS 12 and Gymnasium mathematics cells serve separate school types and
keep their own card histories.

## Reproduce the checks

From the package directory run `npm ci`, `npm run typecheck`, `npm test`,
`npm run build` and `npm run package:zip`. The package scripts
`check-curriculum.mjs`, `verify-release.mjs` and `validate-cell.mjs` verify
the sources, standalone bundle and idempotent card installation. The root
catalog and cell checks use the CI-pinned `zam-core`. See the pull request for
the observed command and browser results.
