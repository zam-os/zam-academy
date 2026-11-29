# Informatik 9 Gymnasium: Lehrplanabdeckung und Bestandsabgleich

## Warum Informatik 9 und nicht Informatik 8

Gewünscht war ein Paket „Informatik 8 Gymnasium“. Einen solchen Fachlehrplan gibt es nicht:

- Das [Fachprofil Informatik](https://www.lehrplanplus.bayern.de/fachprofil/gymnasium/informatik), Abschnitt 3, nennt Informatik in den Jahrgangsstufen 6 und 7 als Schwerpunkt von Natur und Technik, in 9 und 10 für die naturwissenschaftlich-technologische Ausbildungsrichtung (NTG) und in 11 verpflichtend für alle (NTG nach dem Lehrplan Informatik, HG, SG, MuG und SWG nach „spät beginnende Informatik“, WWG in Wirtschaftsinformatik).
- `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/informatik` (ebenso `…/8/inf` und `…/8/wirtschaftsinformatik`) leitet auf die Startseite um; `…/9/informatik` liefert den „Fachlehrplan Informatik 9 (NTG)“.

Thomas hat sich am 2026-11-29 für Informatik 9 (NTG) entschieden. Im Atlas zeigt `academy.json` Informatik 8 am Gymnasium seitdem als `kein_unterricht` (eigener PR).

## Lehrplan

- Quelle: <https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/informatik>, abgerufen am 2026-11-29 mit `curl -sL --compressed -A "Mozilla/5.0"` (Live-Seite, keine Wayback-Kopie nötig).
- SHA-256 der gespeicherten Seite (`informatik-gymnasium-9/tests/fixtures/curriculum.html`): `1743dd37ba6b5e25827f89c2496dcc2f36a24ce978c7a061c7552b0dd9911b30`.
- Lernbereiche: LB 1 Funktionen und Datenflüsse, Tabellenkalkulationsprogramm (ca. 14 Std.), LB 2 Grundlagen der Datenmodellierung und relationaler Datenbanksysteme (ca. 10 Std.), LB 3 Grundlagen der objektorientierten Modellierung und Programmierung (ca. 26 Std.), LB 4 Datenschutz (ca. 6 Std.).
- Ausbildungsrichtung: nur NTG. Jede Lektion trägt `tracks: ["NTG"]`, jedes Atom bindet `track: "NTG"` (wie Wirtschaft und Recht 8 mit `WWG`).

`informatik-gymnasium-9/coverage.json` ordnet alle 19 Kompetenzerwartungen und 17 Inhalte wörtlich den 19 Lektionen zu. `node scripts/check-curriculum.mjs` sucht jede Zeile im Text der gespeicherten Seite: „checked 19 competences + 17 content bullets = 36 rows across 19 lessons, 0 missing“.

Acht Kompetenzerwartungen sind `supported`, weil sie echte Software verlangen: das Umsetzen in einem Tabellenkalkulationsprogramm (LB 1, Nr. 4 und 5), das Anlegen der Tabellen in einem Datenbanksystem (LB 2, Nr. 2), das Implementieren in einer Entwicklungsumgebung (LB 3, Nr. 2, 3, 5 und 8) und das eigene Verhalten im Internet (LB 4, Nr. 2). Die übrigen elf sind `implemented`.

### Nachbarstufen

- Aufbau: Objekt, Klasse, Attribut und Methode aus Natur und Technik 6 (`informatik-gymnasium-6`), Algorithmen mit Kontrollstrukturen aus Natur und Technik 7 (`nt-gymnasium-7`), Funktion und Term aus Mathematik 8.
- Ausgelassen, weil später: Fremdschlüssel, Beziehungen und Kardinalitäten sowie die Grundidee der Datenkapselung (Informatik 10, LB 1 und 2), Graphen und Netzwerke (Informatik 11). Felder (Arrays), Such- und Sortierverfahren kommen in Informatik 9 nicht vor.

## Bestehende ZAM-Karten

Geprüft wurden alle `de-by`-Zellen zu Informatik am Gymnasium in zam-os/zam, Commit `9befcb949a97ebdf9fc95c3cfa8a3befabc31244` (`tests/fixtures/curriculum/`). Byte-genaue Kopien der zwei betroffenen Zellen liegen in `informatik-gymnasium-9/tests/fixtures/`:

| Zelle | SHA-256 |
| --- | --- |
| `de-by:gymnasium-8-informatik-relationale-datenbanken-sql-modellierung` | `ba9b3dcbc89987759ccb0aa8b80d3b4842acdc841245f1acfc5185436461c61c` |
| `de-by:gymnasium-9-informatik-oop-klassen-vererbung-algorithmen` | `7ca7d6c5f1c82d816fbfd6f6e4e1eb1be81e79a1dfccdfe46fac601336ed8443` |

Die Grade-8-Zelle verweist auf einen Fachlehrplan `gymnasium/8/informatik`, den es nicht gibt. Ihre Themen (Tabellenschema, Primärschlüssel, SQL-Abfragen) stehen heute in Informatik 9 LB 2. Deshalb bildet dieses Paket sie ab; die Freigabe unten schließt das ein.

`de-by:gymnasium-7-informatik-objektorientierung-hypertext-datenstrukturen` ist bereits in `nt-gymnasium-7` abgebildet. `de-by:gymnasium-10-informatik-rekursion-dynamische-datenstrukturen-baeume` bleibt einem späteren Paket Informatik 10 vorbehalten. Kein anderes Paket bildet die beiden Zellen oben ab.

### Freigegebene Zuordnung

Thomas hat den Vorschlag am 2026-11-29 im Claude-Code-Desktop-Chat unverändert freigegeben (Antwort „Freigeben“ auf die Frage nach dem Mapping mit 2 A, 0 B, 6 C). Die Freigabe umfasst die Grade-8-Zelle und G8 `J01` als Kategorie A.

| Alte Karte | Kategorie | Nachfolger | Begründung |
| --- | --- | --- | --- |
| G8 `J01` Primärschlüssel eindeutig und nie NULL | A, replace | `inf9-datenmodell-primaerschluessel` | gleicher Abruf (Eindeutigkeit); NULL ist kein Inhalt von Informatik 9 |
| G8 `J02` relationales Modell mit Fremdschlüsseln, 1:n | C, keep-active | – | Fremdschlüssel und Beziehungen gehören zu Informatik 10 |
| G8 `J03` WHERE filtert Zeilen | A, replace | `inf9-sql-abfrage-where` | gleicher Abruf |
| G8 `J04` ORDER BY, JOIN, Aggregate | C, keep-active | – | nicht Teil von Informatik 9 |
| G9 `J01` Datenkapselung | C, keep-active | – | Datenkapselung steht in Informatik 10 |
| G9 `J02` Säulen der OOP mit Kapselung und Polymorphie | C, keep-active | – | Verbund, geht über Informatik 9 hinaus |
| G9 `J03` binäre Suche braucht Sortierung | C, keep-active | – | nicht in Informatik 9 und 10 |
| G9 `J04` Suchen, Bubblesort, Laufzeit | C, keep-active | – | nicht in Informatik 9 |

Zusammenfassung: 2 A, 0 B, 6 C. Die beiden Nachfolger in `cell.json` deklarieren `replaces`, `retired_items` gibt es nicht. `tests/cell.test.ts` prüft, dass jede alte ID genau eine Zeile hat und jeder Nachfolger genau einmal in der Zelle steht. `scripts/validate-migration.mjs` (auch in CI) installiert beide Altzellen und die neue Zelle mit zam-core: Die zwei A-Historien wandern unverändert, die sechs C-Karten bleiben aktiv, wiederholte Installationen ändern nichts, und Karten auf alter und neuer ID zugleich verhindern eine automatische Zusammenführung.
