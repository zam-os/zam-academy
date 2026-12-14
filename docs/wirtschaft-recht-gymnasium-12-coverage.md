# Grade 12 Economics and Law curriculum review

The package follows both Bavarian Gymnasium Grade 12 plans. The live [gA curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/wirtschaft-und-recht/grundlegend) and [eA curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/wirtschaft-und-recht/erhoeht) were checked on 2026-12-10. The [coverage matrix](../wirtschaft-recht-gymnasium-12/coverage.json) records the HTML digests, teaching hours and all 37 expectations. [The wording check](../wirtschaft-recht-gymnasium-12/scripts/check-curriculum.mjs) compares the extracted text and row counts with the pinned HTML snapshots in CI. It also accepts two freshly downloaded source files.

| Learner path | Business administration | Economics | Civil law |
| --- | --- | --- | --- |
| gA, 19 lessons | LB 1, 16 h. Company objectives, purchasing and sales, break-even, basic investment and financing, profitability. | LB 2, 26 h. Economic objectives, the cycle, growth and employment policy, bargaining and social insurance. | LB 3, 14 h. Sale and transfer of ownership, technical legal reasoning, restitution, good-faith acquisition and fault-based liability. |
| eA, 32 lessons | LB 1.1–1.5, 54 h. Adds organisation, production, market analysis instruments, financial statements, NPV, leverage and management. | LB 2.1–2.3, 40 h. Adds output-side GDP, further unemployment types, limits of models, climate policy, income shares, and social-policy design. | LB 3.1–3.2, 18 h. Adds strict liability and deeper application of disputed statutory elements to facts. |

Grade 11 supplies the market model, the economic order and the legal framework used here. The Grade 13 curriculum continues with contractual remedies, criminal law, monetary policy and external trade. These topics stay in their respective courses. Worked examples and model numbers are constructed for teaching and are labelled in the app.

Seven rows in the matrix are marked `supported`. A factory visit, current bargaining research, spreadsheet work and peer discussion require activity outside the app. The app provides a measurement plan, source prompts, a spreadsheet task and cases for small-group discussion. The package is version 0.0 with teacher review still open. Teacher videos are added separately.

## Legacy practice items

[The approved mapping](../wirtschaft-recht-gymnasium-12/replaces-de-by.json) inventories eight items in the legacy Grade 12 microeconomics and Grade 13 economic-policy fixtures. The [Grade 11 mapping](wirtschaft-recht-gymnasium-11-coverage.md) already accounts for the two items on public goods and comparative advantage. Both are identified by their existing destination and excluded from the Grade 12 A/B/C counts.

| Inventory status | Count | Rationale |
| --- | ---: | --- |
| A · approved replacement | 1 | The legacy Grade 13 card on all four § 1 StabG objectives matches the new recall card in Grade 12 LB 2.1. |
| B · equivalent full synthesis | 0 | The older composite prompts include additional concepts or materially different claims. |
| C · keep active | 5 | The monopoly, externalities, policy synthesis and trade items do not have a single equivalent retrieval. |
| Previously mapped | 2 | Their approved successors are in the Grade 11 cell. |

Thomas approved the mapping on 2026-12-11 in the Codex chat for PR #326. The cell transfers the Grade 13 history through `replaces` on the Grade 12 recall card. The five C rows stay active. The CI checks verify both fixture hashes, the prior Grade 11 successors, the preserved card and review history, repeat installs and rollback if a learner already has both cards.
