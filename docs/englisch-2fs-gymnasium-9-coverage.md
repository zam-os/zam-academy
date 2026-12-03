# English 9 Gymnasium, second foreign language

The [grade 9 second-language Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/englisch/2-fremdsprache) applies across all Bavarian Gymnasium pathways where English is taught as the second foreign language (fourth year after Grundschule English and grades 6–8 as second foreign language). The ISB page specifies no hour allocations per Lernbereich. It builds on grade 8 as second foreign language (present perfect, past perfect, conditionals II/III, gerund/infinitive patterns, passive voice, Canada, Wales, Tudor/US history); grade 10 has one plan for both language sequences and only revises this grammar, so its topics do not appear here.

The [curriculum matrix](../englisch-2fs-gymnasium-9/coverage.json) records `45` verbatim top-level competency expectations and curriculum blocks (`E9S-01`–`E9S-45`), mapped bidirectionally to `40` interactive core lessons (`e9s-*`) across seven stages and `120` linked ZAM cards (`3` per atom). Of the `45` rows, `25` are marked `implemented` (grammar, lexis, regional/career workshops, text forms and strategy checks directly practised in the app) and `20` are marked `supported` (classroom-dependent competences where the app provides transcripts, models, checklists or criteria).

| Lernbereich | Coverage summary |
| --- | --- |
| E9 1.1 · Kommunikative Kompetenzen | Listening on longer authentic-style passages (`en-AU`/`en-US`/`en-GB`/`en-NZ` local playback and partner transcripts), gist and attitude reading, discussion with interruptions and backchannel signals, short talk and video application, letter to the editor and application letter, oral and written mediation (city tour, interview, Australia blog, Bavarian school chart) |
| E9 1.2 · Verfügen über sprachliche Mittel | Thematic lexis (Australia, London, schools, careers, consumption, sustainability), commenting linking words (`moreover`, `frankly`), conversational phrases (`So do I` / `Me neither`), visual-description vocabulary, AUS/NZ varieties, non-defining and commenting relative clauses, participle clauses, `-ing` survey versus infinitive, `would`/`used to`, tense and future surveys, `do`-emphasis, indirect speech in all tenses, articles and substantivised adjectives |
| E9 2 · Interkulturelle Kompetenzen | Australia geography/history, Aboriginal perspectives, postcolonial Commonwealth, New Zealand excursion, diverse and central London, UK/US school and political systems, values reflection on consumption and sustainability |
| E9 3 · Text- und Medienkompetenz | News report/comment/letter distinction, fact versus opinion, short story, poem/song/short play, creative continuations, film sequence analysis (camera, sound, subtitles), commercials and critical source checks |
| E9 4 · Methodische Kompetenzen | Word formation and word webs, dictionary use after inferencing, extensive/intensive reading, note taking, independent research with dated source audits and error awareness |
| E9 5 · Themengebiete & Sprachreflexion | Australia and New Zealand, London as world city and centre, UK/US education and politics, world of work (internship, holiday job, stay abroad), youth consumption/media and sustainability, current events, figurative language (idioms German/English), sentence linking, English as lingua franca, specialist register and minority languages, short literary forms |

## Classroom scope (`supported` rows)

Authentic native-speaker recordings and film with original soundtrack, spontaneous live discussion and job interviews, live presentations, extensive reading of complete youth novels, independent external dictionary/web research and individual teacher feedback on free texts belong in classroom teaching and cannot be substituted by the offline app. For those `20` `supported` rows, the app delivers structured partner scripts, local browser playback in four accents, clickable map/timeline/flow explorers, model texts and self-check criteria as preparation for class.

## Curriculum & map snapshots

On 3 December 2026, `node englisch-2fs-gymnasium-9/scripts/check-curriculum.mjs` matched `45` of `45` verbatim curriculum strings (`0 not found`, whitespace normalized) against the fetched LehrplanPLUS grade 9 HTML and verified all neighbouring-grade HTML byte hashes:

| Snapshot | URL | SHA-256 |
| --- | --- | --- |
| Grade 8 (2. Fremdsprache) | `.../gymnasium/8/englisch/2-fremdsprache` | `8dd4dc1d9f0f67dc7b673fa4e000ffc620b25cec0889122e8baf4b7973666f06` |
| Grade 9 (2. Fremdsprache) | `.../gymnasium/9/englisch/2-fremdsprache` | `6dccf8a5404e15f1fddba3d75916d2ed2f598d11f1818cf1f6023eddcd97fcf2` |
| Grade 10 (both sequences) | `.../gymnasium/10/englisch` | `b5df8660245c9a1b8dc3ea8028acbc083bc0e51dd70628aeca4ae4b619a9a3bd` |

Great Britain coastlines in the London workshop map use simplified public-domain geometry from [Natural Earth Admin 0 Map Units](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-details/) (v5.1.2); schematic SVG learning sketches represent Australia and New Zealand.

