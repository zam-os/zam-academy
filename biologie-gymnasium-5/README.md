# Biologie 5 · Bavarian Gymnasium

A ZAM Academy package for Jahrgangsstufe 5 of the Bavarian Gymnasium. At the Gymnasium, Biology in Grade 5 is not a separate subject: it is **Lernbereich 2 "Schwerpunkt Biologie"** (ca. 42 hours) of the subject *Natur und Technik*. This package follows that part of the [official Fachlehrplan Natur und Technik 5](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/5/nt_gym), fetched on 14 November 2026. Lernbereich 1 "Schwerpunkt Naturwissenschaftliches Arbeiten" (propaedeutic chemistry, physics and geography, ca. 42 hours) is out of scope. Grade 5 has one Fachlehrplan for all Ausbildungsrichtungen, so no lesson carries a track. Learner text is German and addresses the learner with "du".

| Station | Lehrplan | Lessons | Focus |
| --- | --- | ---: | --- |
| 1 · Forschen wie in der Biologie | NT5 2.1 | 10 | Erkenntnisweg and fair experiments, lab and field techniques, error sources, starch/fat/CO₂ tests, light microscope, wet mounts and biological drawings, models, protocols/tables/diagrams, sources and technical language, how knowledge changes (Redi, Harvey, Hooke) |
| 2 · Lebewesen & Zellen | NT5 2.2 | 3 | Characteristics of living things, animal and plant cells, tissues and levels of organisation |
| 3 · Sinne & Reaktion | NT5 2.3 | 4 | Sense organs, stimulus-response chain, reaction time and alcohol in traffic, protecting ears and eyes |
| 4 · Skelett & Bewegung | NT5 2.3 | 4 | Skeleton, joints, antagonistic muscles, keeping the locomotor system healthy |
| 5 · Ernährung, Atmung & Kreislauf | NT5 2.3 | 11 | Energy demand, cellular respiration, nutrients and energy content, balanced diet, digestion, surface enlargement, gas exchange, circulation, pulse and breathing, heart health, smoking |
| 6 · Pubertät & Fortpflanzung | NT5 2.3 | 4 | Reproductive organs, simplified cycle (no hormones) and fertilisation, puberty and hygiene, body autonomy and prevention of abuse |
| 7 · Blüten & Samenpflanzen | NT5 2.4 | 5 | Flower structure, flower diagrams, pollination and fertilisation, wind vs. animal pollination, plant families |
| 8 · Ökosystem Grünland | NT5 2.5 | 3 | Identification key, habitat and community with field measurements, intensive vs. extensive management |

## How a lesson runs

The start page is „Vom Labor bis hinaus auf die Wiese!“: a research station, cut open like a doll's house. One path with 44 stops leads from the laboratory under the roof through the rooms into the garden and the meadow. Romy and Malik introduce themselves and guide through the lessons. Every finished lesson becomes a page in „Dein Feldbuch“. All lessons are open from the start and run in the same five steps:

1. **Entdecken:** set or touch a picture that answers at once, for example cut a cube of clay into smaller ones, bend an arm, follow a drop of blood or take a cherry blossom apart.
2. **Verstehen:** three short pieces with one idea each, and the key rule. „Alles noch einmal lesen“ opens the full text.
3. **Werkstatt:** three rounds, for example sort, put in order, find in a picture, set a picture, check statements or lead a dialogue.
4. **Üben:** one row of tasks: the quick check, three tasks with a tip and two harder bonus tasks.
5. **Zeigen:** write freely, then compare with a possible solution. A second text is voluntary. The app does not grade free writing.

The bonus tasks show no tip; help comes only after a wrong answer. They ask for something else than the required tasks: read the result of an experiment, compare measured values, find the mistake in someone's work, put steps in order or transfer a principle to something new.

The three stars stand for solved tasks only: workshop, tasks, bonus. A lesson is finished with its workshop and the tasks that have a tip; the bonus is voluntary. A later wrong click takes nothing away. Completion records practice, not demonstrated mastery, and never changes FSRS mastery in ZAM.

Until version 0.1 the lessons had two levels. Every task solved there still counts, a finished lesson stays finished, and old links with `&level=` open the lesson. `src/studio/former-level.ts` keeps the names of the old tasks for this. A bonus answer never completes a former Level 2 that was only half done.

The package has 132 workshop rounds, 176 required tasks, 88 bonus tasks (23 of them from the former Level 2, 65 new) and 88 writing tasks with a model. Every drag also works by tapping and with the keyboard; a calm view switches the movement off. Each area has its own accent colour in both themes.

| Folder | Content |
| --- | --- |
| `src/curriculum/` | full texts, quick checks, writing tasks with models, sources |
| `src/studio/content/` | explanations, rounds and new tasks of the lessons |
| `src/studio/scenes/` | the pictures, all drawn in this repository |
| `src/studio/engine.ts` | rules of the rounds and tasks, without a page |
| `src/studio/lesson.ts`, `way.ts`, `fieldbook.ts` | lesson page, start page and field book |

