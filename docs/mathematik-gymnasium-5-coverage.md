# Mathematik 5 Gymnasium: Lehrplan, Umfang und Nachweise

Stand: 26. Dezember 2026 (Version 0.4). Das Paket umfasst 55 Lektionen in 4 Etappen mit 55 Atomen und 165 Karten.

## Offizielle Grundlage

Der aktuelle [Fachlehrplan M5](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/5/mathematik) wurde am 07.11.2026 direkt abgerufen, keine Archivfassung. Am Gymnasium gibt es in Jahrgangsstufe 5 keine Zweige. Stunden und Erwartungen stehen wortgleich in [source.json](../mathematik-gymnasium-5/src/curriculum/source.json), die Zuordnung in [coverage.json](../mathematik-gymnasium-5/coverage.json).

Am 26.12.2026 wurde die Seite erneut direkt abgerufen (SHA-256 `c83f42bf3f86556f6d33dc408bdc8a97af46e92eb9ee30bbe42951cfa32274ed`). Die Prüfsumme der ganzen Seite ist eine andere als im November; alle 39 Erwartungen stehen weiter wortgleich darin (Skriptvergleich ohne Leerraum: 39 Zeilen, 0 nicht gefunden).

| Inhalt | LB | Stunden | Erwartungen | Lektionen |
| --- | --- | --- | --- | --- |
| 1.1 Natürliche Zahlen und ihre Erweiterung zu den ganzen Zahlen | 1 | 12 | 7 | 9 |
| 1.2 Addition und Subtraktion ganzer Zahlen | 1 | 18 | 5 | 6 |
| Geometrische Figuren und Lagebeziehungen | 2 | 14 | 5 | 9 |
| 3.1 Multiplikation und Division ganzer Zahlen | 3 | 20 | 7 | 11 |
| 3.2 Verbindung der Grundrechenarten bei ganzen Zahlen | 3 | 14 | 5 | 5 |
| 4.1 Geld, Länge, Masse und Zeit | 4 | 18 | 5 | 7 |
| 4.2 Flächeninhalt | 4 | 16 | 5 | 8 |

Die Vertragstests prüfen die wortgleichen 39 Erwartungen, mindestens eine Lektion je Zeile, dass jede Lektion in mindestens einer Zeile vorkommt und dass sie zum Lernbereich der Zeile gehört.

## Fachliche Entscheidungen

**Nachbarjahrgänge.** Die Querverweise des Fachlehrplans nennen die Grundschule 1/2 und 3/4 (schriftliche Verfahren, Größen, Sachsituationen). Mathematik 6 am Gymnasium führt Bruchzahlen, Dezimalbrüche, Prozent, die Flächeninhalte von Parallelogramm, Dreieck und Trapez und das Volumen ein. Das zieht dieses Paket nicht vor. Ein Komma steht nur dort, wo der Plan es für M5 nennt: bei Geld, Länge und Masse und beim Umrechnen von Flächen. Bei der Zeit bleibt es weg; die Labore schreiben 90 min als 1 h 30 min.

**Abweichung von der Realschule.** Es wurde die App-Hülle von `mathematik-realschule-5` übernommen, nicht ihr Stoff. Nicht im Gymnasialplan M5 und darum hier nicht enthalten sind Dualsystem, ggT und kgV, Dreiecke, Winkelpaare, Körperformen außer dem Quader, Hohlmaße und die Auswertung von Daten. Neu sind Lagebeziehungen von Kreis und Gerade und von zwei Kreisen, Punkte mit Abstandsbedingungen, das Drachenviereck, Gleichungen in sechs Formen und Oberflächen zusammengesetzter Körper.

**Was auf Papier bleibt.** Zeichnen und Messen mit dem Geodreieck, Skizzen, Recherche und das Präsentieren von Lösungswegen stehen im Plan und werden erklärt, geschehen aber außerhalb der App. Die App überprüft die zugehörigen Begriffe und Rechnungen. `coverage.json` nennt das in der jeweiligen Zeile.

**Offene Punkte.** Eine Lehrkraft hat die Inhalte noch nicht geprüft. Lehrervideos fehlen und folgen als eigener Schritt.

## Form der Lektionen seit Version 0.1

Version 0.1 (26.12.2026, Rang 17 der [Aufwertung für Klasse 5](plans/2026-12-24-grade-5-upgrade-concept.md)) ändert, wie die Lektionen ablaufen, nicht, was sie lehren:

