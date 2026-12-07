# Grade 11 Economics and Law · Bavarian Gymnasium (WWG and other Ausbildungsrichtungen)

This German-language learning package follows both Grade 11 LehrplanPLUS Fachlehrpläne for *Wirtschaft und Recht*:
the [WWG plan](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/wirtschaft-und-recht/wwg) of the
*Wirtschaftswissenschaftliches Gymnasium* and the
[plan for the other Ausbildungsrichtungen](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/wirtschaft-und-recht/andere)
(HG, SG, NTG, MuG, SWG). The second plan repeats WWG LB 1, 2, 3 and 6 word for word, so both paths share those
lessons; the WWG path adds capital markets, institutional economics and the Profilbereich. Learners choose their plan
on the learning path; the app then shows only that plan's Lernbereiche and counts progress along it. It provides 43
lessons, 15 interactive models, 10 task generators on two levels and 129 spaced-repetition cards.

| Plan | Lernbereich | Hours | Lessons |
| --- | --- | ---: | ---: |
| both | WWG LB 1 · andere LB 1 · Die Wirtschaftsordnung als Handlungsrahmen | 24 | 14 |
| both | WWG LB 2 · andere LB 2 · Recht als Handlungsrahmen | 12 | 6 |
| both | WWG LB 3 · andere LB 3 · Internationale wirtschaftliche Verflechtung | 12 | 6 |
| WWG | LB 4 · Kapitalmarkt und Geldanlage | 10 | 3 |
| WWG | LB 5 · Wirtschaftliches und rechtliches Handeln aus institutionenökonomischer Sicht | 17 | 6 |
| both | WWG LB 6 · andere LB 4 · Globale Zukunftstrends | 6 | 2 |
| WWG | LB 7 · Profilbereich (7.1–7.6; 7.7 project in class) | chosen by the class | 6 |

The WWG path has 43 lessons, the other path 28. Each lesson has a worked example, a visual, a quick check, a sorting
or sequencing workshop, a case and written tasks on two levels. The models include a market with price functions,
an externality with a Pigou tax, goods types, a stepped model income-tax tariff, the circular flow with state, banks
and the rest of the world, saving and growth, nominal and real GDP, chart axes, comparative advantage, a tariff,
exchange rates, the magic triangle of investment, a lemons market, three 2x2 games and a two-fund portfolio.

## Run locally

```sh
npm ci
npm run dev
npm test
npm run typecheck
npm run package:zip
```

The Vite dev server uses port 5365. The release script produces `release/ZAM-Academy-WR-11-Gymnasium-offline.zip`.
Unzip it and open the HTML file directly. Progress and drafts stay in the current browser profile. On a shared
account, use **Fortschritt zurücksetzen** to clear both at the end of a session.

## Curriculum and ZAM cell

- [Coverage matrix](coverage.json) maps every competence and content of both plans to lesson IDs, with a `track`
  per row. For saved copies of the official pages, run
  `node scripts/check-curriculum.mjs <wwg.html> <andere.html>` after installing the app dependencies.
- [ZAM cell](cell.json) declares one atom per lesson. Every atom binds the track `WWG`; the 28 shared atoms also bind
  HG, SG, NTG, MuG and SWG. The practice items link to the lesson through its stable `#lesson=` URL.
- The [legacy card mapping](replaces-de-by.json) was approved by Thomas on 2026-12-07: four old cards (Grade 11 J01
  and J03, Grade 12 J03, Grade 13 J03) move their review histories to one successor each (`replaces`). Grade 11 J02
  and J04 leave active reviews with the Grade 11 cell, which ZAM retires when it bundles this one; the six C cards of
  Grades 12 and 13 stay active. This cell declares no `retired_items`. `scripts/validate-migration.mjs` checks the move; the
  [coverage notes](../docs/wirtschaft-recht-gymnasium-11-coverage.md) give the reasons.

Package version 0.0 is ready for first publication. Review by a teacher of this grade and teacher videos are open.
