# Physik 13 Fachoberschule: Lehrpläne, Umfang und Nachweise

Stand: 14. Dezember 2026. Das Paket unterstützt **beide Fachlehrpläne** für
Physik 13 an der bayerischen Fachoberschule in der Ausbildungsrichtung
**Technik (T)** und lässt sie in der App umschalten:

- **Lehrplan bis 2027/28** (gültig ab 2019/20, Standard): 41 Lektionen,
  29 Kompetenzerwartungen, 140 Stunden.
- **Lehrplan ab 2028/29**: 32 Lektionen, 26 Kompetenzerwartungen, 140 Stunden.

Insgesamt enthält das Paket **41 Lektionen**, **41 Atome** und **123 Karten**.
32 Lektionen sind beiden Lehrplänen gemeinsam; 9 Lektionen sind nur im alten
Lehrplan enthalten. Die anderen Ausbildungsrichtungen haben keinen
Fachlehrplan Physik 13.

## Offizielle Grundlage

Beide Fachlehrpläne wurden am 14.12.2026 mit dem Browser-User-Agent direkt
abgerufen. Die LF-normalisierten Snapshots stehen in `physik-fos-13/tests/fixtures/`;
die SHA-256-Werte in `coverage.json` beziehen sich exakt auf diese Dateien.

- **Alt:** [Fachlehrplan Physik 13 (T), gültig ab 2019/20](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/physik/t), Snapshot `curriculum-t-2019.html`, SHA-256 `644fc2965efa9c423ef6ff47011373c29bf6bf2fb3c3412a75ecdc6b7895e3ab`.
- **Neu:** [Fachlehrplan Physik 13 (T), gültig ab 2028/29](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/physik/t_gueltig_ab_28_29), Snapshot `curriculum-t.html`, SHA-256 `c40a73d4106452b24aa8b33798f0b002da6b4cfb1ec9063df14e99137add2fb8`.

### Lehrplan bis 2027/28 (gültig ab 2019/20)

| Lernbereich | Stunden | Erwartungen | Lektionen |
| --- | ---: | ---: | ---: |
| 1 Geladene Teilchen in elektrischen und magnetischen Feldern | 20 | 3 | 8 |
| 2 Elektromagnetische Schwingungen und Wellen | 40 | 11 | 13 |
| 3 Quanten- und Atomphysik | 55 | 8 | 12 |
| 4 Kernphysik | 25 | 7 | 8 |
| **Summe** | **140** | **29** | **41** |

### Lehrplan ab 2028/29

| Lernbereich | Stunden | Erwartungen | Lektionen |
| --- | ---: | ---: | ---: |
| 1 Geladene mikroskopische Teilchen in elektrischen und magnetischen Feldern | 20 | 4 | 6 |
| 2 Elektromagnetische Schwingungen und Wellen | 45 | 8 | 9 |
| 3 Quanten- und Atomphysik | 55 | 9 | 11 |
| 4 Kernphysik | 20 | 5 | 6 |
| **Summe** | **140** | **26** | **32** |

`coverage.json` enthält 55 Zeilen (29 alt, 26 neu) und 8 Bereiche. Die Anker
sind alt 125484, 125457, 125482, 125495 und neu 365863, 365866, 365867,
365868. `scripts/check-curriculum.mjs` normalisiert den sichtbaren Text beider
Snapshots und meldet „alt: 29 rows, 0 not found“, „neu: 26 rows, 0 not found“;
beide SHA-256-Werte stimmen. Die Kompetenzerwartungen stehen wortgleich in der
Matrix.

## Wie unterschiedlich sind die Lehrpläne?

Die beiden Pläne sind **nicht völlig verschieden, aber deutlich verschieden**.
Vier Lernbereiche, viele Grundbegriffe und 32 Lektionen sind gemeinsam; der
alte Plan hat 3 Kompetenzerwartungen mehr (29 statt 26), andere Stundengewichte
(LB 2: 40 statt 45 Stunden, LB 4: 25 statt 20 Stunden) und neun zusätzliche
Lektionen. Die wesentlichen Unterschiede:

