# Französisch 11 Fachoberschule: Curriculum und Altbestand

## Geltungsbereich

LehrplanPLUS veröffentlicht Französisch an der FOS für die Jahrgangsstufen
12/11 nicht unter `fos/11`, sondern auf den beiden gemeinsamen Planseiten:

- [Grundkurs](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/franzoesisch/franzoesisch_grundkurs),
  SHA-256 `012ac68e5c073848a0f258ad2e7c0624faaee4c5363e3e07bcb37e4033488128`
- [Aufbaukurs](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/franzoesisch/franzoesisch_aufbaukurs),
  SHA-256 `2dd35742f7d54e73a6764fe67f6646db4b6b4f7e26bdaaba907fe94cdf8a244c`

Die Seiten tragen im Titel den Geltungsbereich „12, 11“. Der separate
AHR-Plan gilt nur für Jahrgangsstufe 12 und wurde deshalb nicht als
FOS-11-Inhalt übernommen.

## Abgleich

Die Matrix `franzoesisch-fos-11/coverage.json` enthält:

- Grundkurs: 54 Zeilen, davon 50 Kompetenzerwartungen und vier Themeninhalte
- Aufbaukurs: 58 Zeilen, davon 54 Kompetenzerwartungen und vier Themeninhalte
- insgesamt: 112 Zeilen und 0 Fehltreffer bei
  `cd franzoesisch-fos-11 && npm test`

Die Kompetenzen bleiben im Lehrplanwortlaut; normale `<mark>`-Hervorhebungen,
Tags und fehlende Semikola einer numerischen HTML-Entität werden beim Vergleich
ohne inhaltliche Änderung normalisiert. Die byte-exakten HTML-Snapshots liegen
unter `franzoesisch-fos-11/tests/fixtures/`.

92 Zeilen sind `implemented`; 20 auf echte Hör-, Sprech-, Interaktions- oder
Recherchepraxis angewiesene Zeilen sind `supported`. Die App bereitet diese
`supported`-Kompetenzen mit Transkript, Planungsgerüst, Textfall,
Kriterien und Modellantwort vor, nimmt aber keine Stimme auf und spielt keinen
Fremdton ab. Rechtschreibung, Textarbeit, Grammatik, Schreiben, Sprachmittlung
und Methoden werden innerhalb der App als `implemented` bearbeitet.

## Lernpfad

73 Lektionen verteilen sich auf sieben Stufen:

1. Kommunikative Fertigkeiten
2. Grammatik
3. Wortschatz
4. Interkulturelle Kompetenzen
5. Text- und Medienkompetenzen
6. Methodische Kompetenzen
7. Themengebiete

Jede Lektion trägt `G`, `A` oder beide Kursarten. Die Zelle bindet die
entsprechenden FOS-Atome an dieselben Tracks. Acht Ergänzungen schließen die im
ersten Review benannten Grundkurs- und Aufbaukursformen ausdrücklich:
Artikel/Teilungsartikel/`tout`, `qui`/`que`/`où` und Präsentativformen,
betonte Personalpronomen, `quel`, `plus-que-parfait`, `conditionnel du passé`
und Bedingungstyp 3, Possessivpronomen sowie die rezeptive Unterscheidung von
Passiv, gérondif und participe présent. Die sieben zuvor vom Factory-Gerüst
versorgten Sonderlektionen haben jeweils französischspezifische Werkstatt,
Textfall und Übungsrunde.

## Altbestand

Am 8. Dezember 2026 wurde der vollständige Baum von `zam-os/zam` auf Commit
`215ee0dc470436bc38286b52fad5e5f8630db8d4` nach FOS-/BOS-Französischpfaden
durchsucht. Ergänzend wurden die GitHub-Code-Suchen nach Französisch-FOS-IDs
und französischen Tile-IDs geprüft. Es wurde kein FOS-Französisch-Altbestand
gefunden. Andere Zellen aus Gymnasium oder Realschule bleiben ihren jeweiligen
Curricula vorbehalten. Deshalb enthält `replaces-de-by.json` keine Quellen oder
Migrationszeilen, bleibt proposal-only und führt weder `replaces` noch
`retired_items` in die Zelle ein.
