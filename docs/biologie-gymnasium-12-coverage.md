# Biologie 12 Gymnasium – curriculum check and legacy cards

Checked on **12 December 2026**.

## 1. Curricula

The package follows both LehrplanPLUS Fachlehrpläne of Grade 12 at the Bavarian Gymnasium. Both pages were fetched live from lehrplanplus.bayern.de on 2026-12-12 and are stored gzip-compressed in [`biologie-gymnasium-12/tests/fixtures/`](../biologie-gymnasium-12/tests/fixtures/).

| Level | URL | SHA-256 of the HTML | Competences | Lessons |
| --- | --- | --- | ---: | ---: |
| grundlegend (`gA`) | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/biologie/grundlegend` | `a780bb1c99174269c2835a15bc4c82cfb46319b1fe0808d758495f19ac31d73e` | 58 | 41 |
| erhöht (`eA`) | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/biologie/erhoeht` | `155103835d15483abf15a91bbc7e1a79103d93cb22303b7f2d393859c52751bd` | 68 | 58 (41 + 17) |

Hours: gA LB 2 51, LB 3 18, LB 4 15; eA LB 2 86, LB 3 30, LB 4 24. Lernbereich 1 has no hours of its own. Both plans share the four Lernbereiche and their sections; the eA plan adds Kompetenzerwartungen (alternative splicing, viruses, antisense RNA, antibiotics, tumour formation, cross analysis, epigenetic inheritance, human coevolution, cultural evolution, human intervention, primate social behaviour) and content within shared ones (DNA repair, gonosomal aberrations and polyploidy, gene linkage, preimplantation diagnosis, personalised medicine, human evolution, communication).

`node biologie-gymnasium-12/scripts/check-curriculum.mjs` checks every `competence` in [`coverage.json`](../biologie-gymnasium-12/coverage.json) against the stored pages with whitespace normalised: **gA: 58 verbatim competence rows, 0 not found; eA: 68 verbatim competence rows, 0 not found; SHA-256 matches.** The pages write some umlauts decomposed (u + U+0308); 14 rows keep these code points, so they are found without Unicode normalisation.

Twelve rows (six per level) are `supported` rather than `implemented`: carrying out real experiments and field work, using lab and field equipment, independent research, presenting, oral discussion and determining real species. Their `evidence` says what the app prepares and their `in_class` field what stays in the classroom.

Neighbouring grades: B9 introduces DNA, protein biosynthesis and Mendel (lessons say "Wiederholung aus B9"); B10 covers viruses, immune defence and antibiotics; B13 teaches neurobiology, metabolism and ecology with biodiversity. Those topics are not taught here.

## 2. Lessons

58 lessons, 58 four-part explorer figures and 19 interactive models (three goals each, all proven reachable and none met at the start by `tests/labs.test.ts`). Lesson ids are pinned in the tests.

