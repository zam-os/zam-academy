# Informatik 12 Fachoberschule · ZAM Academy

Eigenständige Lern-App für **Informatik in der Jahrgangsstufe 12 der bayerischen Fachoberschule** nach dem Fachlehrplan Informatik 12 im LehrplanPLUS (gültig ab Schuljahr 2018/19), gebündelt mit der ZAM-Wissenszelle `zam-academy:informatik-fos-12`.

- **Online (nach Merge auf GitHub Pages):** `https://academy.zam-os.org/informatik-fos-12/`
- **ZAM-Zelle:** [`cell.json`](cell.json) (`zam-academy:informatik-fos-12`, 43 Atome, 129 Abrufkarten)
- **Offline-Paket:** `release/ZAM-Academy-Informatik-12-FOS-offline.zip` (eine selbsttragende HTML-Datei ohne Fremd-Requests)

## Zwei Fassungen, ein modularer Lehrplan

Der Fachlehrplan ist modular: Pro Schuljahr werden Lernbereiche mit zusammen 56 Unterrichtsstunden belegt; welche Wahlmodule, legt die Schule fest ([Fachprofil, Abschnitt 3](https://www.lehrplanplus.bayern.de/fachprofil/fos/informatik)). Es gibt zwei Fassungen, zwischen denen die App oben auf dem Lernpfad umschaltet:

| Fassung | Pflicht | Lernbereiche | Lektionen |
| --- | --- | ---: | ---: |
| [Profilfach W, vertiefendes Wahlpflichtfach IW, erweiterndes Wahlpflichtfach S, ABU, G, GH](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/informatik/w-s-abu-g-gh) | LB 1 und LB 2 (relationale Datenbanken) | 16 | 43 |
| [Vertiefendes Wahlpflichtfach T](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/informatik/wahl-t-iw) | LB 1 (Grundlagen der Softwareentwicklung) | 14 | 38 |

Die Fassung T hat dieselben Module unter anderen Nummern; Modellbildung und Simulation sowie Objektorientierte Analyse liegen für T in Jahrgangsstufe 13 und fehlen deshalb dort. Eine Lektion zählt in beiden Fassungen, wenn sie in beiden vorkommt.

| Modul | LB W · LB T | Stunden | Lektionen |
| --- | --- | ---: | ---: |
| Entwicklung relationaler Datenbanken | 1 · 2 | 16 | 4 |
| Implementierung und Nutzung relationaler Datenbanken | 2 · 3 | 16 | 4 |
| Datenmanagement in relationalen Datenbanken | 3 · 4 | 16 | 2 |
| Gesellschaft und Informatik | 4 · 5 | 8 | 3 |
| Technische Grundlagen | 5 · 6 | 8 | 2 |
| Netzwerke realisieren | 6 · 7 | 16 | 3 |
| Visualisierung von Daten | 7 · 8 | 8 | 2 |
| Grundlagen der Softwareentwicklung | 8 · 1 | 24 | 5 |
| Prozedurale Programmierung | 9 · 9 | 8 | 2 |
| Objektorientierte Programmierung | 10 · 10 | 16 | 3 |
| Gestaltung von IT-Anwendungen | 11 · 11 | 8 | 2 |
| Modellbildung und Simulation | 12 · – | 16 | 3 |
| Objektorientierte Analyse | 13 · – | 8 | 2 |
| ERP-Systeme – Finanzbuchhaltung | 14 · 12 | 8 | 2 |
| ERP-Systeme – Material- und Produktionswirtschaft | 15 · 13 | 16 | 2 |
| IT-Projekt | 16 · 14 | 24 | 2 |

Jede Lektion hat

1. eine **Erklärung mit Beispiel und Merksatz** in Schulsprache, Fachbegriffe für die Übersicht **Fachbegriffe** und einen **Schnellcheck** mit drei Antworten;
2. eine **Werkstatt** mit genau drei Aufträgen, die zu Beginn offen sind. 16 Werkstätten rechnen mit einem eigenen Modell (SQL-Abfragen, Verbund und Gruppierung auf einem Shop-Datenbestand, Passwortstärke, Kontrast nach WCAG, Moore-Zeitleiste, Topologien mit Ausfällen, feste IP-Adresse, Umfrage-Bereinigung, Histogramm, quadratische Gleichung mit Struktogramm, Zinseszins-Schleife, Wachstumsmodelle, Räuber-Beute-Simulation, Stückliste, Gantt-Diagramm); die anderen zeigen zu jeder Einstellung eine Zeichnung (Tabellen, ER- und UML-Diagramme, Formulare, Netzpläne, Struktogramme, Buchungssätze);
3. **Aufgaben auf zwei Stufen** (Level 1 geführt mit Hinweis, Level 2 Transfer), mindestens zwei Aufgabenarten je Lektion, in 27 Lektionen zusätzlich generierte Rechenaufgaben.

Der Fortschritt bleibt im Browser (`localStorage`-Schlüssel `informatik_fos12_academy_progress_v1`, `informatik_fos12_path` und `informatik_fos12_theme`).

## Abgrenzung zum Unterricht

41 der 102 Kompetenzerwartungen stehen in [`coverage.json`](coverage.json) als `"status": "supported"`: das Arbeiten in einer echten Datenbanksoftware, Entwicklungsumgebung, Modellbildungssoftware und Integrierten Unternehmenssoftware, der Zusammenbau eines PCs, Gruppen- und Projektarbeit, Präsentation und Reflexion. Die App erklärt und trainiert Begriffe, Modelle, Abläufe und Entscheidungen; die Arbeit mit den echten Werkzeugen bleibt im Unterricht. Programmbeispiele sind in Python (Prozedurales) und Java (Objektorientierung) geschrieben, der Lehrplan lässt die Sprache offen.

Für Informatik an FOS und BOS gibt es keine alten `de-by`-Karten; die Zelle deklariert keine `replaces` und keine `retired_items`, und es gibt keine `replaces-de-by.json`. Details stehen in [`docs/informatik-fos-12-coverage.md`](../docs/informatik-fos-12-coverage.md).

## Entwicklung und Prüfung

```bash
npm ci
npm run dev                  # Entwicklungsserver auf http://localhost:5401/informatik-fos-12/
npm run typecheck
npm test
npm run build
npm run package:zip
node scripts/verify-release.mjs
node scripts/check-curriculum.mjs
```

`node scripts/check-curriculum.mjs` prüft alle 102 Kompetenzerwartungen und alle 117 Inhalte aus [`coverage.json`](coverage.json) wörtlich und in der amtlichen Reihenfolge gegen die gespeicherten Snapshots beider Fachlehrplanseiten in `tests/fixtures/` und deren SHA-256. Paketversion 0.0 ist offen für die Lehrkraftprüfung.
