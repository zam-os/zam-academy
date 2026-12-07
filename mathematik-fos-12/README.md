# Mathematik 12 Fachoberschule · ZAM Academy

Mathematik für die 12. Klasse an der Fachoberschule in Bayern nach LehrplanPLUS,
für die Ausbildungsrichtung **Technik (T)** und die nichttechnischen
Ausbildungsrichtungen **ABU, G, S, W, GH und IW**. Das Paket enthält 48
Lektionen: Technik nutzt 35, die nichttechnischen Richtungen 34. Veröffentlichung
nach Merge unter https://academy.zam-os.org/mathematik-fos-12/.

Beide Fachlehrpläne gelten ab Schuljahr 2027/28; das Paket ersetzt keine ältere
Seite durch Inhalte aus dem Gedächtnis.

## Lernen

| Etappe | T | NT | Lektionen |
| --- | --- | --- | --- |
| 1 Vertiefte Differenzialrechnung | LB 1 | LB 1 | 8 |
| 2 Integralrechnung | LB 2 | LB 2 | 7 |
| 3 Exponentialfunktion und Logarithmus | LB 3 | LB 3 | 8 |
| 4 Verknüpfte Exponentialfunktionen | LB 4 | – | 6 |
| 5 Geraden und Ebenen im Raum | LB 5 | – | 7 |
| 6 Bernoulli-Ketten | – | LB 4 | 2 |
| 7 Zufallsgrößen und Verteilungen | – | LB 5 | 5 |
| 8 Hypothesen testen | – | LB 6 | 5 |

Jede Lektion enthält eine fachlich vollständige Erklärung mit Beispiel und
Merksatz, eine Formelsammlung, einen Schnellcheck, ein Labor mit drei
erreichbaren Zielen sowie zwei Generatoren auf zwei Niveaus. Eine Lektion ist
nach dem Schnellcheck, allen Laborzielen und drei richtigen Aufgaben pro Level
abgeschlossen. Das Eingabefeld akzeptiert Dezimalkomma und Dezimalpunkt.

## ZAM

`cell.json` ist der einzige Ort der 144 Karten: ein Atom pro Lektion, je zwei
schnelle Karten und eine Synthesekarte. Jede Karte verweist auf
`#lesson=<id>`. Die `lehrplanplus-bayern`-Bindungen tragen `school_type: "fos"`,
`grade: 12`, `track` und `topic_code`. Die Lernbereiche sind abschlussprüfungs-
relevant, deshalb steht `exam_relevant: true`.

Für die Fachoberschule liegen in den vorhandenen `de-by`-Schnappschüssen keine
Altkarten vor. Die Zelle enthält weder `replaces` noch `retired_items`; ein
Migrationsskript ist nicht erforderlich.

## Datenschutz und Quellen

Die App stellt keine Konten her und verwendet keine externen Laufzeitanfragen.
Fortschritt bleibt unter `mathe_fos12_academy_progress_v1`, das Farbschema unter
`mathe_fos12_theme` lokal im Browser. Die zwei Fachlehrpläne sind bytegenau in
`tests/fixtures` gesichert. Videos enthält das Paket nicht.

## Entwicklung

```bash
npm ci
npm run typecheck
npm test
npm run build
npm run package:zip
```

Der Entwicklungsserver läuft auf Port 5366. `node scripts/check-curriculum.mjs`
prüft alle 76 Kompetenzerwartungen gegen die Snapshots. Die ausführliche Prüfung
steht in [docs/mathematik-fos-12-coverage.md](../docs/mathematik-fos-12-coverage.md).
