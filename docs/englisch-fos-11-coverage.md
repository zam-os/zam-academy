# Englisch 11 Fachoberschule: Lehrplan, Umfang und Nachweise

Stand: 9. Dezember 2026, überarbeitet nach dem Review zu PR #315 (Ersterhebung 8. Dezember 2026). Das Paket umfasst 39 Lektionen in 6 Etappen mit 39 Atomen und 78 Karten.

## Offizielle Grundlage

LehrplanPLUS führt für Englisch in Jahrgangsstufe 11 an der Fachoberschule einen einzigen Fachlehrplan für alle Ausbildungsrichtungen, gültig ab Schuljahr 2017/18. Er wurde am 8.12.2026 direkt mit einem Browser-User-Agent abgerufen (keine Archivfassung) und liegt gzip-komprimiert in `englisch-fos-11/tests/fixtures/zam-englisch-fos11-lehrplan.html.gz`; die SHA-256 der entpackten Seite steht als `curriculum_sha256` in [coverage.json](../englisch-fos-11/coverage.json).

| Fachlehrplan | SHA-256 |
| --- | --- |
| [fos/11/englisch](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/englisch) | `7492cf5e6f4ba7640db2fdc5eb12f689c5f9cfc09e6152dc19d8bc9d2cb9ffbb` |

Die Adressen `fachlehrplan/fos/11/englisch/gueltig_ab_27_28` und `…/gueltig_bis_26_27` antworten am 8.12.2026 mit der Startseite von LehrplanPLUS, nicht mit einem Plan; einen Variantenplan gibt es nicht.

| Lernbereich | Abschnitte | Kompetenzerwartungen | Lektionen |
| --- | --- | --- | --- |
| Kommunikative Kompetenzen | 1.1, 1.2 | 15 | 22 |
| Interkulturelle Kompetenzen | 2 | 3 | 3 |
| Text- und Medienkompetenzen | 3 | 5 | 5 |
| Methodische Kompetenzen | 4 | 5 | 5 |
| Themengebiete | 5 | 2 | 6 |

Zusammen 30 Kompetenzerwartungen in sechs Abschnitten (1.1, 1.2, 2, 3, 4, 5). Zwei Lektionen dienen zwei Lernbereichen (`efos11-writing-cartoon`: 1.1 und 3, `efos11-speaking-repair`: 1.1 und 4); deshalb ergeben die Zeilen 41 Lektionen bei 39 verschiedenen.

Der Plan nennt keine Stundenansätze; `hours` bleibt deshalb `null`, und keine Lektion trägt eine Stundenzahl. Die vier Themengebiete des Plans stehen als `topics` in `coverage.json`: Lebensgewohnheiten: Sport, Gesundheit; Lebenswelt: Schule, Orientierung in der Arbeitswelt (z. B. Praktika, eigene Berufserfahrung), Freizeit; gesellschaftliche Herausforderungen: Tourismus, Umwelt; aktuelle Ereignisse und Entwicklungen.

Die Erwartungen stehen wortgleich in `coverage.json`. Geprüft wird das mit `node scripts/check-curriculum.mjs` im Paket: Das Skript entpackt die gespeicherte Seite, vergleicht die SHA-256, liest Lernbereiche, Abschnitte und Erwartungen aus dem HTML und vergleicht sie Zeile für Zeile mit `coverage.json`. Ergebnis am 8.12.2026: `ok: 30 verbatim curriculum rows, 0 missing; 39 lessons all mapped; curriculum hash matches.`

## Was das Paket leistet und was im Unterricht bleibt

