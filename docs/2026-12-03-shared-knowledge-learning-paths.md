# Shared knowledge across learning paths: the Academy side

**Status:** Draft for decision. Split on 2026-12-03 at Thomas's request: the
learning-path model and ZAM's decisions are now ADR 2026-12-03 in zam-os/zam
(`docs/adr/2026-12-03-learning-paths-and-shared-knowledge.md`, proposed in
[zam-os/zam PR 504](https://github.com/zam-os/zam/pull/504)). This document
keeps what this repository does. Nothing in it is decided yet, and no
package or cell changes with it.\
**Date:** 2026-12-03\
**Decider:** Thomas (project owner)\
**Raised:** by Thomas on 2026-12-03 while merging PR 256
(`nt-mittelschule-9`). There he confirmed that the Realschule and Gymnasium
`de-by` cells on the same topics stay with their school type.\
**Related:**
[ADR 2026-08-14b](https://github.com/zam-os/zam/blob/main/docs/adr/2026-08-14b-published-atom-identity-and-alignment.md)
(no automatic atom equality) ·
[ADR 2026-10-19](https://github.com/zam-os/zam/blob/main/docs/adr/2026-10-19-zam-academy-cells.md)
(Academy cells, links back to the lesson) ·
[ADR 2026-10-26](https://github.com/zam-os/zam/blob/main/docs/adr/2026-10-26-curriculum-binding-withdrawals.md)
(bindings merge, omission is no withdrawal) ·
[ADR 2026-11-25](https://github.com/zam-os/zam/blob/main/docs/adr/2026-11-25-private-academy-providers.md)
(private academies, namespace and prerequisites)

## The question

Every Academy package has its own cell, so the same knowledge exists as
separate atoms in several school-type packages: Mendel's rules, half-life,
the theorem of Pythagoras. Thomas asked for a concept that

1. serves different learning paths flexibly,
2. still uses shared knowledge elements, and
3. lets ZAM link the learner's own path, or else the first matching one,
   when a piece of knowledge should be trained anew in the Academy. The
   result is a link `https://academy.zam-os.org/<app>/#lesson=<id>`.

Most of the answer is ZAM's to decide, and it is in the ADR. This repository
has to provide two things: packages that bind knowledge elements of other
packages (Part A), and a curriculum version for every school year (Part B).

## Thomas's direction (2026-12-03, on PR 258)

Thomas reviewed the first draft and set the direction that both documents
follow:

- **Only academy atoms remain.** The legacy `de-by` school atoms bundled in
  ZAM disappear within a few weeks. After that every atom comes from an
  academy: the ZAM Academy, which is always connected, or a private academy
  (ADR 2026-11-25).
- **Code names are English.** The first draft's `lernwege.json` is gone;
  every new identifier is English.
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
  deutlich ersichtlich sein.“ (Part B)
- **Most of it is ZAM's to decide.** Thomas asked for the concept to be
  split, with a second pull request in zam-os/zam.

## The model in ZAM, in brief

The ADR proposes for ZAM:

1. **The learning path** is a per-learner record of onboarded packages.
   Every way of onboarding writes it, including the Academy import and the
   territories on the knowledge map.
2. **The link source** for an atom is the latest active onboarded package
   that binds it. Without one, it is the known package closest to the latest
   one, and without package data, the item's own `source_link`.
3. **Removing a package** keeps every card. Cards that no remaining package
   binds pause and come back when a later package binds them.
4. **A package binds atoms of other packages by reference,** in a new tile
   field `uses_atoms` that zam-core validates.
5. **Curriculum bindings name their curriculum version.** ZAM reads the
   Academy's curriculum status from `academy.json` and shows a school-year
   selector and clear markers.

ZAM's alternatives, open questions and delivery steps are in the ADR. The
rest of this document is what the Academy builds on that model.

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
  own atoms through their `source_link`. Part A adds bindings to atoms that
  another package owns.
- **Curriculum version:** the Fachlehrplan of one school type, grade and
  subject (and track, where the plans differ), as it applies from one school
  year until it changes. It is named after the school year it starts, for
  example 2027/28. Every package today serves the version recorded in
  2026/27.
- **Adapted package:** a package built for, and checked against, the
  curriculum version that applies in a given school year.

## What exists in this repository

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

## Requirements

1. **No history is split, moved or invented** without Thomas's approval
   (hard rule 1). A binding moves no history.
2. **Published identifiers stay** (hard rule 6).
3. **A package stays in its folder** (hard rule 8). Binding an existing atom
   must not require edits to the package that owns it.
4. **Older ZAM versions keep working.** Without the new data they open the
   item's own `source_link`, as today.
5. **The current curriculum is the default,** and a package that does not
   match it is marked clearly, wherever a learner chooses or uses it.

## Part A: binding knowledge elements of other packages

### Why references

The ADR (Decision 4) lets a package bind an atom of another package by
reference instead of shipping a copy. For this repository that means:

- **Every card text exists once.** An edit to a shared atom happens in the
  package that owns it. With identical copies, every edit would change all
  copies in one PR and raise the versions of every package that has one.
  An older copy installed after a newer one (a bundled cell after a catalog
  update) would put the old wording back and re-test learners.
- **The repository layout stays.** Knowledge cells without an app, holding
  only shared atoms, would need a new top-level layout, owners and
  reviewers for cells without lessons, and a rule for how coarse such a
  cell is. References can grow into that later without changing an id.
- **The owning package is not touched** (requirement 3).

### The format

The binding package names the atom and its own lesson in its tile, and
ships no copy:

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

The example shows the format only. It binds the hypotenuse atom of
`mathematik-realschule-9` with the binding `mathematik-gymnasium-9` uses for
its Lernbereich 6; today that package has its own Pythagoras atoms.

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
  not whole cells (the ADR's open question 5).
- **Prerequisites.** A package may declare a prerequisite on an atom it
  binds, because ZAM installs that atom with it. Prerequisites on atoms it
  does not bind stay out of scope, as in ADR 2026-11-25, Decision 5.
- **A published binding is not dropped silently.** Omission is no
  withdrawal (ADR 2026-10-26): removing a binding from a published package
  needs an explicit withdrawal entry with a reason, because it can pause
  learners' cards.
- **Approval.** The package author and the second-agent review approve a
  binding, because no history moves (open decision 1).

### Fit with identifiers, `replaces` and existing packages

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
  merge only pairs Thomas names (open decision 2). New packages bind an
  existing atom instead of writing a duplicate, wherever one of their
  lessons teaches it.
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

## Part B: a curriculum version for every school year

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

### The curriculum status in `academy.json`

The result lives in `academy.json`, not in the package folders: a
confirmation changes no package and raises no package version. ZAM already
caches `academy.json`, the atlas renders from it, and ZAM reads these fields
(the ADR, Decision 5). The example is hypothetical; no change to
Mathematik 8 Realschule is known.

```json
"school_year": "2027/28",
"curriculum_changes": [
  {
    "school": "realschule", "grade": 8, "subject": "mathematik", "tracks": ["I"],
    "from": "2027/28",
    "source": "https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/8/mathematik/wpfg1",
    "checked": "2027-07-14", "sha256": "…",
    "added": ["…"], "dropped": ["…"],
    "package": null
  }
]
```

- `school_year` is the school year the latest check covers. Until a check
  covers the current school year, ZAM and the atlas show „Lehrplan 2027/28
  noch nicht geprüft“ instead of presenting the packages as current.
- Each package entry gains `"curriculum": { "from": "2026/27", "until":
  null }`. A package whose curriculum version ended gets `until`, the last
  school year it serves.
- A change record lists the competences added and dropped per Lernbereich.
  `package` names the adapted package once it exists; `null` means none
  exists yet, and ZAM shows the marker „Für den Lehrplan 2027/28 gibt es
  noch kein angepasstes Lernpaket“ with what changed and a link to the
  official Fachlehrplan.
- A phased introduction, with a new plan reaching one grade per year, is a
  change per grade and school year.
- The new keys are English: a change record says `subject` and `tracks`,
  where the package entries keep their German `fach` and the display text
  `zweige`. No existing key is renamed.

### How a package follows a new curriculum version

**C1: Adapt the package in place.** Learners who onboarded it under the old
version would get atoms of new topics they were never taught, their cards
on dropped topics would pause although they learned them, and nobody could
return to the old version. Not recommended.

**C2: One package, bindings per curriculum version.** Every binding and
every lesson names the versions it belongs to, and the app gets a version
switch. This keeps one app, but puts a year dimension into cells, into
ZAM's record of onboarded packages, and into every app and its tests.

**C3: A new package per curriculum version.**

- The adapted package is a new package for the new version. It binds the
  previous package's atoms for unchanged topics by reference (Part A), owns
  atoms for new topics and leaves out dropped ones.
- The previous package gets `until`, is frozen, and stays published and
  onboardable.
- In ZAM it needs nothing beyond the ADR's Decisions 1 to 4. A learner who
  onboards the adapted package keeps the history of every unchanged atom.
  Its lessons become the link source, because it is the latest onboarded
  package. Removing the old package pauses only the atoms of dropped
  topics.
- Costs: a new app folder per changed version, copied from the previous
  one and named with the first school year (for example
  `mathematik-realschule-8-2027`). It starts at package version 0.0,
  because a teacher's acceptance of the old version does not cover the new
  content (hard rule 9).

**Recommendation: C3** (the ADR's open question 7). Topics that move to
another grade show the benefit of shared knowledge elements most clearly.
The receiving grade's adapted package binds the atom that the old grade's
package owns, so nothing is duplicated and every learner keeps their
history.

### What the packages show

- **Each app names its curriculum version** next to its package version,
  for example „Lehrplan ab 2026/27“, or „Lehrplan bis 2026/27“ for a
  closed package.
- **ZAM shows the rest** (the ADR, Decision 5): a school-year selector in
  the Academy list and on the map that defaults to the current school year,
  the version on every package row and territory, and the marker where no
  adapted package exists. The old package stays usable under that marker.

### Bindings in adapted packages

A new version may renumber Lernbereiche. An atom bound by both the old and
the adapted package would then hold two bindings with the same school type,
grade and subject but different meanings, and ZAM merges bindings. The ADR
(Decision 5) therefore gives a `lehrplanplus-bayern` binding a
`curriculum_version`, for example `"2027/28"`. Adapted packages write it on
every such binding, on their own atoms and in `uses_atoms` alike. A binding
without it refers to the version recorded in 2026/27, so existing packages
need no change.

### Fit

- **Hard rule 4** ("Follow the official curriculum, not memory.") gets a
  date: the current Fachlehrplan is the one of the current school year,
  checked every year.
- **Hard rule 6.** A new version adds a package; old packages, lessons,
  atoms and items keep their ids.
- **Hard rule 9.** An adapted package starts at version 0.0 and needs its
  own teacher acceptance for version 1.
- **No `replaces`.** Unchanged atoms are bound by the adapted package, not
  replaced.
- **Registry test.** `from` comes before `until`, at most one open package
  serves each field and track, and every change record with `package: null`
  belongs to a field whose package has `until` set.

## Migration

| Step | Repository | What | Packages touched |
| --- | --- | --- | --- |
| 0 | both | This document and the ADR; Thomas's decisions | none |
| 1 | zam-os/zam | The ADR's delivery steps 1 to 4: the learning path record, removal with pause and return, the link resolver, `uses_atoms` in zam-core and its release | none |
| 2 | zam-academy | Pin that zam-core; the CI checks of Part A; an AGENTS.md section "Bind before you duplicate"; a test template for bindings | none |
| 3 | zam-academy | New packages bind existing atoms where their lessons teach them; existing packages add bindings where a lesson teaches another package's atom and no duplicate exists, such as a "Wiederholung aus M8" lesson | one package per PR |
| 4 | zam-academy | Merge chosen published duplicates with `replaces` | only pairs Thomas names |
| 5 | zam-academy | Coverage in the `rows` form for the 13 packages that lack it, or a manual check list for them | those 13 packages |
| 6 | zam-academy | `scripts/curriculum-check.mjs`, the `academy.json` fields `school_year`, `curriculum` and `curriculum_changes`, and the registry test; shared tooling, own PR | none |
| 7 | zam-os/zam | The ADR's delivery step 5: `curriculum_version` in zam-core, the school-year selector and the markers | none |
| 8 | zam-academy | The first yearly check, before 1 August 2027; adapted packages (C3) for the plans that changed | per changed plan |

The legacy `de-by` atoms are gone before step 3, so no step interacts with
them. Steps 5 to 7 must be done before the first yearly check.

## Consequences

**Easier**

- New packages reuse reviewed cards instead of writing duplicates.
- A topic that moves to another grade keeps its cards and every learner's
  history.
- The current curriculum is explicit for every school year, and a missing
  adapted package is visible instead of silent.

**Harder**

- The Academy can share an atom only after ZAM's steps and the zam-core pin.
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

1. **Who approves a binding.** The package author plus the second-agent
   review (recommended, since no history moves), or you per binding?
2. **Published duplicates.** Keep them separate (recommended), or merge
   chosen pairs with `replaces`?
3. **Deadline.** Is the yearly check due before 1 August, when the
   Bavarian school year begins (recommended), or before the first day of
   school in September?

The ADR asks the questions that are ZAM's: latest or first onboarded
package, an automatic pause on removal, the fallback, references or copies,
single atoms or whole cells, bindings across academies, a new package or
per-version bindings for a new curriculum version, the year switch, and a
binding's curriculum version.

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
- 2026-12-03 — Split at Thomas's request. The learning path record, the
  link source, removal, `uses_atoms` in zam-core and the curriculum version
  in ZAM moved to ADR 2026-12-03 in zam-os/zam (PR 504), together with nine
  of the twelve open decisions. This document keeps the Academy side:
  authoring and checking bindings (Part A, from Parts 4 and 5), the yearly
  curriculum check and the `academy.json` fields (Part B, from Part 6), the
  Academy's migration steps and three open decisions.
