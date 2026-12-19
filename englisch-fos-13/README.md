# English 13 Fachoberschule (Bavaria)

Offline-capable learning package for English in grade 13 at a Bavarian
Fachoberschule. One LehrplanPLUS plan, valid from the 2019/20 school year,
serves all Ausbildungsrichtungen. The package has 42 lessons and 84 linked
ZAM cards.

The six stages cover complex authentic listening, reading of non-fiction and
literary texts, fluent speaking and debating, extended argumentative and
genre-based writing, oral and written mediation (EN–DE and DE–EN); elaborate
vocabulary, complex grammar, intonation and emotionally marked language;
intercultural empathy and perspective comparison; text and media competence
with multiperspective argumentation and research; academic study methods,
source provenance and presentation; and social challenges (demographic change,
gender issues, inequality, values, science and ethics), globalisation
(international relations, conflicts, terrorism, migration), language and
communication (power, manipulation, language change), full-length literature,
and current events across Anglophone cultures.

## Run

```sh
npm ci
npm run dev
npm run package:zip
```

The dev server uses port 5425. Progress and optional drafts stay in this browser;
the reset button deletes both. The app never sends learner text or records speech.
Listening uses an installed local voice or the accessible transcript.

## Verify

```sh
npm run typecheck
npm test
npm run build
node scripts/verify-browser.mjs
npm run package:zip
ZAM_CORE=<file URL of zam-core's dist/index.js> node ../scripts/validate-cells.mjs englisch-fos-13
ZAM_CORE=<file URL of zam-core's dist/index.js> node scripts/validate-cell.mjs
```

See the [curriculum matrix](coverage.json), the [source-title checks](source-checks.json)
and the [curriculum note](../docs/englisch-fos-13-coverage.md). The cell declares
neither `replaces` nor `retired_items`, so there is no legacy mapping to approve.
