# Grade 9 Gymnasium French as the first foreign language

The package [`franzoesisch-gymnasium-9`](../franzoesisch-gymnasium-9/) fills the atlas slot `franzoesisch`, Grade 9, Gymnasium (fifth year of French). It continues [Grade 8](../franzoesisch-gymnasium-8/) and stays separated by track from [French 9 as the second foreign language](franzoesisch-2fs-gymnasium-9-coverage.md).

## Curriculum

The [Fachlehrplan Französisch 9 (1. Fremdsprache)](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/franzoesisch/1-fremdsprache) was fetched live on 4 December 2026 (SHA-256 `636932fbe44a631f3b627bf1d4be472247b884c437585d55ad59607fbee6eed6`) and saved at [`franzoesisch-gymnasium-9/tests/fixtures/lehrplanplus-f9-1.html`](../franzoesisch-gymnasium-9/tests/fixtures/lehrplanplus-f9-1.html). It applies across Gymnasium educational directions and specifies no hours per learning area.

Two neighbouring Fachlehrplan snapshots are archived and verified alongside it:

- Grade 8 (1. Fremdsprache): [`lehrplanplus-f8-1.html`](../franzoesisch-gymnasium-9/tests/fixtures/lehrplanplus-f8-1.html) (SHA-256 `916bbab75874765cdac6f09a276ff58e2d2c8bcf1d95b04c2f856f0daf70b143`).
- Grade 10 (1./2. Fremdsprache): [`lehrplanplus-f10-12.html`](../franzoesisch-gymnasium-9/tests/fixtures/lehrplanplus-f10-12.html), fetched live on 4 December 2026 (SHA-256 `1ba49289e12aef837c88cf7462b1f32c235fd535ee83b8296dd171af2ab3343a`).

The [coverage matrix](../franzoesisch-gymnasium-9/coverage.json) holds **53 rows** (`F1-01`–`F1-53`) across all 12 learning-area headings (`F9 1.1` through `F9 5`), extracted verbatim from the fetched curriculum HTML: **26 `implemented`** and **27 `supported`**. Rows requiring real audiovisual comprehension, live speaking/interaction, oral mediation, spontaneous role play, creative video/audio production, bilingual-dictionary lookup habits, or live research are marked `supported` with explicit scope limits in `evidence`. `node franzoesisch-gymnasium-9/scripts/check-curriculum.mjs` verifies **53 verbatim rows; 0 missing** and confirms all five archived curriculum and legacy cell SHA-256 hashes.

Neighbouring grades: Grade 9 builds on Grade 8 (`plus-que-parfait`, `imparfait` vs. `passé composé`, direct/indirect object pronouns, Québec/regional French) and strictly excludes Grade 10 grammar (`subjonctif`, `voix passive`, `passé simple`, `discours indirect au passé`, `ne … ni … ni` / `aucun`, `craindre` / `se plaindre`), checked automatically in `tests/content.test.ts`.

## Facts and sources

Every displayed link was fetched live on 4 December 2026 and its real HTML `<title>` and SHA-256 recorded in [`source-checks.json`](../franzoesisch-gymnasium-9/source-checks.json), and every source is cited by at least one lesson:

- `lp-f1`: LehrplanPLUS Französisch 9 (1. Fremdsprache), Gymnasium Bayern.
- `dfjw-prog` and `dfjw-histoire`: DFJW programme portal (`Programme | DFJW`) and institutional history (`Die Geschichte des Deutsch-Französischen Jugendwerks | DFJW`).
- `suisse-ch` and `suisse-bfs`: Swiss Confederation portal (`ch.ch`) and Federal Statistical Office languages portal (`Langues | Portail Statistique Suisse`).
- `versailles-histoire`, `chambord`, `chenonceau`: official heritage pages (`Château de Versailles`, `Château de Chambord`, `Château de Chenonceau`).
- `eu-fr`, `fete-musique`, `letour`: European Union France country profile, French Ministry of Culture (`Fête de la musique`), and official Tour de France site.

All dialogues, survey figures (a 40-pupil survey in Stage 3), career/brokerage texts, and press templates are original practice materials. The current-events lesson (`f9-1-actualite-sources`) provides only structural criteria and instructs learners to research real topics in verified sources without inventing facts or numbers.

## ZAM cell

`zam-academy:franzoesisch-gymnasium-9` (`version: "2026.12.2"`) contains **36 atoms** (one per lesson across six stages) and **108 cards** (one `tier1_fast` binary choice and two `tier2_synthesis` items per atom). All 144 ULIDs are freshly generated and pinned in [`public-contract.json`](../franzoesisch-gymnasium-9/tests/fixtures/public-contract.json). Every atom cites its lesson anchor (`https://academy.zam-os.org/franzoesisch-gymnasium-9/#lesson=<id>`), its stage, and its Grade 9 Fachlehrplan codes (`f1-lb…`) without a Realschule track.

