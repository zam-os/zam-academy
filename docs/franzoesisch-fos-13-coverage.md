# Französisch 13 Fachoberschule: Curriculum und Altbestand

## Geltungsbereich

LehrplanPLUS veröffentlicht für Französisch in Jahrgangsstufe 13 der bayerischen Fachoberschule (FOS) vier offizielle Fachlehrpläne (live abgerufen am 16. Dezember 2026 mit `curl -sL --compressed -A "Mozilla/5.0" <url>`):

- [Französisch Grundkurs 13 (Pflichtfach IW)](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/franzoesisch/franzoesisch_grundkurs) (gültig ab 2019/20),
  SHA-256 `12db97f8321d51568b033f8dc82854e562fc0ab6763ff1d16863937c08235675`
- [Französisch Aufbaukurs 13 (Pflichtfach IW)](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/franzoesisch/franzoesisch_aufbaukurs) (gültig ab 2019/20),
  SHA-256 `6d0bef3ede9a280b967c0311463b5cdc2782cd5019785530588a2b7c745d0f61`
- [Französisch 13 (AHR)](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/franzoesisch/franzoesisch_ahr) (gültig ab 2019/20),
  SHA-256 `6918c8f886ef3fae9b77ec782170a8b2ee84b64f84258c2d33887cec966b914b`
- [Französisch fortgeführt 12 und 13 (erweiterndes Wahlpflichtfach)](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/franzoesisch/franzoesisch_fortgefuehrt) (gültig ab 2018/19),
  SHA-256 `2318e958c1cc4dd3557f8521dcdc2eea6fd5dfae3223255569ab5e47606bd4e3`

## Abgleich

Die Matrix `franzoesisch-fos-13/coverage.json` enthält sämtliche Kompetenzerwartungen und Themeninhalte im wörtlichen Lehrplanwortlaut:

- **G** (Grundkurs 13 IW): 58 Zeilen (54 Kompetenzerwartungen, 4 Themeninhalte)
- **A** (Aufbaukurs 13 IW): 57 Zeilen (51 Kompetenzerwartungen, 6 Themeninhalte)
- **AHR** (Wahlpflichtfach AHR 13): 58 Zeilen (54 Kompetenzerwartungen, 4 Themeninhalte)
- **F** (Fortgeführt 12/13): 58 Zeilen (54 Kompetenzerwartungen, 4 Themeninhalte)
- **Gesamt:** 231 Zeilen und 0 Fehltreffer bei `cd franzoesisch-fos-13 && npm test`

Die byte-exakten HTML-Snapshots liegen unter `franzoesisch-fos-13/tests/fixtures/`. Beim Vergleich in `scripts/check-curriculum.mjs` werden HTML-Tags, `<mark>`-Hervorhebungen, fehlende Semikola numerischer HTML-Entitäten (z. B. `&#x2011`), Whitespace sowie der CMS-Marker `[/decision]` in `F-3.7` normalisiert; auch `AHR-1.2.2.1` steht mit `ne ... rien , ne ... personne` zeichengenau im Originalwortlaut des Snapshots. In `coverage.json` bezeichnet `unit` die offizielle Lernbereichs- bzw. Einheitsnummer des Fachlehrplans (z. B. `1.2.2`, `5`), während `lb` (1–7) die interne Lernstufe des App-Lernpfads angibt.

