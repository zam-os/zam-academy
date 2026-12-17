# Englisch 13 Fachoberschule: Lehrplan, Umfang und Nachweise

Stand: 17. Dezember 2026. Das Paket umfasst 42 Lektionen in sechs Etappen, 42
ZAM-Atome und 84 Karten.

## Offizielle Grundlage

LehrplanPLUS führt für Englisch in Jahrgangsstufe 13 an der Fachoberschule
einen Fachlehrplan für alle Ausbildungsrichtungen, gültig ab Schuljahr 2019/20.
Die Seite wurde am 17.12.2026 mit einem Browser-User-Agent abgerufen und liegt
gzip-komprimiert in
`englisch-fos-13/tests/fixtures/zam-englisch-fos13-lehrplan.html.gz`.

| Fachlehrplan | SHA-256 der entpackten HTML-Datei |
| --- | --- |
| [fos/13/englisch](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/englisch) | `61de5864783a7a7f78dea468ff5d994a20c1466702804fd9266ddeb7586ab883` |

Die 30 Kompetenzerwartungen stehen wortgleich in `coverage.json`. Der Plan
nennt fünf Lernbereiche und keine Stundenansätze. Seine fünf Themengebiete sind
gesellschaftliche Herausforderungen (demografischer Wandel, Gender issues,
soziale Ungleichheit, Werte und Wertekonflikte wie Freiheit vs. Sicherheit,
Wissenschaft und Ethik), Globalisierung (internationale Beziehungen, Konflikte,
Terrorismus, Ursachen von Migration), Sprache und Kommunikation (Macht und
Manipulation, Entwicklungen und Tendenzen wie Sprachenvielfalt und
Jugendsprache), Literatur (literarische Ganzschrift) sowie aktuelle Ereignisse
und Entwicklungen.

`node scripts/check-curriculum.mjs` liest den gespeicherten Lehrplan,
vergleicht die Lernbereiche, Erwartungen und Themen mit `coverage.json` und
prüft Hash und vollständige Lektionen-Zuordnung. Ergebnis: 30 wortgleiche
Curriculumzeilen, 0 fehlende Zeilen, 42 vollständig zugeordnete Lektionen.

## Umfang und Abgrenzung

- Kommunikationskompetenz: komplexes Hören und Hörsehverstehen in gängigen
  Standardvarietäten (inklusive impliziter Sprechabsichten, Stimmungen und
  Haltungen), selbständiges Erschließen von Sachtexten und literarischen
  Texten, spontanes und flüssiges Sprechen sowie strukturierte
  sozioökonomische, politische und literarische Debatten, längeres
  argumentatives Schreiben, diskontinuierliche Texte, nicht-literarische und
  literarische Schreibanlässe (formelle Anfrage bei internationaler
  Organisation, literarische Rollenbiografie) sowie mündliche und schriftliche
  Sprachmittlung (Englisch–Deutsch und Deutsch–Englisch).
- Sprachliche Mittel: elaborierter Wortschatz und Register, politischer und
  literarischer Fachwortschatz, Oberstufengrammatik (Partizipialkonstruktionen,
  Inversion und Cleft Sentences, Modalität und Hedging, Nominalisierung und
  Kohäsion für Argumentative Writing und Mediation D–E), wirkungsvolle
  Intonation beim Referieren sowie Ironie, Untertreibung und Erstaunen.
- Interkulturelle Kompetenz: vorurteilsfreie Begegnung und Einfühlungsvermögen,
  Kontrastierung eigener und zielkultureller Perspektiven zu abstrakten Fragen
  (z. B. Extremismusprävention, globale Wirtschaftsbeziehungen) mit kritischer
  Prüfung der eigenen Prägung sowie Antizipation und Klärung interkultureller
  Reibung.
- Text- und Medienkompetenz: diskontinuierliche Texte argumentativ nutzen,
  komplexe Texte mit Hilfsmitteln strukturiert erschließen (Global vs. Detail),
  gewichtete Arbeitsgrundlagen mit eigenen Lösungsansätzen planen, kohärente
  multiperspektivische Essays verfassen sowie analoge und digitale Recherche
  lateral prüfen und filtern.
- Methoden: Paraphrasier- und Vermeidungsstrategien, selbständiger
  Wortschatz- und Registererwerb, individuelle und kollektive Lernorganisation
  (SQ3R, Mindmapping, Peer-Feedback), wissenschaftspropädeutische Quellenkritik
  und formgerechtes Zitieren sowie medienunterstützte freie Präsentationen mit
  Q&A.