- `implemented` (16 Zeilen): Erklärung, Material, Entdeckerwerkstatt, Schnellcheck, zwei Lückensätze und zwei Aufgabenstufen decken die Erwartung ab.
- `supported` (14 Zeilen): Das Paket liefert Wissen, Modelle und Übungen zur Vorbereitung; die Tätigkeit selbst geschieht im Unterricht. Das betrifft das Hören echter Aufnahmen und Hörsehtexte (1.1.1, 1.1.2), das Sprechen und Diskutieren mit Gesprächspartnern (1.1.4, 1.1.5), die mündliche Sprachmittlung (1.1.9), das Referieren mit Intonation vor Publikum (1.2.4), die Haltung in echten interkulturellen Begegnungen (2.1, 2.3), die Analyse einer echten Karikatur (1.1.7, 3.1), die Recherche im Netz (3.5), die Strategien der mündlichen und schriftlichen Sprachproduktion (4.1), die Präsentation mit Medien (4.5) und die Kommunikationssituationen der Themengebiete (5.1).

Zur Einordnung: Die Planung sah für 1.1.9 zunächst `implemented` vor. Da die Lektion wie bei 1.1.4 und 1.1.5 nur ein Notizfeld für die mündliche Wiedergabe anbietet, steht sie jetzt ebenfalls auf `supported`. Die Erwartung 4.1 nennt die schriftliche Sprachproduktion ausdrücklich mit; `efos11-speaking-repair` übt sie nicht, deshalb steht 4.1 seit dem 9.12.2026 auf `supported`. `coverage.json` nennt 14 `supported`- und 16 `implemented`-Zeilen.

## Überarbeitung nach dem Review (9. Dezember 2026)

Der Review zu PR #315 hat vier Punkte genannt; alle sind eingearbeitet und am 9.12.2026 erneut geprüft.

**Merge mit `main`.** `.github/workflows/pages.yml` kollidierte mit dem Fix aus `main`, der die App-Schleife wieder einrückt. Übernommen wurde die `main`-Fassung mit zehn Leerzeichen Einrückung; `englisch-fos-11` steht in der Schleifenliste. Der Test `the Pages app loop stays inside its run block` besteht damit wieder. Nach dem Review kam PR 314 (Französisch 11 FOS) in `main` dazu; der zweite Merge hat `pages.yml` und die Root-`README.md` erneut zusammengeführt. Beide Pakete stehen jetzt in der Schleifenliste und in den Paket- und Portzeilen.

**Port.** Der Dev-Server nutzt Port 5370 statt 5369, weil das Paket `franzoesisch-fos-11` (PR 314, inzwischen in `main`) 5369 belegt.

**Inhalte.** Sieben Lektionen wurden an 33 Stellen korrigiert: `efos11-grammar-conditionals`, `efos11-grammar-aspect`, `efos11-grammar-passive`, `efos11-vocabulary-precision`, `efos11-grammar-linking`, `efos11-outline-arguments` und `efos11-english-world`. Betroffen waren die Stellung des Hilfsverbs in Bedingungssätzen, die Aspekt-Regel, die Passiv-Aufgabe (aktiv zu passiv mit fünf Paaren), das Material zur Wortschatzpräzision, die Satzende-Information bei Konnektoren, eine verallgemeinernde Formulierung im Gliederungsbeispiel und die Beispiele im Vergleich der Varietäten. `src/reference.ts` wurde an die Konnektoren-Lektion angeglichen. Aus der Nachprüfung kamen zwei Stellen dazu: In `efos11-grammar-passive` sind die letzten beiden Paare der Niveau-1-Aufgabe jetzt echte Umformungen (`took the old containers to a recycling company`, `will present a report to the school conference`), und der Merksatz der Bedingungssätze sagt `present für reale Fälle` statt `present für reale Folgen`; die zugehörige Karte wurde mitgezogen.

**Karten.** `cell.json` wurde nicht neu erzeugt, damit die ULIDs stabil bleiben; nur `question`, `concept`, `fast_check`, `sample_solution` und `language` der betroffenen Karten wurden aus den Lektionen nachgezogen. Die Kartenprüfung gegen die Lektionen läuft ohne Abweichung.

## Fachliche Entscheidungen

**Ein Plan für alle Ausbildungsrichtungen.** Der Fachlehrplan unterscheidet keine Zweige und keinen Profilbereich; die App braucht deshalb keine Richtungsauswahl, und die Zelle bindet weder `track` noch `exam_relevant: true`.

