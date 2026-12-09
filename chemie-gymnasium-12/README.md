# Chemie 12 (Gymnasium Bayern)

Lernpaket für die 12. Jahrgangsstufe am bayerischen Gymnasium (LehrplanPLUS Bayern) im grundlegenden (`gA`) und erhöhten (`eA`) Anforderungsniveau. Die App umfasst insgesamt 44 Lektionen über alle acht Lernbereiche: 32 gemeinsame Lektionen (`gA` und `eA`) sowie 12 vertiefende `eA`-Lektionen (u. a. Komplexchemie, Chromatographie, Manganometrie, EDTA-Titration, Fotometrie, Aromaten/S_EAr/S_N, Löslichkeitsprodukt, Nernst-Gleichung und quantitative Gibbs-Helmholtz-Rechnungen).

Jede Lektion verbindet eine schülernahe Erklärung mit gerechnetem Beispiel, ein interaktives 3-teiliges Schaubild, ein interaktives SVG-Labor mit drei erreichbaren Zielen, einen Schnellcheck sowie zweistufige Übungsaufgaben (Level 1 geführt, Level 2 Transfer im Abiturstil). Eine Formelsammlung bündelt alle zentralen Zusammenhänge; der Lernstand bleibt lokal im Browser (`localStorage`).

- [Abdeckungsmatrix (`coverage.json`)](coverage.json) mit 75 wortgleichen `gA`- und 92 `eA`-Kompetenzerwartungen
- [Lehrplan- und Altbestandsabgleich](../docs/chemie-gymnasium-12-coverage.md) inkl. Vorschlag für die vier geprüften `de-by`-Zellen ([`replaces-de-by.json`](replaces-de-by.json), Status `proposal-only`)
- [ZAM-Zelle (`cell.json`)](cell.json) mit 44 Atomen und 132 Übungskarten
- Paketversion `0.0` (Lehrkraftprüfung offen)

```sh
npm ci
npm run dev         # http://localhost:5372/chemie-gymnasium-12/
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/check-curriculum.mjs
node scripts/verify-release.mjs
```

Die gebaute Einzeldatei lässt sich direkt unter `dist/index.html` öffnen; das Offline-Paket inkl. Starter-Skripten für Windows, macOS und Linux liegt nach `npm run package:zip` unter `release/ZAM-Academy-Chemie-12-Gymnasium-offline.zip`.
