# Mathematik 12 Fachoberschule: Lehrplan, Umfang und Nachweise

Stand: 7. Dezember 2026. Das Paket umfasst 48 Lektionen in 8 Etappen, 48 Atome
und 144 Karten. Technik nutzt 35 Lektionen, die nichttechnischen
Ausbildungsrichtungen 34.

## Offizielle Grundlage

Beide Fachlehrpläne wurden am 7.12.2026 direkt mit dem Browser-User-Agent
abgerufen. Die Snapshots stehen LF-normalisiert in
`mathematik-fos-12/tests/fixtures`; die SHA-256-Werte in `coverage.json`
beziehen sich exakt auf diese Dateien.

- Technik: [Fachlehrplan Mathematik 12, gültig ab 2027/28](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/mathematik/t_gueltig_ab_27_28), SHA-256 `7e05ed458a89755c7033862315aeb26d8b0b3ac7a5ba8a5575c16aa7cc67692c`
- Nichttechnische Richtungen: [Fachlehrplan Mathematik 12 (ABU, G, S, W, GH, IW), gültig ab 2027/28](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/mathematik/abu-g-s-w-gh-iw_gueltig_ab_27_28), SHA-256 `4266ef31fdb9253ccde7b09f2b65ac7b6d5e34fc02e93721c6fdb926b4ffb26c`

| Ausbildungsrichtung | Lernbereich | Stunden | Erwartungen | Lektionen |
| --- | --- | ---: | ---: | ---: |
| T | 1 Vertiefung der Differenzialrechnung | 32 | 8 | 8 |
| T | 2 Integralrechnung bei ganzrationalen Funktionen | 14 | 9 | 7 |
| T | 3 Exponentialfunktion und Logarithmus | 18 | 8 | 7 |
| T | 4 Verknüpfung und Verkettung mit Exponentialfunktionen | 18 | 6 | 6 |
| T | 5 Geraden und Ebenen im Raum | 30 | 7 | 7 |
| NT | 1 Vertiefung der Differenzialrechnung | 36 | 7 | 7 |
| NT | 2 Integralrechnung bei ganzrationalen Funktionen | 16 | 9 | 7 |
| NT | 3 Exponentialfunktion und Logarithmus | 24 | 10 | 8 |
| NT | 4 Bernoulli-Ketten | 8 | 2 | 2 |
| NT | 5 Zufallsgröße und Wahrscheinlichkeitsverteilung | 16 | 5 | 5 |
| NT | 6 Testen von Hypothesen | 12 | 5 | 5 |

`coverage.json` enthält 76 Zeilen: 38 für Technik und 38 für die
nichttechnischen Ausbildungsrichtungen. `scripts/check-curriculum.mjs`
normalisiert den sichtbaren Text des offiziellen HTML und meldet für beide
Snapshots „0 not found“. Mehrere Formelbilder der abgerufenen Seiten haben im
HTML ein leeres `alt`-Attribut; die Matrix enthält deshalb genau denselben
sichtbaren Text nach Entfernung dieser Bilder, nicht eine erfundene Formel.

## Abdeckung und Grenzen

- 68 Zeilen haben den Status `implemented`: Erklärung, Labor und Aufgaben
  decken den mathematischen Inhalt ab.
- 8 Zeilen haben den Status `supported`: die reine Erwartung zum sachgerechten
  Einsatz digitaler Werkzeuge. Die Labore des Pakets sind solche Werkzeuge;
  die eigenständige Bedienung und Bewertung von externer Mathematiksoftware
  oder KI-Tools bleibt in der Klasse.
- Reale Experimente, Präsentationen, Schülerversuche und das Unterrichten mit
  externer Software werden nicht als App-Leistung behauptet.
- Das Paket enthält keine Lehrervideos.

## Fachliche Entscheidungen

**Zwei Lernpfade.** Die ersten drei Lernbereiche sind gemeinsam. Die T-Lektion
`d6-parameter-extrema` gehört nur zu Technik, die NT-Lektion
`e8-ableitung-integral` nur zu den nichttechnischen Ausbildungsrichtungen.
Danach trennen sich die Pfade in Raumgeometrie bzw. Stochastik.

