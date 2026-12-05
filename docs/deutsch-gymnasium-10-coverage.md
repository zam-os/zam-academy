# Grade 10 Gymnasium German curriculum and history

The package follows the [Bavarian LehrplanPLUS Fachlehrplan for Grade 10](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/deutsch), fetched on 2026-12-05 (SHA-256 `35b8c6ca…2c26`, stored gzipped in the package fixtures). The page fetched that day is byte-identical to the Grade 10 neighbour page that `deutsch-gymnasium-9` stored on 2026-11-30. The file [coverage.json](../deutsch-gymnasium-10/coverage.json) records all 49 expectations verbatim with their lesson references; `node scripts/check-curriculum.mjs` re-extracts them from the stored page and compares them in order. The online curriculum gives no hours for these units.

| Lernbereich | Scope | Expectations | Lessons |
| --- | --- | ---: | ---: |
| D10 LB 1 · Sprechen und Zuhören | All Ausbildungsrichtungen | 9 | 9 |
| D10 LB 2 · Lesen – mit Texten und weiteren Medien umgehen | All Ausbildungsrichtungen | 14 | 19 |
| D10 LB 3 · Schreiben | All Ausbildungsrichtungen | 14 | 14 |
| D10 LB 4 · Sprachgebrauch und Sprache untersuchen und reflektieren | All Ausbildungsrichtungen | 9 | 10 |
| D10 LB 5 · Profilbereich am MuG | Musisches Gymnasium (`tracks: ["MuG"]`, atom `curricula` bindings with `track: "MuG"`) | 3 | 3 |

Fourteen expectations are marked `supported`: all of LB 1 except 1.3.1, the reading of complete works and the theatre visit (2.1.1, 2.2.6), live note-taking (3.1.3), the use of word-processing and presentation software and team revision (3.1.5, 3.3.2), and the MuG staging (5.1). Their lessons provide worked models and tasks and name the practice that stays in class: live discussions, presentations, reading aloud, scenic play, performances, listening to authentic audio and reading whole books. The package ships no recordings; the listening text is read aloud by another person.

The texts quoted in lessons were checked against the fetched pages listed in [source-checks.json](../deutsch-gymnasium-10/source-checks.json): Kant's essay (Wikisource), Lessing's „Nathan der Weise“, Dritter Aufzug, and the fable „Der Rabe und der Fuchs“ (Projekt Gutenberg), Storm's „Der Schimmelreiter“, Gryphius' „Es ist alles eitel“ in the 1658 version and Heym's „Die Stadt“ (Wikisource), and Goethe's novella definition in Eckermann's conversation of 1827 (Projekt Gutenberg). Facts about works that are only named, not quoted (Mozart's „Die Zauberflöte“, 1791; Goya's etching „Der Schlaf der Vernunft gebiert Ungeheuer“, 1799), carry no link, because no page was opened for them.

## Boundaries to Grades 9 and 11

The neighbouring curricula were fetched ([Grade 9](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/deutsch), stored by `deutsch-gymnasium-9` on 2026-11-30 and reused byte-identically; [Grade 11](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/deutsch), fetched on 2026-12-05) and are stored with their hashes.

