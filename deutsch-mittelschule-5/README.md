# German 5 — Bavarian Mittelschule

51 lessons in five steps, each with a picture that reacts, three workshop rounds and practice on two levels; 204 checked tasks on Level 1 and 157 on Level 2, 102 writing tasks and 102 ZAM cards. The common Fachlehrplan applies to Grade 5; there are no separate M-track bindings in this grade.

The app builds on the German Realschule Grade 5 shell, including its separate level drafts, explicit form submission, safe text rendering and cross-tab progress merging. Lesson explanations, cases and writing tasks follow the Mittelschule curriculum. Card text lives only in `cell.json`; the quick check reads its tier-1 item. Every lesson has one atom and two cards.

## How a lesson works

The start page is the newsroom of a school paper, the *Pausenpost*. Every lesson follows the same five steps: *Entdecken* (touch a picture), *Verstehen* (short pieces, one idea each), *Werkstatt* (three rounds), *Üben* (Level 1 with a tip, Level 2 as transfer) and *Zeigen* (an own text, compared with a model). Three stars stand for solved work only: the workshop, all Level 1 tasks, all Level 2 tasks. A later wrong click never takes an earned mark away.

| Folder | Content |
| --- | --- |
| `src/studio/content/` | the texts, rounds and tasks of all lessons, one file per room |
| `src/studio/scenes/` | the drawings, all made in this repository |
| `src/studio/engine.ts` | the rules of the rounds and tasks, without any page |
| `src/studio/lesson.ts`, `newsroom.ts` | the lesson page and the start page |

The [Grade 5 concept](../docs/plans/2026-12-24-grade-5-upgrade-concept.md) gives the reasons and the limits below.

```sh
npm ci
npm run dev          # http://localhost:5230/deutsch-mittelschule-5/
npm run typecheck
npm test
node scripts/check-curriculum.mjs
npm run package:zip
```

`dist/index.html` is self-contained. `release/ZAM-Academy-Deutsch-Mittelschule-5-offline.zip` contains the same HTML and Windows, macOS and Linux starters. Progress and drafts remain in localStorage under an app-specific key. No accounts or third-party requests are required. The bundled listening material uses a local computer voice and includes transcripts. External links open only after a click.

## Curriculum evidence and limits

The [official Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/5/deutsch) was fetched live on 2026-11-12. `tests/fixtures/curriculum.html` preserves its bytes; `coverage.json` records the SHA-256 and all 71 competence expectations verbatim. `scripts/check-curriculum.mjs` checks the hash and matches every expectation against the normalized source. The source assigns no separate hours to its Lernbereiche. Every row names actual lessons, evidence and additional practice.

The app prepares listening, conversations, talks, drama, whole-book reading, handwriting, document layout and research. These need real practice, additional material and feedback. Handwriting needs paper; formatted electronic documents need a text editor. The app does not grade free writing, speech or physical performance. A completed lesson records correct checks and a learner-confirmed model comparison, separately for each level. Teacher videos are a later authoring step under the package standard; none are added here.

## Existing cards

No Mittelschule German legacy cells for Grades 5–7 were found in zam-os/zam at `e6a235f75fe87b9d57af38bd61011027b891492c`. `replaces-de-by.json` records an empty proposal. The new cell has no `replaces` or `retired_items`, and no cross-school or primary-school history mapping is proposed.

Registration and Pages configuration are prepared in this branch. Publication requires merging through the normal repository workflow.

## Browser verification

Start a dedicated Chrome profile with remote debugging on port 9441 and `--allow-file-access-from-files`. For example, on macOS:

```sh
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --remote-debugging-port=9441 --user-data-dir=/tmp/zam-deutsch-browser --allow-file-access-from-files about:blank
```

In a second terminal, run `npm run test:browser` from this package. The script checks every lesson on both levels in light and dark themes, saves screenshots in a temporary folder, checks every step of every lesson against the limits of the concept (at most 120 words at once, at most 40 before the first action, no text below 14 px, also inside pictures, contrast 4.5:1, no sideways scrolling at 320 px), checks reference views and mobile layout, completes a lesson on both levels, reloads it and decodes the local listening audio. It resets only this app's progress in that dedicated profile; use a test profile, not a learner's browser. `CHROME_DEBUG_PORT` and `BROWSER_QA_DIR` optionally select the port and artifact folder. `BROWSER_QA_PART` (`studio` or `lessons`) and `BROWSER_QA_VIEWS` (for example `light-1280,dark-320`) run only a part, so that several browsers can share the work.
