# Deutsch 12 Fachoberschule: Lehrplan, Umfang und Nachweise

Stand: 14. Dezember 2026 (Lehrplanabruf am 13. Dezember 2026, Lektorat aller Lektionen und Karten am 14. Dezember 2026). Das Paket umfasst 63 Lektionen in 4 Etappen mit 63 Atomen und 126 Karten.

## Offizielle Grundlage

LehrplanPLUS führt für Deutsch in Jahrgangsstufe 12 an der Fachoberschule einen einzigen Fachlehrplan für alle Ausbildungsrichtungen, gültig ab Schuljahr 2027/28. Er wurde am 13.12.2026 direkt mit einem Browser-User-Agent abgerufen (keine Archivfassung) und liegt gzip-komprimiert in `deutsch-fos-12/tests/fixtures/zam-deutsch-fos12-lehrplan.html.gz`; die SHA-256 der entpackten Seite steht als `curriculum_sha256` in [coverage.json](../deutsch-fos-12/coverage.json).

| Fachlehrplan | SHA-256 |
| --- | --- |
| [fos/12/deutsch/gueltig_ab_27_28](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/deutsch/gueltig_ab_27_28) | `08b98f43ef9484c40a62bbaf47dc433713c97bbe43b131b41ce9e9e2413407fc` |

Die Adresse `fachlehrplan/fos/12/deutsch` ohne Suffix sowie `…/fos/12/deutsch/regulaer` und die älteren Schlüssel `gueltig_ab_17_18`, `gueltig_ab_18_19` und `gueltig_ab_19_20` liefern nur die Startseite von LehrplanPLUS oder eine Fehlerseite, keinen Plan. Der Schlüssel `gueltig_ab_27_28` ist die einzige erreichbare Fassung; `gueltig_ab_26_27` ist der Plan der Jahrgangsstufe 11 (siehe Nachbarjahrgänge).

| Lernbereich | Abschnitte | Kompetenzerwartungen | Lektionen |
| --- | --- | --- | --- |
| Sprechen und Zuhören | 1.1–1.4 | 10 | 10 |
| Lesen – mit Texten und weiteren Medien umgehen | 2.1–2.4 | 17 | 19 |
| Schreiben | 3.1–3.3 | 24 | 24 |
| Sprachgebrauch und Sprache untersuchen und reflektieren | 4.1–4.3 | 10 | 10 |

Zusammen 61 Kompetenzerwartungen in 14 Abschnitten. Der Plan nennt keine Stundenansätze; `hours` bleibt deshalb `null`, und keine Lektion trägt eine Stundenzahl. Abschnitt 2.2.2 (literarische Texte erschließen) ist auf drei Lektionen aufgeteilt, weil er Epik, Drama und Lyrik gleichermaßen verlangt; deshalb stehen in Lernbereich 2 neunzehn Lektionen siebzehn Zeilen gegenüber.

Die Erwartungen stehen wortgleich in `coverage.json`. Geprüft wird das mit `node scripts/check-curriculum.mjs` im Paket: Das Skript entpackt die gespeicherte Seite, vergleicht die SHA-256, liest Lernbereiche, Abschnitte und Erwartungen aus dem HTML und vergleicht sie Zeile für Zeile mit `coverage.json`. Ergebnis am 13.12.2026: `ok: 61 verbatim curriculum rows, 0 missing; 63 lessons all mapped; curriculum hash matches.`

## Was das Paket leistet und was im Unterricht bleibt

- `implemented` (46 Zeilen): Erklärung, Modell, Fälle und Aufgaben decken die Erwartung ab.
- `supported` (15 Zeilen): Das Paket liefert Wissen, Modelle und Übungen zur Vorbereitung; die Tätigkeit selbst geschieht im Unterricht. Das betrifft das Zuhören in echten Gesprächen und das Zurückmelden (1.1.1, 1.1.2), das Vortragen, freie Sprechen und Referieren vor einer Klasse (1.2.1 bis 1.2.4), die Gesprächsführung und die Debatte (1.3.1, 1.3.2), das szenische Spiel (1.4.1, 1.4.2), das Rollenspiel als handlungsorientiertes Verfahren (2.2.4), die Lektüre einer Ganzschrift (2.2.6), die Herstellung eines Medienprodukts (2.4.3), das gemeinsame Schreiben in einer Gruppe (3.1.4) und die Beobachtung echter Gespräche (4.1.3).

