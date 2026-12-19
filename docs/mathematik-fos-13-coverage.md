# Mathematik 13 Fachoberschule: Lehrplan, Umfang und Nachweise

Stand: 14. Dezember 2026. Das Paket umfasst 44 Lektionen in 17 Etappen (elf
Etappen für Technik, sechs für die nichttechnischen Ausbildungsrichtungen),
44 Atome und 132 Karten. Technik nutzt 24 Lektionen, ABU, G, S, W, GH und IW
nutzen 20 Lektionen; die beiden Fachlehrpläne haben keine gemeinsame Lektion.

## Offizielle Grundlage

Beide Fachlehrpläne wurden am 14.12.2026 direkt mit dem Browser-User-Agent
abgerufen. Die LF-normalisierten Snapshots stehen in
`mathematik-fos-13/tests/fixtures`; die SHA-256-Werte in `coverage.json`
beziehen sich exakt auf diese Dateien.

- Technik: [Fachlehrplan Mathematik 13 (T), gültig ab 2028/29](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/mathematik/t_gueltig_ab_28_29), SHA-256 `152684bf927f2cc7848509067b5d315b428b6983edca939c8ef7fe5dea5ad3f9`
- Nichttechnische Richtungen: [Fachlehrplan Mathematik 13 (ABU, G, S, W, GH, IW), gültig ab 2028/29](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/mathematik/abu-g_s-w-gh-iw_gueltig_ab_28_29), SHA-256 `38c0b49c91a7e876bee4cb775cf22fd21c3aabd48aaf02df393a65d10e39255e`

| Ausbildungsrichtung | Lernbereich | Stunden | Erwartungen | Lektionen |
| --- | --- | ---: | ---: | ---: |
| T | 1 Umkehrfunktionen | 20 | 6 | 3 |
| T | 2 Vertiefung des Integralbegriffs | 10 | 4 | 2 |
| T | 3 Integralrechnung, Integrationsverfahren | 20 | 3 | 3 |
| T | 4 Anwendung der Differenzial- und Integralrechnung | 16 | 6 | 2 |
| T | 5 Gewöhnliche Differenzialgleichungen | 16 | 5 | 2 |
| T | 6 Grundlagen der Wahrscheinlichkeitsrechnung | 10 | 8 | 4 |
| T | 7 Bedingte Wahrscheinlichkeit und stochastische Unabhängigkeit | 10 | 4 | 2 |
| T | 8 Kombinatorik | 6 | 2 | 1 |
| T | 9 Bernoulli-Ketten | 8 | 2 | 1 |
| T | 10 Zufallsgröße und Wahrscheinlichkeitsverteilung | 14 | 5 | 2 |
| T | 11 Testen von Hypothesen mit binomialverteilten Testgrößen | 10 | 5 | 2 |
| NT | 1 Gebrochenrationale Funktionen | 34 | 11 | 4 |
| NT | 2 Grundlegende Eigenschaften der ln-Funktion | 20 | 7 | 3 |
| NT | 3 Kurvendiskussion verknüpfter Funktionen | 30 | 6 | 3 |
| NT | 4 Vektoren und lineare Gleichungssysteme | 18 | 10 | 4 |
| NT | 5 Produkte von Vektoren | 10 | 6 | 3 |
| NT | 6 Geraden und Ebenen im dreidimensionalen Raum | 28 | 7 | 3 |

`coverage.json` enthält 97 Zeilen: 50 für Technik und 47 für die
nichttechnischen Ausbildungsrichtungen. `scripts/check-curriculum.mjs`
normalisiert den sichtbaren Text des offiziellen HTML (bei Formelbildern zählt
ihr Alternativtext) und meldet für beide Snapshots „0 not found". Die
Kompetenzerwartungen stehen wortgleich in der Matrix; die Kurzangaben zu
„Übergreifenden Zielen" des Seitenlayouts sind nicht Teil der Kompetenz.

## Abdeckung und Grenzen

- 91 Zeilen haben den Status `implemented`: Erklärung, Labor und Aufgaben
  decken den mathematischen Inhalt ab.
- 6 Zeilen haben den Status `supported`: reine Werkzeug-Erwartungen in T LB 4
  Nr. 6, NT LB 1 Nr. 11, NT LB 2 Nr. 7, NT LB 3 Nr. 6 und NT LB 6 Nr. 7 sowie
  das eigene wiederholte Durchführen von Zufallsexperimenten mit Auswertung in
  einem Tabellenkalkulationsprogramm in T LB 6 Nr. 4. Die Labore sind die
  digitalen Werkzeuge des Pakets; die Bedienung und Bewertung externer
  Mathematiksoftware, KI-Tools und die eigene Versuchsdurchführung bleiben in
  der Klasse.
- Reale Experimente, Präsentationen und Schülerversuche werden nicht als
  App-Leistung behauptet. Das Paket enthält keine Lehrervideos.
- Das **Mathematik Additum 13** (acht beziehungsweise neun optionale
  Lernbereiche, Fachlehrplan gültig ab 2019/20) ist kein Pflicht-Fachlehrplan
  und nicht Teil dieses Pakets; es wird als eigene Wahlmöglichkeit geführt.

## Fachliche Entscheidungen

**Zwei getrennte Pfade.** Die Fachlehrpläne 13 für Technik und für ABU, G, S, W,
GH, IW unterscheiden sich vollständig. Technik umfasst Analysis, gewöhnliche
Differenzialgleichungen und Wahrscheinlichkeitsrechnung bis zu Hypothesentests;
die nichttechnischen Richtungen umfassen gebrochenrationale Funktionen, die
ln-Funktion, Kurvendiskussion verknüpfter Funktionen und die lineare Algebra
mit Vektoren, Geraden und Ebenen. Jede Lektion nennt genau eine
Ausbildungsrichtung; die App filtert den Lernpfad danach. Die Etappen werden
mit „Technik · Etappe 1" beziehungsweise „ABU, G, S, W, GH, IW · Etappe 1"
beschriftet.

