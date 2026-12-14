# Informatik 12 Berufsoberschule (Bayern) · ZAM Academy

Interaktives Lernpaket für das Fach **Informatik in Jahrgangsstufe 12 der Berufsoberschule (BOS)** nach dem bayerischen **LehrplanPLUS** (gültig ab Schuljahr 2018/19).

Das Paket deckt beide offiziellen Ausprägungen ab und ordnet die Pflicht-Lernbereiche der gewählten Ausprägung automatisch an den Anfang des Lernpfads:

- **Profilfach W · vertiefendes Wahlpflichtfach IW · erweiterndes Wahlpflichtfach S, ABU, GH** (`abu-s-w-gh`): 16 Lernbereiche (32 Lektionen), Pflicht: LB 1–2 Relationale Datenbanken (ca. 32 Std.), optional: LB 3–16 inkl. Modellbildung & Simulation und Objektorientierte Analyse.
- **Vertiefendes Wahlpflichtfach T** (`wahl-t-iw`): 14 Lernbereiche (29 Lektionen), Pflicht: LB 1 Grundlagen der Softwareentwicklung (ca. 24 Std.), optional: LB 2–14.

## Inhalte im Überblick

| Themenbereich | W / IW / S / ABU / GH | T | Lektionen |
| --- | --- | --- | --- |
| Entwicklung relationaler Datenbanken | LB 1 (Pflicht · 16 Std.) | LB 2 (opt.) | 3 |
| Implementierung und Nutzung relationaler Datenbanken | LB 2 (Pflicht · 16 Std.) | LB 3 (opt.) | 2 |
| Datenmanagement in relationalen Datenbanken | LB 3 (opt. · 16 Std.) | LB 4 (opt.) | 2 |
| Gesellschaft und Informatik | LB 4 (opt. · 8 Std.) | LB 5 (opt.) | 2 |
| Technische Grundlagen | LB 5 (opt. · 8 Std.) | LB 6 (opt.) | 2 |
| Netzwerke realisieren | LB 6 (opt. · 16 Std.) | LB 7 (opt.) | 2 |
| Visualisierung von Daten | LB 7 (opt. · 8 Std.) | LB 8 (opt.) | 1 |
| Grundlagen der Softwareentwicklung | LB 8 (opt. · 24 Std.) | LB 1 (Pflicht) | 4 |
| Prozedurale Programmierung | LB 9 (opt. · 8 Std.) | LB 9 (opt.) | 1 |
| Objektorientierte Programmierung | LB 10 (opt. · 16 Std.) | LB 10 (opt.) | 2 |
| Gestaltung von IT-Anwendungen | LB 11 (opt. · 8 Std.) | LB 11 (opt.) | 1 |
| Modellbildung und Simulation | LB 12 (opt. · 16 Std.) | — | 2 |
| Objektorientierte Analyse | LB 13 (opt. · 8 Std.) | — | 1 |
| ERP-Systeme – Finanzbuchhaltung | LB 14 (opt. · 8 Std.) | LB 12 (opt.) | 2 |
| ERP-Systeme – Material- und Produktionswirtschaft | LB 15 (opt. · 16 Std.) | LB 13 (opt.) | 2 |
| IT-Projekt | LB 16 (opt. · 24 Std.) | LB 14 (opt.) | 3 |

Jede der **32 Lektionen** bietet ein dreiteiliges interaktives Inline-SVG-Schaubild, ein durchgearbeitetes Beispiel, Merksatz und Fachbegriffe, einen Schnellcheck, eine eigene interaktive SVG-Werkstatt mit drei erreichbaren Aufträgen sowie zwei zweistufige Aufgabengeneratoren (Level 1 geführt, Level 2 Transfer). Die zugehörige ZAM-Zelle (`cell.json`) umfasst **32 Atome und 96 Karten** mit kuratierten Distraktoren.

## Entwicklung und Prüfung

```bash
npm ci
npm run dev           # lokaler Entwicklungsserver auf Port 5405
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/check-curriculum.mjs
node scripts/verify-release.mjs
```

Siehe auch [Lehrplanabgleich und Bestandsprüfung](../docs/informatik-bos-12-coverage.md).
