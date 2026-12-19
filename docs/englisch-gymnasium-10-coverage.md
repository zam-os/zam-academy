# Grade 10 Gymnasium English (Bavaria)

The package serves the sixth year of English at a Bavarian Gymnasium. One
Fachlehrplan applies to **both language sequences** (1. und 2. Fremdsprache) and
to all Ausbildungsrichtungen; it has no Profilbereich, so no lesson carries
`tracks` and no atom binds a `track`. Because the plan is shared, this single
package covers both sequences; a later `englisch-2fs-gymnasium-10` package must
not map the same legacy items again.

## Curriculum and learning path

The official Fachlehrplan pages were fetched on 2026-12-04 with
`curl -sL --compressed -A "Mozilla/5.0"`. Their byte-exact snapshots are in
[`englisch-gymnasium-10/tests/fixtures/`](../englisch-gymnasium-10/tests/fixtures/):

| Page | SHA-256 |
| --- | --- |
| [Grade 10][e10] (one plan for both language sequences) | `b5df8660245c9a1b8dc3ea8028acbc083bc0e51dd70628aeca4ae4b619a9a3bd` |
| [Grade 9, 1. Fremdsprache][e9] (neighbour, before) | `641e981175255eac9a9d1eb4dd924cdf0506d08446baefc46d3fea34ca4bdd9c` |
| [Grade 11][e11] (neighbour, after) | `dc85d863bccb6909b902f23fa041427112a3f2aff2d09ae76ad942f5ab2527fe` |

The Grade 10 page specifies no hours per learning area. The
[coverage matrix](../englisch-gymnasium-10/coverage.json) indexes 39 top-level
expectations and topic entries (E10-01 to E10-39); the grammar sublist stays part
of its expectation (E10-16). `npm test` runs `scripts/check-curriculum.mjs`, which
compares every whitespace-normalised `competence` with the snapshot
(`39 verbatim curriculum rows found`) and checks all three hashes. 23 rows are
implemented and 16 supported; supported rows name what stays in class (live
conversation and presentation, authentic recordings and films, a class novel,
independent research).

Grade 9 introduced the new grammar (non-defining and comment clauses, participle
clauses, -ing forms, emphasis, reported speech in all tenses). Grade 10 lists
grammar only as **"Wiederholung und Vertiefung nach Bedarf"** — tense sequence,
passive, conditionals, reported speech and adjective/adverb — so the six structure
lessons are revision, not new grammar. Grade 11 covers colonisation and the
colonial legacy, postcolonial developments (Canada, India, South Africa), the 2020
Black Lives Matter mass protests, world cities and industrialisation/globalisation.
Grade 10 touches Black Lives Matter only as part of the African American situation
today and leaves the postcolonial and globalisation focus to Grade 11.

| Learning area | App activities |
| --- | --- |
| 1.1 Communicative skills | Two-pass listening with note taking (Scotland podcast), discussion with speech fillers and repair strategies, a Referat, oral mediation of a German podcast, written mediation of a German youth-culture article (Hotel Mama, Spießer), a Stellungnahme and a film review. |
| 1.2 Language resources | Revision of tense sequence, future forms, passive, conditionals, reported speech and adjective/adverb; phrasal verbs and idioms, false friends, topic vocabulary, varieties and register, pronunciation. |
| 2 Intercultural competence | Scotland (geography, history, parliament, society and stereotypes), the African American experience from slavery to today, youth values, mediation manners and register. |
| 3 Text and media competence | News vs opinion vs clickbait, report and comment, film camera/editing/sound, media risks, argument vocabulary, a Stellungnahme, creative writing, a film review, short story/fable/urban legend, literary tools, poem and song, drama. |
| 4 Learning methods | Note taking, self-evaluation and an error log, word inference with a monolingual dictionary, source checking with lateral reading. |
| 5 Topics and language awareness | Scotland; African Americans in the USA (slavery, Civil War, Civil Rights, King and Malcolm X, speech analysis, American Dream, Obama and Black Lives Matter); youth culture; Black Music and Punk Rock; current events; varieties and register; a novel as Ganzschrift and short literary forms. |

