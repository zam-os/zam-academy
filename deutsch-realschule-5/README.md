# Grade 5 German for Bavarian Realschule

The package follows the shared Grade 5 LehrplanPLUS curriculum. The 37 lessons
cover speaking and listening, reading and media, writing, and language and
spelling. Learners compare their own texts with a model and use a three-point
checklist. The app saves progress in the browser.

## How a lesson works

The start page is the newsroom of a school paper, the *Pausenpost*. Every
lesson follows the same five steps: *Entdecken* (touch a picture), *Verstehen*
(short pieces, one idea each), *Werkstatt* (three rounds), *Üben* (one row of
tasks) and *Zeigen* (an own text, compared with a model; a second text is
voluntary).

The row holds the quick check and three tasks with a tip, then two bonus tasks.
The bonus is harder and voluntary: it shows no tip, and help comes only after a
wrong answer. Learners choose, tap, put sentences in order or type the answer.
In all there are 148 required tasks and 74 bonus tasks, all checked by the app.
The workshop and the required tasks complete a lesson, in the area *Schreiben*
together with a text of the learner's own; the bonus never does. Three stars
stand for solved work only: the workshop, the required tasks, the bonus. A later
wrong click never takes an earned mark away.

Until version 0.1 the lessons had two levels. Every task solved on either level
still counts, a finished lesson stays finished, and old links with `&level=`
open the lesson. `src/studio/former-level.ts` keeps the ids of the former
Level 2 for this; a bonus answer never completes a Level 2 that was only half
done.

In the lesson on research one of the two cases only repeated the quick check, so
version 0.3 asks something new there. `former` in `src/curriculum/lessons.json`
keeps the earlier right answer: whoever had solved the old case does not solve
the new one again. `tests/fixtures/former-answers.json` holds all right answers
of version 0.2 for the test of this.

| Folder | Content |
| --- | --- |
| `src/studio/content/` | the texts, rounds and tasks of all lessons, one file per room |
| `src/studio/scenes/` | the drawings, all made in this repository |
| `src/studio/engine.ts` | the rules of the rounds and tasks, without any page |
| `src/studio/lesson.ts`, `newsroom.ts` | the lesson page and the start page |

The form is shared with `deutsch-mittelschule-5`; the film, capital-letter and
s-sound lessons and the pictures for word classes, pronouns and tenses are
drawn for this package.

## Build and check

Open `dist/index.html` after building, or extract the offline ZIP and open
`ZAM-Academy-Deutsch-5.html`. The audio and illustrations are part of the
HTML. The original listening passage was rendered with the German eSpeak NG voice
via [Spellophone 0.2.1](https://spellophone.spellingcreator.org/guide/node). The
app ships the audio and transcript. Its build needs no speech engine.

```sh
npm ci
npm run dev          # port 5222
npm run typecheck
npm test
npm run package:zip   # release/ZAM-Academy-Deutsch-5-offline.zip
```

`npm run test:browser` checks the built app in a dedicated headless Chrome that
runs with `--remote-debugging-port=9441` and an empty `--user-data-dir`. It
opens every step of every lesson and measures each one as it opens: at most 120
words at once, at most 40 before the first action, no text below 14 px (also
inside pictures), contrast 4.5:1, no sideways scrolling at 320 px and no text
below the row of dots, also at 768 px. The model
text that learners open in the last step comes on top of that. The run
also confirms both texts of a lesson, reloads it and decodes the local audio.
The script resets this app's progress in that profile. `CHROME_DEBUG_PORT` and
`BROWSER_QA_DIR` select the port and the folder for screenshots;
`BROWSER_QA_PART` (`studio` or `lessons`) and `BROWSER_QA_VIEWS` (for example
`light-1280,dark-320`) run only a part.

The [coverage matrix](coverage.json) maps all 55 curriculum expectations to
practice or preparation. The [curriculum and card inventory](../docs/deutsch-5-coverage.md)
explains the role of classroom practice and how the 16 legacy cards were
compared. The 77 ZAM cards live in [the cell](cell.json).

This package is published in ZAM Academy at version 0.3 (`publication.json`;
`0.n` means not yet accepted by a teacher of the grade). Thomas approved `replaces-de-by.json` on 2026-11-13 (cell version
`2026.11.2`: 8 `replaces` transfers, 5 `retired_items`, 3 legacy cards kept
active).
