# Biologie 12 Fachoberschule

A German-language ZAM Academy training app for Bavarian Grade 12 Biology. Choose **Agrarwirtschaft, Bio- und Umwelttechnologie (ABU)**, **Gesundheit (GH)** or **Sozialwesen (S)** to see the lessons in that track's LehrplanPLUS order. The overview includes all 29 lessons and the reference view follows the selected track. Shared lessons use the same progress and anchor.

Each lesson combines explanations, a worked example, an interactive model with four views and three exploration goals, a quick check, a classification workshop and written practice. Level 1 provides guiding questions. Level 2 asks learners to transfer what they know to a new case. Learners can compare their own answer with a worked response and assess it against three criteria. Progress and drafts stay in the current browser and can be reset from the learning path.

The ZAM cell contains 87 cards, with two retrieval items and one transfer item per lesson. The cards link directly to their Academy lessons. [Curriculum coverage and legacy inventory](../docs/biologie-fos-12-coverage.md)

## Run and verify

```sh
npm ci
npm run typecheck
npm test
npm run dev
npm run package:zip
node scripts/verify-browser.mjs
```

The development server uses port 5399. The ZIP in `release/` contains the self-contained HTML and launchers for Windows, macOS and Linux. The HTML works directly from disk. Set `CHROME_BIN` if Chrome is installed at a different path and `BROWSER_QA_DIR` to retain browser screenshots.
