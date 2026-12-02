# Französisch 9 Gymnasium — curriculum check and legacy-card inventory

Package: `franzoesisch-2fs-gymnasium-9` (Französisch, Gymnasium grade 9, 2. Fremdsprache, inferred Lernjahr 4).

## Curriculum check

- Official source fetched live on 2026-12-01: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/franzoesisch/2-fremdsprache (SHA-256 `8d89c7bcab532f77294ad1c2e6e835b78a9ce7a689130054ce8779bd68be0a91`, saved as `franzoesisch-2fs-gymnasium-9/tests/fixtures/lehrplanplus-f9.html`).
- Neighbour grade 10 fetched live on 2026-12-01: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/franzoesisch/1-2-fremdsprache (SHA-256 `1ba49289e12aef837c88cf7462b1f32c235fd535ee83b8296dd171af2ab3343a`). Grade 10 introduces subjonctif, discours indirect au passé, voix passive and receptive passé simple; these are excluded from grade 9.
- `franzoesisch-2fs-gymnasium-9/coverage.json` holds 48 rows (F9-01 to F9-48). Verbatim check on 2026-12-01: 48 rows, 0 not found (whitespace-normalised search in the stripped page text; `scripts/check-curriculum.mjs` re-runs this in `npm test`).
- The official page specifies no hours per learning area (`hours: null`).
- Expectations that cannot happen fully in an app (natural-speed listening/viewing, live speaking and discussion, real-time mediation, pronunciation judgement, real intercultural encounters, audio/video production, self-evaluation and current-event research) are marked `supported`, never `implemented`.

## Lessons

Six stages with four lessons each (24 total): Ton avenir; Si … alors; Kurz und klar; Ton avis compte; France et Suisse; Textes et médias. Four new grammar targets are taught: futur simple with irregular stems, conditionnel présent/passé with si clauses I–III, pronoms adverbiaux y/en, and déterminants et pronoms indéfinis (chaque, chacun/e, plusieurs, quelques, tout). No teacher videos are included.

## Legacy-card inventory (proposal-only)

One legacy cell exists in zam-os/zam: `de-by:gymnasium-9-franzoesisch-subjonctif-conditionnel-hypothesensaetze` (version 2026.08.1, SHA-256 `05c52885b0486b2d87e6ceb679591bffe3d96511a5d65ef14375cf15a9f19fd2`, source commit `e6a235f75fe87b9d57af38bd61011027b891492c`) with four items:

| Item | Content | Proposed handling |
| --- | --- | --- |
| J01 | Subjonctif trigger expressions | keep-active — subjonctif is a grade 10 target, no grade 9 successor claimed |
| J02 | Subjonctif systematics | keep-active — grade 10 content, no successor claimed |
| J03 | Si clause type II | **A — replace** by `f9-si-types-check` (approved by Thomas on 2026-12-02) |
| J04 | Conditionnel and si types I–III | keep-active — multi-part card spanning grade 9/10 content, no single successor (approved 2026-12-02) |

`franzoesisch-2fs-gymnasium-9/replaces-de-by.json` records this mapping as approved on 2026-12-02 (Thomas, in the Muse session on PR #251: "Die Kartenübernahme ist genehmigt."). The cell declares `replaces` only for J03 (successor `f9-si-types-check`) and no `retired_items`; J01, J02 and J04 stay active and no other review history moves. `scripts/validate-migration.mjs` proves the transfer. Neighbouring French cells for grades 7, 8, 10 and 11 were inventoried only and are not part of this mapping.
