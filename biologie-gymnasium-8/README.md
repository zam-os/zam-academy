# Grade 8 Biology · ZAM Academy

One learning path for all Bavarian Gymnasium tracks. The course has 27 lessons,
27 labelled figures and visual comparisons, 19 interactive models, and 81 ZAM
cards. It follows the six areas of the official [LehrplanPLUS](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/biologie).

| Area | Lessons | Examples of the interactive work |
| --- | ---: | --- |
| Scientific inquiry and evaluation | 5 | Isolate variables in a fair comparison, identify pond animals and switch graph types for the same data. |
| Senses, nerves and hormones | 7 | Trace a reflex, focus the eye, compare sound exposure and change glucose regulation. |
| Human reproduction and development | 6 | Compare cycle phases, track exchanges across the placenta and compare contraceptive mechanisms. |
| Behaviour and learning | 3 | Change two factors in a stickleback decoy model and compare conditioning designs. |
| Addiction and health | 3 | Explore the effects of triggers and identify points to seek support. |
| Changing ecosystems | 3 | Compare succession states, reconnect a floodplain and intervene in a global material flow. |

Each lesson includes an explanation, a worked example, a quick check and a
workshop. Level 1 offers guiding questions. Level 2 applies the topic to a new
case. Learners compare their written reasoning against a model and criteria.
Drafts and progress stay in browser storage. The built app runs offline.
On a shared browser account, learners can clear both drafts and progress
after class with **Lokalen Fortschritt zurücksetzen** in the learning path.
The information marker beside the answer field points to this action.

The [coverage matrix](coverage.json) maps all 33 curriculum expectations to
lessons and names what needs classroom or field practice. The
[curriculum and legacy review](../docs/biologie-gymnasium-8-coverage.md)
records source checks and the approved transfer of two Grade 7 card histories.

## Run and verify

```sh
npm ci
npm run dev         # http://localhost:5312/biologie-gymnasium-8/
npm run typecheck
npm test
npm run build
npm run package:zip
CHROME_BIN=/path/to/chrome node scripts/verify-browser.mjs
```

The browser check opens the built single HTML file with networking disabled.
Set `BROWSER_QA_DIR` to save screenshots. The offline archive is generated at
`release/ZAM-Academy-Biologie-8-Gymnasium-offline.zip`.

Each card in [cell.json](cell.json) links directly to its lesson. The package
starts at version 0.0, with teacher review open. The field illustration on the
learning path was generated with OpenAI ImageGen. The teaching diagrams are
labelled schematics and the models identify their illustrative data.
