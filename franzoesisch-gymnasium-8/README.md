# French 8 · Bavarian Gymnasium · First foreign language

This ZAM Academy package follows the [Grade 8 LehrplanPLUS for French as the first foreign language](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/franzoesisch/1fs). It continues [French 7 as the first foreign language](../franzoesisch-gymnasium-7/) and fills the Grade 8 atlas slot `franzoesisch` at Gymnasium. The [Grade 8 package for the second foreign language](../franzoesisch-2fs-gymnasium-8/) has its own atlas entry.

| Stage | Focus |
| --- | --- |
| Échanger, dialoguer, résoudre | Travel announcements and podcasts, Sauzay and Voltaire exchanges, arrival etiquette, conflict resolution, pronominal inversion questions, lequel, individual mode/school vocabulary |
| Décrire et nuancer | Country prepositions, adverbs in -ment, -emment, -amment and -ément with comparison, frequent adverb placement, personne ne / rien ne, mise en relief, fractions and survey charts |
| Raconter dans le temps | venir de and être en train de, plus-que-parfait and anteriority, reflexive verbs in the past, receptive agreement after avoir, courir, rire, croire and mourir, character relations and story structure |
| Grand Est, villes et Québec | Grand Est and Strasbourg (European Parliament), Marseille and Lille, Québec as partner province, Canadian French, German-to-French programme mediation, medieval castle, Tour de France, Roland-Garros, Fête de la musique, current-event newspaper writing |
| Médias, langue et méthodes | Current music and media, register and youth-slang restraint, forum posts and rap with netiquette, short talks, word formation, paraphrase, dictionary/fiches d’écriture/spell-check, suspense/solennel/but and IPA, verb valencies |

The 41 lessons use German guidance and French examples. Each has a worked example, a key rule, a visual explorer with a three-goal workshop, a quick check, two short answers, a guided task and a transfer task. Explorers include interactive SVG maps for Grand Est/Strasbourg, Marseille/Lille and Québec, four timelines, a medieval castle sketch, a scaled pie chart, scaled time-trial bars, conflict and narrative-arc diagrams, a departure board, a dictionary card and colour-coded word tiles. Grade 9 grammar (adverbial y and en, futur simple, conditionnel, si-clauses) is excluded and checked by tests.

## Use

Extract the [offline bundle](release/ZAM-Academy-Franzoesisch-Gymnasium-8-offline.zip) after building it, or open `dist/index.html`. Three listening lessons (`f8-1-voyage`, `f8-1-podcast`, `f8-1-sons`) can use an installed French voice or a partner reading the transcript. Natural recordings, spontaneous conversations, role-play and pronunciation feedback need real people and real audio.

Progress and drafts stay in this browser under the key `franzoesisch_gym8_academy_progress_v1`. The reset button deletes progress and texts across tabs.

The cell `zam-academy:franzoesisch-gymnasium-8` holds 123 cards linked to their lessons. It ships without `replaces` and `retired_items`; the mapping of the legacy Grade 8 cell in [`replaces-de-by.json`](replaces-de-by.json) is a proposal awaiting Thomas's decision. Package version `0.0` is awaiting teacher review.

## Verify

```sh
npm ci
npm run typecheck
npm test
npm run package:zip
node scripts/verify-browser.mjs
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-cell.mjs
```

The dev server uses port `5308`. Browser verification uses an installed headless Chrome; set `CHROME_BIN` for another executable or `BROWSER_QA_DIR` for the report and screenshots. Cell checks use `zam-core` 0.54.0 as pinned in CI.

See the [curriculum and card record](../docs/franzoesisch-gymnasium-8-coverage.md).
