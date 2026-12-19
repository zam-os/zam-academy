# Chemistry 13 for the Bavarian Fachoberschule

Choose Technik (T, 27 lessons) or Agrarwirtschaft, Bio- und Umwelttechnologie
(ABU, 36 lessons) on the learning path. Both paths cover scientific reasoning,
biomolecules, polymers and delocalised electrons. ABU adds fructose, surfactants,
modified biopolymers, polylactic acid and silicones.

Vary an enzyme pretreatment, compare the energy cost of reusable containers,
open and close a glucose ring, or test a polymer under load. In the other
workshops, predict an outcome and compare the reasoning across three cases.
Each lesson requires the quick check, three model goals and three correct tasks
on each of two levels. Progress stays in this browser. The reference tables
and the 72 [ZAM cards](cell.json) link back to individual lessons.

[Curriculum evidence and limits](../docs/chemie-fos-13-coverage.md) include
the supervised work that remains in class. Version 0.0 awaits teacher review.

## Development

Run these commands from this directory.

```sh
npm ci
npm run dev  # http://localhost:5420/chemie-fos-13/
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/check-curriculum.mjs
node scripts/verify-release.mjs
```

Open `dist/index.html` directly or extract
`release/ZAM-Academy-Chemie-13-FOS-offline.zip`. The app uses inline SVG and
runs without a server.
