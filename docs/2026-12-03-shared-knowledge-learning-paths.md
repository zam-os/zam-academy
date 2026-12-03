# Shared knowledge across learning paths

**Status:** Draft for decision (ADR draft). Nothing in this document is
decided yet, and no package or cell changes with it.\
**Date:** 2026-12-03\
**Decider:** Thomas (project owner)\
**Raised:** by Thomas on 2026-12-03 while merging PR 256
(`nt-mittelschule-9`). There he confirmed that the Realschule and Gymnasium
`de-by` cells on the same topics (for example
`de-by-realschule-9-biologie-genetik-vererbung` and
`de-by-realschule-10-physik-kernphysik-strahlung`) stay with their school
type.\
**Related:**
[ADR 2026-10-19](https://github.com/zam-os/zam/blob/main/docs/adr/2026-10-19-zam-academy-cells.md)
(Academy cells, links back to the lesson) ·
[ADR 2026-08-14](https://github.com/zam-os/zam/blob/main/docs/adr/2026-08-14-central-learning-atoms-and-identity.md)
(five-object model, bonus content) ·
[ADR 2026-08-14b](https://github.com/zam-os/zam/blob/main/docs/adr/2026-08-14b-published-atom-identity-and-alignment.md)
(no automatic atom equality) ·
[ADR 2026-10-26](https://github.com/zam-os/zam/blob/main/docs/adr/2026-10-26-curriculum-binding-withdrawals.md)
(bindings merge across cells) ·
[ADR 2026-11-21](https://github.com/zam-os/zam/blob/main/docs/adr/2026-11-21-diagnosed-foundation-gaps.md)
(foundation gaps) ·
[ADR 2026-11-22](https://github.com/zam-os/zam/blob/main/docs/adr/2026-11-22-academy-index-browser-and-wizard-removal.md)
(Academy index browser, wizard removed) ·
[`docs/zweite-fremdsprache-atlas.md`](zweite-fremdsprache-atlas.md) ·
the atlas `fachverbunde` in [README.md](../README.md#the-atlas-landing-page)

## The question

Every Academy package has its own cell, so the same knowledge exists as
separate atoms in several school-type packages: Mendel's rules, half-life,
the theorem of Pythagoras. Thomas asked for a concept that

1. serves different learning paths (school type, grade, track) flexibly,
2. still uses shared knowledge elements (atoms and their cards), and
3. has a mapping that lets ZAM link the learner's own path, or else the first
   matching path, when a piece of knowledge should be trained anew in the
   Academy. The result is a link
   `https://academy.zam-os.org/<app>/#lesson=<id>`.

This document gives options with trade-offs for each part, recommends one
combination and lists the decisions only Thomas can make.

## Terms

- **Knowledge element:** a learning atom (ADR 2026-08-14, object 1) with
  its practice items (object 4). Learners hold personal cards (object 5) on
  items, and review history hangs on the item id.
- **Path:** what a learner follows at school: school type, grade, track
  (Realschule Zweig, Gymnasium Ausbildungsrichtung, Mittelschule R or M
  class) and subject. In this repository a path is served by a package; one
  package can serve several tracks or grades.
- **Lesson:** one `#lesson=<id>` of a package. Lesson ids are published
  contracts (AGENTS.md hard rule 6).
- **Route:** the statement "lesson L of package P teaches atom A". A route
  is a link target. It moves no learning state.

## What exists today

Counted with a Python script over every `*/cell.json` at commit `8d908541`
(main, 2026-12-03):

- 147 cells, 5,389 atoms, 13,814 practice items.
- No atom id appears in more than one cell.
- 4,231 prerequisites, none of them pointing into another cell.
- Every item cites a lesson of its own package (`source_link`), so today
  "train it anew" can only mean "open the lesson of the cell the card came
  from".

The same knowledge already appears in several packages. A search of atom
titles and questions found these, among others:

| Knowledge | Packages with their own atoms |
| --- | --- |
| Theorem of Pythagoras | `mathematik-realschule-9`, `mathematik-gymnasium-9`, `mathematik-mittelschule-9` |
| Thales' theorem | `mathematik-realschule-7`, `mathematik-gymnasium-7`, `mathematik-mittelschule-9` |
| Rule of three (Dreisatz) | `mathematik-realschule-5` and `-6`, `mathematik-gymnasium-5`, `mathematik-mittelschule-7` |
| Half-life | `physik-realschule-10`, `mathematik-realschule-10`, `mathematik-mittelschule-10` (and `nt-mittelschule-9` in PR 256) |
| Photosynthesis | `biologie-gymnasium-6`, `biologie-gymnasium-11` |

Two observations from these examples shape the concept:

- **Some items really are the same retrieval.** "Welche Seite eines
  rechtwinkligen Dreiecks liegt dem rechten Winkel gegenüber?"
  (`mathematik-realschule-9`, item `01K8MATH9RS00000000000K001`) and
  "Welche Seite ist im rechtwinkligen Dreieck die Hypotenuse?"
  (`mathematik-gymnasium-9`, item `01M8PT195096HA07BC3XHCJ25N`) ask the same
  thing.
- **Many look alike but are not substitutable.** Gymnasium 9 states
  Pythagoras with the right angle at C, Mittelschule 9 with the right angle
  at A, so the hypotenuse is c in one lesson and a in the other. Half-life in
  Physik 10 is about random decay and activity; in Mathematik 10 it is a
  decay factor in an exponential function. ADR 2026-08-14b puts it this way:
  a wrong equivalence is worse than a missed one, and reusing an atom across
  curricula is an editorial act with a named reviewer, never an automatic
  match.

### How ZAM treats an atom that arrives from two cells

From `src/kernel/library/kvt-attach.ts` in zam-os/zam (main at `d1fcaaa1`,
2026-11-30):

- **No exclusive ownership.** `tile_atoms` records which tiles brought an
  atom, many to many. A public Academy tile that ships an atom already held
  from another Academy tile simply updates it. This is how Französisch 6 2.
  FS was split out of a published package (PRs 196 and 197) without
  `replaces`.
- **Bindings merge.** Curriculum bindings from several cells form a union.
  Only an explicit `retired_curricula` removes one (ADR 2026-10-26).
- **Scalars are last writer wins.** Titles, card texts and each item's
  `source_link` take the value of the tile installed last. A changed
  question or answer is a content revision that re-tests learners. The
  module's own comment says that resolving contradictory claims "needs the
  release contract (per-row provenance and ownership)".
- **The library topic and the held check follow `source_link`.** A topic is
  keyed by `source_link` without its fragment (ADR 2026-10-02), and the
  Academy list decides "Aufgenommen" from cards that point at the app URL
  (`userHoldsAcademyAppCards`, ADR 2026-11-22).

### What ZAM knows about the learner's path

- `CurriculumScope` (`provider`, `schoolType`, `grade`, `track`, `subject`)
  comes from the learner's last curriculum selection
  (`learnerScope` in `src/cli/material-import.ts`). Material import already
  ranks cells by it: the learner's school type first, then the nearest grade,
  "rank, never filter".
- The curriculum wizard that wrote that selection was removed on 2026-11-22.
  New learners have no scope unless another place records it.
- The cells a learner holds are known locally (`installed_tiles`,
  `tile_atoms`, cards per app URL).

### Track names are not uniform yet

Resolving a path needs one vocabulary per school type. The cells use
`I`, `II`, `III`, `IIIa`, `II_III` at the Realschule (`III` only in
`wirtschaft-recht-realschule-9`), the Ausbildungsrichtungen at the Gymnasium,
and two spellings at the Mittelschule: `R` and `M` in 14 packages,
`regelklasse` and `mittlere-reife-klasse` in `mathematik-mittelschule-9`.

## Requirements

1. **No history is split or invented.** A learner's review history stays on
   the item it was earned on. A route never moves mastery (ADR 2026-08-14b).
2. **Published identifiers stay** (hard rule 6). The concept adds data next
   to the cells; it renames nothing.
3. **Only Thomas approves history transfer** (hard rule 1).
4. **The learner's data stays on the device.** The link carries only package
   and lesson. Resolution happens in ZAM, offline, from cached data, and the
   page opens only on the learner's click (ADR 2026-10-19, Decision 6).
5. **A new package stays in its folder** (hard rule 8). Declaring that its
   lessons teach an existing atom must not require edits to other packages.
6. **Old ZAM versions keep working.** Without the new data, ZAM opens the
   card's own `source_link`, as today.

## Part 1: shared knowledge elements

### Options

**S0: Separate atoms, connected by routes.** Each package keeps its own
atoms. A route declares that a lesson in another package teaches an atom.
ZAM uses the routes only to choose the link.

- Works with today's cells and zam-core; no card or history changes.
- Each route is checked by its own test: a learner who works through the
  lesson can answer every current item of the atom (see Part 4).
- Duplicates stay. A learner who holds both the Realschule and the
  Gymnasium atom (a school changer) reviews both, with separate histories.

**S1: One atom, a home cell and identical copies.** A shared atom has one
home package. Its items cite the home lesson. Every other package that
teaches it ships a byte-identical copy of the atom in its own `cell.json`,
and a route points at its own lesson.

- zam-core already accepts this: the second install changes nothing, and
  enrolment in either cell gives the learner the same cards and one history.
- Every edit to the atom changes all copies in one PR and raises the cell
  version and package version of every package concerned.
- Risk of revision ping-pong: if a learner installs an older copy after a
  newer home (an older bundled cell after a catalog update), last writer
  wins puts the old wording back and re-tests learners, and the next update
  puts the new one back.
- Every copy's items point at the home app, so ZAM counts the home package
  as "Aufgenommen" for a learner who enrolled only the copy, and those cards
  join the home's library topic. `userHoldsAcademyAppCards` would have to use
  `tile_atoms` instead.
- Package tests and ADR 2026-10-19 Decision 1 require every card to cite a
  lesson of its own app; both need an exception for shared atoms.

**S2: One atom, owned by its home cell, referenced by others.** The other
cells name the atom (a new tile field, for example
`uses_atoms: ["<atom id>"]`) instead of copying it. ZAM materialises
referenced atoms from the home tile when a learner enrols.

- The clean model: one copy of each card, no ping-pong, ownership explicit.
- Needs kernel work in zam-os/zam: cross-tile references, enrolment that
  fetches or requires the home cell, and the release contract that
  `kvt-attach.ts` names as missing. Academy CI must pin a zam-core that
  validates the field.

**S3: Shared base cells without an app.** Common atoms move into subject
cells such as `zam-academy:basis-mathematik`; packages hold only
path-specific atoms.

- Breaks "the app teaches, the cell keeps" (ADR 2026-10-19, Decision 1):
  base cards would need a lesson to cite, which only a routing page could
  provide, and that page would need the learner's path in the browser.
- Not recommended.

### Comparison

| | S0 routes | S1 copies | S2 references | S3 base cells |
| --- | --- | --- | --- | --- |
| Cards on one knowledge element | one set per package | one set | one set | one set |
| Change to zam-core | none for cells | held check, card-link rule | new tile field and enrolment | new enrolment |
| Risk to histories | none | ping-pong on version skew | none | none |
| Works for published duplicates | yes | only with `replaces` | only with `replaces` | only with `replaces` |
| Effort per package | one route file | copies kept in sync | one reference list | restructure |

### Recommendation

Stage the three that work with the cell model:

1. **S0 now.** Routes give Thomas's linking without touching a card. They
   also connect the duplicates that are already published, which no other
   option can do without a history transfer.
2. **S2 as the target for new sharing,** decided in its own ADR in
   zam-os/zam together with the release contract.
3. **S1 only as a bridge,** if a new package must share before S2 exists,
   each shared atom approved by Thomas, and only after the held check and
   the CI equality check (Part 4) exist. S1 converts to S2 without changing
   an id: the copies leave the non-home cells, and the atom and its items
   keep their ids.

Published duplicates stay separate atoms connected by routes. Merging them
would be a history transfer under hard rule 1 (A rows with `replaces`), and
zam-core refuses the install for a learner who already holds cards on both
ids. Merge only where Thomas asks for it.

## Part 2: where the mapping lives

### Options

**M1: In the cell,** as a list of routes per atom.

- Travels with the cell and needs no extra file.
- A classification change raises the cell version and makes every learner
  reinstall. A route into package B lives in package A's cell, so A changes
  whenever B gains a lesson, which breaks hard rule 8. zam-core would need a
  schema change, and with S1 every copy would have to repeat the full list.

**M2: In `academy.json`,** as atoms per lesson of each package.

- ZAM already caches the file (ADR 2026-11-22).
- That file is the small hand-maintained index for the Academy list. Atoms
  per lesson for 147 packages would make every list opening slower, and
  every parallel package PR already edits this file.

**M3: A route file per package plus a generated index.** Each package
declares routes into its own lessons in `<app>/lernwege.json`. The Pages
build merges them with the home routes into `/lernwege.json`, next to
`/catalog.json`.

- The package that owns the lesson declares the route and its test checks
  it. Nothing else changes, and no cell version moves.
- Parallel PRs touch different files.
- One more file to fetch, verify and cache.

**M4: In zam-os/zam,** as a ZAM-side table.

- Lessons are known in this repository, not in ZAM. The table would drift
  from the apps exactly as the card export of PR 417 did.

### Recommendation: M3

**Per package, `<app>/lernwege.json`** (written by the package's author and
reviewed in the package PR):

```json
{
  "schema": 1,
  "routes": [
    {
      "atom": "01K8MATH9RS000000000000A01",
      "lesson": "py-1-beweis",
      "tracks": [],
      "check": "py-1-beweis teaches hypotenuse, legs and a² + b² = c² with the right angle at C; all three items of the atom are answerable from it."
    }
  ]
}
```

- `atom`: an atom of another published cell. A package's own atoms need no
  route; their `source_link` is their home route.
- `lesson`: a lesson of this package, pinned by the package's tests.
- `tracks`: the tracks of this package the lesson serves; empty means all.
- `check`: one sentence on why the lesson answers every item of the atom.
  It is the record for the reviewer and is not published.

**Published, `/lernwege.json`** (generated by `scripts/build-lernwege.mjs`
in the Pages build, like `catalog.json`):

```json
{
  "schema": 1,
  "atoms": {
    "01K8MATH9RS000000000000A01": [
      { "app": "mathematik-realschule-9", "lesson": "rd-1-pythagoras", "school": "realschule", "grades": [9], "tracks": ["I", "II_III"], "fach": "mathematik", "home": true },
      { "app": "mathematik-gymnasium-9", "lesson": "py-1-beweis", "school": "gymnasium", "grades": [9], "tracks": [], "fach": "mathematik" }
    ]
  }
}
```

- Only atoms with at least one declared route appear. For every other atom
  the card's `source_link` is the only route, so ZAM needs no entry.
- The home route comes from the atom's `source_link` and the
  `lehrplanplus-bayern` bindings of its cell; `school`, `grades` and `fach`
  come from the package's entry in `academy.json`.
- Order is fixed: the home route first, then school types in the order of
  `schulen` in `academy.json`, then grade, then app. This order is the
  "first matching path" of the fallback.
- `catalog.json` gains `"lernwege": { "path": "/lernwege.json", "sha256":
  "…" }`, so ZAM fetches and verifies the index on the same learner action
  that reads the catalog, caches it next to `academy.json`, and each ZAM
  release bundles a copy (ADR 2026-10-19, Decisions 2 and 4).

## Part 3: resolving the learner's path

### Inputs

- The atom of the card (or of the foundation that ADR 2026-11-21 names).
- The routes for it: the cached `/lernwege.json`, the bundled copy, or else
  the item's own `source_link`.
- The learner's scope: school type, grade, track. It may be partial or
  absent.
- The packages the learner holds active cards from.

### Order

ZAM ranks every route and takes the best one. Ties keep the index order.

| Rank | Route | Why |
| --- | --- | --- |
| 1 | own path (school type and track match) in a package the learner holds | the lesson of their own path that they already know |
| 2 | own path, grade not above the learner's, nearest grade first | their own path, including "Wiederholung aus Klasse 8" |
| 3 | a package the learner holds, any path | familiar lesson when the own path does not teach it or the scope is unknown |
| 4 | own path, a later grade, nearest first | taught in their path, but not yet |
| 5 | same school type, other track or no track information | closest school context |
| 6 | the first route in index order (the home route) | "first matching path"; always exists |

Rules inside the ranks:

- **Track match:** an empty route track list matches every track. At the
  Realschule `II_III` matches II, IIIa and IIIb, as ZAM's own groups do.
  Gymnasium tracks match only themselves. An unknown learner track matches
  every route of the school type.
- **Unknown grade:** every grade counts as "not above".
- **Same subject first** within a rank, so a physics card stays in physics
  when a mathematics lesson teaches the same atom.
- **Grundschule routes** rank only for Grundschule learners, or at rank 6,
  as in material import.

The link label names the package whenever the chosen route is not in the
learner's own path (ranks 3, 5 and 6), for example "Lektion öffnen ↗ ·
Mathematik 9 Gymnasium", so a learner sees why the lesson looks different.

### Examples

1. **A school changer.** A learner moved from Realschule 9 to the Gymnasium
   (scope `gymnasium`, grade 10) and still holds the Pythagoras cards from
   `mathematik-realschule-9`. A failed card resolves to
   `mathematik-gymnasium-9/#lesson=py-1-beweis` (rank 2), not to the
   Realschule lesson (rank 3).
2. **No scope.** A learner with no recorded scope holds
   `mathematik-gymnasium-9` and `mathematik-realschule-9`. Both routes are
   rank 3; the index order decides, so the home lesson
   `mathematik-realschule-9/#lesson=rd-1-pythagoras` opens.
3. **A foundation gap after S2.** A Gymnasium 10 card requires the shared
   Pythagoras atom, whose home is Realschule 9. ADR 2026-11-21 offers that
   foundation; its lesson link resolves to the Gymnasium 9 lesson (rank 2).
4. **An old ZAM or no index.** The card's `source_link` opens, as today.

### Where ZAM uses it

Wherever a card or atom leads back to the Academy: the review link after the
answer is revealed, the foundation-gap offer, Atlas regions and bonus offers
(ADR 2026-08-14, Decision 6). Resolution is a pure function in the kernel.
This repository can ship a reference implementation with test vectors
(`scripts/lernwege-resolve.mjs`) that ZAM's tests replay, so both sides agree
on the order.

### Where the scope comes from

The removed wizard was the only writer of the scope. Options, for Thomas to
choose (open decision 4):

- the school, grade and track the learner picks in the Academy browser, kept
  locally once the learner confirms "Das ist meine Klasse";
- an explicit "Meine Schule" setting;
- no scope at all, only the held packages (ranks 3 and 6).

## Part 4: fit with identifiers, `replaces` and existing cells

- **Hard rule 6.** Routes reference published atom ids and lesson ids and
  change neither. Because lesson ids never change, a route stays valid. A
  route may be withdrawn if it proves wrong; it holds no learner history.
- **`replaces` is a different tool.** `replaces` moves history from one
  item to another and needs Thomas's approval. A route moves nothing. The
  A/B/C rows of `replaces-de-by.json` stay as they are.
- **Thomas's PR 256 decision stands.** Realschule and Gymnasium cells stay
  with their school type; routes only connect them.
- **Legacy `de-by` cells.** A route could also start at a legacy `de-by`
  atom that stays active (a C row, keep-active), so learners who hold those
  cards get an Academy lesson link without any history transfer. That needs
  the byte-exact snapshot of the old cell in the package's `tests/fixtures/`
  (open decision 6).
- **The atlas.** `fachverbunde` already lets one package be reached through
  several subjects. Routes are the same idea at the level of atoms: one
  knowledge element, several ways in, one history.
- **S1 changes.** Adding a copy of a published atom to a new cell renames
  nothing. The home package must keep the atom as long as a copy exists.
  ADR 2026-10-19, Decision 1 and the package tests that check "every card
  cites a lesson of its own app" need an amendment.
- **Versions.** A route-only change raises the package version (the folder
  changed) but not the cell version (`cell.json` is unchanged), so learners
  reinstall nothing.

### What a route must satisfy

A route (atom A → lesson L) is valid when a learner who works through L can
answer every current item of A without knowledge from elsewhere, in the
notation the items use. Pythagoras in Mittelschule 9 (hypotenuse a) is
therefore not a valid route for an item that names the hypotenuse c unless
the lesson shows both labellings. The second-agent review checks this for
every route, as it checks videos (AGENTS.md section 4).

### CI

New repository checks (`scripts/lernwege.test.mjs` and the build script):

1. Every `<app>/lernwege.json` parses, uses schema 1 and names atoms of
   other published cells, at most one route per atom and package.
2. `tracks` uses the fixed vocabulary of the package's school type and only
   tracks the package serves.
3. The generated index is deterministic; a snapshot test pins its order.
4. The resolver passes its test vectors (ranks 1 to 6, track groups, missing
   scope, Grundschule rule).
5. For S1 only: every atom id that appears in more than one cell is equal in
   all of them except `curricula` (which zam-core merges), and exactly one
   cell is its home.

Each package's own test checks that its route lessons exist, next to the
pinned lesson ids. The repository has no machine-readable lesson list per
package, so this check belongs there.

## Migration

| Step | Repository | What | Changes to packages |
| --- | --- | --- | --- |
| 0 | zam-academy | This document; Thomas's decisions | none |
| 1 | zam-academy | Track vocabulary check and normalisation (Mittelschule `R`/`M` vs `regelklasse`/`mittlere-reife-klasse`, Realschule `III`); own PR | cells with the odd spelling, via `retired_curricula` and a new cell version |
| 2 | zam-academy | `scripts/build-lernwege.mjs`, tests, `/lernwege.json` in Pages (empty at first), `lernwege` in `catalog.json`, resolver test vectors; shared tooling, own PR | none |
| 3 | zam-os/zam | ADR amending 2026-10-19 (index, link label); fetch, verify, cache and bundle the index; resolver in the kernel; scope source | none |
| 4 | zam-academy | Routes for the known overlaps, one package PR each: Pythagoras, Thales, Dreisatz, half-life, photosynthesis. A script may propose candidates by title, bindings and question similarity; a person decides (ADR 2026-08-14b) | `lernwege.json`, package version |
| 5 | zam-academy | New packages declare routes where their lessons teach an existing atom (an AGENTS.md section for it) | per new package |
| 6 | zam-os/zam, then zam-academy | S2: release contract and `uses_atoms`; then new packages share atoms by reference | per package, on Thomas's word |

Step 4 needs nothing from step 3 to be useful in review: the routes are
checked and published before ZAM reads them.

## Consequences

**Easier**

- "Train it anew" opens the learner's own path, also for cards held from
  another path, for school changers and for foundations from other grades.
- Published duplicates get connected without a history transfer.
- New packages can say "this lesson teaches that atom" without touching
  another package.

**Harder**

- One more published file, one more cache and one more bundled copy in ZAM.
- Every route needs a content check; a wrong route sends a learner to a
  lesson that does not answer their card.
- Until S2 exists, duplicates remain, and a learner who holds both reviews
  both.

**Unchanged**

- Cells, card texts, ids, `replaces` and the mapping approval.
- The card's `source_link`, which stays the fallback.

## Open decisions for Thomas

1. **Direction.** Routes now (S0 with M3), sharing by reference (S2) as the
   target, copies (S1) only as an approved bridge?
2. **Who approves a route.** The package author plus the second-agent review
   (recommended, as no history moves), or Thomas per route?
3. **S1 at all.** Allow identical copies before S2 exists? If yes, Thomas
   approves each shared atom.
4. **Scope source in ZAM.** The class picked in the Academy browser, an
   explicit setting, or only the held packages?
5. **Order.** Own path before a familiar lesson from another path (ranks 2
   and 3 as above)?
6. **Legacy `de-by` atoms.** Should routes start at keep-active `de-by`
   atoms, so their learners get Academy lesson links?
7. **Track vocabulary.** Normalise the Mittelschule and Realschule track
   names in a separate PR before routes depend on them?
8. **Published duplicates.** Keep them separate and connect them by routes
   (recommended), or merge chosen ones with `replaces`?
