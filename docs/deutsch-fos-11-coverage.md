# Deutsch 11 Fachoberschule: Lehrplan, Umfang und Nachweise

Stand: 7. Dezember 2026. Das Paket umfasst 59 Lektionen in 4 Etappen mit 59 Atomen und 118 Karten.

## Offizielle Grundlage

LehrplanPLUS führt für Deutsch in Jahrgangsstufe 11 an der Fachoberschule einen einzigen Fachlehrplan für alle Ausbildungsrichtungen, gültig ab Schuljahr 2026/27. Er wurde am 7.12.2026 direkt mit einem Browser-User-Agent abgerufen (keine Archivfassung) und liegt gzip-komprimiert in `deutsch-fos-11/tests/fixtures/zam-deutsch-fos11-lehrplan.html.gz`; die SHA-256 der entpackten Seite steht als `curriculum_sha256` in [coverage.json](../deutsch-fos-11/coverage.json).

| Fachlehrplan | SHA-256 |
| --- | --- |
| [fos/11/deutsch/gueltig_ab_26_27](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/deutsch/gueltig_ab_26_27) | `dd3ecce4e15d6244406a6138c2716692045540ab8050633c4b99f45f01794061` |

Die Adressen `fachlehrplan/fos/11/deutsch` ohne Suffix und `…/fos/11/deutsch/regulaer` liefern nur die Startseite von LehrplanPLUS, keinen Plan.

| Lernbereich | Abschnitte | Kompetenzerwartungen | Lektionen |
| --- | --- | --- | --- |
| Sprechen und Zuhören | 1.1–1.3 | 7 | 8 |
| Lesen – mit Texten und weiteren Medien umgehen | 2.1–2.4 | 18 | 20 |
| Schreiben | 3.1–3.3 | 22 | 21 |
| Sprachgebrauch und Sprache untersuchen und reflektieren | 4.1–4.3 | 10 | 10 |

Zusammen 57 Kompetenzerwartungen in 13 Abschnitten. Der Plan nennt keine Stundenansätze und keine Inhaltsblöcke zu den Kompetenzen; `hours` bleibt deshalb `null`, und keine Lektion trägt eine Stundenzahl.

Die Erwartungen stehen wortgleich in `coverage.json`. Geprüft wird das mit `node scripts/check-curriculum.mjs` im Paket: Das Skript entpackt die gespeicherte Seite, vergleicht die SHA-256, liest Lernbereiche, Abschnitte und Erwartungen aus dem HTML und vergleicht sie Zeile für Zeile mit `coverage.json`. Ergebnis am 7.12.2026: `ok: 57 verbatim curriculum rows, 0 missing; 59 lessons all mapped; curriculum hash matches.`

## Was das Paket leistet und was im Unterricht bleibt

- `implemented` (46 Zeilen): Erklärung, Modell, Fälle und Aufgaben decken die Erwartung ab.
- `supported` (11 Zeilen): Das Paket liefert Wissen, Modelle und Übungen zur Vorbereitung; die Tätigkeit selbst geschieht im Unterricht. Das betrifft das Zuhören in echten Gesprächen, Debatten und Referaten (1.1.1, 1.1.2, 1.3.1), das Vortragen, freie Sprechen und Referieren vor einer Klasse (1.2.1 bis 1.2.4), die Lektüre einer Ganzschrift (2.2.6), die Herstellung eines Medienprodukts (2.4.3), das gemeinsame Schreiben in einer Gruppe (3.1.4) und die Beobachtung echter Gespräche (4.1.3).

## Fachliche Entscheidungen

**Ein Plan für alle Ausbildungsrichtungen.** Der Fachlehrplan unterscheidet keine Zweige und keinen Profilbereich; die App braucht deshalb keine Richtungsauswahl. Die 11. Klasse der FOS ist die Vorklasse, die Zelle bindet `exam_relevant: false`.

**Hören ohne Aufnahmen.** Das Paket liefert keine Audiodateien und keine fremden Einbettungen. Die beiden Lektionen mit Hörtext (1.1.1 und 1.1.2) legen einen eigenen Vorlesetext bereit, der eingeklappt bleibt, bis eine andere Person ihn vorgelesen hat.

**Eigene Texte statt Zitate.** Alle `material`-Texte sind für dieses Paket geschriebene Beispieltexte (Gesprächsbeiträge, Protokolle, Prosa- und Szenenauszüge, Sachtexte, Diagramme). Kein bestehendes Werk wird zitiert oder nachgedruckt. Die Wikisource-Links in `sourceIds` sind ausschließlich Weiterlesen-Hinweise zu Texten, deren Genre die Lektion behandelt.

**Beispieldaten in Diagrammen.** Die drei Diagramm-Lektionen (`dfos11-sachtexte-auswerten`, `dfos11-ueberarbeiten-entwicklung`, `dfos11-fehleranalyse-strategien`) zeigen ausdrücklich als Beispielrechnung gekennzeichnete Zahlen eines fiktiven Kurses; dieselben Zahlen stehen im Materialtext der Lektion. Aktuelle Statistiken nennt das Paket nicht.

**Gegenwartsliteratur statt Epochenkanon.** Der FOS-Plan verlangt Literatur des 20. und 21. Jahrhunderts, pragmatische Texte, Medien und KI-gestützte Verfahren. Epochen wie Barock, Aufklärung oder Sturm und Drang, die das Gymnasium 11 behandelt, kommen nicht vor.

