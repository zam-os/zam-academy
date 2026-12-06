# Chemistry 11 Gymnasium curriculum and legacy card review

The [coverage matrix](../chemie-gymnasium-11/coverage.json) records the three
Lernbereiche of the Bavarian Chemie 11 Fachlehrplan. Chemie is taught in
Grade 11 only in the naturwissenschaftlich-technologisches Gymnasium (NTG);
GSO Anlage 1 lists no Chemie hours in Grade 11 for the other
Ausbildungsrichtungen. The package therefore has one learning path, and every
lesson carries `tracks: ["NTG"]`.

On 2026-12-06 the live [Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/chemie)
was fetched with a browser User-Agent and hashed
(`59d8c6c8d272e87bea15cc914416df90b508b0e62012f5e8c85f1c4019ac9bff`). The
matrix holds all 38 Kompetenzerwartungen. A script stripped `<script>`,
`<style>` and tags from the fetched HTML, normalised whitespace and searched
every `competence`: 38 rows, 0 not found.

| Lernbereich | Hours | Competences | Lessons |
| --- | --- | --- | --- |
| LB 1 Wie Chemiker denken und arbeiten | across the subject | 11 | 4 (plus methods in LB 2 and 3) |
| LB 2 Lebensmittelchemie | ca. 34 | 17 | 18 |
| LB 3.1 Arzneimittel im Verdauungssystem | ca. 8 | 3 | 3 |
| LB 3.2 Schmerzmittel | ca. 12 | 7 | 6 |

Each stage has its own accent: teal (LB 1), orange (LB 2), green (LB 3.1)
and violet (LB 3.2). All lessons use the HTML shell of
[Chemie 10](../chemie-gymnasium-10/): explanation with worked example and
Merksatz, a drawn three-part diagram, a quick check with three options, an
interactive model with goals and two exercise generators (guided Level 1,
transfer Level 2).

## Neighbouring grades

Chemie 11 builds on Grade 10 (NTG): esters, the condensation idea, glucose
ring closure and sucrose as a non-reducing sugar were introduced there and
are taken up again in the stereochemistry and carbohydrate lessons. The
curriculum asks for the relation between pH and pOH "ohne
Massenwirkungsgesetz"; acid constants, buffers and titration curves with the
half-equivalence point belong to Grade 12 and are not taught here.

## What stays in class

Rows marked `supported` describe competences whose core is practical work:
researching a hazardous-substance database, carrying out titrations and
thin-layer chromatography, planning the ASS extraction, building
spreadsheets and researching food compositions, antacids, digestive aids or
painkiller consumption.
The app models and evaluates these activities; it gives no current
consumption statistics. The disulfide bridge between cysteine residues is
mentioned as a small extension of the protein lesson.

## Legacy card mapping

The [approved mapping](../chemie-gymnasium-11/replaces-de-by.json) references
two byte-exact snapshots from zam-os/zam commit
`d1fcaaa1a391c7945f55c7808a6e68bd382706df`.

| Source cell | A: single-card transfer | C: keep-active |
| --- | --- | --- |
| Grade 11 amino acids, proteins, enzymes | J03 disulfide bridge → `c11g-disulfidbruecke` | J01 zwitterion/IEP, J02 amino-acid synthesis, J04 protein structure and Michaelis–Menten |
| Grade 11 plastics | none | J01–J04 (plastics are not part of Chemie 11) |

Thomas approved the one A transfer in the Claude Code session for PR #290 on
2026-12-06 („Ja, freigeben“). Cell version `2026.12.1` carries this single
`replaces` link with its first publication. There are zero B and seven C
rows; no item is retired.

The Grade 11 carbohydrate cell is not mapped again: the merged
[Chemie 10 mapping](../chemie-gymnasium-10/replaces-de-by.json) already holds
a row for each of its four items (J01 and J03 transferred, J02 and J04
keep-active). Whether J02 and J04 should move to Chemie 11, where Mono-, Di-
and Polysaccharide are taught, is still an open question for Thomas. The
Grade 12 acid–base, equilibrium and electrochemistry cells were checked; they
need the law of mass action and stay with a later Grade 12 package.

Run `node chemie-gymnasium-11/scripts/verify-legacy-snapshots.mjs` from the
repository root to check the snapshot hashes and that every old item has
exactly one row. Run
`ZAM_CORE=<file URL to zam-core dist/index.js> node chemie-gymnasium-11/scripts/validate-migration.mjs`
to verify that the transfer keeps card ID, scheduler state and review events,
that the seven C cards stay in the review queue, that a repeat install changes
nothing, and that a learner holding cards on both IDs makes the install
refuse.
