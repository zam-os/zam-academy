# German for grade 13 at the Bavarian Fachoberschule

The 25 workshops share one path for all specialisations. A hearing about access to public services introduces the distinction between observation and interpretation. Learners then apply that distinction to literature, film, data, persuasive writing and language criticism.

Each workshop starts with material to investigate. The two listening texts stay folded for a partner to read aloud. A worked example, an interactive diagram, a quick check and two decisions prepare learners to write. Level 1 guides the analysis. Level 2 changes the audience or the problem. Each level has its own draft, sample response and three criteria for self-assessment. The 50 study cards link directly to the workshops.

## Classroom use

The [curriculum notes](../docs/deutsch-fos-13-coverage.md) distinguish practice in the app from work with others. Schedule time to read Lessing’s *Nathan der Weise* and Kafka’s *Die Verwandlung* in full. Bring additional nineteenth- and twenty-first-century readings. The film workshop includes a storyboard for a group production. The AI examples are simulations.

For teachers and families, drafts and progress stay in the local browser profile. On a shared account, use **Lokalen Fortschritt zurücksetzen** and confirm deletion after the session. Texts are self-assessed. The app sends no drafts for evaluation.

## Development and verification

Run the following commands in this directory.

```sh
npm ci
npm run dev
```

The development server uses port 5418. To check the content, build the standalone page and test the offline release, run the following commands.

```sh
npx tsc --noEmit
npm test
npm run check:curriculum
npm run build
npm run package:zip
npm run test:browser
```

Set `CHROME_BIN` if Chrome is outside the default macOS location. Set `BROWSER_QA_DIR` to choose where to save screenshots and the report. Open `dist/index.html` directly or extract `release/ZAM-Academy-Deutsch-FOS-13-offline.zip`. Only the optional reading links need a connection.

Version 0.0 is ready for publication with teacher review pending.
