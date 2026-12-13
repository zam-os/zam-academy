# Wirtschaft 12 Berufsoberschule: Lehrplan, Umfang und Nachweise

Stand: 13. Dezember 2026. Das Paket umfasst **62 Lektionen** in **14 Lernbereichen** mit **62 interaktiven dreiteiligen SVG-Schaubildern**, **31 Live-SVG-Laboren** (93 erreichbare Entdeckerziele), **38 zweistufigen Rechenaufgabengeneratoren**, integrierter Formelsammlung sowie **62 Atomen und 186 Karten** in [`cell.json`](../wirtschaft-bos-12/cell.json).

## Offizielle Grundlage

Zwei Fachlehrpläne der Ausbildungsrichtung Wirtschaft (W) an der bayerischen Berufsoberschule (Jahrgangsstufe 12), am 13.12.2026 direkt von LehrplanPLUS abgerufen (keine Archivfassung). Die SHA-256-Prüfsummen beziehen sich auf die LF-normalisierten Snapshots in [`wirtschaft-bos-12/tests/fixtures/`](../wirtschaft-bos-12/tests/fixtures/) und sind in [`coverage.json`](../wirtschaft-bos-12/coverage.json) festgehalten:

- **Betriebswirtschaftslehre:** [Fachlehrplan BWL 12 BOS (W), gültig ab Schuljahr 2027/28](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/betriebswirtschaftslehre), SHA-256 `d360232d…f2510f50`, sieben Lernbereiche (ca. 168 Std.), 38 Kompetenzerwartungen.
- **Volkswirtschaftslehre:** [Fachlehrplan VWL 12 BOS (W), gültig ab Schuljahr 2018/19](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/volkswirtschaftslehre), SHA-256 `fc98bd65…54069f8f`, sieben Lernbereiche (ca. 84 Std.), 24 Kompetenzerwartungen.

**Abgrenzung zu anderen Plänen.** Der neue BWL-12-Plan der BOS (gültig ab Schuljahr 2027/28) führt die beiden FOS-Stufen (BWL 11 ab 2026/27 und BWL 12 ab 2027/28) für Absolventinnen und Absolventen mit abgeschlossener Berufsausbildung zusammen und strafft den Jahresabschluss in Lernbereich 3 (ohne Buchungssätze und Umsatzsteuer-Einzelbuchungen). Der ältere Fachlehrplan [Betriebswirtschaftslehre/Rechnungswesen 12 BOS (W)](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/bwl-rechnungswesen) (gültig ab 2018/19, acht Lernbereiche mit Marketing statt Personal) gilt für auslaufende Kohorten und ist nicht Grundlage dieses Pakets. Für VWL 12 BOS ist kein neuerer Lehrplan veröffentlicht; der Plan ab 2018/19 gilt unverändert weiter. Das erweiternde Wahlpflichtfach [Wirtschaft und Recht 12/13 BOS](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/wirtschaft-und-recht) richtet sich an die Ausbildungsrichtungen T, ABU und GH (nicht W) und ist kein Teil dieses Pakets.

| Fach | Lernbereich (amtlicher Titel) | Stunden | Erwartungen | Lektionen |
| --- | --- | ---: | ---: | ---: |
| BWL | 1 Sich im Unternehmen orientieren und betriebliche Zielsetzungen analysieren | 10 | 4 | 4 |
| BWL | 2 Material beschaffen | 18 | 5 | 5 |
| BWL | 3 Jahresabschlussarbeiten durchführen und das Gesamtergebnis eines Unternehmens ermitteln | 42 | 6 | 6 |
| BWL | 4 Mithilfe der Vollkostenrechnung Angebotspreise ermitteln, Maschinenkosten berechnen und Abweichungen analysieren | 24 | 7 | 7 |
| BWL | 5 Entscheidungen mithilfe der Teilkostenrechnung vorbereiten und begründet treffen | 26 | 7 | 7 |
| BWL | 6 Finanzierungs- und Investitionsvorgänge analysieren, liquide Mittel beschaffen und Investitionen tätigen | 24 | 4 | 4 |
| BWL | 7 Personal sach- und personenorientiert führen und zukunftsorientiert entwickeln | 24 | 5 | 5 |
| VWL | 1 Grundlagen ökonomischen Denkens und Handelns analysieren und beurteilen | 4 | 4 | 4 |
| VWL | 2 Die Preisbildung bei vollkommenem Wettbewerb analysieren und beurteilen | 12 | 4 | 4 |
| VWL | 3 Die Preisbildung bei unvollkommenem Wettbewerb analysieren und beurteilen | 18 | 4 | 4 |
| VWL | 4 Das Wirtschaftswachstum als volkswirtschaftliche Größe beurteilen | 14 | 3 | 3 |
| VWL | 5 Die Einkommens- und Vermögenspolitik als Steuerungsinstrument analysieren und beurteilen | 10 | 3 | 3 |
| VWL | 6 Geldpolitische Instrumente und Maßnahmen beurteilen | 14 | 3 | 3 |
| VWL | 7 Internationale Verflechtungen analysieren und beurteilen | 12 | 3 | 3 |

