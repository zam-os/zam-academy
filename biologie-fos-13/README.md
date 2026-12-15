# Biologie 13 Fachoberschule (LehrplanPLUS Bayern)

Interaktives Trainingspaket für die Jahrgangsstufe 13 der bayerischen Fachoberschule in allen drei Ausbildungsrichtungen mit eigenem Biologie-Fachlehrplan:

- **ABU** — Agrarwirtschaft, Bio- und Umwelttechnologie (31 Lektionen, B13 LB 1–5)
- **GH** — Gesundheit (23 Lektionen, B13 LB 1–3)
- **S** — Sozialwesen (18 Lektionen, B13 LB 1–4)

## Umfang

- **41 Lektionen** in 7 thematischen Stationen mit Filter nach Ausbildungsrichtung (Alle, ABU, GH, S)
- **41 interaktive SVG-Entdeckerbilder** (je 4 fokussierbare Beobachtungspunkte)
- **22 interaktive Live-Modelle** (u. a. Ruhe- und Aktionspotenzial, Erregungsleitung, Synapsenverrechnung, Sarkomer/Gleitfilamenttheorie, Auge/Sehschärfe, Blutzucker, weiblicher Zyklus, Artbildung, Hardy-Weinberg, PCR/Gelelektrophorese, Epigenetik, Antibiotikaresistenz, Agglutination, Herdenimmunität, Fotosynthese, Population, Ellenberg-Wald, Ozonschicht, Gewässergüte/BSB₅)
- **41 Werkstätten** (Zuordnungs- und Ablaufübungen) sowie **82 Begründungsaufgaben** auf Level 1 (mit Leitfragen) und Level 2 (Transfer/Abiturniveau) mit Selbsteinschätzung
- **123 ZAM-Karten** (41 Atome × 3 Karten) in [`cell.json`](cell.json)

## Entwicklung & Tests

```bash
npm ci
npm run dev          # lokaler Server auf Port 5372
npx tsc --noEmit
npm test             # Lehrplan-Verbatim-Check (101 Kompetenzen) + Vitest-Suite
npm run build        # Einzeldatei-Build in dist/index.html
npm run package:zip  # Offline-ZIP in release/
node scripts/verify-browser.mjs
```

## Lehrplanabgleich & Dokumentation

Siehe [`docs/biologie-fos-13-coverage.md`](../docs/biologie-fos-13-coverage.md) und [`coverage.json`](coverage.json).
