# Französisch 12 Berufsoberschule (LehrplanPLUS Bayern)

Lernpaket der ZAM Academy für **Französisch in Jahrgangsstufe 12 der bayerischen Berufsoberschule (BOS)**. Es deckt alle vier offiziellen LehrplanPLUS-Fachlehrpläne ab:

- **G:** Französisch Grundkurs 12 (Pflichtfach Internationale Wirtschaft)
- **A:** Französisch Aufbaukurs 12 (Pflichtfach Internationale Wirtschaft)
- **AHR:** Französisch 12 (AHR – Wahlpflichtfach Allgemeine Hochschulreife)
- **F:** Französisch fortgeführt 12 und 13 (erweiterndes Wahlpflichtfach)

## Aufbau

- **75 Kernlektionen** in sieben Lernstufen (Kommunikative Fertigkeiten, Grammatik, Wortschatz, Interkulturelle Kompetenzen, Text- und Medienkompetenzen, Methodische Kompetenzen, Themengebiete) mit Kursfilter (`Alle`, `G`, `A`, `AHR`, `F`).
- **222 wörtliche Lehrplanzeilen** (`coverage.json`: 207 Kompetenzerwartungen und 15 Themeninhalte; 168 `implemented`, 54 `supported` für reale Hör-, Sprech-, Begegnungs- und Gruppenpraxis).
- **Interaktive Inline-SVG-Visualisierungen** ohne externe Anfragen: Stufen-Icons, Lernlandkarten-Fortschrittsbanner, dreiteiliges Entdecker-Schaubild in jeder Lektion und live aktualisierte Werkstatt-Fortschrittsgrafik.
- **ZAM-Zelle (`cell.json`):** `zam-academy:franzoesisch-bos-12` mit 75 Atomen und 150 Wiederholungskarten (je eine `tier1_fast`-Karte mit zwei kuratierten Distraktoren und eine `tier2_synthesis`-Anwendungskarte).

## Entwicklung & Prüfung

```bash
npm ci
npx tsc --noEmit
npm test
npm run build
npm run package:zip
```

Entwicklungsserver: `npm run dev` auf Port `5409`.
