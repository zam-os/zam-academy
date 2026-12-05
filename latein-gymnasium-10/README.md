# Latin 9 Gymnasium · First foreign language

This Bavarian ZAM Academy package starts after Grade 8 L1. The official
curriculum is shared by L1 and L2 from Grade 9. Its 22 German-language
lessons use original Latin excerpts and short worked examples. Each lesson
has a three-goal workshop, a quick check, two short-answer questions and
two written tasks with self-assessment criteria.

| Stage | Lessons | Reading and practice |
| --- | ---: | --- |
| Transition reading | 4 | Phaedrus on accusations, flattery and the function of a fable's moral |
| Power and politics | 6 | Nepos on Hannibal, Caesar's geography and account of the Helvetii, Suetonius at the Rubicon |
| Satire | 5 | Martial's epigrams, translation comparison, the elegiac couplet and reception |
| Vocabulary | 2 | Idioms, dictionary entries and cultural vocabulary |
| Forms and syntax | 3 | Historic present, indirect speech and revision in context |
| Method | 2 | Skimming, constructing a translation, comparing sources and presenting findings |

The workshops include a river scene for Phaedrus, a schematic map for
Caesar, a timeline and a public-domain Turner painting for Hannibal, and
line-by-line scansion for Martial. The app stores progress and drafts in
the browser. The cell contains 66 cards, each linked to its lesson. The
package starts at version 0.0, with teacher review pending.

## Start and verify

```sh
npm ci
npm run dev
npm run typecheck
npm test
npm run package:zip
node scripts/verify-browser.mjs
```

Open the HTML inside the ZIP in a browser to work offline. The archive
includes startup scripts for macOS, Windows and Linux.

The [coverage and migration notes](../docs/latein-gymnasium-9-l1-coverage.md)
record the curriculum boundary, source editions and approved history
mapping. [Source checks](source-checks.json) record the actual page titles
and the passage comparison.