`franzoesisch-gymnasium-9/scripts/validate-cell.mjs` validates the cell against `zam-core` 0.54.0 in disposable libraries: installation creates zero cards before enrolment, all 108 cards enrol cleanly, and repeated installation and enrolment preserve existing recall records. `franzoesisch-gymnasium-9/scripts/validate-migration.mjs` checks the approved transfer: first install and upgrade from `2026.12.1` move the `…J03` history unchanged, the seven other legacy cards stay active, repeat installs change nothing, and a learner holding cards on both ids makes the install refuse and roll back.

## Legacy cards: approved mapping

`zam-os/zam` at commit [`d1fcaaa1`](https://github.com/zam-os/zam/commit/d1fcaaa1a391c7945f55c7808a6e68bd382706df) holds two relevant legacy `de-by` French cells whose byte-exact snapshots are stored in `franzoesisch-gymnasium-9/tests/fixtures/`:

1. `de-by:gymnasium-9-franzoesisch-subjonctif-conditionnel-hypothesensaetze` (SHA-256 `05c52885b0486b2d87e6ceb679591bffe3d96511a5d65ef14375cf15a9f19fd2`, 4 items)
2. Neighbouring `de-by:gymnasium-8-franzoesisch-imparfait-passe-compose-objektpronomen` (SHA-256 `3869a6487c2714f7839d46536eea39115c58779ff8607e063fd4f5eb3972c84c`, 4 items)

Thomas approved [`replaces-de-by.json`](../franzoesisch-gymnasium-9/replaces-de-by.json) on 2026-12-06 (`"approved": "2026-12-06"`). `cell.json` declares one `replaces` and no `retired_items`:

| Old item | Category | Approved action | Reason |
| --- | --- | --- | --- |
| Grade 9 `…J01` (`subjonctif présent` formation) | C | keep active | Grade 10 content in the current LehrplanPLUS (`F10 1.2 Grammatik`). No Grade 9 successor exists. |
| Grade 9 `…J02` (`subjonctif présent` triggers/stems) | C | keep active | Grade 10 content in LehrplanPLUS. No Grade 9 successor exists. |
| Grade 9 `…J03` (`si`-clause type II) | C | keep active | Already replaced by the approved mapping of `franzoesisch-2fs-gymnasium-9` (2026-12-02) to `f9-si-types-check`. One history never moves twice. |
| Grade 9 `…J04` (`conditionnel` & `si`-clauses I–III composite) | C | keep active | Multi-part composite card spanning several lessons (kept active in `franzoesisch-2fs-gymnasium-9`); no single card preserves the full prompt. |
| Grade 8 `…J01` (`imparfait` formation) | C | keep active | Already replaced by the approved mapping of `franzoesisch-gymnasium-7` (2026-11-23) to `f7-1-imparfait-check`. One history never moves twice. |
| Grade 8 `…J02` (`imparfait` vs. `passé composé`) | C | keep active | Grade 7/8 content (kept active in Grade 8); not a Grade 9 target. |
| Grade 8 `…J03` (adverbial pronoun `y`) | A | replace → `f9-1-pronom-y-check` | Same atomic retrieval (`y` for places / `à` + thing); adverbial `y` moves to Grade 9 in LehrplanPLUS (`1. FS`), and neither Grade 8 package claimed `…J03`. |
| Grade 8 `…J04` (object pronouns, `y`/`en`, `futur simple` composite) | C | keep active | Multi-part composite spanning Grade 7/8 object pronouns alongside Grade 9 `y`/`en` and `futur simple`; no single card preserves the whole prompt. |

Summary: **A 1 (approved), B 0, C 7 (`keep-active`)**.

Decided on 2026-12-06: the neighbouring Grade 8 card `01K8G8M0000000000000000J03` (`Pronom adverbial « y »`) transfers as Category A to `f9-1-pronom-y-check`. The Grade 9 composite card `01K8G9M0000000000000000J04` stays active as Category C; it receives no Category B successor.

## Checks

Verified in [`franzoesisch-gymnasium-9`](../franzoesisch-gymnasium-9/) via `npm ci && npx tsc --noEmit && npm test && npm run build && npm run package:zip`, `node scripts/verify-browser.mjs` in headless Chrome (144 lesson/level/theme views across light & dark, 375/720/1280 px viewports, 108 workshop goals, interactive SVG maps/charts/timelines, persistent state & second-tab reset, zero runtime errors, zero external requests), `node scripts/validate-cell.mjs` and root `node scripts/validate-cells.mjs franzoesisch-gymnasium-9` against `zam-core@0.54.0`, `node --test scripts/*.test.mjs`, `node scripts/package-version.mjs check origin/main`, and `node scripts/build-catalog.mjs`.
