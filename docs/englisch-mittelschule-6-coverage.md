# English 6 for Bavarian Mittelschule

The [package](../englisch-mittelschule-6/) follows the common Mittelschule year 6 syllabus. Six stages connect language work to UK and US cities, the home, school, leisure, travel and everyday communication.

![Harbour map with Ella and Jay and the first six lessons](englisch-mittelschule-6/journey.jpg)

## Curriculum evidence

The [coverage matrix](../englisch-mittelschule-6/coverage.json) links 65 verbatim entries across E6 1–5 to 36 lessons. Each entry describes the evidence available in the lesson. The check on 2026-12-28 covered [year 6](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/6/englisch), [year 5](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/5/englisch) and [year 7 Regelklasse](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/7/englisch/regelklasse).

- **46 implemented** entries have direct practice. Examples include reading a timetable to identify an event, explaining course conditions to a German speaker, working with quantities and comparing two towers.
- **19 supported** entries need additional practice. These include real listening and viewing, live conversation, sustained vocabulary growth, independent work with a dictionary, presenting to an audience and working with current topics. Five lessons have scripts for a local English voice or a reading partner. The app cannot judge pronunciation.
- The review of the short steps and writing prompts moved rows 4, 14, 40, 47, 48, 50, 52 and 54 to *supported*. For example, assembling a question about a place and time still leaves the learner to practise answering freely with a partner.

Year 5 provides the UK capitals, numbers through 100, subject pronouns, the simple present and the simple past. This package adds further cities, numbers through 1,000, dates through the 31st, object pronouns, the present progressive, the will-future and place before time. The year 7 boundary leaves the present perfect, going-to future, past progressive, comparison with *more* and *most*, *should*, reflexive and relative pronouns and *much* versus *many* for later.

The [source list](../englisch-mittelschule-6/src/curriculum/outline.json) contains 30 links. These include the curriculum and profile, statistical and government sources, weather services, city information and dictionaries. They are references for readers. The offline lesson does not fetch them.

### Repeating the curriculum check

Run `node scripts/check-curriculum.mjs` in the package. It checks the three [pinned snapshots](../englisch-mittelschule-6/tests/fixtures/), searches the normalised year 6 text for every entry and checks the lesson references. With `CURRICULUM_DIR` set to a folder containing the downloaded files under the same names, it also compares their hashes and normalised text. The 2026-12-28 responses had different HTML including tracking code. Their normalised texts matched the existing snapshots. The matrix records both sets of SHA-256 values under `*_sha256` and `*_fixture_sha256`.

## Reading load and first interaction

[Version 0.0 lesson](englisch-mittelschule-6/before.jpg) · [Version 0.1 lesson](englisch-mittelschule-6/after.jpg)

The same `BROWSER_QA_PART=measure node scripts/verify-browser.mjs` run at 1280 × 800 examined 36 complete lesson pages in 0.0 and 576 individual views in 0.1. Use `BROWSER_QA_FILE` to select the earlier build. Each pair below gives the median and maximum. Entry measures use one opening view per lesson.

| Measure | 0.0 | 0.1 |
| --- | ---: | ---: |
| Lessons with an interactive picture on entry | 6 of 36 | 36 of 36 |
| Visible words in the main content | 549.5 / 687 | 70 / 118 |
| Words before the first learning action on entry | 183 / 250 | 29 / 35 |
| Share of visible text nodes below 14 px | 29% / 34% | 0% / 0% |

Counts include the lesson heading and navigation inside `main` and exclude SVG and select elements. They cover default views with optional readings closed and before feedback. The separate `studio` check tests the open step across five theme and width combinations, including scaled SVG labels, overflow and contrast over plain backgrounds. The `positions` check tests the start and first action on two laptops and a phone. See the [package checks](../englisch-mittelschule-6/README.md#building-and-checking).

## ZAM cards and legacy inventory

The 36 lesson IDs still resolve to the 36 atoms and 109 items in the [original cell](../englisch-mittelschule-6/cell.json). The lesson review identified three wording issues worth checking separately. The connected speech example should distinguish the consonant boundary in *old castle* from *an old*. The Polish cognate of *salad* is *sałatka*. The plural subject *clothes* takes *are* in the given gap, while other sentences can use other verbs. The published cards remain unchanged.

The [inventory](../englisch-mittelschule-6/replaces-de-by.json) records the check of [zam-os/zam at 1ff016c](https://github.com/zam-os/zam/tree/1ff016cfd7a0765c5338eb4248d0c14f3b92261c) on 2026-11-19. It found no `de-by:mittelschule-*` cells in `tests/fixtures/legacy/` or `src/kernel/library/bundled-cells.ts`. Realschule and Gymnasium mappings belong to their own packages. This proposal has no sources or rows, `approved` remains `null` and the cell replaces or retires no items.
