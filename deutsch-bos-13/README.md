# German for grade 13 at the Bavarian Berufsoberschule

A shift ends. A colleague slides a pen back across the desk. Is she holding up the team or pointing out unfinished work? In **Wer hat die Schicht gerettet?** learners switch between three perspectives, rewrite the scene and compare their judgement with the way Gregor is heard in Kafka’s *Die Verwandlung*.

This is one of 26 workshops for all specialisations. Each includes material, a worked example, an interactive diagram with three variants, a quick check and two cases. Learners draft a guided response at level 1 and tackle a different problem at level 2. They compare each draft with a model and assess it against three criteria. The 52 ZAM cards link to the corresponding lessons.

## Teaching with the package

The [curriculum notes](../docs/deutsch-bos-13-coverage.md) trace both editions of LehrplanPLUS and identify activities that need a class. A partner can read aloud the two folded listening texts. Allow time for complete readings of Lessing and Kafka, discussion, a writing conference and production of a short film. The AI examples are simulated.

For learners, teachers and families, drafts and progress stay in the local browser profile. Anyone sharing the profile should use **Lokalen Fortschritt zurücksetzen** and confirm deletion after the session. Learners may invent or anonymise workplace experiences. The app does not send their drafts for assessment.

## Local use

Run the following commands in this directory. The development server uses port 5422.

```sh
npm ci
npm run dev
```

To verify the curriculum, tests and offline release, run the following commands.

```sh
npm run check:curriculum
npx tsc --noEmit
npm test
npm run build
npm run package:zip
npm run test:browser
```

The browser check uses Chrome. Set `CHROME_BIN` to override the macOS default and `BROWSER_QA_DIR` to choose an output directory. Open `dist/index.html` directly or extract `release/ZAM-Academy-Deutsch-BOS-13-offline.zip`. Only links to external sources require an internet connection.

Version 0.0 awaits teacher review.
