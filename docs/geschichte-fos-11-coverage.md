# Geschichte 11 Fachoberschule: Lehrplanabgleich und Altbestand

Paket: [`geschichte-fos-11`](../geschichte-fos-11/) · Stand 7. Dezember 2026

## Lehrplan

Quelle: [LehrplanPLUS Fachoberschule, Geschichte 11](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/geschichte),
gültig ab Schuljahr 2017/18, live abgerufen am 7. Dezember 2026 mit einem
Browser-User-Agent. Die Seite liegt unverändert in
[`tests/fixtures/lehrplanplus-geschichte-fos-11.html`](../geschichte-fos-11/tests/fixtures/lehrplanplus-geschichte-fos-11.html),
SHA-256 `203cc88e69673c6e1816834d3af8c2c61bf3d584b227407a3c43ce94b1743d98`.

Für Geschichte 11 gibt es an der Fachoberschule **einen** Fachlehrplan für
alle Ausbildungsrichtungen; der Pfad `fos/11/geschichte/t` leitet
auf die Startseite um. Das Paket hat deshalb einen gemeinsamen Lernpfad ohne
Auswahl der Ausbildungsrichtung, und die Atome binden keinen `track`.

| LB | Titel | Stunden | Kompetenz­erwartungen | Lektionen |
| --- | --- | --- | --- | --- |
| 1 | Methodenkompetenzen | in alle LB integriert | 7 | 6 |
| 2 | Historische und aktuelle Lebenswirklichkeiten: Stehen wir am Beginn einer neuen Epoche? | ca. 8 | 3 | 3 |
| 3 | Einflüsse auf die Lebenswirklichkeit: Ideen und Ideologien des kurzen 20. Jahrhunderts im globalen Wettstreit | ca. 14 | 3 | 6 |
| 4 | Historische Lebenswirklichkeiten in Deutschland: Deutsche Geschichte seit dem Ende des Zweiten Weltkriegs | ca. 20 | 3 | 8 |
| 5 | Die Auseinandersetzung mit historischen Lebenswirklichkeiten: Der Umgang mit Diktaturen in Deutschland | ca. 14 | 4 | 6 |

Lernbereich 1 hat laut Fachlehrplan keine eigenen Stunden: Die Methoden
werden „in alle anderen Lernbereiche integriert“. Das Paket gibt ihnen eine
eigene Stufe, damit die Methoden nachschlagbar sind, und wendet sie in den
Lektionen der Lernbereiche 2 bis 5 an (Wilsons 14 Punkte, CDU-Plakat 1953,
Kubakrisen-Karikatur, Bündniskarte 1955, Schabowski-Pressekonferenz).

### Prüfung

```bash
cd geschichte-fos-11
node scripts/check-curriculum.mjs
# 20 expectations across 5 areas, 0 missing or changed; SHA-256 matches
```

Zusätzlich wurde jede `competence` aus [`coverage.json`](../geschichte-fos-11/coverage.json)
im von Skripten, Styles und Tags befreiten Seitentext gesucht
(Leerraum normalisiert): **20 Zeilen, 0 nicht gefunden**.

| Status | Zeilen | Bedeutung |
| --- | --- | --- |
| `implemented` | 15 | Die Lektionen decken die Kompetenz ab. |
| `supported` | 5 | Die App übt die Kompetenz, ein Teil gehört in den Unterricht: Bild- und Karikaturanalyse am Original (LB 1), Film- und Tondokumente (LB 1), selbständige Recherche (LB 1) und regionalgeschichtliche Quellen der eigenen Lebenswelt (LB 2). |

Die Lektionen nennen keine aktuellen Statistiken aus dem Gedächtnis. Wo der
Lehrplan Gegenwartsfragen stellt (LB 2, LB 4 seit 1990), verlinkt die App
amtliche Stellen und lässt die Daten recherchieren.

### Nachbarstufen

- **Mittlere Reife und Gymnasium 9/10**: Kalter Krieg, Teilung und Einheit
  sind Stoff der Realschule 10 und des Gymnasiums 10. Die FOS 11 setzt sie
  voraus und vertieft sie unter den Fragen des Lehrplans: Leitideen,
  Deutungen in West und Ost, Wirksamkeit diplomatischer Strategien,
  Gesellschaft seit 1990.
- **FOS 12/13**: Politik und Gesellschaft folgt erst in Jahrgangsstufe 12
  (siehe `kein_unterricht` in `academy.json`). Das Paket greift deshalb keine
  Inhalte des Kombinationsfachs Geschichte/Politik und Gesellschaft der
  13. Jahrgangsstufe vor.
- **Gymnasium 11**: Erinnerungskultur ist dort ebenfalls Thema; das FOS-Paket
  ist inhaltlich eigenständig (andere Lernbereiche, eigene Karten).

## Quellen

