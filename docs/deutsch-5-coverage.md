# Grade 5 German curriculum and card inventory

The [Grade 5 Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/5/deutsch)
was checked on 7 November 2026. It defines one curriculum for Bavarian
Realschule at this grade and gives no hour allocations on the subject page.
The [coverage matrix](../deutsch-realschule-5/coverage.json) follows the order
of all 55 expectations. Each row gives its section and position, a paraphrase,
the lesson IDs and evidence from the exercise. The [official curriculum snapshot](../deutsch-realschule-5/tests/fixtures/official-curriculum.json)
pins the original wording and section anchors. The ISB identifies the curriculum
text as free of copyright protection. [LehrplanPLUS terms of use](https://www.lehrplanplus.bayern.de/seite/nutzungsbedingungen)

Where learners need further practice with people or real sources, the row
names the activity.

| Area | Expectations | Lessons in the path | Examples |
| --- | ---: | ---: | --- |
| Speaking and listening | 13 | 6 | Hear a school announcement, plan a short talk, mediate a disagreement, interview someone and rehearse a scene |
| Reading and media | 19 | 9 | Interpret a schedule, compare literary genres, explain a character's choice, keep a reading journal, compare media and verify a source |
| Writing | 9 | 6 | Plan a text, tell and continue a story, describe an animal, write to a friend and use feedback |
| Language and spelling | 14 | 16 | Word classes and cases, five tenses, word formation, sentence parts, spelling strategies, punctuation and dictionary use |

Grade 5 revisits sentence, word and spelling work from the [Grade 3–4 curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/grundschule/4/deutsch).
It develops this work through clause order, the five named tenses and more
deliberate choices of register and text form. Grade 6 develops additional text
forms such as precise reports of processes and events. The writing lessons here
stay with the Grade 5 tasks. [Grade 6 Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/6/deutsch)

Since version 0.1 every lesson runs in five steps: a picture that reacts, short
explanations, a workshop with three rounds, checked tasks and an own text with a
model comparison. Since version 0.2 there are no levels: every lesson has one
row with the quick check, three tasks with a tip and two voluntary bonus tasks.
Lesson ids, links, cards and curriculum bindings are unchanged. A lesson counts
as complete after the three workshop rounds and the required tasks; the own text
is required in the writing lessons and stays an offer in the others. The bonus
and the second text are never required.

A full children's or young adult book, real conversations and feedback,
library or dictionary research, handwriting and a real film scene are part
of the accompanying practice. The app uses original examples and gives
instructions for doing this work. The offline school announcement allows
individual listening practice. The comparison of a long shot and an extreme
close-up uses original drawings of the same scene; its sound is written out as
words, so a real clip with sound stays part of the lesson at school. Spelling lessons use the
2024 rules. [Official spelling rules](https://www.rechtschreibrat.com/regeln-und-woerterverzeichnis/)

## Existing ZAM cards

The two bundled legacy Grade 5 German cells contain 16 practice items. The
[proposal](../deutsch-realschule-5/replaces-de-by.json) pins both source
snapshots and the ZAM commit and explains each proposed decision.

- A · 8 single retrievals have an approved one-to-one successor (`replaces`).
- B · 0 older multi-part prompts are carried forward in full.
- C · 5 incorrect multi-part prompts are retired (`retired_items`). The other 3 stay active.

Thomas approved [replaces-de-by.json](../deutsch-realschule-5/replaces-de-by.json)
on 2026-11-13 (`status: "approved"`, `approved: "2026-11-13"`), and the package is
published as a `preview` (`2026.11.2`). The migration validator checks the pinned
snapshots and seeds 32 review records in temporary libraries. It verifies the
approved transfers, retirements, active queue, evidence preservation, and
rollback if a learner already holds both cards. With zam-core 0.54.0, repeated
retirement refreshes the retired token's update timestamp.

Teacher review and videos remain open (marked by the preview notice).
