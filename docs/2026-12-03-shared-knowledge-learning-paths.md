# Shared knowledge across learning paths: the Academy side

**Status:** Draft for decision, revised 2026-12-20. The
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
separate atoms in several school-type packages. Examples include Mendel’s rules,
half-life and the theorem of Pythagoras. Thomas asked for a concept that

1. serves different learning paths flexibly,
2. still uses shared knowledge elements, and
3. lets ZAM link the learner's own path, or else the first matching one,
   when a piece of knowledge should be trained anew in the Academy. The
   result is a link `https://academy.zam-os.org/<app>/#lesson=<id>`.

ZAM records explicit choices and decides which lesson to open.
The Academy supplies reviewed item links first. It can publish
curriculum checks independently. Whole-atom reuse comes later, behind
a compatibility check.

## Thomas's direction (2026-12-03, on PR 258)

Thomas reviewed the first draft and set the direction that both documents
use as design goals.

- **Only academy atoms remain.** The legacy `de-by` school atoms bundled in
  ZAM disappear within a few weeks. After that every atom comes from either
  the ZAM Academy, which is always connected, or a private academy
  (ADR 2026-11-25).
- **Code names are English.** The first draft's `lernwege.json` is gone.
  Every new identifier is English.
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

## What a package can contribute

- **An item link** offers a lesson for a particular existing question.
  It creates no card and claims no shared identity.
- **A curriculum check** records what was verified for one school type,
  grade, subject and track in a given year. One app can cover several
  of these scopes.
- **An atom reference** includes all the owner's practice items in a
  package. The owner retains their text, IDs, original links and history.
  A reference needs a stronger editorial and technical check.

ZAM ranks verified lessons by the learner's latest active full-package
choice. Installation, updates, repairs and bonus cards do not promote
a package. With no active match the item's own link takes priority,
then a verified owner lesson, then a verified candidate in stable
catalog order. A learner can deliberately make an earlier package
current again with „Mit diesem Paket weiterlernen“. Leaving changes
link priority. Thomas confirmed on 2026-12-20 that card pauses remain
deferred.

## Evidence

At `6f9cc1a4` (2026-12-19), flattening `atoms` and `practice_items` in
all 256 top-level `*/cell.json` files yields 9,824 distinct atom IDs
for 9,824 atoms and 24,948 items. Comparing each item's `source_link`
with its atom's gives 17 exceptions in six UML atoms. Matching IDs alone
cannot help an existing learner changing school, and an atom-level link
can lose the correct lesson.

The following packages cover overlapping topics.

| Knowledge | Packages with their own atoms |
| --- | --- |
| Theorem of Pythagoras | `mathematik-realschule-9`, `mathematik-gymnasium-9`, `mathematik-mittelschule-9` |
| Thales' theorem | `mathematik-realschule-7`, `mathematik-gymnasium-7`, `mathematik-mittelschule-9` |
| Rule of three (Dreisatz) | `mathematik-realschule-5` and `-6`, `mathematik-gymnasium-5`, `mathematik-mittelschule-7` |
| Half-life | `physik-realschule-10`, `mathematik-realschule-10`, `mathematik-mittelschule-10`, and `nt-mittelschule-9` (merged later on 2026-12-03 in PR 256) |
| Photosynthesis | `biologie-gymnasium-6`, `biologie-gymnasium-11` |

Some of these items are the same retrieval. "Welche Seite eines
rechtwinkligen Dreiecks liegt dem rechten Winkel gegenüber?"
(`mathematik-realschule-9`, item `01K8MATH9RS00000000000K001`) and "Welche
Seite ist im rechtwinkligen Dreieck die Hypotenuse?"
(`mathematik-gymnasium-9`, item `01M8PT195096HA07BC3XHCJ25N`). Many others
look alike but are not interchangeable. Gymnasium 9 puts the right angle at
C and Mittelschule 9 puts it at A, so the hypotenuse is c in one and a in
the other. Half-life in Physik 10 is random decay and activity. In
Mathematik 10 it is a decay factor. ADR 2026-08-14b requires that reusing an
atom is an editorial act with a named reviewer, never an automatic match.

## Part A. Lesson links first

Start with a fixture owned by the destination package
`mathematik-gymnasium-9`. This is a proposed format, pending editorial
review. It is not a published mapping.

