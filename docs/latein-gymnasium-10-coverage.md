# Latein 10 Gymnasium (Bayern): Lehrplanabgleich

Das Paket dient dem gemeinsamen Fachlehrplan für Latein 10 als 1. und 2.
Fremdsprache am bayerischen Gymnasium. Es gibt deshalb einen Lernpfad, keine
separaten Zweig-Pfade. Paketversion 0.0 steht zur Lehrkraftprüfung bereit.

## LehrplanPLUS und Nachbarstufen

Die Seite
<https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/latein> wurde am
2026-12-05 mit einem Browser User-Agent abgerufen. Der bytegenaue Snapshot
liegt in
[`latein-gymnasium-10/tests/fixtures/lehrplanplus-l10.html`](../latein-gymnasium-10/tests/fixtures/lehrplanplus-l10.html);
seine SHA-256 ist
`f044ae000702901dae6bd183acedb88837c72629ecd7a8fe2045f3446c6eaee5`.

`latein-gymnasium-10/scripts/check-curriculum.mjs` normalisiert Leerraum und
sucht jede Erwartung wortwörtlich im gespeicherten Lehrplan. Das Ergebnis sind
52 Zeilen von `L10-01` bis `L10-52`, davon 0 nicht gefunden. Die Hashes der
Snapshots für Latein 9, Latein 10, Latein 11 und die alte ZAM-Zelle werden
ebenfalls geprüft.

| Lernbereich | Etappe | Lektionen | Zeilen | `implemented` | `supported` |
| --- | --- | ---: | ---: | ---: | ---: |
| 1.1 Rede und Brief – Kommunikation in der Antike | Rede und Brief | 14 | 16 | 15 | 1 |
| 1.2 Liebe und Leidenschaft | Liebe und Leidenschaft | 11 | 13 | 12 | 1 |
| 1.3 Rom und Europa | Rom und Europa | 6 | 4 | 4 | 0 |
| 2.1 Wortschatz | Wortschatz | 3 | 3 | 3 | 0 |
| 2.2 Formen- und Satzlehre | Formen- und Satzlehre | 3 | 4 | 4 | 0 |
| 3 Methodik | Methodik | 4 | 12 | 10 | 2 |

Die vier `supported`-Zeilen betreffen Tätigkeiten, die nicht allein in der App
bewertet werden können:

- `L10-09`: verständnisgeleiteter Vortrag eines Cicero-Originaltexts;
- `L10-21`: Vortrag lateinischer Verse in korrekter Prosodie und Metrik;
- `L10-51`: adressatenbezogene Präsentation mit rhetorischen Kenntnissen;
- `L10-52`: Organisation und Durchführung eines Projekts zur Antike.

Für diese Zeilen liefert die App Aufgaben, Kriterien und Planungshilfen; Vortrag,
klassenzimmerbasierte Rückmeldung und Projektdurchführung bleiben im Unterricht.

Die Nachbarstufe 9 liest Phaedrus, Nepos, Caesar, Sueton und Martial und übt
historisches Präsens und indirekte Rede. Die Stufe 10 setzt diese Werkzeuge
voraus und wechselt zu Cicero, Plinius, Catull, Ovid und Rezeptionszeugnissen.
Sallust, Ciceros Philippiken, Ovids *Metamorphosen* und Philosophie der
Nachbarstufe 11 werden nicht beansprucht.

## Quellen und Textgenauigkeit

[`source-checks.json`](../latein-gymnasium-10/source-checks.json) enthält 29
Quellen. Für jede wurde 2026-12-05 der echte Seitentitel gelesen und zusammen mit
Antwortstatus und SHA-256 des abgerufenen Inhalts gespeichert. 222 lateinische
Textzeilen aus den Lektionen wurden nach Normalisierung von Leerraum,
Zeichensetzung, Makrons, `v`/`u`, Editionsklammern und Absatznummern gegen die
abgeholten Seiten geprüft. Übersetzungen und Analyseaufgaben stammen aus dem
Paket; ausgenommen sind die zwei ausdrücklich mit Quelle und Autor genannten
Übersetzungen Konrad Schwencks von 1818.

Die Seiten sind erst nach einem Klick verlinkt. Die App selbst erzeugt keine
Quellenrequests; Bilder und App-Inhalte sind Teil des Builds. Fortschritt und
frei formulierte Texte bleiben nur im Browser. Lehrkräfte-Videos sind bewusst
nicht Teil dieses ersten Pakets.

## ZAM-Zelle

Die Zelle `zam-academy:latein-gymnasium-10` verwendet Version
`2026.12.2`: 41 Atome, 123 Karten und pro Lektion stabile Deep-Links auf
`https://academy.zam-os.org/latein-gymnasium-10/#lesson=<id>`. Atom-, Item- und
Lesson-IDs sind gezogen und fest. Die Zelle enthält einen freigegebenen
`replaces`-Eintrag und keine `retired_items`.

`latein-gymnasium-10/scripts/validate-cell.mjs` prüft mit dem veröffentlichten
`zam-core` die Installation in eine leere Wegwerf-Bibliothek, alle 123 Karten,
Speicherung eines Recall-Datensatzes, idempotente Wiederinstallation und die
`latein-gymnasium-10/scripts/validate-migration.mjs` prüft die freigegebene
Übertragung: Erstinstallation und Upgrade von `2026.12.1` verschieben die
Historie von `…J03` unverändert, die drei übrigen alten Karten bleiben aktiv,
wiederholte Installationen ändern nichts, und wer Karten auf beiden IDs hält,
bekommt eine abgelehnte, zurückgerollte Installation.

## Freigegebene Zuordnung bestehender Karten

Thomas hat [`replaces-de-by.json`](../latein-gymnasium-10/replaces-de-by.json)
am 6. Dezember 2026 freigegeben (`approved: "2026-12-06"`). Die alte Zelle wurde am Commit
`d1fcaaa1a391c7945f55c7808a6e68bd382706df` von `zam-os/zam` bytegenau
gesichert.

| Alt-ID | Kategorie | Freigegebene Aktion | Begründung |
| --- | :---: | --- | --- |
| `…J01` | C | `keep-active` | Seneca und Stoa gehören in den aktuellen LehrplanPLUS erst zur Jahrgangsstufe 11. |
| `…J02` | C | `keep-active` | Der mehrteilige stoische Prompt bleibt ohne vollständigen Nachfolger in Latein 10. |
| `…J03` | A | `replace` zu `l10-distichon-check` | Atomar derselbe Abruf: Ein daktylischer Hexameter hat sechs Füße; der Nachfolger entfernt den Bezug zu Ovids *Metamorphosen*, die in Stufe 11 gelesen werden. |
| `…J04` | C | `keep-active` | Der zusammengesetzte Prompt behandelt Ovids *Metamorphosen* der Stufe 11, nicht die hier gelesenen Passagen der *Ars amatoria*. |

Entschieden am 6. Dezember 2026: `…J03` geht auf `l10-distichon-check` über;
`…J01`, `…J02` und `…J04` bleiben als Kategorie C aktiv.
