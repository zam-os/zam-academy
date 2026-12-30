# Natur und Technik 6 Mittelschule

A German offline learning package for all learning areas of Bavarian
**Natur und Technik 6**. It contains 38 lessons across 8 thematic rooms in the
Grade 6 wing of the **Versuchslabor** learning world (with Nele, 12, and Tarek,
11), 38 reactive 800×400 SVG scenes (plus 4 bonus diagrams), 38 collectible
bench exhibits, and 114 recall items in `cell.json`. The subject is the
canonical combined subject `nt`.

| Official section | Lessons | Focus |
| --- | ---: | --- |
| LB 1 | 2 | Investigation, diagrams, source selection, safety and model limits |
| 2.1 | 11 | Water, particles, molecules, electrolysis, gas identification and hydropower |
| 2.2 | 5 | Aquatic organisms, microscopy/cells, fish, food webs and habitat protection |
| 2.3 | 4 | Forest substance cycles, photosynthesis, soil organisms and soil protection |
| LB 3 | 5 | Puberty/hygiene, reproductive organs, fertilisation, pregnancy/birth and contraception |
| 4.1 | 2 | Force effects, newtons and spring-force measurements |
| 4.2 | 4 | Work, levers, force converters and body-protecting tool choice |
| 4.3 | 5 | Uniform motion, distance/time graphs, stopping distance, inertia and traffic judgment |

`coverage.json` maps all 40 verbatim expectations: 26 implemented and 14
supported. Supported rows prepare and interpret practical work; actual
field identification, microscopy, experiments, measurements, group work and
tool handling remain in supervised class. This package does not replace them.

## Lesson structure (v0.1)

Every lesson follows five short steps (at most 120 words per screen, at most 40
before the first interaction, minimum 14 px typography even at 320 px width):

1. **Entdecken:** a reactive SVG scene that responds immediately to taps or controls.
2. **Verstehen:** three short concept cards plus the key rule (*Merksatz*). The
   complete original lesson text remains accessible under „Alles noch einmal lesen“.
3. **Werkstatt:** three varied interactive rounds per lesson (sorting/drag-and-drop
   with mouse, touch and keyboard, comparisons/choices, sequences, or parameter
   mixers — never dropdown-only forms).
4. **Üben:** a single row of 6 tasks — one quick check, three required tasks
   with a tip, and two voluntary harder bonus tasks without an upfront tip (help
   appears only after a wrong answer).
5. **Zeigen:** a free local writing desk with checklist and model answer, plus
   the former Level 2 transfer writing prompt as a voluntary „Extra-Text (freiwillig)“.

Health lessons use neutral schematics (BIÖG authoring references) and
fictional/general examples. Learners are never asked to record their body
development or sexual experiences. The contraception comparison explains condom
and pill mechanisms and protection limits; it provides no personal treatment or
dosing instructions. Written answers are local drafts, not medical advice.

## Progress and identity

A lesson is complete after solving all three workshop rounds, the quick check,
and the three required tasks with tip. Completion never depends on voluntary
bonus tasks or writing drafts.

Progress uses `nt_ms6_academy_progress_v1`, theme `nt_ms6_theme`. Cross-tab
saves preserve independent work via Web Locks + merge. Legacy v0.0 progress
remains valid: finished lessons stay finished, saved drafts remain intact, old
`&level=1|2` deep links open cleanly, and bonus answers never complete a
half-done legacy lesson. When `nt_ms6_academy_progress_v1` is absent and the
earlier `chemie_ms6_academy_progress_v1` key is present, the app copies the
local Chemistry draft once by its unchanged lesson ids. Resetting progress
clears both keys so old drafts are never revived. A clickable marker beside
every free-text field explains shared-device local storage; resetting progress
deletes all drafts as well. Storage restrictions fall back to session-only mode.

All 38 lesson ids, 38 atom ULIDs and 114 item ULIDs/slugs are frozen and pinned
by `tests/fixtures/public-contract.json`. `cell.json` (version `2026.11.2`),
`source-checks.json` and `replaces-de-by.json` (empty proposal-only mapping with
`approved: null`) remain unchanged; `coverage.json` keeps all 40 verbatim
expectations and status counts (26 implemented, 14 supported) with `evidence`
updated for v0.1. Cards live only in `cell.json` and link to their lesson under
`/nt-mittelschule-6/`.

## Publication and verification

Public preview registered in `academy.json`, the catalog, and the Pages build
at version `0.1` (`publication.json`). The version badge next to the Academy
link and the ZAM dialog state that teacher review and the separate
reviewed-video step remain open. No videos, external fonts, remote images,
accounts, new dependencies or third-party requests are included.

```sh
npm ci
npm run typecheck
NODE_OPTIONS=--no-experimental-webstorage npm test
npm run check:curriculum
npm run package:zip
npm run check:browser
npm run dev -- --host 127.0.0.1
```

The development port is 5250. The build is one self-contained
`dist/index.html`. The ZIP is
`release/ZAM-Academy-Natur-und-Technik-6-Mittelschule-offline.zip`; it includes
the identical HTML, Windows/macOS/Linux launchers and starter instructions.

The browser verifier (`scripts/verify-browser.mjs` + `scripts/audit-studio.mjs`)
uses native headless Chrome with a disposable profile:

- **positions:** checks that the start button, every lesson's first action
  (38/38), and every drag hint (42/42) fit above the fold at `1280×800`,
  `1366×650`, and `375×700`.
- **studio:** inspects all 3 268 rendered screens across `1280`, `768`, `641`,
  and `320` px in light and dark themes for word budgets (<= 120 words, <= 40
  before action), minimum font size (>= 14 px in UI and SVG labels at 320 px),
  clipped SVG labels, contrast (>= 4.5:1), German hyphenation, and horizontal
  overflow.
- **lessons:** verifies all 8 stage accents in light, explicit dark, and system
  dark modes; legacy `chemie_ms6` migration; `&level=2` deep link; leading
  newline preservation and reload persistence in `<textarea>`; mobile layout &
  ZAM dialog; mouse and touch drag-and-drop plus immediate tap after a wrong
  touch drop; and solves all 228 practice and bonus tasks once wrong and once
  right with zero runtime exceptions and zero external requests.

Screenshots and `report.json` are written to `/private/tmp/zam-nt6-browser`
(override via `BROWSER_QA_DIR`). No test dependency is added.

At the repository root, using the CI-pinned `zam-core@0.54.0` installed in a
scratch directory:

```sh
node --test scripts/*.test.mjs
node scripts/package-version.mjs check origin/main
node scripts/build-catalog.mjs
node scripts/run-package-checks.mjs app nt-mittelschule-6
ZAM_CORE=file:///absolute/scratch/node_modules/zam-core/dist/index.js node scripts/run-package-checks.mjs cells '["nt-mittelschule-6"]'
ZAM_CORE=file:///absolute/scratch/node_modules/zam-core/dist/index.js node nt-mittelschule-6/scripts/validate-cell.mjs
```

See [curriculum, identity and validation evidence](../docs/nt-mittelschule-6-coverage.md).