**Voraussetzungen.** FOS 11 liefert den Funktionsbegriff, ganzrationale
Funktionen, Grundlagen der Ableitung, Vektorrechnung und elementare
Wahrscheinlichkeit. Dieses Paket greift diese Begriffe auf und erweitert sie
um Integrale, Exponentialfunktionen, Raumgeometrie sowie Binomial- und
Testverfahren. Inhalte aus Gymnasium M13 wie Kugeln, Normalverteilung,
uneigentliche Integrale oder Rotationskörper liegen außerhalb des FOS-12-Plans.

**Interaktionen.** Acht fachliche Laborfamilien zeigen Funktions- und
Ableitungswerte, Integrale, exponentielle Verläufe, Produktfunktionen,
dreidimensionale Richtungsvektoren, Binomialstäbe und Ablehnungsbereiche. Die
48 Labordefinitionen besitzen lektionsspezifische Zielsignaturen; Funktions- und
Raumdiagramme haben ziehbare Punkte. Jeder Aufbau beginnt mit keinem erfüllten
Ziel; die Tests durchsuchen das erlaubte Regler-Raster und belegen für jedes
der drei Ziele pro Lektion einen erreichbaren Zustand.

**Aufgaben.** Jede der 48 Lektions-IDs besitzt eigene Level-1- und
Level-2-Logik. Der Transferstand wechselt in Sachkontext, Gegenprobe,
Bedingungsaufgabe oder vollständige Entscheidung. Raumaufgaben verwenden
3D-Koordinaten und Ebenen, Stochastik kumulierte Bereiche und Hypothesentests
konkrete Ablehnungsbereiche.

## ZAM und Bestandsabgleich

Die 48 Atome enthalten je drei Karten: zwei schnelle Abrufe und eine
Transferkarte. Jeder Atom- und Kartenbezeichner ist eine einmal erzeugte
Crockford-Base32-ULID. Karten und Atome erscheinen nur in `cell.json`.

Eine Suche nach „Fachoberschule“, `fos` und `school_type: "fos"` in den
vorhandenen `*/tests/fixtures/de-by-*.json`-Schnappschüssen liefert keine
Treffer. Deshalb gibt es keine Altkarten, `replaces`, `retired_items`,
`replaces-de-by.json` oder `validate-migration.mjs`. Eine spätere Zuordnung zu
einer Nachbarzelle benötigt Thomas’ ausdrückliche Freigabe.

## Nachweise

Im Paket wurden am 7.12.2026 geprüft:

```bash
npx tsc --noEmit
npm test -- --reporter=dot
node --test scripts/*.test.mjs
node scripts/run-package-checks.mjs app mathematik-fos-12
node scripts/run-package-checks.mjs cells '["mathematik-fos-12"]'
node scripts/build-catalog.mjs /tmp/zam-academy-mfos12-catalog.json
node scripts/check-curriculum.mjs
npm run build
npm run package:zip
node scripts/verify-release.mjs
```

Ergebnis: Typprüfung ohne Befund; 158 Tests grün; 76 wortgleiche
Kompetenzerwartungen, 0 fehlend, und beide Snapshot-Hashes stimmen. Die
Root-Suite hat 86/86 Tests bestanden; die Zellvalidierung meldet 48 Atome und
144 Karten, die zweite Installation verändert die Bibliothek nicht. Der
Katalog enthält 189 Zellen. `dist/index.html` hat 214,21 kB, das Offline-ZIP
enthält dieselbe Einzeldatei und `verify-release.mjs` bestätigt den Abschluss.

**Gebaute App.** Headless Chrome hat alle 48 Lektionen auf Level 1 und 2 in
hellem und dunklem Schema geprüft: 192 Seiten, 0 Befunde. Jede Prüfung fand den
erwarteten Lektionstitel, das Labor-SVG, die Aufgabenstellung und das Level;
`NaN`, `undefined`, `Infinity` und doppelt codierte Entities fehlten im gerenderten
`<main>`. Lernpfad, Formelsammlung sowie je eine T- und NT-Lektion wurden zudem
als Bildschirmfotos in Hell und Dunkel betrachtet; die Achsen, Stabdiagramme,
Aufgaben und Navigation waren in beiden Schemata sichtbar. Nach den Reviews
wurde zusätzlich `r5-lage-schnitt` mit 3D-Richtungen, Reglergriffen,
kontrastierender Infobox und sichtbaren Aufgaben in Hell/Dunkel geprüft;
`h1-testidee` zeigt im Dunkelmodus einen differenzierten Ablehnungsbereich.
