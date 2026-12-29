# Informatik 6 Gymnasium · ZAM Academy

Eigenständige Lern-App für **Natur und Technik 6 – Schwerpunkt Informatik** am bayerischen Gymnasium ([LehrplanPLUS Bayern, `NT6 2`](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/6/nt_gym)) in der gezeichneten **Objekt-Werkstatt** mit Nora und Lukas, gebündelt mit der ZAM-Wissenszelle `zam-academy:informatik-gymnasium-6`.

- **Online (nach Merge auf GitHub Pages):** `https://academy.zam-os.org/informatik-gymnasium-6/`
- **ZAM-Zelle:** [`cell.json`](cell.json) (`zam-academy:informatik-gymnasium-6`, 12 Atome, 36 Abrufkarten)
- **Offline-Paket:** `release/ZAM-Academy-Informatik-6-offline.zip` (einzelne selbsttragende HTML-Datei ohne Fremd-Requests)

## Lernbereiche und Aufbau

Die App deckt alle drei Teilbereiche des Schwerpunkts Informatik (`NT6 2`, ca. 28 Std.) für alle Ausbildungsrichtungen ab:

| Lernbereich | Stunden (ca.) | Deck in der Objekt-Werkstatt | Lektionen | Karten |
| --- | ---: | --- | ---: | ---: |
| `NT6 2.1` Informationsdarstellung mit Grafik-, Text- und Multimediadokumenten | 18 | 1 · Objekte & Dokumente (Teal) | 7 | 21 |
| `NT6 2.2` Projekt: Multimediapräsentation | 5 | 2 · Präsentation & Recht (Amber) | 2 | 6 |
| `NT6 2.3` Hierarchische Informationsstrukturen – Dateisystem | 5 | 3 · Dateibaum & Pfade (Indigo) | 3 | 9 |
| **Gesamt** | **28** | **3 Decks · 12 Module** | **12** | **36** |

Jede der 12 Lektionen führt durch **fünf kurze Schritte**:

1. **Entdecken:** eigenes reagierendes Bild mit direkter Aktion (Tippen, Wählen, Schieben oder schrittweises Auslösen).
2. **Verstehen:** drei kurze Stücke mit je einem Gedanken plus Merksatz und ausklappbaren Fachbegriffen („Alles noch einmal lesen“ bleibt vollständig erhalten).
3. **Werkstatt:** interaktives 800×440-SVG-Labor mit genau **drei Zielen** (zum Start unerfüllt) und 8 direkt ziehbaren Griffen (Maus, Finger und Pfeiltasten): Punktnotations-Objekt, Diagramm-Vergleich, Vektor-/Pixel-Lupe, Ebenen- und Gruppenwerkstatt, Textdokument-Lineal, Multimediadokument-Modi, Folien-Prüfer, 6-Fälle-Urheberrechtswerkstatt, Baumdiagramm, Dateisystem-OOP-Ansicht und Pfad-Navigator.
4. **Üben:** **eine Aufgabenreihe** ohne Stufenwahl — Schnellcheck und 3 Pflichtaufgaben mit Tipp (reichen zusammen mit der Werkstatt für den Lektionsabschluss und das Modul), gefolgt von 2 schwereren, freiwilligen Bonusaufgaben ohne Vorab-Tipp (Hilfe erst nach falscher Antwort).
5. **Zeigen:** eigene Erklärung am eingestellten Modell mit möglichem Muster, Selbstprüfliste, Werkstattkarte für den **Werkstatt-Ordner** und Datenschutz-Hinweis am Eingabefeld.

Lokale Speicherung erfolgt ausschließlich im Browser (`informatik_gym6_academy_progress_v1`, `informatik_gym6_theme`, `informatik_gym6_motion`). Bestehende Lernstände aus Version 0.0 (einschließlich fertiger Lektionen aus dem früheren Level 2) sowie alte Links mit `&level=1` oder `&level=2` bleiben kompatibel; ein Bonus beendet niemals eine halb fertige Lektion aus dem früheren Level 2.

## Abgrenzung zum Präsenzunterricht

Drei praktische Kompetenzerwartungen aus dem LehrplanPLUS sind in [`coverage.json`](coverage.json) als `"status": "supported"` eingestuft:

- `NT6 2.1.6` (*nutzen situationsgerecht Grafik-, Text- und Präsentationsprogramme …*)
- `NT6 2.2.1` (*erstellen unter Einhaltung der Qualitätskriterien eine adressatengerechte Multimediapräsentation …*)
- `NT6 2.3.4` (*nutzen ein Dateisystem zur zielgerichteten Speicherung und Wiederauffindung …*)

Die App trainiert die zugehörigen Fachbegriffe, Werkzeugeinstellungen, Gestaltungsregeln, Urheberrechts- und Pfadregeln interaktiv; das eigenständige Erstellen echter Dateien und Ordner auf Schulrechnern sowie freie Vorträge bleiben im Unterricht.

## Bestehende ZAM-Karten (`replaces-de-by.json`)

[`replaces-de-by.json`](replaces-de-by.json) enthält die von Thomas am 2026-11-15 freigegebene Zuordnung (`"status": "approved"`) zu den 8 Karten von `de-by:gymnasium-6-natur-technik-informatik-vektorgrafik-texte`: 2 Kategorie-A-Übernahmen und 6 aktiv bleibende Kategorie-C-Karten. Ab Zellversion 2026.11.2 tragen die beiden Nachfolger in [`cell.json`](cell.json) je ein `replaces`; `retired_items` gibt es nicht. Weitere Details stehen in [`docs/informatik-gymnasium-6-coverage.md`](../docs/informatik-gymnasium-6-coverage.md).

## Entwicklung und Prüfung

```bash
npm ci
npm run dev                  # Entwicklungsserver auf http://localhost:5251/informatik-gymnasium-6/
npx tsc --noEmit
NODE_OPTIONS=--no-experimental-webstorage npm test
npm run build
npm run package:zip
node scripts/verify-release.mjs
node scripts/check-curriculum.mjs
node scripts/verify-browser.mjs
ZAM_CORE=file:///<pfad-zu-zam-core>/dist/index.js node scripts/validate-migration.mjs
```
