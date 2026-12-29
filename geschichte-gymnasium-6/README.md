# Geschichte 6 · Bavarian Gymnasium

A ZAM Academy learning package for **Jahrgangsstufe 6** of the Bavarian Gymnasium following the [official LehrplanPLUS Bayern Fachlehrplan Geschichte 6 Gymnasium](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/6/geschichte) (fetched 18 November 2026, SHA-256 `8783baf2fb7616069c7ded0533c1f0badc05fe05f700d4dd0a01d9ae59c1cef1`). Grade 6 has one shared curriculum across all Ausbildungsrichtungen, so no lesson carries a track filter.

*(Note: At the Bavarian G9 Gymnasium, **Geographie** is taught in grades 5, 7, 10 and 11 per BayGSO Anlage 1 — not in grade 6. Accordingly `academy.json` records `geographie` grade 6 `gymnasium` under `kein_unterricht` while Geschichte begins in grade 6.)*

## Learning World & Lesson Format (`v0.1`)

Learners explore a drawn archaeological cross-section (*Grab dich durch die Zeit!* with Frida and Levent): five chronological soil strata from deepest/oldest (LB 1) to youngest (LB 6) plus two vertical longitudinal shafts on the right for LB 4 (*Menschen machen Geschichte*) and LB 7 (*Leben in der Familie*). Every completed lesson places a unique drawn museum find into *Dein Museum*.

Each of the 36 lessons follows five short steps:

1. **Entdecken**: A reactive SVG scene or Natural-Earth map (tapping spots, switching beats, toggles, or comparing views).
2. **Verstehen**: Three concise explanation cards with key terms and the rule (*Merksatz*), while the full reference text stays available under *Alles noch einmal lesen*.
3. **Werkstatt**: Three varied hands-on rounds (sorting cards onto zones/timelines, marking statements, picking clues, or adjusting a scene).
4. **Üben**: One task row — the quick check, three required tasks with tips, and two harder voluntary bonus tasks without tips (help appears only after a wrong answer; completing a lesson never depends on the bonus).
5. **Zeigen**: Free-text writing desk with optional model solution, plus the former Level 2 transfer prompt as a voluntary *Extra* task.

## Scope

| Lernbereich | Hours | Lessons | Topics, Reactive Scenes & Kriterienkataloge |
| --- | --- | --- | --- |
| 1 · Der Mensch und seine Geschichte | ca. 6 Std. | 5 | Time dimensions (`timeCompass`) & BC/AD timeline without year 0, sources vs. accounts (`sourceCheck`), excavation stratigraphy (`digLayers`), Paleolithic survival, Neolithic Revolution |
| 2 · Ägypten – eine frühe Hochkultur | ca. 6 Std. | 5 | Natural-Earth Egypt/Nile map (`nileMap`) + map-reading Kriterienkatalog, Nile year (`nileYear`), high-culture markers & writing, pyramids (`building`, `tomb`) + architecture Kriterienkatalog, society pyramid (`society`) & monarchy judgement |
| 3 · Die griechische Antike | ca. 10 Std. | 6 | Natural-Earth Greece map & Polis (`polis`), colonization (`colonies`) & modern migration (`leaving`), Olympia/theatre & Panathenaic amphora (`vaseSource`) Kriterienkatalog, Solon–Kleisthenes & ostracism, Persian Wars (`persianWars`, `fighters`), Attic democracy (`assembly`, `deciders`) + diagram Kriterienkatalog |
| 4 · Menschen machen Geschichte (Längsschnitt) | ca. 6 Std. | 4 | Hatshepsut & rulers' portrait Kriterienkatalog (`reign`, `imageMaker`), Themistocles (`themistokles`: Laurion silver, Pnyx, 200 triremes, ostracism), Alexander's campaign (`march`, `successors`, `twoViews`), cross-epoch comparison (`powerStage`) |
| 5 · Das Imperium Romanum | ca. 12 Std. | 7 | Founding myth vs. archaeology (`founding`), Roman Republic & Veto (`senate`), Mediterranean expansion (`empire`) + map Kriterienkatalog, Caesar & Augustus Principate (`augustus`), Bavaria/Raetia & Limes (`limesMap`), Natural-Earth Judea & Diaspora (`diaspora`), Early Christianity (`crosses`) |
| 6 · Von der Antike zum Mittelalter | ca. 8 Std. | 5 | "Völkerwanderung" critique & 476 (`migrations`, `collapse`), Islam & Mediterranean tripartition (`islam`), Frankish roots & Clovis (`franks`, `realm`), Charlemagne's kingship & coronation (`coronation`, `fame`), epoch boundaries (`epochDial`) |
| 7 · Leben in der Familie (Längsschnitt) | ca. 6 Std. | 4 | Athenian *oikos* (`athensOikos`), Roman *familia* (`familia`), modern equality & diverse family forms (`modernFamily`), cross-epoch synthesis (`familyMirror`) |

