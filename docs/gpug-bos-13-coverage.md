# Geschichte/Politik und Gesellschaft 13 Berufsoberschule: Lehrplanabgleich

Paket: [`gpug-bos-13`](../gpug-bos-13/) · Stand 14. Dezember 2026

## Lehrplan

Quelle: [LehrplanPLUS Berufsoberschule, Geschichte/Politik und Gesellschaft (FOS/BOS) 13](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/gpug-fosbos),
gültig ab Schuljahr 2019/20, live abgerufen am 14. Dezember 2026 mit einem
Browser-User-Agent. Die Seite liegt unverändert in
[`tests/fixtures/lehrplanplus-gpug-bos-13.html`](../gpug-bos-13/tests/fixtures/lehrplanplus-gpug-bos-13.html),
SHA-256 `90b9585c24e63c93d45785b5928cf7338c9b60d1f85cee7c3d3ac29a8f4917ee`.
Ein Fachlehrplan gilt für alle Ausbildungsrichtungen der Berufsoberschule.

```bash
cd gpug-bos-13
node scripts/check-curriculum.mjs
# 40 exact competence expectations across 12 headings, 0 missing or changed; SHA-256 matches
```

## Verhältnis zum FOS-Paket

FOS und BOS haben für Jahrgangsstufe 13 einen gemeinsamen Fachlehrplan
„(FOS/BOS)“ mit denselben Lernbereichen, Wahlmodulen und Stunden. Das Paket
ist deshalb eine Kopie von [`gpug-fos-13`](../gpug-fos-13/) in der gemergten Fassung von PR 367 (Commit `721a7d17`, mit allen Review-Korrekturen) mit
eigener App-Adresse, eigenem Speicherschlüssel (`gpug_bos13_…`), eigenem
Dev-Port (5414) und einer eigenen ZAM-Zelle mit neuen ULIDs.

Der Vergleich der beiden live abgerufenen Seiten (Text ohne Skripte, Styles
und Tags, `diff`) zeigt neben Kopfzeilen, Querverweisen, der Reihenfolge der
Kompetenzbereiche und Gegenstandsbereiche und der Zahl der
Servicematerialien diese inhaltlichen Abweichungen:

| Stelle | FOS 13 | BOS 13 |
| --- | --- | --- |
| 2.1, dritte Kompetenzerwartung | „Erbe des antiken Griechenlandes“ | „Erbe des antiken Griechenland“ |
| 2.2, zweite Kompetenzerwartung | „Bewohner des Imperium Romanum“ | „Bewohner des Imperium Romanums“ |
| 2.1, Inhalte | „Entstehen der griechischen Stadtstaaten“ | „Entstehen griechischer Stadtstaaten“ |
| 2.2, Inhalte | „Roms Weg zu Weltmacht“ | an dieser Stelle steht ein zweites Mal die Kompetenzerwartung „erfassen die Dimension des römischen Weltreichs …“ |
| 2.2, Inhalte | „Romanisierung (ggf. an einem regionalen Beispiel)“ | „Romanisierung (ggf. am regionalen Beispiel)“ |
| 2.5, Inhalte | „… die besondere Rolle Bayerns und die Reformen unter Montgelas“ | „… insbesondere Rolle Bayerns und Reformen in Bayern unter Montgelas“ |
| 3.2, Inhalte USA | „… (Minderheiten in der Mehrheit), Wirtschafts- und Umweltpolitik …“ | schließende Klammer fehlt |
| 3.2, Inhalte Afrika | „Interessensphären“ | „Interessenssphären“ |

`coverage.json` übernimmt die beiden Kompetenzerwartungen in der BOS-Fassung
wörtlich. Die Lektionen bleiben unverändert: Die Abweichungen sind sprachlich,
und „Roms Weg zur Weltmacht“ gehört über die Kompetenzerwartung zur
Ausdehnung des Römischen Reiches weiterhin zum Modul 2.2.

| Lernbereich | Vorgabe | Lektionen |
| --- | --- | ---: |
| 1 · Methodenkompetenzen | in alle Lernbereiche integriert | 6 Pflicht |
| 2 · Lebenswirklichkeiten in einer historischen Epoche (2.1–2.7) | ein Wahlmodul, ca. 18 Std. | 15 Wahl (alle sieben Module) |
| 3.1 · Lebenswirklichkeiten im Nahen Osten | Pflicht, ca. 18 Std. | 5 Pflicht |
| 3.2 · Weltpolitische Dynamik | eine Weltregion, ca. 18 Std. | 1 Pflicht + 6 Wahl |
| **Summe** | | **33 (12 Pflicht, 21 Wahl)** |

`coverage.json`: 40 Zeilen, 30 `implemented`, 10 `supported` (Debatten,
Recherche und Arbeit mit externen Originalmedien bleiben im Unterricht).

## Altbestand in ZAM

Geprüft am 14. Dezember 2026 auf zam-os/zam, Commit
`215ee0dc470436bc38286b52fad5e5f8630db8d4` (`tests/fixtures/curriculum/` und
`src/kernel/library/bundled-cells.ts`): Es gibt keine `de-by`-Zelle zu
Geschichte, Politik und Gesellschaft oder GPuG an FOS oder BOS; die einzige
BOS-Zelle ist `de-by:bos-10-optik`. Die Gymnasium-Geschichtszellen gehören
den Gymnasialpaketen (`de-by:gymnasium-11-geschichte-…` ist mit Freigabe von
`geschichte-gymnasium-8` übernommen). Die Zelle `zam-academy:gpug-bos-13`
deklariert daher weder `replaces` noch `retired_items`.

## Atlas

Nach [FOBOSO Anlage 1](https://www.gesetze-bayern.de/Content/Document/BayFOBOSO-ANL_1)
ist Geschichte/Politik und Gesellschaft in den Jahrgangsstufen 12 und 13 der
Berufsoberschule ein Kombinationsfach. `academy.json` führt es als
`fachverbunde`-Eintrag `gpug-bos`; das Paket ist unter `"fach": "gpug-bos"`
registriert und damit im Atlas über Geschichte und über Politik und
Gesellschaft erreichbar, wie `gpug-bos-12` in Jahrgangsstufe 12.
Version `0.0`: Die Prüfung durch eine Lehrkraft steht aus.
