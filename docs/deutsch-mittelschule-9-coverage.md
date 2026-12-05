# German 9 Mittelschule curriculum and legacy inventory

The package follows the Bavarian LehrplanPLUS for
[Regelklasse R9](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/deutsch/regelklasse)
and [Mittlere-Reife-Klasse M9](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/deutsch/mittlere-reife-klasse).
The official pages were retrieved on 2026-12-04. The complete HTML snapshots
are gzip-compressed in the package test fixtures. The checker verifies the
SHA-256 of the decompressed bytes and compares the competence list, in source
order, for every subsection. The official Deutsch curriculum gives no time
allocation for individual learning areas.

| Learning area | R9 rows | M9 rows | Application in the package |
| --- | ---: | ---: | --- |
| LB 1 Speaking and listening | 15 | 15 | Listen to a discussion and a radio play, test an interpretation, plan a talk, negotiate and adapt a scene. R9 adds a practice telephone interview. |
| LB 2 Reading, literature and media | 14 | 15 | Compare totals and rates, justify readings with quotations, choose a youth novel, compare source functions and test a storyboard inference. |
| LB 3 Writing | 15 | 16 | Check forms and citations, condense sources, weigh arguments, prepare portfolio evidence and revise. M9 adds heuristic writing. |
| LB 4 Language | 19 | 18 | Adjust register, analyse sentence structure, report speech and justify spelling. R9 adds a capitalization lesson and M9 adds street names and line breaks. |

[`coverage.json`](../deutsch-mittelschule-9/coverage.json) maps all 63 R9 and
64 M9 expectations. It marks 31 R9 and 32 M9 rows as supported. These provide
materials, prompts or criteria for work that still requires classroom or
independent practice. Examples include audience feedback, a real performance,
independent research, complete youth novel reading, media production in
software and cross-subject portfolio work. Open writing is self-assessed
against a model and criteria. The package exercises skills useful for the
Quali and M-Zug and links to the official Quali materials for further practice.

The sequence builds on
[R8](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/8/deutsch/regelklasse)
and [M8](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/8/deutsch/mittlere-reife-klasse).
It revisits the Grade 8 indirect-speech and revision routines in a two-speaker
reporting task and a staged revision with a personal improvement target.
The Grade 9 work adds independent comparison of sources and text forms.
[German M10](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/10/deutsch)
continues with more complex, independent speaking, text interpretation and
writing. The M9 activities stop at their Grade 9 expectations.

## Legacy card inventory

The tree of `zam-os/zam` at
[`d1fcaaa`](https://github.com/zam-os/zam/tree/d1fcaaa1a391c7945f55c7808a6e68bd382706df)
was checked for Grade 8–10 Mittelschule German cells and imports in the
curriculum fixtures, legacy fixtures and bundled-cell index. It contains
Academy German up to Grade 8. The Academy Grade 8 inventory remains attached
to that course. There are zero legacy `de-by` items for this package, so the
proposal has zero A, B and C rows. The new cell installs independently.

The inventory also considered five cross-school cells on overlapping topics:

| Legacy cell | Existing Academy mapping |
| --- | --- |
| `de-by-realschule-7-deutsch-inhaltsangabe-sachtexte-literatur` | [German 7 Realschule](../deutsch-realschule-7/replaces-de-by.json) |
| `de-by-realschule-7-deutsch-satzstrukturen-adverbialsaetze-kommasetzung` | [German 7 Realschule](../deutsch-realschule-7/replaces-de-by.json) |
| `de-by-gymnasium-7-deutsch-konjunktiv-indirekte-rede-passiv-syntax` | [German 7 Gymnasium](../deutsch-gymnasium-7/replaces-de-by.json) and the [Grade 6 inventory](../deutsch-gymnasium-6/replaces-de-by.json) |
| `de-by-gymnasium-8-deutsch-eroerterung-drama-novelle-textanalyse` | [German 8 Gymnasium](../deutsch-gymnasium-8/replaces-de-by.json) |
| `de-by-gymnasium-9-deutsch-eroerterung-literatur-weimarer-klassik` | [German 9 Gymnasium](../deutsch-gymnasium-9/replaces-de-by.json) |

Their replacement and keep-active decisions belong to those school types.
The R9 and M9 lessons use new cards for their own curriculum expectations.
