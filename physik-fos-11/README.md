# Physik 11 Fachoberschule · ZAM Academy

Physik für die 11. Klasse an der Fachoberschule in Bayern nach LehrplanPLUS, für die beiden Ausbildungsrichtungen **Technik (T)** und **Agrarwirtschaft, Bio- und Umwelttechnologie (ABU)**. 37 Lektionen: 27 für T, 25 für ABU, davon 15 gemeinsame. Veröffentlichung nach Merge unter https://academy.zam-os.org/physik-fos-11/.

Für T gilt der Fachlehrplan, der ab Schuljahr 2026/27 gültig ist; der Plan von 2017/18 ist für diese Jahrgangsstufe überholt und wird nicht verwendet. Für ABU gilt der Fachlehrplan 2017/18.

## Lernen

Fünf Etappen mit eigener Akzentfarbe. Die Etappen sind in beiden Ausbildungsrichtungen dieselben, die Nummer des Lernbereichs ist es nicht:

| Etappe | T | ABU | Lektionen |
| --- | --- | --- | --- |
| Bewegung beschreiben | LB 1 | LB 1 | 9 (6 gemeinsam, 2 nur T, 1 nur ABU) |
| Dynamik | LB 2 | LB 2 | 8 (5 gemeinsam, 2 nur T, 1 nur ABU) |
| Energie und Arbeit | LB 3 | LB 4 | 8 (4 gemeinsam, 1 nur T, 3 nur ABU) |
| Kreisbewegung | – | LB 3 | 5 (nur ABU) |
| Experimentelles Arbeiten | LB 4 | – | 7 (nur T) |

Jede Lektion hat eine Erklärung mit durchgerechnetem Beispiel und Merksatz, Formeln und Fachbegriffe für die Formelsammlung, einen Schnellcheck mit zwei falschen Antworten und Erklärung, eine Werkstatt (zuordnen oder ordnen) und zwei Schreibaufgaben mit Vergleichslösung und drei Kriterien zur Selbsteinschätzung.

33 Lektionen haben ein veränderbares Modell mit benannten Vergleichssituationen und Schiebereglern; jede Ansicht nennt ihre Annahmen. 32 Lektionen haben Rechenaufgaben auf zwei Stufen: Level 1 geführt mit Formelhilfe, Level 2 als Transfer (Einheit umrechnen, Formel umstellen, zwei Schritte verbinden). Der Prüfer akzeptiert Dezimalkomma, Dezimalpunkt und das typografische Minus. Die vier Lektionen ohne Modell (Trägheit, effiziente Energienutzung, Versuchsprotokoll, Hypothesen) haben eine feste Abbildung.

## Zeichnungen und Farben

- **Eine Farbe je Etappe** (`[data-stage]` in `src/styles.css`): Blau für die Bewegung, Türkis für die Dynamik, Violett für Energie und Arbeit, Orange für die Kreisbewegung, Magenta für das experimentelle Arbeiten. Sie färbt Etappe, Lektionskopf, Regler und Schaltflächen.
- **Eine Farbe je Art physikalischer Größe**, in allen Zeichnungen gleich und in der Legende benannt: Geschwindigkeit blau, Kraft rot, Beschleunigung orange, Weg und Länge grün, Zeit und Winkel violett, Energie und Leistung gold. Die Legende nennt nur, was die aktuelle Einstellung zeigt.
- **Urteile**: richtig grün, Hinweis und Merksatz gold, falsch rot.

Jede Zeichnung trägt eine Textalternative und eine Legende. Wo sich eine Szene bewegen lässt, startet die Bewegung nie von selbst: „Bewegung zeigen" startet und stoppt sie. `tests/visual.test.ts` prüft für das helle und das dunkle Farbschema, dass jede Textfarbe auf ihrem Untergrund einen Kontrast von mindestens 4,5 : 1 hat.

## Ausbildungsrichtungen

Die Ausbildungsrichtung wird im Lernpfad gewählt, Voreinstellung ist Technik. Der Wechsel bewahrt alle Einträge. Eine ZAM-Karte der anderen Richtung öffnet ihre Lektion, ohne den gewählten Pfad zu verändern (`src/navigation.ts`).

## Echte Experimente

Der Fachlehrplan T nennt in den Lernbereichen 1 bis 3 keine verpflichtenden Schülerexperimente und macht den Lernbereich 4 zum experimentellen Arbeiten selbst. Der Fachlehrplan ABU verlangt ein geplantes Experiment zur geradlinigen Bewegung (LB 1) und die Auswertung einer Messreihe zur Kreisbewegung (LB 3).

Das Versuchsnotizbuch hat sechs Einträge mit Frage, Aufbau, Messdaten und Schlussfolgerung; „selbst durchgeführt" ist eine eigene Angabe. Pflicht sind für T die Messreihe mit digitaler Messwerterfassung und die Videoanalyse, für ABU die beiden Messreihen. **Simulationen ersetzen kein Experiment.** Die App übt Auswertung, Planung und Dokumentation an nachgebildeten Messreihen; die Messung selbst gehört in den Unterricht. [coverage.json](coverage.json) kennzeichnet solche Kompetenzen mit `supported`.

## ZAM

`cell.json` ist der einzige Ort der **111 Karten**: ein Atom je Lektion mit zwei schnellen Karten und einer Synthesekarte. Jede Karte verweist auf `#lesson=<id>`; die Tests pinnen alle 37 Anker. Jedes Atom trägt eine `zam-academy`-Bindung und je Ausbildungsrichtung eine `lehrplanplus-bayern`-Bindung mit `school_type: "fos"`, `grade: 11`, `track` und `topic_code: "lb<N>"`; `exam_relevant` ist `false`, weil die Jahrgangsstufe 11 nicht Gegenstand der Abschlussprüfung ist.

Zu dieser Zelle gibt es keine Altkarten. Deshalb hat das Paket kein `replaces-de-by.json`, kein `retired_items` und kein Migrationsskript.

## Datenschutz und Quellen

Es gibt keine Konten, keine Telemetrie und keine externen Laufzeitanfragen. Fortschritt, Texte und Notizen bleiben in `localStorage`. Fachquellen sind einfache Links (`src/curriculum/sources.ts`); alle URLs wurden am 5. Dezember 2026 abgerufen und ihre Seitentitel geprüft, die beiden Wikipedia-Seiten „Wirkungsgrad“ und „Energieeffizienz“ am 6. Dezember 2026. LEIFIphysik beantwortet automatische Abrufe mit 403 und ist deshalb nicht verlinkt. Die OpenStax-Quellen sind englisch. Videos enthält das Paket nicht.

## Entwicklung

```bash
npm ci
npm test
npm run build
npm run package:zip
```

Der Entwicklungsserver läuft auf Port 5353 (`npm run dev`). Näheres: [docs/physik-fos-11-coverage.md](../docs/physik-fos-11-coverage.md).
