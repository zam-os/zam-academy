# Englisch 6 Realschule Bayern

This offline package covers the common Bavarian English syllabus for all Realschule tracks. Maya and Ben guide learners across the Atlantic. Eight stops lead to 42 lessons. Each finished lesson adds a postcard to the album. The stamp shows the object the learner was asked to find.

## A lesson in five steps

1. **Entdecken** asks a question about a picture. Choose a detail with a tap, Enter or Space, or use the matching English button. A caption explains the choice. Some lessons also have a map, chart, timeline or temperature converter.
2. **Verstehen** presents three short explanations and a takeaway. Open “Alles noch einmal lesen” for the original reading. The four listening lessons offer an installed English voice or a script for a reading partner.
3. **Werkstatt** asks the learner to pair cards, mark evidence in a passage and reply to Ben. Drag a card or select the card and its destination in turn.
4. **Üben** has a quick check and three short answers with tips. Two optional transfer tasks give help after an incorrect answer. The main route skips these tasks.
5. **Zeigen** keeps both writing prompts, the second as “Extra”. Learners compare their own draft with a sample and use three criteria for self-assessment.

The three workshop rounds and four required answers earn a postcard. The four listening lessons also require a complete local reading or confirmation that someone read the script aloud. Neither writing nor the bonus is required. The third star records both bonus answers.

## Progress and privacy

The app keeps progress and drafts in the browser under `englisch_real6_academy_progress_v1`. On shared accounts, reset progress after use to remove drafts as well. Text stays on the device. Source links open on request. The app neither records speech nor grades free writing.

Version 0.2 reads the v0.1 workshop and quiz marks. The old pair of short answers counts towards the first two guided tasks. When reading a v0.1 save, a valid, self-assessed main draft also counts towards the third. The optional draft stays separate. New drafts cannot earn exercise credit. Both old `&level=` links still reach the lesson.

See the [curriculum notes](../docs/englisch-realschule-6-coverage.md) for the scope of each stop, the 126 ZAM cards, existing history transfers and the classroom activities that still need a teacher.

## Build and verify

Run in this directory with the repository's Node version. The development server uses port 5255.

```sh
npm ci
npx tsc --noEmit
npm test
npm run build
npm run package:zip
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-cell.mjs
```

Open `dist/index.html` directly or distribute `release/ZAM-Academy-Englisch-Realschule-6-offline.zip`. The ZIP check compares its HTML with the build and verifies the launchers.

The browser checks start headless Chrome with a fresh profile. Set `CHROME_BIN` outside the default macOS installation. Each run prints the directory containing its screenshots and report.

```sh
BROWSER_QA_PART=studio node scripts/verify-browser.mjs
BROWSER_QA_PART=positions node scripts/verify-browser.mjs
BROWSER_QA_PART=lessons node scripts/verify-browser.mjs
BROWSER_QA_PART=measure node scripts/verify-browser.mjs
BROWSER_QA_PART=measure BROWSER_QA_FILE=/path/to/v0.1/dist/index.html node scripts/verify-browser.mjs
```

Use the **same** script against both builds. The comparison counts visible text in the main area at 1280 × 800. It includes headings and navigation, excludes SVG and select contents, and keeps expandable material closed. The separate studio check inspects all 16 initial views per lesson at five theme and width combinations. The interaction run exercises answers, writing, listening evidence, all picture selections and slider positions. Headless checks cannot assess the sound of a voice.