Alle 62 Kompetenzerwartungen stehen wortgleich in `coverage.json`. `wirtschaft-bos-12/scripts/check-curriculum.mjs` prüft beide Snapshots und ihre SHA-256-Hashes (`BWL: 38 rows, 0 not found in the snapshot`; `VWL: 24 rows, 0 not found in the snapshot`) und ist in `scripts/package-ci.json` registriert.

## Was das Paket leistet und was im Unterricht bleibt

- **58 Zeilen (`implemented`)** werden über Erklärung mit Rechenbeispiel (fiktive Isarwerk AG / Modell-Volkswirtschaft), dreiteiliges interaktives SVG-Schaubild, Schnellcheck, Fallwerkstatt, Live-SVG-Labor (bei 32 Lektionen aus 31 Labortypen), Rechenaufgaben auf zwei Niveaus (bei 38 Lektionen) und Begründungsaufgaben abgedeckt.
- **4 Zeilen (`supported`)** verlangen Werkzeuge oder Unterrichtsformen, die eine lokale Web-App nicht ersetzen kann:
  - **BWL 7.2 (`bw7-personalentwicklung`):** Konzeptstruktur, Kompetenzziele und Maßnahmen werden trainiert; das Erstellen und Vortragen eigener Folien mit einer Präsentationssoftware bleibt im Unterricht.
  - **VWL 4.1 (`vw4-konjunktur`):** Konjunkturphasen und Indikatorgruppen werden an fiktiven Quartalsdaten geübt; die Recherche in tagesaktuellen authentischen Quellen (Destatis verlinkt) bleibt im Unterricht.
  - **VWL 6.3 (`vw6-ezb-politik`):** Instrumente, Wirkungskette und Grenzen der EZB werden erarbeitet; die Analyse aktueller journalistischer Originaltexte bleibt im Unterricht.
  - **VWL 7.3 (`vw7-aussenwirtschaftspolitik`):** Instrumente und internationale Organisationen (WTO, IWF, EWWU) werden beurteilt; die quellenbasierte Kursdebatte bleibt im Unterricht.
- Auch für BWL 4.7, BWL 5.3 und BWL 6.3 ersetzen die Live-SVG-Labore der App nicht die eigene Tabellenkalkulationssoftware im Unterricht. Alle 29 verlinkten Quellen wurden am 13.12.2026 per `curl` auf HTTP 200 und echten Seitentitel geprüft; die App nennt keine aktuellen Wirtschaftsstatistiken aus dem Gedächtnis.

## Fachliche und technische Entscheidungen

