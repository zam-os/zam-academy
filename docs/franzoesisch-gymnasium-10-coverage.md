# Französisch 10 Gymnasium: Curriculum und Altbestand

Das Paket [`franzoesisch-gymnasium-10`](../franzoesisch-gymnasium-10/) belegt
den Atlasplatz `franzoesisch`, Jahrgangsstufe 10, Gymnasium. Der offizielle
Fachlehrplan gilt ausdrücklich gemeinsam für die 1. und 2. Fremdsprache, daher
gibt es ab Klasse 10 nur eine Lernreihe und eine Zelle.

## Curriculum

Der [Fachlehrplan Französisch 10 (1. und 2. Fremdsprache)](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/franzoesisch/1-2-fremdsprache)
wurde am 4. Dezember 2026 live mit HTTP 200 gelesen. Der vollständige HTML-
Snapshot liegt unter
[`tests/fixtures/lehrplanplus-f10-gymnasium.html`](../franzoesisch-gymnasium-10/tests/fixtures/lehrplanplus-f10-gymnasium.html)
und hat den SHA-256-Wert
`1ba49289e12aef837c88cf7462b1f32c235fd535ee83b8296dd171af2ab3343a`.

Die Matrix [`coverage.json`](../franzoesisch-gymnasium-10/coverage.json) enthält
58 Zeilen in der Reihenfolge des Lernpfads:

- 51 Kompetenzerwartungen aus Lernbereich 1.1 bis 5;
- 7 ausdrücklich gelistete Themeninhalte aus Lernbereich 5.

64 Lektionen decken diese Zeilen unmittelbar ab. Vier kurze landeskundliche
Lektionen (`fr-soziales-engagement`, `fr-stars`, `fr-errungenschaften`,
`fr-frankophonie`) stammen aus dem übernommenen Realschule-Shell, gehören aber
nicht zu den ausdrücklich gelisteten Gymnasialthemen. Sie stehen in
`optional_lessons`, werden in keiner Curriculumszeile als Abdeckung gezählt und
machen bewusst nur einen kleinen Ergänzungsanteil des 68-Lektionen-Pakets aus.

`node franzoesisch-gymnasium-10/scripts/check-curriculum.mjs` prüft alle 58
Texte wortgleich im Snapshot und meldet `0 missing`. Die Matrix kennzeichnet 44
Zeilen `implemented` und 14 `supported`; reale Hörsituationen, spontane
Gespräche, Aussprache, Live-Sprachmittlung, Film- und Live-Recherche bleiben
mit nachvollziehbarem Umfang außerhalb der App.

Als Vor- und Nachbarstufen wurden archiviert und gehasht:

| Stufe | Folge | SHA-256 |
| --- | --- | --- |
| 9 | 1. Fremdsprache | `636932fbe44a631f3b627bf1d4be472247b884c437585d55ad59607fbee6eed6` |
| 9 | 2. Fremdsprache | `8d89c7bcab532f77294ad1c2e6e835b78a9ce7a689130054ce8779bd68be0a91` |
| 11 | 1./2. Fremdsprache | `d9be36b0ef7ca917376a2888f4e9e8e2121fa71a0c3172a122121f0ab008fefe` |

Französisch 9 liefert unter anderem `conditionnel`, `si`-Sätze, `y/en`,
`futur simple` und kommunikative Grundlagen. Neu in Klasse 10 sind
`subjonctif présent`, `discours indirect au passé`, `voix passive` sowie das
rezeptive `passé simple`; die neue Fassung lässt das alte Gymnasialpaket-Thema
`gérondif` nicht als alleinigen F10-Inhalt gelten.

## Fakten und Quellen

Alle zehn in der App angezeigten Quellen wurden am 4. Dezember 2026 geöffnet.
Ihr echter `<title>` und der gelesene SHA-256-Wert stehen in
[`source-checks.json`](../franzoesisch-gymnasium-10/source-checks.json). Die
Lektionen nutzen Quellen erst nach Klick; die App stellt keine Drittanfragen.
Aktuelle Zahlen, Termine, Wahlergebnisse, Angebote oder Verfügbarkeiten werden
nicht aus dem Gedächtnis eingesetzt, sondern bleiben Rechercheaufgaben mit
Quellenprüfung.

## ZAM-Zelle

`zam-academy:franzoesisch-gymnasium-10` in
[`cell.json`](../franzoesisch-gymnasium-10/cell.json) enthält 68 Atome und 205
Karten. Für die normale Lektion gibt es einen schnellen binären Abruf, eine
Kernkarte und eine Transferkarte. Die Subjonctif-Lektion hat zusätzlich die
eine dedizierte Kategorie-B-Nachfolgerkarte für den vollständigen alten
Sammelabruf. Alle 273 Atom- und Karten-ULIDs sind in
[`public-contract.json`](../franzoesisch-gymnasium-10/tests/fixtures/public-contract.json)
fixiert.

Gegen `zam-core@0.54.0` wurden geprüft:

```sh
ZAM_CORE=file:///path/to/zam-core/dist/index.js \
  node scripts/validate-cells.mjs franzoesisch-gymnasium-10
ZAM_CORE=file:///path/to/zam-core/dist/index.js \
  node franzoesisch-gymnasium-10/scripts/validate-cell.mjs
```

Das Ergebnis war `205 items`, keine verworfenen Distraktoren und eine saubere
Installations-, Wiederholungs- und Enrolment-Prüfung.

## Altbestandsabbildung: nur Vorschlag

