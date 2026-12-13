# Wirtschaft 12 Berufsoberschule · ZAM Academy

Lernpaket für die beiden profilbildenden Wirtschaftsfächer der bayerischen Berufsoberschule, Jahrgangsstufe 12, Ausbildungsrichtung Wirtschaft (W):

- **Betriebswirtschaftslehre 12 (W)** nach dem aktuellen Fachlehrplan (gültig ab Schuljahr 2027/28, Fachabiturprüfungsfach): sieben Lernbereiche (ca. 168 Std.), 38 Lektionen.
- **Volkswirtschaftslehre 12 (W)** nach dem gültigen Fachlehrplan (ab Schuljahr 2018/19): sieben Lernbereiche (ca. 84 Std.), 24 Lektionen.

Insgesamt umfasst das Paket **62 Lektionen** in **14 Lernbereichen**, **62 interaktive dreiteilige SVG-Schaubilder**, **31 Live-SVG-Labore** (mit 93 erreichbaren Entdeckerzielen), **38 zweistufige Rechenaufgabengeneratoren**, eine integrierte **Formelsammlung & Begriffsübersicht** sowie **186 ZAM-Wiederholungskarten** in [`cell.json`](cell.json).

## Inhalt im Überblick

| Fach | Lernbereich (Kurztitel) | Stunden | Lektionen |
| --- | --- | ---: | ---: |
| BWL | 1 Unternehmen und Ziele | 10 | 4 |
| BWL | 2 Material beschaffen | 18 | 5 |
| BWL | 3 Jahresabschluss und Bewertung | 42 | 6 |
| BWL | 4 Vollkostenrechnung | 24 | 7 |
| BWL | 5 Teilkostenrechnung | 26 | 7 |
| BWL | 6 Investition und Finanzierung | 24 | 4 |
| BWL | 7 Personal führen und entwickeln | 24 | 5 |
| VWL | 1 Ökonomisches Denken | 4 | 4 |
| VWL | 2 Vollkommener Markt | 12 | 4 |
| VWL | 3 Unvollkommener Markt | 18 | 4 |
| VWL | 4 Wirtschaftswachstum | 14 | 3 |
| VWL | 5 Einkommen und Vermögen | 10 | 3 |
| VWL | 6 Geldpolitik und Preisniveau | 14 | 3 |
| VWL | 7 Internationale Verflechtungen | 12 | 3 |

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

Entwicklungsserver: `npm run dev` (Port `5403`).

Die erzeugte Einzeldatei liegt in `dist/index.html`, das Offline-Paket in `release/ZAM-Academy-Wirtschaft-12-BOS-offline.zip`. Die App lädt keine externen Skripte, Fonts oder Medien; Fortschritt, Laborziele und eigene Begründungen bleiben lokal im Browser (`localStorage`).

## Lehrplan- und Zellnachweis

Die wortgleiche Zuordnung aller 62 Kompetenzerwartungen steht in [`coverage.json`](coverage.json) und wird in [`../docs/wirtschaft-bos-12-coverage.md`](../docs/wirtschaft-bos-12-coverage.md) dokumentiert. Alle 186 ZAM-Karten leben ausschließlich in [`cell.json`](cell.json) und verlinken direkt auf `https://academy.zam-os.org/wirtschaft-bos-12/#lesson=<id>`.