## Fachliche Entscheidungen

**Ein Plan für alle Ausbildungsrichtungen.** Der Fachlehrplan unterscheidet weder Zweige noch Ausbildungsrichtungen und hat keinen Profilbereich; die App braucht deshalb keine Richtungsauswahl. Die Zelle bindet `exam_relevant: true`: Am Ende der Jahrgangsstufe 12 steht die Fachabiturprüfung, in der Deutsch schriftlich geprüft wird (wie in `mathematik-fos-12`). Der gespeicherte Fachlehrplan nennt die Prüfung nicht; die Angabe ist bei der Lehrkraftprüfung zu bestätigen.

**Szenisches Spiel ist im Plan optional.** Der Abschnitt 1.4 trägt im Plan die Kennzeichnung „(optional)". Das Paket enthält die beiden Lektionen trotzdem, weil sie mit der Gesprächsführung und der Interpretation zusammenhängen; `optional_lessons` bleibt leer, und die Zeilen 1.4.1 und 1.4.2 stehen als `supported` in der Matrix.

**Hören ohne Aufnahmen.** Das Paket liefert keine Audiodateien und keine fremden Einbettungen. Die beiden Lektionen mit Hörtext (1.1.1 und 1.1.2) legen einen eigenen Vorlesetext bereit, der eingeklappt bleibt, bis eine andere Person ihn vorgelesen hat.

**Eigene Texte statt Zitate.** Alle `material`-Texte sind für dieses Paket geschriebene Beispieltexte (Gesprächsbeiträge, Protokolle, Prosa- und Szenenauszüge, Sachtexte, Diagrammbeschreibungen). Kein bestehendes Werk wird zitiert oder nachgedruckt. Die Wikisource-Links in `sourceIds` sind ausschließlich Weiterlesen-Hinweise zu Texten, deren Genre die Lektion behandelt.

**Beispieldaten in Diagrammen.** Die drei Diagramm-Lektionen (`dfos12-sachtexte-auswerten`, `dfos12-medien-einfluss`, `dfos12-stoffsammlung-material`) zeigen ausdrücklich als Beispielrechnung gekennzeichnete Zahlen einer fiktiven Bewertung oder Erhebung; die Achsenbeschriftung und die Modellschritte nennen das. Aktuelle Statistiken nennt das Paket nicht.

**KI als Werkzeug, nicht als Autorität.** Die Lektionen zu KI-Anwendungen arbeiten mit einer erfundenen Beispielantwort, die die Lernenden prüfen. Das Paket behauptet nicht, was ein echtes Modell ausgibt.

**Aufteilung von 2.2.2.** Die Erwartung verlangt das Erschließen literarischer Texte; das Paket widmet ihr eine Lektion zu Epik, eine zu Drama und eine zu Lyrik, damit jede Textsorte ihr eigenes Verfahren und ein eigenes Modell bekommt.

## Nachbarjahrgänge

Die Pläne der Jahrgangsstufen 11 und 13 wurden am 13.12.2026 ebenfalls abgerufen, als gzip-Snapshots abgelegt und in `coverage.json` mit ihrer SHA-256 gepinnt; `scripts/check-curriculum.mjs` prüft beide Hashes mit.

| Jahrgang | Fachlehrplan | SHA-256 |
| --- | --- | --- |
| 11 | [fos/11/deutsch/gueltig_ab_26_27](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/deutsch/gueltig_ab_26_27) | `dd3ecce4e15d6244406a6138c2716692045540ab8050633c4b99f45f01794061` |
| 13 | [fos/13/deutsch/gueltig_ab_28_29](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/deutsch/gueltig_ab_28_29) | `8038c7a87e4bdbcc27f496e4e384f3908e0bd54294b014e7a8bed7147c2ee527` |

