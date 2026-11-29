# Informatik 9 Gymnasium · ZAM Academy

Eigenständige Lern-App für **Informatik 9 am bayerischen Gymnasium** nach dem [Fachlehrplan Informatik 9 (NTG)](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/informatik) im LehrplanPLUS, gebündelt mit der ZAM-Wissenszelle `zam-academy:informatik-gymnasium-9`.

- **Online (nach Merge auf GitHub Pages):** `https://academy.zam-os.org/informatik-gymnasium-9/`
- **ZAM-Zelle:** [`cell.json`](cell.json) (`zam-academy:informatik-gymnasium-9`, 19 Atome, 57 Abrufkarten)
- **Offline-Paket:** `release/ZAM-Academy-Informatik-9-offline.zip` (eine selbsttragende HTML-Datei ohne Fremd-Requests)

Informatik ist am Gymnasium in den Jahrgangsstufen 6 und 7 ein Schwerpunkt von Natur und Technik (Pakete `informatik-gymnasium-6` und `nt-gymnasium-7`), in 9 und 10 ein Fach der naturwissenschaftlich-technologischen Ausbildungsrichtung (NTG) und in 11 für alle verpflichtend. Einen Fachlehrplan Informatik 8 gibt es nicht. Alle Lektionen tragen deshalb `tracks: ["NTG"]`, alle Atome binden `track: "NTG"`.

## Lernbereiche und Aufbau

| Lernbereich | Stunden (ca.) | Etappe | Lektionen | Karten |
| --- | ---: | --- | ---: | ---: |
| `Inf9 LB 1` Funktionen und Datenflüsse, Tabellenkalkulationsprogramm | 14 | 1 · Funktionen und Tabellenkalkulation | 5 | 15 |
| `Inf9 LB 2` Grundlagen der Datenmodellierung und relationaler Datenbanksysteme | 10 | 2 · Datenbanken und SQL | 3 | 9 |
| `Inf9 LB 3` Grundlagen der objektorientierten Modellierung und Programmierung | 26 | 3 · Objektorientiert modellieren und programmieren | 8 | 24 |
| `Inf9 LB 4` Datenschutz | 6 | 4 · Datenschutz | 3 | 9 |
| **Gesamt** | **56** | **4 Etappen** | **19** | **57** |

Jede Lektion hat

1. eine **Erklärung mit Beispiel und Merksatz** in Schulsprache und einen **Schnellcheck** mit drei Antworten;
2. eine **Werkstatt** mit genau drei Aufträgen, die zu Beginn offen sind: Funktionsmaschine, Klassenfahrt mit Verteiler, Tabellenblatt mit Ausfüllkästchen, Versandkosten mit WENN, Testfälle für Eintrittspreise, Schema-Werkstatt, Abfragen an die Tabelle Mitglied, verknüpfte Bedingungen, Klassen- und Objektkarte, Java-Deklaration, Konto-Objekt, Methodenaufrufe, Sparziel als Struktogramm, fremder Algorithmus zum Ändern, Generalisierungshierarchie, Überschreiben, Erlaubnisvorbehalt, Zugriffsrechte und Data-Mining;
3. **Aufgaben auf zwei Stufen** (`Level 1: geführt`, `Level 2: Transfer`), je drei richtige pro Stufe;
4. Merksätze und Fachbegriffe in der Übersicht **Fachbegriffe**. Der Fortschritt bleibt im Browser (`localStorage`-Schlüssel `informatik_gym9_academy_progress_v1` und `informatik_gym9_theme`).

Die Programmierbeispiele verwenden Java. Die Lernumgebung kann keinen Java-Code übersetzen; Deklarationen, Zuweisungen, Methoden und Vererbung werden gelesen, verfolgt und als kurze Zeilen geschrieben.

## Abgrenzung zum Unterricht

Acht Kompetenzerwartungen stehen in [`coverage.json`](coverage.json) als `"status": "supported"`: Formeln in einem echten Tabellenkalkulationsprogramm umsetzen (LB 1, 4 und 5), Tabellen in einem Datenbanksystem anlegen (LB 2, 2), Implementieren in einer Entwicklungsumgebung (LB 3, 2, 3, 5 und 8) und das eigene Verhalten im Netz (LB 4, 2). Die App trainiert Begriffe, Modelle, Formeln, Abfragen und das Lesen von Code; das Arbeiten mit echter Software bleibt im Unterricht.

## Bestehende ZAM-Karten (`replaces-de-by.json`)

[`replaces-de-by.json`](replaces-de-by.json) enthält die von Thomas am 2026-11-29 freigegebene Zuordnung (`"status": "approved"`) für die acht Karten von `de-by:gymnasium-8-informatik-relationale-datenbanken-sql-modellierung` und `de-by:gymnasium-9-informatik-oop-klassen-vererbung-algorithmen`: 2 × A (Primärschlüssel, WHERE), 0 × B, 6 × C `keep-active`. Die beiden Nachfolger in [`cell.json`](cell.json) tragen `replaces`, `retired_items` gibt es nicht. `scripts/validate-migration.mjs` prüft die Übernahme mit zam-core. Details in [`docs/informatik-gymnasium-9-coverage.md`](../docs/informatik-gymnasium-9-coverage.md).

## Entwicklung und Prüfung

```bash
npm ci
npm run dev                  # Entwicklungsserver auf http://localhost:5309/informatik-gymnasium-9/
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/verify-release.mjs
node scripts/check-curriculum.mjs
ZAM_CORE=file:///<pfad-zu-zam-core>/dist/index.js node scripts/validate-migration.mjs
```
