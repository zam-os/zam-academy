# Grade 9 Economics and Law · Bavarian Gymnasium (WWG)

This German-language learning package follows the Grade 9 [LehrplanPLUS Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/wirtschaft-und-recht) for the *Wirtschaftswissenschaftliches Gymnasium*. It provides 21 lessons, nine interactive models and 63 spaced-repetition cards.

| Curriculum unit | Approximate hours | Lessons |
| --- | ---: | ---: |
| WR9 LB 1 · Recht als Handlungsrahmen | 14 | 6 |
| WR9 LB 2.1 · Entwicklung eines Geschäftsmodells | 18 | 7 |
| WR9 LB 2.2 · Der Jahresabschluss als Abbild des unternehmerischen Erfolgs | 24 | 8 |

Each lesson has a worked example, a visual, a quick check, a sorting or sequencing workshop, a case and written exercises on two levels. Five lessons add generated calculations on both levels. The fictional bicycle shop Radklar connects customer research, pricing, financing, bookkeeping, and comparison of annual accounts. The chart lab exports a CSV for spreadsheet work. The group project and spreadsheet assignment are completed with the tools and arrangements chosen by the class.

## Run locally

```sh
npm ci
npm run dev
npm test
npm run typecheck
npm run package:zip
```

The Vite dev server uses port 5327. The release script produces `release/ZAM-Academy-WR-9-Gymnasium-offline.zip`. Unzip it and open the HTML file directly. Progress and drafts stay in the current browser profile. On a shared account, use **Fortschritt zurücksetzen** to clear both at the end of a session.

## Curriculum and ZAM cell

- [Coverage matrix](coverage.json) maps every competence and content item to lesson IDs. For a saved copy of the official HTML, run `node scripts/check-curriculum.mjs <path-to-html>` after installing the app dependencies.
- [ZAM cell](cell.json) declares one atom per lesson. The practice items link to the lesson through its stable `#lesson=` URL.
- The [approved legacy card mapping](replaces-de-by.json) and [coverage notes](../docs/wirtschaft-recht-gymnasium-9-coverage.md) document three retirements and five active cards. The three retired cards leave the review queue, and their review histories remain available in the learner’s library.

Package version 0.0 is ready for first publication. Review by a teacher of this grade is open.
