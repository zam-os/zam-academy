# Grade 8 Gymnasium English (first foreign language)

The package is for the fourth year of English at a Bavarian Gymnasium.
The common Fachlehrplan applies across school tracks. The existing
`englisch-2fs-gymnasium-8` package serves the second-foreign-language curriculum.

## Curriculum sources

The three live LehrplanPLUS pages were checked on 2026-11-29.
The Fachlehrplan specifies no hours per learning area.

| Page | SHA-256 |
| --- | --- |
| [Grade 7, first foreign language][e7] | `a11d68521059288f18a2edb3059aa78de16d18e26c26bee06505615c619d3ca3` |
| [Grade 8, first foreign language][e8] | `8cd6b4d9288c4850da390823734e80ae19ce56cf583df8ad832dfaf3290d022c` |
| [Grade 9, first foreign language][e9] | `641e981175255eac9a9d1eb4dd924cdf0506d08446baefc46d3fea34ca4bdd9c` |

Grade 7 supplies the past perfect, the contrast between simple and progressive
perfect forms, conditionals and introductory reported statements. Reuse them
where Grade 8 exercises need them. Grade 8 develops noun and article use,
adjectives used as nouns, agreement, adverb placement, gerunds and
infinitives, verbs with two objects and the passive across tenses. Full
reported speech and participle clauses are Grade 9 targets. [Grade 7
Fachlehrplan][e7], [Grade 8 Fachlehrplan][e8], [Grade 9 Fachlehrplan][e9]

## Planned learning path

| Learning area | Lessons and activities |
| --- | --- |
| 1.1 Communicative skills | Two-pass listening with a Canadian teen interview, extensive reading with a short mystery, conversation and repair strategies, a London walking-tour talk, travel blog and school newspaper writing, and oral and written mediation for an exchange visit. |
| 1.2 Language resources | Article use, adjectives used as nouns and agreement, adverb position, gerunds as subjects, verb and preposition patterns, meaning changes with `stop` and `remember`, two-object verbs, passive across tenses, collocations, vocabulary and pronunciation. Show the changed meaning with paired scenes and the passive with a highlighted subject and verb chain. |
| 2 Intercultural competence | Compare teenage experiences across the UK, USA and Canada through exchange scenarios, examine interpretations from several viewpoints and practise a response to a misunderstanding. |
| 3 Text and media competence | Distinguish fact from fiction, follow hyperlinks in a simulated city guide, analyse a storyboard, write a formal request or review, and revise a text for its audience. |
| 4 Learning methods | Choose when to read for gist or detail, infer words from context and word formation, practise dictionary lookups with sample entries, revise an error log and check source provenance before relying on a claim. |
| 5 Topics and language awareness | Use maps for life in London and regional differences in Canada, a comparison for UK and US institutions, and a timeline for the Boston Tea Party, the Declaration of Independence and westward expansion. Include Inuit, First Nations and Native American perspectives, English varieties, register, idioms and a guided current-events source comparison. |

The browser app can model strategies and provide rehearsal, examples and
feedback. Class or partner work supplies live discussion, unrehearsed
mediation, authentic audio and film, independent research, presentation
feedback and extended reading. The coverage matrix will distinguish these
forms of support from app exercises.

## First grammar lessons

The first three lessons use the Grade 7 English shell's data shapes. Each
lesson has a worked example, an interactive comparison with three workshop
goals, a quick check, two short answers and a guided and transfer task.
The lesson and explorer data live in
[`src/curriculum`](../englisch-gymnasium-8/src/curriculum/).

| Grade 8 area | Lesson | What the interactive example shows |
| --- | --- | --- |
| 1.2 Grammar | `e8-gerund-infinitive-meaning` | A change after `stop` switches between ending an activity and pausing for a purpose. The `remember` example switches between looking back and remembering a task. |
| 1.2 Grammar | `e8-two-object-verbs` | A sentence can start with the recipient or the thing. An `explain` example marks the limit of the recipient-first pattern. |
| 1.2 Grammar | `e8-passive-across-tenses` | Changing the time context changes the form of `be`. The past participle stays in place. |

These lessons cover part of the grammar area. The remaining lessons, app
wiring, complete coverage matrix, ZAM cell and release checks are pending.

## Legacy cards

The existing Grade 8 legacy cell combines several curriculum levels. Its
reported-speech example uses full backshift, which belongs in Grade 9. The
grammar and US-history synthesis cards each combine targets that span several
lessons or grades. The standalone 1963 civil-rights card sits outside the
Grade 8 topic list. The second-foreign-language Grade 8 proposal leaves these
cards active. [Existing proposal](../englisch-2fs-gymnasium-8/replaces-de-by.json)

The Grade 7 history decisions are recorded in the existing [mapping][mapping7].
Grade 9 legacy item `01K8G9J0000000000000000J01` tests how `stop doing` and
`stop to do` change meaning, a Grade 8 expectation in both language tracks.
A future proposal needs a single package owner for that item before any
history can move. The first lessons use original examples.

[e7]: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/7/englisch/1-fremdsprache
[e8]: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/englisch/1-fremdsprache
[e9]: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/englisch/1-fremdsprache
[mapping7]: ../englisch-2fs-gymnasium-7/replaces-de-by.json
