# Mathematik 11 Fachoberschule · ZAM Academy

Mathematik für die 11. Klasse an der Fachoberschule in Bayern nach LehrplanPLUS, für die Ausbildungsrichtung **Technik (T)** und die nichttechnischen Ausbildungsrichtungen **ABU, G, S, W, GH und IW**. 52 Lektionen in acht Etappen: 24 für beide Richtungen, 15 nur für Technik, 13 nur für die nichttechnischen Richtungen. Technik hat damit 39 Lektionen, die nichttechnischen Richtungen 37. Veröffentlichung nach Merge unter https://academy.zam-os.org/mathematik-fos-11/.

Für beide Ausbildungsrichtungen gilt der Fachlehrplan, der ab Schuljahr 2026/27 gültig ist; ältere Pläne werden nicht verwendet.

## Lernen

Acht Etappen mit eigener Akzentfarbe. Die Nummer des Lernbereichs ist in beiden Ausbildungsrichtungen dieselbe, solange der Lernbereich in beiden Plänen steht:

| Etappe | T | NT | Lektionen |
| --- | --- | --- | --- |
| 1 Lineare und quadratische Funktionen | LB 1 | LB 1 | 8 (gemeinsam) |
| 2 Ganzrationale Funktionen | LB 2 | LB 2 | 9 (8 gemeinsam, 1 nur T) |
| 3 Grundlagen der Differenzialrechnung | LB 3 | LB 3 | 9 (8 gemeinsam, 1 nur T) |
| 4 Vektoren und lineare Gleichungssysteme | LB 4 | – | 8 (nur T) |
| 5 Produkte von Vektoren | LB 5 | – | 5 (nur T) |
| 6 Grundlagen der Wahrscheinlichkeitsrechnung | – | LB 4 | 6 (nur NT) |
| 7 Bedingte Wahrscheinlichkeit und Unabhängigkeit | – | LB 5 | 4 (nur NT) |
| 8 Kombinatorik | – | LB 6 | 3 (nur NT) |

Jede Lektion hat eine Erklärung mit durchgerechnetem Beispiel und Merksatz, Formeln und Fachbegriffe für die Formelsammlung, einen Schnellcheck mit falschen Antworten und Erklärung, ein **Labor** (SVG-Zeichnung mit Schiebereglern, ziehbaren Punkten und drei Aufträgen) und **Aufgaben** aus mindestens zwei Generatoren auf zwei Stufen: Level 1 geführt mit Formelhilfe, Level 2 als Transfer ohne Formelhilfe. Der Prüfer akzeptiert Dezimalkomma und Dezimalpunkt.

Geschrieben wird, wie es an der Tafel steht: echtes Minus „−", „·" für Produkte, Dezimalkomma, Definitions- und Wertemenge als 𝔻 und 𝕎. Die Formelsammlung sammelt die Formeln der Lektionen, die zur gewählten Ausbildungsrichtung gehören.

## Ausbildungsrichtungen

Die Ausbildungsrichtung wird im Lernpfad gewählt, Voreinstellung ist „alle Lektionen". Der Filter blendet Etappen ohne Lektion in der gewählten Richtung aus und zählt nur die Lektionen der Richtung; der Wechsel bewahrt alle Einträge. Eine ZAM-Karte der anderen Richtung öffnet ihre Lektion, ohne den Filter zu verändern.

## ZAM

`cell.json` ist der einzige Ort der **156 Karten**: ein Atom je Lektion mit zwei schnellen Karten und einer Synthesekarte. Jede Karte verweist auf `#lesson=<id>`; die Tests pinnen alle 52 Anker. Jedes Atom trägt eine `zam-academy`-Bindung und je Ausbildungsrichtung eine `lehrplanplus-bayern`-Bindung mit `school_type: "fos"`, `grade: 11`, `track` und `topic_code: "lb<N>"`; `exam_relevant` ist `false`, weil die Jahrgangsstufe 11 nicht Gegenstand der Abschlussprüfung ist.

Zu dieser Zelle gibt es keine Altkarten. Deshalb hat das Paket kein `replaces-de-by.json`, kein `retired_items` und kein Migrationsskript.

## Datenschutz und Quellen

Es gibt keine Konten, keine Telemetrie und keine externen Laufzeitanfragen. Fortschritt und Texte bleiben in `localStorage` (`mathe_fos11_academy_progress_v1`), das Farbschema unter `mathe_fos11_theme`. Fachquellen sind die beiden Fachlehrpläne; sie stehen in `coverage.json` und in den Quellen der Zelle. Videos enthält das Paket nicht.

## Entwicklung

```bash
npm ci
npm test
npm run build
npm run package:zip
```

Der Entwicklungsserver läuft auf Port 5359 (`npm run dev`). Lektionsinhalte liegen in `src/curriculum/stage-*.ts`, die Laborzeichnungen und Modellfunktionen in `src/lab/views-*.ts`, die Zeugen der Laboraufträge in `tests/witnesses-stage-*.ts`, die Etappentests in `tests/stage-*.test.ts`. `node scripts/check-curriculum.mjs` prüft die wortgleichen Kompetenzerwartungen gegen die beiden Snapshots in `tests/fixtures`. Näheres: [docs/mathematik-fos-11-coverage.md](../docs/mathematik-fos-11-coverage.md).
