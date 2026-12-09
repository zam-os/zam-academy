# Physik 12 Gymnasium · ZAM Academy

Physik für die 12. Jahrgangsstufe am bayerischen Gymnasium nach dem aktuellen LehrplanPLUS in beiden Anforderungsniveaus: **21 gemeinsame Lektionen für das grundlegende Niveau (`gA`)** und **insgesamt 42 Lektionen für das erhöhtes Anforderungsniveau (`eA`)** über alle vier Lernbereiche:

- **LB 1**: Statische elektrische und magnetische Felder (14 Lektionen: 11 gemeinsam, 3 `eA`)
- **LB 2**: Elektromagnetische Induktion und Schwingungen (11 Lektionen: 5 gemeinsam, 6 `eA`)
- **LB 3**: Elektromagnetische Wellen (13 Lektionen: 5 gemeinsam, 8 `eA`)
- **LB 4**: Experimentelle Methoden (4 `eA`-Lektionen)

Die Lernplanalternative **Biophysik** sowie Inhalte der Jahrgangsstufe 13 (Quanten-, Atom-, Kern- und Astrophysik) gehören nicht in dieses Paket.

## Inhalt und Funktionen

- **42 veränderbare Live-SVG-Modelle** mit geführten Vergleichssituationen (`gA`: 21, `eA`: 42)
- **38 zweistufige Aufgabengeneratoren** (Level 1 mit Formelhilfe, Level 2 Transfer im Abiturstil)
- **Eigenverantwortliche Werkstätten** (Klassifikation & Kausalreihenfolgen), Schnellchecks und Selbstbegründungsaufgaben mit Bewertungskriterien
- **Formelsammlung und Merksätze** nach gewähltem Anforderungsniveau (`#view=reference`) plus Eltern-/Lehrkrafthinweis
- **Versuchsnotizbuch** (`#view=experiments`) für die 4 verpflichtenden `gA`-Schülerexperimente bzw. die 10 experimentellen Aufgaben des LB 4 im `eA` (davon mindestens 7 als Schülerexperiment)
- **126 verlinkte ZAM-Lernkarten** (`42` Atome × `3` Karten in `cell.json`: `21` gemeinsame Atome ohne Trackbindung = `63` Karten, `21` `eA`-spezifische Atome mit `"track": "eA"` im `curricula`-Eintrag = `63` Karten)

Fortschritt, eigene Texte und Versuchsnotizen bleiben lokal im Browser (`localStorage`, Schlüssel `physik_gym12_academy_progress_v1`). Es werden keine Daten an Dritte gesendet oder extern geladen.

## Entwicklung und Prüfung

```bash
npm ci
npx tsc --noEmit
npm test
npm run build
npm run dev       # Vite Dev-Server auf http://localhost:5371/physik-gymnasium-12/
npm run package:zip
```

## Lehrplan-Abgleich und ZAM-Bestand

- [`coverage.json`](coverage.json): Wortgleicher Abgleich aller **64 Kompetenzerwartungen** (`20` im `gA`, `44` im `eA`) gegen die direkt abgerufenen LehrplanPLUS-Seiten (`0 not found`).
- [`replaces-de-by.json`](replaces-de-by.json): Am `2026-12-09` durch Thomas freigegebener Bestandsabgleich (`status: "approved"`, `approved: "2026-12-09"`) über die 20 Bestandsfragen der fünf angrenzenden alten `de-by`-Zellen (3 × G8-Q11, 2 × G8-Q12): **3 A / 0 B / 17 C**. Die 3 `replaces`-Deklarationen erscheinen direkt in [`cell.json`](cell.json), `retired_items` bleibt leer; [`scripts/validate-migration.mjs`](scripts/validate-migration.mjs) prüft die Übernahme automatisiert in CI. Weitere Details in [`docs/physik-gymnasium-12-coverage.md`](../docs/physik-gymnasium-12-coverage.md).
- Veröffentlichung: `version: "0.0"` (`status: "ready"`); Fachprüfung durch eine Lehrkraft und verifizierte Erklärvideos folgen in anschließenden Schritten.
