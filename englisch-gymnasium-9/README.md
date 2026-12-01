# English 9 Gymnasium (first foreign language)

An offline-capable learning package for the fifth year of English at a
Bavarian Gymnasium. It has 44 lessons and 88 ZAM cards. Each lesson combines
an interactive visual workshop with three goals, a quick check, two short
answers, and a guided task and a transfer task with a model answer and
comparison criteria.

The seven stages cover listening, discussion, presentation and mediation; the
Grade 9 grammar (non-defining and comment clauses, would and used to, tense and
future overviews, participle clauses, -ing forms against infinitives, emphasis
and reported speech); Australia, the Commonwealth and New Zealand; school
systems, placements and applications; consumption, advertising, media and
argumentative writing; short stories, a short play, a poem and film; and
varieties, conversational phrases, linking, intonation and learning
strategies. A grammar reference links to the lessons. Three original listening
scripts (Australian, New Zealand and British settings) work with an already
installed English voice or with a partner reading the transcript. Live
speaking, authentic recordings and films, class readers and independent
research extend this work in class.

## Run the app

```sh
npm ci
npm run dev
npm run package:zip
```

The dev server uses port 5322. The offline ZIP contains a self-contained HTML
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
ZAM_CORE=<file URL of zam-core's dist/index.js> node scripts/validate-migration.mjs
```

`verify-browser.mjs` uses the default macOS Chrome path or the path in
`CHROME_BIN`. It opens the built HTML, checks each lesson on both task levels
and every visual workshop across screen sizes and themes, and checks saved
progress and reset.

See the [curriculum matrix](coverage.json), [source-title checks](source-checks.json)
and [curriculum and legacy notes](../docs/englisch-gymnasium-9-coverage.md).
The [ZAM cell](cell.json) uses stable lesson deep links. The [legacy
mapping](replaces-de-by.json) was approved by Thomas on 2026-11-30: three
review histories move to equivalent cards, five legacy cards stay active.
Package version 0.0 awaits teacher review.
