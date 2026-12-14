# Informatik 12 Fachoberschule: Lehrplanabgleich und Kartenbestand

Paket: [`informatik-fos-12/`](../informatik-fos-12/) · Zelle `zam-academy:informatik-fos-12` · Stand 2026-12-13

## Quellen

| Fassung | Seite | Snapshot | SHA-256 |
| --- | --- | --- | --- |
| Profilfach W, vertiefendes Wahlpflichtfach IW, erweiterndes Wahlpflichtfach S, ABU, G, GH | https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/informatik/w-s-abu-g-gh | `informatik-fos-12/tests/fixtures/curriculum-w-s-abu-g-gh.html.gz` | `8dea76f64b6a833691292e72c20c85f2abde4be51182ce0b72115868079f8d90` |
| Vertiefendes Wahlpflichtfach T | https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/informatik/wahl-t-iw | `informatik-fos-12/tests/fixtures/curriculum-t.html.gz` | `3d82662e17b04ba683a8fb20d1ddd8c58c7f9256532383f3314747469a6512a5` |

Beide Seiten wurden am 2026-12-13 live abgerufen (`curl -sL --compressed -A "Mozilla/5.0"`); der Hash gilt für die unkomprimierten HTML-Bytes. Die naheliegende Adresse `fachlehrplan/fos/12/informatik` leitet auf die Startseite um; die beiden Adressen oben stammen aus dem CDX-Index der Wayback Machine. Die Seite `wahl-t-iw` heißt inzwischen „Informatik 12 (vertiefendes Wahlpflichtfach T)“; IW steht jetzt in der anderen Fassung. Die Modulregeln stehen im [Fachprofil Informatik](https://www.lehrplanplus.bayern.de/fachprofil/fos/informatik), Abschnitt 3.

`node informatik-fos-12/scripts/check-curriculum.mjs` liest beide Snapshots, prüft den Hash und vergleicht jede Kompetenzerwartung und jeden Inhalt wörtlich und in amtlicher Reihenfolge mit [`coverage.json`](../informatik-fos-12/coverage.json): 102 Kompetenzerwartungen (W 54, T 48) und 117 Inhalte (W 62, T 55), 0 nicht gefunden. Querverweise in `<dialog>`-Elementen werden vorher entfernt; `&ndash;` wird als „–“ gelesen. Der Tippfehler „Ressoucen“ im T-Plan (LB 13) ist wörtlich übernommen.

## Aufbau

- 56 Unterrichtsstunden je Schuljahr, modular. Fassung W, IW, S, ABU, G, GH: LB 1 und LB 2 (je 16 Std.) Pflicht, dazu Wahlmodule für 24 Std. Fassung T: LB 1 Grundlagen der Softwareentwicklung (24 Std.) Pflicht, der Rest Wahlmodule.
- Die Fassung T enthält 14 der 16 Module unter anderen Nummern. Modellbildung und Simulation (W LB 12) und Objektorientierte Analyse (W LB 13) sind für T Pflicht in Jahrgangsstufe 13 und fehlen in T 12.
- Die App enthält alle Module, weil die Schule die Wahlmodule festlegt. Jede Etappe trägt „Pflichtmodul“ oder „Wahlmodul“ und das Label `Inf12 LB n · ca. h Std. · Pflichtmodul` bzw. `· Wahlmodul` der gewählten Fassung. Die ZAM-Atome binden jede Lektion an die Ausbildungsrichtungen, deren Fassung sie enthält: W, IW, S, ABU, G, GH mit der W-Nummer und T mit der T-Nummer. Die fünf Lektionen der Module Modellbildung und Simulation und Objektorientierte Analyse sind nur an die sechs Richtungen der Fassung W gebunden.
- Alle Lehrplanbindungen tragen `exam_relevant: false`. Die ISB-Snapshots enthalten keine Prüfungsangaben; nach unserem Stand ist Informatik in Jahrgangsstufe 12 kein Fach der Fachabiturprüfung. Das ist bei der Lehrkraftprüfung zu bestätigen.

| Modul | W | T | Std. | Lektionen |
| --- | ---: | ---: | ---: | --- |
| Entwicklung relationaler Datenbanken | 1 | 2 | 16 | anomalien, er-modell, relationenmodell, normalformen |
| Implementierung und Nutzung relationaler Datenbanken | 2 | 3 | 16 | sql-tabellen, sql-abfragen, sql-join, sql-gruppen |
| Datenmanagement in relationalen Datenbanken | 3 | 4 | 16 | formulare, berichte |
| Gesellschaft und Informatik | 4 | 5 | 8 | soziale-netzwerke, urheberrecht, datenschutz |
| Technische Grundlagen | 5 | 6 | 8 | computergeschichte, rechnerarchitektur |
| Netzwerke realisieren | 6 | 7 | 16 | topologien, protokolle, netzsicherheit |
| Visualisierung von Daten | 7 | 8 | 8 | datenaufbereitung, diagramme |
| Grundlagen der Softwareentwicklung | 8 | 1 | 24 | struktogramm, datentypen, verzweigung, schleifen, testen |
| Prozedurale Programmierung | 9 | 9 | 8 | funktionen, gueltigkeit |
| Objektorientierte Programmierung | 10 | 10 | 16 | objekte, klassen, vererbung |
| Gestaltung von IT-Anwendungen | 11 | 11 | 8 | ergonomie, barrierefreiheit |
| Modellbildung und Simulation | 12 | – | 16 | wirkungsdiagramm, wachstum, simulation |
| Objektorientierte Analyse | 13 | – | 8 | ooa-klassen, uml-dynamisch |
| ERP-Systeme – Finanzbuchhaltung | 14 | 12 | 8 | erp-grundlagen, erp-fibu |
| ERP-Systeme – Material- und Produktionswirtschaft | 15 | 13 | 16 | erp-prozesse, stueckliste |
| IT-Projekt | 16 | 14 | 24 | projektmanagement, vorgehensmodelle |

Alle Lektions-IDs tragen das Präfix `fi12-`.

## Was die App leistet und was im Unterricht bleibt

61 Kompetenzerwartungen sind `implemented`, 41 `supported`. „Supported“ heißt: Die App erklärt und übt das Wissen, die eigentliche Tätigkeit findet mit echten Werkzeugen im Unterricht statt. Das betrifft

- das Anlegen von Tabellen, Formularen und Berichten in einer Datenbanksoftware (W LB 2, LB 3);
- Zusammenbau eines PCs und Installation eines Betriebssystems (W LB 5);
- kooperative Netzplanung (W LB 6);
- eigenes Programmieren in einer Entwicklungsumgebung, auch von Funktionen, Klassen und Unterklassen (W LB 8 bis 10);
- persönliche Einstellungen in echter Software (W LB 11);
- das Übertragen in eine Modellbildungssoftware (W LB 12);
- Stammdaten und Geschäftsfälle in einer echten Integrierten Unternehmenssoftware (W LB 14, 15);
- Projektarbeit in Gruppen, iteratives Arbeiten, Präsentation und Reflexion (W LB 16).

Die SQL-Werkstätten werten nur die Abfragen aus, die man dort zusammenstellt; es gibt keinen SQL-Interpreter und keine neue Abhängigkeit (das Paket `sql` nutzt sql.js, dieses Paket nicht). Code ist Python für Datentypen, Kontrollstrukturen und Funktionen, Java für Klassen und Vererbung; der Lehrplan nennt beide als Beispiele.

Sachliche Grundlagen, die nicht aus dem Lehrplan stammen und geprüft werden sollten: die sieben Interaktionsprinzipien der DIN EN ISO 9241-110 in der Fassung von 2020 (mit Hinweis auf die älteren Namen), das WCAG-Kontrastverhältnis (L1 + 0,05) : (L2 + 0,05) mit 4,5 : 1 und 3 : 1, § 22 KUG und die Schutzdauer von 70 Jahren nach § 64 UrhG, die IKR-Konten 2400 FO, 2600 VORST, 2800 BK, 4400 VE, 4800 UST, 5000 UEFE, 6000 AWR, das Barrierefreiheitsstärkungsgesetz ab Juni 2025. Aktuelle Statistiken nennt die App nicht.

## Nachbarstufen und andere Pakete

- Jahrgangsstufe 11 der FOS hat kein Fach Informatik, sondern KIT ([`kit-fos-11`](../kit-fos-11/)); dort kommen Tabellenkalkulation und IuK-Grundlagen vor. Dieses Paket baut darauf auf, ohne es vorauszusetzen.
- Jahrgangsstufe 13: Der Fachlehrplan Informatik 13 ist noch nicht als Paket umgesetzt. Für T sind dort Objektorientierte Analyse und Modellbildung und Simulation Pflicht; die Lektionen dieses Pakets können dafür wiederverwendet werden.
- Das Fachprofil nennt den Fachlehrplan „Informatik der Beruflichen Oberschule“. Ob die BOS 12 denselben Fachlehrplan nutzt, ist nicht geprüft; dieses Paket deckt nur die FOS ab.
- Datenbanken und SQL gibt es auch im Paket [`sql`](../sql/) und in Informatik 9 Gymnasium, Objektorientierung in Informatik 10 und 12 Gymnasium. Die Inhalte überschneiden sich, die Zellen sind getrennt.

## Kartenbestand (`de-by`)

In zam-os/zam gibt es keine `de-by`-Zellen für Informatik an FOS oder BOS (`tests/fixtures/curriculum/` und `src/kernel/library/bundled-cells.ts`, Stand `main` am 2026-12-13). Die thematisch nahe Zelle `de-by-gymnasium-8-informatik-relationale-datenbanken-sql-modellierung-kvt` ist bereits von [`informatik-gymnasium-9`](../informatik-gymnasium-9/) erfasst und bleibt bei der Schulart Gymnasium. Die Zelle deklariert deshalb weder `replaces` noch `retired_items`; eine `replaces-de-by.json` gibt es nicht.

## Prüfung

```bash
cd informatik-fos-12
npm ci && npx tsc --noEmit && npm test && npm run build && npm run package:zip
node scripts/verify-release.mjs
node scripts/check-curriculum.mjs
cd .. && ZAM_CORE=<file URL> node scripts/validate-cells.mjs informatik-fos-12
```