- **Prüfungsrelevanz in der ZAM-Zelle:** BWL 12 (W) ist schriftliches Fachabiturprüfungsfach der Ausbildungsrichtung Wirtschaft an der BOS (`exam_relevant: true`); VWL 12 (W) ist profilbildendes Pflichtfach ohne schriftliche Fachabiturprüfung (`exam_relevant: false`).
- **Keine Buchungssätze:** Der BWL-12-Plan ab 2027/28 prüft Analyse, Bewertung, Kostenrechnung, Investition, Finanzierung und Personal statt Soll/Haben-Buchungssätzen.
- **Rentabilität im bayerischen FOS/BOS-Standard:** Die statische Investitionsrentabilität wird als Gesamtkapitalrentabilität der Investition vor Zinsen `(Gewinn + kalk. Zinsen) / Ø Kapital · 100` gerechnet und in Text, Formelsammlung, Rechenhilfe und Labor ausgewiesen.
- **Geld, Rundung und Konventionen:** Cent-genaue kaufmännische Rundung (`src/wirtschaft.ts`), echtes Minuszeichen U+2212 (`fmt()`), deutsches Dezimalkomma in allen Lektionstexten (per Test geprüft), keine externen Requests oder neuen Abhängigkeiten, keine Lehrervideos.
- **Freie Lerntexte:** Lokale Speicherung im `localStorage` (`wirtschaft_bos12_academy_progress_v1`, Theme-Schlüssel `wirtschaft_bos12_theme`) mit aufklappbarem Hinweis „Gemeinsam genutztes Konto?“, Hinweis für Eltern/Lehrkräfte und „Fortschritt zurücksetzen“ (löscht Lernstand, Laborziele, Begründungen und Praxisnotiz).

## Bestandsabgleich der alten Karten (`zam-os/zam`)

Eine Prüfung von `zam-os/zam` (`main`, am 13.12.2026 über `gh api 'repos/zam-os/zam/git/trees/main?recursive=1'`) ergab **keine** `de-by`-Zelle für Wirtschaft, BWL oder VWL an der Berufsoberschule (oder Fachoberschule). Die einzige BOS-Altzelle im Repository ist `tests/fixtures/curriculum/de-by-bos-10-optik-kvt.json` (Physik Vorklasse/BOS 10). Die vorhandenen `de-by`-Zellen zu BwR (Realschule) sowie Wirtschaft und Recht (Realschule/Gymnasium) binden andere Schularten und werden nicht schulartübergreifend übernommen. Das Paket enthält daher weder `replaces-de-by.json` noch `retired_items` noch `validate-migration.mjs`; `cell.json` deklariert keine `replaces`. Ob künftig eine Nachbarzelle verknüpft werden soll, entscheidet Thomas.

## Nachweise

Im Paket (`wirtschaft-bos-12/`), am 13.12.2026:

```bash
npm ci && npx tsc --noEmit && npm test && npm run build && npm run package:zip
node scripts/verify-release.mjs
node scripts/check-curriculum.mjs
```

- Typprüfung: 0 Fehler.
- Tests: 4 Testdateien, **148 Tests grün** (darunter 38 Aufgabenfamilien × 2 Stufen × 80 Seeds = 6.080 generierte Aufgaben sowie 31 Live-SVG-Labore × 3 Ziele = 93 erreichbare Ziele bei 0 Zielen im Startzustand).
- Build & Offline-ZIP: `dist/index.html` (einzelne selbstenthaltene HTML-Datei) und `release/ZAM-Academy-Wirtschaft-12-BOS-offline.zip` erzeugt und durch `verify-release.mjs` bestätigt.
- Lehrplanprüfung: `BWL: 38 rows, 0 not found in the snapshot`, `VWL: 24 rows, 0 not found in the snapshot`, beide SHA-256-Hashes identisch zu `coverage.json`.

Am Repository-Stamm mit `zam-core@0.54.0`:

```bash
node --test scripts/*.test.mjs
node scripts/package-version.mjs check origin/main
ZAM_CORE=<file URL> node scripts/validate-cells.mjs wirtschaft-bos-12
ZAM_CORE=<file URL> node wirtschaft-bos-12/scripts/validate-cell.mjs
node scripts/build-catalog.mjs <Pfad außerhalb des Repositorys>
```

