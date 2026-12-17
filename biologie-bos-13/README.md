# Grade 13 Biology for the Bavarian Berufsoberschule

Choose **Agrarwirtschaft, Bio- und Umwelttechnologie (ABU)**, **Gesundheit (GH)** or **Sozialwesen (S)** to follow the learning areas for that track. The German-language course has 41 distinct lessons. Shared lessons count once in the combined view. The reference view and lesson navigation follow the selected track.

Each lesson combines a worked example, an interactive diagram with four points to explore, a quick check and a workshop. Learners can compare their written responses with a model answer and three assessment criteria. Level 1 provides guiding questions and level 2 introduces a new case. In 22 lessons learners can also vary model inputs, for example to compare the focal point with and without corrective lenses.

Progress and drafts stay in the current browser profile. On a shared account, use the reset button on the learning path to clear both. The [ZAM cell](cell.json) links two recall cards and one application card to each lesson.

See the [curriculum check and legacy inventory](../docs/biologie-bos-13-coverage.md) for the scope of each track and the activities that require classroom work.

## Development

Run these commands from this directory with Node.js 22 or later.

```sh
npm ci
npm run typecheck
npm test
npm run package:zip
node scripts/verify-browser.mjs
```

Run `npm run dev` for the local server on port 5424. The ZIP in `release/` contains a single HTML file and launchers for Windows, macOS and Linux. The browser check opens the built file offline. Set `CHROME_BIN` to specify Chrome and `BROWSER_QA_DIR` to keep screenshots.