```json
{
  "lesson_links": [
    {
      "owner_tile_id": "zam-academy:mathematik-realschule-9",
      "item_id": "01K8MATH9RS00000000000K001",
      "lesson_id": "py-1-beweis"
    }
  ]
}
```

The lesson identifies the hypotenuse. The other four questions on
atom `01K8MATH9RS000000000000A01` keep their own links. In particular,
`…K005` asks for a leg calculation. It stays on `rd-1-pythagoras`
until a reviewer separately checks a destination such as
`py-3-berechnen`. A valid lesson URL alone says nothing about whether
the lesson teaches that question in the same notation.

1. The author records the two package versions, item, local lesson,
   rationale and named reviewer. Check concepts, notation, units, level
   and prerequisites. A second reviewer checks the actual lesson.
2. CI checks the owner, item membership and local lesson ID in the
   destination app. Reject duplicates, foreign origins, arbitrary URLs
   and ambiguous targets. Build the link from the trusted app path
   and lesson ID. Recheck when either side changes.
3. Exercise a learner changing school and one who stays. An existing
   item must open the appropriate lesson for each learner. Check a
   return to the owner, a missing cache, K005 and the UML exceptions.
4. Links never contribute to item counts, enrolment or prerequisite
   edges. Existing duplicates remain independent. Published IDs and
   folders stay stable. Only Thomas can approve an actual transfer
   through `replaces` (hard rule 1). No approval is implied here.

## Part B. Curriculum status per scope

### What exists today

- **The school year in Bavaria** begins on 1 August and ends on 31 July
  (Art. 5 (1) BayEUG, read on gesetze-bayern.de on 2026-12-03).
- **A Fachlehrplan page names no version and no validity date.** The page
  for Mathematik 8 Realschule, Zweig I, fetched on 2026-12-03, lists its
  Lernbereiche and Kompetenzerwartungen. Its text contains none of
  "gültig", "Stand", "Schuljahr", "Änderung" or "Fassung". The Academy must
  therefore identify a version itself using school year, fetch date, the
  page's SHA-256 and its list of competences.
- **The packages record their check, not a version.** On main at
  `2bc6f703`, 141 of 148 packages have a `coverage.json`. All 141 record the
  date of their curriculum check (`checked`, between 2026-10-20 and
  2026-12-03, so school year 2026/27). 84 record the page's SHA-256, and
  135 list every competence verbatim in `rows`. Six use an older schema of
  their own (Geographie, Biologie, Algorithmen, Datennetze). Seven have no
  `coverage.json` at that revision, including
  `chemie-realschule-9`, `geschichte-realschule-9`,
  `mathematik-realschule-9`, `physik-realschule-9`, `physik-realschule-10`,
  `sql` and `uml`.
- **The original bindings have no school year.** A
  `lehrplanplus-bayern` binding has school type, grade, subject, track and
  `topic_code`, so a renumbered Lernbereich could not be told apart from the
  old one.

### Annual check

Before 1 August compare each served Fachlehrplan with its last verified
version. Recheck announced changes during the year. Record the target
year, official URL, check date, source capture date, digest, scope and
reviewer. An archive can establish historical evidence. A stale capture,
failed fetch or missing coverage cannot confirm the new year.

Compare Lernbereiche, hours, Kompetenzerwartungen and Inhalte in both
directions. Include additions, removals and changed meaning even if
the wording of a competence stayed the same. A changed page hash alone
warrants inspection. Require a reviewed substantive change to start a
new plan. Where coverage rows are missing, record a manual comparison
or leave that scope unchecked. Do not copy a global confirmation across
all tracks.

### Proposed data for a trial

Use English fields and compact identifiers. In `academy.json` keep
only the current validity ranges for the scopes each package serves.
Use the combined subject ID in both `curriculum` and `curriculum_checks`.
For example, `nt` and `gpg` keep their IDs even when the learner finds
them through a component subject. Navigation paths never split a scope.
The following example is hypothetical. Only track I changes for
Mathematik 8 Realschule. The older app remains current for II/III.

