# Physik 11 Fachoberschule: Lehrplan, Umfang und Nachweise

Stand: 5. Dezember 2026. Das Paket umfasst 37 Lektionen in 5 Etappen mit 37 Atomen und 111 Karten.

## Offizielle Grundlage

Zwei Fachlehrpläne, am 5.12.2026 direkt abgerufen, keine Archivfassung; die SHA-256 beider Seiten stehen als `curriculum_sha256` in [coverage.json](../physik-fos-11/coverage.json).

- Technik: [Fachlehrplan Physik 11 (T), gültig ab Schuljahr 2026/27](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/physik/t_gueltig_ab_26_27), SHA-256 `d0491d23…a018c2c2`
- ABU: [Fachlehrplan Physik 11 (ABU)](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/physik/abu), SHA-256 `5bacf2be…eb29818c2`

Der Fachlehrplan für T, der ab 2017/18 galt, wurde zum Vergleich abgerufen und nicht verwendet: LehrplanPLUS führt für T einen Nachfolgeplan, der ab Schuljahr 2026/27 gilt, und das Paket wird im Schuljahr 2026/27 veröffentlicht.

| Ausbildungsrichtung | Lernbereich | Stunden | Erwartungen | Lektionen |
| --- | --- | --- | --- | --- |
| T | 1 Beschreibung von Bewegungen | 20 | 5 | 8 |
| T | 2 Dynamik, Newton'sche Gesetze | 20 | 3 | 7 |
| T | 3 Energie und Arbeit | 16 | 3 | 5 |
| T | 4 Experimentelles Arbeiten | 28 | 7 | 7 |
| ABU | 1 Geradlinige Bewegung | 20 | 4 | 7 |
| ABU | 2 Dynamik, Newton'sche Gesetze | 10 | 3 | 6 |
| ABU | 3 Kreisbewegung | 14 | 4 | 5 |
| ABU | 4 Energie, Arbeit und Leistung | 12 | 4 | 7 |

Die 33 Kompetenzerwartungen (18 für T, 15 für ABU) stehen wortgleich in `coverage.json`. Geprüft wurde das beim Bau mit einem Skript, das jede Zeile im Text der abgerufenen Seiten sucht (Ergebnis: 33 Zeilen, 0 nicht gefunden). `tests/curriculum.test.ts` prüft die Anzahl der Zeilen, mindestens eine Lektion je Zeile, dass jede Lektion in einer Zeile vorkommt und dass jede Lektion in jeder Ausbildungsrichtung, die sie hat, im richtigen Lernbereich liegt.

## Was das Paket leistet und was im Unterricht bleibt

- `implemented` (25 Zeilen): Erklärung, Modell oder Werkstatt und Aufgaben decken die Erwartung ab.
- `supported` (8 Zeilen): Das Paket liefert Fachwissen, ein Modell und Übungen im Planen, Auswerten und Begründen; die Tätigkeit selbst geschieht im Unterricht. Das Versuchsnotizbuch hält die Experimente fest.

In Lernbereich 4 der Technik ist die erste Erwartung `implemented` (Messreihen rechnerisch und grafisch auswerten, Ausgleichsgerade, Proportionalitätskonstante), die übrigen sechs sind `supported`: Der Lernbereich zielt auf das eigenaktive experimentelle Arbeiten. Die App übt Auswertung, Versuchsplanung, Protokollierung und Videoanalyse an nachgebildeten Daten; Messen, Aufbauen, Filmen und Präsentieren gehören in den Unterricht.

## Fachliche Entscheidungen

**Zwei Fachlehrpläne, zwei Pfade.** Die Lernbereiche 1 und 2 sind in beiden Richtungen verwandt und teilen ihre Lektionen; die Lernbereiche 3 und 4 unterscheiden sich. Technik lernt in Jahrgangsstufe 11 Energie und Arbeit sowie das experimentelle Arbeiten, ABU die Kreisbewegung sowie Energie, Arbeit und Leistung. 15 Lektionen kommen in beiden Pfaden vor, 22 nur in einem.

**Leistung und Wirkungsgrad nur in ABU.** Der Fachlehrplan T nennt in Lernbereich 3 weder Leistung noch Wirkungsgrad; beide stehen in Lernbereich 4 von ABU. Deshalb sind `en-leistung`, `en-wirkungsgrad` und `en-effizienz` Lektionen von ABU.

**Kreisbewegung nur in ABU.** Der Fachlehrplan T behandelt die Kreisbewegung erst in Jahrgangsstufe 12 (dort Lernbereich 1); in Jahrgangsstufe 11 steht sie nur bei ABU (Lernbereich 3).

**Nachbarjahrgänge.** Abgerufen wurden am 5.12.2026 auch die Fachlehrpläne der Jahrgangsstufen 12 und 13: T 12 (Kreisbewegung, mechanische Schwingungen und Wellen, klassische Felder, elektromagnetische Induktion), T 13 (geladene Teilchen in elektrischen und magnetischen Feldern, elektromagnetische Schwingungen und Wellen, Quanten- und Atomphysik, Kernphysik) und ABU 12 (Wärme als Energieform, Dynamik von Flüssigkeiten und Gasen). Nichts davon steht in diesem Paket. Vorausgesetzt wird, was die beiden Fachlehrpläne der Jahrgangsstufe 11 selbst nennen.

**Qualitativ bleibt qualitativ.** Der Fachlehrplan T verlangt in Lernbereich 4 „ohne intensive Rechnung grobe Abschätzungen der maximalen Abweichungen"; das Modell `unsicherheit` und die Rechenaufgaben bleiben beim Maximalfehler und beim relativen Fehler eines Produkts oder Quotienten. In Lernbereich 1 der Technik steht „auch mit nicht konstanter Beschleunigung"; `bw-nicht-konstant` rechnet deshalb am 100-m-Sprint, nicht mit einer Differentialgleichung.

