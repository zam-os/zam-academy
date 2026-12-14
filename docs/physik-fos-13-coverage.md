# Physik 13 Fachoberschule: Lehrplan, Umfang und Nachweise

Stand: 14. Dezember 2026. Das Paket umfasst 32 Lektionen in vier Etappen,
32 Atome und 96 Karten. Es folgt dem Fachlehrplan Physik 13 für die
Ausbildungsrichtung **Technik (T)**, gültig ab Schuljahr 2028/29. Die übrigen
Ausbildungsrichtungen haben an der bayerischen Fachoberschule keinen
Fachlehrplan Physik 13; das Paket hat daher genau einen Lernpfad.

## Offizielle Grundlage

Der Fachlehrplan wurde am 14.12.2026 mit dem Browser-User-Agent direkt
abgerufen. Der LF-normalisierte Snapshot steht in
`physik-fos-13/tests/fixtures/curriculum-t.html`; der SHA-256-Wert in
`coverage.json` bezieht sich exakt auf diese Datei.

- Technik: [Fachlehrplan Physik 13 (T), gültig ab 2028/29](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/physik/t_gueltig_ab_28_29), SHA-256 `c40a73d4106452b24aa8b33798f0b002da6b4cfb1ec9063df14e99137add2fb8`

| Ausbildungsrichtung | Lernbereich | Stunden | Erwartungen | Lektionen |
| --- | --- | ---: | ---: | ---: |
| T | 1 Geladene mikroskopische Teilchen in elektrischen und magnetischen Feldern | 20 | 4 | 6 |
| T | 2 Elektromagnetische Schwingungen und Wellen | 45 | 8 | 9 |
| T | 3 Quanten- und Atomphysik | 55 | 9 | 11 |
| T | 4 Kernphysik | 20 | 5 | 6 |
| **Summe** | | **140** | **26** | **32** |

`coverage.json` enthält 26 Zeilen, alle für Technik, mit den Ankern 365863,
365866, 365867 und 365868. `scripts/check-curriculum.mjs` normalisiert den
sichtbaren Text des Snapshots (Dialoge und Formelbilder eingeschlossen) und
meldet „26 rows, 0 not found“; der Snapshot-Hash stimmt. Die
Kompetenzerwartungen stehen wortgleich in der Matrix.

**Abgrenzung zum bisherigen Plan.** Für die Jahrgänge bis 2027/28 gilt noch
der 2019/20 in Kraft getretene Fachlehrplan Physik 13 (T). Wie bei
Mathematik 13 (gültig ab 2028/29) folgt dieses Paket dem neuen, am 14.12.2026
veröffentlichten Nachfolgeplan. Der neue Plan ersetzt unter anderem die
Rückkopplung und gekoppelte Schwingkreise durch eine stärkere Betonung der
Quanten- und Atomphysik: Schrödingergleichung, eindimensionaler Potenzialtopf,
Pauli-Prinzip, digitale Potenzialsimulation, Röntgenspektren mit Moseley-Gesetz
und Kristallmethoden. Der alte Plan und der neue Plan 12 (gültig ab
2027/28, siehe `docs/physik-fos-12-coverage.md`) sind nicht Grundlage dieses
Pakets.

## Abdeckung und Grenzen

- **22 Zeilen** haben den Status `implemented`: Erklärung, Modelllabor und
  Aufgaben decken die Erwartung ab.
- **4 Zeilen** haben den Status `supported`, weil sie ausdrücklich eigene
  Experimente oder Messreihen verlangen:
  - LB 2 Nr. 5 (Interferenz mit Dipolstrahlung, experimentelle
    Wellenlängenbestimmung): quantitative Betrachtungen, Maxima/Minima und
    Rechenaufgaben sind im Paket; das reale Dipol-Interferenzexperiment bleibt
    im Unterricht.
  - LB 3 Nr. 3 (Auswertung der Elektronenbeugungsröhre): Bragg-Bedingung,
    De-Broglie-Beziehung und Auswertung von Ringradien werden an Modell- und
    Beispieldaten geübt; Aufbau und Messung an der Röhre bleiben im Unterricht.
  - LB 3 Nr. 4 (Fotoeffekt-Daten, Austrittsarbeit, Grenzfrequenz, h sowie
    Compton- und Paarbildungsbilanz): Zusammenhang und Bilanz werden erklärt
    und mit Modellwerten berechnet; die eigene Messreihe am Fotoeffekt bleibt
    im Unterricht.
  - LB 4 Nr. 5 (Abkling- und Abschirmvorgänge): exponentielle Kurven,
    Halbwertszeit und Halbwertsdicke werden an Modell- und Beispieldaten
    ausgewertet; die eigene Messreihe mit Zählrohr und Absorberplatten bleibt
    im Unterricht.
- Reale Schülerexperimente, Präsentationen und Diskussionen werden nicht als
  App-Leistung behauptet. Das Versuchsnotizbuch unterstützt Planung und
  Protokollierung; die fachliche Bewertung geschieht im Unterricht.
