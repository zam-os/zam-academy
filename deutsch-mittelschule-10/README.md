# Deutsch 10 Mittelschule

An offline-capable German workshop for the Bavarian Mittlere-Reife-Klasse
(M10). Forty-one lessons cover the four learning areas of the LehrplanPLUS and
prepare for the Mittlerer Schulabschluss.

| Learning area | Lessons | Examples |
| --- | ---: | --- |
| Speaking and listening | 9 | A podcast and a radio play with audio and transcripts, voice and body language, a presentation plan, a job interview, a debate, moderation, a learning review and a scene adaptation |
| Reading and media | 13 | Text patterns and a chart with two reference values, background knowledge, poetry from Sturm und Drang to the present, a novella, a dramatic scene, a comparison of stagings, a review, text functions and media checks |
| Writing | 10 | Layout and forms, quotations, planning and summarising, creative writing, an argumentative essay, a leading article and a gloss, rhetorical figures, a text comparison, a business letter and an application, feedback and revision |
| Language | 9 | Specialist languages, multilingualism and language history, media language, word formation and inflection, indirect speech, sentence constituents, nominalisation, spelling strategies and error training |

Each lesson has a quick check, two case decisions and distinct application and
transfer tasks. Learners compare their own work with a model and a three-point
rubric. Drafts and progress stay in the local browser under
`deutsch_ms10_progress_v1`. On a shared browser account, learners can clear
both using the reset button.

The audio, texts and datasets are original practice examples. The two
recordings were generated locally with the installed operating-system voices
(Apple Anna, Reed, Shelley and Grandpa) and synthesised sound effects;
[src/audio/provenance.json](src/audio/provenance.json) records their hashes.
The audio ships inside the single-file build. The app links to additional
sources on request.

The only quotations from published works are the first four lines of Goethe's
"Willkommen und Abschied" (first print 1775) and the first stanza of Heine's
"Die Lorelei" in the 1827 "Buch der Lieder" version. Both are public domain and were checked against
Wikisource.

The [coverage and inventory review](../docs/deutsch-mittelschule-10-coverage.md)
lists the work that still belongs in class, such as a complete literary work,
live discussion, real presentations, independent research, media production in
software and portfolio feedback.

## Develop and verify

```sh
npm ci
npm run typecheck
npm test
node scripts/check-curriculum.mjs
npm run package:zip
```

Open `dist/index.html` directly or run `npm run dev` on port 5350.
The ZIP contains the single HTML file and launchers for Windows, macOS and Linux.
The ZAM cell holds 82 practice cards and links each card to its lesson.
