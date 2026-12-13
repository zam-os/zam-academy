# Biologie 13 Gymnasium

The offline German course follows the Bavarian [gA](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/biologie/grundlegend) and [eA](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/biologie/erhoeht) plans. Choose the level on the learning path. The gA view keeps eA extensions accessible in folded lists and excludes them from its completion count.

| Learning area | Shared | Additional eA | Models |
| --- | ---: | ---: | ---: |
| Inquiry, communication and evaluation | 5 | 0 | 0 |
| Neural information processing | 8 | 8 | 7 |
| Cellular metabolism | 12 | 7 | 5 |
| Ecology and biodiversity | 9 | 6 | 4 |

Each lesson has a four-part illustrated explorer, a worked example, a quick check, a classification workshop and two written tasks. Learners compare their guided explanation or transfer answer against a sample and three criteria. Completing a quiz, workshop and one written task counts as completing the lesson. Model exploration goals are independent. The reference view collects the key ideas.

## Parents and teachers

The app stores progress, the course level and drafts in the local browser profile. It does not grade or transmit written answers. On a shared account, use **Lokalen Fortschritt zurücksetzen** after the session to remove saved answers and progress. The note beside the writing field explains this to learners.

The [coverage matrix](coverage.json) distinguishes practice from classroom work. Experiments, fieldwork, equipment use, source research, presenting and discussion need teacher supervision or peers. Numerical models use illustrative assumptions. The section on depression explains mechanisms and supportive communication without providing personal assessments. Package version 0.0 awaits teacher review. No videos are included.

## Development and offline use

```sh
npm ci
npm run dev
# http://localhost:5391/biologie-gymnasium-13/
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/verify-browser.mjs
```

Set `CHROME_BIN` to the Chrome executable outside macOS. Set `BROWSER_QA_DIR` to save screenshots. Extract `release/ZAM-Academy-Biologie-13-Gymnasium-offline.zip` and open the HTML file directly. External references open only on request.

The [cell](cell.json) contains 55 atoms with two short checks and one synthesis each. The [approved mapping](replaces-de-by.json) transfers three histories on installation and leaves the other 13 items untouched. See the [curriculum and legacy comparison](../docs/biologie-gymnasium-13-coverage.md).
