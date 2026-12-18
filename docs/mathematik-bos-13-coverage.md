# Grade 13 BOS Mathematics curriculum and verification

The package uses the Bavarian LehrplanPLUS Mathematik 13 for Berufsoberschule,
effective since school year 2019/20. Technik and the non-technical
Ausbildungsrichtungen use separate Fachlehrpläne:
[Technik](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/mathematik/t) and
[ABU, S, W, GH and IW](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/mathematik/abu-s-w-gh-iw).
The curriculum was checked on 2026-12-17 against the two uncompressed,
LF-normalised snapshots in `mathematik-bos-13/tests/fixtures/`:

| Snapshot | SHA-256 |
| --- | --- |
| `curriculum-t.html` | `3bd8b7bc1bc93c90615782dfca2fdc773863e171bbfede4355617dc04ebe150f` |
| `curriculum-nt.html` | `7c624da71fda1de166873a89d3a41c13a144229ad0a0c1172bff52f33c0db9e3` |

Technik and the non-technical Ausbildungsrichtungen have no shared lesson.
The package contains 51 lessons: 26 for Technik and 25 for the non-technical
directions.

## Lernbereiche and hours

Technik (`coverage.areas.T`):

| Lernbereich | Title | Hours | Lessons |
| ---: | --- | ---: | --- |
| 1 | Umkehrfunktionen | 20 | t1, t2, t3 |
| 2 | Vertiefung des Integralbegriffs | 8 | t4, t5 |
| 3 | Integralrechnung, Integrationsverfahren | 20 | t6, t7, t8 |
| 4 | Anwendung der Differenzial- und Integralrechnung | 16 | t9, t10, t10b |
| 5 | Gewöhnliche Differenzialgleichungen | 20 | t11, t12 |
| 6 | Zufallsexperiment und Ereignis | 8 | t13, t13b |
| 7 | Relative Häufigkeit und Wahrscheinlichkeit | 14 | t14–t18 |
| 8 | Grundlagen der Kombinatorik | 6 | t19 |
| 9 | Bernoulli-Ketten | 6 | t20 |
| 10 | Zufallsgröße und Wahrscheinlichkeitsverteilung | 14 | t21, t22 |
| 11 | Testen von Hypothesen | 8 | t23, t24 |

Non-technical directions (`coverage.areas.NT`):

| Lernbereich | Title | Hours | Lessons |
| ---: | --- | ---: | --- |
| 1 | Grundlegende Eigenschaften der gebrochen-rationalen Funktionen | 14 | n1, n2 |
| 2 | Kurvendiskussion der gebrochen-rationalen Funktionen | 20 | n3, n4, n4b, n4c |
| 3 | Grundlegende Eigenschaften der ln-Funktion | 20 | n5, n6, n7 |
| 4 | Kurvendiskussion von Funktionen, die aus Verkettung und/oder Verknüpfungen von Exponentialfunktionen bzw. Logarithmusfunktionen mit rationalen Funktionen hervorgehen | 30 | n8, n9, n10 |
| 5 | Vektoren im IR^(2) und IR^(3), lineare Unabhängigkeit und lineare Gleichungssysteme | 20 | n11–n14c |
| 6 | Produkte von Vektoren | 14 | n15, n16, n17 |
| 7 | Geraden und Ebenen im Raum – Geometrische Anwendungen im IR^(3) | 22 | n18, n19, n20, n20b |

## Coverage matrix

The [coverage matrix](../mathematik-bos-13/coverage.json) maps 36 Technik
Kompetenzerwartungen and 25 non-technical Kompetenzerwartungen (61 in total)
to the 51 lessons in `mathematik-bos-13/src/curriculum/`. Each lesson is
assigned to at least one row of its own track and its own Lernbereich, every
row has status `implemented`, and `lessons` is never empty. The lesson IDs
in the tables above give the Lernbereich grouping: `t14`–`t18` are the five
lessons of Technik LB 7, `n11`–`n14c` the six lessons of NT LB 5.

The verbatim competence texts come from the two snapshots. They preserve
superscripts as `^(…)` and subscripts as `_…`; formula images are represented
by their alt text and whitespace is normalised.

## Curriculum check

Run `node scripts/check-curriculum.mjs` from `mathematik-bos-13/`. The script:

