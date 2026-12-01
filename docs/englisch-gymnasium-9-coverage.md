# Grade 9 Gymnasium English (first foreign language)

The package serves the fifth year of English at a Bavarian Gymnasium. One
Fachlehrplan applies to all Ausbildungsrichtungen; it has no Profilbereich, so
no lesson carries `tracks` and no atom binds a `track`. A later
`englisch-2fs-gymnasium-9` package will serve the second-foreign-language
curriculum of the same grade.

## Curriculum and learning path

The official Fachlehrplan pages were fetched on 2026-11-30 with
`curl -sL --compressed -A "Mozilla/5.0"`. Their byte-exact snapshots are in
[`englisch-gymnasium-9/tests/fixtures/`](../englisch-gymnasium-9/tests/fixtures/):

| Page | SHA-256 |
| --- | --- |
| [Grade 9, 1. Fremdsprache][e9] | `641e981175255eac9a9d1eb4dd924cdf0506d08446baefc46d3fea34ca4bdd9c` |
| [Grade 8, 1. Fremdsprache][e8] | `8cd6b4d9288c4850da390823734e80ae19ce56cf583df8ad832dfaf3290d022c` |
| [Grade 10][e10] (one plan for both language sequences) | `b5df8660245c9a1b8dc3ea8028acbc083bc0e51dd70628aeca4ae4b619a9a3bd` |

The Grade 9 page specifies no hours per learning area. The
[coverage matrix](../englisch-gymnasium-9/coverage.json) indexes 42 top-level
expectations and topic entries (E9-01 to E9-42); the grammar sublist stays part
of its expectation. `npm test` runs `scripts/check-curriculum.mjs`, which
compares every whitespace-normalised `competence` with the snapshot
(`42 verbatim curriculum rows found`) and checks all three hashes. 26 rows are
implemented and 16 supported; supported rows name what stays in class
(live conversation and presentation, authentic recordings and films, class
readers, independent research).

