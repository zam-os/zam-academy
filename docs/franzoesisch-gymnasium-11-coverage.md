# Französisch 11 Gymnasium: Curriculums- und Bestandsabgleich

## Quelle und Nachbarjahrgang

Am 6. Dezember 2026 wurde der gemeinsame Plan für die 1. und 2. Fremdsprache
direkt vom LehrplanPLUS gelesen:

```text
https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/franzoesisch/1-2-fremdsprache
SHA-256 d9be36b0ef7ca917376a2888f4e9e8e2121fa71a0c3172a122121f0ab008fefe
```

Der zugehörige Byte-Snapshot liegt in
`franzoesisch-gymnasium-11/tests/fixtures/lehrplanplus-f11-gymnasium.html`.
`coverage.json` enthält 53 Zeilen: 42 Kompetenzerwartungen und elf ausdrücklich
genannte Themeninhalte. `node scripts/check-curriculum.mjs` normalisiert
Whitespace und HTML-Entitäten und fand beim ersten vollständigen Prüflauf alle
53 Kompetenzen und Inhalte wörtlich; 0 fehlten.

Als Vorwissen wurde F10 am selben Tag gelesen und bytegleich mit dem bereits
vorhandenen Academy-Snapshot gespeichert (`SHA-256
1ba49289e12aef837c88cf7462b1f32c235fd535ee83b8296dd171af2ab3343a`).
F11 vertieft Kommunikation, Textproduktion, Sprachmittlung und Methodik. Neu
ausdrücklich sind unter anderem `sans/après/avant de + infinitif`, `gérondif`,
Pronomenfolge mit `y/en`, Demonstrativ- und komplexe Relativpronomen, Belgien
und Brüssel, Umwelt, Digitalisierung sowie die mindestens sechsstündige
Identitätssequenz mit Film, Musik und Bildender Kunst.

## Abdeckung

Alle 56 Lektionen sind curriculumsgebunden; `optional_lessons` ist leer.

| Stufe | F11-Schwerpunkt | Lektionen |
|---|---|---:|
| 1 | Hör-, Lese-, Sprech-, Schreib- und Mediationskompetenzen | 15 |
| 2 | Wortschatz- und Grammatikwiederholung des F11-Plans | 8 |
| 3 | Wortschatz, Lexikerschließung, Aussprache und Intonation | 7 |
| 4 | Interkulturelle Kompetenzen | 3 |
| 5 | Text- und Medienkompetenzen | 7 |
| 6 | Methodische Kompetenzen | 5 |
| 7 | Elf Themeninhalte und die Pflichtsequenz | 11 |

Die Kompetenzen für reale Audio-, Sprech-, Präsentations-, aktuelle
Quellen- und Kunstpraxis sind als `supported` ausgewiesen. Die App stellt
Planung, Kriterien, Werkstatt und Textfall bereit; natürliche Aufnahmen,
Gesprächspartner, aktuelle Projekte und die echten Werke bleiben im
Unterricht. Die Kachel behauptet weder eine Sprachaufnahmebewertung noch eine
automatische Bewertung freier Texte.

Die 56 Atome und 112 Karten sind ausschließlich in `cell.json` verankert.
Die 168 ULIDs wurden einmal erzeugt und in
`tests/fixtures/public-contract.json` fixiert.

## Freigegebener Altbestandsabgleich

Der aktuelle ZAM-Stand wurde aus `zam-os/zam` Commit
`215ee0dc470436bc38286b52fad5e5f8630db8d4` geprüft. Zwei Zellen sind für den
Bestandsabgleich relevant:

- `de-by:gymnasium-11-franzoesisch-existentialisme-absurde-camus-sartre`
  enthält vier Items zu Sartre/Camus, `L'Étranger`, Beckett und Ionesco. Der
  aktuelle F11-Plan gibt diese Werke nicht vor. Alle vier sind C
  (`keep-active`).
