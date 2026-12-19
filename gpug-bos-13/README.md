# Geschichte/Politik und Gesellschaft 13 · Berufsoberschule (Bayern)

Interaktive Trainings-App und ZAM-Zelle (`zam-academy:gpug-bos-13`) nach dem
[LehrplanPLUS Bayern für die Berufsoberschule, Jahrgangsstufe 13](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/gpug-fosbos)
(Kombinationsfach Geschichte/Politik und Gesellschaft, gültig für alle Ausbildungsrichtungen).

## Umfang

- **33 Lektionen** in 4 Lernpfad-Bereichen:
  - **Lernbereich 1 · Methodenkompetenzen** (6 Pflichtlektionen, integriert): wissenschaftliche Texte und Primärquellen, visuelle Quellen, Karikaturen, thematische Karten, Medienkritik sowie politische Reden.
  - **Lernbereich 2 · Lebenswirklichkeiten in einer historischen Epoche** (alle 7 Wahlmodule 2.1–2.7, 15 Lektionen): Attische Polis, Rom, Mittelalter, Frühe Neuzeit bis Westfälischer Friede, Aufklärung & Napoleon/Montgelas in Bayern, 19. Jahrhundert sowie alle drei Längsschnitte (Herrschaftslegitimation, Individuum & Gesellschaft, Kultur).
  - **Lernbereich 3.1 · Lebenswirklichkeiten im Nahen Osten** (5 Pflichtlektionen): Wurzeln und Weichenstellungen, Staatsgründung & Kriege, Narrative & Lebensbedingungen, internationale Dimension sowie Friedensprozess und Radikalisierung.
  - **Lernbereich 3.2 · Weltpolitische Dynamik** (1 Pflicht-Analysekompass + alle 6 Wahlregionen = 7 Lektionen): USA & Nordamerika, Lateinamerika, Osteuropa, Arabische Welt, Afrika sowie Asien und der pazifische Raum.
- **Interaktive Inline-SVG-Visualisierungen** in jeder Lektion (fokussier- und klickbare Teilbereiche) sowie **3 live aktualisierte SVG-Modelle** (Achsen-Verzerrungs-Labor, Teilhabe-Waage Polis Athen vs. Art. 38 GG, Oslo-Kernfragen-Kompass).
- **Quellenwerkstätten**, **Schnellchecks** und **Schreibaufgaben auf zwei Niveaus** (Level 1 mit Leitfragen, Level 2 Transfer) mit Selbsteinschätzung.
- **99 ZAM-Lernkarten** (`cell.json`, je 2 `tier1_fast` mit kuratierten Distraktoren und 1 `tier2_synthesis` pro Lektion).

## Entwicklung und Prüfung

```bash
npm ci
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/check-curriculum.mjs
node scripts/verify-release.mjs
node scripts/verify-browser.mjs
```

Dev-Server: `npm run dev` auf Port `5414`.

Dokumentation zum Lehrplanabgleich und Bestandsabgleich:
[`../docs/gpug-bos-13-coverage.md`](../docs/gpug-bos-13-coverage.md).