| Section | Lesson | Levels | Model |
| --- | --- | --- | --- |
| 1 | `b12-basiskonzepte` | gA · eA | — |
| 1 | `b12-erkenntnisweg` | gA · eA | `versuch` |
| 1 | `b12-wissenschaft-reflektieren` | gA · eA | — |
| 1 | `b12-quellen-kommunizieren` | gA · eA | — |
| 1 | `b12-bewerten` | gA · eA | — |
| 2.1 | `b12-dna-rna` | gA · eA | — |
| 2.1 | `b12-genetischer-code` | gA · eA | `code` |
| 2.1 | `b12-proteinbiosynthese` | gA · eA | `translation` |
| 2.1 | `b12-genwirkkette` | gA · eA | — |
| 2.1 | `b12-alternatives-spleissen` | eA | — |
| 2.1 | `b12-viren-hiv` | eA | `hiv` |
| 2.1 | `b12-antisense-knockout` | eA | — |
| 2.1 | `b12-antibiotika-ribosomen` | eA | `ribosom` |
| 2.2 | `b12-genregulation` | gA · eA | `regulation` |
| 2.2 | `b12-epigenetik` | gA · eA | — |
| 2.2 | `b12-stammzellen` | gA · eA | — |
| 2.2 | `b12-rnai-histone` | eA | — |
| 2.3 | `b12-replikation-pcr` | gA · eA | `pcr` |
| 2.3 | `b12-zellzyklus-mitose` | gA · eA | `zellzyklus` |
| 2.3 | `b12-dna-reparatur` | eA | — |
| 2.3 | `b12-apoptose-krebs` | eA | — |
| 2.4 | `b12-meiose` | gA · eA | `meiose` |
| 2.4 | `b12-neukombination-vielfalt` | gA · eA | — |
| 2.4 | `b12-genommutationen` | gA · eA | `meiose` |
| 2.4 | `b12-genmutationen` | gA · eA | `code` |
| 2.4 | `b12-crispr` | gA · eA | `crispr` |
| 2.4 | `b12-gentechnik-bewerten` | gA · eA | — |
| 2.4 | `b12-gonosomen-polyploidie` | eA | — |
| 2.5 | `b12-monohybrid` | gA · eA | `kreuzung` |
| 2.5 | `b12-dihybrid` | gA · eA | `kreuzung` |
| 2.5 | `b12-mendel-erkenntnis` | gA · eA | — |
| 2.5 | `b12-kreuzung-statistik` | eA | `statistik` |
| 2.5 | `b12-genkopplung` | eA | — |
| 2.5 | `b12-epigenetische-vererbung` | eA | — |
| 2.6 | `b12-stammbaumanalyse` | gA · eA | `stammbaum` |
| 2.6 | `b12-familienberatung` | gA · eA | — |
| 2.6 | `b12-dna-analytik` | gA · eA | `gel` |
| 2.6 | `b12-pid-personalisierte-medizin` | eA | — |
| 3.1 | `b12-molekulare-homologien` | gA · eA | — |
| 3.1 | `b12-kladogramm` | gA · eA | — |
| 3.1 | `b12-systematik-artbegriff` | gA · eA | — |
| 3.1 | `b12-arten-bestimmen` | gA · eA | — |
| 3.1 | `b12-evolution-mensch` | eA | — |
| 3.2 | `b12-darwin-lamarck` | gA · eA | — |
| 3.2 | `b12-evolutionsfaktoren` | gA · eA | `drift` |
| 3.2 | `b12-selektionsformen` | gA · eA | `selektion` |
| 3.2 | `b12-artbildung` | gA · eA | — |
| 3.2 | `b12-koevolution` | gA · eA | — |
| 3.2 | `b12-kulturelle-evolution` | eA | — |
| 3.2 | `b12-mensch-eingriff-evolution` | eA | — |
| 4 | `b12-fitness-adaptiv` | gA · eA | — |
| 4 | `b12-kosten-nutzen` | gA · eA | `optimal` |
| 4 | `b12-kooperation-altruismus` | gA · eA | `hamilton` |
| 4 | `b12-aggression` | gA · eA | `aggression` |
| 4 | `b12-partnerwahl` | gA · eA | — |
| 4 | `b12-elternaufwand` | gA · eA | — |
| 4 | `b12-kommunikation-signale` | eA | — |
| 4 | `b12-primaten-sozialverhalten` | eA | — |

## 3. ZAM cell

[`cell.json`](../biologie-gymnasium-12/cell.json) (`zam-academy:biologie-gymnasium-12`, version `2026.12.1`): 58 atoms and 174 cards, three per lesson (two `tier1_fast` with a binary `fast_check`, one `tier2_synthesis` with a sample solution), 232 unique ULIDs. The 41 shared atoms bind `lehrplanplus-bayern` grade 12 biology without a track; the 17 eA atoms bind `track: "eA"`. Prerequisites follow the learning path; a shared atom never depends on an eA atom. The Hamilton rule card carries its formula as `concept_segments` with TeX and German speech. `node scripts/validate-cells.mjs biologie-gymnasium-12` with zam-core 0.54.0 installs the cell without findings.

## 4. Legacy `de-by` cards (approved)

