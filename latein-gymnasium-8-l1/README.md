# Latein 8 Gymnasium · 1. Fremdsprache (L1)

Lernpaket für das bayerische Gymnasium, Jahrgangsstufe 8, Latein als **erste Fremdsprache (L1)** auf Grundlage des [LehrplanPLUS Bayern](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/latein/1-fremdsprache) (geprüft am 27. November 2026).

## Inhalt und Aufbau

- **8 Etappen, 40 Lektionen** zu allen Lernbereichen (Texte, Wortschatz, Formenlehre, Satzlehre, Kultureller Kontext, Latein 7.5.3 – aktuell, digital, kreativ, Methodik)
- **40 interaktive Inline-SVG-Schaubilder & Labore** (u. a. Pänultima-Silbenwaage, Deponentien-/Semideponentien-/`fieri`-Baukasten, Gerundiv- und Dativus-auctoris-Labor, NcI-Umformer, Hauptsatz-/Relativsatz-Moduslabor, Kaiserzeit-/Christentum-/Europa-Zeitleiste, schematische Limes-Karte, Rechtswaage und Philosophie-Kompass)
- **120 Entdeckerziele** (3 pro Lektion), **80 Kurzaufgaben**, **80 Aufgaben auf zwei Stufen** (Level 1 Anwenden, Level 2 Transfer) mit Musterlösung und Selbsteinschätzung
- **120 verknüpfte ZAM-Karten** in [`cell.json`](cell.json) (`zam-academy:latein-gymnasium-8-l1`)

## Lokal entwickeln und prüfen

```bash
npm ci
npm run dev      # http://localhost:5295/latein-gymnasium-8-l1/
npx tsc --noEmit
npm test
npm run build        # Einzeldatei in dist/index.html
npm run package:zip  # Offline-Paket in release/
```

## Lehrplan- und Bestandsabgleich

The 57 curriculum objectives and the scope of the neighbouring grades are documented in the [coverage report](../docs/latein-gymnasium-8-l1-coverage.md). Cell version `2026.11.2` transfers the approved review history for the predicative gerundive. See the [migration record](replaces-de-by.json).
