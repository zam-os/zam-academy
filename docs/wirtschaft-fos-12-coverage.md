# Wirtschaft 12 Fachoberschule: Lehrplan, Umfang und Nachweise

Stand: 13. Dezember 2026. Das Paket umfasst **32 Lektionen** in **8 Lernbereichen** mit **32 interaktiven SVG-Schaubildern**, **19 Live-SVG-Laboren** (57 erreichbare Ziele), **19 zweistufigen Aufgabengeneratoren**, integrierter Formelsammlung sowie **32 Atomen und 96 Karten** in [`cell.json`](../wirtschaft-fos-12/cell.json).

## Offizielle Grundlage

Zwei Fachlehrpläne der Ausbildungsrichtung Wirtschaft (W) an der bayerischen Fachoberschule, am 13.12.2026 direkt von LehrplanPLUS abgerufen (keine Archivfassung). Die SHA-256-Prüfsummen beziehen sich auf die LF-normalisierten Snapshots in [`wirtschaft-fos-12/tests/fixtures/`](../wirtschaft-fos-12/tests/fixtures/) und sind in [`coverage.json`](../wirtschaft-fos-12/coverage.json) festgehalten:

- **Betriebswirtschaftslehre:** [Fachlehrplan BWL 12 (W), gültig ab Schuljahr 2027/28](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/betriebswirtschaftslehre), SHA-256 `59cfccb3…095f5669f4`, vier Lernbereiche (ca. 140 Std.), 20 Kompetenzerwartungen.
- **Volkswirtschaftslehre:** [Fachlehrplan VWL 12 (W), gültig ab Schuljahr 2018/19](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/volkswirtschaftslehre), SHA-256 `d0d54b98…3afe6f70a0fd137e78b5`, vier Lernbereiche (ca. 84 Std.), 12 Kompetenzerwartungen.

**Abgrenzung zu anderen Plänen.** Der neue BWL-12-Plan (gültig ab Schuljahr 2027/28) führt direkt den in `wirtschaft-fos-11` umgesetzten BWL-11-Plan (gültig ab Schuljahr 2026/27) fort (analog zur Entscheidung in `mathematik-fos-12` für die ab 2027/28 gültigen FOS-12-Pläne). Der ältere Fachlehrplan [Betriebswirtschaftslehre/Rechnungswesen 12 (W)](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/bwl-rechnungswesen) (gültig ab 2018/19, mit Marketing in LB 2 statt Personal in LB 4) gilt für auslaufende Kohorten und ist nicht Grundlage dieses Pakets. Für VWL 12 ist kein neuerer Lehrplan veröffentlicht; der Plan ab 2018/19 gilt unverändert weiter. Das erweiternde Wahlpflichtfach [Wirtschaft und Recht 12/13](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/wirtschaft-und-recht) richtet sich an die Ausbildungsrichtungen T, ABU, G und GH (nicht W) und ist kein Teil dieses Pakets.

| Fach | Lernbereich (amtlicher Titel) | Stunden | Erwartungen | Lektionen |
| --- | --- | ---: | ---: | ---: |
| BWL | 1 Jahresabschlussarbeiten durchführen und das Gesamtergebnis eines Unternehmens ermitteln | 44 | 4 | 4 |
| BWL | 2 Entscheidungen mithilfe der Teilkostenrechnung vorbereiten und begründet treffen | 32 | 7 | 7 |
| BWL | 3 Finanzierungs- und Investitionsvorgänge analysieren, liquide Mittel beschaffen und Investitionen tätigen | 32 | 4 | 4 |
| BWL | 4 Personal sach- und personenorientiert führen und zukunftsorientiert entwickeln | 32 | 5 | 5 |
| VWL | 1 Das Wirtschaftswachstum als volkswirtschaftliche Größe beurteilen | 22 | 3 | 3 |
| VWL | 2 Die Einkommens- und Vermögenspolitik als Steuerungsinstrument analysieren und beurteilen | 16 | 3 | 3 |
| VWL | 3 Geldpolitische Instrumente und Maßnahmen beurteilen | 24 | 3 | 3 |
| VWL | 4 Internationale Verflechtungen analysieren und beurteilen | 22 | 3 | 3 |

Die 32 Kompetenzerwartungen stehen wortgleich in `coverage.json`. `wirtschaft-fos-12/scripts/check-curriculum.mjs` prüft beide Snapshots und ihre SHA-256-Hashes (`BWL: 20 rows, 0 not found in the snapshot`; `VWL: 12 rows, 0 not found in the snapshot`) und ist in `scripts/package-ci.json` registriert.

## Was das Paket leistet und was im Unterricht bleibt

