# KIT 11 Fachoberschule: Lehrplan, Umfang und Nachweise

Stand: 6. Dezember 2026. Das Paket umfasst 28 Lektionen in 7 Etappen mit 28 Atomen und 84 Karten.

## Offizielle Grundlage

Ein Fachlehrplan „Informatik 11" der Fachoberschule existiert nicht. Das [Fachprofil Informatik](https://www.lehrplanplus.bayern.de/fachprofil/fos/informatik) nennt das Fach Informatik an der Fachoberschule erst für die Jahrgangsstufen 12 und 13; die Adressen `fachlehrplan/fos/11/informatik` (auch `/t`, `/w`, `/technik`, `/technik-und-wirtschaft`) liefern nur die Startseite von LehrplanPLUS, `schulart/fos/jgs/11/fach/informatik` antwortet mit 404. In Jahrgangsstufe 11 steht stattdessen das Fach **Künstliche Intelligenz, Informatik und Technologie (KIT)** im Lehrplan.

Der [Fachlehrplan KIT 11](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/kuenstliche_intelligenz_informatik_u_technologie) gilt ab Schuljahr 2026/27. Er wurde am 6.12.2026 mit einem Browser-User-Agent abgerufen (keine Archivfassung) und liegt gzip-komprimiert in `kit-fos-11/tests/fixtures/curriculum-kit11.html.gz`; seine SHA-256 steht als `curriculum_sha256` in [coverage.json](../kit-fos-11/coverage.json).

| Lernbereich | Modul | Stunden (ca.) | Kompetenzerwartungen | Inhalte | Lektionen | Karten |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 1 Arbeiten und Lernen mit KI | Pflicht | 12 | 4 | 4 | 4 | 12 |
| 2 Tabellenkalkulation | Pflicht | 8 | 4 | 4 | 4 | 12 |
| 3 Maschinenbau | Wahl | 12 | 4 | 4 | 4 | 12 |
| 4 Elektrotechnik – Gleichstromtechnik | Wahl | 12 | 3 | 3 | 4 | 12 |
| 5 Bautechnik | Wahl | 12 | 3 | 3 | 4 | 12 |
| 6 Informations- und Kommunikationstechnik | Wahl | 12 | 4 | 4 | 4 | 12 |
| 7 Einfache kompetenzorientierte Projektarbeit | Pflicht | 12 | 4 | 4 | 4 | 12 |
| **Gesamt** | | **80** | **26** | **26** | **28** | **84** |

Die 26 Kompetenzerwartungen und die 26 Inhalte stehen wortgleich in `coverage.json`. Geprüft wird das mit `node scripts/check-curriculum.mjs` im Paket: Das Skript vergleicht die SHA-256 des Snapshots, liest die Listenelemente der gespeicherten Seite strukturiert aus und meldet sowohl Zeilen, die nicht gefunden werden, als auch Einträge des Snapshots, die `coverage.json` nicht abbildet. Ergebnis am 6.12.2026:

```
26 competence rows and 26 content bullets in the snapshot, 26 rows and 26 bullets in coverage.json, 0 problems; SHA-256 matches.
```

## Was das Paket leistet und was im Unterricht bleibt

- `implemented` (15 Zeilen): Erklärung, Werkstatt und Aufgaben decken die Erwartung ab. Das betrifft alle Zeilen von LB 1 und LB 5, das Aufbauen und Auswerten von Tabellen (LB 2, 1 und 4), die Spannungsrechnung (LB 3, 1 und 3), die Kirchhoffschen Gesetze und die Dimensionierung (LB 4, 1) sowie Zahlensysteme, Codierung und IuK-Aufgaben (LB 6, 2 bis 4).
- `supported` (11 Zeilen): Das Paket liefert Fachwissen, ein Modell und Übungen zur Planung, Auswertung und Deutung; die Tätigkeit selbst geschieht im Unterricht. Das betrifft das Arbeiten in einem echten Tabellenkalkulationsprogramm (LB 2, 2 und 3), die Werkstoffprüfung und die Untersuchung einer realen Maschine (LB 3, 2 und 4), die Untersuchung elektrotechnischer Systeme (LB 4, 2 und 3), die praktischen Übungen zum Digitalisieren (LB 6, 1) und die gesamte Projektarbeit (LB 7).

