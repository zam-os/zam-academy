# Chemie 13 · Gymnasium Bayern

The [basic course](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/chemie/grundlegend) contains 28 lessons. The [advanced course](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/chemie/erhoeht) includes these and 11 extensions. Use the course selector on the learning path. The two practice levels within each lesson control the scaffolding independently of the course.

Try the spectrum slider, compare strong and weak acid titrations, or change the composition of an acetate buffer. The comparison panels support keyboard selection and the animations respect reduced motion. The formula collection and the 82 [ZAM cards](cell.json) link back to the lessons. Learning progress stays in this browser.

[Curriculum evidence and legacy decisions](../docs/chemie-gymnasium-13-coverage.md) describe what still needs classroom work. Teacher acceptance is pending for version 0.0.

## Local development

Run these commands in this directory.

```sh
npm ci
npm run dev  # http://localhost:5385/chemie-gymnasium-13/
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/check-curriculum.mjs
node scripts/verify-release.mjs
```

Open `dist/index.html` directly or distribute the ZIP in `release/`. The app uses inline SVG and has no runtime dependency on a server.
