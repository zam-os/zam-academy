# Chemistry 13 for the Bavarian Berufsoberschule

Choose Technik (27 lessons) or Agrarwirtschaft, Bio- und Umwelttechnologie
(36 lessons) on the learning path. The four stages cover scientific methods,
biomolecules, polymers and delocalised electrons. The ABU path includes
fructose, soaps and detergents, emulsions, bioplastics and silicones.

In the aromatic substitution lab, select a ring carbon and switch between
toluene and nitrobenzene. The diagram marks the selected carbon and its
symmetry partner. Compare which positions are favoured and explain the
difference using the stability of the intermediate.

To finish a lesson, answer the quick check, reach three lab goals and solve
three tasks on each level. The second level includes decisions that require
a separate justification. Progress stays in this browser. The reference
tables and [72 practice cards](cell.json) link to individual lessons.

See the [curriculum record](../docs/chemie-bos-13-coverage.md) for the
source checks, work that requires supervision and review history policy.
Version 0.0 awaits teacher review.

## Development

Run from this directory. The dev server uses
[port 5427](http://localhost:5427/chemie-bos-13/).

```sh
npm ci
npm run dev
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/check-curriculum.mjs
node scripts/verify-release.mjs
```

Open `dist/index.html` directly or extract
`release/ZAM-Academy-Chemie-13-BOS-offline.zip` and use the launcher for
your operating system.
