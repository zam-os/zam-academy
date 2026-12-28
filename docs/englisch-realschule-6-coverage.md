# English in Grade 6 at Bavarian Realschulen

[Package 0.2](../englisch-realschule-6/) follows the [common LehrplanPLUS syllabus](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/6/englisch) for all Wahlpflichtfächergruppen. It has eight stops, 42 lessons, 42 knowledge atoms and 126 practice items in [the published cell](../englisch-realschule-6/cell.json). A subject teacher has yet to review this version.

## Curriculum boundaries

The [coverage table](../englisch-realschule-6/coverage.json) follows the official order. Each of the 42 rows gives the original expectation, the lessons that address it and the evidence for its status. The [source log](../englisch-realschule-6/source-checks.json) records titles for the 32 links checked on 27 December 2026 and response hashes for the three curriculum pages.

The December responses for [Grade 5](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/5/englisch), Grade 6 and [Grade 7](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/7/englisch) have the same normalized curriculum text as the November fixtures. The raw HTML differs. The package keeps the offline fixtures and records the newer hashes separately in `live_check`. In the package, `node scripts/check-curriculum.mjs` verifies the three fixture hashes and all 42 quotations. Supply the three saved December HTML responses in grade order to verify their hashes and compare the normalized texts.

Grade 6 revisits the simple past and develops the distinction between simple and progressive forms. The two future constructions are practised separately. Grade 7 adds the contrast between simple past and present perfect, present perfect progressive with *since* and *for*, past perfect, further modal constructions, question tags, defining relative and contact clauses, adverbs of manner, conditionals and Ireland.

| Stop | Lessons | Learners work on |
| --- | ---: | --- |
| USA | 5 | States, cities, climate, °F and °C, school journeys, the environment and traditions |
| London | 3 | Diversity, housing, a route across a bridge and a ticket conversation |
| Britain | 3 | Scotland, Wales, northern and south-west England, and mediation of travel information |
| Free time | 4 | Music, school sports, charity events, making plans and everyday mediation |
| Media | 3 | Interpreting a fictional survey, privacy, formal and informal messages, and source checks |
| Grammar I | 4 | Indefinite and possessive forms, comparisons and quantities |
| Grammar II | 7 | Past forms, aspect, present perfect and plans or predictions |
| Words, texts and strategies | 13 | Word building, collocations, verb patterns, classroom language, pronunciation, listening, reading, a chapter extract, picture stories, talks and personal interests |

The syllabus gives approximate hours for topics across several skills. A stop counts lessons, not hours. People, conversations, fares, timetables and survey values are teaching examples. Maps show relative positions and are schematic.

## What learners can demonstrate

**17 rows are implemented.** The short explanations, tasks, writing prompts and worked examples give practice in the target skill. Learners can compare their writing with a model. Completion records participation and correct answers to the closed tasks. It does not certify proficiency.

**25 rows are supported.** These need further work in class or with a partner. The reassessment of E6-03, E6-15, E6-23 and E6-38 reflects the limits of the selection of texts and vocabulary, intercultural work and planning activities with peers. Four scripts support listening with a local voice or a reading partner. Natural voices, audiovisual comprehension, spontaneous conversations, pronunciation feedback, a complete class reader, live research and a presentation to an audience remain classroom activities.

The [verification instructions](../englisch-realschule-6/README.md#build-and-verify) cover the curriculum check, the offline ZIP and the built app. Compare the [previous lesson](englisch-realschule-6/before.jpg), the [new entry point](englisch-realschule-6/after.jpg) and the [travel map](englisch-realschule-6/journey.jpg).

## Existing review histories

The [existing mapping](../englisch-realschule-6/replaces-de-by.json) records Thomas's approval of 19 November 2026. Its two fixtures come from [zam commit e517a1e](https://github.com/zam-os/zam/commit/e517a1ef709e0e6ee5f968c342affeb5b14cef35). Version 0.2 leaves the cell, mapping and all identifiers unchanged.

| Legacy cell | A | B | C | Reason |
| --- | ---: | ---: | ---: | --- |
| `de-by:realschule-6-englisch-grammatik-grundlagen` | 2 | 0 | 6 | J03 tests *did* with the base form and J07 tests *mine*. J01 tests Grade 5 agreement, J02/J04/J08 combine several targets, and J05/J06 address later modal contrasts. |
| `de-by:realschule-7-englisch-grammatik-tenses` | 3 | 0 | 5 | J03 tests the past progressive, J05 a plan with *going to*, and J07 *good, better, best*. J01/J02 contrast tenses, J04/J08 combine targets and J06 contrasts future forms. |

The five A rows use `replaces`. The eleven C rows stay active under their original IDs. The migration check verifies that a second installation preserves the database and that conflicting histories are rejected. The Grade 7 cell stays listed at Grade 7.

One existing card, `e6-uk-regions-recall`, generalizes about longer winter school journeys in Cornwall. Owen gives a January journey of 30 minutes without a summer comparison. The lesson keeps that observation specific to his story. The card needs separate editorial review.