Grade 8 introduced `stop doing / to do sth.` and `remember doing / to do sth.`,
the passive in different tenses and verbs with two objects; Grade 9 repeats the
-ing forms as an overview ("Funktionen der -ing-Formen und Abgrenzung zu
Infinitivkonstruktionen (Übersicht)"). Grade 10 only revises grammar and moves
to Scotland, African Americans, youth culture and music, so none of its topics
appear here.

| Learning area | App activities |
| --- | --- |
| 1.1 Communicative skills | Two-pass listening with note taking (Perth, Rotorua), discussion strategies, a video application, a survey talk, oral mediation of exchange house rules, written mediation of a Bavarian school chart and of a German article on the consequences of colonisation, a letter to the editor and a covering letter. |
| 1.2 Language resources | Non-defining and comment clauses, would and used to, tense and aspect, future forms, participle clauses and shortened relative clauses, -ing forms against infinitives, emphasis with do and cleft sentences, reported statements, questions and requests, AUS/NZ vocabulary, conversational short answers, argument and coherence vocabulary, intonation. |
| 2 Intercultural competence | Australia and New Zealand, school systems in England, the USA and Bavaria, two views of 26 January, consumer values, manners and register in exchange and interview situations. |
| 3 Text and media competence | Advert analysis, report and comment, a viral post check, an original short story, short play and poem, a film storyboard, CV, covering letter and letter to the editor, a continuation from another point of view and a simulated interview. |
| 4 Learning methods | Note taking, an error log, word families and word formation, source checks with lateral reading. |
| 5 Topics and language awareness | Australia (geography, history, government, postcolonial developments and the Commonwealth, Aboriginal and Torres Strait Islander peoples) with an excursion to New Zealand, UK and US education, the world of work, teenage consumption and media use, a current-events exercise, sentence linking compared with German, English as a lingua franca, te reo Māori as a minority language, short literary forms. |

Maps of Australia and New Zealand, timelines, a bar chart and three scenes
(participle clauses, an advert, a film storyboard) let pupils explore each
topic. All listening scripts, stories, the play, the poem and the advert are
original exercises; the survey values are marked as invented. Facts about
Australia, New Zealand and the school systems use the sources listed in
[`source-checks.json`](../englisch-gymnasium-9/source-checks.json); each title
was read from the fetched page. Pages that answered 403 to scripts
(National Museum of Australia, AIATSIS, NZ History, Te Ara, EducationUSA,
ed.gov) are not linked. The lessons give no current statistics; the Commonwealth
lesson does not state a member count.

## Legacy cards

Thomas approved the mapping on 2026-11-30 in the Claude Code session that
coordinates the Gymnasium 9 packages: „Ich gebe die Kartenzuordnung frei“ and
„ich nehme auch die Vorschläge zur Nachbarschaft an“. Both statements were
given before the mapping was drawn up and cover the history transfers in this
package's own [mapping](../englisch-gymnasium-9/replaces-de-by.json),
including the adopted neighbouring-grade item. Result: 3 A, 0 B, 5 C; nothing
is retired. The fixtures match the bytes at zam-os/zam commit
`9befcb949a97ebdf9fc95c3cfa8a3befabc31244`.

### Grade 9 cell `de-by:gymnasium-9-englisch-participles-gerund-british-empire-commonwealth`

| Item | Category | Decision |
| --- | :---: | --- |
| J01 | A | Replaced by `e9-ing-forms-check`. The same German question about `He stopped smoking` against `He stopped to smoke`, the same answer and the same binary choice. |
| J02 | C | Keep active. The composite adds modal perfects (`must have done`), which the Grade 9 plan does not list; no single card keeps the whole prompt. |
| J03 | A | Replaced by `e9-commonwealth-check`: what the Commonwealth of Nations is today, a voluntary association of independent countries. |
| J04 | C | Keep active. The composite on the British Empire, decolonisation and multicultural Britain goes beyond the Australian focus of Grade 9. |

### Adopted neighbouring-grade item

| Cell | Item | Category | Decision |
| --- | --- | :---: | --- |
| `de-by:gymnasium-8-englisch-past-perfect-passive-indirect-speech-usa` | J01 | A | Replaced by `e9-reported-statements-check`. The same German question and answer: `Peter said that he had bought a new car the day before`. Reported speech in all tenses is Grade 9 content. |
| same cell | J02–J04 | C | Keep active, as in the approved `englisch-gymnasium-8` mapping. |

Before adopting the Grade 8 item, `git grep` over `*/cell.json` and
`*/replaces-de-by.json` on `origin/main` (4ad55e2) found it only as
`keep-active` in `englisch-gymnasium-8` (approved) and
`englisch-2fs-gymnasium-8` (proposal). No package transfers or retires any of
the Grade 9 items.

`scripts/validate-migration.mjs` installs both legacy cells and this cell in
throw-away libraries: the three histories move unchanged, the three old items
leave active reviews, the five C cards stay active, all 88 cards enrol fresh,
repeated installs change nothing, and a learner who holds cards on an old item
and its successor makes the install refuse and roll back.

### Decision for `englisch-2fs-gymnasium-9`

The Grade 9 cell does not say whether it belongs to the first or the second
foreign language, and the Grade 9 plans for both sequences teach the same
grammar and the same Australia topic. Following the Grade 7 and Grade 8 split
(each history moves at most once; the other package records the row as C),
this package owns the mapping of the whole Grade 9 cell and of Grade 8 J01:

- `englisch-2fs-gymnasium-9` must not declare `replaces` or `retired_items`
  for `01K8G9J0000000000000000J01`–`J04` or for
  `01K8G8J0000000000000000J01`.
- If it lists these items, it records them as C `keep-active` with a reference
  to `englisch-gymnasium-9`.

### Other neighbouring cells

- `de-by:gymnasium-10-englisch-rhetorik-stil-usa-21st-century` (J01–J04:
  anaphora in a Martin Luther King speech, a rhetoric composite, the
  Declaration of Independence, the American Dream) covers Grade 10 or Grade 8
  topics and stays outside this mapping.
- `de-by:gymnasium-7-englisch-grammar-present-perfect-modals-conditionals`
  stays under the approved Grade 7 mappings.

[e8]: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/englisch/1-fremdsprache
[e9]: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/englisch/1-fremdsprache
[e10]: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/englisch