Measured values in the pictures (pulse, breathing, temperatures on the meadow, bales of hay, the two-point test) are invented examples. Three relations are calculated: fall time of the ruler t = √(2s/g), surface of the cubes 96 · n cm² for edges of 4/n cm, and 17 or 37 kJ per gram.

## Scope and evidence

[coverage.json](coverage.json) holds all 47 Kompetenzerwartungen of Lernbereich 2 verbatim with their lessons; `scripts/check-curriculum.mjs` finds each one in the stored page (`tests/fixtures/curriculum.html`, SHA-256 `c22960dc12b56f17929c58fdc7a1519583ae6869cb1d3ffe442067522bb58d58`). The official page prints an editing marker `[/decision]` inside one competence (simple slides); it is copied verbatim. 17 rows are `supported` rather than `implemented` because real microscoping, dissecting flowers, collecting and identifying plants outdoors, field measurements, hand-drawn sketches, building physical models, changing one's own habits, and prevention work led by trained staff cannot happen in an app; each such row says in `in_class` what stays in class.

Content that later grades teach is left out on purpose: hormonal regulation of the cycle, placenta and pregnancy (Biologie 8), seed structure, germination, organ functions of plants and photosynthesis (NT6). A test checks that these terms do not appear.

All drawings are inline SVG without external requests, and they are simplified. The drawings on the body, puberty and reproduction are plain diagrams. Source links were opened once and their real page titles read (see [docs/biologie-gymnasium-5-coverage.md](../docs/biologie-gymnasium-5-coverage.md)); they open only on a user click.

Progress and texts stay in the `localStorage` of this browser (`biologie_gy5_academy_progress_v1`, colour scheme `biologie_gy5_theme`, calm view `biologie_gy5_motion`). Next to every text field, „Wo bleibt mein Text?“ explains what to do on a shared user account. Resetting the progress deletes the texts too. No accounts, analytics, external fonts, embeds or background requests. Teacher videos are not part of this version; a separate step adds and checks them.

## Develop and verify

```sh
npm ci
npm run dev           # http://localhost:5246/biologie-gymnasium-5/
npx tsc --noEmit
npm test
npm run package:zip     # build, ZIP and verify:release
npm run test:browser
node scripts/check-curriculum.mjs
ZAM_CORE=file:///absolute/path/to/zam-core/dist/index.js node scripts/validate-migration.mjs
```

`npm run package:zip` creates `release/ZAM-Academy-Biologie-5-Gymnasium-offline.zip` with the self-contained HTML and starters for Windows, macOS and Linux, and verifies it. `validate-migration.mjs` installs the three old Gymnasium 5 cells with review histories in a disposable library, then this cell, and checks the approved migration, idempotent install and enrolment, source links and the refused merge on collisions; it never touches a personal library.

`npm run test:browser` starts the installed Chrome without a window and with an empty profile (set `CHROME_BIN` if Chrome is installed elsewhere) and checks `dist/index.html`. It opens every step of every lesson in the light and the dark theme at 1280 and 320 pixels and measures: at most 120 words at once, at most 40 before the first action, no text below 14 px (pictures included), contrast 4.5:1, no sideways scrolling; at 1280, 768 and 320 pixels no text under the row of dots. In windows of 1280×800, 1366×650 and 375×700 it checks that the first action is visible when a lesson opens and that card and tip stay visible after a wrong card. It also checks the quick check, both texts of every lesson with their models, reloading and the dialogs, and rejects page errors and external requests. `BROWSER_QA_PART` (`positions`, `studio` or `lessons`), `BROWSER_QA_VIEWS` (for example `light-1280,dark-320`) and `BROWSER_QA_SLICE` (for example `1/2`) select a part, so parts can run at the same time. `BROWSER_QA_DIR` sets the folder for pictures and the report.

## Cell contract and publication

`cell.json` is the only card list: 44 atoms, one per lesson, with two cards each (a binary `tier1_fast` check taken from the lesson's quick check and a concise `tier2_synthesis` recall), 88 cards and 50 soft prerequisite edges. Every card cites `https://academy.zam-os.org/biologie-gymnasium-5/#lesson=<id>`. Atom and item ULIDs and lesson anchors are pinned in `tests/fixtures/public-contract.json` and become a contract on first publication.

`zam-os/zam` holds three Gymnasium Grade 5 cells that no other package had claimed (`de-by:gymnasium-5-biologie-mensch-skelett-sexualbiologie`, `de-by:gymnasium-5-biologie-pflanzen-bluetenbau-samen`, `de-by:gymnasium-5-natur-technik-mikroskop-experiment-oop`, 24 items). Thomas approved [replaces-de-by.json](replaces-de-by.json) on 2026-11-14 (`status: "approved"`, `approved: "2026-11-14"`): 4 A successors declare `replaces` (`bg5-skelett-check`, `bg5-bluete-check`, `bg5-bestaeubung-befruchtung-check`, `bg5-zellen-check`), 0 B, 20 C, of which 19 stay active and 1 (pflanzen J04, a composite on the four flower whorls) is listed in `retired_items` with its history kept. Byte-exact snapshots with SHA-256 are in `tests/fixtures/`; see [docs/biologie-gymnasium-5-coverage.md](../docs/biologie-gymnasium-5-coverage.md).
