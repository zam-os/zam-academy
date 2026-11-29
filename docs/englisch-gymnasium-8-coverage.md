# Grade 8 Gymnasium English (first foreign language)

The package serves the fourth year of English at a Bavarian Gymnasium.
One Fachlehrplan applies across the school tracks. The separate
[`englisch-2fs-gymnasium-8`](../englisch-2fs-gymnasium-8/) package serves the
second-foreign-language curriculum.

## Curriculum and learning path

The three official Fachlehrplan pages were fetched on 2026-11-29. Their
byte-exact snapshots and SHA-256 values are in the [package fixtures and
coverage matrix](../englisch-gymnasium-8/coverage.json). The Grade 8 page
specifies no hours per learning area. The matrix maps 44 top-level expectations
and topics, with 24 implemented and 20 supported. The local check compares
whitespace-normalised wording with the Grade 8 snapshot and verifies all
three hashes.

Grade 7 introduced the past perfect, present perfect contrasts, conditionals,
and introductory reported statements. Past perfect appears in Grade 8 texts
as prior knowledge. Full reported speech and participle clauses belong to
Grade 9. [Grade 7 Fachlehrplan][e7], [Grade 8 Fachlehrplan][e8], [Grade 9 Fachlehrplan][e9]

| Learning area | App activities |
| --- | --- |
| 1.1 Communicative skills | Two-pass listening, a longer detective story, conversation and short-talk rehearsal, a travel blog, and oral and written mediation. |
| 1.2 Language resources | Articles, adjectives used for groups, agreement, adverb placement, gerunds and infinitives, two-object verbs and the passive, vocabulary, stress and connected speech. |
| 2 Intercultural competence | Specific exchange experiences, considerate clarification, Canadian geography and Indigenous voices, and comparisons of public institutions. |
| 3 Text and media competence | Fact and fiction, a simulated hypertext, creative perspective changes, travel writing, a formal email, film framing and sound, and media verification. |
| 4 Learning methods | Gist and close reading, word formation and sense selection, personalised vocabulary, error logs and verification against two sources. |
| 5 Topics and language awareness | London’s Thames and Docklands, Mary Seacole, UK and US political institutions, Canada and Inuit Nunangat, American independence and the Cherokee relocations, current-events research, register and varieties. |

Maps, timelines, a bar chart and visual comparisons let pupils explore
the material. Live conversation, independent research, natural recordings
and films, extended reading and teacher assessment extend these activities.
The specific boundaries appear in the evidence column for each supported row.
The package keeps a sample current-events exercise offline and asks the pupil
to verify a fresh story independently. The [source checks](../englisch-gymnasium-8/source-checks.json)
record the page titles for the learner-facing links. The listening and
fictional classroom materials are original exercises.

## Legacy cards

Thomas approved the [legacy inventory][mapping8] on 2026-11-29. All four items
from the [Grade 8 legacy cell][legacy8] remain active (0 A, 0 B, 4 C). The
checked-in fixture matches the bytes at the cited ZAM revision.

| Item | Approved disposition and reason |
| --- | --- |
| J01 | Keep active. The full backshift retrieval belongs to Grade 9. |
| J02 | Keep active. The synthesis combines Grade 7 past perfect, Grade 8 passive and Grade 9 full reported speech. |
| J03 | Keep active. The 1963 March on Washington is outside this Grade 8 topic list. |
| J04 | Keep active. American founding history is only part of the older composite. |

The Grade 7 cell remains under the existing [approved Grade 7 decision][mapping7].
The [neighbouring Grade 9 cell][legacy9] includes one item, J01, whose
`stop doing` and `stop to do` distinction fits both Grade 8 language tracks.
Its ownership is a separate decision for the two Grade 8 packages. The other
items combine Grade 9 topics or concern the Commonwealth and the British
Empire. The new cell has no history links or retirements.

[e7]: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/7/englisch/1-fremdsprache
[e8]: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/englisch/1-fremdsprache
[e9]: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/englisch/1-fremdsprache
[legacy8]: https://github.com/zam-os/zam/blob/9befcb949a97ebdf9fc95c3cfa8a3befabc31244/tests/fixtures/curriculum/de-by-gymnasium-8-englisch-past-perfect-passive-indirect-speech-usa-kvt.json
[legacy9]: https://github.com/zam-os/zam/blob/9befcb949a97ebdf9fc95c3cfa8a3befabc31244/tests/fixtures/curriculum/de-by-gymnasium-9-englisch-participles-gerund-british-empire-commonwealth-kvt.json
[mapping7]: ../englisch-2fs-gymnasium-7/replaces-de-by.json
[mapping8]: ../englisch-gymnasium-8/replaces-de-by.json