Alle 68 Links in [`src/curriculum/sources.ts`](../geschichte-fos-11/src/curriculum/sources.ts)
wurden einmal abgerufen und ihr Seitentitel gelesen (65 am 7. Dezember 2026,
die drei Belege zu Artikel 23 nach dem Review am 8. Dezember 2026)
(`curl -sL -A "Mozilla/5.0" <url> | grep -o "<title[^>]*>[^<]*"`).
LeMO-Seiten, die nicht existieren, antworten ebenfalls mit Status 200 und dem
Titel „Fehler: Seite nicht gefunden!“; solche Pfade wurden verworfen und durch
Seiten aus den Kapitelübersichten ersetzt. Nicht aufgenommen wurden Seiten,
die Skripten den Zugriff verweigern (Bundesstiftung Aufarbeitung, Yad Vashem,
Zentrale Stelle Ludwigsburg, bavarikon, Filmothek des Bundesarchivs).

Der Beitritt vom 3. Oktober 1990 beruhte auf Artikel 23 in der damals
geltenden Fassung. Belegt wird das mit Art. 1 und Art. 4 Nr. 2 des
Einigungsvertrags (Beitritt „gemäß Artikel 23“, „Artikel 23 wird
aufgehoben“) und mit dem Wortlaut von 1949 in den 1000 Schlüsseldokumenten.
Der Link auf den heutigen Artikel 23 ist als Europa-Artikel beschriftet, nicht
als Beitrittsgrundlage. Die Zahlen zur Treuhand folgen der verlinkten
LeMO-Seite (Betriebe mit fast vier Millionen Beschäftigten,
Deindustrialisierung und Massenarbeitslosigkeit).

## Altbestand in zam-os/zam

Geprüft: `tests/fixtures/curriculum/` in zam-os/zam auf Commit
`215ee0dc470436bc38286b52fad5e5f8630db8d4` (main am 7. Dezember 2026).

- Für Geschichte an FOS oder BOS gibt es **keine** `de-by`-Zelle.
- `de-by:gymnasium-13-geschichte-nachkriegszeit-kalter-krieg-mauerfall-deutsche-einheit`
  ist von keinem Paket zugeordnet und behandelt Themen der FOS 11 LB 3 und
  LB 4. Ein Gymnasium-12/13-Geschichtspaket gibt es noch nicht.
- `de-by:gymnasium-12-geschichte-weimarer-republik-nationalsozialismus-shoah-totalitarismus`
  wurde betrachtet und nicht aufgenommen: FOS 11 LB 5 behandelt den Umgang
  mit den Diktaturen, nicht die Geschichte des NS-Staats selbst.
- Die Gymnasium-10-Zelle zur Nachkriegszeit ist bereits durch
  `geschichte-gymnasium-10` ersetzt; die Grade-11-Zelle gehört zu
  `geschichte-gymnasium-8`.

[`replaces-de-by.json`](../geschichte-fos-11/replaces-de-by.json) ordnet die
vier Karten der Grade-13-Zelle zu (`status: "approved"`, `approved:
"2026-12-08"`); der Schnappschuss liegt byte-genau in
`tests/fixtures/` (SHA-256
`877bfc33ab6931eb13163758edfb8848692f89dbc840e1c22c7caf6db3d84df6`).

| Alte Karte | Kat. | Zuordnung | Begründung |
| --- | --- | --- | --- |
| J01 Verkündung des Grundgesetzes (23. Mai 1949) | A | `g11f-doppelte-staatsgruendung-grundgesetz` | gleicher Abruf: das Datum |
| J02 Synthese Potsdam bis Mauerbau | C | aktiv lassen | auf mehrere Karten verteilt |
| J03 Beitritt nach Art. 23 GG und Zwei-plus-Vier-Vertrag | A | `g11f-friedliche-revolution-einheit-beitritt` | gleicher Abruf mit gleicher zweiteiliger Antwort |
| J04 Synthese Ostpolitik bis Einheit | C | aktiv lassen | auf mehrere Karten verteilt |

Die Frage, ob ein FOS-Paket Lernverläufe einer Gymnasium-Zelle übernehmen
darf, hat Thomas am 8. Dezember 2026 im Chat zu PR 309 beantwortet: „Yes,
take them over“ auf die Frage „May the FOS package take over cards J01 and
J03 from the Gymnasium-13 post-war cell?“. J01 und J03 ziehen deshalb mit
`replaces` in diese Zelle; J02 und J04 bleiben aktiv, die Zelle deklariert
keine `retired_items`. Ein späteres Gymnasium-13-Geschichtspaket übernimmt
J01 und J03 nicht mehr und entscheidet selbst über J02 und J04.

```bash
ZAM_CORE=<file URL> node geschichte-fos-11/scripts/validate-migration.mjs
# Verläufe wandern unverändert, alte Karten verlassen die aktiven
# Wiederholungen, wiederholte Installation ändert nichts, Kollision bricht ab
```