A schematic map of Scotland, timelines (Scottish history, slavery/Civil War,
Civil Rights, Black Music, USA today), comparisons and a film storyboard let
pupils explore each topic. All listening scripts, stories, the poem, the play,
the novel excerpt and the analysis texts are original exercises. Facts about
Scotland and the USA use the sources listed in
[`source-checks.json`](../englisch-gymnasium-10/source-checks.json); each title was
read from the fetched page. Pages that answered 403 or a challenge to scripts
(National Trust for Scotland, Library of Congress, Smithsonian Folkways,
ushistory.org, migrationpolicy.org) are not linked. The lessons give no current
statistics from memory; the American Dream and USA-today tasks ask pupils to
research at the Pew Research Center.

## Legacy cards (approved)

The [mapping](../englisch-gymnasium-10/replaces-de-by.json) was **approved by
Thomas on 2026-12-04** („Freigabe erteilt! Du darfst als Admin mergen!“, given in
the OpenCode session after the two open questions were put to him). The fixtures
match the bytes at zam-os/zam commit
`d1fcaaa1a391c7945f55c7808a6e68bd382706df`. The cell declares exactly the four
approved `replaces` and no `retired_items`; the histories ship with this first
publication.

### Grade 10 cell `de-by:gymnasium-10-englisch-rhetorik-stil-usa-21st-century`

| Item | Category | Decision |
| --- | :---: | --- |
| J01 | A | Replaced by `e10-speech-analysis-check`: the anaphora in King's *I have a dream*, against the same alliteration distractor. |
| J02 | B | The whole rhetoric composite (devices, ethos/pathos/logos, three-part analysis model) is kept with its full question_segments and sample_solution on `e10-speech-analysis-composite`. |
| J03 | C | Keep active. The Declaration of Independence as a founding document is Grade 8 content (E8-41); Grade 10 references it only as the root of the American Dream. |
| J04 | B | The whole USA-21st-century composite (American Dream, Civil Rights legacy, melting pot/salad bowl, checks and balances) is kept with its full question and sample_solution on `e10-american-dream-composite`. The checks-and-balances part revises Grade 8 E8-39. |

### Adopted neighbouring-grade item

| Cell | Item | Category | Decision |
| --- | --- | :---: | --- |
| `de-by:gymnasium-8-englisch-past-perfect-passive-indirect-speech-usa` | J03 | A | Replaced by `e10-civil-rights-check`: Martin Luther King Jr. delivered *I Have a Dream* at the 1963 March on Washington, against the same Abraham Lincoln distractor. The Civil Rights Movement is Grade 10 content (E10 LB 5). |
| same cell | J01, J02, J04 | C | Keep active, not claimed here. J01 (reported speech) was already transferred by `englisch-gymnasium-9`; J02 and J04 are composites that stay active as in the approved `englisch-gymnasium-8` mapping. |

Before proposing the adoption, `git grep` over `*/cell.json` and
`*/replaces-de-by.json` found Grade 8 J03 only as `keep-active` in
`englisch-gymnasium-8` (approved), `englisch-2fs-gymnasium-8` (proposal) and
`englisch-gymnasium-9` (approved). No package transfers or retires any item of the
Grade 10 cell. The Grade 9 cell is already mapped by `englisch-gymnasium-9`
(J01, J03 transferred) and kept active in `englisch-2fs-gymnasium-9`; this package
does not touch it. Grade 8 J01 (reported speech) was transferred by
`englisch-gymnasium-9` and is not claimed here.

**Result:** 4 replaces (2 A, 2 B) and 4 C keep-active; nothing is retired.
`scripts/validate-migration.mjs` installs both legacy cells and this cell in
throw-away libraries: the four histories move unchanged, the four old items leave
active reviews, the four C cards stay active, all 92 cards enrol fresh, repeated
installs change nothing, and a learner holding cards on an old item and its
successor makes the install refuse and roll back.

[e9]: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/englisch/1-fremdsprache
[e10]: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/englisch
[e11]: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/englisch