**Umsetzungstiefe (`implemented` vs. `supported`):**
- **152 Zeilen** sind `implemented`: Leseverstehen, Schreiben, Orthographie, schriftsprachliche Kompensationsstrategien, die gesamte FOS-13-Grammatik aller vier Kurse (inkl. Vergleich/Steigerung, `ne … rien`/`ne … personne`, Bruchzahlen/Prozente, `imparfait`/`plus-que-parfait`/`futur simple`, `y`/`en`, Partizipangleichung bei vorausgehendem COD, zwei Objektpronomen, `conditionnel présent`/`passé`, `si`-Sätze 1–3, `subjonctif présent`, `voix passive`, `gérondif`, `participe présent`, `la mise en relief` und indirekte Rede mit Zeitverschiebung), Wortschatz, Text- und Medienanalyse (inkl. Karikaturen/Statistiken), interkulturelles Wissen/Stereotypenreflexion, individuelle Lern-/Nachschlage-/Korrekturstrategien und sämtliche Themengebiete.
- **79 Zeilen** sind ehrlich als `supported` ausgewiesen: reales Hör- und Hörsehverstehen mit Fremdton (`1.1.1–1.1.3`, `3.3`), freies Sprechen, Interviews, Präsentationen und Aussprache/Intonation (`1.1.8–1.1.16` bzw. `A-1.1.8–1.1.15`), mündliche und gemischt mündlich/schriftliche Sprachmittlung (`1.1.21/23` bzw. `A-1.1.20/22`), reale interkulturelle Begegnung inklusive Gestik und Mimik (`2.3–2.5`), gemischt mündlich/schriftliche Textgestaltung und szenische/auditive Umsetzung (`3.6`, `3.9`) sowie Gruppenorganisation (`F-4.7`). Die App bereitet diese Kompetenzen mit Schaubildern, Transkripten, Redemitteln, Werkstätten, Textfällen und Checklisten vor; reale Audio-, Sprech-, Begegnungs- und Gruppenpraxis bleibt im Unterricht.

## Lernpfad und Visualisierung

**68 Kernlektionen** verteilen sich auf sieben Lernstufen und sind über einen Kursfilter (`Alle`, `G`, `A`, `AHR`, `F`) filterbar:

1. Verstehen, sprechen und vermitteln (14 Lektionen)
2. Grammatik für Abschluss und Beruf (23 Lektionen, exakt den Kursen G/AHR, F und A zugeordnet)
3. Wortschatz und Wendungen (6 Lektionen)
4. Interkulturelle Kompetenz (4 Lektionen, inkl. eigener Lektion zu Höflichkeit, Smalltalk, Einladungen, Gestik und Mimik)
5. Texte und Medien (6 Lektionen, inkl. eigener Lektion zu Karikaturen, Statistiken und Infografiken)
6. Lern- und Prüfstrategien (6 Lektionen, inkl. Zeit- und Selbstmanagement für `F-4.7`)
7. Gesellschaft, Wirtschaft und Frankophonie (9 Lektionen, inkl. eigener FOS-13-Lektionen zu Branchen, Werbung/Wirtschaftsgeographie/globaler Nachhaltigkeit, Kolonialisierung/Maghreb, Geschichte/Politik/Film/BD und Sprachreflexion/Varietäten)

Jede Lektion enthält ein interaktives dreiteiliges Inline-SVG-Schaubild, eine fachspezifische Werkstatt mit live aktualisierter SVG-Statusgrafik, einen Textfall, einen Schnellcheck, zwei Schreibniveaus sowie 136 ZAM-Karten (68 Atome, je eine `tier1_fast`-Karte mit zwei kuratierten Distraktoren und eine `tier2_synthesis`-Anwendungskarte).

## Altbestand

Am 16. Dezember 2026 wurde der vollständige Repository-Baum von `zam-os/zam` auf Commit `215ee0dc470436bc38286b52fad5e5f8630db8d4` geprüft. Es existiert kein `de-by`-FOS-Französisch-Altbestand. Die bestehenden Gymnasium- und Realschul-Französischzellen (`de-by:gymnasium-*-franzoesisch-*`, `de-by:realschule-*-franzoesisch-*`) bleiben ihren jeweiligen Schularten und Curricula zugeordnet. Die früheren Academy-Pakete `franzoesisch-fos-11` und `franzoesisch-fos-12` sind eigenständige Publikationen für die Jahrgangsstufen 11 und 12. Daher bleibt `replaces-de-by.json` proposal-only ohne Quellen oder Migrationszeilen, und `cell.json` deklariert weder `replaces` noch `retired_items`.
