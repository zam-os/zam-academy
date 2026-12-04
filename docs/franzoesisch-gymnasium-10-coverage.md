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

`node franzoesisch-gymnasium-10/scripts/check-curriculum.mjs` prüft alle 58
Texte wortgleich im Snapshot und meldet `0 missing`. Die Matrix kennzeichnet 46
Zeilen `implemented` und 12 `supported`; reale Hörsituationen, spontane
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

[`replaces-de-by.json`](../franzoesisch-gymnasium-10/replaces-de-by.json) bleibt
`proposal-only` und `"approved": null`:

| Kategorie | Anzahl | Vorschlag |
| --- | ---: | --- |
| A | 1 | `J01` des Klasse-9-Altbestands → `fr10-subjonctif-formes-check` |
| B | 1 | `J02` des Klasse-9-Altbestands → vollständige Karte `fr10-subjonctif-formes-system` |
| C | 6 | aktiv lassen: bereits anderweitig abgebildete oder zusammengesetzte/außercurriculare Abfragen |

Der Klasse-10-Altbestand wird nicht aufgeteilt: `gérondif`, zusammengesetzte
Relativpronomen und Québec gehören heute nicht identisch zum ausdrücklichen
F10-Abruf; die Passiv-, Maghreb- und Francophonie-Inhalte wären nur Teile der
alten Sammelkarten. Ohne Thomas’ ausdrückliche Zustimmung enthält `cell.json`
weder `replaces` noch `retired_items`.

**Offene Freigabeentscheidung für Thomas:** Darf der Klasse-9-Subjonctif-Satz
mit dem obigen A/B-Vorschlag nach Genehmigung in die Nachfolgerkarten
übertragen werden, oder soll auch eine der beiden Zuordnungen Kategorie C
bleiben?

## Ausgeführte Paketprüfungen

- `npm ci`
- `npx tsc --noEmit`
- `npm test`: 745 Tests
- `npm run package:zip`
- `node scripts/verify-release.mjs`
- `node scripts/verify-browser.mjs`: 340 Zustände, Desktop Hell/Dunkel sowie
  375 px, 68 Lektionen, beide Niveaus, Quellenansicht, Reset, keine externen
  Laufzeitanfragen
- Zellvalidierung und Koexistenzprüfung mit `zam-core@0.54.0`: 205 neue Karten;
  213 aktive Karten zusammen mit beiden Altzellen, acht unveränderte
  Legacy-Reviews
