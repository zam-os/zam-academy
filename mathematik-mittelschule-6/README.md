# Mathematics 6 Mittelschule

Bavarian Grade 6 mathematics, following the common LehrplanPLUS Fachlehrplan.
The app provides 35 lessons and its ZAM cell contains 70 cards: one
lasting rule and one worked transfer question per lesson. Learner text is German.

| Learning area | Topic | Lessons |
| --- | --- | ---: |
| 1 | Bruchzahlen | 13 |
| 2 | Rationale Zahlen | 4 |
| 3 | Geometrische Figuren, Körper und Lagebeziehungen | 7 |
| 4 | Flächeninhalt – Oberflächeninhalt von Quadern | 2 |
| 5 | Rauminhalt – Quader | 5 |
| 6 | Daten | 3 |
| 7 | Gleichungen und Formeln | 1 |

## Building the harbour in version 0.1

Each of the seven districts belongs to one learning area. Ida and Deniz guide
learners through five steps. Completing a lesson builds a house and adds a page
to the harbour atlas.

1. **Entdecken** changes a diagram twice. Tap the picture or use the button.
2. **Verstehen** gives three short explanations and a rule. The original worked
   example and formulas remain under „Alles noch einmal lesen“.
3. **Werkstatt** sets three goals for the interactive model. Handles, arrow
   keys, buttons and inputs offer different ways to change it. On narrow
   screens, scroll the drawing horizontally to keep its labels readable.
4. **Üben** starts with a quick check and three generated tasks with tips.
   Two optional transfer problems offer help after an incorrect answer.
5. **Zeigen** saves an optional explanation. Compare it with a sample, check
   two criteria and optionally change the model on the atlas page.

The three workshop goals, quick check and three guided tasks complete a lesson.
The two bonus tasks add lights to the house. The writing step is voluntary.

The [coverage matrix](coverage.json) maps 30 verbatim curriculum
clauses. Rows marked `supported` identify activities that still require
classroom work, including measuring, construction and presentation. The 2026-11-11
snapshot is preserved byte-for-byte in `tests/fixtures/curriculum.html`; its SHA-256
and every clause are checked by `npm run check:curriculum`. The curriculum
supplies no hour allocations. See the [curriculum and legacy audit](../docs/mathematik-mittelschule-5-6-coverage.md).

## Saved work

The key `mathe_ms6_academy_progress_v1` stays in use. The loader maps old
counts to solved places. All three former level 2 places still count towards
the task requirement. New bonus work only fills the first two bonus places.
Existing `#lesson=…&level=2` links open the lesson. Drafts, model settings
and progress stay in the local browser profile. On a shared computer, use
separate profiles or reset local progress before handing it over.

## Run and verify

```sh
npm ci
npm run dev                 # http://localhost:5229/mathematik-mittelschule-6/
npx tsc --noEmit
npm test
npm run build
npm run check:curriculum
npm run package:zip         # includes the production build
npm run verify:release
for part in studio positions lessons measure play drag; do
  BROWSER_QA_PART=$part node scripts/verify-browser.mjs || exit 1
done
```

The browser checks use a fresh Chrome profile. Set `CHROME_BIN` for a
different Chrome path. Use `BROWSER_QA_DIR` for screenshots and the report.
The `play` run exercises each order and submits wrong and correct answers.
The `drag` run uses mouse, emulated touch and keyboard input.

The single-file production build is `dist/index.html`. The offline archive is
`release/ZAM-Academy-Mathematik-6-Mittelschule-offline.zip`; extract it and open
the HTML file or a launcher. No server, account or network connection is needed
to learn. Progress and theme use independent browser keys for this grade.
External source links open only when selected; there are no media embeds or
background third-party requests.

Every card lives in [cell.json](cell.json), with its lesson URL as `source_link`.
The cell id is `zam-academy:mathematik-mittelschule-6`. Its lesson ids, random
ULIDs and item slugs are pinned in `tests/fixtures/public-contract.json`.
The [legacy inventory](replaces-de-by.json) has no history transfers or
retirements: no Grade 5–7 Mittelschule mathematics fixtures exist in the checked
ZAM source. Realschule and Gymnasium histories are not used as substitutes.

At the Academy root, validate all cells with the CI-pinned core:

```sh
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-cells.mjs mathematik-mittelschule-6
node --test scripts/*.test.mjs
node scripts/package-version.mjs check origin/main
```

The packages are registered for the existing Pages pipeline. Building them
locally does not publish them; publishing follows the repository's normal merge
and release process.
