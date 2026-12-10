# Deutsch 12/13 Gymnasium – Lehrplanabgleich & Bestandszuordnung

Stand des Abgleichs: **10. Dezember 2026**.

## 1. Abgedeckter Fachlehrplan (LehrplanPLUS Bayern)

Das Paket folgt dem [gemeinsamen Fachlehrplan Deutsch 12/13 am
Gymnasium](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/deutsch/regulaer)
der Qualifikationsphase. Es gibt genau **einen** Deutsch-Fachlehrplan für die
Oberstufe; er ist als „erhöhtes Anforderungsniveau“ ausgewiesen und gilt für alle
Ausbildungsrichtungen (wie Mathematik 12). Die Adressen `…/12/deutsch` ohne Suffix
sowie `…/grundlegend` und `…/erhoeht` liefern nur die Startseite. Der Plan deckt
die Jahrgangsstufen **12 und 13** gemeinsam ab.

| Grundlage | Offizielle URL | Abrufdatum | SHA-256 | KEs | Lektionen |
| --- | --- | --- | --- | ---: | ---: |
| Deutsch 12/13 (Qualifikationsphase) | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/deutsch/regulaer` | 2026-12-10 | `40f6a1b3b18bf3d030481c58efec7920a86b6425cb5944dad0ca2e2fce7a77f0` | 57 | 63 |

Die Seite wurde live mit Browser-User-Agent abgerufen und ist byte-identisch mit
der Nachbar-Seite, die `deutsch-gymnasium-11` bereits gespeichert hat. Sie liegt
gzip-komprimiert in
[`tests/fixtures/zam-deutsch12-lehrplan.html.gz`](../deutsch-gymnasium-12/tests/fixtures/zam-deutsch12-lehrplan.html.gz).
`node scripts/check-curriculum.mjs` extrahiert die Erwartungen erneut und
vergleicht sie in Reihenfolge: **`57 rows, 0 not found`**, mit vollständiger
Abdeckung aller **63 Lektionen** (`63/63`). Die fünf Epochenteil-Expectations
(2.2.4–2.2.8) sind eigene Zeilen der Seite und werden als eigene Zeilen geführt.

| Lernbereich | Umfang | Erwartungen | Lektionen |
| --- | --- | ---: | ---: |
| D12/13 LB 1 · Sprechen und Zuhören | Alle Ausbildungsrichtungen | 10 | 10 |
| D12/13 LB 2 · Lesen – mit Texten und weiteren Medien umgehen | Alle Ausbildungsrichtungen | 23 | 30 |
| D12/13 LB 3 · Schreiben | Alle Ausbildungsrichtungen | 13 | 13 |
| D12/13 LB 4 · Sprachgebrauch und Sprache untersuchen und reflektieren | Alle Ausbildungsrichtungen | 11 | 10 |

Der Fachlehrplan nennt **keine Wochenstunden je Lernbereich** für die
Qualifikationsphase; deshalb führt `coverage.json` in `areas[].hours` ehrlich
`null` statt geratener Stundenzahlen. Die Stundenplanung liegt bei der Schule.

**15 Erwartungen sind `supported`** (42 `implemented`): LB 1 außer 1.3.1 und
1.3.3 (die beiden Hörtexte, Vortrag, Referat/Rede, Medien, Rhetorik,
Prüfungsgespräch/Moderation und szenisches Spiel), 2.1.1 (Repertoire erweitern
durch echte Lektüre), 2.2.13 (produktives Gestalten), 2.2.14 (fünf Ganzschriften),
2.4.3 (Film/audiovisuelle Werke), 3.1.3 (live Mitschrift), 3.1.5 (Software
bedienen) und 3.3.2 (Überarbeitung im Team). Ihre Lektionen liefern Modelle,
interaktive Visualisierungen und Aufgaben und benennen ausdrücklich, welche Praxis
im Unterricht oder außerhalb der App bleibt. Das Paket liefert keine
Aufnahmen; die beiden Hörtexte werden vor dem Aufklappen vorgelesen.

## 2. Grenzen zu Jahrgangsstufe 11

Der Nachbarplan [Deutsch
11](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/deutsch)
(SHA-256 `a57b1ce1…66fe`) ist in
[`tests/fixtures/zam-deutsch11-lehrplan.html.gz`](../deutsch-gymnasium-12/tests/fixtures/zam-deutsch11-lehrplan.html.gz)
gespeichert. D11 behandelt Barock, Aufklärung und Sturm und Drang (17./18. Jh.);
dieses Paket baut darauf auf und behandelt **Klassik, Romantik, Realismus,
Moderne, Nachkriegszeit und Gegenwart** (19.–21. Jh.), die D11 ausdrücklich an
die Qualifikationsphase verwiesen hat. Gattungskategorien, Kommunikationsmodelle
und Rechtschreibstrategien aus D10/D11 werden als bekannt vorausgesetzt und
vertieft (z. B. Gattungen im Epochenwandel, Sprachphilosophie, Semantik).

## 3. Bestandsabgleich alter ZAM-Karten (`replaces-de-by.json`)

Status: **`approved`** (`approved: "2026-12-10"`). Thomas hat im OpenCode-Chat zu
PR #325 am 10.12.2026 freigegeben: „Du darfst als Admin mergen, Mapping-Freigabe
erteilt.“ Referenz-Commit aus `zam-os/zam`:
`215ee0dc470436bc38286b52fad5e5f8630db8d4`. Drei byte-exakte Snapshots (LF) liegen
unter [`tests/fixtures/`](../deutsch-gymnasium-12/tests/fixtures/):

| Datei | Zelle | SHA-256 |
| --- | --- | --- |
| `de-by-gymnasium-11-deutsch-romantik-…-kvt.json` | Romantik, Schauerromantik, Realismus | `a4dcb351…20c0` |
| `de-by-gymnasium-12-deutsch-literatur-der-moderne-…-kvt.json` | Moderne, Kafka, Thomas Mann, Hesse | `73a1cbaf…1bc3` |
| `de-by-gymnasium-13-deutsch-gegenwartsliteratur-…-kvt.json` | Gegenwart, Erinnerungskultur, Schlink, Kehlmann | `e5bee0d7…cf48` |

Diese drei Zellen gehören zur Gymnasium-Oberstufe: `deutsch-gymnasium-11` hat die
Romantik-Zelle ausdrücklich „für ein späteres Oberstufenpaket“ aktiv gelassen, und
`deutsch-fos-11` hat (von Thomas am 8.12.2026 bestätigt) alle drei Gymnasium-Zellen
ausdrücklich außen vor gelassen. Dieses Paket übernimmt sie mit Thomas' Freigabe
vom 10.12.2026:

| Alte Karte | Kategorie | Nachfolger (Slug) | Begründung |
| --- | --- | --- | --- |
| Romantik `…J01` Blaue Blume | A | `d12-romantik-sehnsucht-check` | Gleicher Einzelabruf (2.2.4). |
| Romantik `…J02` Epochensynthese | B | `d12-romantik-sehnsucht-recall` | Ganze mehrteilige Synthese bleibt auf einem Nachfolger (2.2.4). |
| Romantik `…J03` Sandmann/Olimpia | A | `d12-schauerromantik-sandmann-check` | Gleicher Einzelabruf (2.2.4). |
| Romantik `…J04` Schwarze Romantik + Realismus | B | `d12-schauerromantik-sandmann-recall` | Ganze Synthese Hoffmann → Fontane (2.2.4/2.2.5). |
| Moderne `…J01` kafkaesk | A | `d12-kafka-verwandlung-check` | Gleicher Einzelabruf (2.2.6). |
| Moderne `…J02` Verwandlung-Analyse | B | `d12-kafka-verwandlung-recall` | Ganze mehrteilige Analyse (2.2.6). |
| Moderne `…J03` Buddenbrooks/Verfall | A | `d12-mann-hesse-grossepik-check` | Gleicher Einzelabruf (2.2.6). |
| Moderne `…J04` Mann + Hesse | B | `d12-mann-hesse-grossepik-recall` | Ganze Synthese Buddenbrooks/Steppenwolf (2.2.6). |
| Gegenwart `…J01` Vorleser/Analphabetismus | A | `d12-erinnerungskultur-vorleser-check` | Gleicher Einzelabruf (2.2.7). |
| Gegenwart `…J02` Vorleser + Erinnerungskultur | B | `d12-erinnerungskultur-vorleser-recall` | Ganze Synthese inkl. Assmann (2.2.7). |
| Gegenwart `…J03` Kehlmann/Konjunktiv I | A | `d12-gegenwartsliteratur-kehlmann-check` | Gleicher Einzelabruf (2.2.8). |
| Gegenwart `…J04` Kehlmann + postdramatisches Theater | B | `d12-gegenwartsliteratur-kehlmann-recall` | Ganze Synthese (2.2.8). |

Gesamtbilanz (freigegeben): **6 A / 6 B / 0 C** über 12 Bestandsfragen in 3
Snapshots. `cell.json` deklariert **genau diese zwölf** `replaces` und **keine**
`retired_items`; die Nachfolgerkarten tragen den alten Inhalt (A: gleiche Frage,
B: ganze Frage, Antwort und Musterlösung; zwei B-Musterlösungen mit dokumentierter
Zitatkorrektur, siehe `reason`).
[`scripts/validate-cell.mjs`](../deutsch-gymnasium-12/scripts/validate-cell.mjs)
prüft mit `zam-core@0.54.0` die frische Installation (126 Karten, idempotent);
[`scripts/validate-migration.mjs`](../deutsch-gymnasium-12/scripts/validate-migration.mjs)
prüft, dass die 12 Karten samt Review-Historien unverändert auf die Nachfolger
übergehen, die alten Ids die aktiven Reviews verlassen, wiederholte Installation
nichts ändert und eine Bibliothek mit beiden Ids die automatische Zusammenführung
verweigert.

### Nachbarzellen – Frage an Thomas

| Zelle | Entscheidung |
| --- | --- |
| `de-by:gymnasium-9-deutsch-eroerterung-literatur-weimarer-klassik` | Die zwei Klassik-Karten (J03 Beginn 1786, J04 Epochensynthese) sind im freigegebenen Abgleich von `deutsch-gymnasium-9` als C/keep-active inventarisiert. Klassik gehört zu D12/13 (2.2.4); eine Übernahme durch dieses Paket ist eine **Frage an Thomas** (Präzedenz Physik 10→11). |
| `de-by:gymnasium-10-deutsch-expressionismus-episches-theater-brecht` | Expressionismus-Synthese (J02) und Brecht (J03/J04) sind im freigegebenen Abgleich von `deutsch-gymnasium-10` als C/keep-active inventarisiert; J01 (Reihungsstil) wurde bereits von D10 ersetzt. Moderne/Expressionismus gehört zu D12/13 (2.2.6); eine Übernahme der keep-active-Karten ist eine **Frage an Thomas**. |

Lehrkraftprüfung und Lehrkräfte-Videos bleiben offen (`version: "0.0"`).