**Über den Wortlaut hinaus, klein gehalten.** Die Ausgleichsgerade und die Regressionskurve in Lernbereich 4 der Technik werden an nachgebildeten Messreihen geübt; Tracker ist als Werkzeug verlinkt, nicht eingebettet. Das Versuchsnotizbuch mit sechs Einträgen ist eine Hilfe der App, keine Forderung des Lehrplans.

**Nur Fachoberschule, keine Berufsoberschule.** LehrplanPLUS führt für die Berufsoberschule keine Fachlehrpläne der Jahrgangsstufe 11: In der Gesamtauswahl ist die Jahrgangsstufe 11 den Schularten Gymnasium, Fachoberschule und zwei weiteren zugeordnet, nicht der Berufsoberschule; `bos/11/physik` und `bos/11/physik/t` liefern nur die Startseite. Physik beginnt an der BOS in Jahrgangsstufe 12, und BOS 12 (T) hat sieben Lernbereiche statt vier (gültig ab Schuljahr 2018/19); auch das Wahlpflichtfach „Aspekte der Physik" gibt es nur für 12 und 13. Die Schularten sind deshalb getrennt (eigener PR), das Paket ist auf `school: "fos"` registriert, und die Zelle bindet `school_type: "fos"`.

**Ausbildungsrichtungen.** Die App unterscheidet T und ABU (Auswahl im Lernpfad, Voreinstellung T). In der Zelle trägt jedes Atom je Ausbildungsrichtung eine `lehrplanplus-bayern`-Bindung mit `school_type: "fos"`, `grade: 11`, `track` und `topic_code: "lb<N>"`; `exam_relevant` ist `false`, weil die Jahrgangsstufe 11 nicht Gegenstand der Abschlussprüfung ist.

**Zahlenwerte.** Reibungsbeiwerte, Widerstandsbeiwerte, Messreihen und Preise in den Modellen sind frei gewählte Beispielwerte; die Messreihen sind als nachgebildete Daten gekennzeichnet. Aktuelle Anteile oder Preise nennt das Paket nicht, es verlinkt das Umweltbundesamt.

## Quellen

Alle Links in `src/curriculum/sources.ts` wurden am 5.12.2026 mit `curl` abgerufen und ihre Seitentitel geprüft (OpenStax College Physics 2e und University Physics Volume 1, Umweltbundesamt, Wikipedia, Tracker); die beiden Wikipedia-Seiten „Wirkungsgrad“ und „Energieeffizienz“ kamen am 6.12.2026 dazu und wurden ebenfalls über ihre Seitentitel geprüft. LEIFIphysik beantwortet automatische Abrufe mit 403 und ist deshalb nicht verlinkt. Die OpenStax-Quellen sind englisch.

## Bestandsabgleich der alten Karten

Zu dieser Zelle gibt es keine Altkarten: In den 206 `de-by`-Schnappschussdateien dieses Repositorys (`*/tests/fixtures/de-by-*.json`) liegen 171 verschiedene Zellen; keine davon gehört zur Fachoberschule oder zur Berufsoberschule. Das Paket hat deshalb kein `replaces-de-by.json`, kein `retired_items` und kein `scripts/validate-migration.mjs`; die Zelle deklariert keine `replaces`. Ob eine Nachbarzelle später zugeordnet werden soll, ist eine Frage für Thomas und steht in der Beschreibung des Pull Requests.

## Nachweise

Im Paket, am 5.12.2026:

```bash
npm ci && npx tsc --noEmit && npm test && npm run build && npm run package:zip
```

Am Repository-Stamm, mit zam-core 0.54.0 in einem Ordner außerhalb des Repositorys:

```bash
node --test scripts/*.test.mjs
node scripts/package-version.mjs check origin/main
ZAM_CORE=<file URL> node scripts/validate-cells.mjs physik-fos-11
```

Die gebaute `dist/index.html` wurde mit Chrome im Headless-Modus geöffnet: Lernpfad und eine Lektion als Bildschirmfoto im hellen und dunklen Schema; alle 37 Lektionen auf beiden Stufen über das gerenderte DOM (Titel, Intro, Schnellcheck, Modell oder feste Abbildung, Werkstatt, Aufgabentext, Antwortfeld, Rechenaufgabe, keine `NaN`, kein `undefined`). Die Ergebnisse stehen in der Beschreibung des Pull Requests.

## Offen

- Kein Lehrer und keine Lehrerin hat die Inhalte geprüft.
- Die Schulart `fos` gibt es erst mit dem Trennungs-PR (Fachoberschule und Berufsoberschule als eigene Schularten). Bis er gemerged ist, sind am Repository-Stamm drei Tests rot (82 von 85), und das Paket erscheint nicht im Atlas.
- Für den Vergleich mit den Nachbarjahrgängen fehlt der Fachlehrplan ABU 13: LehrplanPLUS zeigt dort nur die Startseite, verglichen ist deshalb ABU 12. Das Paket selbst folgt den beiden Plänen der Jahrgangsstufe 11 (T ab Schuljahr 2026/27, ABU 2017/18).
- Das Paket folgt dem Fachlehrplan T, der ab Schuljahr 2026/27 gilt. Für einen Einsatz in einem Schuljahr davor wäre der Plan von 2017/18 zu prüfen.
- Videos enthält das Paket nicht.
- Die OpenStax-Quellen sind englisch; LEIFIphysik ist nicht verlinkbar (403 bei automatischen Abrufen).
