# Französisch 10 Gymnasium · ZAM Academy

Französisch 10 am bayerischen Gymnasium für die 1. und 2. Fremdsprache. Das
Paket folgt dem gemeinsamen [LehrplanPLUS-Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/franzoesisch/1-2-fremdsprache).

## Lernpfad

Die 68 Lektionen verteilen sich auf sieben Stufen. Davon sind 64 direkt an den
Gymnasialplan gebunden; vier kleine landeskundliche Lektionen aus dem
übernommenen Französisch-10-Shell sind in `coverage.json` ausdrücklich als
`optional_lessons` gekennzeichnet.

1. **Verstehen und sich mitteilen**: Hör- und Lesestrategien, weniger vertraute Präsentationen, Diskussion, Gefühlssprache, Dienstleistung, Bewerbung, strukturierte Texte, Argumentation, Sprachmittlung und flexible Umschreibung.
2. **Grammatik**: `subjonctif présent`, `discours indirect au passé`, indirekte Fragen mit `ce qui`/`ce que`, `voix passive`, Passiversatz, rezeptives `passé simple`, Angleichung und gezielte Wiederholung.
3. **Wortschatz und Aussprache**: Grund- und individueller Wortschatz, wertende Subjonctif-Wendungen, doppelte und eingeschränkte Verneinungen, `ne … ni … ni`, `ne … aucun`, Wortbildung, IPA, Satzmelodie und Pausen.
4. **Frankreich, Maghreb und Europa**: Jugendleben, aktuelle Ereignisse, Perspektivenwechsel, empathische Kulturarbeit sowie deutsch-französische Beziehungen.
5. **Texte und Medien**: Textstruktur, Zusammenfassung, Argumentationswirkung, Figurenvergleich, Karikatur, Film, kreative und mediale Produktion sowie Rollen.
6. **Lernen lernen**: Wortnetze, Sprachvergleich, Reflexion, Nachschlagen, Quellenkritik, Fehlerprotokoll und kombinierte Hör-/Lese-/Produktionsstrategien.
7. **Themengebiete**: 14. Juli, Berufsleben, Nice, Grenoble, ein Land des Maghreb, Elysée- und Aachener Vertrag, aktuelle Anlässe, französischer Film, Jugendroman, Comics, Mehrsprachigkeit und arabische Einflüsse.

Jede Lektion verbindet Erklärung, Begriffe, Schnellcheck, Werkstatt, Textfall und
eine eigene Schreibaufgabe auf Niveau 1 und 2. Hörmaterial, spontane Gespräche,
Aussprache und mündliche Sprachmittlung bleiben bewusst Partner- und
Unterrichtsarbeit; die App spielt keine fremden Aufnahmen ab und bewertet keine
gesprochenen oder freien Texte automatisch.

Fortschritt und Entwürfe bleiben unter
`franzoesisch_gym10_academy_progress_v1` lokal in diesem Browserprofil. Neben
dem Schreibfeld erklärt ein klickbarer Hinweis das geteilte Benutzerkonto; der
Button **„Lernstand und eigene Texte zurücksetzen“** löscht Fortschritt und alle
Texte. Unter „Quellen und Behalten mit ZAM“ steht derselbe Hinweis ausdrücklich
für Eltern und Lehrkräfte.

## ZAM

`cell.json` enthält 68 Atome und 205 Karten. Alle 273 ULIDs sind einmal erzeugt
und durch `tests/fixtures/public-contract.json` fixiert. Jede Karte verweist auf
ihre Lektion in dieser App.

`replaces-de-by.json` ist ausdrücklich genehmigt
(`status: approved`, `approved: 2026-12-05`). Er erfasst acht alte Karten aus
den Gymnasium-Zellen der Klassen 9 und 10:

- A: 1 genehmigte Übertragung des atomaren Auslöserabrufs zum `subjonctif`;
- B: 1 genehmigte Übertragung des vollständigen Subjonctif-Sammelabrufs;
- C: 6 Vorschläge `keep-active`.

Die ausgelieferte Zelle enthält für J01/J02 genau zwei `replaces`, aber keine
`retired_items`; die sechs C-Karten bleiben aktiv.

## Prüfen

```sh
npm ci
npx tsc --noEmit
npm test
npm run package:zip
node scripts/verify-release.mjs
node scripts/verify-browser.mjs
ZAM_CORE=file:///pfad/zu/zam-core/dist/index.js node scripts/validate-cell.mjs
ZAM_CORE=file:///pfad/zu/zam-core/dist/index.js node scripts/validate-migration.mjs
```

Am 4. Dezember 2026 wurden die Curriculumssuite mit `58` verbatimen Zeilen und
`0` fehlenden Treffern sowie die Vitest-Suite geprüft. Der reale
Headless-Browsercheck öffnete `340` Lektion-/Niveau-/Ansichts-/Theme-Zustände in
Desktop und bei 375 px, prüfte Lernpfad, Quellen, 68 Lektionen, den Reset und
fand keine externen Laufzeitanfragen. Die Releaseprüfung bestätigte das exakte
selbstenthaltene HTML sowie die drei Starter. Gegen `zam-core@0.54.0` wurden
alle `205` Karten validiert. Die Migrationsprüfung übertrug die beiden
genehmigten Historien unverändert, ließ sechs C-Karten aktiv und verwarf eine
Kollision, bei der eine lernende Person bereits beide IDs hielt.

Das Paket startet als `version: 0.0`; die fachliche Prüfung durch eine
Lehrkraft steht offen. Lehrvideos wurden noch nicht ergänzt.

Die fachliche und migrationsbezogene Dokumentation steht in
[`docs/franzoesisch-gymnasium-10-coverage.md`](../docs/franzoesisch-gymnasium-10-coverage.md).
