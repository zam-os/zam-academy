# Englisch 12 Fachoberschule: Lehrplan, Umfang und Nachweise

Stand: 10. Dezember 2026. Das Paket umfasst 39 Lektionen in sechs Etappen, 39
ZAM-Atome und 78 Karten.

## Offizielle Grundlage

LehrplanPLUS führt für Englisch in Jahrgangsstufe 12 an der Fachoberschule
einen Fachlehrplan für alle Ausbildungsrichtungen, gültig ab Schuljahr 2018/19.
Die Seite wurde am 10.12.2026 mit einem Browser-User-Agent abgerufen und liegt
gzip-komprimiert in
`englisch-fos-12/tests/fixtures/zam-englisch-fos12-lehrplan.html.gz`.

| Fachlehrplan | SHA-256 der entpackten HTML-Datei |
| --- | --- |
| [fos/12/englisch](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/englisch) | `f28395a1b07400f4b89ca66076da917ef952a76cd17862d39e69fbf2fd629d9d` |

Die 30 Kompetenzerwartungen stehen wortgleich in `coverage.json`. Der Plan
nennt fünf Lernbereiche und keine Stundenansätze. Seine vier Themen sind
Gesellschaft und Medien, gesellschaftliche Herausforderungen, Wirtschaft und
Arbeitswelt sowie aktuelle Ereignisse und Entwicklungen.

`node scripts/check-curriculum.mjs` liest den gespeicherten Lehrplan,
vergleicht die Lernbereiche, Erwartungen und Themen mit `coverage.json` und
prüft Hash und vollständige Lektionen-Zuordnung. Ergebnis: 30 wortgleiche
Curriculumzeilen, 0 fehlende Zeilen, 39 vollständig zugeordnete Lektionen.

## Umfang und Abgrenzung

- Kommunikationskompetenz: komplexes Hören und Lesen, spontane formelle und
  informelle Situationen, Diskussion, längere Argumentation, Schreibanlässe
  und Sprachmittlung.
- Sprachliche Mittel: differenzierter Wortschatz, Zeit und Aspekt,
  Bedingungssätze, Passiv, Satzverknüpfung, Intonation und emotional markierte
  Sprache.
- Interkulturelle Kompetenz: Vorurteile und kulturelle Prägung prüfen,
  Perspektiven zu sozialer Absicherung und Umwelt vergleichen und
  Missverständnisse reparieren.
- Text- und Medienkompetenz: komplexe Texte erschließen, diskontinuierliche
  Texte begrenzt interpretieren, lange Argumentationen planen und schreiben
  sowie Recherche triangulieren.
- Methoden: Sprachproduktion, Lernplanung, SQ3R und Mindmapping,
  wissenschaftspropädeutisches Zitieren und freie Präsentation.
- Themen: Medienwirkung und Konsumverhalten, Pluralismus und Lebensentwürfe,
  Kriminalität und Sucht, Technologie und Strukturwandel, Arbeitsbedingungen,
  Arbeitslosigkeit und aktuelle Ereignisse.

`implemented` kennzeichnet Kompetenzteile, die Material, Erklärung,
Werkstatt und Aufgaben vollständig abbilden. Bei authentischen Aufnahmen,
echten Gesprächen, freien Präsentationen, realer Recherche und dem Handeln in
interkulturellen Begegnungen steht `supported`: Die App bereitet die Tätigkeit
vor; Aufnahme, Partnerinteraktion, Rückfrage im Raum oder Forschung bleiben im
Unterricht.

## Nachbarjahrgänge

Die E11-Themen Sport, Gesundheit, Praktikum, Freizeit, Tourismus und Umwelt
werden in E12 nicht erneut als eigener Lehrplanblock behandelt. E12 wechselt zu
Medien und Gesellschaft, Pluralismus, abweichendem Verhalten sowie Wirtschaft,
Technologie und Strukturwandel. Der E13-Plan wurde ebenfalls aufgerufen:
Er führt demografischen Wandel, Gender, soziale Ungleichheit, Werte,
Globalisierung, Migration, Macht und Manipulation sowie eine literarische
Ganzschrift ein. Diese E13-Inhalte werden hier nicht als eigene Lektionen
beansprucht.

## Quellen, Texte und Altbestand

Alle 14 in der App angezeigten Quellen wurden am 10.12.2026 abgerufen. Ihre
realen Seitentitel und SHA-256-Werte stehen in `source-checks.json`. Die
Übungstexte und Wortbilder sind eigens für das Paket verfasst. Es gibt keine
eingebetteten fremden Bilder, Videos oder Hintergrundanfragen; Hörübungen
verwenden nur eine installierte lokale Stimme oder eine Partnerlesung.

Am 10.12.2026 enthält der Hauptzweig von `zam-os/zam` keinen Pfad für eine
Englisch-FOS- oder Englisch-BOS-Zelle in den Curriculum-Fixtures. Deshalb gibt
es keinen `replaces-de-by.json`-Vorschlag, keine `replaces`, keine
`retired_items` und keine Migrationsprüfung. Die neuen 39 Atome und 78 Items
verwenden einmal erzeugte ULIDs.

## Verifikation

Für den fertigen Paketstand:

```sh
cd englisch-fos-12
npm ci
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/verify-browser.mjs
cd ..
node --test scripts/*.test.mjs
node scripts/package-version.mjs check origin/main
ZAM_CORE=<file URL of zam-core's dist/index.js> node scripts/validate-cells.mjs englisch-fos-12
ZAM_CORE=<file URL of zam-core's dist/index.js> node englisch-fos-12/scripts/validate-cell.mjs
```

Das Paket speichert Fortschritt und optionale Entwürfe nur lokal. Der
Zurücksetzen-Schalter löscht beides; Texte werden weder bewertet noch
übertragen.
