# Physik 13 Gymnasium · ZAM Academy

Physik für die 13. Jahrgangsstufe am bayerischen Gymnasium nach dem aktuellen LehrplanPLUS in beiden Anforderungsniveaus: **29 Lektionen für das grundlegende Niveau (`gA`)** und **49 Lektionen für das erhöhte Niveau (`eA`)**, zusammen 50 Lektionen in fünf Lernbereichen:

- **LB 1**: Grundideen der Quantenphysik (16 Lektionen: 9 gemeinsam, 1 nur `gA`, 6 nur `eA`)
- **LB 2**: Ein Atommodell der Quantenphysik (9 Lektionen: 6 gemeinsam, 3 nur `eA`)
- **LB 3**: Strukturuntersuchungen zum Aufbau der Materie (4 Lektionen: 3 gemeinsam, 1 nur `eA`)
- **LB 4**: Kernphysik (14 Lektionen: 10 gemeinsam, 4 nur `eA`)
- **LB 5**: Experimentelles Arbeiten (7 Lektionen, nur `eA`)

Die Lehrplanalternative **Astrophysik** gehört nicht in dieses Paket.

## Inhalt und Funktionen

- **50 veränderbare Live-SVG-Modelle** mit geführten Vergleichssituationen, darunter Doppelspalt mit einzelnen Elektronen und Photonen, Mach-Zehnder-Interferometer, Quantenradierer, Potentialtöpfe mit Schießverfahren, Wasserstofforbitale, Franck-Hertz-Kurve, Zwei-Töpfe-Kernmodell, Nuklidkarte und Zerfallssimulation
- **46 zweistufige Aufgabengeneratoren** (Level 1 mit Formelhilfe, Level 2 Transfer im Abiturstil)
- **Werkstätten** (Zuordnen und Reihenfolgen), Schnellchecks und Begründungsaufgaben mit Bewertungskriterien
- **Formelsammlung und Merksätze** nach gewähltem Anforderungsniveau (`#view=reference`)
- **Versuchsnotizbuch** (`#view=experiments`): im `eA` die sieben Experimente des LB 5, im `gA` die drei Versuche aus den Kompetenzerwartungen (der gA-Fachlehrplan nennt keine verpflichtenden Schülerexperimente)
- **150 verlinkte ZAM-Lernkarten** in `cell.json` (50 Atome × 3 Karten: 28 Atome ohne Track-Bindung, 21 mit `"track": "eA"`, 1 mit `"track": "gA"`)

Fortschritt, eigene Texte und Versuchsnotizen bleiben lokal im Browser (`localStorage`, Schlüssel `physik_gym13_academy_progress_v1`). Es werden keine Daten an Dritte gesendet oder extern geladen.

## Entwicklung und Prüfung

```bash
npm ci
npx tsc --noEmit
npm test
npm run build
npm run dev       # Vite-Dev-Server auf http://localhost:5386/physik-gymnasium-13/
npm run package:zip
```

## Lehrplanabgleich und ZAM-Bestand

- [`coverage.json`](coverage.json): wortgleicher Abgleich aller **62 Kompetenzerwartungen** (`24` im `gA`, `38` im `eA`) gegen die am 2026-12-12 direkt abgerufenen LehrplanPLUS-Seiten (`0 not found`).
- [`replaces-de-by.json`](replaces-de-by.json): am 2026-12-12 von Thomas freigegebene Zuordnung (`status: "approved"`) der 16 Karten der vier alten `de-by`-Zellen der Jahrgangsstufen 12 und 13: **4 A / 0 B / 12 C**. Die vier `replaces` stehen in [`cell.json`](cell.json), `retired_items` bleibt leer; [`scripts/validate-migration.mjs`](scripts/validate-migration.mjs) prüft die Übernahme in CI.
- Details: [`docs/physik-gymnasium-13-coverage.md`](../docs/physik-gymnasium-13-coverage.md).
- Veröffentlichung: `version: "0.0"` (`status: "ready"`); Fachprüfung durch eine Lehrkraft und Erklärvideos folgen in eigenen Schritten.
