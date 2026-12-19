# Wirtschaft 11 Fachoberschule · ZAM Academy

Eigenständige Lern-App für die **profilbildenden Wirtschaftsfächer der Ausbildungsrichtung Wirtschaft (W) an der bayerischen Fachoberschule, Jahrgangsstufe 11**, gebündelt mit der ZAM-Wissenszelle `zam-academy:wirtschaft-fos-11`. Das Paket folgt zwei Fachlehrplänen im LehrplanPLUS:

- [Betriebswirtschaftslehre 11 (W)](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/betriebswirtschaftslehre), **gültig ab Schuljahr 2026/27** (vier Lernbereiche).
- [Volkswirtschaftslehre 11 (W)](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/volkswirtschaftslehre), gültig ab Schuljahr 2017/18 (drei Lernbereiche); ein neuerer VWL-Fachlehrplan ist nicht veröffentlicht, dieser Plan ist für die Jahrgangsstufe 11 weiterhin gültig.

- **Online (nach Merge auf GitHub Pages):** `https://academy.zam-os.org/wirtschaft-fos-11/`
- **ZAM-Zelle:** [`cell.json`](cell.json) (`zam-academy:wirtschaft-fos-11`, 35 Atome, 70 Abrufkarten)
- **Offline-Paket:** `release/ZAM-Academy-Wirtschaft-11-FOS-offline.zip` (eine selbsttragende HTML-Datei ohne Fremd-Requests)

Der ältere Fachlehrplan [Betriebswirtschaftslehre/Rechnungswesen 11 (W)](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/bwl-rechnungswesen) (gültig ab 2017/18, fünf Lernbereiche mit Personal und Geschäftsbuchführung) gilt für die auslaufenden Kohorten und ist **nicht** Grundlage dieses Pakets. Der aktuelle BWL-Plan verlangt keine Buchungssätze, sondern die Analyse von Bilanz und GuV; die Rechenwerkstatt prüft deshalb Zahlenfelder, nicht Soll/Haben.

## Lernbereiche und Aufbau

| Fachlehrplan | Lernbereich | Stunden (ca.) | Etappe | Lektionen | Karten |
| --- | --- | ---: | --- | ---: | ---: |
| BWL | `LB 1` Unternehmen und Ziele | 12 | 1 · Unternehmen und Ziele | 4 | 8 |
| BWL | `LB 2` Material beschaffen | 22 | 2 · Material beschaffen | 5 | 10 |
| BWL | `LB 3` Bilanz und GuV analysieren | 22 | 3 · Bilanz und GuV | 7 | 14 |
| BWL | `LB 4` Vollkostenrechnung | 28 | 4 · Vollkostenrechnung | 7 | 14 |
| VWL | `LB 1` Ökonomisches Denken | 10 | 5 · Ökonomisches Denken | 4 | 8 |
| VWL | `LB 2` Vollkommener Markt | 18 | 6 · Vollkommener Markt | 4 | 8 |
| VWL | `LB 3` Unvollkommener Markt | 28 | 7 · Unvollkommener Markt | 4 | 8 |
| **Gesamt** | | **140** | **7 Etappen** | **35** | **70** |

Jede Lektion hat

1. eine **Erklärung mit Beispiel und Merksatz** in Schulsprache und einen **Schnellcheck** mit drei Antworten;
2. eine **Fallwerkstatt**, die zu Beginn offen ist und Fälle den passenden Kategorien zuordnet;
3. bei rechenbaren Lektionen ein **veränderbares Labor** (13 Modelle: ABC-Analyse, Bezugskalkulation, optimale Bestellmenge, Nutzwertanalyse, Bilanzveränderung, GuV-Staffel, BAB, Maschinenstundensatz, Angebotskalkulation, Nachfrage, Marktmodell, unvollkommenes Polypol, Preisgrenze) und **Rechenaufgaben auf zwei Stufen** (`Level 1: geführt`, `Level 2: Transfer`), je drei richtige pro Stufe;
4. eine **eigene Begründung** als lokale Schreibaufgabe mit Musterbeispiel und drei Kriterien (nicht automatisch bewertet). Der Fortschritt bleibt im Browser (`localStorage`-Schlüssel `wirtschaft_fos11_academy_progress_v1` und `wirtschaft_fos11_theme`).

## Abgrenzung zum Unterricht

Alle 35 Kompetenzerwartungen stehen in [`coverage.json`](coverage.json) als `"status": "implemented"`; die Nachweise benennen, was nur im Kurs geschehen kann: die eigene Recherche in aktuellen Geschäfts- und Nachhaltigkeitsberichten sowie amtlichen Statistiken (die App verlinkt offizielle Quellen und gibt keine aktuellen Zahlen aus dem Gedächtnis), Diskussionen und Präsentationen, und die eigene Tabellenkalkulationssoftware für die Angebotskalkulation (das Labor ist das digitale Hilfsmittel des Pakets). Die Jahrgangsstufe 11 ist nicht Gegenstand der Abschlussprüfung; die Zelle bindet `exam_relevant: false`.

Für diese Fächer und diese Schulart gibt es keine alten `de-by`-Karten; die Zelle deklariert deshalb keine `replaces` und keine `retired_items`, und es gibt keine `replaces-de-by.json`.

## Entwicklung und Prüfung

```bash
npm ci
npm run dev                  # Entwicklungsserver auf http://localhost:5366/wirtschaft-fos-11/
npm run typecheck
npm test
npm run build
npm run package:zip
node scripts/verify-release.mjs
node scripts/check-curriculum.mjs
ZAM_CORE=<file URL of zam-core's dist/index.js> node scripts/validate-cell.mjs
```

`node scripts/check-curriculum.mjs` prüft alle 35 Kompetenzerwartungen aus [`coverage.json`](coverage.json) wörtlich gegen die gespeicherten Snapshots der beiden Fachlehrpläne in `tests/fixtures/` und deren SHA-256 (BWL 23, VWL 12; 0 nicht gefunden). Die Zuordnung und die Abgrenzung zum Unterricht stehen in [`docs/wirtschaft-fos-11-coverage.md`](../docs/wirtschaft-fos-11-coverage.md). Paketversion 0.0 ist offen für die Lehrkraftprüfung.
