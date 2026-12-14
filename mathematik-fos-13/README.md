# Mathematik 13 Fachoberschule · ZAM Academy

Mathematik für die 13. Klasse an der Fachoberschule in Bayern nach dem
LehrplanPLUS (gültig ab Schuljahr 2028/29), für die Ausbildungsrichtung
**Technik (T)** und die nichttechnischen Ausbildungsrichtungen **ABU, G, S, W,
GH und IW**. Das Paket enthält 44 Lektionen: Technik nutzt 24, die
nichttechnischen Richtungen 20. Veröffentlichung nach Merge unter
https://academy.zam-os.org/mathematik-fos-13/.

## Lernen

| Etappe | T | NT | Lektionen |
| --- | --- | --- | --- |
| 1 Umkehrfunktionen | LB 1 | – | 3 |
| 2 Vertiefung des Integralbegriffs | LB 2 | – | 2 |
| 3 Integralrechnung und Integrationsverfahren | LB 3 | – | 3 |
| 4 Anwendung der Differenzial- und Integralrechnung | LB 4 | – | 2 |
| 5 Gewöhnliche Differenzialgleichungen | LB 5 | – | 2 |
| 6 Grundlagen der Wahrscheinlichkeitsrechnung | LB 6 | – | 4 |
| 7 Bedingte Wahrscheinlichkeit und Unabhängigkeit | LB 7 | – | 2 |
| 8 Kombinatorik | LB 8 | – | 1 |
| 9 Bernoulli-Ketten | LB 9 | – | 1 |
| 10 Zufallsgröße und Wahrscheinlichkeitsverteilung | LB 10 | – | 2 |
| 11 Testen von Hypothesen | LB 11 | – | 2 |
| 12 Gebrochenrationale Funktionen | – | LB 1 | 4 |
| 13 Grundlegende Eigenschaften der ln-Funktion | – | LB 2 | 3 |
| 14 Kurvendiskussion verknüpfter Funktionen | – | LB 3 | 3 |
| 15 Vektoren und lineare Gleichungssysteme | – | LB 4 | 4 |
| 16 Produkte von Vektoren | – | LB 5 | 3 |
| 17 Geraden und Ebenen im Raum | – | LB 6 | 3 |

Jede Lektion enthält eine fachlich vollständige Erklärung mit Beispiel und
Merksatz, eine Formelsammlung, einen Schnellcheck, ein Labor mit drei
erreichbaren Zielen sowie zwei Generatoren auf zwei Niveaus. Eine Lektion ist
nach dem Schnellcheck, allen Laborzielen und drei richtigen Aufgaben pro Level
abgeschlossen. Das Eingabefeld akzeptiert Dezimalkomma und Dezimalpunkt.

## ZAM

`cell.json` ist der einzige Ort der 132 Karten: ein Atom pro Lektion, je zwei
schnelle Karten und eine Transferkarte. Jede Karte verweist auf
`#lesson=<id>`. Die `lehrplanplus-bayern`-Bindungen tragen `school_type: "fos"`,
`grade: 13`, `track` und `topic_code`. Die Lernbereiche sind
abschlussprüfungsrelevant, deshalb steht `exam_relevant: true`.

Für die Fachoberschule liegen in den vorhandenen `de-by`-Schnappschüssen keine
Altkarten vor. Die Zelle enthält weder `replaces` noch `retired_items`; ein
Migrationsskript ist nicht erforderlich.

## Datenschutz und Quellen

Die App stellt keine Konten her und verwendet keine externen Laufzeitanfragen.
Fortschritt bleibt unter `mathe_fos13_theme` (Farbschema) und
`mathe_fos13_academy_progress_v1` (Lernstand) lokal im Browser. Die zwei
Fachlehrpläne sind bytegenau in `tests/fixtures` gesichert. Videos enthält das
Paket nicht.

## Entwicklung

```bash
npm ci
npm run typecheck
npm test
npm run build
npm run package:zip
```

Der Entwicklungsserver läuft auf Port 5404. `node scripts/check-curriculum.mjs`
prüft alle 97 Kompetenzerwartungen gegen die Snapshots. Die ausführliche Prüfung
steht in [docs/mathematik-fos-13-coverage.md](../docs/mathematik-fos-13-coverage.md).