- **Lernbereich 1 (20 Stunden):** Der alte Plan betont Millikan-Versuch,
  Ladungsquantelung, Elementarladung, Fadenstrahlrohr und die Bedeutung von
  Großanlagen wie CERN einschließlich gesellschaftspolitischer Bewertung
  (`ef-ladung`, `ef-forschung`). Der neue Plan formuliert stattdessen die
  Modellierung der elektrischen Beschleunigung und die Herleitung der
  Lorentzkraft aus der Leiterkraft stärker als eigene Erwartungen; Bucherer
  und relativistische Effekte sind in beiden Plänen enthalten.
- **Lernbereich 2 (alt 40, neu 45 Stunden):** Der alte Plan hat 11 statt 8
  Erwartungen. Zusätzlich verlangt er Rückkopplung nach Alexander Meißner zur
  Erzeugung ungedämpfter Schwingungen, induktiv gekoppelte Schwingkreise und
  drahtlose Energieübertragung, die Bewertung von Risiken und Schutzmaßnahmen
  nichtionisierender Strahlung sowie selbständig geplante Interferenzexperimente
  zur Bestimmung von Gitterkonstanten periodischer Strukturen (z. B. optische
  Datenträger). Dafür wurden `ew-rueckkopplung`, `ew-gekoppelt`, `ew-strahlung`
  und `ew-anwendung` ergänzt. Der neue Plan betont Gang- und Phasenunterschied
  sowie die Hauptmaxima am Gitter und lässt die genannten Anwendungen weg.
- **Lernbereich 3 (55 Stunden in beiden Plänen):** Der alte Plan nennt die
  Heisenbergsche Unbestimmtheitsrelation für Ort und Impuls, Fullerene als
  schwere Quantenobjekte sowie zwei- und dreidimensionale Potenzialtöpfe
  (`qa-mehrdimensional`) und die Auswertung von Computerprogrammen. Der neue
  Plan teilt das Pauli-Prinzip und die Absorptions-/Emissionslinien der
  Mehrelektronensysteme deutlicher ab, ergänzt die digitale Erkundung weiterer
  eindimensionaler Potenziale und des Wasserstoffs im Vergleich zur
  Serienformel und nennt bei Röntgenstrahlung ausdrücklich Ein- und
  Drehkristallmethode.
- **Lernbereich 4 (alt 25, neu 20 Stunden):** Der alte Plan hat 7 statt 5
  Erwartungen. Zusätzlich verlangt er relativistische Energien für
  Streuexperimente zur Auflösung subatomarer Strukturen (insbesondere
  Rutherford-Streuung; `kp-streuung`), die Umwandlung von Quarks beim
  β-Zerfall sowie die Bewertung biologischer Strahlenwirkung, von
  Dosisgrößen, Messgeräten, nuklearmedizinischen Verfahren und
  Strahlenschutzmaßnahmen (`kp-strahlenschutz`). Der neue Plan konzentriert
  sich auf Kernkraft/Bindungsenergie, Kernumwandlungen, Kernreaktionen,
  Zerfallsspektren und Abkling-/Abschirmvorgänge; beide Pläne enthalten
  Kernspaltung, Kernfusion, Tunneleffekt, Halbwertszeit und Halbwertsdicke.

Die App macht den Unterschied sichtbar: Im Lernpfad wählt man oben zwischen
„Bis 2027/28 (gültig ab 2019/20)“ und „Ab 2028/29“. Der
alte Plan ist Standard, weil er aktuell in der Schule gilt. Beim Umschalten
bleibt der Fortschritt erhalten; die Lektionenzahl, die Formelsammlung, die
Quellen des Lernbereichs und der Fußzeilen-Lehrplanlink passen sich an.
32 Lektionen erscheinen in beiden Plänen, 9 weitere nur im alten Plan.

## Abdeckung und Grenzen