**Hören ohne Aufnahmen.** Das Paket liefert keine Audiodateien und keine fremden Einbettungen. Die drei Hörlektionen (1.1.1 und 1.1.2) legen ein eigenes Hörskript bereit, das eine bereits installierte Stimme spricht (en-AU, en-GB, en-US); ohne installierte Stimme liest eine Partnerin oder ein Partner den Text vor, der bis dahin eingeklappt bleibt. Natürliche Stimmen und Hörsehtexte übt der Unterricht.

**Eigene Texte statt Zitate.** Alle `material`-Texte sind für dieses Paket geschriebene Übungstexte (Gesprächsausschnitte, Hörskripte, Sachtexte, eine Kurzgeschichte, ein Wortbild). Kein bestehendes Werk wird zitiert oder nachgedruckt, und keine Lektion nennt echte Personen, Marken oder Institutionen als Figuren. Die Links in `sourceIds` sind ausschließlich Weiterlesen-Hinweise.

**Karikaturen nur als Wortbild.** Die Lektion `efos11-writing-cartoon` beschreibt eine eigens für das Paket erfundene Karikatur im Wortbild, weil keine fremden Bilder eingebettet werden. Sie übt die drei Schritte Beschreiben, Deuten und argumentatives Verwenden; eine echte Karikatur zeigt der Unterricht.

**Grammatik auf dem Stand der Klasse 10.** Der FOS-Plan nennt keine einzelnen grammatikalischen Strukturen, sondern verlangt ihre Anwendung im situativen Kontext. Die vier Grammatiklektionen (1.2.3) wiederholen deshalb Zeiten und Aspekt, Bedingungssätze, Passiv und Konnektoren aus der Jahrgangsstufe 10 und übertragen sie auf Bericht, Ratschlag, Prozessbeschreibung und Argumentation.

**Keine erfundenen Zahlen.** Wo eine Lektion Zahlen nennt, sind sie im Text als Beispielwerte erkennbar; aktuelle Statistiken behauptet das Paket nicht. Die Lektion zu aktuellen Ereignissen beschreibt eine Nachricht ohne erfundene Schlagzeilen zu realen Ereignissen.

**Sprachmittlung ins Deutsche.** Die beiden Mediationslektionen (1.1.9, 1.1.10) stellen ihre Aufgaben auf Deutsch, weil das Produkt eine deutsche Wiedergabe ist; die Karten der Stufe 2 tragen deshalb `language: "de"`.

**Sprechaufgaben.** Sieben Lektionen sind Sprechaufgaben (1.1.4, 1.1.5, 1.1.9, 1.2.4, 2.3, 4.5 sowie die Alltagssituationen in 1.1.4). Die App zeigt dort ein Notizfeld statt einer Antwort und speichert nur den Entwurf.

## Nachbarjahrgänge

Am 8.12.2026 antworten `fachlehrplan/fos/12/englisch`, `fachlehrplan/fos/13/englisch` und `fachlehrplan/bos/12/englisch` mit echten Fachlehrplänen (Titel „LehrplanPLUS - Fachoberschule - 12 - Englisch - Fachlehrpläne“, „… - 13 - Englisch …“ und „… - Berufsoberschule - 12 - Englisch …“). `coverage.json` pinnt sie nicht, weil dieses Paket nur die Jahrgangsstufe 11 beschreibt und kein Nachbar-Fixierpunkt geprüft wird.

Die FOS beginnt in Bayern in Jahrgangsstufe 11; einen eigenen FOS-10-Jahrgang als Vorgänger gibt es nicht. Die Schülerinnen und Schüler kommen aus verschiedenen Schularten, deshalb führen die Lektionen alles, was der Plan nennt, selbst ein.

## Quellen

Die App verlinkt 14 Quellen. Ihre echten Seitentitel und die SHA-256 der abgerufenen Seiten stehen in [source-checks.json](../englisch-fos-11/source-checks.json), geprüft am 8.12.2026:

