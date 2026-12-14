# Latein 13 · Lehrplan und Kartenbestand

Am 12. Dezember 2026 wurden beide Fachlehrpläne für fortgeführtes Latein
direkt bei LehrplanPLUS abgerufen. Die Seiten nennen keine Stundenansätze.
Die unveränderten HTML-Dateien liegen in `latein-gymnasium-13/tests/fixtures/`;
die SHA-256-Werte stehen bei den URLs in der [Matrix](../latein-gymnasium-13/coverage.json).

| Lehrplan | LB 1.1 | LB 1.2 | LB 2.1 | LB 2.2 | LB 3 | davon `supported` |
|---|---:|---:|---:|---:|---:|---:|
| [gA](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/latein/grundlegend) | 16 | 12 | 3 | 4 | 7 | 9 |
| [eA](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/latein/erhoeht) | 20 | 14 | 3 | 4 | 7 | 10 |

`node latein-gymnasium-13/scripts/check-curriculum.mjs` prüft beide Hashes
und vergleicht je Kurs und Unterbereich den vollständigen Wortlaut in
Reihenfolge nach Auflösung der HTML-Zeichen und Vereinheitlichung der
Leerzeichen: 90 Zeilen, keine Abweichung. Die Pakettests prüfen beide
Richtungen der Zuordnung zwischen Kompetenz und Lektion.

## Lektüreauswahl

- **1.1 Imperium sine fine dedi:** Proömium, Versbau, Flucht aus Troja,
  Dido, Jupiter, Heldenschau und Schild. Horaz IV, 15 und die Ara Pacis
  ergänzen den Blick auf Augustus. Im eA kommen die Vorrede des Livius,
  Cocles und der Rückblick auf Actium sowie *Res gestae* 34 hinzu.
- **1.2 Res publica res populi:** Vom Staatsbegriff über Verfassung und
  Gerechtigkeit bis zur politischen Verantwortung. Das Fragment aus
  *De re publica* III zum *bellum iustum* wird ausdrücklich über Isidor,
  *Etymologiae* XVIII, 1 zitiert. Im eA werden die Rollenrede des Philus,
  der Rat des Paullus und die Vormundschaftsanalogie mit Blick auf das
  Amt untersucht. Augustinus IV und XIV bieten einen Gegenentwurf.
- **2.1, 2.2 und 3:** Wortfamilien und Rektion, Endungsvarianten und
  Satzgliederung, Übersetzungskritik und eine Quellenpräsentation.
  Latein 12 behandelt philosophische Haltungen und Satire. Hier wird
  die dort eingeübte Unterscheidung von Sprecher und Autor auf Epos
  und Staatsdialog übertragen. Der Hexameter knüpft an Ovid in Latein 11 an.

Die Lektionen arbeiten mit Ausschnitten, nicht mit vollständigen Werken.
Vortrag, Musik- und Kunstbetrachtung, Diskussion, selbständige Arbeit mit
Grammatik und zweisprachigen Ausgaben, Recherche, Präsentation und Projekt
erfordern Unterricht oder eigene Materialien. Die Matrix bezeichnet diese
Anteile als `supported`. Es gibt keine eingebetteten Videos.

Das [Quellenregister](../latein-gymnasium-13/source-checks.json) dokumentiert
21 aufgerufene Seitentitel und 38 Textabschnitte in 23 der 24 Lektionen. Für den
Abgleich mit den heruntergeladenen Ausgaben wurden Großschreibung, Makrons,
Interpunktion, Leerzeichen und eingestreute Versnummern ignoriert. Das
Wortnetz ist eine eigene Zusammenstellung; alle deutschen Arbeitsfassungen
sind eigene Übersetzungen. Raffaels gemeinfreie *Schule von Athen* ist als
Bildimpuls zu Aristoteles lokal enthalten.

## Keine zweite Zuordnung von Lernverläufen

Abgleich mit [zam-os/zam, Stand 215ee0d](https://github.com/zam-os/zam/tree/215ee0dc470436bc38286b52fad5e5f8630db8d4/tests/fixtures/curriculum)
und `src/kernel/library/bundled-cells.ts`: Die nominelle 13er-Zelle
behandelt Ovid. Ihr Snapshot stimmt byteweise mit dem in Latein 11
überein. Alle vier IDs einschließlich der Hexameterfrage stehen bereits
im [Bestandsabgleich Latein 11](../latein-gymnasium-11/replaces-de-by.json).
Die Zelle der Jahrgangsstufe 12 ist ebenfalls vollständig [dort erfasst](../latein-gymnasium-12/replaces-de-by.json);
die kombinierte Frage zu Staat und Pflichten bleibt aktiv, weil die
Staatsdefinition allein nicht die gesamte frühere Abfrage ersetzt.

Damit bleibt keine eigenständige Altzelle für Latein 13. Die
[Zuordnung](../latein-gymnasium-13/replaces-de-by.json) bleibt leer
(`proposal-only`, `approved: null`), ohne `replaces` oder `retired_items`.
Die 24 neuen Atome tragen je zwei Karten. Nur die fünf zusätzlichen Atome
tragen den Kurs `eA`; gemeinsame Atome haben keine Kursbeschränkung.
