# Latein 11 Gymnasium (Bayern): Lehrplanabgleich

Das Paket dient dem gemeinsamen Fachlehrplan für Latein 11 als 1. und 2.
Fremdsprache am bayerischen Gymnasium. Es gibt deshalb einen einzigen
Lernpfad, keine separaten Zweig-Pfade. Paketversion 0.0 steht zur
Lehrkraftprüfung bereit.

## LehrplanPLUS und Nachbarstufen

Die Seite
<https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/latein> wurde am
2026-12-06 mit einem Browser User-Agent abgerufen. Der bytegenaue Snapshot
liegt in
[`latein-gymnasium-11/tests/fixtures/lehrplanplus-l11.html`](../latein-gymnasium-11/tests/fixtures/lehrplanplus-l11.html);
seine SHA-256 ist
`acc7d9a7fb45aee632af7a159ff1d300c1ee6ed426c6ef1af3f897fa84dd3e6b`.

`latein-gymnasium-11/scripts/check-curriculum.mjs` normalisiert Leerraum und
sucht jede Erwartung wortwörtlich im gespeicherten Lehrplan. Das Ergebnis sind
54 Zeilen von `L11-01` bis `L11-54`, davon 0 nicht gefunden. Die Hashes der
Snapshots für Latein 10, Latein 12 (grundlegendes und erhöhtes
Anforderungsniveau) sowie beider inventarisierter ZAM-Altzellen werden ebenfalls
geprüft.

| Lernbereich | Etappe | Lektionen | Zeilen | `implemented` | `supported` |
| --- | --- | ---: | ---: | ---: | ---: |
| 1.1 Politik in Krisenzeiten | Politik in Krisenzeiten | 12 | 14 | 13 | 1 |
| 1.2 Mythos – Verwandlung und Spiel | Mythos – Verwandlung und Spiel | 11 | 12 | 11 | 1 |
| 1.3 Denken – ein Schlüssel zur Welt | Denken – ein Schlüssel zur Welt | 8 | 9 | 9 | 0 |
| 2.1 Wortschatz | Wortschatz | 3 | 3 | 3 | 0 |
| 2.2 Formen- und Satzlehre | Formen- und Satzlehre | 3 | 4 | 4 | 0 |
| 3 Methodik | Methodik | 4 | 12 | 10 | 2 |
| **Gesamt** | **6 Etappen** | **41** | **54** | **50** | **4** |

Die vier `supported`-Zeilen betreffen Tätigkeiten, die nicht allein in einer
Browser-App durchgeführt oder bewertet werden können:

- `L11-08`: ausdrucksstarker, gestaltender Lesevortrag politischer Originaltexte;
- `L11-19`: phonetisch und metrisch korrekter Hexametervortrag aus Ovids *Metamorphosen*;
- `L11-53`: adressatenbezogene Präsentation in der Schule mit rhetorischen Kenntnissen;
- `L11-54`: Organisation und Durchführung eines Projekts in der Wissenschaftswoche.

Für diese Zeilen bietet die App vorbereitende Strategien, Skansions- und
Strukturhilfen, Projektmeilensteine sowie Bewertungskriterien; der reale Vortrag,
die Teamarbeit vor Ort und klassenzimmerbasierte Rückmeldung bleiben im
Unterricht.

Abgrenzung zu den Nachbarstufen:

- **Latein 10** (`f044ae00…`): Ciceros Prozessreden, Plinius’ Briefe, Catull, Ovids *Ars amatoria*, nachantikes Latein und das elegische Distichon werden vorausgesetzt, nicht wiederholt.
- **Latein 12 gA & eA** (`8171cffa…`, `2225b763…`): Senecas *Epistulae morales*, die römische Satire (Horaz/Juvenal), vertiefte Cicero-Lektüre sowie Lukrez (*De rerum natura* im eA) und Tacitus bleiben den Oberstufenkursen 12/13 vorbehalten.

## Quellen, Kunstwerke und Textgenauigkeit

[`source-checks.json`](../latein-gymnasium-11/source-checks.json) enthält 26
Quellen (HTTP 200, realer `<title>` und SHA-256 geprüft). 84 lateinische und
literarische Textabschnitte aus den 41 Lektionen wurden nach Normalisierung von
Leerraum, Zeichensetzung, Makrons, `v`/`u`, Ligaturen (`æ`/`ae` bei Shakespeare)
sowie zweier dokumentierter Latin-Library-Druckfehler (`0 vitae` → `O vitae` in
Cic. *Tusc.* 5,5 und `viris` → `vir is` in Erasmus’ *Moriae encomium* 24)
gegen die gespeicherten Seiten abgeglichen (84 Treffer, 0 Abweichungen). Sechs
Hexameter aus *Met.* 1,1–4 und 8,183.187 wurden auf Längen, Position, Elision und
Penthemimeres geprüft.

Alle vier gemeinfreien Kunstwerke (Gérôme *The Death of Caesar*, Bruegel d. Ä. (Umkreis)
*Landschaft mit dem Sturz des Ikarus*, David *Der Tod des Sokrates*, Raffael
*Die Schule von Athen*) sind lokal eingebettet. Die App stellt zur Laufzeit
keine Netzwerkrequests; Fortschritt und frei formulierte Texte verbleiben lokal
in `localStorage` (`latein_gym11_academy_progress_v1`). Lehrkräfte-Videos sind
gemäß Regel 4 nicht Teil des ersten Pakets.

