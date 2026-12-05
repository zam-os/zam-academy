# Grade 10 Economics and Law at the Bavarian Gymnasium

The package follows both Grade 10 LehrplanPLUS Fachlehrpläne for *Wirtschaft und Recht*, saved on 2026-12-05:

- [WWG](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/wirtschaft-und-recht/wwg): LB 1 to LB 4
  (56 hours) and the Profilbereich LB 5 with the sections 5.1 to 5.5.
- [HG, SG, NTG, MuG, SWG](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/wirtschaft-und-recht/andere):
  LB 1 to LB 3 (56 hours). The Grade 8 and Grade 9 Fachlehrpläne apply only to the WWG, so this plan is the
  first one these Ausbildungsrichtungen have.

The two plans differ in content, not only in depth. The WWG plan builds on WR 8 and WR 9 (consumption, money,
contracts, business model, annual accounts) and adds companies in the economy, public law, digital markets and
behavioural economics. The other plan teaches in one year what the WWG spreads over Grades 8 and 9: consumer
decisions, payment and saving, contracts and liability, and a business model with a simple balance sheet. Both plans
share the market model. The app therefore has two learning paths; a learner picks one, and the lessons of the other
plan stay reachable through deep links.

## Curriculum check

[`coverage.json`](../wirtschaft-recht-gymnasium-10/coverage.json) holds every competence expectation and content
point verbatim, with `track` (`WWG` or `andere`), `lb`, the lessons, a status and the evidence. The SHA-256 of each
saved page is in `curriculum_sha256`.

```bash
node wirtschaft-recht-gymnasium-10/scripts/check-curriculum.mjs <wwg.html> <andere.html>
```

reported on 2026-12-05:

```
WWG: 19 competence rows and 42 content rows, 0 not found
andere: 12 competence rows and 31 content rows, 0 not found
```

Every lesson of a path is named by at least one competence row of its plan (tested in `tests/contract.test.ts`).
Three rows are `supported`, not `implemented`: the WWG project (5.5) and the experiments it names, and project
management in the business model of the other plan. The app gives material and planning aids; the project itself
happens in class.

## Lessons taken over from WR 8 and WR 9

The other plan's LB 1 and LB 2 adapt lessons of `wirtschaft-recht-gymnasium-8` (consumption, money, legal norms,
tort, crime, copyright) and `wirtschaft-recht-gymnasium-9` (purchase contract, ownership, legal capacity, defects,
withdrawal); its LB 3 adapts the WR 9 business-model and balance-sheet lessons. The lesson ids stay the same, so
`#lesson=` links read alike in all three packages. The cards of these atoms are copies with new ULIDs and the slug
prefix `wrg10-`; ZAM treats them as cards of their own. A WWG pupil holds the WR 8 and WR 9 cards and never takes
the non-WWG path, and a pupil of another Ausbildungsrichtung has neither WR 8 nor WR 9, so no learner meets the same
card twice by following the curriculum.

The WWG lessons, the shared market lessons and the lesson on saving (`geldanlage`) are new, as are their cards.

## Legacy cards

[`replaces-de-by.json`](../wirtschaft-recht-gymnasium-10/replaces-de-by.json) is a proposal
(`"status": "proposal-only"`, `"approved": null`). It maps the twelve items of the three `de-by` Gymnasium cells for
Grades 8 to 10 at zam-os/zam `d1fcaaa1`; the snapshots and their SHA-256 are in `tests/fixtures/`. The Grade 11 and
12 cells (macroeconomics, market forms in depth) belong to later packages.

| Item | Category | Proposal |
| --- | --- | --- |
| Grade 8 J01: market price when demand rises | A | `wrg10-koordination-praemissen-nachfrage-steigt` |
| Grade 8 J02: synthesis circular flow, market model | C | keep active |
| Grade 8 J03: contract of a minor without consent | A | `wrg10-geschaeftsfaehigkeit-schwebend` |
| Grade 8 J04 | C | already retired by the approved WR 8 mapping |
| Grade 9 J01 to J04: collective bargaining, labour law, ECB, business cycle | C | keep active |
| Grade 10 J01 to J03 | C | already retired by the approved WR 9 mapping |
| Grade 10 J04: company forms and financing | C | keep active |

Open questions for Thomas:

1. May the two neighbouring Grade 8 items J01 and J03 move into this cell? The approved WR 8 mapping kept J01
   active because neither WR 8 nor WR 9 teaches the market model, and J03 active for a later package.
2. For J03, should the successor be here (it reaches HG, SG, NTG, MuG and SWG) or in `wirtschaft-recht-gymnasium-9`
   (WWG)?
3. Grade 9 J03 asks the primary objective of the ECB. `ge-geldwert` has a card on the 2 % target, a different
   retrieval. Keep it active, or add a dedicated successor card?

Until the mapping is approved, the cell declares no `replaces` and no `retired_items`, and nothing moves.
