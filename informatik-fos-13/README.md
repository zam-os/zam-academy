# Informatik 13 Fachoberschule · ZAM Academy

Eigenständige Lern-App für **Informatik in der Jahrgangsstufe 13 der bayerischen Fachoberschule** nach dem Fachlehrplan Informatik 13 im LehrplanPLUS (gültig ab Schuljahr 2019/20), gebündelt mit der ZAM-Wissenszelle `zam-academy:informatik-fos-13`.

- **Online (nach Merge auf GitHub Pages):** `https://academy.zam-os.org/informatik-fos-13/`
- **ZAM-Zelle:** [`cell.json`](cell.json) (`zam-academy:informatik-fos-13`, 43 Atome, 131 Abrufkarten)
- **Offline-Paket:** `release/ZAM-Academy-Informatik-13-FOS-offline.zip` (eine selbsttragende HTML-Datei ohne Fremd-Requests)

## Zwei Fassungen, ein modularer Lehrplan

Der Fachlehrplan ist modular: Pro Schuljahr werden Lernbereiche mit zusammen 56 Unterrichtsstunden belegt; welche Wahlmodule die Schule wählt, regelt das [Fachprofil, Abschnitt 3](https://www.lehrplanplus.bayern.de/fachprofil/fos/informatik). In Jahrgangsstufe 13 ist in den Ausbildungsrichtungen W, IW, S, ABU, G und GH die Wahl der Lernbereiche frei (empfohlen wird Objektorientierte Analyse); im vertiefenden Wahlpflichtfach T sind Modellbildung und Simulation sowie Objektorientierte Analyse Pflicht. Die App schaltet oben auf dem Lernpfad zwischen beiden Fassungen um:

| Fassung | Pflicht | Lernbereiche | Lektionen |
| --- | --- | ---: | ---: |
| Vertiefendes Wahlpflichtfach IW, erweiterndes Wahlpflichtfach S, ABU, G, W, GH | keine; freie Wahl aus den 14 Lernbereichen | 14 | 35 |
| Vertiefendes Wahlpflichtfach T | LB 1 und LB 2 (Modellbildung und Simulation, Objektorientierte Analyse) | 15 | 38 |

Grundlagen der Softwareentwicklung steht nur in der Fassung W, IW, S, ABU, G, GH; Entwicklung relationaler Datenbanken und Implementierung und Nutzung relationaler Datenbanken stehen nur in der Fassung T. Die übrigen 30 Lektionen sind beiden Fassungen gemeinsam, unter anderen Lernbereichsnummern.

| Modul | LB W · LB T | Stunden | Lektionen |
| --- | --- | ---: | --- |
| Datenmanagement in relationalen Datenbanken | 1 · 5 | 16 | 2 |
| Gesellschaft und Informatik | 2 · 6 | 8 | 3 |
| Technische Grundlagen | 3 · 7 | 8 | 2 |
| Netzwerke realisieren | 4 · 8 | 16 | 3 |
| Visualisierung von Daten | 5 · 9 | 8 | 2 |
| Grundlagen der Softwareentwicklung | 6 · – | 24 | 5 |
| Prozedurale Programmierung | 7 · 10 | 8 | 2 |
| Objektorientierte Programmierung | 8 · 11 | 16 | 3 |
| Gestaltung von IT-Anwendungen | 9 · 12 | 8 | 2 |
| Modellbildung und Simulation | 10 · 1 | 16 | 3 |
| Objektorientierte Analyse | 11 · 2 | 8 | 2 |
| ERP-Systeme – Finanzbuchhaltung | 12 · 13 | 8 | 2 |
| ERP-Systeme – Material- und Produktionswirtschaft | 13 · 14 | 16 | 2 |
| IT-Projekt | 14 · 15 | 24 | 2 |
| Entwicklung relationaler Datenbanken | – · 3 | 16 | 4 |
| Implementierung und Nutzung relationaler Datenbanken | – · 4 | 16 | 4 |

Jede Lektion hat

1. eine **Erklärung mit Beispiel und Merksatz** in Schulsprache, Fachbegriffe für die Übersicht **Fachbegriffe** und einen **Schnellcheck** mit drei Antworten;
2. eine **Werkstatt** mit genau drei Aufträgen, die zu Beginn offen sind. 16 Werkstätten rechnen mit einem eigenen Modell (SQL-Abfragen, Verbund und Gruppierung auf einem Shop-Datenbestand, Passwortstärke, Kontrast nach WCAG, Moore-Zeitleiste, Topologien mit Ausfällen, feste IP-Adresse, Umfrage-Bereinigung, Histogramm, quadratische Gleichung mit Struktogramm, Zinseszins-Schleife, Wachstumsmodelle, Räuber-Beute-Simulation, Stückliste, Gantt-Diagramm); die anderen zeigen zu jeder Einstellung eine Zeichnung (Tabellen, ER- und UML-Diagramme, Formulare, Netzpläne, Struktogramme, Buchungssätze);
3. **Aufgaben auf zwei Stufen** (Level 1 geführt mit Hinweis, Level 2 Transfer), mindestens zwei Aufgabenarten je Lektion, in 27 Lektionen zusätzlich generierte Rechenaufgaben.

Der Fortschritt bleibt im Browser (`localStorage`-Schlüssel `informatik_fos13_academy_progress_v1`, `informatik_fos13_path` und `informatik_fos13_theme`).

## Abgrenzung zum Unterricht

39 der 96 Kompetenzerwartungen stehen in [`coverage.json`](coverage.json) als `"status": "supported"`: das Arbeiten in einer echten Datenbanksoftware, Entwicklungsumgebung, Modellbildungssoftware und Integrierten Unternehmenssoftware, der Zusammenbau eines PCs, kooperative Netzplanung, Gruppen- und Projektarbeit, Präsentation und Reflexion. Die App erklärt und trainiert Begriffe, Modelle, Abläufe und Entscheidungen; die Arbeit mit den echten Werkzeugen bleibt im Unterricht. Programmbeispiele sind in Python (Grundlagen der Softwareentwicklung, Prozedurales) und Java (Objektorientierung) geschrieben, der Lehrplan lässt die Sprache offen.

Für Informatik an FOS und BOS gibt es keine alten `de-by`-Karten; die Zelle deklariert keine `replaces` und keine `retired_items`, und es gibt keine `replaces-de-by.json`. Details stehen in [`docs/informatik-fos-13-coverage.md`](../docs/informatik-fos-13-coverage.md).

## Entwicklung und Prüfung

```bash
npm ci
npm run dev                  # Entwicklungsserver auf http://localhost:5416/informatik-fos-13/
npm run typecheck
npm test
npm run build
npm run package:zip
node scripts/verify-release.mjs
node scripts/check-curriculum.mjs
```

`node scripts/check-curriculum.mjs` prüft alle 96 Kompetenzerwartungen und alle 111 Inhalte aus [`coverage.json`](coverage.json) wörtlich und in der amtlichen Reihenfolge gegen die gespeicherten Snapshots beider Fachlehrplanseiten in `tests/fixtures/` und deren SHA-256. Paketversion 0.0 ist offen für die Lehrkraftprüfung.