## ZAM-Zelle

Die Zelle `zam-academy:latein-gymnasium-11` verwendet Version `2026.12.1`: 41
Atome (mit 35 stufeninternen `soft`-Voraussetzungen), 123 Karten und stabile
Deep-Links auf `https://academy.zam-os.org/latein-gymnasium-11/#lesson=<id>`.
Jedes Atom trägt `typical_age_min: 16` und `lehrplanplus-bayern`-Bindungen für
`grade: 11` (ohne `track`). Gemäß Thomas’ Freigabe vom 6. Dezember 2026
überträgt die Zelle die drei freigegebenen Kategorie-A-Karten
(`01K8GBE…J01`, `01K8GDB…J01`, `01K8GDB…J03`) über `replaces` und enthält
keine `retired_items`.

`latein-gymnasium-11/scripts/validate-cell.mjs` und
`latein-gymnasium-11/scripts/validate-migration.mjs` prüfen mit `zam-core` 0.54.0
die Installation in eine Wegwerf-Bibliothek, das Einschreiben aller 123 Karten,
Bewertung und idempotente Wiederinstallation sowie bei Erstinstallation und
Upgrade den verlustfreien Übertrag der drei Lernstände, den Verbleib der fünf
Kategorie-C-Altkarten (`deprecated_at === null`) und das Rollback bei
Kollisionen.

## Zuordnung bestehender Karten (`replaces-de-by.json`)

[`replaces-de-by.json`](../latein-gymnasium-11/replaces-de-by.json) ist auf
`status: "approved"` und `approved: "2026-12-06"` freigegeben (Thomas im
Antigravity-Chat zu PR #302 am 2026-12-06). Da der G9-LehrplanPLUS Ovids
*Metamorphosen* in Stufe 11 (statt früher G8 Stufe 13) behandelt und Sallust in
Stufe 11 liest, inventarisiert die Datei beide Altzellen (gesichert aus
`zam-os/zam` Commit `215ee0dc470436bc38286b52fad5e5f8630db8d4`):

1. **Stufe 11 Geschichtsschreibung** (`de-by:gymnasium-11-latein-geschichtsschreibung-sallust-tacitus-brevitas`, SHA-256 `8373624254b8515b82367ea2bc10f7a3b0df7e9aa1da383ccefabf58507f166f`):

| Alt-ID | Thema | Kategorie | Aktion | Begründung |
| --- | --- | :---: | --- | --- |
| `01K8GBE0000000000000000J01` | Sallust: *Brevitas* & *Inconcinnitas* vs. *Concinnitas* | A | `replace` → `l11-sallust-stil-check` | Atomar derselbe Abruf zum Hauptmerkmal von Sallusts Stil. |
| `01K8GBE0000000000000000J02` | Zusammengesetzter Prompt Sallust *Cat.* 11 | C | `keep-active` | Mehrteilige Synthesekarte (Dekadenzmodell + Charakteristik + Stil); nicht über mehrere Karten verteilbar. |
| `01K8GBE0000000000000000J03` | Tacitus *Annales*: *Sine ira et studio* | C | `keep-active` | Tacitus gehört nicht zum LehrplanPLUS der Stufe 11 (erst Q12/13). |
| `01K8GBE0000000000000000J04` | Zusammengesetzter Prompt Tacitus (*Annales* & *Germania*) | C | `keep-active` | Nicht Teil von Latein 11. |

2. **Nachbarstufe 13 Ovid** (`de-by:gymnasium-13-latein-dichtung-ovid-metamorphosen-daedalus-apollo`, SHA-256 `ef98d6577d327f863ded9ffdb1b0e1b60134bd95e916a2b17fed131caaa4307f`):

| Alt-ID | Thema | Kategorie | Aktion | Begründung |
| --- | --- | :---: | --- | --- |
| `01K8GDB0000000000000000J01` | Pythagoras-Leitmotiv *Omnia mutantur, nihil interit* | A | `replace` → `l11-ovid-pythagoras-check` | Atomar derselbe Abruf zu Buch 15 der *Metamorphosen*. |
| `01K8GDB0000000000000000J02` | Zusammengesetzter Prompt Proömium + Daedalus | C | `keep-active` | Verbindet mehrere Themen und schreibt *Met.* 2,137 (*medio tutissimus ibis* aus Phaethon) fälschlich Daedalus zu. |
| `01K8GDB0000000000000000J03` | 5. Fuß des Hexameters (Daktylus) | A | `replace` → `l11-ovid-hexameter-check` | Atomar derselbe Abruf zur Metrik des Hexameters. |
| `01K8GDB0000000000000000J04` | Zusammengesetzter Prompt Apollo/Daphne + Hexameter-Schema | C | `keep-active` | Kombiniert unvereinbare Einzelthemen in einer Karte. |

**Entscheidung vom 2026-12-06:** Thomas hat alle drei dokumentierten Kategorie-A-Übergänge (`01K8GBE…J01`, `01K8GDB…J01` und `01K8GDB…J03`) freigegeben; alle fünf Kategorie-C-Altkarten bleiben unverändert aktiv. Die beiden von Stufe 10 am 2026-12-06 offen gelassenen Seneca-Karten (`01K8GAC…J01` und `…J02`) haben auch in Stufe 11 keinen Nachfolger, da L11 1.3 Cicero und Erasmus (nicht Seneca) liest; sie bleiben ohne zweite Zeile aktiv.
