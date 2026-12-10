# English 12 Fachoberschule (Bavaria)

Offline-capable learning package for English in grade 12 at a Bavarian
Fachoberschule. One LehrplanPLUS plan, valid from the 2018/19 school year,
serves all Ausbildungsrichtungen. The package has 39 lessons and 78 linked
ZAM cards.

The six stages cover complex authentic listening, reading, speaking,
discussion, writing and mediation; differentiated vocabulary, grammar,
pronunciation and intonation; intercultural encounters and perspectives; text
and media work with longer argumentation and research; learning methods, source
checking and presentation; and society and media, pluralism, deviant behaviour,
technology and structural change in working life, and current events.

## Run

```sh
npm ci
npm run dev
npm run package:zip
```

The dev server uses port 5375. Progress and optional drafts stay in this browser;
the reset button deletes both. The app never sends learner text or records speech.
Listening uses an installed local voice or the accessible transcript.

## Verify

```sh
npm run typecheck
npm test
npm run build
node scripts/verify-browser.mjs
npm run package:zip
ZAM_CORE=<file URL of zam-core's dist/index.js> node ../scripts/validate-cells.mjs englisch-fos-12
ZAM_CORE=<file URL of zam-core's dist/index.js> node scripts/validate-cell.mjs
```

See the [curriculum matrix](coverage.json), the [source-title checks](source-checks.json)
and the [curriculum note](../docs/englisch-fos-12-coverage.md). The cell declares
neither `replaces` nor `retired_items`, so there is no legacy mapping to approve.
