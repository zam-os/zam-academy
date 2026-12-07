# Grade 11 Economics and Law at the Bavarian Gymnasium

The package follows both Grade 11 LehrplanPLUS Fachlehrpläne for *Wirtschaft und Recht*, saved on 2026-12-07:

- [WWG](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/wirtschaft-und-recht/wwg): LB 1 to LB 6
  (81 hours) and the Profilbereich LB 7 with the sections 7.1 to 7.7.
- [HG, SG, NTG, MuG, SWG](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/wirtschaft-und-recht/andere):
  LB 1 to LB 4 (54 hours).

Unlike Grade 10, the two plans differ only in scope. LB 1 to LB 4 of the second plan are WWG LB 1 (economic
order, 24 hours), LB 2 (law, 12 hours), LB 3 (international economic integration, 12 hours) and LB 6 (global
future trends, 6 hours) with the same competences and contents word for word. The WWG adds LB 4 (capital market and
investment, 10 hours), LB 5 (institutional economics and game theory, 17 hours) and the Profilbereich. The app
therefore has one set of lessons: the WWG path holds all 43, the other path the 28 shared ones in the same order.
Shared Lernbereiche keep the same colour in both paths.

## Curriculum check

[`coverage.json`](../wirtschaft-recht-gymnasium-11/coverage.json) holds every competence expectation and content
point verbatim, with `track` (`WWG` or `andere`), `lb`, the lessons, a status and the evidence. The SHA-256 of each
saved page is in `curriculum_sha256`.

```bash
node wirtschaft-recht-gymnasium-11/scripts/check-curriculum.mjs <wwg.html> <andere.html>
```

reported on 2026-12-07:

```
WWG: 28 competence rows and 57 content rows, 0 not found
andere: 16 competence rows and 22 content rows, 0 not found
```

Every lesson of a path is named by at least one competence row of its plan (tested in `tests/contract.test.ts`).
Ten rows are `supported`, not `implemented`:

- the competence „wirken als mündige Staatsbürger an der Gestaltung der ökonomischen Zukunft verantwortungsbewusst
  mit“ in both plans: the lesson `zukunftsszenarien` shows ways to take part and asks for an own proposal, taking
  part happens outside the app;
- the WWG project 7.7 (one competence row, seven content rows): bilingual teaching, competitions, business games and
  explainer videos happen in class; the app gives the scenario technique, descriptions of game-theory experiments
  and a practice note to document the project.

Where the curriculum names forms of work that cannot happen in an app (cartoons from the press, current
commentaries, research in statistics), the lessons describe an invented cartoon or commentary and set research
tasks that link the official source (Destatis, Bundeshaushalt digital, Lobbyregister, ECB).

## Neighbouring grades

WR 10 (WWG) taught the market model, so the Grade 11 lesson on price functions builds on it; the other
Ausbildungsrichtungen met the market model in their WR 10 plan as well. WR 12 (grundlegend and erhöht) teaches the
magic square, demand- and supply-side policy, the labour market and social insurance; WR 13 teaches monetary policy
of the ECB, the balance of payments and exchange-rate effects in the market model. The package leaves these topics
to the later grades and teaches the ECB only as far as the curriculum names it with the monetary union.

Numbers in examples are model numbers. Where the app names current rules (income tax rates 14 %, 42 % and 45 %, the
deposit guarantee of 100 000 €, the ECB's 2 % target), they have been stable for years; current thresholds,
contribution rates and budget figures are not given from memory but linked (BMF tax calculator, Bundeshaushalt
digital, Destatis).

## Legacy cards

ZAM 0.71.0 (zam-os/zam `215ee0dc`) retired the Grade 8 to 10 `de-by` cells of *Wirtschaft und Recht* when their
Academy cells were bundled. Three Gymnasium cells remain: Grade 11 (national accounts, ECB, fiscal policy), Grade 12
(market forms, monopoly, market failure) and Grade 13 (economic policy, foreign trade). Their snapshots and SHA-256
are in `tests/fixtures/`.

[`replaces-de-by.json`](../wirtschaft-recht-gymnasium-11/replaces-de-by.json) was approved by Thomas on 2026-12-07
(Claude Code chat for PR 306: „Zuordnung freigeben“). Four successors declare `replaces`; the cell declares no
`retired_items`.

| Item | Category | Decision |
| --- | --- | --- |
| Grade 11 J01: real versus nominal GDP | A | history moves to `wrg11-bruttoinlandsprodukt-real` |
| Grade 11 J02: national accounts synthesis | C | leaves with the Grade 11 cell |
| Grade 11 J03: primary objective of the ECB | A | history moves to `wrg11-waehrungsunion-ezb` |
| Grade 11 J04: monetary and fiscal policy synthesis | C | leaves with the Grade 11 cell |
| Grade 12 J01, J02: monopoly, Cournot point | C | stay active |
| Grade 12 J03: properties of a public good | A | history moves to `wrg11-oeffentliche-gueter-merkmale` |
| Grade 12 J04: market failure synthesis | C | stays active |
| Grade 13 J01, J02: magic square, economic policy | C | stay active |
| Grade 13 J03: comparative cost advantages | A | history moves to `wrg11-kostenvorteile-komparativ` |
| Grade 13 J04: foreign trade synthesis with WTO principles | C | stays active |

The approval settles the questions put in the PR as proposed: the neighbouring-grade items Grade 12 J03 (public
goods) and Grade 13 J03 (comparative advantage) move into this cell, because the LehrplanPLUS teaches both in Grade 11
for all Ausbildungsrichtungen. Later WR 12 and WR 13 packages must not map these two items again. The six C items of
Grades 12 and 13 stay active.

`wirtschaft-recht-gymnasium-11/scripts/validate-migration.mjs` (a `cellChecks` entry in `scripts/package-ci.json`)
installs the legacy cells, records reviews and then installs this cell. It checks that the four histories move
unchanged, the four old ids leave active reviews, the eight C items stay active on install, repeated installs change nothing, and
a learner holding cards on both an old id and its successor makes the install refuse and roll back.

When ZAM bundles this cell, its rule of retiring a school cell that an Academy cell covers (school type, grade and
subject) also retires Grade 11 J02 and J04, whose topics follow in WR 12 and WR 13. Thomas decided on 2026-12-07 in the
same chat („Mit Zelle stilllegen“) that they leave with the cell. `replaces-de-by.json` marks both rows
`retire-with-cell`; this cell declares no `retired_items`, so the install of this cell alone keeps them active until
ZAM retires the Grade 11 cell.