- **28 Zeilen (`implemented`)** werden vollständig über Erklärung mit Rechenbeispiel (fiktive Isarwerk AG / Modell-Volkswirtschaft), dreiteiliges interaktives SVG-Schaubild, Schnellcheck, Fallwerkstatt, Live-SVG-Labor (bei 19 Lektionen), Rechenaufgaben auf zwei Niveaus (bei 19 Lektionen) und Begründungsaufgaben abgedeckt.
- **4 Zeilen (`supported`)** verlangen Werkzeuge oder Unterrichtsformen, die eine lokale Web-App nicht ersetzen kann:
  - **BWL 4.2 (`bw4-personalentwicklung`):** Konzeptstruktur, Kompetenzziele und Maßnahmen werden trainiert; das Erstellen und Vortragen eigener Folien mit einer Präsentationssoftware bleibt im Unterricht.
  - **VWL 1.1 (`vw1-konjunktur`):** Konjunkturphasen und Indikatorgruppen werden an fiktiven Quartalsdaten geübt; die Recherche in tagesaktuellen authentischen Quellen (Destatis verlinkt) bleibt im Unterricht.
  - **VWL 3.3 (`vw3-ezb-politik`):** Instrumente, Wirkungskette und Grenzen der EZB werden erarbeitet; die Analyse aktueller journalistischer Originaltexte bleibt im Unterricht.
  - **VWL 4.3 (`vw4-aussenwirtschaftspolitik`):** Instrumente und internationale Organisationen (WTO, IWF, EWWU) werden beurteilt; die quellenbasierte Kursdebatte bleibt im Unterricht.
- Auch für BWL 2.3 und BWL 3.3 ersetzen die Live-SVG-Labore der App nicht die eigene Tabellenkalkulationssoftware im Unterricht. Die App nennt keine aktuellen Wirtschaftsstatistiken aus dem Gedächtnis, sondern verlinkt geprüfte amtliche Quellen (Destatis, Bundesbank, EZB, WTO, Gesetze im Internet, ISB, Europäische Kommission, bpb).

## Fachliche und technische Entscheidungen

- **Prüfungsrelevanz in der ZAM-Zelle:** BWL 12 (W) ist schriftliches Fachabiturprüfungsfach der Ausbildungsrichtung Wirtschaft (`exam_relevant: true`); VWL 12 (W) ist profilbildendes Pflichtfach ohne schriftliche Fachabiturprüfung (`exam_relevant: false`).
- **Keine Buchungssätze:** Wie der BWL-11-Plan ab 2026/27 verlangt auch BWL 12 ab 2027/28 Bewertung, Planung, Investition, Finanzierung und Personal statt Soll/Haben-Buchungen.
- **Rentabilität im bayerischen FOS-Standard:** Die statische Investitionsrentabilität wird als Gesamtkapitalrentabilität der Investition vor Zinsen `(Gewinn + kalk. Zinsen) / Ø Kapital · 100` gerechnet und in Text, Formelsammlung, Rechenhilfe und Labor ausdrücklich ausgewiesen.
- **Geld, Rundung und Konventionen:** Cent-genaue kaufmännische Rundung (`src/wirtschaft.ts`), echtes Minuszeichen U+2212 (`fmt()`), deutsches Dezimalkomma in allen Lektionstexten (per Test geprüft), keine externen Requests oder Abhängigkeiten, keine Lehrervideos.
- **Freie Lerntexte:** Lokale Speicherung im `localStorage` (`wirtschaft_fos12_academy_progress_v1`) mit aufklappbarem Hinweis „Gemeinsam genutztes Konto?“, Hinweis für Eltern/Lehrkräfte und „Fortschritt zurücksetzen“ (löscht Lernstand, Laborziele, Begründungen und Praxisnotiz).

## Bestandsabgleich der alten Karten (`zam-os/zam`)

Eine Prüfung von `zam-os/zam` (`main`, Commit `215ee0dc470436bc38286b52fad5e5f8630db8d4`, 6.12.2026) ergab erneut **keine** `de-by`-Zelle für die Fachoberschule (Wirtschaft, BWL oder VWL). Die vorhandenen `de-by`-Zellen zu BwR (Realschule) sowie Wirtschaft und Recht (Realschule/Gymnasium) binden andere Schularten und werden nicht übernommen. Das Paket enthält daher weder `replaces-de-by.json` noch `retired_items` noch `validate-migration.mjs`; `cell.json` deklariert keine `replaces`. Ob künftig eine Nachbarzelle verknüpft werden soll, entscheidet Thomas.

## Nachweise

Im Paket (`wirtschaft-fos-12/`), am 13.12.2026:

```bash
npm ci && npx tsc --noEmit && npm test && npm run build && npm run package:zip
node scripts/verify-release.mjs
node scripts/check-curriculum.mjs
```