```json
{
  "curriculum": [
    { "school_type": "realschule", "grade": 8, "subject": "mathematik",
      "track": "I", "from": "2026/27", "until": "2026/27" },
    { "school_type": "realschule", "grade": 8, "subject": "mathematik",
      "track": "II_III", "from": "2026/27", "until": null }
  ]
}
```

Store each provider's annual results in one file per school year from
the first trial. The following fixture belongs in `curriculum/2027-28.json`.
Keep `school_year`, `curriculum_checks` and historical evidence out of
`academy.json`. Fetch only the selected year's file on demand from the
same trusted origin. Cache by provider and year. If no verified file is
available for that year, display an unchecked year.

```json
{
  "school_year": "2027/28",
  "curriculum_checks": [
    { "school_type": "realschule", "grade": 8, "subject": "mathematik",
      "track": "I", "status": "changed", "package": null },
    { "school_type": "realschule", "grade": 8, "subject": "mathematik",
      "track": "II_III", "status": "confirmed",
      "package": "mathematik-realschule-8" }
  ]
}
```

- Validate consecutive year notation and inclusive bounds
  (`from <= until` when bounded). A single year is valid. An open end
  cannot establish that the next year's check happened. Detect overlaps
  after expanding combined tracks and grades within a package lineage.
  A verified change may lack both a predecessor and a successor.
- Resolve each track in a reviewed registry keyed by provider, school
  type, subject and raw code, narrowed by grade where needed. Keep
  codes case-sensitive. A missing code denotes a common plan only where
  the source establishes one. An unknown code needs review. Never infer
  a code from the display text in `zweige`.
- Distinguish „Lehrplan geprüft“, „noch nicht geprüft“ and a confirmed
  change with „Noch kein angepasstes Lernpaket“. A missing check for
  the target year is unverified. A missing successor is only asserted
  for a verified change with `package: null`. A non-school package
  has no plan. Treat 2026/27 as a baseline only for documented legacy
  Bavarian scopes. Keep unknown and private non-school data unversioned.
- Default the view to the Bavarian school year on 1 August. Show
  per-scope results in the web atlas and ZAM picker, with a year switch
  that only changes the view. A frozen app can name its start version
  and link to the current index. Read end dates from that index and
  the successor for a selected year from its annual file.
- Validate `academy.json` against the 512 KiB client limit in CI.
  Keep evidence and detailed diffs out of the index. Test old readers,
  offline data, partial results and the July/August boundary. Trial
  fixtures precede any production schema change.

### Track registry for the trial

The following inventory comes from the curriculum bindings at
`6f9cc1a4`. Register each observed subject and code pair independently.
The inventory does not imply that a code applies to every subject.

| School | Keys and checks |
| --- | --- |
| Mittelschule | Map `regelklasse` to `R` and `mittlere-reife-klasse` to `M` for the documented subjects. |
| Realschule | Keep `I`, `II`, `III`, `IIIa` and `II_III` distinct. Expand groups only against the reviewed subject plan. |
| FOS and BOS | Scope `T`, `ABU`, `GH`, `S`, `W`, `IW`, `NT`, `G`, `A`, `AHR` and `F` to each school and subject. A French course level and a vocational specialisation are separate dimensions. |
| Gymnasium | Distinguish levels `eA` and `gA` from branches `NTG`, `HG`, `SG`, `MuG`, `WWG` and `SWG`. Keep `spaet` and `einfuehrungsklasse` scoped to their subjects. |

Test `fos/informatik/G` (Gestaltung in `informatik-fos-12`) against
`fos/franzoesisch/G` (Grundkurs in `franzoesisch-fos-11`). Selecting
either one must never confirm the other. CI checks the registry against
all observed bindings and rejects ambiguous aliases.

### When a curriculum really changes

Prefer a new package (C3) for the changed scope. Adapting in place
(C1) would push the changed material into the previous course. Making
every lesson selectable by year within a single app (C2) would require
every app to interpret versions. Keep the old package available, close
only the affected validity range and start the successor at 0.0.
Teacher acceptance does not carry over. No automatic transfer or switch.

Before picking names, test year suffixes against the 32-character
slug limit in both build and sync tooling and the `SLUG_SCHOOL_GRADE`
parser. Prefer explicit scope metadata. Preserve published links.
Keep the successor self-contained until the capability checks in Part C
pass. Reuse unchanged items only with reviewed identity and compatible
clients. The curriculum display can ship independently.

