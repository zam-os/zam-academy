# Deutsch 12 Berufsoberschule: Lehrplan, Umfang und Nachweise

Stand: 14. Dezember 2026 (Lehrplanabruf am 14. Dezember 2026). Das Paket umfasst 63 Lektionen in 4 Etappen mit 63 Atomen und 126 Karten.

## Offizielle Grundlage

LehrplanPLUS führt für Deutsch in Jahrgangsstufe 12 an der Berufsoberschule einen einzigen Fachlehrplan für alle Ausbildungsrichtungen, gültig ab Schuljahr 2027/28. Er wurde am 14.12.2026 direkt mit einem Browser-User-Agent abgerufen (keine Archivfassung) und liegt gzip-komprimiert in `deutsch-bos-12/tests/fixtures/zam-deutsch-bos12-lehrplan.html.gz`; die SHA-256 der entpackten Seite steht als `curriculum_sha256` in [coverage.json](../deutsch-bos-12/coverage.json).

| Fachlehrplan | SHA-256 |
| --- | --- |
| [bos/12/deutsch/gueltig_ab_27_28](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/deutsch/gueltig_ab_27_28) | `ebda1d7a1a84b0de90e9e82abcdd86753e00b40e368aa43779c90ac382d1acc7` |

Die Adresse `fachlehrplan/bos/12/deutsch` ohne Suffix liefert nur die Startseite von LehrplanPLUS; der Plan selbst verlinkt als einzige Fassung `gueltig_ab_27_28`.

| Lernbereich | Abschnitte | Kompetenzerwartungen | Lektionen |
| --- | --- | --- | --- |
| Sprechen und Zuhören | 1.1–1.4 | 10 | 10 |
| Lesen – mit Texten und weiteren Medien umgehen | 2.1–2.4 | 17 | 19 |
| Schreiben | 3.1–3.3 | 24 | 24 |
| Sprachgebrauch und Sprache untersuchen und reflektieren | 4.1–4.3 | 10 | 10 |

Zusammen 61 Kompetenzerwartungen in 14 Abschnitten. Der Plan nennt keine Stundenansätze; `hours` bleibt `null`. Abschnitt 2.2.2 (literarische Texte erschließen) ist auf drei Lektionen (Epik, Drama, Lyrik) aufgeteilt; deshalb stehen in Lernbereich 2 neunzehn Lektionen siebzehn Zeilen gegenüber.

Die Erwartungen stehen wortgleich in `coverage.json`. `node scripts/check-curriculum.mjs` im Paket entpackt die gespeicherte Seite, vergleicht die SHA-256, liest Lernbereiche, Abschnitte und Erwartungen aus dem HTML und vergleicht sie Zeile für Zeile mit `coverage.json`. Ergebnis am 14.12.2026: `ok: 61 verbatim curriculum rows, 0 missing; 63 lessons all mapped; curriculum hash matches.`

## Verhältnis zum Plan der Fachoberschule

Der BOS-Plan wurde am 14.12.2026 mit dem Plan [fos/12/deutsch/gueltig_ab_27_28](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/deutsch/gueltig_ab_27_28) verglichen: Beide Seiten wurden von Skripten, Stilen und Dialogen befreit, auf Text reduziert und zeilenweise verglichen. Die 61 Kompetenzerwartungen, die Abschnittstitel und die Kennzeichnung „(optional)" bei 1.4 sind wortgleich. Verschieden sind nur der Seitenkopf (Berufsoberschule statt Fachoberschule), die Zahl der Servicematerialien und vier zusätzliche Etiketten „Alltagskompetenz" im BOS-Plan (Lernbereich 2 sowie 2.1, 2.3 und 2.4); diese Etiketten gehören zu den Servicematerialien und ändern keine Erwartung.

Das Paket übernimmt deshalb die Lektionen von [deutsch-fos-12](../deutsch-fos-12/), das am 14.12.2026 vollständig lektoriert und in zwei Reviews geprüft wurde. Es hat eigene Lektions-ids (`dbos12-…`), eigene ULIDs für alle Atome und Karten, eigene `localStorage`-Schlüssel (`deutsch_bos12_progress_v1`, `deutsch_bos12_theme`) und bindet seine Atome an `school_type: "bos"`. `typical_age_min` steht auf 18, weil die Berufsoberschule eine abgeschlossene Berufsausbildung oder Berufserfahrung voraussetzt.

An die Lernenden der BOS angepasst wurden drei Lektionen, deren Beispiele die fachpraktische Ausbildung der FOS 11 voraussetzten:

