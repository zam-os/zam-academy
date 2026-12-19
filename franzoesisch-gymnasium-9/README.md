# French 9 · Bavarian Gymnasium · First foreign language

This ZAM Academy package follows the [Grade 9 LehrplanPLUS for French as the first foreign language](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/franzoesisch/1-fremdsprache). It continues [French 8 as the first foreign language](../franzoesisch-gymnasium-8/) and fills the Grade 9 atlas slot `franzoesisch` at Gymnasium. The [Grade 9 package for the second foreign language](../franzoesisch-2fs-gymnasium-9/) has its own atlas entry.

| Stage | Focus |
| --- | --- |
| Projets, avenir et métiers | Futur simple and irregular stems, s’en aller / fuir / recevoir / suivre, dream jobs and internships, job/internship mediation, short digital presentations |
| Si … alors : conditions et conseils | Conditionnel présent and passé, si-clauses types I, II and III (building on Grade 8 plus-que-parfait), personal advice emails, everyday & service dialogues |
| Éviter les répétitions et préciser | Adverbial pronouns y and en (use, position, choice), indefinite determiners and pronouns (chaque, chacun/e, quelque/s, plusieurs, la plupart de, tout/e/s, certain/e/s, différent/e/s, divers/e/s), describing diagrams |
| Jeunes, débats et vie sociale | Listening to discussions, youth lifestyle and social realities, polite agreement and disagreement, role perspectives, text structure and connectors, intonation and speech flow |
| Suisse, Versailles et 22 janvier | Francophone Switzerland map, Swiss French features, Louis XIV and Versailles, Versailles vs. Loire castles, 22 January and Franco-German friendship, current events with reliable sources |
| Romans, vlogs, presse et méthodes | Youth novels and character relations, descriptions and inner monologues, films and vlogs, creative interviews, regional-press mediation, bilingual dictionaries and learning strategies |

The 36 lessons use German guidance and French examples. Each has a worked example, a key rule, a visual explorer with a three-goal workshop, a quick check, two short answers, a guided task and a transfer task. Explorers include interactive SVG sketches for francophone Switzerland and Versailles/Loire architecture, four timelines, a proportional bar chart, colour-coded word tiles, process diagrams, a register scale and a dictionary card. Grade 10 grammar (subjonctif présent, discours indirect au passé, voix passive, receptive passé simple, ne … ni … ni … / ne … aucun, craindre / se plaindre) is excluded and checked by tests.

## Use

Extract the [offline bundle](release/ZAM-Academy-Franzoesisch-Gymnasium-9-offline.zip) after building it, or open `dist/index.html`. Three listening lessons (`f9-1-debat-ecoute`, `f9-1-intonation-flux`, `f9-1-francais-suisse`) can use an installed French voice or a partner reading the transcript. Natural recordings, spontaneous conversations, role-play and pronunciation feedback need real people and real audio.

Progress and drafts stay in this browser under the key `franzoesisch_gym9_academy_progress_v1`. The reset button deletes progress and texts across tabs.

The cell `zam-academy:franzoesisch-gymnasium-9` holds 108 cards linked to their lessons. Thomas approved the mapping of the legacy Grade 9 and neighbouring Grade 8 cells in [`replaces-de-by.json`](replaces-de-by.json) on 2026-12-06: version `2026.12.2` moves the Grade 8 `y` card `…J03` to `f9-1-pronom-y-check` with `replaces`; the seven other legacy cards stay active and nothing is retired. Package version `0.1` is awaiting teacher review.

## Verify

```sh
npm ci
npm run typecheck
npm test
npm run package:zip
node scripts/verify-browser.mjs
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-cell.mjs
```

The dev server uses port `5335`. Browser verification uses an installed headless Chrome; set `CHROME_BIN` for another executable or `BROWSER_QA_DIR` for the report and screenshots. Cell checks use `zam-core` 0.54.0 as pinned in CI.

See the [curriculum and card record](../docs/franzoesisch-gymnasium-9-coverage.md).
