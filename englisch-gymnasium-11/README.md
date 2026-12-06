# English 11 Gymnasium (Bavaria)

Offline-capable learning package for the seventh year of English at a Bavarian
Gymnasium. One LehrplanPLUS plan serves both language sequences. The package has
46 lessons and 93 linked ZAM cards.

The eight stages cover advanced listening, reading, discussion, presentation,
writing and mediation; gerunds, participles, aspect, relative clauses, emphasis
and prosody; the British Empire and postcolonial developments in Canada, India
and South Africa, including the 2020 Black Lives Matter protests; world cities;
industrialisation, globalisation, digitalisation and World Englishes; text and
film analysis; the compulsory future-visions sequence; and methods for learning,
note making and source checking.

## Run

```sh
npm ci
npm run dev
npm run package:zip
```

The dev server uses port 5360. Progress and optional drafts stay in this browser;
the reset button deletes both. The app never sends learner text or records speech.
Listening uses an installed local voice or the accessible transcript.

## Verify

```sh
npm run typecheck
npm test
npm run build
node scripts/verify-browser.mjs
npm run package:zip
ZAM_CORE=<file URL of zam-core's dist/index.js> node ../scripts/validate-cells.mjs englisch-gymnasium-11
```

See the [curriculum matrix](coverage.json), [source-title checks](source-checks.json),
[proposal-only legacy mapping](replaces-de-by.json) and
[curriculum and legacy note](../docs/englisch-gymnasium-11-coverage.md).
The first publication declares neither `replaces` nor `retired_items`; any later
history transfer requires Thomas’s explicit approval.