| Lektion | FOS 12 | BOS 12 |
| --- | --- | --- |
| `dbos12-lesetechniken-ziel` | Ratgeber „Was ein guter Praktikumsbericht ausmacht", nur beschrieben | Ratgeber „Was eine gute Bewerbung für ein duales Studium ausmacht" im vollen Wortlaut (Fristen, sieben Regeln, Checkliste), damit Lernende intensiv lesen und die Musterlösung prüfen können; die Level-1-Musterlösung nennt eine verzichtbare Strategie |
| `dbos12-gliederung-struktur` (Level 2) | Erfahrung „aus dem Praktikum der 11. Klasse" | Erfahrung „aus meiner eigenen Ausbildung" |
| `dbos12-wortschatz-fachwortschatz` (Level 2) | drei Fachbegriffe „aus deiner fachpraktischen Ausbildung in der 11. Klasse" | drei Fachbegriffe aus Ausbildung oder Berufstätigkeit; die Musterlösung ist ein Bericht von 193 Wörtern mit Wareneingangsbuchung, Fehlmenge und Kommissionierung, gefolgt von der verlangten Begründung in drei Sätzen; die Kriterien passen zur Aufgabe |

Die Musterlösung der dritten Lektion verwendete in der FOS-Fassung nur zwei der drei verlangten Fachbegriffe und beschrieb den Bericht, statt ihn zu zeigen; dieser Fehler steckt noch in `deutsch-fos-12` und gehört in einen eigenen PR für jenes Paket.

Nach den Reviews zu PR 362 wurden außerdem Beispiele angepasst, die an der BOS nicht passen: Im Schulforum (`dbos12-gegenwartssprache-konflikte`) fragt Mira nach Rundschreiben statt nach Elternbriefen, und auf dem Stadtfest (`dbos12-informieren-pragmatisch`) stellt die Fotogruppe der Berufsoberschule aus statt eines Kunstkurses. Der Praxishinweis auf dem Lernpfad nennt Quellen für ein Referat statt für die Wissenschaftswoche des Gymnasiums.

## Was das Paket leistet und was im Unterricht bleibt

- `implemented` (46 Zeilen): Erklärung, Modell, Fälle und Aufgaben decken die Erwartung ab.
- `supported` (15 Zeilen): Das Paket liefert Wissen, Modelle und Übungen zur Vorbereitung; die Tätigkeit selbst geschieht im Unterricht. Das betrifft das Zuhören in echten Gesprächen und das Zurückmelden (1.1.1, 1.1.2), das Vortragen, freie Sprechen und Referieren vor einer Klasse (1.2.1 bis 1.2.4), die Gesprächsführung und die Debatte (1.3.1, 1.3.2), das szenische Spiel (1.4.1, 1.4.2), das Rollenspiel als handlungsorientiertes Verfahren (2.2.4), die Lektüre einer Ganzschrift (2.2.6), die Herstellung eines Medienprodukts (2.4.3), das gemeinsame Schreiben in einer Gruppe (3.1.4) und die Beobachtung echter Gespräche (4.1.3).

## Fachliche Entscheidungen

**Ein Plan für alle Ausbildungsrichtungen.** Der Fachlehrplan unterscheidet keine Ausbildungsrichtungen und hat keinen Profilbereich; die App braucht keine Richtungsauswahl. Die Zelle bindet `exam_relevant: true`, weil am Ende der Jahrgangsstufe 12 die Fachabiturprüfung steht, in der Deutsch schriftlich geprüft wird. Der gespeicherte Fachlehrplan nennt die Prüfung nicht; die Angabe ist bei der Lehrkraftprüfung zu bestätigen.

**Szenisches Spiel ist im Plan optional.** Abschnitt 1.4 trägt im Plan die Kennzeichnung „(optional)". Das Paket enthält die beiden Lektionen trotzdem; `optional_lessons` bleibt leer, und die Zeilen 1.4.1 und 1.4.2 stehen als `supported` in der Matrix.

**Hören ohne Aufnahmen.** Das Paket liefert keine Audiodateien und keine fremden Einbettungen. Die beiden Lektionen mit Hörtext legen einen eigenen Vorlesetext bereit, der eingeklappt bleibt, bis eine andere Person ihn vorgelesen hat.

**Eigene Texte statt Zitate.** Alle `material`-Texte sind eigene Beispieltexte. Kein bestehendes Werk wird zitiert oder nachgedruckt; die Wikisource-Links sind Weiterlesen-Hinweise. Die drei Diagramm-Lektionen zeigen ausdrücklich als Beispiel gekennzeichnete Zahlen; aktuelle Statistiken nennt das Paket nicht.

## Nachbarjahrgänge

Die Pläne der Vorklasse und der Jahrgangsstufe 13 wurden am 14.12.2026 abgerufen, als gzip-Snapshots abgelegt und in `coverage.json` mit ihrer SHA-256 gepinnt; `scripts/check-curriculum.mjs` prüft beide Hashes mit.

