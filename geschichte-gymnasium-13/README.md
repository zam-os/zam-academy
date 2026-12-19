# Grade 13 History for the Bavarian Gymnasium

The German-language app has 15 shared lessons and 11 advanced lessons.
Choose gA or eA on the learning path. Opening an advanced lesson from a
card or the glossary selects eA. Switching back preserves that work.

Each lesson contains a diagram, a worked example, a quick check, a timeline
or evidence workshop and two written tasks. Learners compare their draft
with a sample answer and three criteria. Completion requires the quiz,
workshop and guided task. Transfer remains available on either path.
The app does not score prose. On shared browser profiles, reset progress
to delete drafts and results at the end of the session.

The [coverage report](../docs/geschichte-gymnasium-13-coverage.md) describes
curriculum limits, historical sources and the existing card inventory.
The 52 cards in [cell.json](cell.json) link back to individual lessons.

## Development

Use Node 22 or later. Run these commands from this directory.

```sh
npm ci
npm run dev
```

Open [the local app](http://localhost:5394/geschichte-gymnasium-13/).
For an offline copy, extract the archive in `release/` and open its HTML file.
The reference links need an internet connection when followed.

## Verification

```sh
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/check-curriculum.mjs
node scripts/verify-release.mjs
node scripts/verify-browser.mjs
```

Set `CHROME_BIN` to the Chrome executable outside macOS. Set
`BROWSER_QA_DIR` to save desktop screenshots. The browser check uses a
temporary profile and disables network access.
