# Chemistry 10 Gymnasium curriculum and legacy card review

The [coverage matrix](../chemie-gymnasium-10/coverage.json) records the
six Lernbereiche for HG, SG, MuG, WWG and SWG and the four for NTG.
On 2026-12-05 the Bavarian LehrplanPLUS pages were downloaded directly,
their HTML was hashed, and the 89 competency statements in the matrix
(42 NTG and 47 HG–SWG) were found in the corresponding pages after
normalizing whitespace. LB 1 has no separate hours because it cuts
across the subject. [NTG Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/chemie/ch-ntg)
· [HG–SWG Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/chemie/ch)

| Study path | Lernbereiche | Emphasis |
| --- | --- | --- |
| NTG | LB 1, 2 (28 hours), 3 (28 hours), 4 (28 hours) | Chemical practices, proton transfer, redox, nucleophilic and electrophilic reactions, fats and surfactants |
| HG, SG, MuG, WWG and SWG | LB 1, 2 (15 hours), 3 (20 hours), 4 (18 hours), 5 (18 hours), 6 (13 hours) | Chemical practices, molecular structure, intermolecular forces, proton transfer, redox, nucleophilic and electrophilic reactions |

The package adapts the orbital, structure and intermolecular force lessons
from the [Grade 9 Academy package](../chemie-gymnasium-9/) to the HG–SWG
path. For the NTG these topics are Grade 9 prerequisites. Redox reactions in
Grade 10 add oxidation numbers and aqueous half-equations to the Grade 9
electron-transfer model. Grade 11 has its own wider food and pharmaceutical
chemistry context. The app here introduces sugar structures and ester
reactions within the Grade 10 scope. [Grade 9 NTG](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/chemie/ch-ntg)
· [Grade 9 HG–SWG](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/chemie/ch)
· [Grade 11](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/chemie)

Activities marked `supported` in the matrix prepare or discuss classroom
work. Students conduct real experiments and titrations under supervision,
gather sources and measurements, and present and defend broader evaluations
in class. The NTG profile models illustrate plant indicators, gas solubility,
conductivity, salt protolysis and neutralization calorimetry. The course
also models the fermentation and emulsion concepts. The curriculum leaves
additional profile investigations to the school. The titration model
represents the equivalence point through stoichiometry and offers a
diprotic transfer exercise for the NTG. It has no pH titration curve.

## Legacy card evidence

The [proposal](../chemie-gymnasium-10/replaces-de-by.json) references five
byte-exact ZAM fixture snapshots from the source commit it records. It
reviews both named Grade 10 cells, two Grade 9 cells with remaining
Grade 10 material and the Grade 11 carbohydrate cell. The Grade 11 amino
acid and polymers cells were considered. Their combined prompts do not
match the overview of peptide condensation or esters in Grade 10.

| Source | A: proposed single-card transfer | C: keep active |
| --- | --- | --- |
| Grade 10 hydrocarbons | Acyclic alkane formula | 3 |
| Grade 10 oxygen-containing groups | Secondary alcohol oxidation, ester condensation | 2 |
| Grade 9 redox | Oxidation number rises during oxidation | 3 |
| Grade 9 stoichiometry and protolysis | Brønsted acid as proton donor | 3 |
| Grade 11 carbohydrates | Glucose hemiacetal, why sucrose is nonreducing | 2 |

Seven A proposals await Thomas's approval of the mappings, including
the proposed ownership of neighboring-grade prompts. There are zero B
and thirteen C rows. The Grade 8 Avogadro and Grade 9 Daniell-electrode
transfers already have owners. The Grade 10 cell declares zero transfers
or retirements. Run `node chemie-gymnasium-10/scripts/verify-legacy-snapshots.mjs`
from the repository root to verify the source hashes and prompt inventory.
