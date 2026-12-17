# German at the Bavarian Berufsoberschule, grade 13

## Evidence for both editions

On 17 December 2026 the [LehrplanPLUS directory](https://www.lehrplanplus.bayern.de/serviceinformation/l446463) listed two editions of German for BOS 13. The earlier link redirected to the home page. The earlier matrix therefore uses the archived subject page from 18 June 2024. Changes between that capture and the current school year cannot be ruled out. The revised plan was available directly. Both editions provide one path for all specialisations and specify no hours per area.

| BOS 13 source | Matrix | Implemented | Supported | Total |
| --- | --- | ---: | ---: | ---: |
| [Archived edition](https://web.archive.org/web/20240618143450id_/https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/deutsch) | [Earlier mapping](../deutsch-bos-13/coverage-previous.json) | 29 | 19 | 48 |
| [From 2028/29](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/deutsch/gueltig_ab_28_29) | [Revised mapping](../deutsch-bos-13/coverage.json) | 37 | 24 | 61 |

Run `npm run check:curriculum` in the package. It verifies the hashes of four compressed HTML snapshots after decompression, extracts the grade 13 areas, section numbers and ordered expectations, and checks both matrices against them. It normalises entities and whitespace and excludes hidden icons in the archived markup. The check found all 48 and 61 rows respectively and linked each of the 26 lessons in both editions. The two sets of section numbers appear together in each lesson.

The [grade 12 archive from 17 February 2026](https://web.archive.org/web/20260217174710id_/https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/deutsch) and the [grade 12 revision from 2027/28](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/deutsch/gueltig_ab_27_28) provide the comparison with prior learning. Grade 13 builds on note-taking, source evaluation and literary analysis with independent moderation, comparisons across periods, essay writing and language philosophy. The [source log](../deutsch-bos-13/source-checks.json) records titles and response hashes for all nine links offered in the lessons.

## What learners do

| Area | Workshops | In the app and in class |
| --- | ---: | --- |
| Speaking and listening | 5 | Separate signals from inferences in a hearing, practise delivery, present data, moderate a debate and stage a scene. A partner reads the listening texts. The group supplies the audience and feedback. Scenic work is optional in the revision. |
| Reading and media | 10 | Compare texts from the Baroque onwards, switch narrative perspectives, test claims against data and try edits on a storyboard. Read Lessing’s drama and Kafka’s novella in full, bring further works from the nineteenth and twenty-first centuries and make the film in class. |
| Writing | 6 | Develop hypotheses, plan a decision brief, draft an essay, compare revisions, prepare a writing conference and interpret across genres. Peer feedback and work with school-approved tools require follow-up. |
| Language | 5 | Compare ideas about language, analyse an indirect request, revise syntax and register and diagnose spelling errors. Follow up with real conversations, a personal glossary and delayed practice. |

The earlier expectations match all 48 rows in the grade 13 Fachoberschule mapping after normalisation. The revision differs at 3.1.2, where the BOS text uses “sowie” in place of “und”. This supports reusing the 25 FOS workshops with the BOS wording and independent identifiers. The BOS version adds a workshop on a shift handover. Learners change the narrator, use a diagram to distinguish three readings of the same exchange and revisit a judgement from work in light of Kafka. The essay plan also draws on the transition from work to school, and the register exercise addresses a workplace team.

The historical miniatures and numerical examples are teaching material. The writing tasks use sample answers and self-assessment. Classroom activities marked as supported require practice beyond the app.

## Existing cards

At zam-os/zam commit `215ee0dc470436bc38286b52fad5e5f8630db8d4`, `git ls-files 'tests/fixtures/curriculum/de-by-*'` and inspection of `src/kernel/library/bundled-cells.ts` found no legacy BOS or FOS German cell in either grade. The Gymnasium German items remain with their existing school mappings, following the [earlier decision on overlapping readings](deutsch-fos-12-coverage.md#bestandsabgleich-der-alten-karten). No review history is transferred or retired.

The BOS cell has its own 26 atom IDs and 52 item IDs. Enrolling in both grade 13 packages can therefore repeat shared content. With the CI version of zam-core available through `ZAM_CORE`, run `node scripts/validate-cells.mjs deutsch-bos-13` and `node deutsch-bos-13/scripts/validate-cell.mjs` from the repository root to verify installation, enrolment, prerequisites, lesson links and repeated installation.
