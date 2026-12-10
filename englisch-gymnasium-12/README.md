# English 12/13 Gymnasium (Bavaria)

Offline-capable learning package for the two final years of English at a
Bavarian Gymnasium. LehrplanPLUS has one joint plan for grades 12 and 13 in two
variants, the grundlegendes and the erhöhtes Anforderungsniveau; the package
serves both and is registered for grade 12 and grade 13. It has 58 lessons and
116 linked ZAM cards.

The six stages cover communication (listening, reading, speaking, writing and
mediation), language (vocabulary, grammar, intonation, orthography),
intercultural competence, text and media analysis, methods, and the topic areas
of the two years (Ireland, Nigeria, cultural life, science and the environment,
ethnic groups, political systems, international relations, identities, religion
and values, media, Shakespeare, current events and literature). The level
selector on the learning path shows the 50 lessons of the grundlegendes
Anforderungsniveau or all 58 lessons of the erhöhtes Anforderungsniveau; a deep
link to an eA-only lesson switches the level. Progress of both levels is kept
when you switch.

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
ZAM_CORE=<file URL of zam-core's dist/index.js> node ../scripts/validate-cells.mjs englisch-gymnasium-12
```

See the [curriculum matrix](coverage.json), [source-title checks](source-checks.json),
[legacy mapping proposal](replaces-de-by.json) and
[curriculum and legacy note](../docs/englisch-gymnasium-12-coverage.md).
The mapping is a proposal (`status: "proposal-only"`, `approved: null`): the cell
declares no `replaces` and no `retired_items`, and the eight items of the two old
grade 12 and 13 cells stay active until Thomas decides otherwise.