| id | Seitentitel |
| --- | --- |
| lehrplan | LehrplanPLUS - Fachoberschule - 11 - Englisch - Fachlehrpläne |
| cambridge | Cambridge Dictionary | English Dictionary, Translations & Thesaurus |
| bbc-news | BBC News - Breaking news, video and the latest top stories from the U.S. and around the world |
| who-activity | Physical activity |
| eures | EURES |
| un-tourism | UN Tourism | Bringing the world closer |
| un-climate | ClimateChange | United Nations |
| un-sdgs | Take Action for the Sustainable Development Goals - United Nations Sustainable Development |
| eea | European Environment Agency (EEA) |
| fullfact | Full Fact |
| gov-uk | Welcome to GOV.UK |
| usa-gov | Making government services easier to find | USAGov |
| australia-gov | Find government payments and services | myGov |
| umweltbundesamt | Startseite | Umweltbundesamt |

Lehrer-Erklärvideos sind in neuen Paketen nicht vorgesehen (AGENTS.md Abschnitt 4); dieses Paket fügt keine hinzu.

## Bestandsabgleich der alten Karten

Im Verzeichnis `tests/fixtures/curriculum` von zam-os/zam (Baum von `main`, abgerufen am 8.12.2026 mit `gh api repos/zam-os/zam/contents/tests/fixtures/curriculum --paginate`) liegt keine `de-by`-Zelle für Englisch an der Fachoberschule oder Berufsoberschule. Die vorhandenen `de-by`-Englisch-Zellen gehören zum Gymnasium (Jahrgangsstufen 11, 12 und 13) und damit zum Paket `englisch-gymnasium-11`.

Das Paket hat deshalb kein `replaces-de-by.json`, kein `retired_items` und kein `scripts/validate-migration.mjs`; die Zelle deklariert keine `replaces`, und `scripts/validate-cell.mjs` prüft Einschreibung, Idempotenz, Quellenangabe und Voraussetzungskanten ohne Migration. Ein Mapping-Vorschlag wird nicht gemacht, weil keine Alt-Karten zu übernehmen sind.

## Verifikation

Ausgeführt am 9.12.2026 auf dem korrigierten Stand; nach dem zweiten Merge mit `main` liefen die Repo-Prüfungen erneut:

```sh
cd englisch-fos-11
npm ci
npm run typecheck
npm test
npm run build
npm run package:zip
node scripts/verify-browser.mjs
cd ..
node --test scripts/*.test.mjs
node scripts/package-version.mjs check origin/main
ZAM_CORE=<file URL of zam-core's dist/index.js> node scripts/validate-cells.mjs englisch-fos-11
ZAM_CORE=<file URL of zam-core's dist/index.js> node englisch-fos-11/scripts/validate-cell.mjs
```

| Prüfung | Ergebnis |
| --- | --- |
| `npm run typecheck` | ohne Fehler |
| `npm test` | `ok: 30 verbatim curriculum rows, 0 missing; 39 lessons all mapped; curriculum hash matches.`; 68 Tests in 3 Dateien bestanden |
| `npm run build` | `dist/index.html` 272 kB, alle Assets inline |
| `npm run package:zip` | `ok: ZIP contains the exact self-contained HTML, all three starters and instructions; shell syntax passes.` |
| `node scripts/verify-browser.mjs` | `ok: 468 lesson states across 1280/720/375px light & dark, all 39 interactive workshops (117 goals + SVG hotspots), grammar reference, full practice, saved draft, and cross-tab reset; no page errors or HTTP requests.` |
| `node --test scripts/*.test.mjs` | 88 Tests bestanden |
| `node scripts/package-version.mjs check origin/main` | `Every changed package raised its version.` |
| `validate-cells.mjs` | `ok englisch-fos-11/cell.json zam-academy:englisch-fos-11 2026.12.1 (78 items)`; kuratierte Distraktoren bestehen die Wahlprüfungen von zam-core |
| `validate-cell.mjs` | `ok: 39 atoms / 78 cards installed and verified idempotently; 38 atoms with prerequisites.` |

Die Repo-Tests `CI finds every package that Pages publishes` und `package CI configuration only refers to current packages and scripts` lesen `git ls-files`; sie bestehen, seit der Paketordner in diesem Zweig getrackt ist.
