# ZAM Academy · Französisch 13 (Fachoberschule Bayern)

Interaktive Lern-App für **Französisch in Jahrgangsstufe 13 der Fachoberschule (FOS) in Bayern** nach allen vier offiziellen LehrplanPLUS-Fachlehrplänen:

- **G — Grundkurs 13 (Pflichtfach IW)**: `fachlehrplan/fos/13/franzoesisch/franzoesisch_grundkurs`
- **A — Aufbaukurs 13 (Pflichtfach IW)**: `fachlehrplan/fos/13/franzoesisch/franzoesisch_aufbaukurs`
- **AHR — Französisch 13 (Wahlpflichtfach Allgemeine Hochschulreife)**: `fachlehrplan/fos/13/franzoesisch/franzoesisch_ahr`
- **F — Französisch fortgeführt 12 und 13 (erweiterndes Wahlpflichtfach)**: `fachlehrplan/fos/13/franzoesisch/franzoesisch_fortgefuehrt`

## Umfang

- **68 Kernlektionen** in sieben Lernstufen, filterbar nach Kursart (`Alle`, `G`, `A`, `AHR`, `F`)
- **231 wörtlich geprüfte LehrplanPLUS-Zeilen** (213 Kompetenzerwartungen und 18 Themeninhalte) in `coverage.json`
- **Interaktive Visualisierungen** (ohne externe Requests): proportionales Themen-Banner auf der Lernlandkarte, dreiteiliges interaktives Inline-SVG-Schaubild in jeder Lektion, live aktualisierte SVG-Statusgrafik in jeder Werkstatt und konsistente SVG-Stufenicons für Hell- und Dunkelmodus
- **136 ZAM-Karten** in `cell.json` (68 Atome mit je einer `tier1_fast`-Karte mit zwei kuratierten Distraktoren und einer `tier2_synthesis`-Anwendungskarte)
- **Zwei Aufgabenniveaus** pro Lektion (Niveau 1 mit Leitfragen, Niveau 2 Übertragen), lokale Speicherung ohne Konto oder externe Anfragen

## Lokale Befehle

```bash
npm ci
npm run dev          # http://localhost:5418/franzoesisch-fos-13/
npx tsc --noEmit
npm test             # Lehrplanabgleich + Vitest-Suite
npm run build        # Ein-Datei-Build in dist/index.html
npm run package:zip  # Offline-ZIP in release/
npm run test:browser # Headless-Chrome-Prüfung (Hell/Dunkel/Mobil)
```

## Datenschutz und Hinweis für Lehrkräfte

Fortschritt, Antworten und eigene Entwürfe bleiben ausschließlich im lokalen Browserprofil (`localStorage`). Die App bewertet freie Texte nicht automatisch und führt keine externen Laufzeitanfragen aus. Reales Hör- und Hörsehverstehen, freies Sprechen, mündliche Präsentationen, Gesprächsmittlung und Gruppenarbeit bleiben im Unterricht und sind in `coverage.json` ausdrücklich als `supported` ausgewiesen.
