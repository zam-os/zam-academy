# Mathematik 13 Berufsoberschule · ZAM Academy

Mathematik für die 13. Klasse an der Berufsoberschule in Bayern nach dem
LehrplanPLUS (gültig seit Schuljahr 2019/20), für die Ausbildungsrichtung
**Technik (T)** und die nichttechnischen Ausbildungsrichtungen **ABU, S, W,
GH und IW**. Das Paket enthält 51 Lektionen: Technik nutzt 26, die
nichttechnischen Richtungen 25. Veröffentlichung nach Merge unter
https://academy.zam-os.org/mathematik-bos-13/.

## Lernen

Technik (T) — 11 Etappen, 26 Lektionen:

| Etappe | Lernbereich | Titel | Lektionen |
| --- | --- | --- | --- |
| 1 | LB 1 · ca. 20 Std. | Umkehrfunktionen | 3 |
| 2 | LB 2 · ca. 8 Std. | Vertiefung des Integralbegriffs | 2 |
| 3 | LB 3 · ca. 20 Std. | Integralrechnung und Integrationsverfahren | 3 |
| 4 | LB 4 · ca. 16 Std. | Anwendung der Differenzial- und Integralrechnung | 3 |
| 5 | LB 5 · ca. 20 Std. | Gewöhnliche Differenzialgleichungen | 2 |
| 6 | LB 6 · ca. 8 Std. | Zufallsexperiment und Ereignis | 2 |
| 7 | LB 7 · ca. 14 Std. | Relative Häufigkeit und Wahrscheinlichkeit | 5 |
| 8 | LB 8 · ca. 6 Std. | Grundlagen der Kombinatorik | 1 |
| 9 | LB 9 · ca. 6 Std. | Bernoulli-Ketten | 1 |
| 10 | LB 10 · ca. 14 Std. | Zufallsgröße und Wahrscheinlichkeitsverteilung | 2 |
| 11 | LB 11 · ca. 8 Std. | Testen von Hypothesen mit binomialverteilten Testgrößen | 2 |

ABU, S, W, GH und IW (NT) — 7 Etappen, 25 Lektionen:

| Etappe | Lernbereich | Titel | Lektionen |
| --- | --- | --- | --- |
| 1 | LB 1 · ca. 14 Std. | Grundlegende Eigenschaften der gebrochen-rationalen Funktionen | 2 |
| 2 | LB 2 · ca. 20 Std. | Kurvendiskussion der gebrochen-rationalen Funktionen | 4 |
| 3 | LB 3 · ca. 20 Std. | Grundlegende Eigenschaften der ln-Funktion | 3 |
| 4 | LB 4 · ca. 30 Std. | Kurvendiskussion verknüpfter und verketteter Funktionen | 3 |
| 5 | LB 5 · ca. 20 Std. | Vektoren im IR² und IR³, lineare Unabhängigkeit und LGS | 6 |
| 6 | LB 6 · ca. 14 Std. | Produkte von Vektoren | 3 |
| 7 | LB 7 · ca. 22 Std. | Geraden und Ebenen im Raum – Geometrische Anwendungen im IR³ | 4 |

Jede Lektion enthält eine fachlich vollständige Erklärung mit Beispiel und
Merksatz, eine Formelsammlung, einen Schnellcheck, ein Labor mit drei
erreichbaren Zielen sowie zwei Generatoren auf zwei Niveaus. Eine Lektion ist
nach dem Schnellcheck, allen Laborzielen und drei richtigen Aufgaben pro Level
abgeschlossen. Das Eingabefeld akzeptiert Dezimalkomma und Dezimalpunkt.

## ZAM

`cell.json` ist der einzige Ort der 153 Karten: ein Atom pro Lektion, je zwei
schnelle Karten und eine Transferkarte. Jede Karte verweist auf
`#lesson=<id>`. Die `lehrplanplus-bayern`-Bindungen tragen
`school_type: "bos"`, `grade: 13`, `track` und `topic_code`. Mathematik ist
nach FOBOSO § 32 Abs. 1 schriftliches Prüfungsfach, deshalb steht
`exam_relevant: true`.

Zu BOS 13 Mathematik liegen keine Altkarten vor. Die Zelle enthält weder
`replaces` noch `retired_items`; ein Migrationsskript ist nicht erforderlich.
Inhalte jenseits des Lehrplanwortlauts sind in der Prüfdokumentation markiert.

## Datenschutz und Quellen

Die App stellt keine Konten her und verwendet keine externen Laufzeitanfragen.
Fortschritt bleibt unter `mathe_bos13_theme` (Farbschema) und
`mathe_bos13_academy_progress_v1` (Lernstand) lokal im Browser. Die zwei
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

Der Entwicklungsserver läuft auf Port 5427. `node scripts/check-curriculum.mjs`
prüft alle 61 Kompetenzerwartungen gegen die Snapshots. Die ausführliche Prüfung
steht in [docs/mathematik-bos-13-coverage.md](../docs/mathematik-bos-13-coverage.md).
