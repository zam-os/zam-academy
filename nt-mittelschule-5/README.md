# Natur und Technik 5 · Bavarian Mittelschule

A ZAM Academy package for Jahrgangsstufe 5 of the Bavarian Mittelschule, aligned with the [official Natur und Technik 5 Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/5/nt), checked on 14 November 2026. At the Mittelschule, Biology, Chemistry and Physics perspectives are taught together in the combined subject Natur und Technik, so this one package covers all four Lernbereiche; the Academy registers it once as `fach: "nt"` and reaches it through the Biologie, Chemie and Physik paths. Learner text is German and addresses the learner with "du".

| Lernbereich | Lessons | Focus |
| --- | ---: | --- |
| 1 · Naturwissenschaftliches Arbeiten | 5 | Inquiry steps, simple lab equipment and experiment logs, hazard pictograms and lab safety, scientific models vs. reality, tables, diagrams, sources and specialist language |
| 2 · Lebensgrundlage Sonne | 13 | Day and night (Earth rotation), seasons (orbit and tilted axis), solar energy conversion, Celsius scale and thermometer comparison, thermal expansion, conductors and insulators, conduction/convection/radiation, skin structure and UV/skin-type protection, light and shadow, reflection and traffic safety (blind spot), spectral colours, eye imaging and lenses |
| 3 · Mensch und Gesundheit | 9 | Four cooperating organ systems, healthy everyday habits, digestive tract, nutrients and energy, evaluating eating habits, skeleton, S-curved spine, joints/muscles as antagonists, back-friendly posture and sport |
| 4 · Materie, Stoffe und Technik | 5 | Pure substances vs. mixtures in the particle model, states of matter, characteristic substance properties, laboratory separation methods, waste sorting and recycling |

## How a lesson runs

The start page is „Dein Versuchslabor“: a drawn house with four rooms, one per Lernbereich, and an empty place on the shelves for each of the 32 lessons. Nele and Tarek introduce themselves and guide through the lessons. Every finished lesson puts its experiment on the shelf and a card on „Dein Versuchstisch“. All lessons are open from the start and run in the same five steps:

1. **Entdecken:** set or touch a picture that answers at once, for example turn the Earth, change the colour of a lamp, bend an arm or hold a magnet over a mixture.
2. **Verstehen:** three or four short pieces with one idea each, and the key rule. „Alles noch einmal lesen“ opens the full text.
3. **Werkstatt:** three rounds, for example sort, put in order, find in a picture, set an experiment, build a sentence or lead a dialogue.
4. In **Üben** the quick check and two tasks have tips. Two optional bonus tasks follow in the same row. The first attempt has no tip. A wrong answer unlocks help.
5. In **Zeigen** learners write a text and compare it with a model. A second text is optional. The app saves both drafts separately and does not grade them.

The three stars represent the workshop, required tasks and bonus. Complete the three workshop goals and all three required tasks to put the experiment on the shelf. The page announces completion even if the workshop comes last. Bonus tasks and writing are optional. A later mistake never takes a star away. Completion records practice and does not change FSRS mastery in ZAM.

Across 32 lessons there are 96 workshop goals, 96 required tasks, 64 bonus tasks and 64 writing prompts with models. Every drag also works by tapping and with the keyboard. A calm view switches movement off.

In the light and shadow lesson the guided question now specifies a visible shadow image. A screen is needed to show that image. The region in shadow still exists when the screen moves away.

Earlier completions and both drafts carry over. A full former advanced set covers the required tasks. Individual answers from that set count towards the bonus star, including retired tasks. Only the same question can appear solved in the bonus row. New bonus answers never complete a partial old set.

| Folder | Content |
| --- | --- |
| `src/curriculum/` | full texts, quick checks, writing tasks with models, sources |
| `src/studio/content/` | explanations, rounds and new tasks of the lessons |
| `src/studio/scenes/` | the pictures, all drawn in this repository |
| `src/studio/engine.ts` | rules of the rounds and tasks, without a page |
| `src/studio/lesson.ts`, `lab.ts` | lesson page and start page |

## Scope and evidence