- `scripts/*.test.mjs`: **89 Tests grün**.
- `package-version.mjs`: `Every changed package raised its version.`
- `validate-cells.mjs`: `ok wirtschaft-bos-12/cell.json zam-academy:wirtschaft-bos-12 2026.12.0 (186 items)` und `ok wirtschaft-bos-12/cell.json curated distractors pass zam-core's choice checks`.
- `validate-cell.mjs`: `ok: 62 atoms / 186 cards installed and verified idempotently.`
- `build-catalog.mjs`: 229 Zellen im Katalog.
- Browserprüfung (`dist/index.html` in Headless Chrome): DOM-Audit über alle **124 Seiten** (62 Lektionen × 2 Niveaus) meldet `124 pages checked, 0 issues` (Titel, SVG-Schaubild, Live-SVG-Labor wo vorhanden, Schnellcheck, Fallwerkstatt, Niveau-Aufgaben, kein `NaN`/`undefined`). Hell- und Dunkel-Screenshots für Fluss-, Balken-, Kurven- und Markt-Schaubilder und Live-SVG-Labore (`bw1-funktionsbereiche`, `bw2-bestellmenge`, `bw3-guv`, `bw4-kalkulation`, `vw2-markt`, `vw3-staatseingriffe`, `vw5-verteilungsmessung`) wurden visuell geprüft; Überlappungen in den Balken-Schaubildern, im Andler-Schaubild und im Markt-Labor-Label wurden im zweiten Durchlauf behoben und per v2-Screenshots bestätigt.

## Korrekturen aus den Reviews

Zwei unabhängige Reviews auf Commit `5268c597` haben fachliche Details und Randfälle in den Generatoren benannt; sämtliche Befunde wurden behoben und durch Regressionstests abgesichert:

- **Prozentfaktor bei Sollgemeinkosten und Lagerhaltungssatz:** `bw4-abweichungen` (Text, Merksatz, Schnellcheck, Musterlösung), die Karte `wbos12-bw4-abweichungen-check`, das Schaubild, die Formelsammlung sowie die Hinweise in `abweichung` (L2) und `bestellmenge` (L2) schreiben nun ausdrücklich `Bezugsgröße · (Zuschlagssatz / 100)` bzw. `(Lagerhaltungssatz / 100)`.
- **Umsatzergebnis vs. Betriebsergebnis (`bw4-erfolg`):** Lektionstext, Merksatz, Rechenbeispiel (Umsatzergebnis 70.000 € bei Normalkosten vs. Betriebsergebnis 66.000 € nach 4.000 € Unterdeckung) und Aufgabe 2 trennen vorkalkuliertes Umsatzergebnis und tatsächliches Betriebsergebnis nun eindeutig.
- **Lagerdauer ohne Zwischenrundungsfalle (`bw2-lagerkennzahlen`, `lager` L1/L2):** Hinweis, Lektion und Formelsammlung führen ausdrücklich `(Ø Lagerbestand · 360) / Jahresverbrauch` (= `360 / ungerundeter Umschlag`).
- **Generator-Härtung (200-Seed-Regressionstest):** `verteilung` L2 zieht streng aufsteigende Quintile (`q1 < q2 < q3 < q4 < q5`); `ergebnisverwendung` L2 wählt Dividenden strikt innerhalb des Bilanzgewinns; `mehrstufigdb` L2 garantiert einen positiven DB II für Produkt A; `kostenvorteile` L2 garantiert den komparativen Vorteil von Land A bei Maschinen / Land B bei Stoff und nennt die 50/50-Ausgangsaufteilung ausdrücklich.
- **Feinschliff & Bidirektionale Lehrplanprüfung:** `vw1-knappheit` Merksatz korrigiert; `bewertungHgb` präzisiert die Begründung im Umlaufvermögen bei `Buchwert < AK`; VWL-Tippfehler und „Mangel (Nachfrageüberhang)“ bereinigt; `bw3-bilanz`-Schaubild auf das Lektionsbeispiel (40 % EK / 60 % Rückstellungen & Verbindlichkeiten) abgestimmt; ungenutzten `bevoelkerungMio = 80`-Default entfernt; `check-curriculum.mjs` prüft jetzt zusätzlich die Rückrichtung (Snapshot → `coverage.json`).

## Offen

- **Lehrkraftprüfung:** Paket startet auf Version `0.0` (`Lehrkraftprüfung offen`); eine Erhöhung auf `1.0` erfolgt erst nach fachlicher Abnahme durch eine Lehrkraft und ausdrückliche Freigabe durch Thomas.
- **Lehrervideos:** Ein neues Paket liefert gemäß Paketstandard zunächst keine Lehrervideos aus.
- **Unterrichtsanteile:** Eigene Tabellenkalkulations- und Präsentationssoftware, tagesaktuelle Quellen-/Presserecherche und Kursdebatten bleiben im Unterricht (siehe `outside_app`).
