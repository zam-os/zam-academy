# German 9 Mittelschule

An offline-capable German workshop for the Bavarian Regelklasse (R9) and
Mittlere-Reife-Klasse (M9). Thirty-five lessons cover four learning areas. Each
track has 33 lessons, including two that are specific to its curriculum.

| Learning area | Examples |
| --- | --- |
| Speaking and listening | A workshop discussion and a short radio play with audio and transcripts, a moderation plan, feedback and scene adaptation |
| Reading, literature and media | A chart with two units of comparison, a short story with line references, literary forms, source comparison and a storyboard reveal |
| Writing | Forms, citation, summary and excerption, argument, journalistic forms, technical and application texts, and revision |
| Language use | Register, word formation, sentence constituents, reported speech, spelling strategies and punctuation |

Each lesson has two case decisions and distinct application and transfer
tasks. Learners compare their own work with a model and a three-point rubric.
Drafts and progress stay in the local browser. On a shared browser account,
learners can clear both using the reset button.

The audio, texts and datasets are original practice examples. The two
recordings use [Thorsten-Voice Piper CC0](https://huggingface.co/Thorsten-Voice/Piper-Thorsten-CC0),
the German voice by Thorsten Müller, with synthesized sound effects for the
radio play. The audio ships inside the single-file build. The app links to
additional sources on request.

The [coverage and inventory review](../docs/deutsch-mittelschule-9-coverage.md)
lists the work that still belongs in class, such as a complete youth novel,
live discussion, actual research and portfolio feedback.

## Develop and verify

```sh
npm ci
npm run typecheck
npm test
node scripts/check-curriculum.mjs
npm run package:zip
```

Open `dist/index.html` directly or run `npm run dev` on port 5334.
The ZIP contains the single HTML file and launchers for Windows, macOS and Linux.
The ZAM cell holds 70 practice cards and links each card to its lesson.
