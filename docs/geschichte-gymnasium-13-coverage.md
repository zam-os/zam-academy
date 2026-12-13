# Grade 13 History curriculum and card inventory

The [basic course](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/geschichte/grundlegend)
and [advanced course](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/geschichte/erhoeht)
share four sections. The advanced course adds a regional module and extends
the comparison of states, institutions and national identities.

| Section | Topic | gA hours | eA hours | Shared lessons | Additional eA lessons |
| --- | --- | ---: | ---: | ---: | ---: |
| 1.1 | Israel and Palestine through 1967 and the Oslo process | 8 | 10 | 4 | 0 |
| 1.2 | US, Soviet and Russian, and Chinese power | 16 | 24 | 4 | 3 |
| 1.3 | Regional conflicts in the Near and Middle East | — | 14 | 0 | 3 |
| 2.1 | Political participation and limits on authority | 8 | 14 | 3 | 2 |
| 2.2 | National movements, conflicts and European integration | 10 | 22 | 4 | 3 |
| Total | | 42 | 84 | 15 | 11 |

## Evidence and limits

The [matrix](../geschichte-gymnasium-13/coverage.json) records the curriculum
URLs, retrieval date, SHA-256 values and the original 26 gA and 35 eA
expectations. The [ISB terms](https://www.lehrplanplus.bayern.de/seite/nutzungsbedingungen)
cover use of curriculum texts. From the package directory run
`node scripts/check-curriculum.mjs` to compare with the extracted snapshots.
Supply both original HTML files in gA, eA order to check the hashes and
repeat extraction. A later download can have different bytes.

[Grade 12](../geschichte-gymnasium-12/) covers German democracy and
dictatorship. Here learners revisit 1848 and Nazi persecution through the
questions of nation-building and German occupation of Poland. Grade 13
ends the Gymnasium sequence. The lessons use the historical time frames
in the curriculum and do not provide a current conflict briefing.

The [reading list](../geschichte-gymnasium-13/src/curriculum/sources.ts)
combines primary texts, institutional accounts and background reading.
The linked pages were fetched and their HTML titles checked on 2026-12-13.
Offline source panels label German paraphrases. For example, compare
[Article V of the Oslo agreement](https://avalon.law.yale.edu/20th_century/isrplo.asp)
with the [US diplomatic account](https://history.state.gov/milestones/1993-2000/oslo).
The Security Council graphic distinguishes the recorded votes on
[Libya](https://news.un.org/en/story/2011/03/369382) and
[Syria](https://news.un.org/en/story/2011/10/390412) from a hypothetical vote.
The Jerusalem schematic compares administration and control without
drawing borders or implying territorial proportions.

Rows marked `supported` need further work, including extended independent
source analysis, discussion with peers and revision of prior vocabulary.
Teachers can use the linked documents for that work. Teacher review of
the package remains open.

## Legacy inventory

Compared the History fixtures and bundled registrations in
[zam at 215ee0d](https://github.com/zam-os/zam/tree/215ee0dc470436bc38286b52fad5e5f8630db8d4/tests/fixtures/curriculum)
with the existing Academy inventories. Each fixture hash matches its owner.

| Legacy Gymnasium grade | Content | Existing inventory |
| --- | --- | --- |
| 11 | Empire, Bismarck, imperialism and World War I | [Gymnasium 8](../geschichte-gymnasium-8/replaces-de-by.json) |
| 12 | Weimar, National Socialism and the Shoa | [Gymnasium 12](../geschichte-gymnasium-12/replaces-de-by.json) |
| 13 | Postwar Germany, Cold War, Berlin Wall and unity | [FOS 11](../geschichte-fos-11/replaces-de-by.json) |

FOS 11 already has approval for J01 and J03 from the last row. J02 and
J04 remain active under that decision. The new package adds no second
mapping, replacement or retirement.

The Grade 11 synthesis on German unification also asks about Bismarck’s
alliance system. The Grade 13 comparison of 1849 and 1871 covers only
part of that task. Likewise, the new lessons on containment and Warsaw
cover only parts of the old Grade 13 postwar and reunification prompts.
Moving any of those histories would give credit for a different task.
