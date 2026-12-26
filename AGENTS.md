# Agent instructions for ZAM Academy

Rules for **all** coding agents working in this repo (Codex,
Antigravity/Gemini, Claude Code, Copilot, …). They are the **package
standard**: what a learning package must be before its pull request is
opened, and what a reviewer checks it against. [README.md](README.md) explains
how an app and its ZAM cell fit together
([ADR 2026-10-19](https://github.com/zam-os/zam/blob/main/docs/adr/2026-10-19-zam-academy-cells.md)
in zam-os/zam); if this file and the README disagree, the README wins and this
file gets fixed.

Every package has real learners, for example pupils preparing for the
Abschlussprüfung. Wrong, off-curriculum or broken content costs them. "It
builds and the tests pass" is not the bar.

## Hard rules

1. **Never approve a mapping yourself.** Only Thomas approves the card
   mapping in `replaces-de-by.json`, explicitly. The catalog gate
   (`scripts/mapping-approval.mjs`) reads only `approved`: an ISO date
   `YYYY-MM-DD` publishes, `null` blocks. After his approval set `approved`
   to its date and put his words and where he gave them into `source` (the
   gate does not read `source`; it is the record for people). Until then
   `"approved": null`, and while the cell declares `replaces` or
   `retired_items` the catalog step of CI stays red on purpose. A request such
   as "build the package" or "publish it" is no approval of a history
   transfer.
2. **Claim only what you checked, and show how.** Every claim in a PR
   description (test counts, "videos verified", "covers LB 1–5") names the
   command or check behind it. Never write "100 %".
3. **Open the built app in a browser before you say it works.** Unit tests do
   not render the app; a PR once shipped a blank page with 13 green tests.
4. **Follow the official curriculum, not memory.** Read the current
   LehrplanPLUS Fachlehrplan of the grade for every Zweig (section 1) and
   build the lessons from its Kompetenzerwartungen. For non-school
   adult-learning paths in `Weltwissen` (`world_subjects`), follow the
   documented competence and primary-source standard in
   `docs/erwachsenen-lernpfade.md`.
5. **Cards live only in `<app>/cell.json`.** No card lists, exports or
   generator scripts that hold card text anywhere else.
6. **Published identifiers are contracts.** After a cell's first publication
   its lesson ids, item ids and slugs never change; changes use `replaces`
   and raise the version.
7. **No third-party requests, no new dependencies.** Progress stays in
   `localStorage`; teacher videos are plain links, never embeds. New npm
   dependencies need Thomas's approval.
   **Free learner text** (a writing desk, a wiki editor) may stay in
   `localStorage` as well (Thomas's decision of 2026-11-21). The browser keeps
   it apart per device account, browser, profile and origin, and does not
   sync it; one account shared by several pupils is the school's mistake,
   not a risk to show prominently in a lesson. Next to the field a small
   clickable marker explains this, in the sense of "Hast du dein eigenes
   Benutzerkonto oder teilst du es mit anderen? Falls du es teilst, lösche
   am Ende den Lernstand und die Texte." The notes for parents and teachers
   say the same, and "Fortschritt zurücksetzen" deletes the texts too. The
   app never reads, rates or sends these texts.
   **Discovery Island exception** (`mathematik-grundschule-4`, explicitly
   approved by Thomas on 2026-10-31;
   [agent-recorded decision reference](https://github.com/zam-os/zam-academy/pull/72#issuecomment-6564246975)):
   local progress may use
   transactional IndexedDB, and an approved first-party teacher recording
   may use a native HTML video player and travel in the offline ZIP. This
   permits neither third-party embeds nor background requests. Recording
   rights, captions, transcript and teacher content approval remain required.
   No recording is currently approved.
8. **Stay in your package.** Besides the package folder, a new package may
   touch `academy.json`, `scripts/package-ci.json`,
   `.github/workflows/pages.yml`, `README.md` and `docs/`. Changes to other
   packages go into their own PR.
9. **Never raise a package's major version yourself.** Version 1 needs a
   teacher of the grade to accept the package, version 2 and higher a new
   package type; both only on Thomas's explicit word. Record it in
   `publication.json` as
   `"approval": { "major": 1, "date": "YYYY-MM-DD", "source": "…" }`
   (the major number he approved, his words and where he gave them); the
   registry test refuses a major version above 0 without a record for exactly
   that major, so a teacher's acceptance never counts for version 2.

## 1. Start from the curriculum

- Source: `https://www.lehrplanplus.bayern.de/fachlehrplan/<schulart>/<jgs>/<fach>[/<wpfg>]`,
  for the Realschule usually `wpfg1` (Zweig I) and `wpfg2-3` (Zweig II/III);
  some subjects have one Fachlehrplan for all Zweige. The site answers 403 to
  some networks and fetch tools; then use the Wayback Machine:
  `https://archive.org/wayback/available?url=lehrplanplus.bayern.de/fachlehrplan/…`
  names a snapshot, `curl -sL --compressed "https://web.archive.org/web/<timestamp>id_/<url>"`
  fetches it. Note the snapshot date. Try the live page first with a browser
  User-Agent (`curl -sL --compressed -A "Mozilla/5.0" <url>`); that often
  works where a fetch tool gets 403. The page holds every Lernbereich in its
  HTML; strip `<script>`, `<style>` and tags to read it. Record the SHA-256 of
  the fetched page (`curriculum_sha256` in `coverage.json`).
- The Gymnasium has Ausbildungsrichtungen instead of Zweige. A subject can
  have one Fachlehrplan for all of them with a Profilbereich only for the NTG
  (Physik 11: Lernbereich 4). Such lessons carry `tracks: ["NTG"]`; their
  atoms bind `track: "NTG"`, and the atoms for everyone bind no track at all.
  ZAM expands combined tracks only for the Realschule.
- Write down every Lernbereich with its hours and every Kompetenzerwartung
  verbatim, per Zweig. Zweige can differ in content, not only in depth: in
  Mathematik 10, Zweig I has Abbildungen and Logarithmusfunktionen, Zweig
  II/III has Raumgeometrie and quadratische Funktionen.
- Check the neighbouring grades: build on what was taught before (and say so,
  e.g. "Wiederholung aus M8"), leave out what comes later or belongs to other
  school types, and look at what existing packages already teach.
- Map the competences to lessons in `<app>/coverage.json` and test the
  mapping: every competence has a lesson, every lesson a competence or an
  entry in `optional_lessons`. A new file uses the form of
  `bwr-realschule-9/coverage.json` (`curriculum`, `checked`, and per row `lb`,
  `competence`, `lessons`, `evidence`); a package with several Zweige adds
  `track` to every row, because LB numbers differ between the Zweige. Existing
  matrices keep their own schema and tests (Geographie `areas`, Biologie,
  Algorithmen and Datennetze `competencies`). Content beyond the curriculum
  is marked as such and stays small.
- "Verbatim" is checked, not typed from memory: after writing `coverage.json`,
  search every `competence` in the text of the fetched page with a short
  script (whitespace normalised) and state the result, e.g. "34 rows, 0 not
  found". The page uses the non-breaking hyphen U+2011 in places such as
  "U‑I‑Kennlinie"; copy it.
- Some competences cannot happen in an app: real Schülerexperimente, research,
  group work, presentations, excursions. Do not claim them. Give the row
  `"status": "supported"` and say in `evidence` what the package provides and
  what stays in class; `"implemented"` is for competences the lessons cover
  (`physik-gymnasium-11/coverage.json`). Where the curriculum says
  "qualitativ", do not add formulas and calculation tasks for it.
- Where a package has Zweige, every lesson names its `tracks` and a
  `lehrplan` label such as `M10 LB 1 (I) · M10 LB 1 (II/III): Trigonometrie`.
- **Non-school adult-learning packages** live under `world_subjects` in
  `academy.json` (never in `faecher`, so installed ZAM clients keep parsing
  `academy.json` under schema 1). Instead of a LehrplanPLUS page, document
  their competence framework and verified primary sources in `coverage.json`
  and `docs/` as specified in `docs/erwachsenen-lernpfade.md`, and remove the
  package's entry from `planned_packages` when adding it to `pakete`.

## 2. Build on the strongest existing package

Take the app shell (index.html, main.ts, styles, storage, checker, engine)
from the closest existing package and keep its documented model: don't strip
comments, don't rename DOM ids the code looks up, replace every text that
names the old grade or subject. Match the reference's depth, not only its
file list; a lesson with one exercise and one trivial goal is a scaffold, not
a lesson.

| Subject | Reference | Take from it |
| --- | --- | --- |
| Mathematik | `mathematik-realschule-9` | HTML lesson shell, labs with draggable handles, exercise generators with a guided and a harder version, the full test suite; the row of tasks (section 3) from `mathematik-gymnasium-5` |
| Physik, Chemie | `physik-realschule-10`, `chemie-realschule-9` | models, lessons per Zweig, migration validation |
| Physik (Gymnasium) | `physik-gymnasium-11` | the Physik 10 shell with `coverage.json`, one accent per stage, a Formelsammlung, an Ausbildungsrichtung with Profilbereich, proposal-only mapping |
| Biologie | `biologie-realschule-10` | one shared learning path (no Zweige), migration validation |
| Geschichte | `geschichte-realschule-9` | source workshop, migration validation |
| Geographie | `geographie-realschule-9` | map workshop, coverage matrix (own schema) |
| Wirtschaft | `bwr-realschule-9` | coverage.json, case workshops, migration validation |
| Informatik | `sql`, `algorithmen`, `datennetze` | bilingual apps (DE/EN), local workshops |

There are two lesson shells. The **HTML shell** (`mathematik-realschule-9`,
`physik-realschule-9`) renders `explanationHtml`, a quiz with `options` and
labs. The **JSON shell** (`physik-realschule-10`, `bwr-realschule-9`,
`biologie-realschule-10`) escapes its `paragraphs`, so they hold plain text,
never HTML, and shows the key rule as `takeaway`; its quiz is an `answer`
with exactly two `wrong` answers. `chemie-realschule-9` keeps the rule in
`rule` and asks its quick check with two options. Write lessons in the form of
the shell you copied.

Start by copying the reference folder (`cp -R <reference> <app>`), then
delete `node_modules`, `dist`, `release` and the reference's
`tests/fixtures`. Everything that still names the reference is a bug a
learner will see or a collision with its data. Find it with
`grep -rn "<old grade>\|<old school>\|<old app name>" <app> --exclude-dir=node_modules`
and check these places by hand:

- `index.html`: title, description, brand mark, footer link, and the theme
  key in the inline script;
- the `localStorage` keys (`STORAGE_KEY` in `src/storage/progress.ts`, the
  theme key in `src/main.ts`): a copied key makes two packages overwrite each
  other's progress on the shared origin `academy.zam-os.org`;
- `vite.config.ts` (`base`, a free dev port: the highest in
  `grep -o "port: [0-9]*" */vite.config.ts | sort -t' ' -k2 -n | tail -1`
  plus one), `package.json` (name, description),
  `scripts/build-release-zip.mjs` (file names and the README text),
  `src/zam/zam-link.ts` (app URL, cell id and title);
- texts in `src/main.ts` that state numbers (lessons, models, cards): count
  them again at the end, and the package `README.md`, which is rewritten, not
  edited.

Write the content in pieces you can check: types and pure model functions
first, then one lesson file per Lernbereich, and run `npx tsc --noEmit` and
`npm test` after each piece instead of once at the end. Recalculate every
number in an explanation, a worked example and a model solution before
moving on; a wrong example is the most likely defect in a new lesson.

Port the reference's test suite with the package: lesson metadata and pinned
ids, the tests of the interactive parts and the exercise generators, the cell
tests and the mapping tests. For Mathematik that is the suite of
`mathematik-realschule-9`: finite readouts on a sampled slider grid (9, 6, 4
or 3 points per slider, 400 seeded settings from seven sliders on), a witness
per lab goal, no goal reached at the start, handles that follow the pointer,
and 80 generated tasks per version and lesson that accept the rounded answer
typed with decimal comma or point.

## 3. Lesson standard

Every lesson has

- an explanation that is correct and complete for its competence, in school
  language, with a worked example and the key rule (HTML shell:
  `<div class="example">` and `<div class="merke">`; JSON shell: plain
  `paragraphs` and the `takeaway`);
- the formulas or key terms for the Formelsammlung, where the subject has
  them;
- a quick check with plausible wrong answers and an explanation of the right
  one, in the form of the shell (Mathematik: at least three `options`);
- an interactive part (lab, model, workshop) that shows what the lesson is
  about and gives learners goals they can reach, none reached at the start,
  each proven reachable by a test (Mathematik: exactly three goals per lab);
- tasks that make learners use the knowledge. Where tasks are generated, a
  lesson has at least two generators and shows **one row of tasks, no level to
  choose** (see below). Values are plausible (triangles exist, probabilities
  lie in [0; 1]), rounding never flips a yes/no answer, and typical mistakes
  get a targeted hint.

**One row of tasks** (Thomas's decision of 2026-12-26: one level is enough;
reference `mathematik-gymnasium-5`):

- **Required:** the quick check and `requiredCorrect` tasks with a tip
  (Mathematik: 3). With them and the lab goals the lesson is complete, and the
  page says so.
- **Bonus:** where harder tasks are possible, two bonus tasks follow in the
  same row (in Mathematik tasks 4 and 5). They show no tip, help comes only
  after a wrong answer. The page calls them voluntary, and completing a lesson
  never depends on them.
- A generator makes both versions: `level` 1 is the required task, `level` 2
  the bonus. The bonus asks something else, not the same with larger numbers,
  and is never a guess between two buttons. Check its answers a second time
  from the words of the task (`tests/bonus.test.ts`), and test that the row can
  show every generator in both versions.
- UML keeps its two levels. Other packages with a choice of level keep it until
  they are reworked. Then every task solved on either former level still
  counts, a finished lesson stays finished, and old links with `&level=` open
  the lesson. A bonus answer must not complete a half-done former level 2.
- *Proposal, not decided by Thomas yet:* in a grade with an Abschlussprüfung or
  Abiturprüfung at least one transfer task in the style of the exam belongs to
  the required tasks.

Each stage (one per Lernbereich) gets its own accent colour instead of one
palette for the whole package (`[data-lb]` blocks at the end of
`physik-gymnasium-11/src/styles.css`, for light and both dark selectors).

Every source link a lesson shows is fetched once and its real page title
read (`curl -sL -A "Mozilla/5.0" <url> | grep -o "<title[^>]*>[^<]*"`); a
status 200 alone proves nothing on sites that answer every path. Do not
link pages you could not open (LEIFIphysik answers 403 to scripts). Give no
current statistics from memory, such as shares of energy sources: link the
official source and let the task ask for the research.

German learner text uses "du", the terms of the LehrplanPLUS, the decimal
comma (`fmt()`), the real minus sign "−" (U+2212), "·" for multiplication and
a space before units. Test these conventions instead of trusting the text:
no `\d\.\d` in lesson text (mind section numbers such as "3.1" in labels),
and no ASCII minus in generated tasks. `Intl.NumberFormat("de-DE")` writes
negative numbers with the ASCII hyphen, so `fmt()` must replace it by "−";
check the `fmt()` you copied. Bilingual apps keep their other language versions; each
follows the conventions of its language, and their tests
(`algorithmen/tests/i18n.test.ts`, `datennetze/tests/i18n.test.ts`) stay
green. No hype, no filler.

## 4. Teacher videos

Except for the explicitly approved Discovery Island first-party player
(rule 7), videos are plain links to German explainers (`teacherVideo` in
`mathematik-realschule-9`). Authors of a new package add none: a separate
step adds and checks them afterwards (Thomas's decision of 2026-10-22).
Whoever adds a video makes sure it really teaches the lesson's topic at the
learners' level (Mathe by Daniel Jung, Lehrerschmidt, MathemaTrick,
simpleclub, …) and checks each candidate:

```bash
curl -s "https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<id>&format=json"
```

It returns the real title and channel. Use only videos whose real title
matches the lesson, store `{ url, title, author }` with that title, pin the
ids in the tests, and list lesson → id → real title in the PR. A pinned id is
worth something only after this check. To find candidates:
`curl -s -A "Mozilla/5.0" "https://www.youtube.com/results?search_query=<query>" | grep -o '"videoId":"[^"]*"' | sort -u`.

## 5. The ZAM cell

- One atom per lesson (the registry test compares `lessons` in
  `academy.json` with the atoms; UML is excepted, and Mathematik 4 counts the
  lessons its atoms cite), usually two to four cards per
  atom; more where the lesson's competences or a B row need them
  (`mathematik-realschule-9` has atoms with up to seven).
- Atom and item ids of a new cell are real ULIDs, generated once and then
  kept; no hand-made patterns, no renumbering (zam-core: the id "is the one
  string that must not be improvised"). A one-time script outside the repo
  (in your scratch folder) may build the first `cell.json` and draw the ids;
  it is not committed, and later changes edit `cell.json` directly. Published cells such as
  `mathematik-realschule-9` keep the ids they were published with.
- Cards ask lasting knowledge: a short question and a short, exact answer.
  Tier 1 has a binary `fast_check` (`options` of length 2, `correct_index: 0`),
  tier 2 a `sample_solution`. Curated `choice_distractors` are optional; if a
  card has them, it has exactly two, each with a `reason` that names the
  misconception, and neither may differ from the answer only by a sign or an
  operator: zam-core's `checkCandidate` drops those as `equals_answer`, so
  such variants belong in `fast_check` only. The Mathematik 9 suite expects
  distractors on every card, tier 2 included. Formulas as
  `question_segments` / `concept_segments` with TeX and German `speech`.
- `prerequisites` link the atoms a card builds on; `curricula` bind each atom
  to its stage and to the Lernbereich of every Zweig it serves.
- Every card cites its lesson: `https://academy.zam-os.org/<app>/#lesson=<id>`.
- Validate with the published zam-core pinned in CI (it installs the cell and
  runs zam-core's distractor checks):
  `ZAM_CORE=<file URL of zam-core's dist/index.js> node scripts/validate-cells.mjs <app>`.

## 6. Existing ZAM cards: `replaces-de-by.json`

ZAM may already hold cards on the topic: `de-by:…` cells in zam-os/zam
(`tests/fixtures/curriculum/`, `src/kernel/library/bundled-cells.ts`).
Learners have review histories on them.

- Map **every** old item, with a reason per row:
  **A** same atomic retrieval: one successor declares `replaces`.
  **B** the whole old multi-part prompt, with its whole answer and sample
  solution, kept on one dedicated successor.
  **C** split, corrected or uncertain: no `replaces`; retire it with
  `retired_items` if it should leave active reviews.
  Never spread one history over several cards.
- Keep byte-exact snapshots of the old cells in `<app>/tests/fixtures/` (the
  repo stores LF; hash the LF bytes), list them with their SHA-256 in
  `sources` together with `source_repository` and `source_commit`, and add
  `<app>/scripts/validate-migration.mjs` registered in `cellChecks` in
  `scripts/package-ci.json` (as in `bwr-realschule-9`). Check that histories
  move unchanged, old ids leave active reviews, repeated installs change
  nothing, and a learner holding cards on both ids makes the install refuse
  an automatic merge.
- Old cells follow older curricula. Look also at the `de-by` cells of the
  neighbouring grades for topics that the LehrplanPLUS teaches in your grade
  (Physik 11 Gymnasium: the old grade-10 cells on Kreisbewegung and Wellen),
  and at the cells named after your grade whose topics now belong elsewhere
  (they become C, keep-active). Say in `docs/` which cells you took in and
  why, so no card is mapped by two packages; whether a neighbouring grade's
  cell belongs to your mapping is a question for Thomas, so ask it in the PR.
- A proposal-only file has `"status": "proposal-only"`, `"approved": null`
  and per row an `action`: `propose-replace-after-approval` for A and B,
  `keep-active` or `propose-retire-after-approval` for C. Its tests check
  that every old id has exactly one row, that each proposed successor slug
  exists once in the cell, and that the cell declares no `replaces` and no
  `retired_items`. It needs no `validate-migration.mjs`; remove the copied
  one together with its `cellChecks` entry.
- By default (Thomas's decision of 2026-10-22) a new cell ships first
  without `replaces` and `retired_items`; it then needs no approval, and the
  mapping stays a proposal (`"status": "proposal-only"`) until the approved
  version follows. Keep that gap short and close it before ZAM bundles the
  cell: a learner who meanwhile holds cards on both an old id and its
  successor makes zam-core refuse the whole install of the later version.
  For a package where Thomas approves the mapping before the merge (as for
  Mathematik 10), the `replaces` ship with the first publication.
- ZAM bundles a cell with `npm run academy:sync` in zam-os/zam, which reads
  the published `https://academy.zam-os.org/catalog.json`; the ZAM pull
  request therefore follows the published Academy cell. ZAM's Realschule
  groups are I, II, IIIa and IIIb; a cell track `II_III` reaches II, IIIa and
  IIIb.

## 7. Integration

- Branch from the current `main`, and merge `main` again before opening or
  updating the PR; a PR with conflicts gets no CI at all.
- Register a published package in `academy.json` (`pakete`: app, version, Fach, grade, school,
  Zweige, lesson and card counts), add it to the Pages list (CI finds a package by its
  `package.json` and tests only the packages a change touches), add the README row and a dev port, keep the `zam-home-link` back to
  `https://academy.zam-os.org/`, and make `npm run package:zip` work.
- Every new package goes public with its first merge: `publication.json`
  status `ready`, version `0.0`, registered in `academy.json`, the Pages list
  and the README (Thomas's decision of 2026-11-21: with so many packages a
  hidden one gets lost; version 0 already says that teacher review is open).
  The status `local-only` keeps a package out of the public catalog, atlas
  registry and Pages list. Use it only when Thomas asks for it for that
  package, and say so in the PR. CI still validates the cell of a
  `local-only` package. Shared publication tooling belongs in its own PR
  rather than a new-package PR.
- Every package has a **package version** in `publication.json`
  (`"version": "0.0"`), shown in the app inside the `zam-home-link` and in the
  atlas (`academy.json`). `0.n`: not yet accepted by a teacher of the grade;
  `1.n`: accepted by one; `2.n` and higher: a fully new, modernised package
  type. A new package starts at `0.0`. Every merged change to a package folder
  raises the minor number once:
  `node scripts/package-version.mjs bump <app>` sets all three places, and the
  `changes` job of CI fails when a changed package kept its version. A change
  to nothing but the package's `package-lock.json` keeps the version (Thomas's
  decision of 2026-12-25). Only Thomas raises the major number (hard rule 9).
  The package version is not the cell `version` in `cell.json`, which ZAM
  reads.
- There is no `preview` status any more (Thomas's decision of 2026-11-17):
  every published package is `ready`, and version 0 says that teacher review
  is open.
- Document the curriculum check and the card mapping in `docs/` (see
  `docs/bwr-bestandsabgleich.md`, `docs/physik-10-coverage.md`).

## 8. Definition of done

In the package:

```bash
npm ci && npx tsc --noEmit && npm test && npm run build && npm run package:zip
```

`npm run build` runs `tsc` over the tests too, so tests must not import
`node:*` modules unless the package has `@types/node`.

At the repo root, with zam-core installed at the version CI pins
(`ZAM_CORE_VERSION` in `.github/workflows/ci.yml`) into a scratch folder
outside the repo (`npm init -y && npm i zam-core@<version>`), and
`<file URL>` = `file:///<scratch folder>/node_modules/zam-core/dist/index.js`:

```bash
node --test scripts/*.test.mjs
node scripts/package-version.mjs check origin/main   # every changed package raised its version
ZAM_CORE=<file URL> node scripts/validate-cells.mjs <app>
ZAM_CORE=<file URL> node <app>/scripts/validate-migration.mjs   # when cards are replaced
```

Then open the built `dist/index.html` in a browser; headless Chrome is
enough:

```bash
chrome --headless=new --window-size=1280,2600 --screenshot=<png> "file:///<path>/dist/index.html#lesson=<id>"
```

Look at every lesson and every view: the learning path, each lesson with its
interactive part at the start, a required and a bonus task, reference views
such as the Formelsammlung, in light and dark theme (`--force-dark-mode`
gives the dark scheme; a taller window such as `1280,5200` shows the tasks
at the end of a lesson).

For many lessons, add a check of the rendered page to the screenshots:
`chrome --headless=new --virtual-time-budget=1500 --dump-dom "<url>#lesson=<id>"`
for every lesson (with `&level=<n>` where a package still has levels), then
look inside `<main>` for the lesson title, the task prompt, the interactive
part and for `NaN` or `undefined`. Remove `<script>` and `<style>` first: the
single-file build carries every lesson's text in its script, so a search over
the whole dump finds everything even on a blank page. In zsh, loop over a list
with a script file or `bash -c`; an unquoted `$ids` is not split into words.

The PR description states what the package covers per Zweig, the evidence
above (commands with their results; for added videos the table lesson → id →
real title), open gaps, and, when cards are replaced, the A/B/C summary
Thomas is asked to approve. Before the merge, a second agent reviews the PR
against this file.
