# Shared knowledge across learning paths

**Status:** Draft for decision (ADR draft), revised after Thomas's feedback
on PR 258. Nothing in this document is decided yet, and no package or cell
changes with it.\
**Date:** 2026-12-03\
**Decider:** Thomas (project owner)\
**Raised:** by Thomas on 2026-12-03 while merging PR 256
(`nt-mittelschule-9`). There he confirmed that the Realschule and Gymnasium
`de-by` cells on the same topics stay with their school type.\
**Related:**
[ADR 2026-10-19](https://github.com/zam-os/zam/blob/main/docs/adr/2026-10-19-zam-academy-cells.md)
(Academy cells, links back to the lesson) ·
[ADR 2026-08-14](https://github.com/zam-os/zam/blob/main/docs/adr/2026-08-14-central-learning-atoms-and-identity.md)
(five-object model, install never enrols, bonus content) ·
[ADR 2026-08-14b](https://github.com/zam-os/zam/blob/main/docs/adr/2026-08-14b-published-atom-identity-and-alignment.md)
(no automatic atom equality) ·
[ADR 2026-10-13](https://github.com/zam-os/zam/blob/main/docs/adr/2026-10-13-knowledge-atlas.md)
(knowledge atlas, home region) ·
[ADR 2026-10-26](https://github.com/zam-os/zam/blob/main/docs/adr/2026-10-26-curriculum-binding-withdrawals.md)
(bindings merge, omission is no withdrawal) ·
[ADR 2026-11-21](https://github.com/zam-os/zam/blob/main/docs/adr/2026-11-21-diagnosed-foundation-gaps.md)
(foundation gaps) ·
[ADR 2026-11-22](https://github.com/zam-os/zam/blob/main/docs/adr/2026-11-22-academy-index-browser-and-wizard-removal.md)
(Academy index browser, wizard removed) ·
[ADR 2026-11-25](https://github.com/zam-os/zam/blob/main/docs/adr/2026-11-25-private-academy-providers.md)
(private academies)

## The question

Every Academy package has its own cell, so the same knowledge exists as
separate atoms in several school-type packages: Mendel's rules, half-life,
the theorem of Pythagoras. Thomas asked for a concept that

1. serves different learning paths flexibly,
2. still uses shared knowledge elements, and
3. lets ZAM link the learner's own path, or else the first matching one,
   when a piece of knowledge should be trained anew in the Academy. The
   result is a link `https://academy.zam-os.org/<app>/#lesson=<id>`.

## Thomas's direction (2026-12-03, on PR 258)

Thomas reviewed the first draft and set the direction this version follows:

- **Only academy atoms remain.** The legacy `de-by` school atoms bundled in
  ZAM disappear within a few weeks. After that every atom comes from an
  academy: the ZAM Academy, which is always connected, or a private academy
  (ADR 2026-11-25).
- **Code names are English.** The first draft's `lernwege.json` is gone;
  every new identifier here is English.
- **Onboarding** happens through the Academy import, or on the knowledge
  map, which can show the territories of every connected academy.
- "**The learning path is the history of onboarded packages.**" A package
  the learner onboarded, for example Mathematik 8 Realschule, is the first
  link source for every knowledge element it binds.
- **Several packages can bind the same knowledge.** Thomas tends towards
  the last onboarded package as the link source, because the learner may
  have changed school. Knowledge from the earlier school is still not to be
  forgotten.
- **Removing a package** keeps learned cards that the remaining packages do
  not bind. They pause and can come back when a later package binds them,
  and then the earlier learning is picked up faster.
- **The curriculum can change every school year.** Topics drop out and new
  ones come in, which makes this flexibility especially valuable. The
  Academy always offers the current curriculum and carries the updated
  curriculum version at the start of every school year. For special
  reasons a learner may switch the curriculum year. „Falls für eine neue
  Lehrplanversion noch kein angepasstes Lernpaket existiert, muss das
  deutlich ersichtlich sein.“ (Part 6)

## Terms

- **Academy:** a publisher of packages: the ZAM Academy at
  `academy.zam-os.org`, or a private academy on its own origin.
- **Package:** one app with its lessons and its tile `<app>/cell.json`, for
  one path (school type, grade, subject, one or more tracks).
- **Knowledge element:** an atom with its practice items (ADR 2026-08-14,
  objects 1 and 4). Learners hold cards on items, and review history hangs
  on the item id. Thomas's message calls these shared units cells; this
  document says *knowledge element* and keeps *cell* for the tile file.
- **Binding:** package P binds atom A to lesson L of P. A package binds its
  own atoms through their `source_link`. Part 4 adds bindings to atoms that
  another package owns.
- **Learning path:** per learner, the packages they onboarded, in order,
  each with the date it was onboarded and, if it happened, removed.
- **Link source:** the package whose lesson ZAM opens for an atom.

## What exists today

Counted with a Python script over every `*/cell.json` at commit `8d908541`
(main, 2026-12-03):

- 147 cells, 5,389 atoms, 13,814 practice items.
- No atom id appears in more than one cell.
- 4,231 prerequisites, none of them pointing into another cell.
- Every atom has a `source_link`. In 5,383 atoms every item cites that same
  lesson; the 6 exceptions are UML atoms that span several lessons.

The same knowledge appears in several packages:

| Knowledge | Packages with their own atoms |
| --- | --- |
| Theorem of Pythagoras | `mathematik-realschule-9`, `mathematik-gymnasium-9`, `mathematik-mittelschule-9` |
| Thales' theorem | `mathematik-realschule-7`, `mathematik-gymnasium-7`, `mathematik-mittelschule-9` |
| Rule of three (Dreisatz) | `mathematik-realschule-5` and `-6`, `mathematik-gymnasium-5`, `mathematik-mittelschule-7` |
| Half-life | `physik-realschule-10`, `mathematik-realschule-10`, `mathematik-mittelschule-10`, and `nt-mittelschule-9` (merged later on 2026-12-03 in PR 256) |
| Photosynthesis | `biologie-gymnasium-6`, `biologie-gymnasium-11` |

Some of these items are the same retrieval: "Welche Seite eines
rechtwinkligen Dreiecks liegt dem rechten Winkel gegenüber?"
(`mathematik-realschule-9`, item `01K8MATH9RS00000000000K001`) and "Welche
Seite ist im rechtwinkligen Dreieck die Hypotenuse?"
(`mathematik-gymnasium-9`, item `01M8PT195096HA07BC3XHCJ25N`). Many others
look alike but are not interchangeable. Gymnasium 9 puts the right angle at
C and Mittelschule 9 puts it at A, so the hypotenuse is c in one and a in
the other. Half-life in Physik 10 is random decay and activity; in
Mathematik 10 it is a decay factor. ADR 2026-08-14b requires that reusing an
atom is an editorial act with a named reviewer, never an automatic match.

### What ZAM does today

From zam-os/zam main at `d1fcaaa1` (2026-11-30):

- **No per-learner record of packages.** `installed_tiles` and
  `tile_atoms` describe the library, not the learner, and installing never
  enrols (ADR 2026-08-14, Decision 3). Whether a learner holds a package is
  derived from cards that point at its app URL (`userHoldsAcademyAppCards`).
- **An atom may come from several tiles.** `tile_atoms` is many to many;
  curriculum bindings merge; scalars such as card texts and each item's
  `source_link` are last writer wins (`src/kernel/library/kvt-attach.ts`).
- **Library topics follow `source_link`** without its fragment (ADR
  2026-10-02).
- **Leaving a package is an open question** (ADR 2026-10-19, open question
  7: "Does one-click enrolment need a one-click way out?").
- **Cards can already be set aside and brought back.** `cards.detached_at`
  takes a card out of the queue without touching its FSRS state, and
  `learner_variants` records which cards it detached so that they can be
  reattached (`src/kernel/atlas/variants.ts`).
- **The learner's class came from the removed wizard.** The atlas home
  region and "Neue Inhalte zeigen" read the last curriculum selection
  (`learnerScope`), which nothing writes since 2026-11-22.
- **Private academies stay in their namespace.** They may not reuse a
  public atom or item id, and prerequisites stay inside one tile (ADR
  2026-11-25, Decision 5).

## Requirements

1. **No history is split, moved or invented** without Thomas's approval
   (hard rule 1). Removing a package deletes no card and no review.
2. **Published identifiers stay** (hard rule 6).
3. **The link follows the learner's own choices,** made on their device. The
   link carries only package and lesson; the page opens on the learner's
   click (ADR 2026-10-19, Decision 6).
4. **A package stays in its folder** (hard rule 8). Binding an existing atom
   must not require edits to the package that owns it.
5. **Older ZAM versions keep working.** Without the new data they open the
   item's own `source_link`, as today.
6. **The current curriculum is the default,** and a package that does not
   match it is marked clearly, wherever a learner chooses or uses it.

## Part 1: the learning path is the history of onboarded packages

ZAM records, per learner, every package they onboard (for example a table
`learner_packages` with package id, onboarded date and removed date). In a
team library each member writes only their own rows, like `user_settings`.

- **Two ways in, one record.** The Academy import (ADR 2026-10-19, Decision
  5, and ADR 2026-11-22) and the territories on the knowledge map both
  onboard a package, and both write the same entry. The map can show the
  territories of every connected academy; the ZAM Academy is always
  connected.
- **Onboarding package P** installs P's tile and the tiles that own atoms P
  binds (Part 4), and creates cards for every atom P binds that the learner
  does not hold yet. Cards the learner already holds keep their history,
  and paused ones come back (Part 3).
- **An update of P** (a new cell version) changes nothing in the order.
- **Onboarding a removed package again** adds a new entry, so it counts as
  the latest.
- **The latest package also places the learner.** Its school type and grade
  can give the atlas its home region and its year for "Neue Inhalte zeigen",
  which the wizard's selection used to provide.
- **"Aufgenommen"** means an active entry in the learner's path, instead of
  cards that point at the app URL.

## Part 2: choosing the link source

For a card's atom ZAM takes the first of these that exists:

1. **The learner's onboarded packages that bind the atom, latest onboarded
   first.** ZAM opens that package's lesson for the atom.
2. **The first matching known package** that binds the atom, if no
   onboarded package does. "Known" means a tile ZAM has installed or
   bundled; the atom's own package is always among them. "Matching" means
   closest to the learner's latest package: the same school type first, then
   the same subject, then the nearest grade not above theirs, then the
   nearest grade above. Ties go to the atom's own package, then to catalog
   order.
3. **The item's own `source_link`,** in a ZAM without this data.

**Why the latest, not the first.** A learner who moves from the Realschule
to the Gymnasium learns in the Gymnasium package now. The first-onboarded
rule would keep sending them back to the school they left. The earlier
package keeps its own cards in review for as long as it stays in the path,
so its knowledge is not forgotten; only its link precedence goes.

**When rule 2 applies.** It applies to an atom that the learner holds
although no onboarded package binds it:

- a bonus atom from a neighbouring path (ADR 2026-08-14, Decision 6);
- a paused card that a foundation-gap offer brings back (Part 3);
- a card kept active after its package was removed, if Thomas chooses that
  option (open decision 2).

The label names the package when it is not one the learner onboarded, for
example "Lektion öffnen ↗ · Mathematik 7 Realschule".

### Examples

These examples assume that packages bind shared atoms (Part 4); today no
atom is shared.

1. **Onboarding.** A learner onboards `mathematik-realschule-8`. Every atom
   it binds links to its lessons.
2. **School change.** Later the learner moves to the Gymnasium and onboards
   `mathematik-gymnasium-7`, which binds some of the same atoms. Those now
   link to the Gymnasium 7 lessons. Atoms that only Realschule 8 binds still
   link there and stay in review.
3. **Removal.** The learner removes `mathematik-realschule-8`. Atoms that
   Gymnasium 7 binds stay as they are. Atoms that only Realschule 8 bound
   pause with their history. When the learner onboards
   `mathematik-gymnasium-9` and it binds some of them, those cards come back.
4. **An older ZAM** opens the item's own `source_link`.

## Part 3: removing a package

- **Removing P** marks its entry as removed. No card is deleted and no
  review history changes.
- **Atoms another active package binds** stay as they are; their link moves
  to the next package in the history.
- **Atoms no active package binds** pause. They leave the queue; their FSRS
  state and review logs stay untouched. ZAM records which cards the removal
  paused, as `learner_variants` does for detached cards.
- **They come back** when a package the learner onboards later binds them
  again. FSRS accounts for the time in between: a card that was stable comes
  back to a real test, and its history makes relearning faster than a new
  card. All returning cards are due at once, so the daily limits of the
  queue spread a large return.
- **A diagnosed foundation gap** (ADR 2026-11-21) may bring a paused
  foundation back on the learner's click. Today `foundationGapOffer` skips
  detached cards, so that ADR needs an amendment.
- **The removal dialog says what happens,** for example "38 Karten bleiben
  über Mathematik 7 Gymnasium aktiv, 52 pausieren. Dein Lernstand bleibt
  erhalten."
- **Personal cards** from Free Import belong to no package and never pause
  through this.

This answers ADR 2026-10-19, open question 7.

## Part 4: how a package binds shared knowledge

A package binds its own atoms as today: the atom's `source_link` is the
package's lesson. Sharing needs a way to bind an atom that another package
owns.

### Options

**B1: Identical copies.** The binding package ships a copy of the atom in its
own `cell.json`.

- zam-core already installs this, and `tile_atoms` records both packages.
- The item's `source_link` is last writer wins, so the copy cannot carry
  the binding package's lesson there; ZAM would need the link per package
  and atom anyway.
- Every edit to the atom changes all copies in one PR and raises the
  versions of every package that has one. An older copy installed after a
  newer one (a bundled cell after a catalog update) puts the old wording
  back and re-tests learners.

**B2: References.** The binding package names the atom and its own lesson
in a new tile field, and ships no copy. The example shows the format only:
`mathematik-gymnasium-9` has its own Pythagoras atom today.

```json
"uses_atoms": [
  {
    "atom_id": "01K8MATH9RS000000000000A01",
    "source_link": "https://academy.zam-os.org/mathematik-gymnasium-9/#lesson=py-1-beweis",
    "curricula": [
      { "provider": "lehrplanplus-bayern", "school_type": "gymnasium", "grade": 9, "subject": "mathematik", "exam_relevant": false, "topic_code": "lb6", "topic_title": "Satz des Pythagoras" }
    ]
  }
]
```

- Onboarding installs the owning tile too (installing never enrols) and
  creates cards only for the atoms the package binds.
- Every card exists once; an edit happens in one place, and no version skew
  can bring old wording back.
- The binding's `curricula` place the atom in this package's school type
  and grade as well; zam-core merges bindings already.
- Needs zam-core support: validating the field, installing the owning tile
  on onboarding, and keeping the link per package and atom. The Academy CI
  then pins that zam-core version.

**B3: Knowledge cells without an app.** Shared atoms move into cells of
their own, and packages only bind.

- Links now come from packages, so a card no longer needs its own lesson,
  which removes the main objection to this layout.
- It still needs a new top-level layout, owners and reviewers for cells
  without lessons, and a rule for how coarse such a cell is. B2 can grow
  into it later without changing an id.

| | B1 copies | B2 references | B3 knowledge cells |
| --- | --- | --- | --- |
| Card text exists | once per binding package | once | once |
| zam-core change | link per package and atom | `uses_atoms`, owning tile installed | new cell kind |
| Edit to a shared atom | every copy, every version | owning package only | knowledge cell only |
| Old wording after version skew | possible | no | no |
| Repository layout | unchanged | unchanged | new |

**Recommendation: B2.** It keeps every card in one place, fits the rule
that installing never enrols, and needs no change to existing packages.

### What a binding must satisfy

- **The lesson answers the atom.** A learner who works through lesson L can
  answer every current item of atom A, in the notation the items use.
  Pythagoras in Mittelschule 9 (hypotenuse a) therefore cannot bind an atom
  whose items call the hypotenuse c, unless the lesson shows both labels.
  The second-agent review checks this for every binding, as it checks videos
  (AGENTS.md, section 4), and the package's `docs/` file records atom →
  lesson → why.
- **One lesson per package and atom.** UML's atoms that span several
  lessons stay as they are.
- **The unit is the atom.** A Gymnasium 7 lesson may teach one atom of a
  Realschule 8 chapter and not the rest, so a package binds single atoms,
  not whole cells (open decision 5).
- **Prerequisites.** A package may declare a prerequisite on an atom it
  binds, because ZAM installs that atom with it. Prerequisites on atoms it
  does not bind stay out of scope, as in ADR 2026-11-25, Decision 5.
- **A published binding is not dropped silently.** Omission is no
  withdrawal (ADR 2026-10-26): removing a binding from a published package
  needs an explicit withdrawal entry with a reason, because it can pause
  learners' cards.

## Part 5: fit with identifiers, `replaces` and existing packages

- **Hard rule 6.** Bindings reference published atom ids and lesson ids and
  change neither. Lesson ids never change, so a binding's link stays valid.
- **Versions.** Adding a binding changes `cell.json`, so it raises the cell
  version (ZAM must learn the binding) and the package version.
- **The item's `source_link` stays** the owning package's lesson. It keeps
  serving older ZAM versions, and the package tests' rule "every card cites
  a lesson of its own app" stays true: own atoms cite own lessons, and a
  binding's link names a lesson of the binding package.
- **Published duplicates stay.** The Realschule 9 and Gymnasium 9
  Pythagoras atoms remain separate atoms. A learner who holds both reviews
  both. Merging them would move history with `replaces` (hard rule 1), and
  zam-core refuses the install for a learner who holds cards on both ids, so
  merge only pairs Thomas names. New packages bind an existing atom instead
  of writing a duplicate, wherever one of their lessons teaches it.
- **Legacy atoms.** The legacy `de-by` atoms leave ZAM before bindings
  exist, so this concept does not build on them; `replaces-de-by.json`
  mappings stay as they are.
- **The atlas.** `fachverbunde` already lets one package be reached through
  several subjects. Bindings do the same for knowledge elements: one
  element, several packages, one history.

### CI in this repository

1. Every `uses_atoms` entry names an atom of another published cell of the
   same academy, at most once per package, and never an atom the package
   owns.
2. Its `source_link` names a lesson of the binding package; the package's
   own test checks that the lesson exists, next to the pinned lesson ids.
3. Cell validation with the pinned zam-core accepts the field.
4. When a change edits the items of an atom that other packages bind, CI
   lists those packages, so that their bindings are checked again.
5. A withdrawn binding carries its explicit entry and reason.

## Part 6: a curriculum version for every school year

### What exists today

- **The school year in Bavaria** begins on 1 August and ends on 31 July
  (Art. 5 (1) BayEUG, read on gesetze-bayern.de on 2026-12-03).
- **A Fachlehrplan page names no version and no validity date.** The page
  for Mathematik 8 Realschule, Zweig I, fetched on 2026-12-03, lists its
  Lernbereiche and Kompetenzerwartungen. Its text contains none of
  "gültig", "Stand", "Schuljahr", "Änderung" or "Fassung". The Academy must
  therefore identify a version itself: by school year, fetch date, the
  page's SHA-256 and its list of competences.
- **The packages record their check, not a version.** On main at
  `2bc6f703`, 141 of 148 packages have a `coverage.json`. All 141 record the
  date of their curriculum check (`checked`, between 2026-10-20 and
  2026-12-03, so school year 2026/27). 84 record the page's SHA-256, and
  135 list every competence verbatim in `rows`. Six use an older schema of
  their own (Geographie, Biologie, Algorithmen, Datennetze). Seven have no
  `coverage.json`:
  `chemie-realschule-9`, `geschichte-realschule-9`,
  `mathematik-realschule-9`, `physik-realschule-9`, `physik-realschule-10`,
  `sql` and `uml`.
- **No package, binding or `academy.json` entry names a curriculum year.** A
  `lehrplanplus-bayern` binding has school type, grade, subject, track and
  `topic_code`, so a renumbered Lernbereich could not be told apart from the
  old one.

### Terms

- **Curriculum version:** the Fachlehrplan of one school type, grade and
  subject (and track, where the plans differ), as it applies from one school
  year until it changes. It is named after the school year it starts, for
  example 2027/28. Every package today serves the version recorded in
  2026/27.
- **Adapted package:** a package built for, and checked against, the
  curriculum version that applies in a given school year.

### The yearly curriculum check

- **When.** Every year before 1 August, so that the Academy carries the
  curriculum of the school year that begins then. Changes that are known
  earlier enter earlier. A page can also change during the school year;
  a repeated hash check flags it for a competence comparison.
- **What.** For every Fachlehrplan a package serves, fetch the page (live
  with a browser User-Agent, else the Wayback Machine, as AGENTS.md
  section 1 describes). Record the date and the SHA-256, extract the
  Kompetenzerwartungen, and compare them with the package's coverage rows
  in both directions: rows no longer on the page, and competences on the
  page that no row lists.
- **A changed hash alone is no new version.** Pages change navigation and
  layout. Only changed Lernbereiche, competences or hours start a new
  version. If nothing changed, the package is confirmed for the new school
  year.
- **Tooling.** A script (for example `scripts/curriculum-check.mjs`) fetches
  and compares for every package with `rows`. The 13 packages with another
  schema or without `coverage.json` first get coverage in the `rows` form,
  or a manual check until then.
- **The result lives in `academy.json`,** not in the package folders: a
  confirmation changes no package and raises no package version. ZAM already
  caches `academy.json`, and the atlas renders from it. The example is
  hypothetical; no change to Mathematik 8 Realschule is known.

```json
"school_year": "2027/28",
"curriculum_changes": [
  {
    "school": "realschule", "grade": 8, "fach": "mathematik", "tracks": ["I"],
    "from": "2027/28",
    "source": "https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/8/mathematik/wpfg1",
    "checked": "2027-07-14", "sha256": "…",
    "added": ["…"], "dropped": ["…"],
    "package": null
  }
]
```

- `school_year` is the school year the latest check covers. Until a check
  covers the current school year, ZAM and the atlas show "Lehrplan 2027/28
  noch nicht geprüft" instead of presenting the packages as current.
- Each package entry gains `"curriculum": { "from": "2026/27", "until":
  null }`. A package whose curriculum version ended gets `until`, the last
  school year it serves.
- A change record lists the competences added and dropped per Lernbereich.
  `package` names the adapted package once it exists; `null` means none
  exists yet.
- A phased introduction, with a new plan reaching one grade per year, is a
  change per grade and school year.

### How a package follows a new curriculum version

**C1: Adapt the package in place.**

- Learners who onboarded it under the old version get atoms of new topics
  they were never taught.
- The atoms of dropped topics leave the package, so these learners' cards
  pause although they learned them.
- Nobody can return to the old version.
- Not recommended.

**C2: One package, bindings per curriculum version.**

- Every binding and every lesson names the versions it belongs to. ZAM
  records the version a learner onboarded, and the app gets a version
  switch.
- This keeps one app, but puts a year dimension into cells, into ZAM's
  record of onboarded packages, and into every app and its tests.

**C3: A new package per curriculum version.**

- The adapted package is a new package for the new version. It binds the
  previous package's atoms for unchanged topics by reference (Part 4), owns
  atoms for new topics and leaves out dropped ones.
- The previous package gets `until`, is frozen, and stays published and
  onboardable.
- This fits Parts 1 to 3 without additions. A learner who onboards the
  adapted package keeps the history of every unchanged atom. Its lessons
  become the link source, because it is the latest onboarded package.
  Removing the old package pauses only the atoms of dropped topics.
- Costs: a new app folder per changed version, copied from the previous
  one and named with the first school year (for example
  `mathematik-realschule-8-2027`). It starts at package version 0.0,
  because a teacher's acceptance of the old version does not cover the new
  content (hard rule 9).

**Recommendation: C3.** Topics that move to another grade show the benefit
of shared knowledge elements most clearly. The receiving grade's adapted
package binds the atom that the old grade's package owns, so nothing is
duplicated and every learner keeps their history.

### What learners see

- **A school-year selector** in the Academy browser and on the map. It
  defaults to the current school year, which changes on 1 August, so
  onboarding always offers the current curriculum. For special reasons a
  learner switches the year, and both views then show the packages for that
  year's curriculum versions. The choice is a view setting: the package a
  learner onboards already fixes its curriculum version.
- **Every package row and map territory names its version,** for example
  "Lehrplan ab 2026/27", or "Lehrplan bis 2026/27" for a closed package. The
  app shows it next to its package version.
- **No adapted package yet:** if the selected year's curriculum changed and
  no adapted package exists, the field and the old package carry a clear
  marker, for example "Für den Lehrplan 2027/28 gibt es noch kein
  angepasstes Lernpaket". The marker comes with what changed and a link to
  the official Fachlehrplan. The old package stays usable under that
  marker.
- **Learners of an outdated package** see the marker on its row. Once the
  adapted package is published, ZAM offers it. Onboarding it moves the
  links, and removing the old package afterwards pauses only the atoms of
  dropped topics.

### Bindings need their curriculum version

A new version may renumber Lernbereiche. An atom bound by both the old and
the adapted package would then hold two bindings with the same school type,
grade and subject but different meanings. ZAM merges bindings, so the atlas
could no longer tell them apart. A `lehrplanplus-bayern` binding therefore
names the version it refers to:

- **Recommended:** a new field such as `"curriculum_version": "2027/28"`.
  A binding without it refers to the version recorded in 2026/27. The field
  becomes part of the binding's identity in zam-core.
- **Works today, but misuses the field:** a provider id per version, such as
  `lehrplanplus-bayern-2027`.

### Fit

- **Hard rule 4** ("Follow the official curriculum, not memory.") gets a
  date: the current Fachlehrplan is the one of the current school year,
  checked every year.
- **Hard rule 6.** A new version adds a package; old packages, lessons,
  atoms and items keep their ids.
- **No `replaces`.** Unchanged atoms are bound by the adapted package, not
  replaced.
- **Registry test.** `from` comes before `until`, at most one open package
  serves each field and track, and every change record with `package: null`
  belongs to a field whose package has `until` set.

## Migration

| Step | Repository | What | Packages touched |
| --- | --- | --- | --- |
| 0 | zam-academy | This document; Thomas's decisions | none |
| 1 | zam-os/zam | ADR that amends 2026-10-19 (way out, link source, "Aufgenommen"), 2026-11-21 (paused foundations) and possibly 2026-11-25; kernel: the learning path record, link choice, pause and return, `uses_atoms` in zam-core; release | none |
| 2 | zam-academy | Pin that zam-core; the CI checks above; an AGENTS.md section "Bind before you duplicate"; a test template for bindings | none |
| 3 | zam-academy | New packages bind existing atoms where their lessons teach them; existing packages add bindings where a lesson teaches another package's atom and no duplicate exists, such as a "Wiederholung aus M8" lesson | one package per PR |
| 4 | zam-academy | Merge chosen published duplicates with `replaces` | only pairs Thomas names |
| 5 | zam-academy | Coverage in the `rows` form for the 13 packages that lack it, or a manual check list for them | those 13 packages |
| 6 | zam-academy | `scripts/curriculum-check.mjs`, the `academy.json` fields `school_year`, `curriculum` and `curriculum_changes`, and the registry test; shared tooling, own PR | none |
| 7 | zam-os/zam | The binding's curriculum version in zam-core; the school-year selector and the markers in Studio, Mobile and on the map | none |
| 8 | zam-academy | The first yearly check, before 1 August 2027; adapted packages (C3) for the plans that changed | per changed plan |

The legacy `de-by` atoms are gone before step 3, so no step interacts with
them. Steps 5 to 7 must be done before the first yearly check.

## Consequences

**Easier**

- The link follows what the learner chose, and a school change moves it to
  the new school without a setting.
- A learner can leave a package without losing what they learned there, and
  the knowledge comes back with its history when a later package binds it.
- New packages reuse reviewed cards instead of writing duplicates.
- The current curriculum is explicit for every school year, and a missing
  adapted package is visible instead of silent.
- A topic that moves to another grade keeps its cards and every learner's
  history.

**Harder**

- ZAM needs a per-learner record of packages, pause and return, and the
  `uses_atoms` field, before the Academy can share an atom.
- Every binding needs a content check.
- An edit to a shared atom concerns every package that binds it.
- The curriculum check is due every year before 1 August, and every changed
  curriculum version needs a new package.

**Unchanged**

- Card texts, ids, `replaces` and the mapping approval.
- The item's `source_link`, which stays the fallback.

## Side finding, not part of this concept

The link choice no longer needs tracks, but the atlas and the curriculum
bindings do, and their names are not uniform yet. The Mittelschule uses `R`
and `M` in 14 packages and `regelklasse` and `mittlere-reife-klasse` in
`mathematik-mittelschule-9`. The Realschule uses `III` only in
`wirtschaft-recht-realschule-9`, next to `IIIa` elsewhere. Normalising them
is a separate change.

## Open decisions for Thomas

1. **Latest or first.** Is the latest onboarded package the link source,
   as you tend to?
2. **Pause on removal.** Do cards that no remaining package binds pause
   automatically, or does the removal dialog ask whether to keep them
   active?
3. **Fallback.** If no onboarded package binds an atom, is it the known
   package closest to the latest one (recommended), or plain catalog order?
4. **Binding mechanism.** References with `uses_atoms` (recommended), or
   identical copies?
5. **Binding unit.** Single atoms (recommended), or whole cells?
6. **Who approves a binding.** The package author plus the second-agent
   review (recommended, since no history moves), or you per binding?
7. **Across academies.** May a private academy's package bind ZAM Academy
   atoms? ADR 2026-11-25 today forbids reusing public ids; a reference would
   not rewrite them.
8. **Published duplicates.** Keep them separate (recommended), or merge
   chosen pairs with `replaces`?
9. **New curriculum version.** A new package per version that binds the
   unchanged atoms (C3, recommended), or bindings per version inside one
   package (C2)?
10. **Year switch.** A view setting in the Academy browser and on the map
    (recommended), or a choice stored for the learner?
11. **Deadline.** Is the yearly check due before 1 August, when the
    Bavarian school year begins (recommended), or before the first day of
    school in September?
12. **A binding's curriculum version.** A new field in zam-core
    (recommended), or a provider id per version?

## Status history

- 2026-12-03 — First draft: lesson routes in a German-named index file, and
  a ranking by the learner's school type, grade and track.
- 2026-12-03 — Revised after Thomas's feedback on PR 258: the learning path
  is the history of onboarded packages, the latest package is the first link
  source, removing a package pauses what no other package binds, and
  packages bind shared atoms by reference. The legacy `de-by` routes, the
  track-based ranking and the German file name are dropped.
- 2026-12-03 — Part 6 added after Thomas's message on yearly curriculum
  changes: a yearly curriculum check before 1 August, a new package per
  changed curriculum version, a school-year selector, and a clear marker
  where no adapted package exists.
