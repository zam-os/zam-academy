# Französisch 12 Gymnasium: Curriculums- und Bestandsabgleich

## Amtliche Quellen und Nachbarjahrgang

Am 9. Dezember 2026 wurden drei aktuelle LehrplanPLUS-Seiten direkt abgerufen:

| Track | URL | SHA-256 |
| --- | --- | --- |
| gA, 1.–3. Fremdsprache, 12/13 | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/franzoesisch/grundlegend-1-2-3` | `c8442ff3de73c112606ed38af919327fe3e430b92e2326c873d351abd0b4fcfe` |
| eA, 12/13 | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/franzoesisch/erhoeht` | `3217e3fb921fc9be125d05253ae9611137311ab9a85daa050f8c6de6cb3e8ff8` |
| gA, spät beginnende Fremdsprache, 12 | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/franzoesisch/grundlegend-spaet` | `518152f13df790f2839ea98091ea726af27dcd55c68e233f56e65975b7992914` |

Die Byte-Snapshots liegen unter
`franzoesisch-gymnasium-12/tests/fixtures/`. Als unmittelbares Vorwissen wurde
der F11-Plan 1./2. Fremdsprache mitgeführt:
`d9be36b0ef7ca917376a2888f4e9e8e2121fa71a0c3172a122121f0ab008fefe`.

`coverage.json` bindet 240 wörtlich geprüfte Zeilen: 84 gA, 96 eA und 60 für
die spät beginnende Fremdsprache. Darunter sind 216 Kompetenzerwartungen und
24 ausdrücklich gelistete Themeninhalte. Jeder `competence`-Text wird nach
Whitespace- und Entity-Normalisierung direkt in seinem amtlichen Snapshot
gesucht; `node scripts/check-curriculum.mjs` meldet `240 rows, 0 not found`.

## Abdeckung und Track-Entscheidung

Die drei Fachlehrpläne teilen sich dieselbe App-Hülle, bleiben aber als Tracks
getrennt. Fortschritt zählt nur die Lektionen des gewählten Pfads:

| Track | Lektionen |
| --- | ---: |
| gA 1.–3. Fremdsprache | 54 |
| eA | 54 |
| spät beginnende Fremdsprache | 53 |

Gemeinsam sind 59 Atome, da der F12-Lernpfad gemeinsame Kommunikation,
Sprachreflexion, Interkulturalität, Medienanalyse und Themeninhalte bündelt.
Echte Unterschiede bleiben sichtbar: eA erhält implizite Rezeption,
komplexere Texttransformation und vertiefte Kontextanalyse; die spät
beginnende Fremdsprache erhält eigene vergleichbare Alltagskommunikation,
Pronomen, Imperativ, Hypothesen, Zeiten, Valenz und thematische Grundarbeit.

| Stufe | Schwerpunkte |
| --- | --- |
| 1 | authentisches Verstehen, Gespräche, Diskussion, Schreibprozesse, Mediation |
| 2 | participe présent, Zeiten/Modi, Vergleich, y/en, Imperativ, Bedingungssätze |
| 3 | Wortschatz, Umschreibung, Register, orthographische Regelhaftigkeit, Aussprache |
| 4 | Perspektiven, Distanz/Nähe, Werte, Vorurteile, Menschenrechte, Selbstreflexion |
| 5 | komplexe Analyse, Figuren, Gestaltung, Kreativität, Medien und digitale Hilfen |
| 6 | Sprachsystem, Varietäten, Kompensation, Quellen, Selbstevaluation, Transfer |
| 7 | Gesellschaft, Paris/Regionen, Geschichte, laïcité, Francophonie, Québec, Arbeit/KI, Literatur, Film, Musik und Medien |

Kompetenzen zu realem Hören, Sprechen, Präsentieren, aktueller Recherche,
Rollenspiel, Film- oder Kunstpraxis haben `"status": "supported"` und erklären,
was App und Unterricht jeweils leisten. Die App erhebt keine Stimme und
bewertet keine freien Texte.

## Bestandsabgleich

Der ZAM-Bestand wurde am Commit
`215ee0dc470436bc38286b52fad5e5f8630db8d4` geprüft. Zwei Zellen waren
relevant:

- `de-by:gymnasium-12-franzoesisch-societe-banlieue-immigration-integration`
  mit vier Karten zu La Haine, Banlieues, laïcité und Integrationsmodellen
- `de-by:gymnasium-13-franzoesisch-francophonie-maghreb-quebec-ben-jelloun`
  mit vier Karten zu Négritude, Francophonie, Québec und Tahar Ben Jelloun

Ursprünglich standen alle acht Einträge in `replaces-de-by.json` (A 2 / C 6).
Seit dem 13. Dezember 2026 führt Französisch 13 die Zelle der Jahrgangsstufe 13
(Thomas' Freigabe in zam-os/zam-academy#344; J01 Négritude wechselt dort per
`replaces`, J02 bis J04 bleiben aktiv). Hier stehen nur noch die vier Karten der
Zelle der Jahrgangsstufe 12. **A 2 / C 2**:

- A: Das atomare La-Haine-Leitmotiv und der atomare laïcité-Begriff haben
  identische Frage, Antwort und `fast_check` in `cell.json`.
- C: Die beiden mehrteiligen F12-Karten verändern Inhalte oder übernehmen
  pauschale beziehungsweise zeitabhängige Aussagen.

Thomas (@Josefczak) hat die Zuordnung am 9. Dezember 2026 im Copilot-Chat zu
PR #318 ausdrücklich freigegeben: „Du darfst als Admin mergen. Mapping
freigegeben.“ Deshalb ist die Zuordnung `approved`, `"approved": "2026-12-09"`.
`cell.json` veröffentlicht exakt die zwei `replaces` für J01 und J03; es gibt
kein `retired_items`.

## Artefakte und Prüfungen

`cell.json` ist die einzige Kartenquelle: 59 Atome, 118 Karten und 177 einmal
erzeugte ULIDs; `tests/fixtures/public-contract.json` pinnt alle Identifikatoren.
Die zehn angezeigten Quellen wurden am 9. Dezember 2026 geöffnet; ihre echten
Seitentitel und SHA-256-Werte stehen in `source-checks.json`.

Prüfschritte, die bereits ausgeführt wurden:

- `npx tsc --noEmit && npm test`: TypeScript sauber, 6 Vitest-Dateien mit
  272 Tests grün; die Curriculumsphase meldet 240/240 Zeilen und 0 fehlende.
- `fr12-spaet-y-en` nutzt die Übungsmaschine mit drei gezielt gezogenen
  `y/en`-Aufgaben pro Runde auf zwei Niveaus; zwei fehlerfreie Runden zählen
  zum Abschluss dieser Lektion.
- `npm run package:zip`: 259,85 kB großes Single-File-HTML; die ZIP enthält
  dasselbe HTML, drei Startdateien und bestand den Syntaxcheck.
- `node scripts/verify-browser.mjs`: 295 reale Chromium-Zustände über alle
  59 Lektionen, beide Niveaus sowie Light/Dark und 375 px; Track-Umschaltung,
  Lernlandkarte, Quellen, Reset, kein `NaN`/`undefined`, kein Overflow und
  keine externen Laufzeitanfragen. Pfad, Grammatik, Paris, La Haine und Quellen
  wurden als Screenshots visuell geprüft.
- `node --test scripts/*.test.mjs`: 88 Root-Tests grün; Registry, 59/118-Zahlen,
  Pages, CI, Mapping-Gate und Versionsgate sind gedeckt.
- `node scripts/package-version.mjs check origin/main`: Die neue 0.0-Version
  ist in `publication.json`, `academy.json` und App-Badge konsistent.
- Gegen das CI-gepinnte `zam-core@0.54.0` besteht
  `scripts/validate-cells.mjs` die 118 Karten und sämtliche Kuratorenprüfungen;
  `scripts/validate-cell.mjs` bestätigt 118 frische Karten, Idempotenz und
  unveränderten Recall-Verlauf nach Wiederholungsinstallation.
- `ZAM_CORE=… node scripts/validate-migration.mjs` bewegt beide A-Historien
  mit allen FSRS-Feldern und Reviews, hält die zwei C-Karten aktiv und prüft die
  Alt+Neu-Kollision eines Nutzers mit vollständigem Rollback.

## Offene Prüfung

- Fachliche Freigabe durch eine Lehrkraft der Jahrgangsstufe ist offen;
  `publication.json` bleibt deshalb Version `0.0`.
- Lehrvideos wurden für das neue Paket nicht ergänzt.
