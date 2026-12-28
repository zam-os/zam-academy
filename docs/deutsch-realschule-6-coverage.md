# German 6 Realschule: curriculum and legacy inventory

The package follows the shared [Bavarian Grade 6 German Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/6/deutsch),
read live on 16 November 2026. German has one curriculum for this grade, without
separate Wahlpflichtfächergruppen. The page lists four Lernbereiche and fourteen
subsections; it specifies no hours for these areas. The package therefore records
`hours: null` rather than inventing allocations.

The [coverage matrix](../deutsch-realschule-6/coverage.json) contains all 61
expectations in source order, quoted verbatim after whitespace normalisation.
Each row identifies lessons, evidence and either `implemented` practice or
`supported` work that still needs an activity outside the app. Every lesson has
at least one expectation; no optional extensions are counted as curriculum.

The captured HTML is kept byte-exact, including its mixed line endings. Its
SHA-256 is `36499d79d3509ebd437df314bd8f1cdce66002c1c7928cea65575c9cfa859fe8`.
`npm run check:curriculum` verifies the hash, all 61 quotations, the neighbouring
curriculum snapshots, the legacy source snapshots and the audio/transcript
pairs. The live page titles and hashes of all five clickable sources are in
[source-checks.json](../deutsch-realschule-6/source-checks.json).

| Lernbereich | Lessons | Practice supplied |
| --- | ---: | --- |
| Speaking and listening | 8 | Route sketch, synthetic school-radio report, feedback, short-talk plan, reading delivery, conversation, interview and scenic interpretation |
| Reading and media | 13 | Reading strategies, main ideas, sagas, schwank, character evidence, perspective, poetry, reading records, non-fiction, chart/timetable, research and media judgement |
| Writing | 8 | Planning, purpose and paragraphs, narrative, object description, reasoned request, event report, process description and revision |
| Language and spelling | 21 | Foreign words, idioms, register, word classes, verb forms, six tenses, passive, prepositions, vocabulary, sentence structure, clauses and spelling strategies |

Since version 0.2 every lesson has five steps: a picture that reacts, short
explanations, three workshop rounds, one row of tasks and an own text compared
with a model. The row holds the quick check and three tasks with a tip, then two
voluntary bonus tasks. The evidence column of the matrix names these rounds and
tasks. The expectations, their lessons and their status are unchanged.

A lesson is complete with its workshop and the required tasks, in the area
*Writing* together with a text of the learner's own. The second writing task,
formerly level 2, stays voluntary. The app compares a draft only through the
learner's own checklist: it records practice and self-assessment, not
independently assessed writing quality. Editing a text invalidates an earlier
comparison. Progress is local to this package.

## Grade boundaries

The live [Grade 5 curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/5/deutsch)
and [Grade 7 curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/7/deutsch)
were also read and captured. Grade 5 already introduces fables and fairy tales,
word classes, five tenses, sentence constituents, simple clause structures,
das/dass and spelling strategies. These are revisited as preparation where
Grade 6 explicitly requires them. Ten topics are also part of
[German 5 Realschule](../deutsch-realschule-5/); their pictures, openings,
rounds, cases and tasks are new, and `tests/progression.test.ts` compares both
packages. Grade 6 adds or develops sagas and schwank,
Futur II, active/passive, all objects, modal and causal adverbials, relative
clauses, nominalisation and familiar Greek/Latin-root words. The matrix binds
these to the actual Grade 6 expectations, not to assumptions about novelty.

Grade 7 develops short stories, ballads, literary context, indirect speech with
indicative/subjunctive and more systematic adverbial/attributive clauses. This
package does not introduce a ballad-analysis course or an indirect-speech unit.
Its simple weil/obwohl examples serve Grade 6 clause relationships rather than
a six-type adverbial-clause taxonomy.

## Activities beyond the app

The synthetic listening passages are original practice models with optional
transcripts. They do not satisfy the authentic-media requirement by themselves.
A real short podcast, news or film contribution selected with a teacher remains
needed. The passages were rendered locally using the installed Anna computer
voice, and the build needs no speech service.

Real conversations, interviews, short talks, oral storytelling/reporting,
performances and feedback require other people. Independent library, dictionary
and source use requires actual materials. The reading record explicitly calls
for at least two complete children's/youth books by different authors. A plan,
a model text or an app checkmark does not certify that reading. Non-fiction,
magazines and real media reviews complement the fictional practice passages.

Teacher review and teacher videos remain open. In accordance with the package
standard, no teacher videos are added during package creation.

## Existing cards and review evidence

The [proposal](../deutsch-realschule-6/replaces-de-by.json) inventories every item
from these two Grade 6 cells in `zam-os/zam`:

- `de-by-realschule-6-deutsch-texte-bericht-vorgangsbeschreibung-kvt.json`: 4 items.
- `de-by-realschule-6-deutsch-wortarten-satzglieder-rechtschreibung-kvt.json`: 8 items.

Their exact LF-byte snapshots, source repository, commit and SHA-256 values are
pinned in the proposal. Four A candidates preserve the atomic retrieval for
present-tense process description, inflectable word classes, Plusquamperfekt and
the das/dass substitution test. Eight C rows retain the old items: their prompts
combine several retrievals or contain absolute rules that the new instruction
qualifies. No old history is divided across new cards.

Thomas approved 4 same-retrieval transfers on 2026-11-19. The published mapping uses `replaces` for those transfers. The 8 keep-active cards retain their review histories on their existing IDs. The attached migration check covers repeated installs and conflicting histories.

The neighbouring Grade 5 snapshots were checked against the already published
Grade 5 package and its mapping. The two active Grade 7 German cells were also
inspected: one combines content-summary/ballad prompts, the other combines
clause structures, adverbial-clause types and das/dass. They are not included in
this package's twelve-item proposal. Overlapping knowledge is not authority to
transfer their histories; any future cross-grade mapping needs a separate
explicit decision and must avoid duplicate ownership.

The migration validator uses disposable libraries and the published `zam-core` version pinned by CI. It checks fresh enrolment, four history transfers, all eight keep-active histories, idempotent installation and conflicting histories.

## Verification and publication

The package first appeared in the Academy catalog at 0.0. Version 0.1 publishes the four approved replacements. CI runs the package tests, offline and curriculum checks, browser checks and the migration validator.

Reproduce the package checks from `deutsch-realschule-6`:

```sh
npm ci
npm run typecheck
npm test
npm run check:curriculum
npm run package:zip
npm run test:browser
```

The browser script opens `dist/index.html` as a local file. Its part `lessons`
opens both texts of every lesson in both themes, confirms and reloads them and
decodes the recordings; the parts `studio` and `positions` check every step
against the limits for words, type size, contrast and position named in the
package README. The release checker compares the ZIP's embedded HTML
byte-for-byte with the build and checks all three starter scripts.
`tests/studio.test.ts` holds the expected sorting of every round a second time,
and `tests/bonus.test.ts` solves the tapping and typing tasks again and
recalculates timetable, reading plan, dictionary order and the route on the map.

From the repository root, run the existing catalog and registry tests and the
cell checks with `ZAM_CORE` pointing to the version pinned in CI:

```sh
node --test scripts/build-catalog.test.mjs scripts/academy-registry.test.mjs
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-cells.mjs
ZAM_CORE=file:///path/to/zam-core/dist/index.js node deutsch-realschule-6/scripts/validate-cell.mjs
```

The published cell is the input to the ZAM bundle sync. The ZAM release archives the superseded school-cell fixtures.