Das Paket [deutsch-fos-11](../deutsch-fos-11/) deckt die Vorklasse ab. Die Lektionen der Jahrgangsstufe 12 vertiefen, was dort eingeführt wurde (Mitschrift, Vortrag, Debatte, Lesestrategien, Stellungnahme, Rechtschreibstrategien), und führen neu ein, was der Plan der 12. Klasse verlangt. Was der Plan der 13. Klasse voraussetzt, bleibt außen vor.

## Quellen

Die App verlinkt acht Quellen. Ihre echten Seitentitel und die SHA-256 der abgerufenen Seiten stehen in [source-checks.json](../deutsch-fos-12/source-checks.json), geprüft am 13.12.2026:

| id | Seitentitel |
| --- | --- |
| lehrplan | LehrplanPLUS - Fachoberschule - 12 - Deutsch - Fachlehrpläne |
| kafka-verwandlung | Die Verwandlung – Wikisource |
| kafka-vor-dem-gesetz | Vor dem Gesetz – Wikisource |
| hoddis-weltende | Weltende – Wikisource |
| trakl-grodek | Grodek – Wikisource |
| tucholsky-ratschlaege | Ratschläge für einen schlechten Redner – Wikisource |
| sprache-regelwerk | Regeln und Wörterverzeichnis |
| dwds | Digitales Wörterbuch der deutschen Sprache |

Erklärvideos folgen gemäß `AGENTS.md` Abschnitt 4 in einem eigenen Schritt; dieses Paket fügt keine hinzu.

## Bestandsabgleich der alten Karten

Im Verzeichnis `tests/fixtures/curriculum` von zam-os/zam (Baum von `main`, Commit `215ee0dc470436bc38286b52fad5e5f8630db8d4`, abgerufen am 13.12.2026 mit `gh api repos/zam-os/zam/contents/tests/fixtures/curriculum --paginate`) liegen 243 Dateien, davon 53 `de-by`-Zellen. Unter ihnen ist keine Zelle für Deutsch an der Fachoberschule oder Berufsoberschule: Die einzige BOS-Zelle ist Physik (`de-by-bos-10-optik-kvt.json`), die einzige FOS-Zelle ist `zam-academy-physik-fos-11-kvt.json`.

Das Paket hat deshalb kein `replaces-de-by.json`, kein `retired_items` und kein `scripts/validate-migration.mjs`; die Zelle deklariert keine `replaces`, und `scripts/validate-cell.mjs` prüft Einschreibung, Idempotenz und Voraussetzungskanten ohne Migration.

Die drei `de-by`-Deutsch-Zellen des Gymnasiums (11: Romantik, Schauerromantik, Realismus; 12: Kafka, Die Verwandlung, Thomas Mann; 13: Gegenwartsliteratur, Erinnerungskultur) sind im Academy-Repository bereits belegt: `deutsch-gymnasium-11` und `deutsch-gymnasium-12` führen sie in ihren `replaces-de-by.json` (191 Pakete mit einer solchen Datei, 236 verschiedene `de-by`-ids, keine davon mit `fos` oder `bos`). Sie gehören zu einer anderen Schulart und zu anderen Jahrgangsstufen; die FOS-12-Zelle ersetzt keine Gymnasium-Karten. Lektionen verweisen auf Kafkas Texte, auf van Hoddis, Trakl und Tucholsky nur als Weiterlesen-Hinweise (`sourceIds`); die Beispieltexte der Lektionen sind eigene.

Ob eine der Gymnasium-Zellen der Nachbarjahrgänge in dieses Mapping gehört, hat Thomas am 14.12.2026 in der Claude-Code-Session zu diesem Paket entschieden: »Ja, dort lassen«. Die Gymnasium-Zellen bleiben bei ihrer Schulart; die Zelle Deutsch 12 FOS kommt ohne `replaces` und ohne `retired_items` aus.
