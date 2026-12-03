# English 9 (Second Foreign Language) · Bavarian Gymnasium

This ZAM Academy package follows the [Bavarian LehrplanPLUS for English as a second foreign language](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/englisch/2-fremdsprache) for grade 9, checked on 3 December 2026. It builds on the [grade 8 second-language package](../englisch-2fs-gymnasium-8/README.md) (present perfect, past perfect, conditionals II/III, gerund/infinitive patterns, passive voice, Canada and Tudor/US history). Directions are in German and practice materials are in English, with German source material where mediation tasks call for it.

| Stage | Lessons | Material and practice |
| --- | ---: | --- |
| Kommunizieren, Diskutieren & Mitteln | 6 | Australian podcast, discussion round with backchannel signals, commercials, short talk and video application, everyday and complex mediation |
| Sätze verknüpfen & betonen | 6 | Non-defining and commenting relative clauses, participle clauses (-ing, past and having forms), -ing survey versus infinitive (`stop`/`remember`), `do`-emphasis |
| Zeit, Gewohnheit & Wiedergabe | 5 | `would` and `used to`, tense/aspect survey, future choices survey, indirect speech for statements, questions and requests in all tenses |
| Australien, Neuseeland & London | 6 | Australia map (coast, Outback, reef), colony to Commonwealth timeline, Aboriginal perspectives at Uluru, New Zealand excursion, diverse London and central London |
| Schule, Beruf & Zukunft | 6 | UK/US school systems and qualifications, constitutional monarchy versus presidential system, internship and holiday job, CV and application letter, job interview simulation, consumption and sustainability |
| Texte, Literatur & Medien | 6 | News report, comment and letter to the editor, short story, poem/song/short play, creative continuations, film sequences, media risks and source checks |
| Sprache reflektieren & selbständig lernen | 5 | AUS/NZ varieties and English as a world language, linking and commenting words with `So do I`/`Me neither`, figurative idioms, articles and substantivised adjectives, autonomous learning |

Each of the 40 lessons includes an interactive visual workshop with three goals (clickable SVG maps for Australia, New Zealand and London; an Australia timeline, participle and indirect-speech flow diagrams, career steps, film explorers, timelines and three-part boards), a quick check, two short-answer items, and open two-level practice with model solutions and self-assessment criteria. The grammar reference summarizes thirteen key topic blocks with examples and direct lesson links. Four lessons provide local listening playback (`en-AU`, `en-US`, `en-GB` and `en-NZ`) alongside partner reading transcripts.

All 120 ZAM cards (`zam-academy:englisch-2fs-gymnasium-9`, cell version `2026.12.1`) cite their corresponding lesson. The [curriculum matrix](coverage.json) documents all 45 verbatim LehrplanPLUS expectations (`25` `implemented`, `20` `supported`). Authentic recordings and film, spontaneous live discussion and interviews, extensive reading, independent research and teacher feedback stay in classroom practice.

[`replaces-de-by.json`](replaces-de-by.json) records the `proposal-only` inventory (`approved: null`) of the legacy grade 9 cell `de-by:gymnasium-9-englisch-participles-gerund-british-empire-commonwealth` (`0` Category A, `0` Category B, `4` Category C `keep-active` with reference to the approved `englisch-gymnasium-9` mapping), so `cell.json` declares neither `replaces` nor `retired_items` until Thomas reviews the mapping.

## Use

Open `dist/index.html` after building or extract `release/ZAM-Academy-Englisch-2FS-Gymnasium-9-offline.zip` and launch the included self-contained HTML or starter script offline. External source links open only on user click. Progress, drafts, and self-checks stay only in the browser (`localStorage` key `englisch_2fs_gym9_progress_v1`) and can be cleared at any time with the reset button. Teacher review is open for package version `0.0`.

## Verify

```sh
npm ci
npm run typecheck
npm test
npm run package:zip
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-cell.mjs
BROWSER_QA_DIR=/tmp/zam-e9s-browser node scripts/verify-browser.mjs
```

Use the `zam-core` version pinned in repository CI (`0.54.0`). On Linux systems without Chrome at the default macOS path, set `CHROME_BIN=/usr/bin/google-chrome`. The headless browser verification opens `dist/index.html`, checks both task levels of every lesson at desktop (`1280px`), tablet (`720px`), and mobile (`375px`) widths in light and dark themes, completes all 40 workshops (including SVG hotspot clicks), tests grammar-reference navigation, completes a full lesson, and verifies cross-tab storage reset. The Vite development server uses port `5327`.
