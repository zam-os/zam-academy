# Bavarian FOS Grade 13 History, Politics and Society

The [official Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/gpug-fosbos)
for the combined subject *Geschichte/Politik und Gesellschaft (FOS/BOS)* in Grade 13
applies to all Ausbildungsrichtungen of the Bavarian Fachoberschule. The
[coverage matrix](../gpug-fos-13/coverage.json) maps all 40 verbatim competence
expectations across all 12 curriculum headings to lesson anchors and records the
SHA-256 (`561a3a8df87d6d4927880c47c508080e4360d63de51c0912f4cf27825d656b84`) of
the live HTML fetched on 14 December 2026.

| Learning area | Curriculum rule / hours | Lessons | Core vs. Elective |
| --- | --- | ---: | --- |
| 1 · Methodenkompetenzen | Integrated throughout | 6 | 6 core |
| 2 · Lebenswirklichkeiten in einer historischen Epoche (2.1–2.7) | Choose 1 module · ca. 18 h | 15 | All 7 optional modules covered (2.1–2.6: 2 each; 2.7: all 3 longitudinal tracks) |
| 3.1 · Lebenswirklichkeiten im Nahen Osten | Compulsory · ca. 18 h | 5 | 5 core |
| 3.2 · Weltpolitische Dynamik als Bestimmungsfaktor für die Lebenswirklichkeit | Compulsory framework + at least 1 of 6 world regions · ca. 18 h | 7 | 1 core analysis compass + all 6 optional world regions |
| **Total** | | **33** | **12 core + 21 elective** |

## Pedagogical and visual design

- Every lesson includes an interactive inline SVG explorer diagram with clickable
  and keyboard-focusable parts, a quick check, a source/classification/timeline
  workshop, and two-level writing tasks (Level 1 guided, Level 2 transfer) with
  self-assessment criteria.
- Three lessons include live-updated interactive inline SVG models:
  - **LB 1 (`visuelle-quellen-analysieren`)**: Truncated y-axis distortion lab (`0 %`–`45 %` baseline slider comparing fixed `48 %` vs. `52 %` bars).
  - **LB 2.1 (`isonomie-und-erbe-griechenlands`)**: Political participation comparison (`Athen ca. 450 v. Chr.` historical estimate bar vs. `Art. 38 GG` constitutional rule diagram).
  - **LB 3.1 (`nahost-friedensprozess-radikalisierung`)**: Oslo permanent-status compass (4 unresolved issues + radicalization/escalation corridor toggle).
- Competences that require live classroom debates, fieldwork, or direct inspection
  of external original media and current statistics are marked `"status": "supported"`
  in `coverage.json` (10 of 40 rows; 30 rows `"implemented"`). Current statistics are
  never hardcoded from memory; institutional portals are linked instead.

## Legacy ZAM card inventory

Checked `zam-os/zam` (`tests/fixtures/curriculum/`) on 14 December 2026: there are
no legacy `de-by` cells for FOS/BOS History, Politics and Society, or GPuG (only
`de-by-bos-10-optik-kvt.json`). Existing Gymnasium history cells
(`de-by-gymnasium-11/12/13-geschichte-*`) are already owned by the Gymnasium
Academy packages and must not be mapped a second time. Accordingly,
`zam-academy:gpug-fos-13` uses 33 fresh atom ULIDs and 99 fresh item ULIDs and
declares no `replaces` or `retired_items`.

## Atlas integration

Following [FOBOSO Annex 1](https://www.gesetze-bayern.de/Content/Document/BayFOBOSO-ANL_1)
and `academy.json`'s `fachverbunde` entry `gpug-fos`, `gpug-fos-13` is registered
under `"fach": "gpug-fos"` so learners reach the single canonical FOS Grade 13
package through both *Geschichte* and *Politik und Gesellschaft*. Version `0.0`
awaits teacher review.