- Jede Lektion läuft in fünf Schritten (Entdecken, Verstehen, Werkstatt, Üben, Zeigen) um ein Bild, das reagiert. Die Startseite ist eine Stadt im Bau, jede fertige Lektion wird ein Bauwerk. Stadt, Lektionsseite und Werkbank stammen aus `mathematik-realschule-5`.
- Das Wichtigste steht in drei oder vier kurzen Stücken und im Merksatz. Der volle Text aus Version 0.0 bleibt unter „Alles noch einmal lesen“. Alle 165 Karten wurden gegen die kurzen Stücke und den Merksatz ihrer Lektion gelesen: Die gefragte Regel, der Begriff oder die Rechenart steht dort. Eine Karte fragt nach dem Muster hinter „Minus mal Minus“ (3.6); das zeigt der Aufzug im ersten Schritt.
- Die 39 Erwartungen wurden gegen die neuen Lektionen gelesen. Beim Zählprinzip (3.5) sagt das kurze Stück jetzt auch, wann es passt.
- Die 55 Labore behalten Regler, Ziele und Zeugen, ihre Zeichnungen sind neu. In vier Laboren heißen Beschriftungen anders („Von“ statt „Von Einheit Nummer“, „Block aus 2 mal 3“ statt „Zwei Dreierreihen“). Das Rechteck in 4.10 startet mit 6 mal 2 statt 6 mal 3. Ein Zieltext und ein Merksatz (4.6) sind klarer formuliert.
- Die Aufgabengeneratoren aller Lernbereiche wurden gelesen und wo nötig berichtigt, zum Beispiel Begründungen, die zur Aussage passen (4.6), Hinweise zu typischen Fehlern (1.5, 4.10), eine klarere Frage beim Zerlegen (4.12) und ein gezeichnetes Würfelnetz statt eines Musters aus Ziffern und Punkten (4.15).
- Eine Lektion ist jetzt mit der Werkstatt und den Aufgaben fertig; vorher brauchte sie Schnellcheck, Labor und beide Level. Lernstände aus Version 0.0 zählen weiter.
- `cell.json`, `replaces-de-by.json`, `coverage.json`, Lektions-IDs und Links sind unverändert.

## Bonusaufgaben statt Level 2 (Version 0.2, 26.12.2026)

- Thomas hat am 26.12.2026 entschieden, dass ein Level reicht. Auf den Schnellcheck und die drei Aufgaben mit Tipp folgen in derselben Reihe zwei schwerere Bonusaufgaben ohne Tipp. Eine Lektion ist ohne den Bonus fertig.
- Die schweren Fassungen aller Generatoren wurden gelesen. 42 von 112 sind neu geschrieben, weil sie nicht klar schwerer waren als die Pflichtaufgabe oder sich zwischen zwei Knöpfen raten ließen; sie fragen jetzt nach etwas Neuem, zum Beispiel nach dem höchsten Wert vor dem Runden (1.6), nach dem fehlenden Faktor (3.6) oder nach der Aufstehzeit (4.2).
- `tests/bonus.test.ts` rechnet diese Aufgaben ein zweites Mal aus ihrem Wortlaut nach. Drei davon sind Aussagen zum Beurteilen (1.9, 2.9, 4.6); sie wurden gelesen.
- Die Lektionen 3.5 und 4.4 haben drei Aufgabenarten. Ihre erste Bonusaufgabe wechselt zwischen zweien davon, die zweite zeigt immer die dritte. Ein Test prüft, dass jede Art als Aufgabe und als Bonus vorkommt.
- Größe durch Größe (4.4) kommt in den Aufgaben mit Tipp vor („Wie oft passen 25 cm in 2 m?“) und im Bonus mit Rest.
- In derselben Reihe kommt keine Frage zweimal vor.
- Die Generatoren behalten ihre Namen, darum stimmen die Nachweise in `coverage.json` weiter. Karten und Zuordnung sind unverändert.
- Lernstände mit zwei Levels zählen weiter: Wer nur Level 2 gelöst hatte, behält die fertige Lektion und beide Sterne. Einzelne gelöste Aufgaben aus Level 2 zählen als Bonus; eine neue Bonusaufgabe macht ein halbes Level 2 nicht fertig. Seit Version 0.3 zählt ein ganzes altes Level 2 auch beim Bauwerk mit, wenn die Werkstatt noch offen ist. Seit Version 0.4 zeigt die Reihe dann auch keine offenen Aufgaben mehr.
- Version 0.4 geht alle Bonusaufgaben noch einmal durch. 19 fragten dasselbe wie die Aufgabe mit Tipp, nur mit einem Rechenschritt mehr, oder ließen sich zwischen zwei Knöpfen raten. Sie sind neu, zum Beispiel zwei verwischte Ziffern (1.10), Bens Rechenfehler finden (3.13) oder der Maßstab einer zweiten Karte (4.7). `tests/bonus.test.ts` rechnet auch sie aus ihrem Wortlaut nach und lässt keine Bonusaufgabe mehr zu, die nur aus Feldern mit je zwei Knöpfen besteht. Die Aufgaben mit Tipp sind dieselben wie vorher.
- Seit Version 0.5 rechnet `tests/bonus.test.ts` jede Bonusaufgabe des Pakets ein zweites Mal aus ihrem Wortlaut nach (112 Aufgabenarten, je 300 Aufgaben) und schlägt fehl, wenn eine Aufgabenart keine Nachrechnung hat. Die Aussagen zum Beurteilen (1.9, 2.9, 4.6) und die Gegenstände in 2.8 vergleicht er mit einer von Hand geschriebenen Liste. Bei den 58 neu nachgerechneten war kein Ergebnis falsch. Zwei Rechenwege nannten nur Zahlen und sagen jetzt auch den Grund (2.5) und den fehlenden Schritt (4.13). Ein Test prüft für alle Aufgaben, dass der Rechenweg jede Antwort nennt, ein zweiter, dass keine Aufgabe nach etwas fragt, für das sie kein Feld hat.