ZAM holds four legacy cells on these topics, snapshotted byte-exact from `zam-os/zam` at commit `215ee0dc470436bc38286b52fad5e5f8630db8d4`. Two are named Grade 12, two Grade 13 (old G8 plan); in the G9 LehrplanPLUS, evolution and behavioural ecology moved to Grade 12, while ecology and biodiversity are taught in B13 LB 4. The Grade 11 cells on neurobiology and metabolism belong to B13 and are not claimed. No other Academy package maps these four cells.

[`replaces-de-by.json`](../biologie-gymnasium-12/replaces-de-by.json): **7 A, 0 B, 9 C**. Thomas approved the mapping on 2026-12-12 with the words "Mapping approved" in the Claude Code desktop session for PR #334, answering whether he approves it as proposed. That covers the two A rows whose successors are eA atoms (alternative splicing, bipedalism), mapping the two Grade 13 cells here, and keeping the biodiversity items active for a later Biologie 13 package.

The seven A successors declare `replaces` with the first publication; the nine C items stay active and nothing is retired. [`validate-migration.mjs`](../biologie-gymnasium-12/scripts/validate-migration.mjs), registered as `cellChecks` in `scripts/package-ci.json`, installs the old cells in disposable libraries and checks that the seven histories move with every card and review field unchanged, the old ids leave active reviews, repeated installs change nothing, upgrades from a cell without `replaces` work, and a learner holding cards on both ids of any pair makes the install refuse and roll back.

| Legacy cell | Item | Category | Action | Successor |
| --- | --- | --- | --- | --- |
| Gentechnik 12 (`GCF`) | `J01` | **A** | `replace` | `b12-replikation-pcr-temperaturschritte` |
| Gentechnik 12 (`GCF`) | `J02` | **C** | `keep-active` | — |
| Gentechnik 12 (`GCF`) | `J03` | **A** | `replace` | `b12-crispr-leit-rna` |
| Gentechnik 12 (`GCF`) | `J04` | **C** | `keep-active` | — |
| Molekulargenetik 12 (`GCE`) | `J01` | **A** | `replace` | `b12-replikation-pcr-polymerase-3-oh` |
| Molekulargenetik 12 (`GCE`) | `J02` | **C** | `keep-active` | — |
| Molekulargenetik 12 (`GCE`) | `J03` | **A** | `replace` | `b12-alternatives-spleissen-proteinvielfalt` |
| Molekulargenetik 12 (`GCE`) | `J04` | **C** | `keep-active` | — |
| Evolution 13 (`GDD`) | `J01` | **A** | `replace` | `b12-selektionsformen-disruptiv` |
| Evolution 13 (`GDD`) | `J02` | **C** | `keep-active` | — |
| Evolution 13 (`GDD`) | `J03` | **A** | `replace` | `b12-evolution-mensch-bipedie` |
| Evolution 13 (`GDD`) | `J04` | **C** | `keep-active` | — |
| Verhalten/Ökologie 13 (`GDE`) | `J01` | **A** | `replace` | `b12-kooperation-altruismus-hamilton-regel` |
| Verhalten/Ökologie 13 (`GDE`) | `J02` | **C** | `keep-active` | — |
| Verhalten/Ökologie 13 (`GDE`) | `J03` | **C** | `keep-active` | — |
| Verhalten/Ökologie 13 (`GDE`) | `J04` | **C** | `keep-active` | — |

The nine C rows are multi-part synthesis prompts spread over several lessons (no single successor can carry them whole) or biodiversity items that belong to B13.

## 5. Verification

```bash
cd biologie-gymnasium-12
npm ci && npx tsc --noEmit && npm test && npm run build && npm run package:zip
node scripts/verify-browser.mjs
cd ..
node --test scripts/*.test.mjs
node scripts/package-version.mjs check origin/main
ZAM_CORE=<file URL of zam-core 0.54.0 dist/index.js> node scripts/validate-cells.mjs biologie-gymnasium-12
ZAM_CORE=<file URL of zam-core 0.54.0 dist/index.js> node biologie-gymnasium-12/scripts/validate-migration.mjs
```
