# English 10 Gymnasium (Bavaria)

An offline-capable learning package for the sixth year of English at a
Bavarian Gymnasium. One Fachlehrplan serves both language sequences
(1. und 2. Fremdsprache), so this single package covers both. It has 45
lessons and 92 ZAM cards. Each lesson combines an interactive visual workshop
with three goals, a quick check, two short answers, and a guided task and a
transfer task with a model answer and comparison criteria.

The eight stages cover listening, discussion, presentation and mediation; the
Grade 10 grammar revision (tense sequence, future forms, passive, conditionals,
reported speech, adjective/adverb); Scotland (geography, history, parliament,
society); African Americans in the USA (slavery and the Civil War, the Civil
Rights Movement, King and Malcolm X, speech analysis, the American Dream, the
situation today); youth culture and music (Black Music, Punk Rock, varieties and
register); texts, news and media; literature (a novel project, short forms,
literary tools, poem and song, drama); and vocabulary, pronunciation, learning
strategies and source checking. A grammar reference links to the lessons. One
original listening script (a Scotland podcast) works with an already installed
English voice or with a partner reading the transcript. Live speaking, authentic
recordings and films, a class novel and independent research extend this work in
class.

## Run the app

```sh
npm ci
npm run dev
npm run package:zip
```

The dev server uses port 5336. The offline ZIP contains a self-contained HTML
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
ZAM_CORE=<file URL of zam-core's dist/index.js> node ../scripts/validate-cells.mjs englisch-gymnasium-10
ZAM_CORE=<file URL of zam-core's dist/index.js> node scripts/validate-migration.mjs
```

`verify-browser.mjs` uses the default macOS Chrome path or the path in
`CHROME_BIN`. It opens the built HTML, checks each lesson on both task levels
and every visual workshop across screen sizes and themes, and checks saved
progress and reset.

See the [curriculum matrix](coverage.json), [source-title checks](source-checks.json)
and [curriculum and legacy notes](../docs/englisch-gymnasium-10-coverage.md).
The [ZAM cell](cell.json) uses stable lesson deep links. The [legacy
mapping](replaces-de-by.json) was approved by Thomas on 2026-12-04: four review
histories move to their successors (Grade 10 J01/J02/J04 and neighbouring
Grade 8 J03), four legacy cards stay active and nothing is retired. Package
version 0.0 awaits teacher review.