- Typprüfung: 0 Fehler.
- Tests: 4 Testdateien, **91 Tests grün** (darunter 19 Aufgabenfamilien × 2 Stufen × 80 Seeds = 3.040 generierte Aufgaben sowie 19 Live-SVG-Labore × 3 Ziele = 57 erreichbare Ziele bei 0 Zielen im Startzustand).
- Build & Offline-ZIP: `dist/index.html` (einzelne selbstenthaltene HTML-Datei) und `release/ZAM-Academy-Wirtschaft-12-FOS-offline.zip` erzeugt und durch `verify-release.mjs` bestätigt.
- Lehrplanprüfung: `BWL: 20 rows, 0 not found in the snapshot`, `VWL: 12 rows, 0 not found in the snapshot`, beide SHA-256-Hashes identisch zu `coverage.json`.

Am Repository-Stamm mit `zam-core@0.54.0`:

```bash
node --test scripts/*.test.mjs
node scripts/package-version.mjs check origin/main
ZAM_CORE=<file URL> node scripts/validate-cells.mjs wirtschaft-fos-12
ZAM_CORE=<file URL> node wirtschaft-fos-12/scripts/validate-cell.mjs
```

- `validate-cells.mjs`: `ok wirtschaft-fos-12/cell.json zam-academy:wirtschaft-fos-12 2026.12.0 (96 items)` und `ok wirtschaft-fos-12/cell.json curated distractors pass zam-core's choice checks`.
- `validate-cell.mjs`: `ok: 32 atoms / 96 cards installed and verified idempotently.`
- Browserprüfung (`dist/index.html` in Headless Chrome): DOM-Audit über alle **64 Seiten** (32 Lektionen × 2 Niveaus) meldet `64 pages checked, 0 issues` (Titel, SVG-Schaubild, Live-SVG-Labor wo vorhanden, Schnellcheck, Fallwerkstatt, Niveau-Aufgaben, kein `NaN`/`undefined`). Hell- und Dunkel-Screenshots für Balken-, Kurven-, Matrix- und Fluss-Schaubilder sowie Live-Labore (Anschaffung, Break-even, Annuität, Personalportfolio, Verhaltensgitter, Lorenz-Kurve, Devisenmarkt) wurden visuell geprüft und nachgearbeitet (Abstände, Wortumbruch, Kontrast in Hell/Dunkel, ganzzahlige Jahreszahlen).

## Korrekturen aus den Reviews

- **Ausgabe, Auszahlung und Pensionsrückstellung (`bw1-bilanzbewertung` und Karte `wfos12-bw1-bilanzbewertung-rueckstellung-ausgabe`):** Klarstellung, dass die Bildung einer Pensionsrückstellung eine **Ausgabe ohne sofortige Auszahlung** ist (Zugang einer ungewissen Verbindlichkeit mindert das Geldvermögen; erst die spätere Rentenzahlung ist die Auszahlung) und nach § 253 Abs. 1 Satz 2 und Abs. 2 HGB zum **abgezinsten Erfüllungsbetrag** (10-Jahres-Durchschnittszinssatz) bewertet wird.
- **Formelsammlung (`src/formulas.ts`):** Jede Gleichung steht jetzt in einer eigenen Zeile (`formulas: string[]`), sodass der Malpunkt `·` ausschließlich als echtes Multiplikationszeichen erscheint und nicht zwischen getrennten Gleichungen.
- **Lorenz-Labor (`src/labs.ts`):** Hinweis unter der Quintils-Grafik auf das rechnerische Maximum der 5-Quintils-Trapezformel (`0,800 = Max. (5 Quintile)`) präzisiert.
- **Dev-Port nach Merge von PR #352 (`biologie-fos-12` auf 5399):** Auf den nächsten freien Port **`5400`** umgestellt.
- **Amtliche Lernbereich-Titel:** In der Übersichtstabelle oben vollständig ergänzt.

## Offen

- **Lehrkraftprüfung:** Paket startet auf Version `0.0` (`Lehrkraftprüfung offen`); eine Erhöhung auf `1.0` erfolgt erst nach fachlicher Abnahme durch eine Lehrkraft und ausdrückliche Freigabe durch Thomas.
- **Lehrervideos:** Ein neues Paket liefert gemäß Paketstandard zunächst keine Lehrervideos aus.
- **Unterrichtsanteile:** Eigene Tabellenkalkulations- und Präsentationssoftware, tagesaktuelle Quellen-/Presserecherche und Kursdebatten bleiben im Unterricht (siehe `outside_app`).
- **Berufsoberschule (BOS 12):** Ein eigenes BOS-12-Wirtschaftspaket ist nicht Teil dieses PR.
