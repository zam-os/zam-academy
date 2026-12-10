# Latin 12 curriculum and legacy inventory

The package covers continued Latin in the Bavarian Gymnasium on basic (gA)
and advanced (eA) levels. Both official subject curricula were retrieved on
2026-12-10. The five content sections in each plan are LB 1.1 Philosophy,
LB 1.2 Satire, LB 2.1 Vocabulary, LB 2.2 Grammar and LB 3 Methods. The two
plans specify no hours per section. The upper-secondary course allocation
is three or five periods per week respectively. [Basic curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/latein/grundlegend) ·
[Advanced curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/latein/erhoeht) ·
[ISB course information](https://www.isb.bayern.de/schularten/gymnasium/informationen-zum-lehrplanplus-in-der-profil-und-leistungsstufe/)

| Section | Lessons shared across courses | Advanced lessons |
| --- | ---: | ---: |
| 1.1 Philosophy | 7 | 3 |
| 1.2 Satire | 6 | 2 |
| 2.1 Vocabulary | 2 | 0 |
| 2.2 Grammar | 2 | 0 |
| 3 Methods | 2 | 0 |

Grade 11 supplies the Socratic turn, Greek schools and the hexameter in
Ovid. Grade 12 applies them to ethical arguments, the elegiac couplet and
the Roman satirical register. Grade 13 studies literature and rule under
Augustus and state philosophy, including Cicero's `De re publica`.
[Grade 11](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/latein) ·
[Grade 13](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/latein/grundlegend)

The [coverage matrix](../latein-gymnasium-12/coverage.json) maps 49 gA
expectations (41 implemented, eight supported) and 62 eA expectations
(47 implemented, 15 supported). Supported rows describe the margin of the
app, including oral feedback, extended reception and group projects.
`npm run check:curriculum` compares the complete ordered competence lists
with the saved source pages, including their SHA-256 checksums.
[Source checks](../latein-gymnasium-12/source-checks.json) name the 16 page
titles and record 37 original text fragments compared against the editions.

The two course plans share section codes. The 19 shared atoms therefore use
one unrestricted LehrplanPLUS binding each. In ZAM, an omitted track matches
either named course for the same provider, grade and subject. The remaining
five use an explicit `eA` binding.
[ZAM scope matching](https://github.com/zam-os/zam/blob/215ee0dc470436bc38286b52fad5e5f8630db8d4/src/kernel/library/bundled-cells.ts#L1503-L1565)

The legacy inventory uses the Grade 12 `de-by` cell in zam-os/zam at
`215ee0dc470436bc38286b52fad5e5f8630db8d4`. Grade 11's Sallust/Tacitus cell
and Grade 13's Ovid cell are accounted for in the Grade 11 Academy package.
The [approved mapping](../latein-gymnasium-12/replaces-de-by.json) moves
the existing card for Cicero's `honestum` and `utile` and its review history to
its Category A successor. The three Category C items stay active.
`scripts/validate-migration.mjs` checks transfer, repeat installation and
rollback when a learner already holds both cards.
