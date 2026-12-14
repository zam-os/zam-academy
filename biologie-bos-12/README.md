# Grade 12 Biology for the Bavarian Berufsoberschule

A German-language ZAM Academy package for **Agrarwirtschaft, Bio- und Umwelttechnologie (ABU)**, **Gesundheit (GH)** and **Sozialwesen (S)**. Select a track to work through its official learning areas in order. The combined view contains 41 distinct lessons, and the course glossary follows the selected track.

Each lesson combines a worked example, an interactive model with four views, a quick check, a workshop and written practice. The first exercise uses guiding questions. The second applies the material to a new case and includes a worked response and three criteria for self-assessment. Progress and drafts stay in the current browser and can be reset from the learning path.

The ZAM cell includes 123 cards. Each lesson has two retrieval cards and one transfer card, all linking to the lesson. [Curriculum coverage and legacy inventory](../docs/biologie-bos-12-coverage.md)

## Run and verify

```sh
npm ci
npm run typecheck
npm test
npm run dev
npm run package:zip
node scripts/verify-browser.mjs
```

The development server uses port 5402. The offline ZIP in `release/` contains the self-contained HTML and launchers for Windows, macOS and Linux. Set `CHROME_BIN` to find a custom Chrome installation or `BROWSER_QA_DIR` to retain browser screenshots.
