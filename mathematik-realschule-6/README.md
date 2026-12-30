# Mathematics 6 for Bavarian Realschule

Version 0.1 follows the common [LehrplanPLUS curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/6/mathematik) for all school tracks. Learners build a mountain town with Juna and Mika. Each of the 47 buildings represents a lesson. Completed buildings add the learner’s model to the town atlas. Open an atlas page to see the full drawing at a readable scale.

| District | Lessons | Curriculum statements |
| --- | ---: | ---: |
| Rational numbers | 19 | 10 |
| Reflection and symmetry | 6 | 5 |
| Areas of plane figures | 6 | 4 |
| Solid geometry | 4 | 2 |
| Expressions and equations | 7 | 7 |
| Direct proportion | 5 | 4 |

## A lesson

1. **Entdecken** changes the drawing twice. Captions describe the changes.
2. **Verstehen** explains the model in three short parts and a rule. The original explanation, examples and formulas can be opened again.
3. **Werkstatt** asks for three settings of the interactive model. Use the handles, arrow keys or controls alongside the drawing.
4. **Üben** starts with a quick check and three exercises with tips. Two optional transfer problems follow. Help on a bonus problem appears after an incorrect answer. At the last stop, repeated attempts at the first bonus can use either of the first two percentage generators.
5. **Zeigen** saves an optional explanation. Learners compare it to a sample using two criteria and can keep their own model.

The three workshop goals and the four required practice places finish a lesson. The bonus adds a separate star. The app keeps progress, text and drawings in the browser. The original storage key is `mathe_rs6_academy_progress_v1`. Links containing `level` still open their lesson. A previously finished level keeps its credit. The former third slot of level two is reserved for old evidence. New bonus answers cannot complete a partly finished old level.

[Coverage](coverage.json) links the 32 statements in the [source record](src/curriculum/source.json) to lessons. Constructing figures with a compass and straightedge takes place on paper. The app demonstrates the process. The [coverage report](../docs/mathematik-6-coverage.md) explains the grade boundary and includes screenshots. The 61 existing [video references](../docs/mathematik-6-lehrervideos.md) stay collapsed and load only when a learner chooses to visit a link.

## Cards and history

Each of the 47 atoms in [cell.json](cell.json) has two recall items and a transfer question with a sample answer. The [public fixture](tests/fixtures/public-contract.json) pins their identifiers. The [existing mapping](replaces-de-by.json) records the source commit, hashes and Thomas’s approval on 8 November 2026. Six category A successors inherit one history each. Ten category C items stay active. The cell version remains `2026.11.2`.

## Local checks

The development server uses port 5219. The build produces `dist/index.html` and the release script packages it as `release/ZAM-Academy-Mathematik-6-offline.zip`.

```sh
npm ci
npm run dev
```

Run these commands from the package directory to reproduce the checks. The curriculum check reads a locally saved copy of the official HTML page. The optional author check for the existing video links requests public metadata and the watch pages.

```sh
npx tsc --noEmit
npm test
npm run build
npm run package:zip
npm run verify:release
curl -fsSL --compressed -A 'Mozilla/5.0' https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/6/mathematik -o /tmp/mathematik-rs6.html
LIVE=/tmp/mathematik-rs6.html npm run check:curriculum
node scripts/verify-teacher-videos.mjs
npx vitest run tests/studio.test.ts --reporter=verbose --silent=false
```

The browser runner starts a fresh headless Chrome profile per invocation. It reports its output directory. Set `BROWSER_QA_BASELINE` to the absolute path of a previous single-file build for a second `measure` run.

```sh
for part in play studio positions drag lessons measure
do
  BROWSER_QA_PART="$part" node scripts/verify-browser.mjs
done
```

At the repository root, set `ZAM_CORE` to the file URL of `dist/index.js` from the CI-pinned zam-core package.

```sh
node --test scripts/*.test.mjs
node scripts/package-version.mjs check origin/main
node scripts/validate-cells.mjs mathematik-realschule-6
node mathematik-realschule-6/scripts/validate-migration.mjs
```