All 40 verbatim Kompetenzerwartungen from the official Fachlehrplan map to these 36 lessons in [coverage.json](coverage.json) (`37 implemented`, `3 supported` for printed textbook comparison in class, excursion/film work in Roman Bavaria, and classroom presentation/feedback).

## Privacy & Architecture

- **All visualizations offline**: Drawn SVG learning world, 36 unique museum finds, reactive scenes and Natural-Earth historical maps, cross-epoch timeline, and reference drawer (*Nachschlagen*) — zero third-party embeds, analytics, external fonts, or background network requests.
- **Verified source links**: All 104 external educational/reference URLs were checked against HTTP 200 and recorded with their HTML page titles on 18–19 November 2026 ([docs/geschichte-gymnasium-6-coverage.md](../docs/geschichte-gymnasium-6-coverage.md)); they open only when clicked by the learner.
- **Local persistence & migration**: Progress, free learner texts, and theme stay in `localStorage` under `geschichte_gy6_academy_progress_v1` and `geschichte_gy6_theme`. Existing `v0.0` progress (completed lessons, solved Level 1/Level 2 tasks, and saved learner texts) migrates seamlessly; old links with `&level=` open the lesson directly; *Fortschritt zurücksetzen* clears progress and saved texts together.
- **Teacher videos**: Not included (`AGENTS.md` §4 separates package work from video curation).

## Development & Offline Bundle

```bash
npm ci
npm run dev           # http://localhost:5259/geschichte-gymnasium-6/
npx tsc --noEmit
npm test              # 846 Vitest tests across 6 files
node scripts/check-curriculum.mjs
node scripts/validate-migration.mjs   # requires ZAM_CORE pointing to zam-core
npm run package:zip   # builds dist/index.html & release/ZAM-Academy-Geschichte-6-Gymnasium-offline.zip
```

## ZAM Cell & Legacy Inventory

- [cell.json](cell.json) (`zam-academy:geschichte-gymnasium-6`) contains 36 atoms (1 per lesson) and 72 recall items (each lesson has a binary `tier1_fast` check and a concise `tier2_synthesis` prompt) using 108 unique generated ULIDs pinned in [tests/fixtures/public-contract.json](tests/fixtures/public-contract.json). Every item cites `https://academy.zam-os.org/geschichte-gymnasium-6/#lesson=<id>`, and the 8 Category A successors carry `replaces` per the approved mapping.
- [replaces-de-by.json](replaces-de-by.json) records Thomas's approved mapping (`"status": "approved"`, `"approved": "2026-11-19"`) for all 16 legacy items across the two Grade 6 history cells in `zam-os/zam`: 8 Category A single tier-1 replacements (`gg6-*-check`), 0 B, 8 C kept active. Byte-exact LF snapshots and SHA-256 checksums live in `tests/fixtures/`, and [scripts/validate-migration.mjs](scripts/validate-migration.mjs) checks history migration and collision refusal against `zam-core`.
