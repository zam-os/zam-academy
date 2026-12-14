# Französisch 12 Berufsoberschule: Curriculum und Altbestand

## Geltungsbereich

LehrplanPLUS veröffentlicht für Französisch in Jahrgangsstufe 12 der
bayerischen Berufsoberschule (BOS) vier offizielle Fachlehrpläne (alle gültig
ab Schuljahr 2018/19, abgerufen und geprüft am 14. Dezember 2026):

- [Grundkurs 12 (Pflichtfach IW)](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/franzoesisch/franzoesisch_grundkurs),
  SHA-256 `0b374889d2b367b781170b5f1d0d17199da5a9d18e28804982930794f22b7083`
- [Aufbaukurs 12 (Pflichtfach IW)](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/franzoesisch/franzoesisch_aufbaukurs),
  SHA-256 `6e1c222e9f8d9f0f84377c90e58ea2c61b3f39d1e20061715d1728b887f03f17`
- [Französisch 12 (AHR – Wahlpflichtfach Allgemeine Hochschulreife)](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/franzoesisch/franzoesisch_ahr),
  SHA-256 `51edc4d8366461456489c5697880ee33a1f9800a76a6875cdcb8424bc81d2c26`
- [Französisch fortgeführt 12 und 13 (erweiterndes Wahlpflichtfach)](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/franzoesisch/franzoesisch_fortgefuehrt),
  SHA-256 `c17100483bbef51aa8a11460049723e60539bb1d961ea74dec8bf632b1088f45`

## Abgleich

Die Matrix `franzoesisch-bos-12/coverage.json` enthält sämtliche
Kompetenzerwartungen und Themeninhalte im wörtlichen Lehrplanwortlaut:

- **G** (Grundkurs IW): 54 Zeilen (50 Kompetenzerwartungen, 4 Themeninhalte)
- **A** (Aufbaukurs IW): 58 Zeilen (54 Kompetenzerwartungen, 4 Themeninhalte)
- **AHR** (Wahlpflichtfach AHR): 52 Zeilen (49 Kompetenzerwartungen, 3 Themeninhalte)
- **F** (Fortgeführt 12/13): 58 Zeilen (54 Kompetenzerwartungen, 4 Themeninhalte)
- **Gesamt:** 222 Zeilen und 0 Fehltreffer bei `cd franzoesisch-bos-12 && npm test`

Die byte-exakten HTML-Snapshots liegen unter `franzoesisch-bos-12/tests/fixtures/`.
Beim Vergleich werden HTML-Tags, `<mark>`-Hervorhebungen, die fehlenden Semikola
numerischer HTML-Entitäten (z. B. `&#x2011`) sowie vereinzelte CMS-Markierungen
(`[Lang]`, `[/decision]`) normalisiert, ohne den Wortlaut zu verändern.

**Umsetzungstiefe (`implemented` vs. `supported`):**
- **158 Zeilen** sind `implemented`: Leseverstehen, Schreiben, Orthographie,
  schriftliche Sprachmittlung, gesamte Basis- und Aufbaugrammatik, Wortschatz,
  Text- und Medienanalyse, Landeskunde/Stereotypenreflexion sowie Lern- und
  Korrekturstrategien.
- **64 Zeilen** sind ehrlich als `supported` ausgewiesen: reales Hör- und
  Hörsehverstehen mit Fremdton, freies Sprechen, Meinungsaustausch im Gespräch
  (`A/F-1.1.10`), mündliche Präsentationen, Aussprache/Intonation, mündliche
  Gesprächsmittlung, gemischt mündlich/schriftliche Sprachmittlung und
  Textproduktion (`G/AHR-1.1.19`, `A/F-1.1.23`, `G/A/AHR/F-3.6` – schriftlicher
  Anteil in der App, mündlicher im Unterricht), reale interkulturelle Begegnung
  (Gestik/Mimik, Musik/Filme/Aufenthalte) sowie Gruppenorganisation (`F-4.7`).
  Die App bereitet diese Kompetenzen mit Schaubildern, Transkripten,
  Redemitteln, Werkstätten, Textfällen und Checklisten vor; reale Audio-,
  Sprech- und Gruppenpraxis bleibt im Unterricht.

## Lernpfad und Visualisierung

**75 Kernlektionen** verteilen sich auf sieben Lernstufen und sind über einen
Kursfilter (`Alle`, `G`, `A`, `AHR`, `F`) filterbar:

1. Verstehen, sprechen und vermitteln (14 Lektionen)
2. Grammatik für Alltag und Beruf (30 Lektionen: G/AHR-Basisgrammatik und A/F-Aufbaugrammatik)
3. Wortschatz und Wendungen (6 Lektionen)
4. Interkulturelle Kompetenz (4 Lektionen)
5. Texte und Medien (6 Lektionen)
6. Lern- und Prüfstrategien (7 Lektionen, inklusive eigener BOS-12-Lektion zu Zeit- und Selbstmanagement für `F-4.7`)
7. Lebenswelt und Arbeitswelt (8 Lektionen, inklusive eigener BOS-12-Lektion zu Wirtschaftssektoren, Branchen, Gesundheit und Ernährung für `A-5.3`/`A-5.5`/`F-5.5`)

Jede Lektion enthält ein interaktives dreiteiliges Inline-SVG-Schaubild, eine
fachspezifische Werkstatt mit live aktualisierter SVG-Fortschrittsgrafik, einen
Textfall, einen Schnellcheck, zwei Schreibniveaus sowie 150 ZAM-Karten (75 Atome,
je eine `tier1_fast`-Karte mit zwei kuratierten Distraktoren und eine
`tier2_synthesis`-Anwendungskarte).

## Altbestand

Am 14. Dezember 2026 wurden `zam-os/zam` auf Commit
`215ee0dc470436bc38286b52fad5e5f8630db8d4`, der vollständige Repository-Baum
sowie `src/kernel/library/bundled-cells.ts` geprüft. Die einzige gebündelte
`de-by:bos`-Zelle ist `de-by:bos-10-optik` (Physik Vorklasse); für BOS-12-Französisch
existiert kein Altbestand. Die bestehenden Gymnasium- und Realschul-Französischzellen
(`de-by:gymnasium-11/12/13-franzoesisch-*`, `zam-academy:franzoesisch-*`) bleiben
ihren jeweiligen Schularten und Curricula zugeordnet. Daher bleibt
`replaces-de-by.json` proposal-only ohne Quellen oder Migrationszeilen, und
`cell.json` deklariert weder `replaces` noch `retired_items`.
