# Französisch 13 Berufsoberschule (Bayern) · ZAM Academy

Interaktive Trainings-App und ZAM-Zelle für **Französisch in Jahrgangsstufe 13 der bayerischen Berufsoberschule (BOS)** nach **LehrplanPLUS Bayern**.

## Abgedeckte Kurse (alle vier offiziellen BOS-13-Pläne)

- **G** — Französisch Grundkurs 13 (Pflichtfach Internationale Wirtschaft, IW)
- **A** — Französisch Aufbaukurs 13 (Pflichtfach Internationale Wirtschaft, IW)
- **AHR** — Französisch 13 (2. Fremdsprache für die allgemeine Hochschulreife)
- **F** — Französisch fortgeführt 12 und 13 (erweiterndes Wahlpflichtfach)

Auf der Lernlandkarte lässt sich der Lernpfad nach Kursart (`Alle Kurse`, `G`, `A`, `AHR`, `F`) filtern.

## Aufbau des Pakets

- **52 Lektionen** in sieben Stufen mit eigener Akzentfarbe und konsistenten Inline-SVG-Symbolen:
  1. Kommunikative Fertigkeiten (10 Lektionen)
  2. Grammatik (16 Lektionen — alle Formen aus G, A, AHR und F mit Übungsrunden auf zwei Niveaus)
  3. Wortschatz (4 Lektionen — mit Übungsrunden auf zwei Niveaus)
  4. Interkulturelle Kompetenzen (5 Lektionen)
  5. Text- und Medienkompetenzen (5 Lektionen)
  6. Methodische Kompetenzen (4 Lektionen)
  7. Themengebiete (8 Lektionen)
- **Jede Lektion** enthält Erklärung, ein interaktives dreiteiliges **Entdeckerbild (Inline-SVG)**, Fachbegriffe, Beispiel, Kernregel, Schnellcheck, fachliche Werkstatt mit live aktualisiertem SVG-Fortschrittsbalken, dreistufigen Textfall sowie zweistufige Schreibaufgaben (`Niveau 1 · Mit Leitfragen` und `Niveau 2 · Übertragen`).
- **ZAM-Zelle** (`cell.json`): 52 Atome, **104 Wiederholungskarten** (52 `tier1_fast` mit kuratierten Distraktoren + 52 `tier2_synthesis` mit Musterlösung).
- **Lokal & offlinefähig**: Kein Konto, keine Telemetrie, keine Drittanbieter-Anfragen; Fortschritt und eigene Texte bleiben ausschließlich in `localStorage` (`franzoesisch_bos13_academy_progress_v1`) und lassen sich vollständig zurücksetzen.

## Entwicklung und Prüfung

```bash
npm ci
npx tsc --noEmit
npm test
npm run build
npm run package:zip
```

Lokaler Dev-Server: `npm run dev` (Port `5420`).
Lehrplanabgleich und Altbestandsprüfung: siehe [`../docs/franzoesisch-bos-13-coverage.md`](../docs/franzoesisch-bos-13-coverage.md).
