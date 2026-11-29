# English 8 Gymnasium (first foreign language)

An offline-capable learning package for the fourth year of English at a
Bavarian Gymnasium. It has 35 lessons and 70 ZAM cards. Each lesson combines an
interactive visual workshop, a quick check, two short answers, and a guided
task and a transfer task with a model answer and comparison criteria.

The seven stages cover communication and mediation, grammar, intercultural
comparison, London and Canada, the foundation of the USA and westward
expansion, text and media, and learning strategies. A separate grammar
reference links directly to relevant lessons. Two original listening scripts
work with an already installed English voice or with a partner reading the
transcript. Speaking, authentic film and audio, extensive reading, and
independent research extend this work in class.

## Run the app

```sh
npm ci
npm run dev
npm run package:zip
```

The dev server uses port 5310. The offline ZIP contains a self-contained HTML
file and launchers for Windows, macOS and Linux. Progress and optional drafts
stay in this browser. The reset button clears both. The app never sends the
drafts or records speech.

## Verify

```sh
npm run typecheck
npm test
npm run build
node scripts/verify-browser.mjs
node scripts/verify-release.mjs
```

`verify-browser.mjs` uses the default macOS Chrome path or the path in
`CHROME_BIN`. It opens the built HTML, checks each task level and visual
workshop across screen sizes and themes, and checks saved progress and reset.

See the [curriculum matrix](coverage.json), [source-title checks](source-checks.json)
and [curriculum and legacy notes](../docs/englisch-gymnasium-8-coverage.md).
The [ZAM cell](cell.json) uses stable lesson deep links. The [legacy
inventory](replaces-de-by.json) records the approved decision to keep all four
Grade 8 legacy cards active. Package version 0.0 awaits teacher review.
