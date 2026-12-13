# Wirtschaft 12 Fachoberschule · ZAM Academy

Lernpaket für die beiden profilbildenden Wirtschaftsfächer der bayerischen Fachoberschule, Jahrgangsstufe 12, Ausbildungsrichtung Wirtschaft (W):

- **Betriebswirtschaftslehre 12 (W)** nach dem aktuellen Fachlehrplan (gültig ab Schuljahr 2027/28, Fachabiturprüfungsfach): vier Lernbereiche, 20 Lektionen.
- **Volkswirtschaftslehre 12 (W)** nach dem gültigen Fachlehrplan (ab Schuljahr 2018/19): vier Lernbereiche, 12 Lektionen.

Insgesamt umfasst das Paket **32 Lektionen** in **8 Lernbereichen**, **32 interaktive dreiteilige SVG-Schaubilder**, **19 Live-SVG-Labore** (mit 57 erreichbaren Entdeckerzielen), **19 zweistufige Rechenaufgabengeneratoren**, eine integrierte **Formelsammlung & Begriffsübersicht** sowie **96 ZAM-Wiederholungskarten** in [`cell.json`](cell.json).

## Inhalt im Überblick

| Fach | Lernbereich | Stunden | Lektionen |
| --- | --- | ---: | ---: |
| BWL | 1 Jahresabschluss und Bewertung | 44 | 4 |
| BWL | 2 Teilkostenrechnung | 32 | 7 |
| BWL | 3 Investition und Finanzierung | 32 | 4 |
| BWL | 4 Personal führen und entwickeln | 32 | 5 |
| VWL | 1 Wirtschaftswachstum | 22 | 3 |
| VWL | 2 Einkommen und Vermögen | 16 | 3 |
| VWL | 3 Geldpolitik und Preisniveau | 24 | 3 |
| VWL | 4 Internationale Verflechtungen | 22 | 3 |

## Entwickeln und Prüfen

```bash
npm ci
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/verify-release.mjs
node scripts/check-curriculum.mjs
```

Entwicklungsserver: `npm run dev` (Port `5399`).

Die erzeugte Einzeldatei liegt in `dist/index.html`, das Offline-Paket in `release/ZAM-Academy-Wirtschaft-12-FOS-offline.zip`. Die App lädt keine externen Skripte, Fonts oder Medien; Fortschritt, Laborziele und eigene Begründungen bleiben lokal im Browser (`localStorage`).

## Lehrplan- und Zellnachweis

Die wortgleiche Zuordnung aller 32 Kompetenzerwartungen steht in [`coverage.json`](coverage.json) und wird in [`../docs/wirtschaft-fos-12-coverage.md`](../docs/wirtschaft-fos-12-coverage.md) dokumentiert. Alle 96 ZAM-Karten leben ausschließlich in [`cell.json`](cell.json) und verlinken direkt auf `https://academy.zam-os.org/wirtschaft-fos-12/#lesson=<id>`.
