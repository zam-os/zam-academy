# Grade 9 Gymnasium biology curriculum and existing ZAM cards

The Bavarian Gymnasium has one Grade 9 biology Fachlehrplan for all Ausbildungsrichtungen (`NTG`, `SG`, `WWG`, `WSG`, `MuG`, `PSG`). The official page was fetched on 1 December 2026 (`curriculum_sha256: db60ac5d738ac4bff24da67d96290ae3b1f9493cfe2707c43412bf195066f82a`). Its gzipped snapshot lives at [`biologie-gymnasium-9/tests/fixtures/curriculum.html.gz`](../biologie-gymnasium-9/tests/fixtures/curriculum.html.gz). The [coverage matrix](../biologie-gymnasium-9/coverage.json) reproduces all **42** Kompetenzerwartungen verbatim and `node biologie-gymnasium-9/scripts/check-curriculum.mjs` checks every row against the snapshot (`42 verbatim competence rows, 0 not found; curriculum SHA-256 matches`). [LehrplanPLUS Biologie 9](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/biologie)

| Area | Suggested hours | Expectations | Lessons | Models |
| --- | ---: | ---: | ---: | ---: |
| B9 LB 1 · Erkenntnisse gewinnen – kommunizieren – bewerten | Integrated (`null`) | 11 | 5 | 2 |
| B9 LB 2 · Mikroorganismen in der Biotechnologie | 8 | 3 | 4 | 3 |
| B9 LB 3 · Genetik und Gentechnik | 18 | 11 | 10 | 7 |
| B9 LB 4 · Evolution | 8 | 4 | 4 | 4 |
| B9 LB 5 · Biodiversität bei Wirbellosen – Variabilität und Angepasstheit | 16 | 9 | 6 | 4 |
| B9 LB 6 · Ökosystem Boden | 6 | 4 | 3 | 2 |
| Total | 56 plus integrated inquiry | 42 | 32 | 22 |

Six expectations require real-world laboratory work, outdoor observation, specimen identification, live literature search/presentation, or field sampling. The matrix marks those six rows as `"status": "supported"` (`36` rows `"implemented"`) and specifies the remaining classroom work (`in_class`):

1. **B9 LB 1 Nr. 2** (`b9-frage-experiment`, `b9-mikroskop-beobachten`, `b9-daten-modelle`): conducting actual lab/digital measurements and keeping protocols in the classroom.
2. **B9 LB 1 Nr. 3** (`b9-vergleichen-bestimmen`, `b9-boden-biotop`): observing live organisms in their natural environment and creating personal evaluations.
3. **B9 LB 1 Nr. 4** (`b9-mikroskop-beobachten`): preparing and viewing real slides under light/stereo microscopes and drawing by hand.
4. **B9 LB 1 Nr. 6** (`b9-vergleichen-bestimmen`): identifying real animals using physical or digital identification keys outdoors or in the lab.
5. **B9 LB 1 Nr. 10** (`b9-quellen-bewerten`): performing independent live internet/literature research and presenting findings in class.
6. **B9 LB 6 Nr. 1** (`b9-boden-biotop`): digging and analysing physical soil samples in the field with digital data logging.

## Curriculum boundaries

- **Prior knowledge:** Builds explicitly on scientific inquiry, microscopy, and cell fundamentals from Natur und Technik 6 (`nt6`) and Grade 8 Biology (`bio8`).
- **Deliberately excluded Grade 10+ topics (`bio10`):** Human evolution, classical Mendelian pedigree genetics / detailed biochemical enzymatic ATP/respiration pathways, and forest/global neuro-immune physiology remain outside Grade 9. Evolution (formerly Grade 10 in older G8 curricula) is part of B9 LB 4 under LehrplanPLUS G9.

## Source checks

Every external source linked in [`biologie-gymnasium-9/src/curriculum/outline.json`](../biologie-gymnasium-9/src/curriculum/outline.json) and `cell.json` was fetched on 1 December 2026 (`HTTP 200`) and verified against its real `<title>`:

| `sourceId` | URL | Verified HTML `<title>` |
| --- | --- | --- |
| `lehrplan` | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/biologie` | `LehrplanPLUS - Gymnasium - 9 - Biologie - Fachlehrpläne` |
| `nt6` | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/6/nt_gym` | `LehrplanPLUS - Gymnasium - 6 - Natur und Technik (Gym) - Fachlehrpläne` |
| `bio8` | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/biologie` | `LehrplanPLUS - Gymnasium - 8 - Biologie - Fachlehrpläne` |
| `bio10` | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/biologie` | `LehrplanPLUS - Gymnasium - 10 - Biologie - Fachlehrpläne` |
| `hygiene` | `https://www.bfr.bund.de/de/fragen_und_antworten_zum_schutz_vor_lebensmittelinfektionen_im_privathaushalt-193687.html` | `Lebensmittelinfektionen im Privathaushalt – Quellen erkennen, Risiken vermeiden - BfR` |
| `bioenergie` | `https://www.umweltbundesamt.de/themen/klima-energie/erneuerbare-energien/bioenergie` | `Bioenergie | Umweltbundesamt` |
| `pnd` | `https://www.familienplanung.de/schwangerschaft/praenataldiagnostik/` | `Pränataldiagnostik - familienplanung.de` |
| `pid` | `https://www.ethikrat.org/publikationen/stellungnahmen/praeimplantationsdiagnostik/` | `Präimplantationsdiagnostik | Deutscher Ethikrat` |
| `keimbahn` | `https://www.ethikrat.org/publikationen/stellungnahmen/eingriffe-in-die-menschliche-keimbahn/` | `Eingriffe in die menschliche Keimbahn | Deutscher Ethikrat` |
| `archaeopteryx` | `https://www.nhm.ac.uk/discover/dino-directory/archaeopteryx.html` | `Archaeopteryx | Natural History Museum` |
| `insekten-bfn` | `https://www.bfn.de/insekten` | `Insekten | BFN` |
| `insekten-lfu` | `https://www.lfu.bayern.de/natur/bayaz/artenschutz_tiere/insekten/index.htm` | `Insekten - LfU Bayern` |
| `boden-lfu` | `https://www.lfu.bayern.de/boden/index.htm` | `Boden - Startseite - LfU Bayern` |
| `boden-schutz` | `https://www.umweltbundesamt.de/themen/boden-flaeche/boden-schuetzen` | `Boden schützen | Umweltbundesamt` |
| `boden-belastung` | `https://www.umweltbundesamt.de/themen/boden-flaeche/bodenbelastungen` | `Bodenbelastungen | Umweltbundesamt` |

