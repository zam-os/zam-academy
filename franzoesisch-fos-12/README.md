# Grade 12 French · Bavarian Fachoberschule

The learning map offers four course paths. Select **Französisch (AHR)**,
**Grundkurs**, **Aufbaukurs** or **Französisch fortgeführt**. The map and
progress counter then show the lessons assigned to that course.

The 87 lessons combine worked French examples, workshops, scenario decisions
and guided and transfer writing tasks. Four exercises have offline speech
and transcripts. The Academy cell has 87 atoms and 174 cards, each linked
to its lesson. Drafts and progress stay in the current browser profile,
when local storage is available. The reset button clears both.

## Run locally

```sh
npm ci
npm run dev
npm test
npm run package:zip
npm run test:browser
```

The development server uses port 5408. `npm run package:zip` produces
`release/ZAM-Academy-Franzoesisch-12-offline.zip`, with a self-contained HTML
file and starters for Windows, macOS and Linux. Browser verification uses
Chrome. Set `CHROME_BIN` if Chrome is outside the default macOS path.

The [coverage notes](../docs/franzoesisch-fos-12-coverage.md) explain the
four Bavarian curricula, the lesson counts and the classroom activities
the app supports.
