# Französisch 13 Berufsoberschule: Curriculum und Altbestand

## Geltungsbereich

LehrplanPLUS Bayern veröffentlicht für **Französisch in Jahrgangsstufe 13 der Berufsoberschule (BOS)** vier offizielle Fachlehrpläne (geprüft am 16. Dezember 2026):

- **G** — [Französisch Grundkurs 13 (Pflichtfach IW)](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/franzoesisch/franzoesisch_grundkurs),
  SHA-256 `668c83e1431aa3592681f84535bb7d2406a15edeacb6822fbcccf1aeb6455719`
- **A** — [Französisch Aufbaukurs 13 (Pflichtfach IW)](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/franzoesisch/franzoesisch_aufbaukurs),
  SHA-256 `0761cecaa3e12c1a743e875ed0a4f824cca08cc93183fa70a1680fdfb42b4583`
- **AHR** — [Französisch 13 (AHR)](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/franzoesisch/franzoesisch_ahr),
  SHA-256 `28dceba230ae8f5d90cc9e6579361b83022ebdaac4075c427a3ae7a41fb31561`
- **F** — [Französisch fortgeführt 12 und 13 (erweiterndes Wahlpflichtfach)](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/franzoesisch/franzoesisch_fortgefuehrt),
  SHA-256 `12581b6cee39110cc3ab5be7958dec406ba8c36b0b4ba4868a24e9c9760d0426`

Gegenüber der Nachbarstufe **BOS 12** (Grundlagen in Grundkurs/AHR bzw. Einführung weiterführender Pronomen/Zeiten im Aufbaukurs 12) baut BOS 13 gezielt auf den Vorkenntnissen auf: Grundkurs und AHR führen Adjektiv-/Adverbsteigerung, `ne … rien / personne`, `dont / ce qui / ce que`, Bruchzahlen/Prozente, `imparfait / plus-que-parfait / futur simple`, `y / en`, `conditionnel présent / du passé`, `subjonctif présent` und Bedingungssätze Typ 1–3 zusammen; der Aufbaukurs vertieft Zeiten/Modi und ergänzt `la voix passive` samt Ersatzformen, `gérondif`, `participe présent`, `la mise en relief` sowie indirekte Rede mit Zeitverschiebung; der fortgeführte Plan 12/13 ergänzt zudem `Präposition + lequel`, Demonstrativ- und Possessivpronomen, doppelte Objektpronomen, Partizipangleichung bei vorausgehendem COD, rezeptives Passiv/Gérondif/Participe présent sowie Zeit- und Selbstmanagement.

## Abgleich (`coverage.json`)

Die Matrix `franzoesisch-bos-13/coverage.json` umfasst alle vier Pläne im Originalwortlaut:

- **G (Grundkurs IW)**: 58 Zeilen (54 Kompetenzerwartungen, 4 Themeninhalte)
- **A (Aufbaukurs IW)**: 57 Zeilen (51 Kompetenzerwartungen, 6 Themeninhalte)
- **AHR**: 58 Zeilen (54 Kompetenzerwartungen, 4 Themeninhalte)
- **F (fortgeführt 12/13)**: 58 Zeilen (54 Kompetenzerwartungen, 4 Themeninhalte)
- **Gesamt**: **231 Zeilen** (213 Kompetenzerwartungen, 18 Themeninhalte), **0 Fehltreffer** bei `node franzoesisch-bos-13/scripts/check-curriculum.mjs`

Die byte-exakten HTML-Snapshots liegen unter `franzoesisch-bos-13/tests/fixtures/curriculum-*.html`.

- **147 Zeilen** sind `implemented` (Leseverstehen, Schreiben, Grammatik inkl. Pronomen `y`/`en`, Partizipangleichung und doppelte Objektpronomen, Wortschatz, Text-/Bildanalyse, Selbstkorrektur und Methoden).
- **84 Zeilen** sind `supported` (echtes Hör- und Hörsehverstehen, mündliche Interaktion/Aussprache, Sprachmittlung mit mündlichem Anteil, Textplanung/-gestaltung mit mündlichem Anteil, reale Begegnungen/Gestik, Gruppenprozesse und eigenständige Quellenrecherche). Die App deckt bei gemischten Zeilen den schriftlichen bzw. strategischen Teil ab und bereitet rein mündliche Kompetenzen mit Transkript, Entdeckerbild, Textfall, Kriterien und Musterlösung vor; Tonaufnahmen, mündliche Übertragung und freie Gespräche bleiben im Unterricht.

## Lernpfad und ZAM-Zelle

52 Lektionen verteilen sich auf sieben Stufen (Kommunikative Fertigkeiten, Grammatik, Wortschatz, Interkulturelle Kompetenzen, Text- und Medienkompetenzen, Methodische Kompetenzen, Themengebiete). Jede Lektion trägt ihre Kurszuordnung (`G`, `A`, `AHR`, `F`), ein interaktives dreiteiliges Inline-SVG-Entdeckerbild und eine Werkstatt mit live aktualisiertem SVG-Fortschrittsbalken; alle 16 Grammatiklektionen, die 4 Wortschatzlektionen sowie die Schreibnorm-Lektion enthalten zusätzlich zweistufige Übungsrunden.

Die ZAM-Zelle `zam-academy:franzoesisch-bos-13` enthält **52 Atome** und **104 Karten** (52 `tier1_fast` mit binärem `fast_check` und je zwei von `zam-core` geprüften `choice_distractors`, 52 `tier2_synthesis` mit Musterlösung). Jedes Atom bindet die `lehrplanplus-bayern`-Einträge für `school_type: "bos"`, `grade: 13`, `subject: "franzoesisch"` und seine jeweiligen Tracks (`G`, `A`, `AHR`, `F`).

## Altbestand (`replaces-de-by.json`)

Am 16. Dezember 2026 wurde der vollständige Repository-Baum von `zam-os/zam` auf Commit `215ee0dc470436bc38286b52fad5e5f8630db8d4` geprüft. Es existiert kein BOS-Französisch-Altbestand (`de-by-bos-10-optik-kvt.json` betrifft Physik; die vorhandenen Französisch-Zellen gehören zu Gymnasium und Realschule und bleiben ihren jeweiligen Schularten zugeordnet). Daher bleibt `franzoesisch-bos-13/replaces-de-by.json` im Status `proposal-only` (`"approved": null`, `"sources": []`, `"rows": []`) und die Zelle deklariert weder `replaces` noch `retired_items`.
