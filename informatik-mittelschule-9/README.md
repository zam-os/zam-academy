# Informatik 9 Mittelschule · ZAM Academy

Interactive learning app and ZAM cell for Bavarian Grade 9 Mittelschule Informatics (LehrplanPLUS Bayern, Regelklasse R9 and Mittlere-Reife-Klasse M9, Lernbereiche 1–3).

## Contents

- **Etappe 1 · Digitaler Informationsaustausch (`Inf9 LB 1`)**: Lokale Netzwerke mit Router, Switch und Accesspoint; IP-Adressen (ohne Subnetz) und Netzverbindungen; vermeintliche Anonymität im Netz; Weg von der URL über DNS bis HTTP-Request/Response und HTTPS.
- **Etappe 2 · Datenverarbeitung (`Inf9 LB 2`)**: Tabellenkalkulations-Funktionen (`SUMME`, `PRODUKT`, `QUOTIENT`, `RUNDEN`), Prozentrechnung, relative Häufigkeit und Geometrie mit `WURZEL`, Fallunterscheidungen mit `WENN` sowie maßstäbliche Säulen-, Balken-, Streifen-, Linien- und Kreisdiagramme.
- **Etappe 3 · Programmieren (`Inf9 LB 3`)**: Objekte und algorithmische Bausteine (Sequenz, Alternative, Wiederholung, Schachtelung), Ein- und Ausgabe mit Variablen (Bezeichner, Datentypen, Wertzuweisung), Strukturierung mit Teilmethoden sowie systematisches Testen und Optimieren einer Spielanwendung.

Each of the 12 lessons includes an interactive 3-part inline-SVG explorer diagram, a live inline-SVG workshop with three verifiable goals, a quick check, and two practice generators on two difficulty levels (Level 1 guided, Level 2 transfer). The accompanying ZAM cell (`cell.json`) holds 12 atoms and 36 spaced-repetition cards.

## Development

```bash
npm ci
npm run dev          # http://localhost:5333/informatik-mittelschule-9/
npx tsc --noEmit
npm test
npm run build        # single-file build in dist/index.html
npm run package:zip  # offline ZIP in release/
```

See [docs/informatik-mittelschule-9-coverage.md](../docs/informatik-mittelschule-9-coverage.md) for the curriculum snapshot hashes, R9/M9 progression notes, and legacy cell inventory.
