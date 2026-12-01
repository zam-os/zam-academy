# Französisch 9 Gymnasium (2. Fremdsprache) · ZAM Academy

French as the second foreign language for Bavarian Gymnasium grade 9 (LehrplanPLUS Bayern, Lernjahr 4): futur simple, conditionnel présent/passé and si clauses I–III, the pronouns y/en, opinions and conflicts, Grand Est/Strasbourg, French-speaking Switzerland, Versailles and the Franco-German friendship, with youth literature, film/Vlogs, language mediation and linked ZAM cards.

The package has 24 lessons in six stages, 72 visual construction goals, 48 constrained answers, 48 production tasks on two levels and 72 ZAM cards. The saved curriculum and `coverage.json` trace all 48 competence rows (F9-01 to F9-48). The official page gives no hours per learning area.

## Run locally

```bash
npm ci
npm run dev   # http://localhost:5256/franzoesisch-gymnasium-9/
npm test
npm run build
npm run package:zip
```

## Curriculum and cards

`npm test` checks both source hashes and all 48 verbatim coverage rows before running Vitest. Cards live only in `cell.json`. The 96 atom/item ULIDs, lesson anchors and slugs are pinned in `tests/fixtures/public-contract.json`. Keep them stable and edit the cell directly.

`replaces-de-by.json` is proposal-only (`approved: null`): the four legacy items J01–J04 stay active, the cell declares no `replaces` and no `retired_items`, and no history transfer happens until Thomas approves an A/B/C mapping. See the curriculum and inventory record in `../docs/franzoesisch-gymnasium-9-coverage.md`.

No teacher videos are included; videos are added in a separate, verified step.
