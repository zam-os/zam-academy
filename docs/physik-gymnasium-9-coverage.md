# Grade 9 Gymnasium Physics curriculum and legacy cards

The package follows the [Bavarian Grade 9 Physics curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/physik), retrieved on 2026-11-30 with a browser user agent (live page, HTTP 200). [coverage.json](../physik-gymnasium-9/coverage.json) records the SHA-256 of the HTML (`a7abdea1…6ef2e4`), the hours per section and all 29 competence statements in their published order. The page itself is stored as `physik-gymnasium-9/tests/fixtures/curriculum.html`; the package test checks its hash and finds every competence verbatim in its text.

## Scope

| Section | Hours | Competences | Lessons | Status |
| --- | ---: | ---: | --- | --- |
| Ph9 1.1 Mechanische Energie | 15 | 5 | 6 | 4 implemented, 1 supported (student experiment on power) |
| Ph9 1.2 Elektrische Energie | 11 | 4 | 5 | 2 implemented, 2 supported (power-balance experiment, evaluation of a real device) |
| Ph9 2 Atome | 8 | 3 | 4 | 3 implemented |
| Ph9 3.1 Das Teilchenmodell | 10 | 5 | 5 | 5 implemented |
| Ph9 3.2 Thermischer Energietransport und Einflüsse auf unser Klima | 12 | 7 | 7 | 3 implemented, 4 supported (two student experiments, source analysis, climate-protection discussion) |
| Ph9 4.1 Klima (NTG) | 10 | 2 | 3 | 2 supported (source work and presentation, internet research) |
| Ph9 4.2 Vertiefung prozessbezogener Kompetenzen (NTG) | 18 | 3 | 1 optional | 3 supported (documentation, presentation, reasoned position) |

The 27 common lessons build on the circuits and forces of [Physics 8](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/physik) (`physik-gymnasium-8`): the potential model sharpens the Grade 8 circuit rules, and the power experiment uses lifting work. Kinematics, momentum, magnetism and nuclear physics are left to [Physics 10](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/physik). Section 3.2 links to [Geography 10](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/geographie) (Klima im Wandel), as the curriculum does.

Section 4.2 lists suggested topics from which schools choose. The package offers one optional project on wall insulation with the thermal–electrical analogy (series and parallel layers). The other suggestions (energy in the human body, energy supply and energy mix, renewable sources, vehicle technology, pressure in liquids and gases, spectra of thermal radiators) are not covered.

The curriculum asks learners to carry out at least three of the four common student experiments. The notebook has one slot for each of them and one for an NTG investigation. The app's simulations and example data prepare and support the experiments; they are not counted as experiments. Current climate statistics, targets of the Federal Climate Protection Act and shares of the energy mix are not stated from memory: the tasks ask learners to look them up in the linked official sources. Physical model values (for example 240 W/m² absorbed sunlight in the one-layer model, 4,19 kJ/(kg · K) for water or a thermal conductivity of 0,04 W/(m · K) for insulation) are labelled as model values.

## Sources shown in the lessons

Each link was fetched on 2026-11-30 and its page title read from the HTML:

| Source id | Page title |
| --- | --- |
| `lp` | LehrplanPLUS - Gymnasium - 9 - Physik - Fachlehrpläne |
| `lp8` | LehrplanPLUS - Gymnasium - 8 - Physik - Fachlehrpläne |
| `lp10` | LehrplanPLUS - Gymnasium - 10 - Physik - Fachlehrpläne |
| `geo10` | LehrplanPLUS - Gymnasium - 10 - Geographie - Fachlehrpläne |
| `measurement` | LehrplanPLUS - Servicematerial - Messunsicherheiten |
| `bfs-uv` | BfS - UV-Strahlung |
| `bfs-uv-effects` | BfS - Wirkungen von UV-Strahlung |
| `uba-greenhouse` | Klima und Treibhauseffekt \| Umweltbundesamt |
| `uba-climate` | Grundlagen des Klimawandels \| Umweltbundesamt |
| `ipcc` | WGI: Naturwissenschaftliche Grundlagen - de-IPCC |
| `dwd` | Wetter und Klima - Deutscher Wetterdienst - Klima |
| `phet` | Treibhauseffekt \| Klima • Thermisches Gleichgewicht • Treibhausgase \| PhET Simulations |
| `ksg` | KSG - nichtamtliches Inhaltsverzeichnis |
| `uba-policy` | Klimaschutz- und Energiepolitik in Deutschland \| Umweltbundesamt |
| `uba-saving` | Energiesparen \| Umweltbundesamt |
| `pik` | Kippelemente – Großrisiken im Erdsystem — Potsdam-Institut für Klimafolgenforschung |