Aus `zam-os/zam` am Commit
`d1fcaaa1a391c7945f55c7808a6e68bd382706df` wurden zwei bytegenaue Snapshots
gesichert:

1. `de-by:gymnasium-9-franzoesisch-subjonctif-conditionnel-hypothesensaetze`,
   SHA-256 `05c52885b0486b2d87e6ceb679591bffe3d96511a5d65ef14375cf15a9f19fd2`,
   4 Karten.
2. `de-by:gymnasium-10-franzoesisch-francophonie-passif-gerondif`,
   SHA-256 `a70cc872f01a884275c8717260c28f40249f363cf6a25e87d09a69658169974a`,
   4 Karten.

[`replaces-de-by.json`](../franzoesisch-gymnasium-10/replaces-de-by.json) ist
seit dem 5. Dezember 2026 `approved`:

| Kategorie | Anzahl | Entscheidung |
| --- | ---: | --- |
| A | 1 | `J01` des Klasse-9-Altbestands → `fr10-subjonctif-formes-check` |
| B | 1 | `J02` des Klasse-9-Altbestands → vollständige Karte `fr10-subjonctif-formes-system` |
| C | 6 | aktiv lassen: bereits anderweitig abgebildete oder zusammengesetzte/außercurriculare Abfragen |

Der Klasse-10-Altbestand wird nicht aufgeteilt: `gérondif`, zusammengesetzte
Relativpronomen und Québec gehören heute nicht identisch zum ausdrücklichen
F10-Abruf; die Passiv-, Maghreb- und Francophonie-Inhalte wären nur Teile der
alten Sammelkarten. Mit Thomas’ ausdrücklicher Zustimmung vom 5. Dezember 2026
enthält `cell.json` jetzt genau zwei `replaces` für J01/J02; `retired_items`
bleiben leer, weil alle sechs C-Karten aktiv bleiben.

Die benachbarten Abbildungen wurden ebenfalls geprüft: Sowohl
[`franzoesisch-gymnasium-9`](../franzoesisch-gymnasium-9/replaces-de-by.json)
als auch
[`franzoesisch-2fs-gymnasium-9`](../franzoesisch-2fs-gymnasium-9/replaces-de-by.json)
betrachten dieselbe Klasse-9-Legacy-Zelle. Ihre bisherigen Entscheidungen sind
disjunkt: `J03` wird ausschließlich von der genehmigten 2FS-9-Abbildung nach
`f9-si-types-check` übertragen; dieses Paket lässt sie deshalb C. `J01` und
`J02` wurden dort wegen des heute gültigen F10-Ziels aktiv gelassen. Deshalb ist
F10 der richtige Ort für die neue A/B-Entscheidung. Eine Genehmigung muss beide
Vorgänger-Proposals widerspruchsfrei berücksichtigen; dieses Paket ändert jedoch
keine Dateien der bereits veröffentlichten Nachbarpakete.

Auch die Legacy-Zellen der Klassen 11 bis 13 wurden am selben `zam-os/zam`-
Commit inventarisiert, aber nicht in dieses Mapping aufgenommen:

| Stufe | Alter Bestand | Warum außerhalb F10 |
| --- | --- | --- |
| 11 | Existentialismus, Camus/L'absurde, Ionesco/Beckett | klassische Oberstufenliteratur und Philosophie; keine F10-Singular-Kompetenz |
| 12 | `La Haine`, Banlieues, Immigration, Laïcität 1905 | spezialisierte gesellschaftliche Analyse oberhalb des F10-Plans |
| 13 | Négritude, OIF/Francophonie, Québec und Tahar Ben Jelloun | breite kulturpolitische und literarische Sammelkarten; nur lose thematische Überschneidung mit dem einen F10-Maghreb-Land |

Ihre SHA-256-Werte am Prüfcommit wurden als Nachweis festgehalten:
`75fffc55cd79e4e580f66127e7ee16ec3305203f4748e3b857392e9e8f3e76a2` (F11),
`cda884d9ebeed31d7bf06447c30ea54626834c6119cac15582aaee2c9336eb89` (F12)
und `87780b3a5c1d3f02e501e82e59bd0fd5712ca71faedb4bf9475c5a3ebff203e4`
(F13).

**Freigabe vom 5. Dezember 2026:** Thomas (@Josefczak) hat im Chat zu PR #270
die beiden A/B-Übertragungen mit „Freigabe für Kartenübernahme erteilt.“
genehmigt. Die bereits zuvor genehmigte `J03`-Übertragung bleibt ausdrücklich
über die 2FS-9-Zelle bestehen und wird hier nicht doppelt abgebildet.

## Ausgeführte Paketprüfungen

- `npm ci`
- `npx tsc --noEmit`
- `npm test`: 747 Tests
- `npm run package:zip`
- `node scripts/verify-release.mjs`
- `node scripts/verify-browser.mjs`: 340 Zustände, Desktop Hell/Dunkel sowie
  375 px, 68 Lektionen, beide Niveaus, Quellenansicht, Reset, keine externen
  Laufzeitanfragen
- Zellvalidierung und Koexistenzprüfung mit `zam-core@0.54.0`: 205 neue Karten;
  - `validate-cell.mjs`: 205 neue Karten und idempotente Wiederinstallation.
  - `validate-migration.mjs`: zwei J01/J02-Historien mit allen FSRS-Daten und
    Reviews übertragen, sechs C-Karten aktiv; die Kollisionsprüfung lehnte die
    Zusammenführung bei einer Person mit beiden IDs atomar ab.