## Legacy card migration

The mapping records the source commit and SHA-256 of each byte-exact fixture across both the Grade 9 molecular/Mendelian tile and the neighbouring Grade 10 evolution tile from `zam-os/zam` commit `d1fcaaa1a391c7945f55c7808a6e68bd382706df`. On 1 December 2026, Thomas approved both transfers in the Antigravity chat for Academy PR #249 with the words “Kartenübernahmen genehmigt. Bitte als Admin mergen.” The item-by-item review records two A, zero B and six C rows. [Approved mapping](../biologie-gymnasium-9/replaces-de-by.json)

| Legacy tile (`source_path`) | Byte-exact SHA-256 | Inventory treatment |
| --- | --- | --- |
| `de-by:gymnasium-9-biologie-molekulargenetik-mendel-proteinbiosynthese` | `4e35ae7cb68dbcc7d6c1f1ab5471f2ec6496006583d38594d70f96aea6c1c145` | 1× Category A transfer (`01K8G9N0000000000000000J01` → `b9-dna-basenpaarung`), 3× Category C (`keep-active`) |
| `de-by:gymnasium-10-biologie-evolutionstheorie-belege-humanevolution` | `bd3cf1bf00aede858911d1a4d19b9eff1731d64b621419713ee87a0d9d48ad6f` | 1× Category A transfer (`01K8GAE0000000000000000J01` → `b9-selektion-prinzip`), 3× Category C (`keep-active`) |

### Item-by-item assessment

| `de_by_cell` | `de_by_id` | Category | Action | Successor (`academy_slug`) | Rationale |
| --- | --- | --- | --- | --- | --- |
| `de-by:gymnasium-9-biologie-molekulargenetik-mendel-proteinbiosynthese` | `01K8G9N0000000000000000J01` | A | `replace` | `b9-dna-basenpaarung` | Same atomic retrieval: complementary base pairing with adenine in DNA (thymine). |
| `de-by:gymnasium-9-biologie-molekulargenetik-mendel-proteinbiosynthese` | `01K8G9N0000000000000000J02` | C | `keep-active` | `null` | Composite covering 5'‑3' polarity, H‑bond counts, Okazaki fragments, triplet codon tables, and tRNA cloverleaf detail beyond Grade 9. |
| `de-by:gymnasium-9-biologie-molekulargenetik-mendel-proteinbiosynthese` | `01K8G9N0000000000000000J03` | C | `keep-active` | `null` | Asks for Mendel's second law (3:1 / 1:2:1 ratios), not taught in LehrplanPLUS Biologie 9 Gymnasium. |
| `de-by:gymnasium-9-biologie-molekulargenetik-mendel-proteinbiosynthese` | `01K8G9N0000000000000000J04` | C | `keep-active` | `null` | Composite covering Mendel's three laws, dihybrid 9:3:3:1 crosses, and human pedigree analysis outside Grade 9. |
| `de-by:gymnasium-10-biologie-evolutionstheorie-belege-humanevolution` | `01K8GAE0000000000000000J01` | A | `replace` | `b9-selektion-prinzip` | Same atomic retrieval: meaning of natural selection (evolution moves to B9 LB 4 under LehrplanPLUS G9). |
| `de-by:gymnasium-10-biologie-evolutionstheorie-belege-humanevolution` | `01K8GAE0000000000000000J02` | C | `keep-active` | `null` | Composite combining Lamarckism, Darwinian postulates, genetic drift, founder/bottleneck effects, and isolation. |
| `de-by:gymnasium-10-biologie-evolutionstheorie-belege-humanevolution` | `01K8GAE0000000000000000J03` | C | `keep-active` | `null` | Asks explicitly for Remane's homology criteria (criterion of position), which are not named in B9 LB 4. |
| `de-by:gymnasium-10-biologie-evolutionstheorie-belege-humanevolution` | `01K8GAE0000000000000000J04` | C | `keep-active` | `null` | Composite spanning Remane's homology criteria, molecular clock, and human evolution (`Biologie 10 LB 4`). |

Cell version `2026.12.2` (`biologie-gymnasium-9/cell.json`, 32 atoms, 96 practice items, all `exam_relevant: false`) declares both approved `replaces` entries (`01M8SN5T33GNQHXBT7A9GXNQ9D` replacing `01K8G9N0000000000000000J01`, and `01M8SN5TCFKA4A3NC0MVPEKCHE` replacing `01K8GAE0000000000000000J01`) without `retired_items`. [Migration check](../biologie-gymnasium-9/scripts/validate-migration.mjs) installs the official snapshots with real review events and verifies first install, upgrade coexistence for other learners, idempotency, active retention of all six Category C items, and rollback on per-learner card collisions.
