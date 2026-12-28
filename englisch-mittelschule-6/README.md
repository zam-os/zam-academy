# English 6 for Bavarian Mittelschule

Ella from Liverpool and Jay from Chicago guide learners through six stages on a harbour map. The 36 lessons work offline in a single HTML file. The characters, conversations and practice data are fictional. The [coverage notes](../docs/englisch-mittelschule-6-coverage.md) describe the curriculum, sources, limitations and the 109 linked ZAM cards.

| Stage | What learners do |
| --- | --- |
| UK and USA | Locate cities, check into a hostel, shop, follow directions and listen for sound differences. |
| Everyday life | Give a routine, describe a room, discuss clothes and health, read a notice and take a phone message. |
| School | Compare clubs, write home from camp, take notes, read dictionary entries and plan revision. |
| Leisure | Follow a sports timetable, arrange a call, compare holidays, explain a programme and write a rhyme. |
| Words and structures | Build numbers up to 1,000 and dates up to the 31st, practise plurals, quantities, pronouns and word combinations. |
| Tenses and syntax | Compare heights, interpret rules, distinguish routines from current actions, make predictions and order a sentence. |

## Playing a lesson

1. **Entdecken** invites the learner to explore three objects using the picture or its labelled buttons.
2. **Verstehen** gives three short explanations and a takeaway. The full reading is under *Alles noch einmal lesen*. Five lessons include listening with a local voice or a reader.
3. **Werkstatt** asks the learner to match pairs, mark clues and respond in a conversation. Each round accepts a keyboard or taps. Matching also supports dragging.
4. **Üben** starts with a quick check and three guided tasks. The last two tasks are voluntary. Bonus help appears after an unsuccessful attempt.
5. **Zeigen** keeps two separate drafts with models and self-assessment. *Extra* holds the former second writing prompt.

The three workshop rounds and the first four practice tasks complete the lesson. Listening lessons also require a completed reading by a local voice or a confirmed reading by another person. Writing and bonus work are optional. The album collects postcards.

The browser keeps progress in `englisch_ms6_academy_progress_v1`. Both old `&level=` links still open the lesson. Version 0.0 stored a single practice mark per group. The whole group, whether it contained two or three inputs, covers the first two guided tasks. Each lesson has a new third prompt. An assessed first draft in a legacy save supplies credit for that prompt once. New drafts and bonus marks cannot supply that credit. The app does not upload writing or progress.

## Building and checking

Run these commands in this directory. `npm run dev` uses port 5262. The release ZIP contains the offline build.

```sh
npm ci
npx tsc --noEmit
npm test
npm run build
npm run package:zip
```

Each browser run starts a new headless Chrome profile. Set `CHROME_BIN` if Chrome is outside the default macOS location. Set `BROWSER_QA_DIR` to keep the reports and screenshots together.

```sh
for part in measure studio positions lessons
do
  BROWSER_QA_DIR="$TMPDIR/ms6-$part" BROWSER_QA_PART="$part" node scripts/verify-browser.mjs
done
```

Use `BROWSER_QA_FILE=/absolute/path/to/old/dist/index.html` with `measure` to repeat the baseline. The [coverage notes](../docs/englisch-mittelschule-6-coverage.md) explain the two counting methods. Headless checks cannot assess the sound of a voice or a learner’s pronunciation.
