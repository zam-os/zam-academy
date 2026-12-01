# Grade 9 Gymnasium German curriculum and history

The package follows the [Bavarian LehrplanPLUS Fachlehrplan for Grade 9](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/deutsch), fetched on 2026-11-30 (SHA-256 `ffb20be5…0ff`, stored gzipped in the package fixtures). The file [coverage.json](../deutsch-gymnasium-9/coverage.json) records all 48 expectations verbatim with their lesson references; `node scripts/check-curriculum.mjs` re-extracts them from the stored page and compares them in order. The online curriculum gives no hours for these units.

| Lernbereich | Scope | Expectations | Lessons |
| --- | --- | ---: | ---: |
| D9 LB 1 · Sprechen und Zuhören | All Ausbildungsrichtungen | 9 | 9 |
| D9 LB 2 · Lesen – mit Texten und weiteren Medien umgehen | All Ausbildungsrichtungen | 14 | 15 |
| D9 LB 3 · Schreiben | All Ausbildungsrichtungen | 13 | 11 |
| D9 LB 4 · Sprachgebrauch und Sprache untersuchen und reflektieren | All Ausbildungsrichtungen | 8 | 10 |
| D9 LB 5 · Profilbereich am MuG | Musisches Gymnasium (`tracks: ["MuG"]`, atom `curricula` bindings with `track: "MuG"`) | 4 | 4 |

Sixteen expectations are marked `supported`: all of LB 1, the reading of complete works (2.1.1, 2.2.6), the use of online media (2.4.1), word-processing and team revision (3.1.5, 3.3.2) and the MuG staging and additional complete work (5.1, 5.3). Their lessons provide worked models and tasks and name the practice that stays in class: live discussions and debates, presentations, performances, listening to authentic audio, research and reading whole books. The package ships no recordings; the two listening texts are read aloud by another person.

## Boundaries to Grades 8 and 10

The neighbouring curricula were fetched on the same day ([Grade 8](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/deutsch), [Grade 10](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/deutsch)) and are stored with their hashes.

- **Built on Grade 8.** Grade 8 taught linear argumentation with the 3B schema, a simple channel-and-style view of communication, text cohesion, subordinate clauses and indirect speech. Grade 9 extends this to antithetical and topic-based Erörterung with a formal outline (3.2.6), commentary and Erörterung with material (3.2.5), the Konjunktiv II substitute and reporting verbs (4.2.3), the sender-receiver model for misunderstandings (1.3.1) and the four-sides model for manipulation (4.1.2).
- **New in Grade 9.** Narrator position, interior monologue and free indirect speech, signals of fiction, motivation of plot (2.2.3), historicity (2.2.2), hypertext structure (2.3.2), clichés and discriminatory language (4.1.1), medial and conceptual orality (4.1.2), distancing and evaluation (4.1.3) and commas with additions (4.3.1, Amtliches Regelwerk 2024 § 72).
- **Left to Grade 10.** The Enlightenment, novellas, sonnets, the essay, excerpts, the distinction of content and relationship level, language change and nominal style in outlines. Grade 10 3.2.6 asks learners to vary argument types; the Grade 9 lesson on argument quality (2.3.3) introduces fact, authority and value arguments only as the support whose quality is judged.

## Legacy review history

Thomas approved the card mapping on 2026-11-30 himself, in the chat of the Claude Code session that coordinates the Gymnasium 9 packages: „Ich gebe die Kartenzuordnung frei“ and „ich nehme auch die Vorschläge zur Nachbarschaft an“. The approval was given before the mapping was drawn up and covers the history transfers of this mapping. The [mapping](../deutsch-gymnasium-9/replaces-de-by.json) inventories all four items of the Grade 9 cell against a byte-exact LF snapshot (`de-by-gymnasium-9-deutsch-eroerterung-literatur-weimarer-klassik`, SHA-256 `8a4e7d6e…a201`, zam-os/zam at `9befcb94`).

| Old item | Category | Action | Successor | Reason |
| --- | --- | --- | --- | --- |
| `01K8G9H0000000000000000J01` Autoritätsargument | A | replace | `d9-argumentqualitaet-check` | Same single retrieval: the argument type that cites recognised experts; both answers are Autoritätsargument. |
| `01K8G9H0000000000000000J02` argument types, fallacies, refutation, dialectical outline | C | keep-active | – | Multi-part synthesis; its parts are taught on separate cards and a history is never spread over several cards. |
| `01K8G9H0000000000000000J03` start of Weimar Classicism | C | keep-active | – | Literary history not taught in the Grade 9 LehrplanPLUS. |
| `01K8G9H0000000000000000J04` Weimar Classicism synthesis | C | keep-active | – | Literary history not taught in the Grade 9 LehrplanPLUS. |

The cell declares `replaces` only on `d9-argumentqualitaet-check` and no `retired_items`. `scripts/validate-migration.mjs` checks in disposable libraries that the card and its review rows move to the successor, the three C items stay active, a second install changes nothing, and a learner holding both cards makes the install refuse an automatic merge.

### Neighbouring-grade cells

Both neighbouring Deutsch cells were checked; none is taken into this mapping.

| Cell | Items | Decision |
| --- | --- | --- |
| `de-by:gymnasium-8-deutsch-eroerterung-drama-novelle-textanalyse` | J01–J04 | Already inventoried by `deutsch-gymnasium-8` (J01 replaced there, J02–J04 keep-active). J02 (linear and dialectical Erörterung) and J04 (five-act model, novella and short story) are multi-part prompts that no single Grade 9 card retrieves; J03 (Goethe's novella definition) belongs to Grade 10. |
| `de-by:gymnasium-10-deutsch-expressionismus-episches-theater-brecht` | J01–J04 | Expressionism and Brecht's epic theatre are not taught in Grade 9 (nor named in the Grade 10 LehrplanPLUS); no successor exists here. |
