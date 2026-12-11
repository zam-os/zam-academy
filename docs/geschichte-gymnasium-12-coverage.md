# Grade 12 History curriculum and legacy inventory

The app follows the two Bavarian LehrplanPLUS History courses. The course
selector defaults to gA. The eA path includes all shared lessons and its
advanced units. Guided practice and transfer are available in both courses.

| Section | Subject | gA hours | eA hours | Shared lessons | eA additions |
| --- | --- | ---: | ---: | ---: | ---: |
| 1.1 | Civil society and revolution | 10 | 22 | 2 | 2 |
| 1.2 | Modernization in Imperial Germany and the Weimar Republic | 18 | 26 | 6 | 1 |
| 1.3 | Jewish life between emancipation and exclusion | | 8 | | 2 |
| 2.1 | Weimar's collapse, Nazi dictatorship and genocide | 13 | 21 | 4 | 2 |
| 2.2 | The Federal Republic and the GDR | 9 | 13 | 3 | 2 |
| 2.3 | The Federal Republic after German reunification | 6 | 11 | 3 | 1 |
| 2.4 | Democracy in public memory | | 11 | | 2 |
| | Total | 56 | 112 | 18 | 12 |

## Curriculum evidence

Read the official [gA curriculum] and [eA curriculum] on 2026-12-11. The
[coverage matrix](../geschichte-gymnasium-12/coverage.json) records 32 gA
and 53 eA expectations verbatim. Each row points to lesson evidence.
The adjacent snapshots preserve the extracted official statements. The ISB
[Nutzungsbedingungen] identify the curriculum texts as free of copyright.
The original page hashes are recorded in the matrix.

Run `node geschichte-gymnasium-12/scripts/check-curriculum.mjs` to compare
the mapping to the snapshots. Pass the original gA and eA HTML files in
that order to also verify both hashes and re-extract the original statements.
The browser lessons use selected texts, source summaries and written
reasoning. Extended independent study of complex sources, deeper
historiographical discussion and civic participation need classroom or
independent work. The matrix marks the relevant expectations as supported.

[Grade 11 History](../geschichte-gymnasium-11/) introduces historical
narration, public memory and migration in Bavaria. Grade 12 reuses those
methods in political and social history. [Grade 13 gA] and [Grade 13 eA]
then examine international actors and the historical basis of political
orders and European integration.

## Legacy practice items

[The approved mapping](../geschichte-gymnasium-12/replaces-de-by.json) inventories
all four cards in the legacy Grade 12 Weimar, National Socialism and Shoa
cell. Its byte-exact fixture comes from the ZAM commit recorded in the
mapping. Thomas approved the two A replacements on 2026-12-11. The
replacements carry the histories for the three Weimar constitutional
provisions (J01) and the Enabling Act vote (J03). Both extended multi-part
cards (J02 and J04) stay active. The migration check uses disposable
libraries to verify review history, scheduling, repeat installation, and
rollback when a learner already holds both cards.

The Grade 11 Imperial Germany cell has already been inventoried by
[Grade 8 History](../geschichte-gymnasium-8/replaces-de-by.json). The
postwar Grade 13 cell has an approved mapping in
[FOS Grade 11 History](../geschichte-fos-11/replaces-de-by.json). This
package applies the two item-level replacements only to its Grade 12
legacy cell. The Grade 8 History and FOS Grade 11 History mappings retain
ownership of their existing entries.

[gA curriculum]: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/geschichte/grundlegend
[eA curriculum]: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/geschichte/erhoeht
[Grade 13 gA]: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/geschichte/grundlegend
[Grade 13 eA]: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/geschichte/erhoeht
[Nutzungsbedingungen]: https://www.lehrplanplus.bayern.de/seite/nutzungsbedingungen