## Legacy card migration

Thomas approved the card mapping in the Claude Code session coordinating the Gymnasium 9 packages on 2026-11-30 („Ich gebe die Kartenzuordnung frei“) and, in the same session, the neighbouring-grade proposals („ich nehme auch die Vorschläge zur Nachbarschaft an“). Both statements were given before the mapping was drawn up. On 2026-12-01, in the Claude Code session that reviewed and merged PR 244, he confirmed the finished mapping („Freigabe für Kartenübernahme ist erteilt“); `approved` carries that date.

The [approved mapping](../physik-gymnasium-9/replaces-de-by.json) inventories 16 items in four legacy cells from zam-os/zam at commit `9befcb94`. Byte-exact LF snapshots with their SHA-256 sit in `physik-gymnasium-9/tests/fixtures/`.

| Legacy cell | Items | A | C |
| --- | ---: | ---: | ---: |
| `de-by:gymnasium-9-physik-elektrizitaetslehre-schaltungen-energie-leistung` | 4 | 0 | 4 (J01, J03 already replaced by physik-gymnasium-8) |
| `de-by:gymnasium-9-physik-mechanik-kinematik-dynamik-newton-axiome` | 4 | 0 | 4 (J03 already replaced by physik-gymnasium-8) |
| `de-by:gymnasium-8-physik-mechanik-energie-arbeit-leistung-maschinen` | 4 | 1 | 3 |
| `de-by:gymnasium-8-physik-waermelehre-thermodynamik-energieumwandlung` | 4 | 2 | 2 |

The two old Grade 9 cells follow the older curriculum: their circuits and Newton's laws are Grade 8 topics today, their kinematics belongs to Grade 10. physik-gymnasium-8 already moves three of their histories (`01K8G9C…J01`, `01K8G9C…J03`, `01K8G9D…J03`, approved 2026-11-28); this package lists those rows as C keep-active and touches none of them.

Neighbouring cells taken over (both are listed only as keep-active in `physik-gymnasium-8/replaces-de-by.json` on `main`; `git grep` found no other package that replaces or retires these ids):

| Legacy id | Old prompt | Category | Successor | Reason |
| --- | --- | --- | --- | --- |
| `01K8G8C0000000000000000J01` | SI unit of mechanical work and energy | A | `ph9-einheit-energie-arbeit` | Same retrieval (joule, 1 J = 1 N · m), same binary choice against the watt |
| `01K8G8D0000000000000000J01` | Celsius value of absolute zero | A | `ph9-absoluter-nullpunkt` | Same retrieval (−273,15 °C), same distractor |
| `01K8G8D0000000000000000J03` | Why boiling water stays at 100 °C | A | `ph9-siedeplateau` | Same retrieval; the successor states the curriculum's reason (potential energy of the particles) and drops garbled characters in the old concept |

The other five items of the two Grade 8 cells stay keep-active: three multi-part syntheses that span several new cards, the golden rule of mechanics and levers, which the current curriculum no longer teaches. Nothing is retired. The Grade 10 cells are not part of this mapping: Kreisbewegung and Wellen are mapped by physik-gymnasium-11, and the nuclear-physics cell (`de-by:gymnasium-10-physik-kernphysik-radioaktivitaet-zerfallsgesetz`) belongs to a future Grade 10 package. The Grade 12 atomic and quantum cells (Bohr model, Franck–Hertz, photoelectric effect) ask upper-school content and have no Grade 9 successor.

Cell version `2026.11.1` declares the three `replaces`. `physik-gymnasium-9/scripts/validate-migration.mjs` (CI step in the `cells` job) installs the four legacy cells and the new cell in temporary libraries, checks that card state and reviews move unchanged, that only the three old ids leave active reviews, that a repeat install changes nothing, and that a learner holding both cards of a pair makes the install refuse the merge and keep both histories.
