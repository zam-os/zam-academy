# Grade 8 Gymnasium French as the first foreign language

The package [`franzoesisch-gymnasium-8`](../franzoesisch-gymnasium-8/) fills the atlas slot `franzoesisch`, Grade 8, Gymnasium. It continues [Grade 7](../franzoesisch-gymnasium-7/) and builds on the shell of [French 8 as the second foreign language](franzoesisch-2fs-gymnasium-8-coverage.md).

## Curriculum

The [Fachlehrplan Französisch 8 (1. Fremdsprache)](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/franzoesisch/1fs) was fetched live on 28 November 2026 (SHA-256 `916bbab75874765cdac6f09a276ff58e2d2c8bcf1d95b04c2f856f0daf70b143`). The stored snapshot `franzoesisch-gymnasium-8/tests/fixtures/lehrplanplus-f8-1.html` matches the snapshot already archived in `franzoesisch-gymnasium-7`. It applies across Gymnasium educational directions and specifies no hours per learning area.

The [coverage matrix](../franzoesisch-gymnasium-8/coverage.json) holds **52 rows** (`F1-01`–`F1-52`): every Kompetenzerwartung of learning areas 1 to 4 and every competence and topic block of learning area 5, extracted verbatim by script. `node scripts/check-curriculum.mjs` confirms **52 verbatim rows; 0 missing** and checks the SHA-256 hashes of the Grade 7 (`9689507d6375a3a02ac657a57733006bfeae0f6f56f7170b1e60b4b7e9871b13`) and Grade 9 (`636932fbe44a631f3b627bf1d4be472247b884c437585d55ad59607fbee6eed6`) neighbour snapshots for French as the first foreign language.

Nested grammar items remain attached to their three parent rows (`F1-21`, `F1-22`, `F1-23`). Rows whose full mastery requires real human interaction, natural audiovisual recordings, pronunciation feedback, sustained independent vocabulary work, word-processor spell-checking, or live current-event research are marked `supported`; the remaining rows are marked `implemented`.

Neighbouring grades: the Grade 8 lessons build on Grade 7 (passé composé vs. imparfait, partitives, indirect speech, comparison of adjectives) and strictly exclude Grade 9 (1. Fremdsprache) grammar (adverbial pronouns `y` and `en`, `futur simple`, `conditionnel`, and `si`-clauses), enforced by automated tests.

## Facts and sources

Every displayed link was fetched and its real HTML page title recorded in [`source-checks.json`](../franzoesisch-gymnasium-8/source-checks.json):

- `lp-f1`: LehrplanPLUS Französisch 8 (1. Fremdsprache), Gymnasium Bayern.
- `dfjw-sauzay` and `dfjw-voltaire`: DFJW pages for Brigitte-Sauzay (three months each way, grades 8–11) and Voltaire (six months each way, grades 8–10).
- `eu-parl` and `grandest`: European Union European Parliament profile (Strasbourg as seat of plenary sessions) and Région Grand Est official portal. (Note: `europarl.europa.eu` returned HTTP 403 and was omitted in favour of `european-union.europa.eu`, which returned HTTP 200 and its real German title.)
- `quebec-bayern` and `quebec-geo`: Gouvernement du Québec representation in Munich (Bavaria–Québec partnership since 1989) and territory geography (approx. 1.7 million km², over twenty times Bavaria).
- `fete-musique`, `letour`, and `rolandgarros`: official cultural and sporting event sites (21 June Fête de la musique, July Tour de France, May/June Roland-Garros).

All dialogues, departure boards, charts and newspaper templates are original practice materials. The current-events lesson provides only a structural model and instructs learners to research real events in verified sources without inventing figures.

## ZAM cell

`zam-academy:franzoesisch-gymnasium-8` contains **41 atoms** (one per lesson) and **123 cards** (one `tier1_fast` binary-choice check and two `tier2_synthesis` cards per atom). All 164 ULIDs are generated once and pinned in `tests/fixtures/public-contract.json`. Every atom cites its lesson anchor (`https://academy.zam-os.org/franzoesisch-gymnasium-8/#lesson=<id>`), its stage, and its Grade 8 curriculum areas without a Realschule track.

`scripts/validate-cell.mjs` installs the cell using `zam-core` 0.54.0 in disposable libraries: installation creates no cards, 123 cards enrol cleanly, repeated installation and enrolment preserve existing recall records, and alongside the legacy Grade 8 cell all 127 cards remain active in both install orders.

## Legacy cards: proposal only

`zam-os/zam` at commit [`c92f4e38`](https://github.com/zam-os/zam/commit/c92f4e383385ee487cd8b30f73b3bf3cb27b0860) holds one Grade 8 French cell, `de-by:gymnasium-8-franzoesisch-imparfait-passe-compose-objektpronomen`, with four items and no language-sequence track. Its snapshot is stored byte-exact (SHA-256 `3869a6487c2714f7839d46536eea39115c58779ff8607e063fd4f5eb3972c84c`). [`replaces-de-by.json`](../franzoesisch-gymnasium-8/replaces-de-by.json) is `proposal-only` with `approved: null`:

| Old item | Category | Proposal | Reason |
| --- | --- | --- | --- |
| `…J01` imparfait formation | C | keep active | Already moved by the approved mapping of `franzoesisch-gymnasium-7` to `f7-1-imparfait-check`. One history never moves twice. |
| `…J02` imparfait vs passé composé composite with translation | C | keep active | Grade 8 (1. FS) revises the past tenses around the `plus-que-parfait`; no card here preserves the whole composite prompt. |
| `…J03` adverbial pronoun `y` | C | keep active | Grade 9 content in the first-language curriculum (`pronoms adverbiaux « y » / « en »`). |
| `…J04` object pronouns, `y`/`en` and `futur simple` | C | keep active | `y`/`en` and the `futur simple` are Grade 9 content in the first-language curriculum. |

Summary: **A 0, B 0, C 4**. The cell therefore declares no `replaces` and no `retired_items`.

Open question for Thomas:

- Should `…J02` remain active (`C`, `keep-active`) in the legacy cell or receive a dedicated category-B successor in `franzoesisch-gymnasium-8` (or `franzoesisch-2fs-gymnasium-8`)?

## Checks

Verified in `franzoesisch-gymnasium-8` via `npm ci && npx tsc --noEmit && npm test && npm run build && npm run package:zip`, root registry/catalog/cell validation against `zam-core@0.54.0`, and `node scripts/verify-browser.mjs` in headless Chrome (light and dark themes, 375/720/1280 px viewports, all 41 lessons × 2 levels, all 123 workshop goals, maps, timelines, listening fallback, cross-tab reset, and zero external requests).