- **Built on Grade 9.** Grade 9 taught antithetical Erörterung with a formal outline, commentary and material-based Erörterung, the quality of fact, authority and value arguments, medial and conceptual orality, the sender-receiver and four-sides models, clichés and distancing, condensation and abstraction, and an error profile with commas for additions. Lessons that repeat these say „Wiederholung aus D9“ and extend them: argument types are varied and tested for soundness (3.2.6), the content and relationship level is applied to failed talk (1.3.1, 4.1.3), public and private communication is added to conceptual orality (4.1.2), nominalisation is used for outlines (4.2.3), and commas with infinitive groups follow the Amtliches Regelwerk (4.3.1).
- **New in Grade 10.** The Enlightenment (Kant, Lessing's Ringparabel), the novella with frame narrative, spatial semantics and focalisation (Storm), the sonnet and its modern use (Gryphius, Heym), digital literature, fictional and factual texts, literary evaluation, the essay, excerpts and quotations, language registers, language change and language contact, and language as a system.
- **Left to Grade 11.** Grade 11 discusses epochs as constructs using the Baroque, the Enlightenment and Sturm und Drang. Grade 10 reads Gryphius only as a sonnet and treats the Enlightenment through its ideas (2.2.2); it teaches no epoch division.

## Legacy review history

Thomas approved the [mapping](../deutsch-gymnasium-10/replaces-de-by.json) on 2026-12-05 in the Claude Code session that built this package: „Approve mapping“ for the four Grade 10 rows, then „Yes, move J03“ for Goethe's novella definition from the Grade 8 cell (`"status": "approved"`, `"approved": "2026-12-05"`). The cell (version 2026.12.1) declares two `replaces` and no `retired_items`. The mapping inventories all items of two legacy cells against byte-exact LF snapshots from zam-os/zam at `d1fcaaa1`: `de-by-gymnasium-10-deutsch-expressionismus-episches-theater-brecht` (SHA-256 `f4f452bb…fcf2`) and `de-by-gymnasium-8-deutsch-eroerterung-drama-novelle-textanalyse` (SHA-256 `4976d0ee…689c`, byte-identical to the snapshot in `deutsch-gymnasium-8`).

| Old item | Category | Action | Successor | Reason |
| --- | --- | --- | --- | --- |
| G10 `01K8GAA0000000000000000J01` Reihungsstil | A | replace | `d10-lyrik-modern-check` | Same single retrieval: the expressionist device that lines up unconnected impressions line by line; both answers are Reihungsstil. |
| G10 `01K8GAA0000000000000000J02` epoch profile of Expressionism | C | keep-active | – | Multi-part epoch synthesis; the Grade 10 LehrplanPLUS names no epoch besides the Enlightenment. |
| G10 `01K8GAA0000000000000000J03` Brecht's alienation effect | C | keep-active | – | Not in the Grade 10 or Grade 11 Fachlehrplan. |
| G10 `01K8GAA0000000000000000J04` epic and Aristotelian theatre | C | keep-active | – | Not in the Grade 10 or Grade 11 Fachlehrplan. |
| G8 `01K8G8H0000000000000000J01` 3B schema | C | keep-active | – | Already transferred by the approved `deutsch-gymnasium-8` mapping (2026-11-28); not transferred again. |
| G8 `01K8G8H0000000000000000J02` Erörterung synthesis | C | keep-active | – | Stays active as in the `deutsch-gymnasium-8` mapping; no single successor. |
| G8 `01K8G8H0000000000000000J03` Goethe's novella definition | A | replace | `d10-novelle-rahmen-check` | Same single retrieval: both answers are „eine sich ereignete, unerhörte Begebenheit“; the novella is a Grade 10 topic (2.2.3). |
| G8 `01K8G8H0000000000000000J04` drama and narrative synthesis | C | keep-active | – | Stays active as in the `deutsch-gymnasium-8` mapping; no single successor. |

The Grade 8 cell is listed whole so that the migration check can install it; only J03 changes. As with WR 8 and WR 10, the `deutsch-gymnasium-8` mapping stays as approved: it keeps J03 active, which means only that D8 does not transfer it. [scripts/validate-migration.mjs](../deutsch-gymnasium-10/scripts/validate-migration.mjs) (as in `deutsch-gymnasium-9`) installs both legacy cells in disposable libraries and checks that the two histories move unchanged to their successors, the two old ids leave active reviews, the six other items stay active, a repeated install changes nothing, and for each pair a learner holding cards on both ids makes the install refuse an automatic merge.

### Neighbouring-grade cells

| Cell | Items | Decision |
| --- | --- | --- |
| `de-by:gymnasium-8-deutsch-eroerterung-drama-novelle-textanalyse` | J01–J04 | J03 moves here (approved 2026-12-05, see above); J01, J02 and J04 stay as the `deutsch-gymnasium-8` mapping decided. |
| `de-by:gymnasium-9-deutsch-eroerterung-literatur-weimarer-klassik` | J01–J04 | Inventoried and approved by `deutsch-gymnasium-9`; not taken over. |
| `de-by:gymnasium-11-deutsch-romantik-sehnsucht-schauerromantik-realismus` | J01–J04 | Romanticism and Realism are not taught in Grade 10; not taken over. |
