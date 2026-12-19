# Grade 11 Gymnasium German curriculum and history

The package follows the [Bavarian LehrplanPLUS Fachlehrplan for Grade 11](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/deutsch), fetched on 2026-12-06 (SHA-256 `a57b1ce1…66fe`, byte-identical to the Grade 11 neighbour page stored in `deutsch-gymnasium-10`, saved gzipped in [tests/fixtures/zam-deutsch11-lehrplan.html.gz](../deutsch-gymnasium-11/tests/fixtures/zam-deutsch11-lehrplan.html.gz)). The file [coverage.json](../deutsch-gymnasium-11/coverage.json) records all 43 expectations verbatim with their lesson references; `node scripts/check-curriculum.mjs` re-extracts them from the stored page and compares them in order. The online curriculum gives no hours for these units and defines no separate MuG profile area in Grade 11.

| Lernbereich | Scope | Expectations | Lessons |
| --- | --- | ---: | ---: |
| D11 LB 1 · Sprechen und Zuhören | All Ausbildungsrichtungen | 9 | 10 |
| D11 LB 2 · Lesen – mit Texten und weiteren Medien umgehen | All Ausbildungsrichtungen | 13 | 19 |
| D11 LB 3 · Schreiben | All Ausbildungsrichtungen | 13 | 13 |
| D11 LB 4 · Sprachgebrauch und Sprache untersuchen und reflektieren | All Ausbildungsrichtungen | 8 | 8 |

Fifteen expectations are marked `supported`: all of LB 1 except 1.3.1 (the two listening items, presentation, rhetoric, debate moderation and scenic acting), out-of-class reading and media tie-ins (2.1.1), productive/creative projects (2.2.4), reading a complete Enlightenment/Sturm-und-Drang work plus a graphic novel or film (2.2.5), film/audio artworks (2.4.2), live note-taking (3.1.3), operating word-processing and presentation software (3.1.5) and collaborative team revision (3.3.2). Their lessons provide worked models, interactive visuals and tasks and state explicitly which practice stays in class or outside the app (including work for the Wissenschaftswoche). The package ships no audio recordings; the two listening texts (`d11-zuhoeren-diskurs`, `d11-hoertext-vertiefen`) are read aloud by another person before disclosure.

The primary literary texts quoted in lessons were fetched and verified against the pages listed in [source-checks.json](../deutsch-gymnasium-11/source-checks.json): Andreas Gryphius' „Thränen deß Vaterlandes Anno 1636“ and „Abend“ (1650), Gotthold Ephraim Lessing's „Emilia Galotti“ (1772, Act 1, Scenes 1 and 6), Johann Wolfgang von Goethe's „Prometheus“ (late version), „Willkommen und Abschied“ (1775) and „Die Leiden des jungen Werther“ (1774, May 10 letter, Projekt Gutenberg), and Friedrich Schiller's „Kabale und Liebe“ (1784, Act 1, Scenes 1 and 2). Reference works linked are the Rat für deutsche Rechtschreibung („Amtliches Regelwerk“) and the DWDS.

## Boundaries to Grades 10 and 12/13

Both neighbouring curricula were fetched and stored with their hashes: [Grade 10](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/deutsch) (SHA-256 `35b8c6ca…2c26`, identical to `deutsch-gymnasium-10`) and [Grade 12/13](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/deutsch/regulaer) (fetched on 2026-12-06, SHA-256 `40f6a1b3…77f0`).

- **Built on Grade 10.** Grade 10 taught the four-sides model on misunderstandings, Kant and Lessing's „Nathan der Weise“, the novella and sonnet form, essays, excerpts and citations, language registers and change, and infinitive commas. Grade 11 lessons mark direct continuities as „Wiederholung aus D10“ and deepen them: communication analysis extends to digital discourse and unfair tactics (1.3.1, 4.1.2), Enlightenment critique deepens in Lessing's bourgeois tragedy „Emilia Galotti“ (2.2.2), reading strategies include academic source criticism and excerpts for the Wissenschaftswoche (2.1.3, 3.1.4), sentence grammar adds Satzklammer, Ausklammerung, pro-forms and deixis (4.2.2), and nominalisation/abstraction supports linear and non-linear writing (4.2.3).
- **New in Grade 11.** Systematic historical framing across Baroque (Gryphius), Enlightenment (Lessing) and Sturm und Drang (Goethe, Schiller); reflecting on epoch labels as scholarly constructs and on literary canonisation (2.2.2); alterity in 17th/18th-century drama and poetry (2.2.1); genre-specific drama stage analysis and subjective epistolary perspective (2.2.3); narrative/framing analysis in pragmatic texts (2.3.3); Karl Bühler's Organon model and sign conventions (4.2.1); and systematic error-profile analysis using the Amtliches Regelwerk (4.3.1).
- **Left to Grade 12/13.** Weimar Classicism, Romanticism (Novalis, Schlegel, Eichendorff), Dark Romanticism (E.T.A. Hoffmann), 19th-century Poetic Realism (Fontane), Modernism (Kafka, Thomas Mann) and contemporary literature belong to Q12/13 and are excluded here.

## Legacy review history (`approved`)

The [mapping inventory](../deutsch-gymnasium-11/replaces-de-by.json) is approved (`"approved": "2026-12-06"`, Thomas's confirmation on 2026-12-06) and `cell.json` declares no `replaces` and no `retired_items`. It inventories all 4 items of `de-by:gymnasium-11-deutsch-romantik-sehnsucht-schauerromantik-realismus` (LF snapshot SHA-256 `a4dcb351…20c0`, `zam-os/zam` commit `215ee0dc`):

| Old item | Category | Action | Reason |
| --- | --- | --- | --- |
| `01K8GBC0000000000000000J01` Blaue Blume (Novalis) | C | keep-active | Romanticism belongs to Grade 12/13 under G9 LehrplanPLUS; Grade 11 treats 17th/18th-century Baroque, Enlightenment and Sturm und Drang. |
| `01K8GBC0000000000000000J02` Romanticism epoch synthesis | C | keep-active | Multi-part synthesis on Romanticism (Schlegel, Novalis, Eichendorff); taught in Grade 12/13, not Grade 11. |
| `01K8GBC0000000000000000J03` Hoffmann „Der Sandmann“ | C | keep-active | Dark Romanticism belongs to the Romanticism unit in Grade 12/13, not Grade 11. |
| `01K8GBC0000000000000000J04` Hoffmann & Fontane synthesis | C | keep-active | Multi-part synthesis on Dark Romanticism and Poetic Realism (19th century); taught in Grade 12/13, not Grade 11. |

[scripts/validate-cell.mjs](../deutsch-gymnasium-11/scripts/validate-cell.mjs) verifies in disposable libraries with `zam-core@0.54.0` that installing `deutsch-gymnasium-11/cell.json` leaves all four legacy cards and their review logs untouched and active.

### Neighbouring-grade cells

| Cell | Decision |
| --- | --- |
| `de-by:gymnasium-10-deutsch-expressionismus-episches-theater-brecht` | Inventoried and approved by `deutsch-gymnasium-10`; not taken over. |
| `de-by:gymnasium-12-deutsch-literatur-der-moderne-kafka-verwandlung-thomas-mann` | Literary Modernism (1890–1933) belongs to Grade 12/13; not taken over. |