## Nachbarjahrgänge

Für Deutsch an der Fachoberschule in Jahrgangsstufe 12 und 13 ließ sich am 7.12.2026 kein Fachlehrplan abrufen. Die LehrplanPLUS-Seite zu Deutsch 11 verlinkt für die FOS 12 und 13 Pläne anderer Fächer (unter anderem Englisch, Chemie, Politik und Gesellschaft, Mathematik), aber keinen Deutsch-Plan; die Adressen `fachlehrplan/fos/12/deutsch` und `fachlehrplan/fos/13/deutsch` antworten mit der Startseite. `coverage.json` pinnt deshalb keine Nachbar-Snapshots (`neighbours: []`).

Die FOS beginnt in Bayern in Jahrgangsstufe 11; einen eigenen FOS-10-Jahrgang als Vorgänger gibt es nicht. Die Lektionen führen alles, was der Plan nennt, selbst ein, weil die Schülerinnen und Schüler aus verschiedenen Schularten kommen. Sollte LehrplanPLUS inzwischen Deutsch-Pläne für die FOS 12 und 13 führen, wäre das vor einem Ausbau zu prüfen; dieses Paket nimmt nichts davon vorweg.

## Quellen

Die App verlinkt zehn Quellen. Ihre echten Seitentitel und die SHA-256 der abgerufenen Seiten stehen in [source-checks.json](../deutsch-fos-11/source-checks.json), geprüft am 7.12.2026:

| id | Seitentitel |
| --- | --- |
| lehrplan | LehrplanPLUS - Fachoberschule - 11 - Deutsch - Fachlehrpläne |
| kafka-verwandlung | Die Verwandlung – Wikisource |
| kafka-vor-dem-gesetz | Vor dem Gesetz – Wikisource |
| kafka-hungerkuenstler | Ein Hungerkünstler – Wikisource |
| schwitters-anna-blume | An Anna Blume – Wikisource |
| hoddis-weltende | Weltende – Wikisource |
| trakl-grodek | Grodek – Wikisource |
| tucholsky-ratschlaege | Ratschläge für einen schlechten Redner – Wikisource |
| sprache-regelwerk | Regeln und Wörterverzeichnis |
| dwds | Digitales Wörterbuch der deutschen Sprache |

Erklärvideos folgen gemäß `AGENTS.md` Abschnitt 4 in einem eigenen Schritt; dieses Paket fügt keine hinzu.

## Bestandsabgleich der alten Karten

Im Verzeichnis `tests/fixtures/curriculum` von zam-os/zam (Baum von `main`, abgerufen am 7.12.2026 mit `gh api repos/zam-os/zam/contents/tests/fixtures/curriculum --paginate`) liegt keine `de-by`-Zelle für Deutsch an der Fachoberschule oder Berufsoberschule. Das Paket hat deshalb kein `replaces-de-by.json`, kein `retired_items` und kein `scripts/validate-migration.mjs`; die Zelle deklariert keine `replaces`, und `scripts/validate-cell.mjs` prüft Einschreibung, Idempotenz und Voraussetzungskanten ohne Migration.

Im selben Verzeichnis liegen drei `de-by`-Deutsch-Zellen des Gymnasiums, deren Themen in die FOS 11 ragen (Fixture-Dateien in `tests/fixtures/curriculum`):

| Datei | Thema | Bezug zur FOS 11 |
| --- | --- | --- |
| `de-by-gymnasium-11-deutsch-romantik-sehnsucht-schauerromantik-realismus-kvt.json` | Romantik, Schauerromantik, Realismus | vermutlich kein Kandidat: der FOS-Plan verlangt Literatur des 20. und 21. Jahrhunderts |
| `de-by-gymnasium-12-deutsch-literatur-der-moderne-kafka-verwandlung-thomas-mann-kvt.json` | Kafka, Die Verwandlung; Thomas Mann | die Lektion `dfos11-ganzschrift-lektuere` verweist auf Die Verwandlung, und ihr Beispiel-Leseplan folgt dem Plot dieser Erzählung |
| `de-by-gymnasium-13-deutsch-gegenwartsliteratur-erinnerungskultur-schlink-vorleser-postmoderne-kvt.json` | Gegenwartsliteratur, Erinnerungskultur | das Paket hat eine eigene Lektion `dfos11-gegenwartsliteratur-leitideen` |

Aufgenommen wurde keine dieser drei Zellen: Sie gehören zu einer anderen Schulart und zu anderen Jahrgangsstufen, und die FOS-11-Zelle ersetzt keine Gymnasium-Karten. Zwölf Lektionen verweisen auf Kafkas Texte als Weiterlesen-Hinweise (`sourceIds`); die Beispieltexte der Lektionen sind eigene.

Vorschlag des Autors, noch nicht von Thomas bestätigt: Alle drei Gymnasium-Zellen bleiben außen (C, keep-active); die Zuordnung ist nicht genehmigt. Die Zelle `zam-academy:deutsch-fos-11` deklariert deshalb weder `replaces` noch `retired_items`, und es gibt weiterhin kein `replaces-de-by.json`.

Offen bleibt nur die Bestandsfrage, ob in zam-os/zam inzwischen eine Deutsch-Zelle für die FOS oder eine BOS-Deutsch-Zelle mit Themen der FOS 11 liegt. Der Abgleich vom 7.12.2026 fand keine; solange das so ist, bleibt die Zelle ohne `replaces`.