| Jahrgang | Fachlehrplan | SHA-256 |
| --- | --- | --- |
| Vorklasse (LehrplanPLUS: Jahrgangsstufe 10) | [bos/10/deutsch/vorklasse_gueltig_ab_26_27](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/10/deutsch/vorklasse_gueltig_ab_26_27), gültig ab 2026/27 | `05193c33a76f5bcfa8dd5af4d9c3aa95ad894b16c565d6b02b8bf5bb2750a560` |
| 13 | [bos/13/deutsch/gueltig_ab_28_29](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/deutsch/gueltig_ab_28_29) | `8fe3e55ac5550cb6eb3700cd710da322a47be4fc3b8ce461304c45793b70efa7` |

Nicht alle Lernenden besuchen die Vorklasse; viele kommen nach Mittlerem Schulabschluss und Berufsausbildung oder Berufserfahrung direkt in die 12. Klasse. Gepinnt ist der Vorklassenplan, der ab 2026/27 gilt, weil sein erster Jahrgang 2027/28 in die neue 12. Klasse kommt; er führt Lesestrategien, Mit- und Herausschreiben, kriteriengeleitetes Feedback, materialgestütztes Argumentieren und Strategien gegen eigene Fehlerschwerpunkte ein (die ältere Fassung `bos/10/deutsch/vorklasse` gilt seit 2017/18). Die Lektionen setzen deshalb kein Vorklassenwissen voraus: Jede erklärt ihre Fachbegriffe in den eigenen Absätzen. Das Academy-Repository hat kein Paket für die Vorklasse. Der Plan der 13. Klasse vertieft dieselben vier Lernbereiche; was erst dort steht, bleibt außen vor. Er weicht vom FOS-13-Plan in einem Wort ab („sowie" statt „und" in 3.1).

## Quellen

Die App verlinkt acht Quellen. Ihre echten Seitentitel und die SHA-256 der abgerufenen Seiten stehen in [source-checks.json](../deutsch-bos-12/source-checks.json), geprüft am 14.12.2026 mit `curl -sL -A "Mozilla/5.0 …"`:

| id | Seitentitel |
| --- | --- |
| lehrplan | LehrplanPLUS - Berufsoberschule - 12 - Deutsch - Fachlehrpläne |
| kafka-verwandlung | Die Verwandlung – Wikisource |
| kafka-vor-dem-gesetz | Vor dem Gesetz – Wikisource |
| hoddis-weltende | Weltende – Wikisource |
| trakl-grodek | Grodek – Wikisource |
| tucholsky-ratschlaege | Ratschläge für einen schlechten Redner – Wikisource |
| sprache-regelwerk | Regeln und Wörterverzeichnis |
| dwds | Digitales Wörterbuch der deutschen Sprache |

Erklärvideos folgen gemäß `AGENTS.md` Abschnitt 4 in einem eigenen Schritt; dieses Paket fügt keine hinzu.

## Bestandsabgleich der alten Karten

Im Verzeichnis `tests/fixtures/curriculum` von zam-os/zam (Commit `215ee0dc470436bc38286b52fad5e5f8630db8d4`, abgerufen am 14.12.2026 mit `gh api repos/zam-os/zam/contents/tests/fixtures/curriculum`) liegen 243 Dateien, davon 53 `de-by`-Zellen. Keine davon gilt Deutsch an der Berufsoberschule oder Fachoberschule; die einzige BOS-Zelle ist Physik (`de-by-bos-10-optik-kvt.json`). `src/kernel/library/bundled-cells.ts` nennt ebenfalls keine BOS-Deutsch-Zelle.

Das Paket hat deshalb kein `replaces-de-by.json`, kein `retired_items` und kein `scripts/validate-migration.mjs`; `scripts/validate-cell.mjs` prüft Einschreibung, Idempotenz und Voraussetzungskanten ohne Migration.

Die drei `de-by`-Deutsch-Zellen des Gymnasiums (11, 12, 13) führen `deutsch-gymnasium-11` und `deutsch-gymnasium-12` in ihren Mappings. Für die FOS 12 hat Thomas am 14.12.2026 entschieden, dass sie bei ihrer Schulart bleiben („Ja, dort lassen"); dieses Paket folgt dem, und die Bestätigung für die BOS ist im PR erbeten.

## Gemeinsames Wissen mit der FOS 12

Weil beide Pläne wortgleich sind, lehren die Zellen `zam-academy:deutsch-fos-12` und `zam-academy:deutsch-bos-12` dasselbe mit verschiedenen ids. Wer beide Pakete einschreibt (etwa nach einem Schulwechsel), wiederholt dieselben Inhalte doppelt. Das Konzept für gemeinsame Atome über Lernpfade (zam-os/zam-academy PR 258, zam-os/zam PR 504) ist noch ein Entwurf; bis es entschieden ist, folgt dieses Paket dem Vorbild von `englisch-bos-12` mit eigenen ids.