**Alter Lehrplan (29 Zeilen): 21 `implemented`, 8 `supported`.** `supported`
sind:
- LB 1 Nr. 3 (`ef-forschung`): CERN, Grundlagenforschung und
  gesellschaftspolitische Kritik werden mit Material und Bewertungsaufgaben
  behandelt; die eigene Recherche in vorgegebenen Quellen und die Diskussion
  bleiben im Unterricht.
- LB 2 Nr. 5 (`ew-dipol`): Grundschwingung, räumliche Verteilung und
  Phasenlage werden erklärt; die qualitativen Feldlinienbilder des elektrischen
  und magnetischen Nahfelds zu mehreren Zeitpunkten bleiben als Skizzenaufgabe
  im Unterricht.
- LB 2 Nr. 7 (`ew-dipol-interferenz`, `ew-lichtwelle`): quantitative
  Interferenz, stehende Welle durch Reflexion und Ausbreitungsgeschwindigkeit
  in Materie sind im Paket; die experimentelle Wellenlängenbestimmung mit
  Dipolstrahlung bleibt im Unterricht.
- LB 2 Nr. 10 (`ew-spektren`): Methoden der Spektralzerlegung, Vergleich der
  Lichtquellen und Wellenlängenberechnungen sind im Paket; die eigene
  experimentelle Spektralanalyse bleibt im Unterricht.
- LB 2 Nr. 11 (`ew-gitter`, `ew-anwendung`): Planung, Auswertung und
  technische Bewertung von Gitterkonstanten periodischer Strukturen sind im
  Paket; das selbständig durchgeführte Interferenzexperiment bleibt im
  Unterricht.
- LB 3 Nr. 3 (`qa-elektronenbeugung`): Auswertung von Beugungsringen,
  Bragg-Bedingung, De-Broglie-Gleichung und Fullerene werden an Modell- und
  Beispieldaten bearbeitet; die Messung an der realen Röhre bleibt im
  Unterricht.
- LB 3 Nr. 4 (`qa-fotoeffekt`, `qa-compton`): Fotoeffekt, Austrittsarbeit,
  Grenzfrequenz, h und Wechselwirkungen mit Materie werden erklärt und mit
  Modellwerten berechnet; die eigene Messreihe bleibt im Unterricht.
- LB 4 Nr. 6 (`kp-zerfallsgesetz`, `kp-abschirmung`): Abkling- und
  Abschirmkurven, Halbwertszeit, Halbwertsdicke und technische Anwendungen
  werden an Modell- und Beispieldaten ausgewertet; die eigene Messreihe bleibt
  im Unterricht.

**Neuer Lehrplan (26 Zeilen): 20 `implemented`, 6 `supported`.** `supported`
sind LB 2 Nr. 3 (`ew-dipol`, Feldlinienbilder), LB 2 Nr. 5
(`ew-dipol-interferenz`, reale Wellenlängenmessung), LB 3 Nr. 3
(`qa-elektronenbeugung`, reale Röhre), LB 3 Nr. 4 (`qa-fotoeffekt`,
`qa-compton`, eigene Messreihe), LB 3 Nr. 8 (`qa-potenziale`, räumliche
Wellenfunktionen weiterer Potenziale und numerische Wasserstoffniveaus in
einer externen Simulation) und LB 4 Nr. 5 (`kp-zerfallsgesetz`,
`kp-abschirmung`, eigene Messreihe).

- Reale Schülerexperimente, Präsentationen und Diskussionen werden nicht als
  App-Leistung behauptet. Das Versuchsnotizbuch unterstützt Planung und
  Protokollierung; die fachliche Bewertung geschieht im Unterricht.
- **Qualitativ bleibt qualitativ.** Die Dämpfung des realen Schwingkreises,
  die Feldlinienbilder des Dipols, der Tunneleffekt beim α-Zerfall und die
  Beugung am Einfachspalt werden qualitativ behandelt. Der Compton-Effekt
  erscheint mit Energie- und Impulsbilanz, die Paarbildung mit der
  Energiebilanz ab 1,022 MeV.
- Das Paket enthält keine Lehrervideos.

## Fachliche Entscheidungen

