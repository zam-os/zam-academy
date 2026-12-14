# Informatik 12 Berufsoberschule (Bayern) — Lehrplanabgleich und Bestandsprüfung

## 1. Offizielle Lehrplanquellen (LehrplanPLUS Bayern)

Abgerufen am **2026-12-14** direkt vom Staatsinstitut für Schulqualität und Bildungsforschung (ISB) und als byte-exakte Snapshots unter `informatik-bos-12/tests/fixtures/` abgelegt:

| Ausprägung | Offizielle URL | Snapshot | SHA-256 (entpackt) | Umfang |
| --- | --- | --- | --- | --- |
| Profilfach W, vertiefendes Wahlpflichtfach IW, erweiterndes Wahlpflichtfach S, ABU, GH (`W`) | https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/informatik/abu-s-w-gh | `tests/fixtures/curriculum-w.html.gz` | `97330d1959d9f96a9d259c54676248e4caaa288fc3e4450a0c3e38af9bfca5b7` | 16 Lernbereiche, 54 Kompetenzerwartungen, 62 Inhalts-Stichpunkte |
| Vertiefendes Wahlpflichtfach T (`T`) | https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/informatik/wahl-t-iw | `tests/fixtures/curriculum-t.html.gz` | `7e9609c12c5fe3ed47c3d85289e6d48786e8a9080b555cd5d922e000dcdfd387` | 14 Lernbereiche, 48 Kompetenzerwartungen, 56 Inhalts-Stichpunkte |

Beide Fachlehrpläne gelten ab dem Schuljahr 2018/19. Gemäß dem [Fachprofil Informatik der Berufsoberschule](https://www.lehrplanplus.bayern.de/fachprofil/bos/informatik) umfasst der Unterricht in Jahrgangsstufe 12 jeweils **56 Unterrichtsstunden**, die aus den verpflichtenden Lernbereichen der jeweiligen Ausprägung (W/IW/S/ABU/GH: LB 1–2 = ca. 32 Std.; T: LB 1 = ca. 24 Std.) sowie schulspezifisch gewählten optionalen Lernbereichen zusammengestellt werden.

Das Paket `informatik-bos-12` deckt sämtliche verpflichtenden **und** sämtliche optionalen Lernbereiche beider Ausprägungen in **32 Lektionen** ab (32 Lektionen auf dem Pfad `W`, 29 Lektionen auf dem Pfad `T`; die beiden nur in `W/IW/S/ABU/GH` enthaltenen Lernbereiche LB 12 *Modellbildung und Simulation* und LB 13 *Objektorientierte Analyse* sind strikt an `["W", "IW", "S", "ABU", "GH"]` gebunden).

### Verbatim-Prüfung

`node informatik-bos-12/scripts/check-curriculum.mjs` entpackt beide Snapshots, prüft ihre SHA-256-Hashes und vergleicht sämtliche Lernbereichstitel, Stundenzahlen, Kompetenzerwartungen und Inhalts-Stichpunkte zeichengetreu (whitespace-normalisiert) mit `informatik-bos-12/coverage.json`:

- **Ergebnis:** `102 competences and 118 content bullets match both ISB BOS 12 snapshots verbatim (0 not found) across 32 lessons.`

### Abgrenzung zu Jahrgangsstufe 13 (BOS)

In BOS 13 Informatik (`wahl-abu-s-w-gh` und `wahl-t-iw`) werden dieselben Wahlmodule angeboten, soweit sie noch nicht in Jahrgangsstufe 12 belegt wurden (ohne Wiederholung der Pflicht-Datenbank-Einführung LB 1–2 in W/IW/S/ABU/GH bzw. Pflicht-Softwareentwicklung in T). Die dortigen fächerübergreifenden Hinweise auf Technologie 13 bleiben BOS 13 vorbehalten; `informatik-bos-12` bindet alle ZAM-Atome gezielt an `school_type: "bos"`, `grade: 12`, `subject: "informatik"`.

### Status `implemented` vs. `supported`

Von den 102 Kompetenzerwartungs-Zeilen in `coverage.json` sind **61 als `implemented`** und **41 als `supported`** eingestuft. Als `supported` markiert sind alle Kompetenzen, die im realen Unterricht durch schulische Software, Hardware-Praxis oder Teamarbeit ergänzt werden müssen:

- Praktisches Anlegen von Tabellen, Formularen und Berichten in der konkreten Schul-Datenbanksoftware sowie gegenseitiges Peer-Feedback (LB 2–3 W / LB 3–4 T)
- Physischer Aufbau eines Computers aus Hardwarekomponenten und reale Betriebssysteminstallation (LB 5 W / LB 6 T)
- Kooperative arbeitsteilige Planung realer Schul-/Firmennetze (LB 6 W / LB 7 T)
- Eigenständiges Programmieren/Kompilieren in einer schulischen IDE (LB 8–10 W / LB 1, 9–10 T)
- Einrichten persönlicher Arbeitsumgebungen am eigenen Gerät (LB 11)
- Einsatz schulischer Modellbildungssoftware (LB 12 W)
- Arbeiten in einem realen Schul-Mandanten einer Integrierten Unternehmenssoftware / ERP (LB 14–15 W / LB 12–13 T)
- Selbständige Gruppenarbeit, Projektumsetzung und Live-Präsentation im IT-Projekt (LB 16 W / LB 14 T)

Für jede `supported`-Zeile benennt `evidence` in `coverage.json` ausdrücklich, welche Grundlagen und Simulationen die App trainiert und welcher Teil im Unterricht verbleibt.

## 2. Bestandsabgleich gegen `zam-os/zam`

Am 2026-12-14 wurden `tests/fixtures/curriculum/` und `src/kernel/library/bundled-cells.ts` im Repository `zam-os/zam` auf vorhandene `de-by:*`-Alt-Zellen für BOS, FOS und Informatik geprüft:

- Einzige vorhandene `de-by:bos-*`-Zelle: `de-by:bos-10-optik` (*Grundlagen der Optik, BOS Vorklasse 10* — Physik, fachfremd).
- Thematisch verwandte Informatik-Altzellen betreffen ausschließlich die Schulart Gymnasium, insbesondere `de-by:gymnasium-8-informatik-relationale-datenbanken-sql-modellierung` (Datenbanken/SQL, bereits von [`informatik-gymnasium-9`](../informatik-gymnasium-9/) abgedeckt) sowie `de-by:gymnasium-12-informatik-rechnernetze-osi-modell-tcp-ip-routing-dns` (Rechnernetze, bereits von [`informatik-gymnasium-12`](../informatik-gymnasium-12/) abgedeckt) und `de-by:gymnasium-13-informatik-*`. Sie bleiben bei der Schulart Gymnasium und werden **nicht** von `informatik-bos-12` beansprucht, damit keine Altkarte von zwei Paketen doppelt abgebildet wird.

Es existieren daher **keine** abzulösenden Altkarten für BOS 12 Informatik. `informatik-bos-12/cell.json` deklariert weder `replaces` noch `retired_items`; eine `replaces-de-by.json` ist nicht erforderlich.

### Hinweis zu `exam_relevant`

In `informatik-bos-12/cell.json` sind die verpflichtenden Lernbereiche jeder Ausprägung (W/IW/S/ABU/GH: LB 1–2 Relationale Datenbanken; T: LB 1 Grundlagen der Softwareentwicklung) mit `exam_relevant: true` und alle schulspezifisch wählbaren optionalen Lernbereiche mit `exam_relevant: false` gekennzeichnet. Die endgültige Festlegung erfolgt im Rahmen der Lehrkraftprüfung (Version `0.0`).
