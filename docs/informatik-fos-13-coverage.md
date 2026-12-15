# Informatik 13 Fachoberschule: Lehrplanabgleich und Kartenbestand

Paket: [`informatik-fos-13/`](../informatik-fos-13/) · Zelle `zam-academy:informatik-fos-13` · Stand 2026-12-15

## Quellen

| Fassung | Seite | Snapshot | SHA-256 |
| --- | --- | --- | --- |
| Vertiefendes Wahlpflichtfach IW, erweiterndes Wahlpflichtfach S, ABU, G, W, GH | https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/informatik/w-s-abu-g-gh | `informatik-fos-13/tests/fixtures/curriculum-w-s-abu-g-gh.html.gz` | `9a1ff97f6652b908a6bcdf39e5144a20541db7e093a72eb7961aa3a13d053d32` |
| Vertiefendes Wahlpflichtfach T | https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/informatik/wahl-t-iw | `informatik-fos-13/tests/fixtures/curriculum-t.html.gz` | `d3551c735f5175db4147ca7f155db2f1307177d2f03c1b13a8779eecd7262823` |

Beide Seiten wurden am 2026-12-15 live mit `curl -sL --compressed -A "Mozilla/5.0"` abgerufen; die SHA-256-Werte gelten für die unkomprimierten HTML-Bytes. Die naheliegende Adresse `fachlehrplan/fos/13/informatik` leitet auf die Startseite um; die beiden Adressen oben sind die gültigen Fachlehrplanseiten (wie bei Jahrgangsstufe 12). Beide Seiten tragen den Stand „gültig ab Schuljahr 2019/20“. Die Modulregeln stehen im [Fachprofil Informatik](https://www.lehrplanplus.bayern.de/fachprofil/fos/informatik), Abschnitt 3.

`node informatik-fos-13/scripts/check-curriculum.mjs` liest beide Snapshots, prüft den Hash und vergleicht jede Kompetenzerwartung und jeden Inhalt wörtlich und in amtlicher Reihenfolge mit [`coverage.json`](../informatik-fos-13/coverage.json): **96 Kompetenzerwartungen** (W 46, T 50) und **111 Inhalte** (W 55, T 56), **0 nicht gefunden**. Querverweise in `<dialog>`-Elementen werden vorher entfernt; `&ndash;` wird als „–“ gelesen. Die Seiten enthalten einige Eigenheiten, die wörtlich übernommen sind: „graphische Benutzeroberflächen“ im Bereich Datenmanagement (W LB 1, T LB 5), der weiche Trennstrich in „Klassen­diagrammen“ (W LB 8, zwischen „Klassen“ und „diagrammen“), fehlende Schlusspunkte in W LB 4 Nr. 2 und W LB 11 Nr. 3, „Material-und“ in den Titeln von W LB 13 und T LB 14 (die App zeigt die bereinigte Form „Material- und“). Der Bereich Netzwerke realisieren enthält in beiden Fassungen zusätzlich den Inhalt „Hardware (LAN, WLAN), Router, Switch, Hub, Server“.

## Aufbau

- 56 Unterrichtsstunden in Jahrgangsstufe 13, modular. In W, IW, S, ABU, G, GH ist die Wahl der Lernbereiche frei: Die Schule wählt aus den 14 Lernbereichen Module für zusammen 56 Unterrichtsstunden im Jahr (empfohlen ist Objektorientierte Analyse). In T sind LB 1 Modellbildung und Simulation (16 Std.) und LB 2 Objektorientierte Analyse (8 Std.) Pflicht; die restlichen 32 Std. füllt die Schule mit Wahlmodulen.
- Die Fassungen teilen 30 Lektionen unter anderen Nummern. Grundlagen der Softwareentwicklung (5 Lektionen) steht nur in W, IW, S, ABU, G, GH; Entwicklung relationaler Datenbanken und Implementierung und Nutzung relationaler Datenbanken (je 4 Lektionen) stehen nur in T. Die App enthält alle 16 Module beider Fassungen, weil die Schule die Module auswählt; 43 Lektionen insgesamt.
- Jede Etappe trägt „Pflichtmodul“ oder „Wahlmodul“ und das Label `Inf13 LB n · ca. h Std. · Pflichtmodul` bzw. `· Wahlmodul` der gewählten Fassung. Die ZAM-Atome binden jede Lektion an die Ausbildungsrichtungen, deren Fassung sie enthält: W, IW, S, ABU, G, GH mit der W-Nummer und T mit der T-Nummer. So tragen `fi13-formulare` bis `fi13-vorgehensmodelle` (W) und die gemeinsamen Lektionen auch die T-Bindung, die acht SQL-Lektionen nur die T-Bindung und die fünf Lektionen zu Grundlagen der Softwareentwicklung nur die Bindungen der Ausbildungsrichtungen W, IW, S, ABU, G, GH.
- Alle Lehrplanbindungen tragen `exam_relevant: false`. Die ISB-Snapshots enthalten keine Prüfungsangaben; ob und welche Module in Jahrgangsstufe 13 prüfungsrelevant sind, ist bei der Lehrkraftprüfung zu bestätigen und darf nicht aus dem bisherigen Paket Informatik 12 abgeleitet werden.

| Modul | W | T | Std. | Lektionen |
| --- | ---: | ---: | ---: | --- |
| Datenmanagement in relationalen Datenbanken | 1 | 5 | 16 | formulare, berichte |
| Gesellschaft und Informatik | 2 | 6 | 8 | soziale-netzwerke, urheberrecht, datenschutz |
| Technische Grundlagen | 3 | 7 | 8 | computergeschichte, rechnerarchitektur |
| Netzwerke realisieren | 4 | 8 | 16 | topologien, protokolle, netzsicherheit |
| Visualisierung von Daten | 5 | 9 | 8 | datenaufbereitung, diagramme |
| Grundlagen der Softwareentwicklung | 6 | – | 24 | struktogramm, datentypen, verzweigung, schleifen, testen |
| Prozedurale Programmierung | 7 | 10 | 8 | funktionen, gueltigkeit |
| Objektorientierte Programmierung | 8 | 11 | 16 | objekte, klassen, vererbung |
| Gestaltung von IT-Anwendungen | 9 | 12 | 8 | ergonomie, barrierefreiheit |
| Modellbildung und Simulation | 10 | 1 | 16 | wirkungsdiagramm, wachstum, simulation |
| Objektorientierte Analyse | 11 | 2 | 8 | ooa-klassen, uml-dynamisch |
| ERP-Systeme – Finanzbuchhaltung | 12 | 13 | 8 | erp-grundlagen, erp-fibu |
| ERP-Systeme – Material- und Produktionswirtschaft | 13 | 14 | 16 | erp-prozesse, stueckliste |
| IT-Projekt | 14 | 15 | 24 | projektmanagement, vorgehensmodelle |
| Entwicklung relationaler Datenbanken | – | 3 | 16 | anomalien, er-modell, relationenmodell, normalformen |
| Implementierung und Nutzung relationaler Datenbanken | – | 4 | 16 | sql-tabellen, sql-abfragen, sql-join, sql-gruppen |

Alle Lektions-IDs tragen das Präfix `fi13-`.

## Was die App leistet und was im Unterricht bleibt

57 Kompetenzerwartungen sind `implemented` (W 26, T 31), 39 `supported` (W 20, T 19). „Supported“ heißt: Die App erklärt und übt das Wissen, die eigentliche Tätigkeit findet mit echten Werkzeugen im Unterricht statt. Das betrifft

- das Anlegen von Formularen und Berichten in einer echten Datenbanksoftware (W LB 1, T LB 5);
- den Zusammenbau eines PCs und die Installation eines Betriebssystems (W LB 3, T LB 7);
- kooperative Netzplanung, die Bewertung und arbeitsteilige Entwicklung von Netzwerklösungen (W LB 4, T LB 8);
- eigenes Programmieren in einer Entwicklungsumgebung, auch von Funktionen, Klassen und Unterklassen (W LB 6–8, T LB 4 und 10–11);
- persönliche Einstellungen in echter Software und die Bewertung ergonomischer Lösungen (W LB 9, T LB 12);
- das Übertragen in eine Modellbildungssoftware und die Bewertung von Simulationsergebnissen (W LB 10, T LB 1);
- Stammdaten und Geschäftsfälle in einer echten Integrierten Unternehmenssoftware (W LB 12–13, T LB 13–14);
- Projektarbeit in Gruppen, iteratives Arbeiten, Präsentation und Reflexion (W LB 14, T LB 15).

Die SQL-Werkstätten werten nur die Abfragen aus, die man dort zusammenstellt; es gibt keinen SQL-Interpreter und keine neue Abhängigkeit. Code ist Python für Datentypen, Kontrollstrukturen und Funktionen, Java für Klassen und Vererbung; der Lehrplan nennt beide als Beispiele.

Neu gegenüber [`informatik-fos-12`](../informatik-fos-12/) ist der Inhalt „Hardware (LAN, WLAN), Router, Switch, Hub, Server“ im Bereich Netzwerke realisieren. Die Lektion `fi13-topologien` erklärt dafür Hub, Switch und Server zusätzlich zu Router, Access Point, WLAN und strukturierter Verkabelung; zwei zusätzliche Karten (`fi13-topologien-switch`, `fi13-topologien-server`) prüfen Switch/Hub und Server.

Sachliche Grundlagen, die nicht aus dem Lehrplan stammen und geprüft werden sollten: die sieben Interaktionsprinzipien der DIN EN ISO 9241-110 in der Fassung von 2020 (mit Hinweis auf die älteren Namen), das WCAG-Kontrastverhältnis (L1 + 0,05) : (L2 + 0,05) mit 4,5 : 1 und 3 : 1, § 22 KUG und die Schutzdauer von 70 Jahren nach § 64 UrhG, die IKR-Konten 2400 FO, 2600 VORST, 2800 BK, 4400 VE, 4800 UST, 5000 UEFE, 6000 AWR, das Barrierefreiheitsstärkungsgesetz ab Juni 2025. Aktuelle Statistiken nennt die App nicht.

## Nachbarstufen und andere Pakete

- Jahrgangsstufe 12 der FOS hat ein eigenes Paket ([`informatik-fos-12`](../informatik-fos-12/)) mit denselben Themen unter den Nummern des Teils 12 (dort W 16 Module, T 14 Module). Die Schulen müssen nach dem Fachprofil festlegen, welche Module in welcher Jahrgangsstufe belegt werden; die Zellen sind getrennt und die Lektionen tragen unterschiedliche IDs (`fi12-…` bzw. `fi13-…`).
- Jahrgangsstufe 11 der FOS hat kein Fach Informatik, sondern KIT ([`kit-fos-11`](../kit-fos-11/)); dort kommen Tabellenkalkulation und IuK-Grundlagen vor. Dieses Paket baut darauf auf, ohne es vorauszusetzen.
- Die Berufsoberschule hat eigene Fachlehrpläne und Pakete ([`informatik-bos-12`](../informatik-bos-12/)); dieses Paket deckt nur die FOS ab.
- Datenbanken und SQL gibt es auch im Paket [`sql`](../sql/) und in Informatik 9 Gymnasium, Objektorientierung in Informatik 10 und 12 Gymnasium. Die Inhalte überschneiden sich, die Zellen sind getrennt.

## Kartenbestand (`de-by`)

In zam-os/zam gibt es keine `de-by`-Zellen für Informatik an FOS oder BOS (geprüft am 2026-12-15 in `tests/fixtures/curriculum/` und `src/kernel/library/bundled-cells.ts`). Die thematisch nahen Zellen sind bereits von den Gymnasiums-Paketen erfasst und bleiben bei der Schulart Gymnasium. Die Zelle deklariert deshalb weder `replaces` noch `retired_items`; eine `replaces-de-by.json` gibt es nicht. Sie hat 43 Atome und 131 Karten (88 Schnellchecks der Stufe 1 und 43 Synthesekarten der Stufe 2) mit frisch erzeugten ULIDs; der Vertrag steht in `informatik-fos-13/tests/fixtures/public-contract.json`.

## Prüfung

```bash
cd informatik-fos-13
npm ci && npx tsc --noEmit && npm test && npm run build && npm run package:zip
node scripts/verify-release.mjs
node scripts/check-curriculum.mjs
cd .. && ZAM_CORE=<file URL> node scripts/validate-cells.mjs informatik-fos-13
```