**Ein Lernpfad, zwei Lehrpläne.** Physik 13 gibt es nur in Technik (T). Jede
Lektion trägt `stages: { "T": … }`; Lektionen mit `plans: ["alt"]` gehören nur
zum alten Lehrplan, alle übrigen zu beiden. Die Zelle bindet jede Lektion mit
`school_type: "fos"`, `grade: 13`, `track: "T"` und `exam_relevant: true`;
die beiden Lehrpläne werden in `coverage.json` getrennt geführt.

**Voraussetzungen.** FOS 11 (Bewegung, Newton'sche Gesetze, Energie) und FOS
12 Technik (Kreisbewegung, mechanische Wellen, elektromagnetische Felder,
Induktion) liefern die Grundlagen. Der alte Lehrplan führt zusätzlich zu
Millikan, Rückkopplung, gekoppelten Kreisen, nichtionisierender Strahlung,
mehrdimensionalen Töpfen, Streuexperimenten und Strahlenschutz. Inhalte aus
Gymnasium 13 außerhalb der FOS-Pläne fehlen bewusst.

**Laborfamilien.** Alle 41 Lektionen besitzen ein veränderbares Modelllabor mit
zwei Vergleichssituationen. Neu für den alten Lehrplan sind unter anderem
Millikan-Ladungsstufen, Auflösungswellenlänge, Rückkopplungs-Amplituden,
Resonanzkurve und Phase gekoppelter Kreise, Intensitätsabfall einer Quelle,
CD-Beugungsspurbreite, Würfel-Niveaus und Entartung, Elektronenstreuwellenlänge
sowie Gamma-/Alpha-Äquivalentdosis. Jedes Labor beginnt mit keinem erfüllten
Ziel; die Tests öffnen beide Vergleichssituationen und prüfen jeden Regler-
oder Auswahlwert auf endliche Zeichnung und Anzeigen.

**Rechenaufgaben.** 30 Lektions-IDs besitzen je zwei Generatoren mit eigener
Level-1- und Level-2-Logik (26 im neuen, 30 im alten Lehrplan); elf Lektionen
bleiben ohne Rechengenerator, weil sie qualitativ oder experimentell angelegt
sind (`ew-daempfung`, `ew-dipol`, `ew-lichtwelle`, `qa-welcher-weg`,
`qa-potenziale`, `qa-mehrdimensional`, `kp-radioaktivitaet`, `ef-forschung`,
`ew-rueckkopplung`, `ew-gekoppelt`, `ew-strahlung`). Der quantitative Umgang mit
dem eindimensionalen Potenzialtopf einschließlich Normierung und
Wahrscheinlichkeitsintegration über ein Intervall liegt in `qa-potenzialtopf`;
`qa-mehrdimensional` bleibt qualitativ. Jeder Generator wird mit 80 Startwerten
pro Level geprüft, jede Level-2-Einheit wird über eine Einheitenprüfung mit der
Aufgabenstellung abgeglichen; Dezimalkomma und Dezimalpunkt werden akzeptiert.

## Quellen

`src/curriculum/sources.ts` nennt die vier Lehrplan-Anker des alten und die
vier des neuen Plans sowie 47 deutschsprachige Wikipedia-Seiten zu den
Fachbegriffen. Am 14.12.2026 wurden alle 47 Wikipedia-Adressen mit
`curl -sL -A "Mozilla/5.0"` abgerufen; jede lieferte Status 200, keine ist eine
Begriffsklärung, und die gespeicherten Titel stimmen mit den Labels in der App
überein (unter anderem „Lorentzkraft – Wikipedia“, „Massenspektrometrie –
Wikipedia“, „Schrödinger-Gleichung – Wikipedia“, „Rydberg-Formel – Wikipedia“,
„Abschirmung (Strahlung) – Wikipedia“, „Millikan-Versuch – Wikipedia“,
„Starke Wechselwirkung – Wikipedia“, „Paarbildung (Physik) – Wikipedia“,
„Nichtionisierende Strahlung – Wikipedia“ und „Rutherford-Streuung –
Wikipedia“). LEIFIphysik beantwortet automatische Abrufe mit 403 und ist nicht
verlinkt. Die App lädt externe Seiten erst beim Klick auf den Link; zur
Laufzeit gibt es keine externen Anfragen.

## ZAM und Bestandsabgleich

Die 41 Atome enthalten je drei Karten (123 Karten): zwei schnelle Abrufe
(`tier1_fast`, davon 21 Formelkarten mit `concept_segments` in TeX und
deutscher Sprechform) und eine Transferkarte (`tier2_synthesis`) mit
`sample_solution`. Jede Karte verweist auf ihre Lektion
`https://academy.zam-os.org/physik-fos-13/#lesson=<id>`. Atom- und Karten-IDs
sind einmal erzeugte Crockford-Base32-ULIDs; die Voraussetzungskette verbindet
nur auf frühere Atome. Karten und Atome erscheinen ausschließlich in
`cell.json`.

Eine Suche nach „Fachoberschule“, `"fos"` und `school_type: "fos"` in allen
268 vorhandenen `*/tests/fixtures/de-by-*.json`-Schnappschüssen ergab keine
Treffer. Dieser Befund allein belegt keinen fehlenden Themenbezug, weil die
alten `de-by`-Zellen Gymnasium, Realschule und Mittelschule betreffen.
Maßgeblich ist die Themenüberlappung mit den Nachbarzellen:

| Alte Zelle in `de-by` | Berührte Lektionen | `replaces` aus |
| --- | --- | --- |
| `de-by:gymnasium-11-physik-magnetfeld-lorentz-massenspektrometer-zyklotron` | `ef-lorentz`, `ef-massenspektrometer`, `ef-beschleuniger` | `physik-gymnasium-12` (2 von 4 Items) |
| `de-by:gymnasium-11-physik-induktion-schwingkreis-wechselstrom` | `ew-schwingkreis`, `ew-energie` | `physik-gymnasium-12` (1 von 4 Items) |
| `de-by:gymnasium-12-physik-atomphysik-bohrsches-atommodell-linien-spektren-kernspaltung` | `qa-wasserstoff`, `ew-spektren`, `kp-kernreaktionen` | `physik-gymnasium-13` (2 von 4 Items) |
| `de-by:gymnasium-12-physik-quantenphysik-lichtelektrischer-effekt-de-broglie-heisenberg` | `qa-fotoeffekt`, `qa-elektronenbeugung`, `qa-welcher-weg` | `physik-gymnasium-13` (2 von 4 Items) |
| `de-by:gymnasium-10-physik-kernphysik-radioaktivitaet-zerfallsgesetz` | `kp-radioaktivitaet`, `kp-zerfallsgesetz` | `physik-gymnasium-10` (2 von 4 Items) |
| `de-by:realschule-10-physik-kernphysik-strahlung` | `kp-*` | `physik-realschule-10` (3 von 8 Items) |
| `de-by:gymnasium-13-physik-relativitaetstheorie-zeitdilatation-laengenkontraktion-e-mc2` | `ef-bucherer` (Ruheenergie, Masse) | `physik-gymnasium-11` (1 von 4 Items) |

Die bereits vergebenen Historien liegen damit bei den Gymnasium- bzw.
Realschule-Paketen; eine erneute Beanspruchung derselben Altkarten durch
dieses Paket wäre nach der Regel „keine Karte wird von zwei Paketen gemappt“
ausgeschlossen. Deshalb enthält das Paket derzeit weder `replaces` noch
`retired_items`, kein `replaces-de-by.json` und kein `validate-migration.mjs`.

**Offene Frage an Thomas (Regel 6).** Mehrere der genannten Zellen sind nur
teilweise zugeordnet; ihre übrigen Items haben keinen `replaces`-Verweis.
Gehören eine dieser Nachbarzellen oder ihre nicht vergebenen Restitems in die
Zuständigkeit dieses Pakets, oder bleiben sie vollständig bei den
Gymnasium-/Realschule-Paketen? Ein Ja/Nein je Zeile genügt. Das Ergebnis wird
nach seiner Entscheidung hier festgehalten und, falls zutreffend, in einer
späteren Mapping-Freigabe umgesetzt; die Freigabe kann nur Thomas erteilen.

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

- Typprüfung ohne Befund; **120 Tests grün** (41 Modelllabore mit Raster- und
  Zielprüfungen, 30 Aufgabengeneratoren mit je 80 Startwerten pro Level und
  einer Einheitenprüfung für Level 2, Planstandard und Planwechsel in der
  Speicherung, Vertragstests für Lektionen, Coverage, Quellen und Zelle).
- **55 wortgleiche Kompetenzerwartungen, 0 fehlend** (29 alt, 26 neu); beide
  Snapshot-Hashes stimmen (`644fc296…7895e3ab`, `c40a73d4…37add2fb8`).
- `validate-cells.mjs` und `validate-cell.mjs` melden **41 Atome und 123 Karten**;
  jede Karte wird eingeschrieben, die zweite Installation ändert nichts, alle
  Karten verweisen auf ihre Lektion, keine Ersetzungen oder Stilllegungen.
- Beide Paketprüfungen (`app` und `cells`) laufen grün; die Root-Suite hat
  **89/89 Tests** bestanden; `package-version.mjs` meldet „Every changed
  package raised its version.“; der Katalog enthält 240 Zellen.
- `dist/index.html` hat 359,59 kB (gzip 107,74 kB); das Offline-ZIP
  `ZAM-Academy-Physik-13-FOS-offline.zip` enthält dieselbe Einzeldatei und
  `verify-release.mjs` bestätigt den Abschluss.
- **Quellen:** Alle 47 Wikipedia-Adressen lieferten Status 200, keine ist eine
  Begriffsklärung; alle Labels stimmen mit den echten Seitentiteln überein.
  Beide Lehrplan-URLs liefern Status 200.

**Gebaute App.** Headless Chrome hat alle 41 Lektionen auf Level 1 und 2
(**82 Seiten**) mit `--dump-dom` geprüft: Jede Seite enthält den erwarteten
Lektionstitel, die Aufgabenstellung des Levels, das Modell-SVG, Schnellcheck,
Werkstatt und die passende Rechen- oder Schreibaufgabe; `NaN`, `undefined`,
`Infinity` und doppelt codierte Entities fehlen im gerenderten `<main>` — 82
Seiten, 0 Befunde. Zusätzlich wurden die Lernpfade für beide Pläne geprüft:
Der Standard zeigt 41 Lektionen im alten Lehrplan, `?plan=neu` zeigt 32
Lektionen im neuen Lehrplan, der Umschalter steht auf dem passenden Wert und
der Fußzeilen-Lehrplanlink wechselt mit. Der Wechsel per Auswahl aktualisiert den
`plan`-Parameter der URL und bleibt nach einem Reload erhalten (per
Chrome-DevTools-Protokoll geprüft). Bildschirmfotos des Lernpfads (alt und neu)
sowie der alten Lektion `ef-ladung` wurden angesehen.

## Offen

- Kein Lehrer und keine Lehrerin hat die Inhalte geprüft; Version 0.0 zeigt
  die offene Lehrkraftprüfung.
- Beide Lehrpläne sind umschaltbar; der alte Lehrplan (gültig ab 2019/20) ist
  Standard, weil er aktuell in der Schule verwendet wird. Der neue Lehrplan
  (gültig ab 2028/29) ist vollständig mit 32 Lektionen enthalten.
- Die 8 `supported`-Zeilen des alten und 6 `supported`-Zeilen des neuen
  Lehrplans mit Experiment-, Skizzen- oder Simulationsanteil werden erst im
  Unterricht vollständig erreicht; das Paket behauptet keine Durchführung.
- Die Zuordnung der überlappenden Nachbarzellen bzw. ihrer nicht vergebenen
  Restitems wartet auf Thomas' Entscheidung (Tabelle und Frage oben).
