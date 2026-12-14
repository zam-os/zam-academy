# Physik 13 Fachoberschule · ZAM Academy

Physik für die 13. Klasse an der Fachoberschule in Bayern nach dem
LehrplanPLUS (gültig ab Schuljahr 2028/29), für die Ausbildungsrichtung
**Technik (T)**. Physik 13 wird nur in Technik unterrichtet. Das Paket enthält
32 Lektionen in vier Lernbereichen und 96 ZAM-Karten.

- **Lernbereich 1 · Geladene mikroskopische Teilchen in Feldern:** elektrische
  Beschleunigung, Lorentzkraft und Kreisbahn, Geschwindigkeitsfilter,
  Massenspektrometer, Bucherer-Versuch und relativistische Effekte,
  Teilchenbeschleuniger.
- **Lernbereich 2 · Elektromagnetische Schwingungen und Wellen:** Schwingkreis,
  Energieumwandlung, Dämpfung, λ/2-Dipol, Abstrahlung und Empfang,
  Dipolinterferenz, Licht als Welle, Doppelspalt und Gitter, Spektren.
- **Lernbereich 3 · Quanten- und Atomphysik:** Quantenobjekte am Doppelspalt,
  Welcher-Weg-Information, Elektronenbeugung, Fotoeffekt, Compton-Effekt und
  Paarbildung, Atomanregung, Wasserstoffspektrum, Potenzialtopf,
  Mehrelektronensysteme, digitale Potenzialsimulation, Röntgenstrahlung.
- **Lernbereich 4 · Kernphysik:** Kernaufbau und Bindungsenergie,
  radioaktive Strahlung und Kernumwandlung, Kernreaktionen, Zerfallsspektren,
  Zerfallsgesetz und Halbwertszeit, Abschirmung und Halbwertsdicke.

Jede Lektion enthält eine fachlich vollständige Erklärung mit Beispiel und
Merksatz, eine Formelsammlung, einen Schnellcheck, ein Modelllabor mit zwei
Vergleichssituationen, eine Werkstatt, zwei Schreibaufgaben auf zwei Niveaus
und – wo sinnvoll – zwei Rechengeneratoren auf zwei Niveaus. Eine Lektion ist
nach dem Schnellcheck, beiden Vergleichssituationen, der Werkstatt, der
Selbsteinschätzung und gegebenenfalls drei richtigen Rechenaufgaben pro Level
abgeschlossen. Das Eingabefeld akzeptiert Dezimalkomma und Dezimalpunkt.

## Lehrplan und Quellen

Der Fachlehrplan Technik 13 (gültig ab 2028/29) ist bytegenau in
`tests/fixtures/curriculum-t.html` gesichert; `scripts/check-curriculum.mjs`
prüft alle 26 Kompetenzerwartungen wortgleich gegen den Snapshot. Die
ausführliche Prüfung steht in
[docs/physik-fos-13-coverage.md](../docs/physik-fos-13-coverage.md). Die
Verlinkungen zu Wikipedia und LehrplanPLUS wurden mit `curl` und den echten
Seitentiteln geprüft; die App lädt zur Laufzeit keine externen Inhalte.

## ZAM

`cell.json` ist der einzige Ort der 96 Karten: ein Atom pro Lektion mit je zwei
schnellen Abrufen und einer Transferkarte. Jede Karte verweist auf
`#lesson=<id>`. Die `lehrplanplus-bayern`-Bindungen tragen `school_type: "fos"`,
`grade: 13`, `track: "T"`, `subject: "physik"`, `exam_relevant: true` und
`topic_code: "lb<N>"`. Für die Fachoberschule liegen in den vorhandenen
`de-by`-Schnappschüssen keine Altkarten vor. Die Zelle enthält weder `replaces`
noch `retired_items`; ein Migrationsskript ist nicht erforderlich.

## Datenschutz

Die App stellt keine Konten her und verwendet keine externen Laufzeitanfragen.
Fortschritt, Texte und Versuchsnotizen bleiben unter `physik_fos13_theme`
(Farbschema) und `physik_fos13_academy_progress_v1` (Lernstand) lokal im
Browser. Videos enthält das Paket nicht.

## Entwicklung

```bash
npm ci
npm run typecheck
npm test
npm run build
npm run package:zip
```

Der Entwicklungsserver läuft auf Port 5413.
