# Französisch 11 Fachoberschule · ZAM Academy

Offline-fähiges Lernpaket für Französisch in Jahrgangsstufe 11 an der
bayerischen Fachoberschule. LehrplanPLUS führt den Grundkurs und Aufbaukurs
unter FOS 12 mit dem gemeinsamen Geltungsbereich 12/11. Das Paket bindet beide
für Jgst. 11 geltenden Pläne an 65 Lektionen.

## Lernpfad

1. **Verstehen, sprechen und vermitteln**: kurze und längere Hör-, Hörseh- und Lesetexte, Gespräch, Präsentation, Schreiben, Orthografie, Sprachmittlung.
2. **Grammatik**: Grundkurs-Grammatik zu Nomen, Begleitern, Relativsätzen, Pronomen, Verben, Zeiten, Fragen, Imperativ, Zahlen, Daten und indirekter Rede; Aufbaukurs zu `dont/lequel`, Pronomenfolge, `plus-que-parfait`, Subjonctif, Conditionnel, Passiv und Gérondif.
3. **Wortschatz**: Alltag, Bewerbung, Ausbildung, Beruf, Gesellschaft, Umschreibung und Wortbildung.
4. **Interkulturell**: französischsprachige Welt, gesellschaftliche Umgangsformen, Perspektiven, Respekt und Stereotype.
5. **Texte und Medien**: Lesetechniken, Bild und Grafik, Textsorten, Quellen, Vorplanung und eigene mediale Produkte.
6. **Lernen und prüfen**: Wortnetze, Wörterbuch, Sprachvergleich, Worterschließung, Selbstkorrektur und Lernfortschrittsdokumentation.
7. **Lebenswelt und Arbeitswelt**: Familie, Freizeit, Jugend, aktuelle Ereignisse, Ausbildung, Praktikum, Berufe, Regionen, Feste, Traditionen und Francophonie.

Jede Lektion enthält Erklärung, Begriffe, Schnellcheck, eine fachliche
Werkstatt, einen Textfall und zwei Schreibaufgaben. Echte Audio-, Sprech-,
Partner- und Gruppenpraxis bleibt Unterrichtspraxis; freie Texte und Stimmen
werden von der App weder versandt noch bewertet.

Fortschritt und Entwürfe bleiben unter
`franzoesisch_fos11_academy_progress_v1` in diesem Browserprofil. Der Hinweis
am Schreibfeld und „Quellen und Behalten mit ZAM“ erklären geteilte
Benutzerkonten. **„Lernstand und eigene Texte zurücksetzen“** löscht beide.

## ZAM und Altbestände

`cell.json` enthält 65 Atome und 130 Karten. `tests/fixtures/public-contract.json`
fixiert alle 195 atomar erzeugten ULIDs. Die Zelle enthält weder `replaces` noch
`retired_items`.

`replaces-de-by.json` ist proposal-only mit `approved: null`. Im vollständigen
Baum von `zam-os/zam` auf Commit
`215ee0dc470436bc38286b52fad5e5f8630db8d4` und in den gebündelten Zellen wurde
kein FOS-Französisch-Altbestand gefunden. Deshalb gibt es null Zuordnungen und
nichts zur Genehmigung.

## Prüfen

```sh
npm ci
npx tsc --noEmit
npm test
npm run build
npm run package:zip
npm run test:browser
ZAM_CORE=file:///pfad/zu/zam-core/dist/index.js node scripts/validate-cell.mjs
```

`npm test` prüft 112 wörtliche Curriculum-Zeilen (104 Kompetenzerwartungen und
acht Inhaltszeilen) gegen die beiden snapshots sowie 698 Vitest-Tests. Die
beiden Snapshots in `tests/fixtures/` tragen die in `coverage.json`
dokumentierten SHA-256-Werte. `npm run package:zip` prüft den selbstenthaltenen
Offline-Export mit seinen drei Startdateien; `npm run test:browser` prüft 325
Zustände aus 65 Lektionen, zwei Übungsniveaus, drei Viewports/Themes, Quellen,
Reset und null externen Laufzeitanfragen. Gegen `zam-core@0.54.0` bestehen alle
130 Karten die Distraktorprüfung und installieren sich wiederholt ohne
Änderung der Karten oder des Recall-Datensatzes.

Das Paket startet als `version: 0.0`; die fachliche Prüfung durch eine
Lehrkraft steht offen. Es wurden keine Lehrvideos ergänzt.

Siehe [Coverage-Matrix](coverage.json), [Source-Titel](source-checks.json),
[Altbestandsprüfung](replaces-de-by.json) und
[fachliche Dokumentation](../docs/franzoesisch-fos-11-coverage.md).
