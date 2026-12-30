# Mathematics 6 for Bavarian Gymnasium

Nora and Tariq build a town along a river. Each of the 47 lessons adds a building and an entry in the learner’s illustrated atlas. The three districts follow the [official grade 6 curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/6/mathematik). All students follow the same route. The package has no track selector.

| District | Subject | Hours | Competences | Lessons |
| --- | --- | ---: | ---: | ---: |
| Zahlenufer | Rational numbers | 68 | 19 | 27 |
| Bauinsel | Area and volume | 24 | 9 | 12 |
| Datenkai | Percentages, data and charts | 20 | 5 | 8 |

## How a lesson works

1. **Entdecken** changes a drawing twice. Each change reveals a mathematical relationship.
2. **Verstehen** uses three short explanations and a rule. The original explanation, example and formulas remain available under *Alles noch einmal lesen*.
3. **Werkstatt** offers three challenges with a live model. Drag a handle, use its arrow keys or adjust the controls beside the model.
4. **Üben** starts with a quick check and three guided problems. Two voluntary transfer problems follow. Help on those appears after an incorrect answer.
5. **Zeigen** invites the learner to write a short explanation, compare it with a sample and check two criteria. The app does not grade the text.

The three workshop challenges, the quick check and all three guided tasks complete a lesson. The bonus adds a third star. The original storage key is `mathe_gy6_academy_progress_v1`. Old links with `&level=` still open their lesson. The migration keeps old completions and distinguishes previous level 2 results from new bonus work. Drafts stay in this browser.

[Curriculum evidence and screenshots](../docs/mathematik-gymnasium-6-coverage.md) describe the classroom activities and grade boundaries. The [cell](cell.json) keeps 47 atoms and 141 items. The [approved mapping](replaces-de-by.json) and [public contract](tests/fixtures/public-contract.json) remain in force.

## Local checks

Use `npm ci` and `npm run dev` to start the app at [localhost on port 5225](http://localhost:5225/mathematik-gymnasium-6/). Run the following in the package directory.

```sh
npx tsc --noEmit
npm test
npx vitest run tests/studio.test.ts --reporter=verbose --silent=false
npm run build
npm run package:zip
npm run verify:release
curl -fsSL --compressed -A 'Mozilla/5.0' https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/6/mathematik -o /tmp/mathematik-gy6.html
LIVE=/tmp/mathematik-gy6.html npm run check:curriculum
for part in play studio positions drag lessons measure
do
  BROWSER_QA_PART="$part" npm run verify:browser
done
```

Each browser run starts a fresh headless Chrome profile. For a comparison run `measure` again with `BROWSER_QA_BASELINE` pointing to a saved single-file build from before the upgrade.

At the repository root, set `ZAM_CORE` to the file URL of `dist/index.js` from the version of zam-core pinned in CI.

```sh
node --test scripts/*.test.mjs
node scripts/package-version.mjs check origin/main
node scripts/validate-cells.mjs mathematik-gymnasium-6
node mathematik-gymnasium-6/scripts/validate-migration.mjs
```