## Bekannte Lücke: Simulationssoftware in LB 5

Der Inhaltsblock von LB 5 nennt neben Tabellenwerken auch „einfache Simulationssoftware". Diesen Teil deckt das Paket nicht ab: `kit11-u-wert` und `kit11-heizlast-nachhaltigkeit` rechnen mit eigenen Modellen und zeigen die Baustoffwerte als Tabelle in der Werkstatt, aber die Schülerinnen und Schüler bedienen kein Simulationsprogramm. Die Zeile LB 5, Position 3 steht trotzdem auf `implemented`, weil die Kompetenzerwartung (bauphysikalische Berechnungen durchführen, Ergebnisse interpretieren, Maßnahmen formulieren) abgedeckt ist; die Arbeit mit Simulationssoftware gehört in den Unterricht.

## Fachliche Entscheidungen

**Paketname und Registrierung.** Das Paket heißt `kit-fos-11`, weil das Fach KIT heißt und nicht „Informatik". In `academy.json` ist es als eigenes Fach `kit` (Bereich Informatik, Jahrgangsstufe 11, nur Fachoberschule) registriert. Zusätzlich steht dort ein Eintrag in `kein_unterricht` für Informatik in Jahrgangsstufe 11 der Fachoberschule, damit der Atlas kein Paket verspricht, das es nicht gibt; Quelle ist das Fachprofil Informatik der Fachoberschule.

**Alle sieben Lernbereiche.** Der Fachlehrplan teilt die Lernbereiche in Pflicht- und Wahlmodule auf: LB 1, LB 2 und LB 7 sind Pflicht, aus LB 3 bis LB 6 werden zwei weitere Module gewählt. Das Paket enthält deshalb alle sieben Lernbereiche; die 16 Lektionen der Wahlmodule stehen als `optional_lessons` in `coverage.json` und die Etappen tragen den Vermerk „(optional)" in ihrer Stundenangabe.

**Lernbereich 4 mit vier Lektionen bei drei Erwartungen.** LB 4 nennt drei Kompetenzerwartungen, aber vier Inhaltsblöcke. Die Lektionen verteilen sich so, dass die erste Erwartung drei Lektionen trägt (Reihen- und Parallelschaltung, Knoten- und Maschenregel, Dimensionierung) und die beiden übrigen Erwartungen die vierte Lektion zu Entwicklungsstufen und Funktionsweise elektrotechnischer Systeme.

**Lernbereich 7 als Begleitung.** LB 7 beschreibt eine projektorientierte Unterrichtssequenz, deren Thema aus LB 3 bis LB 6 oder aus Zukunftstechnologien stammt und die LB 1 und/oder LB 2 anwendet. Die App begleitet diese Sequenz mit vier Lektionen zu Projektentstehung, Projektmanagement, Dokumentation und Präsentation mit Selbstreflexion; die Projektarbeit selbst, die Präsentation und die Reflexion finden im Unterricht statt. Deshalb sind alle vier Zeilen von LB 7 `supported`.

**Keine Abschlussprüfung.** In Jahrgangsstufe 11 der Fachoberschule gibt es keine Abschlussprüfung in diesem Fach; alle Atome der Zelle tragen deshalb `exam_relevant: false`.

## Bestandsabgleich der alten Karten

Für die Fachoberschule gibt es in diesem Repository keine `de-by`-Zelle: `glob **/de-by-*fos*` findet keine Datei, und kein `replaces-de-by.json` verweist auf eine Zelle der Fachoberschule. Das Paket hat deshalb kein `replaces-de-by.json`, kein `scripts/validate-migration.mjs` und keine `retired_items`; die Zelle deklariert keine `replaces`. Ob in zam-os/zam eine Zelle für KIT 11 existiert, ist eine Frage für Thomas.

## Quellen

Die App verlinkt nur den Fachlehrplan KIT 11 (im Fuß der Seite) und den Atlas. Der Seitentitel wurde am 6.12.2026 mit `curl` gelesen: „LehrplanPLUS - Fachoberschule - 11 - Künstliche Intelligenz, Informatik und Technologie (KIT) - Fachlehrpläne".