1. checks both snapshot SHA-256 hashes against `curriculum_sha256`;
2. splits each Fachlehrplan at the `<strong>M13</strong>` headings into the
   `Lernbereich N:` sections (removing dialogs first) and verifies that the
   section order matches `coverage.areas`;
3. compares each section title and its `ca. N Std.` hours with `coverage.areas`;
4. extracts the `Kompetenzerwartungen` list of every section and compares it
   verbatim, in official order, with the rows of `coverage.json` for that
   track and Lernbereich.

The check exits with status 0, reports 11 Technik areas with 36 rows and 7
non-technical areas with 25 rows, and confirms that all 61 rows are verbatim
in the snapshots with both hashes matching. The row-level mapping contract is
verified by the package test `maps every lesson and competence without claiming
cross-track content` in `tests/mathematik-bos-13.test.ts`.

## Content beyond the Lehrplan wording

The following content is intentionally taught in the lessons but goes beyond
the wording of the 2019/20 Kompetenzerwartungen. It is documented here and is
**not** entered in `coverage.json` as a competence expectation; the coverage
rows quote only the official Lehrplan text.

- **Trennschärfe and Signifikanzniveau in `t23-hypothesentest-fehler` and
  `t24-signifikanzniveau-interpretation`**: the Lehrplan requires the error
  types and the test decision (Fehlerarten und Testentscheidung); the lessons
  additionally use power/Trennschärfe (`1 − β`) and the interpretation of the
  significance level.
- **Parameter tasks in `n15-skalarprodukt-winkel-parameter`,
  `n16-kreuzprodukt-parameter` and `n17-spatprodukt-parameter`**: the Lehrplan
  requires products, angles, areas and volumes; solving for a linear parameter
  `t` goes beyond that wording.
- **Punktsymmetrie im Raum in `n11-punkte-schraegbild-symmetrie`**: the Lehrplan
  requires points, the Schrägbild and vectors; point symmetry in space
  (reversing coordinate signs) is additional.
- **Spiegelung an der Ebene in `n20-lot-abstand-spiegelung-modell`**: the
  Lehrplan requires distances, Schnittmengen and angles; reflecting a point in
  a plane is additional.
- **Convergent improper integral of the second kind with a root function in
  `n4b-uneigentliche-integrale`**: the lesson uses
  `∫₀¹ a/√x dx = 2a` because a convergent improper integral of the second
  kind with a purely rational (`gebrochenrational`) integrand does not exist.

## Reproduce the checks

From the package directory run `node scripts/check-curriculum.mjs` and
`npx vitest run tests/mathematik-bos-13.test.ts -t "maps every lesson"`.

## ZAM cell, legacy cards and exam relevance

`mathematik-bos-13/cell.json` holds one atom per lesson and three cards per
atom: 51 atoms and 153 cards, every question unique across the cell. All 51
`lehrplanplus-bayern` bindings carry `school_type: "bos"`, `grade: 13`, the
`track` of the lesson and `exam_relevant: true`.

No legacy cards exist for BOS 13 mathematics. Checked on 2026-12-17 at
zam-os/zam commit `215ee0dc470436bc38286b52fad5e5f8630db8d4`: the listing of
`tests/fixtures/curriculum` names no BOS 13 mathematics cell (the only `de-by`
BOS fixture is `de-by-bos-10-optik-kvt.json`, and the
`zam-academy-mathematik-*` fixtures cover Grundschule, Mittelschule, Realschule
and Gymnasium), and `src/kernel/library/bundled-cells.ts` registers only
`de-by:bos-10-optik`. The Academy repository's own `tests/fixtures` holds one
`de-by` fixture (Realschule 9 Informatik). The cell therefore declares neither
`replaces` nor `retired_items`, uses fresh ULIDs for every atom and card, and
needs no migration script; no card mapping is proposed or approved.

[FOBOSO § 32 Abs. 1](https://www.gesetze-bayern.de/Content/Document/BayFOBOSO-32)
names Mathematik as a subject of the written Abschlussprüfung; for the 13th
year (§§ 38, 39 FOBOSO) the same subjects apply, as the
[Bavarian Ministry of Education](https://www.km.bayern.de/lernen/schularten/berufsoberschule)
states. The stored Fachlehrplan snapshots do not mention the examination, so
the flag is to be confirmed in the teacher review.
