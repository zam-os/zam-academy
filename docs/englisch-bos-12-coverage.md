# English 12 Berufsoberschule curriculum and evidence

The Bavarian LehrplanPLUS plan for Grade 12 English applies across all BOS
programmes and is valid from the 2018/19 school year. The package targets CEFR
B2 and starts at version `0.0` with teacher review pending. [Subject curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/englisch), [BOS subject profile](https://www.lehrplanplus.bayern.de/fachprofil/bos/englisch/englisch), [Bavarian FOSBOS subject information](https://www.bfbn.de/unterricht/allgemeinbildende-faecher/englisch).

## Teaching scope

| Learning area | App practice |
| --- | --- |
| LB 1 Communicative competences | Listening for gist, details and stance, reading non-fiction and literary excerpts, spontaneous discussion, writing and mediation. The second stage practises vocabulary, grammar, stress and intonation. |
| LB 2 Intercultural competences | Check assumptions, compare perspectives on social and environmental issues, and clarify a misunderstanding. |
| LB 3 Text and media competences | Interpret charts and cartoons, distinguish evidence from inference, organise material for an essay, develop counterarguments and verify research. |
| LB 4 Methodological competences | Practise vocabulary retrieval, plan learning, use SQ3R and mind maps, cite sources and rehearse a presentation. |
| LB 5 Topics | Sport and health, society and media, tourism and the environment, pluralism and social challenges, technological and structural change in working life, and current affairs. |

The package adapts 39 lessons and the app shell from `englisch-fos-12`.
A comparison against the same-grade FOS curriculum found 27 identical
competence statements and three differences in wording. BOS additionally names
sport and health, tourism and the environment. Two new topical lessons use a
fictional survey about access to physical activity and a fictional dispute about
visitor pressure in a protected area. Three further lessons practise Reading
Comprehension, Material-Based Writing and oral group negotiation. The reading
practice uses three original short texts. The writing practice combines a chart
with English and German sources and includes a complete model essay. The group
practice has four roles and a change of circumstances. These sets practise the
formats at lesson length. [FOS curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/englisch), [Weilheim’s exam format overview](https://www.fos-bos-weilheim.de/faecher/englisch/).

The Vorklasse introduces comprehension and interaction around familiar
experiences, including sport and eating habits. Grade 12 asks learners to combine
longer sources and discuss structural barriers and competing priorities. The
Grade 13 topics of demographic change, globalisation, power in language and the
full-length literary work remain in Grade 13. [BOS Vorklasse](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/10/englisch/vorklasse), [BOS Grade 13](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/englisch).

## Coverage and verification

The [coverage matrix](../englisch-bos-12/coverage.json) stores all 30 competence
statements in source order. The official page lists five learning areas and
supplies no hours for them. The portal snapshot was fetched on 14 December 2026.
`npm run check:curriculum` verifies the snapshot’s SHA-256, compares all areas,
topics and competence text after normalising whitespace, and checks that every
row has a lesson and every lesson has a row.

Rows marked `supported` identify where original practice material, local speech
synthesis, rehearsal prompts or model answers prepare learners for work that still
needs authentic material, live interaction or independent research. The
[source-title log](../englisch-bos-12/source-checks.json) records the verified
lesson and reference links. Practice material is original and sample figures are
labelled fictional.

The Grade 12 BOS atoms and cards have their own ULIDs, lesson links and school
bindings. A path check of the curriculum and legacy fixtures in `zam-os/zam` at
commit [`215ee0dc`](https://github.com/zam-os/zam/commit/215ee0dc470436bc38286b52fad5e5f8630db8d4)
found no FOS or BOS English cell, so this package needs no review-history mapping.
The repository cell validator and the package import check exercise the pinned
`zam-core` and verify enrolment, lesson links and repeat installation.