[coverage.json](coverage.json) holds all 41 Kompetenzerwartungen verbatim with their lessons; `scripts/check-curriculum.mjs` finds each one in the stored curriculum page (`tests/fixtures/curriculum.html`, SHA-256 `456b05f9d83b5b7b79e6723ebe892bb63f65890bd807947bd29f52a0a213d9b0`). Twelve rows are `supported` rather than `implemented` because physical school experiments, hands-on measurements with real thermometers/scales/glassware, partner work, or personal daily lifestyle routines cannot take place inside an app; the app prepares, models and reflects them (`coverage.json` documents what remains in class).

All pictures are SVG drawn in this repository, without external requests; the coasts of the globe come from public-domain Natural Earth data ([src/data/NOTICE.md](src/data/NOTICE.md)). They are simplified, and every lesson says so under „Quellen und Hinweise“. Source links were opened once and their real page titles read (see [docs/nt-mittelschule-5-coverage.md](../docs/nt-mittelschule-5-coverage.md)); they open only on a user click.

Progress and texts stay in the `localStorage` of this browser (`nt_ms5_academy_progress_v1`, colour scheme `nt_ms5_theme`, calm view `nt_ms5_motion`). Next to every text field, „Wo bleibt mein Text?“ explains what to do on a shared user account. Resetting the progress deletes the texts too. No accounts, analytics, external fonts, embeds or background requests. Teacher videos are not part of this version; a separate step adds and checks them.

## Develop and verify

```sh
npm ci
npm run dev           # http://localhost:5243/nt-mittelschule-5/
npm test
npm run typecheck
npm run build
npm run package:zip
npm run check:curriculum
npm run test:browser
ZAM_CORE=file:///absolute/path/to/zam-core/dist/index.js node scripts/validate-cell.mjs
```

`npm run package:zip` creates `release/ZAM-Academy-NT-5-offline.zip` with the self-contained HTML and starters for Windows, macOS and Linux. `validate-cell.mjs` installs the cell twice in a disposable library, enrols every card and checks idempotence and source links; it never touches a personal library.

`npm run test:browser` starts the installed Chrome without a window and with an empty profile (set `CHROME_BIN` if Chrome is installed elsewhere) and checks `dist/index.html`. It opens every step of every lesson in the light and the dark theme at 1280 and 320 pixels and measures: at most 120 words at once, at most 40 before the first action, no text below 14 px (pictures included), contrast 4.5:1, no sideways scrolling. In windows of 1280×800, 1366×650 and 375×700 it checks that the first action is visible when a lesson opens and that card and tip stay visible after a wrong card. It also checks the quick check, the comparison with a model, reloading and the dialogs, and rejects page errors and external requests. `BROWSER_QA_PART` (`positions`, `studio` or `lessons`), `BROWSER_QA_VIEWS` (for example `light-1280,dark-320`) and `BROWSER_QA_SLICE` (for example `1/2`) select a part, so parts can run at the same time. `BROWSER_QA_DIR` sets the folder for pictures and the report.

## Cell contract and publication

`cell.json` is the only card list: 32 atoms, one per lesson, with two cards each (a binary `tier1_fast` check and a concise `tier2_synthesis` recall), 64 cards total and 35 soft prerequisite edges. Every card cites `https://academy.zam-os.org/nt-mittelschule-5/#lesson=<id>`. Atom and item ULIDs and lesson anchors are pinned in `tests/fixtures/public-contract.json` and become a contract on first publication.

`zam-os/zam` holds no Mittelschule (`de-by:mittelschule-*`) cells, so `replaces-de-by.json` is an empty, unapproved proposal (`status: "proposal-only"`, `approved: null`) and `cell.json` declares no `replaces` and no `retired_items`. Related Realschule Grade 5 cells (`de-by:realschule-5-natur-technik-mikroskop-experiment-dateien`, `de-by:realschule-5-biologie-mensch-skelett-bewegung-organe`) are already mapped cleanly in `biologie-realschule-5`; unclaimed Gymnasium Grade 5 cells (`de-by:gymnasium-5-natur-technik-mikroskop-experiment-oop`, `de-by:gymnasium-5-biologie-mensch-skelett-sexualbiologie`) remain active at their school type unless Thomas decides otherwise (see [docs/nt-mittelschule-5-coverage.md](../docs/nt-mittelschule-5-coverage.md)).