**Voraussetzungen.** Mathematik 11 und 12 liefern den Funktionsbegriff,
Ableitungs- und Integralgrundlagen, Exponentialfunktionen, Bernoulli-Ketten
und Vektorgrundlagen. Dieses Paket baut darauf auf und vertieft sie um
Umkehrfunktionen, zusätzliche Integrationsverfahren, Differenzialgleichungen,
Testverfahren sowie gebrochenrationale Funktionen, Logarithmusfunktionen und
Raumgeometrie. Inhalte aus Gymnasium M13 wie Kugeln, Normalverteilung oder
Taylorpolynome liegen außerhalb der FOS-13-Pflichtlehrpläne.

**Laborfamilien.** 18 neue Laboransichten (rational-graph, ln-graph,
inverse-graph, riemann-sum, integral-function, mixed-graph, area-lab,
improper-lab, rotation-lab, ode-graph, frequency-lab, tree-lab,
contingency-table, count-lab, linear-system, plane-lab, line-plane-lab und
point-plane-lab) und die vorhandenen Vektor-, Bernoulli-, Zufallsgrößen- und
Hypothesenansichten zeigen die jeweiligen Konzepte interaktiv. Für Geraden,
Ebenen, Schnittwinkel, Lotfußpunkt und Spiegelung zeichnen die drei
Raumgeometrie-Labore die Objekte im Schrägbild. Jedes Labor beginnt mit keinem erfüllten Ziel;
die Tests durchsuchen das erlaubte Regler-Raster und belegen für jedes der drei
Ziele pro Lektion einen erreichbaren Zustand.

**Aufgaben.** Jede der 44 Lektions-IDs besitzt zwei Generatoren mit je eigener
Level-1- und Level-2-Logik. Level 1 ist geführt mit Formelhilfe und Werten,
Level 2 wechselt in Sachkontext, Gegenprobe, Parameteraufgabe oder vollständige
Entscheidung. Die Generatoren werden mit 80 Startwerten pro Level und Lektion
geprüft.

## ZAM und Bestandsabgleich

Die 44 Atome enthalten je drei Karten: zwei schnelle Abrufe (davon eine
Formelkarte mit `question_segments`/`concept_segments` in TeX und deutscher
Sprechform) und eine Transferkarte. Jeder Atom- und Kartenbezeichner ist eine
einmal erzeugte Crockford-Base32-ULID. Karten und Atome erscheinen nur in
`cell.json`.

Eine Suche nach „Fachoberschule", `fos` und `school_type: "fos"` in den
vorhandenen `*/tests/fixtures/de-by-*.json`-Schnappschüssen liefert keine
Treffer. Deshalb gibt es keine Altkarten, `replaces`, `retired_items`,
`replaces-de-by.json` oder `validate-migration.mjs`. Eine spätere Zuordnung zu
einer Nachbarzelle benötigt Thomas' ausdrückliche Freigabe.

## Nachweise

Im Paket wurden am 14.12.2026 geprüft:

```bash
npx tsc --noEmit
npm test
node scripts/check-curriculum.mjs
npm run build
npm run package:zip
node scripts/verify-release.mjs
ZAM_CORE=<file URL> node scripts/validate-cell.mjs
ZAM_CORE=<file URL> node scripts/validate-cells.mjs mathematik-fos-13
node scripts/run-package-checks.mjs app mathematik-fos-13
node scripts/run-package-checks.mjs cells '["mathematik-fos-13"]'
node --test scripts/*.test.mjs
node scripts/package-version.mjs check origin/main
```

Ergebnis am 14.12.2026 nach der Review-Runde: Typprüfung ohne Befund; 153 Tests grün (11
Vertragstests, 6 Regressionstests zu den Review-Befunden, 44 Labor-, 44
Aufgaben- und 44 Schreibweisentests sowie 4 Tests zur exakten Eingabe); 97
wortgleiche Kompetenzerwartungen, 0 fehlend, beide Snapshot-Hashes stimmen;
`validate-cells.mjs` und `validate-cell.mjs` melden 44 Atome und 132 Karten,
die zweite Installation verändert die Bibliothek nicht; beide Paketprüfungen
(`app` und `cells`) laufen grün; die Root-Suite hat 89/89 Tests bestanden;
`package-version.mjs check origin/main` meldet „Every changed package raised its
version.“; der Katalog enthält 237 Zellen. `dist/index.html` hat 382,79 kB, das
Offline-ZIP enthält dieselbe Einzeldatei und `verify-release.mjs` bestätigt den
Abschluss.

**Gebaute App.** Headless Chrome hat alle 44 Lektionen auf Level 1 und 2 in
hellem und dunklem Schema geprüft: 176 Seiten, 0 Befunde. Jede Prüfung fand den
erwarteten Lektionstitel, das Labor-SVG, die Aufgabenstellung und das Level;
`NaN`, `undefined`, `Infinity` und doppelt codierte Entities fehlten im
gerenderten `<main>`. Lernpfad, Formelsammlung sowie je eine T- und
NT-Lektion (t1 und n15) wurden als Bildschirmfotos in Hell und Dunkel
betrachtet; die neuen Raumgeometrie-Labore für n18, n19 und n20 wurden
zusätzlich als Bildschirmfotos geprüft. Achsen, Diagramme, Ebenen, Geraden,
Aufgaben und Navigation waren in beiden Schemata sichtbar.