- `de-by:gymnasium-10-franzoesisch-francophonie-passif-gerondif` enthält vier
  Items. J01 ist derselbe atomare gérondif-Abruf, der im F11-Plan wieder
  ausdrücklich vorkommt; er wird als A-Fall nach
  `fr11-gerondif-check` übertragen. J02–J04 bleiben C, weil die Sammelkarte
  Passiv und Francophonie mitführt oder Québec behandelt, was nicht als
  identischer F11-Gesamtnachfolger vorliegt.

Thomas (@Josefczak) hat die Zuordnung des Nachbarjahrgangs am 2026-12-07 im
Chat zu PR #303 ausdrücklich genehmigt: „Du darfst dann als Admin mergen. Falls
noch eine Mapping-Freigabe nötig ist, erteile ich sie hiermit.“ Das Mapping
ist `approved`; `cell.json` deklariert genau dieses eine `replaces` und keine
`retired_items`.

Die beiden Byte-Snapshots und ihre SHA-256-Werte stehen in
`franzoesisch-gymnasium-11/tests/fixtures/` und werden vom
Curriculumsskript geprüft.

## Ausgeführte Prüfschritte

- `node scripts/check-curriculum.mjs`: 53 verbatime Zeilen, 42 Kompetenzen,
  elf Inhalte, 0 Treffer fehlen; F10/F11- und beide Legacy-Hashes passen.
- `npx tsc --noEmit && npm test`: TypeScript sauber, 6 Vitest-Dateien mit
  258 Tests grün.
- `npm run package:zip`: 251,06 kB großes Single-File-HTML; ZIP enthält bytegenau
  dasselbe HTML, Windows-, macOS- und Linux-Starter sowie Shell-Syntaxcheck.
- `node scripts/verify-browser.mjs`: reales Headless-Chrome, 280 Zustände in
  Desktop/375 px, beide Niveaus und Light/Dark; Lernpfad, Quellen, Reset,
  keine externen Laufzeitanfragen, keine `NaN`/`undefined` und kein
  horizontaler Overflow. Die ausgewählten Lernpfad-, Grammatik-, Belgien-,
  Kunst- und Quellen-Screenshots wurden visuell geprüft. Nach den Reviews
  wurden darin sowohl Ablauf-Werkstätten als auch Begriffszuordnungen und die
  jeweils auf den Fall bezogenen Fragen sichtbar geprüft.
- `node --test scripts/*.test.mjs`: 85 Root-Tests grün; Registry, Karten- und
  Lektionenzahlen, Pages/CI, Versions- und Mapping-Gates sind gedeckt.
- Gegen das CI-gepinnte `zam-core@0.54.0` besteht
  `scripts/validate-cells.mjs` alle 112 Karten und Distraktorprüfungen;
  `franzoesisch-gymnasium-11/scripts/validate-cell.mjs` prüft 112 frische
  Karten und unveränderte Karten/Recall-Daten bei wiederholter Installation.
  `franzoesisch-gymnasium-11/scripts/validate-migration.mjs` prüft die eine
  genehmigte Historienübertragung, sieben aktive C-Historien, Idempotenz und
  den Kollisionsfall mit bereits vorhandener alter und neuer Karte.

Die nach den Reviews ergänzten Tests sichern 37 Ablauf-Werkstätten und 19
Begriffszuordnungen, 56 unterschiedliche Transferkarten sowie das Fehlen der
früheren Wiederholungs- und Polsterungssätze. Die aufgedeckten Fachdarstellungen
zu Pronomenfolge, gérondif, `après` plus infinitif passé, Verbmorphologie,
falschen Freunden und belgischen Regionen/Gemeinschaften wurden in Lektion und
Zelltext korrigiert.

## Offene Prüfung

- Fachliche Freigabe durch eine Lehrkraft der Jahrgangsstufe ist offen;
  `publication.json` bleibt deshalb bei Version `0.0`.
- Lehrvideos wurden nach der Paketregel noch nicht ergänzt.