## Verified external sources

Every source link selectable in lessons was fetched once and verified against its real `<title>` (recorded in [`source-checks.json`](../englisch-2fs-gymnasium-9/source-checks.json), checked `2026-12-03`):

| ID | Fetched `<title>` | URL |
| --- | --- | --- |
| `lp` | `LehrplanPLUS - Gymnasium - 9 - Englisch - Fachlehrpläne` | <https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/englisch/2-fremdsprache> |
| `australia` | `Australia - Wikipedia` | <https://en.wikipedia.org/wiki/Australia> |
| `australia-history` | `History of Australia - Wikipedia` | <https://en.wikipedia.org/wiki/History_of_Australia> |
| `aboriginal` | `Aboriginal Australians - Wikipedia` | <https://en.wikipedia.org/wiki/Aboriginal_Australians> |
| `commonwealth` | `Commonwealth of Nations - Wikipedia` | <https://en.wikipedia.org/wiki/Commonwealth_of_Nations> |
| `new-zealand` | `New Zealand - Wikipedia` | <https://en.wikipedia.org/wiki/New_Zealand> |
| `london` | `London - Wikipedia` | <https://en.wikipedia.org/wiki/London> |
| `london-culture` | `Culture of London - Wikipedia` | <https://en.wikipedia.org/wiki/Culture_of_London> |
| `uk-education` | `Education in the United Kingdom - Wikipedia` | <https://en.wikipedia.org/wiki/Education_in_the_United_Kingdom> |
| `usa-education` | `Education in the United States - Wikipedia` | <https://en.wikipedia.org/wiki/Education_in_the_United_States> |
| `uk-gov` | `How government works - GOV.UK` | <https://www.gov.uk/government/how-government-works> |
| `usa-gov` | `Branches of the U.S. government \| USAGov` | <https://www.usa.gov/branches-of-government> |

No teacher videos are included; adding and verifying them is a separate step. No third-party requests are made by the app.

## Legacy ZAM cards (`replaces-de-by.json`)

[`englisch-2fs-gymnasium-9/replaces-de-by.json`](../englisch-2fs-gymnasium-9/replaces-de-by.json) was approved by Thomas on 2026-12-03 (`"status": "approved"`, `"approved": "2026-12-03"`, source recorded in the file). As approved, `englisch-2fs-gymnasium-9/cell.json` (`2026.12.1`) declares **neither `replaces` nor `retired_items`**: all four items stay active here, and no history moves in this cell.

The byte-exact snapshot `tests/fixtures/de-by-gymnasium-9-englisch-participles-gerund-british-empire-commonwealth-kvt.json` comes from `zam-os/zam` commit `d1fcaaa1a391c7945f55c7808a6e68bd382706df` (`tile_id`: `de-by:gymnasium-9-englisch-participles-gerund-british-empire-commonwealth`, version `2026.08.1`, SHA-256 `8e8b38879bab3c7b221d92c541c88479f59d8e7d79c95449e56f74b2c5fe4bf1`):

| Legacy item | Category | Proposed action | Proposed successor | Reason |
| --- | :---: | --- | --- | --- |
| `01K8G9J0000000000000000J01` | C | `keep-active` | — (transferred in `englisch-gymnasium-9` as `e9-ing-forms-check`) | Already transferred with approval in `englisch-gymnasium-9` (2026-11-30); this cell must not claim the history a second time. |
| `01K8G9J0000000000000000J02` | C | `keep-active` | — | Three-part composite (participle clauses, gerund/infinitive contrasts, modal auxiliaries in the past). Modal-past forms are outside E9 second-language grammar, and no single card preserves the whole prompt. |
| `01K8G9J0000000000000000J03` | C | `keep-active` | — (transferred in `englisch-gymnasium-9` as `e9-commonwealth-check`) | Already transferred with approval in `englisch-gymnasium-9` (2026-11-30); this cell must not claim the history a second time. |
| `01K8G9J0000000000000000J04` | C | `keep-active` | — | Four-part Empire-to-Commonwealth-to-multicultural-Britain composite (peak Empire, Gandhi 1947, Wind of Change, Windrush 1948). No single successor preserves the whole arc. |

### Neighbouring-grade `de-by` check

The grade 8 cell `de-by:gymnasium-8-englisch-past-perfect-passive-indirect-speech-usa` is already inventoried in [`englisch-2fs-gymnasium-8/replaces-de-by.json`](../englisch-2fs-gymnasium-8/replaces-de-by.json) (proposal-only, all Category C `keep-active`) and is not claimed here. The neighbouring grade 8 cell J01 (indirect speech) is likewise already transferred in `englisch-gymnasium-9` (`e9-reported-statements-check`) and is not claimed here. Thomas approved this inventory on 2026-12-03; the approval records the keep-active decision and no second transfer takes place.