## Part C. Whole atoms only after a compatibility trial

Exercise `uses_atoms` in isolated fixtures with a purpose-built pair.
Specify `owner_tile_id`, `min_owner_version`, `atom_id`, `atom_sha256`, one
local lesson covering **every** item and the consuming tile's own
`curricula`. Requiring the complete set excludes the K001 example
above. Do not copy IDs, item bodies or owner edges into the consumer.
Keep owner files in their own folders. Cross-academy references are
out of scope.

- Accept an installed owner at or above the minimum version only when
  the reviewed atom's digest still matches. Compute SHA-256 over the
  canonical JSON (RFC 8785) of the complete published atom, including
  every practice item and prerequisite. Exclude tile metadata and other
  atoms. Verify the owner file itself against its catalog digest on
  install and retain the verified atom digest with that version. A
  change elsewhere in the owner can pass without republishing the
  consumer. If the referenced material changes, require fresh review
  and a new binding. Never downgrade the owner.
- Require a trusted compatible owner already installed in the same
  library. Reject a missing, stale or inaccessible owner before writes.
  A curator installs a team owner explicitly. Agents use cached data.
  Never install a dependency behind the learner's back. In this snapshot
  118 cells contain `replaces`. Installing the Realschule owner just
  for A01 could also migrate an unrelated A02 card (`…VV1` to `…K006`).
- Check the complete prerequisite graph, missing targets and cycles.
  Only owned atoms can declare edges. Record each tile's curriculum
  contribution separately, including provider, school type, grade,
  subject, track, topic code and plan start version
  (`curriculum_version`). Explicit versioned withdrawals with a reason
  remove just that contribution. Omission is no withdrawal. Keep the
  effective binding until its last contributor withdraws.
- Pin a compatible `zam-core` before using the format. Extend the
  catalog builder, registry and app checks to count distinct reachable
  items, validate local lesson IDs, reject unknown references and run
  reverse dependants when the owner changes. A local-atoms-only check
  cannot validate a reference. Install both packages into one isolated
  library. Repeat, update and withdraw them in both orders.
- Legacy readers may accept a references-only cell with `atoms: []`
  and offer zero cards. Keep v1 self-contained. Require a separate
  capability-gated catalog and compatible cache, team, mobile, desktop,
  bundle and `academy:sync` readers. Test old clients, mixed versions,
  reference-only and partly owned cells. No dependent cell can enter
  the old feed even temporarily.

## Delivery and stop conditions

Follow the [ZAM plan in PR 504](https://github.com/zam-os/zam/pull/504).
Each row can occupy a week. Keep the current catalog available throughout.

| Stage | What to verify before continuing | How to stop |
| --- | --- | --- |
| 1. Reliable update | Realschule 9 adds nine cards to 108 on update or repair, then zero on retry. Fresh enrolment gets 117. A release bundling the update preserves the held package and its reviews. | Keep published cells unchanged. |
| 2. Explicit choices | Full enrolment records one choice. Updates, retries and individual cards leave the order alone. | Keep the current reads. |
| 3. One item link | Check K001, K005, UML and two different learners in the viewer. | Disable the viewer pilot. |
| 4. Curriculum display | Check one changed track, an unchecked year and a missing successor. | Hide status and retain the existing catalog. |
| 5. Whole-atom fixture | Verify owner pinning, permissions, legacy migrations, graph and withdrawal. | Discard the isolated library. |
| 6. Limited pilot | Try one reviewed pair on compatible clients and rehearse the fallback without changing review history. | Disable the gated feed. |

Decide who signs off on lesson matches and the first pilot pair before
publication. A wider rollout, cross-provider reuse, automatic dependency
installs and card pauses need separate decisions.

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
  of the twelve open decisions. The Academy retained responsibility for
  authoring and checking bindings (Part A, from Parts 4 and 5), the yearly
  curriculum check and the `academy.json` fields (Part B, from Part 6), the
  Academy's migration steps and three open decisions.
- 2026-12-19 — Revised after review. Split item links, curriculum display
  and whole-atom references into independently testable stages.
- 2026-12-20 — Scoped track codes by subject, kept annual checks outside
  the index and defined compatibility for a newer installed owner.
