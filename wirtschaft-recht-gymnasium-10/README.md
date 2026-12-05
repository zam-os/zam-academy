# Grade 10 Economics and Law · Bavarian Gymnasium (WWG and other Ausbildungsrichtungen)

This German-language learning package follows both Grade 10 LehrplanPLUS Fachlehrpläne for *Wirtschaft und Recht*:
the [WWG plan](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/wirtschaft-und-recht/wwg) of the
*Wirtschaftswissenschaftliches Gymnasium* and the
[plan for the other Ausbildungsrichtungen](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/wirtschaft-und-recht/andere)
(HG, SG, NTG, MuG, SWG), whose first Fachlehrplan in this subject it is (the Grade 8 and 9 plans apply only to the WWG). Learners choose their plan on the learning path; the
app then shows only that plan's Lernbereiche and counts progress along it. It provides 56 lessons, 22 interactive
models, 12 task generators on two levels and 168 spaced-repetition cards.

| Plan | Lernbereich | Hours | Lessons |
| --- | --- | ---: | ---: |
| WWG | LB 1 · Unternehmen als Teil von Gesamtwirtschaft und Gesellschaft | 16 | 5 |
| WWG | LB 2 · Recht als Handlungsrahmen | 12 | 4 |
| WWG | LB 3 · Ökonomisches Handeln auf Märkten | 16 | 4 |
| WWG | LB 4 · Entscheidungen aus verhaltensökonomischer Sicht | 12 | 4 |
| WWG | LB 5 · Profilbereich (5.1–5.4; 5.5 project in class) | chosen by the class | 8 |
| HG, SG, NTG, MuG, SWG | LB 1 · Ökonomisches Handeln auf dem Markt | 18 | 14 |
| HG, SG, NTG, MuG, SWG | LB 2 · Recht als Handlungsrahmen | 18 | 10 |
| HG, SG, NTG, MuG, SWG | LB 3 · Entwicklung eines Geschäftsmodells | 20 | 9 |

The two lessons on the market model and market coordination belong to both plans, so the WWG path has 25 lessons
and the other path 33. Each lesson has a worked example, a visual, a quick check, a sorting or sequencing workshop, a
case and written tasks on two levels. The WWG lessons are new: entrepreneurs and the company landscape, public law
and youth criminal law, the market model and digital markets, behavioural economics with an ultimatum game, anchor
prices and nudges, and eight Profilbereich lessons. The lessons of the other plan adapt the WR 8 and WR 9 Gymnasium
lessons whose contents this plan teaches in Grade 10 (consumption and money, contracts and liability, the business
model and balance sheet); WWG pupils met them in Grades 8 and 9, the other Ausbildungsrichtungen meet them here.

## Run locally

```sh
npm ci
npm run dev
npm test
npm run typecheck
npm run package:zip
```

The Vite dev server uses port 5346. The release script produces `release/ZAM-Academy-WR-10-Gymnasium-offline.zip`.
Unzip it and open the HTML file directly. Progress and drafts stay in the current browser profile. On a shared
account, use **Fortschritt zurücksetzen** to clear both at the end of a session.

## Curriculum and ZAM cell

- [Coverage matrix](coverage.json) maps every competence and content of both plans to lesson IDs, with a `track`
  per row. For saved copies of the official pages, run
  `node scripts/check-curriculum.mjs <wwg.html> <andere.html>` after installing the app dependencies.
- [ZAM cell](cell.json) declares one atom per lesson. WWG lessons bind the track `WWG`, lessons of the other plan
  the tracks HG, SG, NTG, MuG and SWG. The practice items link to the lesson through its stable `#lesson=` URL.
- The [legacy card mapping](replaces-de-by.json) was approved by Thomas on 2026-12-05: two old cards (Grade 8 J01
  and J03) move their review histories to one successor each (`replaces`), ten stay active, nothing is retired.
  `scripts/validate-migration.mjs` checks the move; the [coverage notes](../docs/wirtschaft-recht-gymnasium-10-coverage.md)
  give the reasons.

Package version 0.0 is ready for first publication. Review by a teacher of this grade is open.