- Themen: demografischer Wandel und Gender issues, soziale Ungleichheit,
  Wertekonflikte (Freiheit vs. Sicherheit) sowie Wissenschaft und Ethik,
  internationale Beziehungen, Konflikte und Terrorismus, Ursachen von
  Migration, Sprache, Macht, Manipulation, Sprachenvielfalt und Jugendsprache,
  Arbeit an einer literarischen Ganzschrift sowie aktuelle Ereignisse im
  Vergleich der Kulturräume USA, Großbritannien und Australien.

`implemented` kennzeichnet Kompetenzteile, die Material, Erklärung, Werkstatt
und Aufgaben vollständig abbilden. Bei authentischen Aufnahmen, echten
Gesprächen und Debatten, akustischer Wahrnehmung von Ironie im Gespräch (`1.2.5`),
mündlicher Vorstellung diskontinuierlicher Texte (`3.1`), spontaner mündlicher
Paraphrase mit Partner (`4.1`), freien Präsentationen, realer Recherche, einer
vollständigen literarischen Ganzschrift im Kurs und realen interkulturellen
Begegnungen steht `supported`: Die App bereitet die Tätigkeit vor; reale
Aufnahmen, Partnerinteraktion, Lektüre der Ganzschrift, Rückfragen im Raum und
Forschung bleiben im Unterricht.

## Nachbarjahrgänge

Die E12-Schwerpunkte Medienwirkung und Konsumverhalten, Pluralismus und
Lebensentwürfe, abweichendes Verhalten (Kriminalität, Sucht) sowie Wirtschaft,
Technologie und Strukturwandel der Arbeitswelt liegen im Vorgängerpaket
[`englisch-fos-12`](../englisch-fos-12/) und werden in E13 nicht als eigener
Lehrplanblock wiederholt. Da der offizielle E13-Lehrplan zahlreiche
Kompetenzfamilien aus E12 spiralcurricular fortführt (u. a. diskontinuierliche
Texte, emotional markierte Sprache, interkulturelle Reflexion,
Wissenschaftspropädeutik, Lernorganisation, freies Referieren und aktuelle
Ereignisse), kennzeichnen die entsprechenden E13-Lektionen ausdrücklich den
Aufbau auf E12 und heben das Niveau Richtung Hochschulreife (elaboriertes
Register, Oberstufengrammatik, Mediation Deutsch–Englisch, literarische
Ganzschrift und globale sowie ethische Fragestellungen).

## Quellen, Texte und Altbestand

Alle 15 in der App angezeigten Quellen (darunter das Australian Bureau of
Statistics für den Australien-Vergleich) wurden am 17.12.2026 live abgerufen. Ihre
realen Seitentitel und SHA-256-Werte stehen in `source-checks.json`. Die
Übungstexte, Hörskripte und Grafiken sind eigens für das Paket verfasst. Es
gibt keine eingebetteten fremden Bilder, Videos oder Hintergrundanfragen;
Hörübungen verwenden nur eine installierte lokale Stimme oder eine
Partnerlesung.

Am 17.12.2026 enthält der Hauptzweig von `zam-os/zam` unter
`tests/fixtures/curriculum/` keinen Pfad für eine Englisch-FOS- oder
Englisch-BOS-Zelle (nur `de-by-gymnasium-11/12/13-englisch-*`). Deshalb gibt es
keinen `replaces-de-by.json`-Vorschlag, keine `replaces`, keine
`retired_items` und keine Migrationsprüfung. Die neuen 42 Atome und 84 Items
verwenden einmal erzeugte ULIDs.

## Verifikation

Für den fertigen Paketstand:

```sh
cd englisch-fos-13
npm ci
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/verify-browser.mjs
cd ..
node --test scripts/*.test.mjs
node scripts/package-version.mjs check origin/main
ZAM_CORE=<file URL of zam-core's dist/index.js> node scripts/validate-cells.mjs englisch-fos-13
ZAM_CORE=<file URL of zam-core's dist/index.js> node englisch-fos-13/scripts/validate-cell.mjs
```

Das Paket speichert Fortschritt und optionale Entwürfe nur lokal. Der
Zurücksetzen-Schalter löscht beides; Texte werden weder bewertet noch
übertragen.