## Bestandsabgleich der alten Karten

Zwei `de-by`-Zellen in zam-os/zam (Commit `f57e6740854a2f91f985b59b9e101b388186d3bc`) enthalten 16 Karten, bytegleich unter `mathematik-gymnasium-5/tests/fixtures/` mit SHA-256 in [replaces-de-by.json](../mathematik-gymnasium-5/replaces-de-by.json).

| Kategorie | Anzahl | Bedeutung |
| --- | --- | --- |
| A | 5 | Gleicher Einzelabruf, ein Nachfolger: `g5-senkrecht-zeichen`, `g5-betrag`, `g5-plus-mal-minus`, `g5-klammer-basis`, `g5-outfits` |
| B | 0 | Keine mehrteilige Karte wird ganz übernommen |
| C | 11 | Mehrteilig, außerhalb des Plans M5 oder unsicher; bleiben aktiv und bekommen keinen Nachfolger |

Die alten Zellen enthalten auch Inhalte, die der aktuelle Fachlehrplan M5 nicht nennt, zum Beispiel Achsenspiegelung, Mittelsenkrechte, die Dreiecksfläche, das Volumen und die Fakultät. Thomas hat die Zuordnung am 2026-11-07 freigegeben. Die fünf A-Nachfolger tragen `replaces`, die Zelle hat keine `retired_items`, und `mathematik-gymnasium-5/scripts/validate-migration.mjs` prüft das in Wegwerf-Datenbanken.

## Registrierung

`academy.json` kennt die Schulart `gymnasium` bereits. Das Paket ist der erste Eintrag dieser Schulart. Gemeinsame Werkzeuge mussten dafür nicht geändert werden: `scripts/academy-registry.test.mjs`, `scripts/build-catalog.mjs` und der Atlas in `index.html` lesen die Schularten aus der Registrierung. ZAM bindet die Zelle erst nach ihrer Veröffentlichung mit `npm run academy:sync` ein.

## Verifikation

Im Paket und am Stamm laufen die Befehle der Definition of Done aus [AGENTS.md](../AGENTS.md). Die Ergebnisse stehen in der Pull-Request-Beschreibung.

Die Tests verwenden die Reglergitter der Mathematik-Referenz, alle 165 Zielzeugen (drei je Lektion) und die Zeigerpositionen der Griffe. Je Lektion und Stufe werden 80 erzeugte Aufgaben geprüft. `npm run test:browser` öffnet die gebaute Einzeldatei in Chrome, geht jeden Schritt jeder Lektion hell und dunkel bei 1280 und 320 Pixel durch und misst Wortzahl, Schriftgröße, Kontrast, Überlauf und abgeschnittene Bildtexte.