- **Qualitativ bleibt qualitativ.** Die Dämpfung des realen Schwingkreises
  (LB 2 Nr. 1), das Feldlinienbild des Dipols (LB 2 Nr. 3), der Tunneleffekt
  beim α-Zerfall (LB 4 Nr. 2) und die Beugung am Einfachspalt werden
  qualitativ behandelt. Der Compton-Effekt erscheint mit Energie- und
  Impulsbilanz, die Paarbildung mit der Energiebilanz ab 1,022 MeV.
- Das Paket enthält keine Lehrervideos.

## Fachliche Entscheidungen

**Ein Lernpfad.** Physik 13 gibt es nur in Technik (T). Die App zeigt keinen
Ausbildungswahlschalter; jede Lektion trägt `stages: { "T": … }` und jede
Zelle bindet `school_type: "fos"`, `grade: 13`, `track: "T"` und
`exam_relevant: true` (Physik ist in Technik schriftliches Prüfungsfach). Die
vier Etappen entsprechen den vier Lernbereichen.

**Voraussetzungen.** FOS 11 (Bewegung, Newton'sche Gesetze, Energie) und FOS
12 Technik (Kreisbewegung, mechanische Wellen, elektrische und magnetische
Felder, Induktion) liefern die Grundlagen. Das Paket knüpft daran an:
Beschleunigung im Feld, Lorentzkraft und Kreisbahn, Schwingkreis und Thomson-
Gleichung, Interferenz am Doppelspalt, Energiebilanz und Exponentialgesetze.
Inhalte aus Gymnasium 13 (etwa relativistische Quantenfeldtheorie,
Kernmodelle außerhalb des eindimensionalen Potenzialtopfs oder
Quantentechnologie) liegen außerhalb des FOS-Plans und fehlen bewusst.

**Laborfamilien.** Alle 32 Lektionen besitzen ein veränderbares Modelllabor
mit zwei Vergleichssituationen. Die Labore zeigen unter anderem
Geschwindigkeit gegen Spannung, Bahnradius gegen Flussdichte,
Filtergeschwindigkeit, Massenspektrum, Lorentzfaktor, Schwingkreis- und
Energieverläufe, Dipol-Strom- und Spannungsverteilung, Abstrahlungslänge,
Interferenzkontrast, Polarisationsintensität, Gitter- und Spektralwinkel,
Ereignisakkumulation am Doppelspalt, Welcher-Weg-Kontrast,
Elektronenbeugungsringe, Fotoeffekt-Schwellen, Compton-Verschiebung,
Anregungsschwelle, Wasserstoffserie, Wellenfunktionen im Potenzialtopf,
Besetzung von Mehrelektronenniveaus, Potenzialvergleich, Röntgenspektrum,
Bindungsenergiekurve, Strahlungsabsorption, Q-Wert, Kernspektren,
Zerfallskurve und Abschirmkurve. Jedes Labor beginnt mit keinem erfüllten
Ziel; die Tests öffnen beide Vergleichssituationen und belegen, dass jede
Zielsignatur erreichbar ist. Die Rastertests prüfen jeden Regler- oder
Auswahlwert auf endliche Zeichnung und endliche Anzeigen.

**Rechenaufgaben.** 26 Lektions-IDs besitzen je zwei Generatoren mit eigener
Level-1- und Level-2-Logik; sechs Lektionen bleiben ohne Rechengenerator, weil
sie qualitativ oder experimentell angelegt sind (`ew-daempfung`, `ew-dipol`,
`ew-lichtwelle`, `qa-welcher-weg`, `qa-potenziale`, `kp-radioaktivitaet`).
Level 1 ist geführt mit Formelhilfe und Werten, Level 2 wechselt in
Sachkontext, Umkehraufgabe, Einheitenwechsel oder Parameteränderung. Jeder
Generator wird mit 80 Startwerten pro Level geprüft; die Antworten werden mit
Dezimalkomma und Dezimalpunkt akzeptiert. Die sechs Lektionen ohne Generator
haben weiterhin je zwei Schreibaufgaben auf zwei Niveaus.

## Quellen

`src/curriculum/sources.ts` nennt die vier Lehrplan-Anker des Snapshots sowie
31 deutschsprachige Wikipedia-Seiten zu den Fachbegriffen. Am 14.12.2026 wurden
alle 31 Wikipedia-Adressen mit `curl -sL -A "Mozilla/5.0"` abgerufen; jede
lieferte Status 200, und die gespeicherten Titel stimmen mit den Labels in
der App überein (Beispiele: „Lorentzkraft – Wikipedia“, „Massenspektrometrie –
Wikipedia“, „Schrödinger-Gleichung – Wikipedia“, „Rydberg-Formel – Wikipedia“,
„Abschirmung (Strahlung) – Wikipedia“). LEIFIphysik beantwortet automatische
Abrufe mit 403 und ist nicht verlinkt. Die App lädt externe Seiten erst beim
Klick auf den Link; zur Laufzeit gibt es keine externen Anfragen.

## ZAM und Bestandsabgleich

Die 32 Atome enthalten je drei Karten: zwei schnelle Abrufe (`tier1_fast`,
davon 17 Formelkarten mit `concept_segments` in TeX und deutscher Sprechform)
und eine Transferkarte (`tier2_synthesis`) mit `sample_solution`. Jede Karte
verweist auf ihre Lektion `https://academy.zam-os.org/physik-fos-13/#lesson=<id>`.
Atom- und Karten-IDs sind einmal erzeugte Crockford-Base32-ULIDs; die
Voraussetzungskette verbindet nur auf frühere Atome. Karten und Atome
erscheinen ausschließlich in `cell.json`.

Eine Suche nach „Fachoberschule“, `"fos"` und `school_type: "fos"` in allen
268 vorhandenen `*/tests/fixtures/de-by-*.json`-Schnappschüssen ergab keine
Treffer. Deshalb gibt es keine Altkarten, `replaces`, `retired_items`,
`replaces-de-by.json` oder `validate-migration.mjs`. Eine spätere Zuordnung zu
einer Nachbarzelle braucht Thomas' ausdrückliche Freigabe.

## Nachweise

Im Paket wurden am 14.12.2026 geprüft:

```bash
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/check-curriculum.mjs
node scripts/verify-release.mjs
ZAM_CORE=<file URL> node scripts/validate-cell.mjs
ZAM_CORE=<file URL> node scripts/validate-cells.mjs physik-fos-13
node scripts/run-package-checks.mjs app physik-fos-13
node scripts/run-package-checks.mjs cells '["physik-fos-13"]'
node --test scripts/*.test.mjs
node scripts/package-version.mjs check origin/main
node scripts/build-catalog.mjs /tmp/zam-academy-pfos13-catalog.json
```

Ergebnisse:

- Typprüfung ohne Befund; **96 Tests grün** (32 Modelllabore mit Raster- und
  Zielprüfungen, 26 Aufgabengeneratoren mit je 80 Startwerten pro Level,
  Vertragstests für Lektionen, Coverage, Quellen und Zelle).
- **26 wortgleiche Kompetenzerwartungen, 0 fehlend**, Snapshot-Hash
  `c40a73d4…37add2fb8` bestätigt.
- `validate-cells.mjs` und `validate-cell.mjs` melden **32 Atome und 96 Karten**;
  jede Karte wird eingeschrieben, die zweite Installation ändert nichts, alle
  Karten verweisen auf ihre Lektion, keine Ersetzungen oder Stilllegungen.
- Beide Paketprüfungen (`app` und `cells`) laufen grün; die Root-Suite hat
  **89/89 Tests** bestanden; `package-version.mjs` meldet „Every changed
  package raised its version.“; der Katalog enthält 238 Zellen.
- `dist/index.html` hat 287,29 kB (gzip 86,71 kB); das Offline-ZIP
  `ZAM-Academy-Physik-13-FOS-offline.zip` enthält dieselbe Einzeldatei und
  `verify-release.mjs` bestätigt den Abschluss.

**Gebaute App.** Headless Chrome hat alle 32 Lektionen auf Level 1 und 2
(64 Seiten) mit `--dump-dom` geprüft: Jede Seite enthält den erwarteten
Lektionstitel, die Aufgabenstellung des Levels, das Modell-SVG, Schnellcheck,
Werkstatt und die passende Rechen- oder Schreibaufgabe; `NaN`, `undefined`,
`Infinity` und doppelt codierte Entities fehlen im gerenderten `<main>`.
Lernpfad, Formelsammlung, Versuchsnotizbuch und Lektionen (`ef-beschleunigen`
hell, `qa-roentgen` dunkel) wurden zusätzlich als Bildschirmfotos geprüft:
Überschriften, Diagramme, Regler, Aufgaben und Navigation sind in beiden
Farbschemata sichtbar; die vier Etappen tragen ihre eigenen Akzentfarben.

## Offen

- Kein Lehrer und keine Lehrerin hat die Inhalte geprüft; Version 0.0 zeigt
  die offene Lehrkraftprüfung.
- Das Paket folgt dem Plan gültig ab 2028/29. Für einen Einsatz in den
  Schuljahren bis 2027/28 wäre der alte Plan (2019/20) mit seinen
  zusätzlichen Inhalten zu prüfen.
- Die vier `supported`-Zeilen mit eigenem Experimentanteil werden erst im
  Unterricht vollständig erreicht; das Paket behauptet keine Durchführung.
- Eine Zuordnung von Nachbarzellen (etwa künftiger BOS-13- oder alter
  `de-by`-Karten) ist nicht Teil dieses Pakets und wäre Thomas zur Entscheidung
  vorzulegen.
