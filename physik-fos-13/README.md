# Physik 13 Fachoberschule · ZAM Academy

Physik für die 13. Klasse an der Fachoberschule in Bayern, Ausbildungsrichtung
**Technik (T)**. Das Paket unterstützt **beide Lehrpläne** und lässt sie in der
App umschalten:

- **Lehrplan bis 2027/28** (gültig ab 2019/20) – Standard, 41 Lektionen,
  29 Kompetenzerwartungen, 140 Stunden.
- **Lehrplan ab 2028/29** – 32 Lektionen, 26 Kompetenzerwartungen, 140 Stunden.

32 Lektionen sind beiden Lehrplänen gemeinsam; neun weitere Lektionen gehören
zum alten Lehrplan (Millikan/Elementarladung, CERN/Grundlagenforschung,
Rückkopplung, gekoppelte Schwingkreise, nichtionisierende Strahlung,
Gitterkonstanten periodischer Strukturen, zwei-/dreidimensionaler
Potenzialtopf, Streuexperimente/Rutherford, Strahlungsdosis und
Strahlenschutz). Die ausführliche Gegenüberstellung steht in
[docs/physik-fos-13-coverage.md](../docs/physik-fos-13-coverage.md); die
Lehrplan-Snapshots liegen in `tests/fixtures/`.

Die App enthält 41 Atome / 123 ZAM-Karten, 41 Modelllabore, 30
Rechen-Generatoren mit Level 1/2, Schreibaufgaben, Werkstätten, Schnellchecks
und eine planabhängige Formelsammlung. Der Lernpfad zeigt jeweils die
Lektionen des gewählten Lehrplans; Fortschritt bleibt beim Umschalten
erhalten.

## Lehrplan und Quellen

- **Alt:** [Fachlehrplan Physik 13 (T), gültig ab 2019/20](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/physik/t), Snapshot `tests/fixtures/curriculum-t-2019.html`, SHA-256 `644fc2965efa9c423ef6ff47011373c29bf6bf2fb3c3412a75ecdc6b7895e3ab`.
- **Neu:** [Fachlehrplan Physik 13 (T), gültig ab 2028/29](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/physik/t_gueltig_ab_28_29), Snapshot `tests/fixtures/curriculum-t.html`, SHA-256 `c40a73d4106452b24aa8b33798f0b002da6b4cfb1ec9063df14e99137add2fb8`.

`scripts/check-curriculum.mjs` prüft alle 55 Kompetenzerwartungen (29 alt,
26 neu) wortgleich gegen die Snapshots. Die App lädt zur Laufzeit keine
externen Inhalte; alle verlinkten Quellen wurden mit `curl` und ihren echten
Seitentiteln geprüft.

## ZAM

`cell.json` ist der einzige Ort der 123 Karten: ein Atom pro Lektion mit je zwei
schnellen Abrufen und einer Transferkarte. Jede Karte verweist auf
`#lesson=<id>`. Die `lehrplanplus-bayern`-Bindungen tragen `school_type: "fos"`,
`grade: 13`, `track: "T"`, `subject: "physik"`, `exam_relevant: true` und
`topic_code: "lb<N>"`. Für die Fachoberschule liegen in den vorhandenen
`de-by`-Schnappschüssen keine Altkarten vor; der thematische Bestandsabgleich
mit den Nachbarzellen und die offene Frage an Thomas stehen in der Doku. Die
Zelle enthält weder `replaces` noch `retired_items`.

## Datenschutz

Die App stellt keine Konten her und verwendet keine externen Laufzeitanfragen.
Fortschritt, Texte und Versuchsnotizen bleiben unter `physik_fos13_theme`
(Farbschema) und `physik_fos13_academy_progress_v1` (Lernstand und Lehrplan)
lokal im Browser. Videos enthält das Paket nicht.

## Entwicklung

```bash
npm ci
npm run typecheck
npm test
npm run build
npm run package:zip
```

Der Entwicklungsserver läuft auf Port 5413.
