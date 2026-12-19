# Grade 13 English for the Bavarian Berufsoberschule

The [curriculum matrix](coverage.json) links 42 lessons in six stages to one
LehrplanPLUS curriculum for all BOS programmes. Each lesson has a workshop,
a quick check, two short exercises, a guided task and a transfer task.
The [ZAM cell](cell.json) links two cards to each lesson.

Try the town forum about a bus that arrives after the early shift starts,
the support email for an Australian apprentice or the essay on automated
recruitment. The intonation workshop lets learners follow a pause, a stressed
contrast and a three-part pitch contour as they speak.

## Run locally

```sh
npm ci
npm run dev
```

Open [the development app](http://localhost:5430/englisch-bos-13/).
Run `npm run package:zip` to create the offline bundle in `release/`.
Extract the archive before opening the HTML file.

The browser stores drafts and progress locally. On a shared account, use
“Lokalen Fortschritt zurücksetzen” to clear both. Listening uses an installed
English voice or a partner reading the transcript. The app does not record
speech, grade free writing or transmit learner work.

## Verify

```sh
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/verify-browser.mjs
node ../scripts/validate-cells.mjs englisch-bos-13
node scripts/validate-cell.mjs
```

Set `CHROME_BIN` to a Chrome executable outside the default macOS location.
For the last two commands set `ZAM_CORE` to the file URL of the published
kernel entry point pinned in CI. See the [coverage and legacy card notes](../docs/englisch-bos-13-coverage.md)
for source checks and classroom requirements.
