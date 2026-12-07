# Französisch 11 Gymnasium · ZAM Academy

Offline-fähiges Lernpaket für Französisch 11 am bayerischen Gymnasium. Der
gemeinsame Plan gilt für die 1. und 2. Fremdsprache. Das Paket bindet alle
42 Kompetenzerwartungen und elf ausdrücklich gelisteten Themeninhalte des
[aktuellen LehrplanPLUS-Fachlehrplans](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/franzoesisch/1-2-fremdsprache)
an 56 Lektionen.

## Lernpfad

1. **Verstehen und vermitteln**: authentisches Hören und Lesen, Mehrquellenrecherche, Präsentation, Bewerbung, differenzierte Diskussion, langfristiger Schreibprozess, Sprachmittlung und Umschreibung.
2. **Grammatik**: `sans/après/avant de + infinitif`, `gérondif`, Pronomenfolge mit `y/en`, Demonstrativpronomen, `ce qui/ce que`, `dont`, `préposition + qui/lequel`, unregelmäßige Verben und Zeiten/Modi.
3. **Wortschatz und Aussprache**: breites Themen- und Argumentationsvokabular, Textanalysebegriffe, Kontextschluss, Wortschatznetz, Aussprache und Intonation.
4. **Interkulturell**: Jugendleben in frankophonen Ländern, Frankreich, Belgien, Deutschland, europäischer Kontext, Perspektiven, Werte und Empathie.
5. **Texte und Medien**: informierende, argumentierende, fiktionale und multimodale Texte, Karikatur, Wahrheit/Tendenz, Figurenbeziehungen, Wirkung und kreative Fortsetzung.
6. **Lernen und prüfen**: individuelle Strategien, Online-Angebote, einsprachiges Wörterbuch, Recherche/Exzerpt, Textbelege, Sprachvergleich und kombinierte Rezeptions-/Produktionsstrategien.
7. **Themengebiete**: Gesellschaft und Berufsorientierung, Belgien/Bruxelles, Umwelt, deutsch-französische Beziehungen, Aktualität, Jugendroman, BD, Digitalisierung, Mehrsprachigkeit und die sechs-stündige Identitätssequenz mit Film, Musik und Bildender Kunst.

Jede Lektion enthält Erklärung, Begriffe, Beispiel, Schnellcheck, eine
fachspezifische Werkstatt, Textfall und zwei Schreibaufgaben. Reale Audio-, Sprech- und
Präsentationsarbeit sowie aktuelle Quellen- und Kunstrecherche bleiben
Unterrichtspraxis; die App bewertet keine Stimme oder freien Texte.

Fortschritt und Entwürfe bleiben unter
`franzoesisch_gym11_academy_progress_v1` in diesem Browserprofil. Der kleine
Hinweis am Schreibfeld und der Text „Quellen und Behalten mit ZAM“ erklären
geteilte Benutzerkonten. **„Lernstand und eigene Texte zurücksetzen“** löscht
Fortschritt und sämtliche Entwürfe.

## ZAM und Altbestände

`cell.json` enthält 56 Atome und 112 Karten; alle 168 ULIDs sind durch
`tests/fixtures/public-contract.json` fixiert. Die Zelle deklariert genau eine
genehmigte `replaces`-Übernahme und keine `retired_items`.

`replaces-de-by.json` ist am 2026-12-07 freigegeben. Es erfasst alle vier Items
der alten F11-Zelle plus die vier Items der Nachbarzelle Französisch 10. Der
atomare F10-Gérondif-Abruf wird als `A` nach `fr11-gerondif-check` übertragen;
die sieben übrigen Karten bleiben als `C / keep-active` aktiv.

## Prüfen

```sh
npm ci
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/verify-browser.mjs
ZAM_CORE=file:///pfad/zu/zam-core/dist/index.js node scripts/validate-cell.mjs
ZAM_CORE=file:///pfad/zu/zam-core/dist/index.js node scripts/validate-migration.mjs
```

Die aktuelle Curriculumsprüfung meldet 53 wörtlich gefundene Zeilen und
0 fehlende Treffer. Die Vitest-Suite enthält 258 Tests. `npm run package:zip`
prüft das exakte selbstenthaltene HTML und drei Starter. Der reale
Headless-Browsercheck öffnet 280 Lektion-/Niveau-/Theme-/Viewport-Zustände,
inklusive 375 px, Light/Dark, Quellen, Reset und 0 externe Laufzeitanfragen.
Gegen `zam-core@0.54.0` bestehen alle 112 Karten die Distraktorprüfung; die
Wiederholungsinstallation erhält Karten und Recall-Datensatz unverändert. Die
Migrationsprüfung überträgt genau die freigegebene gérondif-Historie, lässt
sieben C-Historien aktiv, bleibt idempotent und weist eine bereits bestehende
Alt-/Neu-Karte-Kollision zurück.
Keine Lehrvideos wurden ergänzt. Das Paket startet als `version: 0.0`; die
fachliche Prüfung durch eine Lehrkraft steht offen.

Siehe [Coverage-Matrix](coverage.json), [Source-Titel](source-checks.json),
[genehmigtes Mapping](replaces-de-by.json) und die
[fachliche Dokumentation](../docs/franzoesisch-gymnasium-11-coverage.md).
