# Computer science at the Bavarian Berufsoberschule, grade 13

## Sources and scope

On 2026-12-18 we retrieved both current ISB subject plans with `curl -fsSL --compressed -A "Mozilla/5.0"`. Both apply from school year 2019/20. [The matrix](../informatik-bos-13/coverage.json) records the URLs, SHA-256 values of the uncompressed HTML, hours, lesson IDs and evidence. Run `node informatik-bos-13/scripts/check-curriculum.mjs` to verify the compressed fixtures against the hashes and compare the ordered headings, hours, competences and content after decoding HTML, removing cross-reference dialogs and normalising whitespace.

| Curriculum | Areas | Competences | Content bullets | Lessons |
| --- | ---: | ---: | ---: | ---: |
| [IW, S, ABU, W, GH](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/informatik/wahl-abu-s-w-gh) | 14 | 46 | 55 | 35 |
| [Technik](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/informatik/wahl-t-iw) | 15 | 50 | 56 | 38 |

The [subject profile, section 3](https://www.lehrplanplus.bayern.de/fachprofil/bos/informatik) assigns 56 teaching periods per year. Schools coordinate the choice across grades to avoid repeat enrolment. The first course offers free choice and the profile recommends object-oriented analysis. Technik requires LB 1 and 2, leaving 32 periods for electives. The planner shows the whole offering and learners mark the modules their school selected.

We compared [grade 12 W/IW/S/ABU/GH](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/informatik/abu-s-w-gh) and [grade 12 Technik](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/informatik/wahl-t-iw) with [the preceding package](../informatik-bos-12/). The first course already covered database design and SQL, while Technik studied software development. Those foundations only appear as grade 13 modules in the other course. Shared modules can build on grade 12 skills without requiring cards from another track.

## Module crosswalk

The lessons and visual workshops build on [the parallel grade 13 package](../informatik-fos-13/). The BOS curriculum omits Gestaltung as a track. It has its own source snapshots, wording, identifiers, storage and track bindings. Thirty lessons are shared between the two BOS courses.

| Module | W group LB | Technik LB | Periods | Lessons |
| --- | ---: | ---: | ---: | ---: |
| Data management, forms and reports | 1 | 5 | 16 | 2 |
| Society and computing | 2 | 6 | 8 | 3 |
| Computer architecture and systems | 3 | 7 | 8 | 2 |
| Networks | 4 | 8 | 16 | 3 |
| Data visualisation | 5 | 9 | 8 | 2 |
| Software development basics | 6 | — | 24 | 5 |
| Procedural programming | 7 | 10 | 8 | 2 |
| Object-oriented programming | 8 | 11 | 16 | 3 |
| Application design and accessibility | 9 | 12 | 8 | 2 |
| Modelling and simulation | 10 | 1 | 16 | 3 |
| Object-oriented analysis | 11 | 2 | 8 | 2 |
| ERP financial accounting | 12 | 13 | 8 | 2 |
| ERP materials and production | 13 | 14 | 16 | 2 |
| IT project | 14 | 15 | 24 | 2 |
| Relational database design | — | 3 | 16 | 4 |
| Database implementation and queries | — | 4 | 16 | 4 |

The comparison found all 96 competence statements and 111 content bullets. The matrix marks 56 competences as implemented and 40 as supported (21 in the W group and 19 in Technik). Building hardware, installing an operating system, developing and testing your own programs, using a school database, modelling or ERP environment, collaborating, presenting and giving peer feedback require classroom work. The SQL workshops evaluate a limited set of queries over a local shop dataset. The app does not execute arbitrary code. The curriculum does not establish exam relevance, so the bindings leave `exam_relevant` false pending teacher review.

Background checks include [copyright duration](https://www.gesetze-im-internet.de/urhg/__64.html), [the calendar year rule](https://www.gesetze-im-internet.de/urhg/__69.html), [portrait consent](https://www.gesetze-im-internet.de/kunsturhg/__22.html), [exceptions](https://www.gesetze-im-internet.de/kunsturhg/__23.html), [Creative Commons ND](https://creativecommons.org/licenses/by-nd/4.0/deed.de) and [WCAG contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

## Cell and review histories

At `zam-os/zam` commit `215ee0dc470436bc38286b52fad5e5f8630db8d4`, we searched `tests/fixtures/curriculum/` and `src/kernel/library/bundled-cells.ts` for BOS, FOS and Informatik. The only legacy BOS tile covers optics. The neighbouring legacy computer science tiles belong to Gymnasium. No BOS computer science histories qualify for transfer. There is no mapping proposal, replacement or retirement.

The [fixture](../informatik-bos-13/tests/fixtures/public-contract.json) pins all 43 lesson slugs and 174 newly generated atom and item ULIDs. The package tests check each link and curriculum binding and require prerequisites to be available in every track that uses the dependent atom.
