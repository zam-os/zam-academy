# Geschichte/Politik/Geographie 9 Mittelschule: Lehrplanabgleich und Kartenbestand

Paket: [`gpg-mittelschule-9/`](../gpg-mittelschule-9/) · 30 Lektionen (28 Regelklasse `R`, 30 M-Zug `M`) · 60 ZAM-Karten · Stand: 2026-12-02.

## Warum ein GPG-9-Paket statt eines isolierten PuG-Pakets

An der bayerischen Mittelschule (BayMSO Anlage 1, LehrplanPLUS Bayern) ist „Politik und Gesellschaft“ kein eigenständiges Unterrichtsfach, sondern integraler Teil des Fächerverbunds **Geschichte/Politik/Geographie (GPG)**. Das Academy-Register (`academy.json`) bildet diesen Verbund über `fachverbunde` (`id: "gpg"`, `school: "mittelschule"`, `grades: [5..10]`, `paths: ["geschichte", "pug", "geographie"]`) ab, und `scripts/academy-registry.test.mjs` verlangt für die Jahrgangsstufen 5–10 der Mittelschule zwingend die Registrierung über `fach: "gpg"`. Alle drei Atlaspfade (Politik und Gesellschaft, Geschichte, Geographie) öffnen daher dieselbe App.

Den explizit gesellschaftspolitischen Schwerpunkt bilden Lernbereich 3 (*Politik und Gesellschaft*, 7 Lektionen) und Lernbereich 4 (*Lebenswelt*, 6 Lektionen) neben Lernbereich 1 (*Lebensraum Erde*, 8 Lektionen) und Lernbereich 2 (*Zeit und Wandel*, 9 Lektionen).

## Amtliche Lehrplangrundlage

- **Regelklasse (`R`):** [LehrplanPLUS Mittelschule GPG 9 (Regelklasse)](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/gpg/regelklasse) (abgerufen am 2026-12-02), SHA-256: `bc3f9fb228d982fe8cd426a93a13cb2165ae8cd5c9d32d75dbea1fa5cc2155fc` (`gpg-mittelschule-9/tests/fixtures/curriculum-r.html`).
- **M-Zug (`M`):** [LehrplanPLUS Mittelschule GPG 9 (Mittlere-Reife-Klasse)](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/gpg/mittlere-reife-klasse) (abgerufen am 2026-12-02), SHA-256: `82ab68c6d15b5a8771314ea068892b2a6516ad244835d802c2133d3aae9265bc` (`gpg-mittelschule-9/tests/fixtures/curriculum-m.html`).
- Beide Fachlehrpläne weisen den vier Lernbereichen keine festen Stundenansätze zu.
- Prüfung über `node gpg-mittelschule-9/scripts/check-curriculum.mjs`: **29 wörtliche Kompetenzerwartungen (`14 R` + `15 M`), 0 not found**; beide SHA-256-Prüfsummen verifiziert.

| Lernbereich | R-Kompetenzen | M-Kompetenzen | Lektionen | Davon `supported` |
| --- | ---: | ---: | --- | --- |
| 1 Lebensraum Erde | 4 | 4 | 8 (7 R&M, 1 M-only) | — |
| 2 Zeit und Wandel | 4 | 4 | 9 | R & M: 2.1 (Exkursion zu realen NS-Gedenkstätten) · M: 2.4 (eigene Recherche zum 11. September 2001) |
| 3 Politik und Gesellschaft | 3 | 4 | 7 (6 R&M, 1 M-only) | M: 3.4 (tagesaktuelle Recherche eines politischen Ereignisses) |
| 4 Lebenswelt | 3 | 3 | 6 | R & M: 4.1 (aktuelle Recherche/Präsentation), 4.2 (eigene Erörterung lokaler Migrationspolitik), 4.3 (Erkundung örtlicher Integrationsangebote) |

## Nachbarjahrgänge

- **GPG 8 (Regelklasse und M-Zug, [`gpg-mittelschule-8/`](../gpg-mittelschule-8/)):** Behandelt Nordamerika, Energiepolitik, Weimarer Republik, Nationalsozialismus, Zweiten Weltkrieg bis 8. Mai 1945, Besatzungszonen, Verfassungsorgane und Gesetzgebung, Wahlbeteiligung, Sozialstaat, Generationenvertrag sowie Ökolandbau. Daran knüpft GPG 9 bei NS-Gedenkstätten/8. Mai, beim Systemvergleich Demokratie vs. Diktatur und beim demographischen Wandel an.
- **GPG 10 (M-Zug, abgerufen am 2026-12-02):** Behandelt ausgewählte Länder-/Raumportraits (z. B. China, Russland, USA, Indien), Meilensteine der Menschenrechte (Magna Charta bis UN-Charta), Schutz der Grund- und Menschenrechte sowie die UN-Kinderrechtskonvention. Diese Themen bleiben Jahrgangsstufe 10 vorbehalten.

## Verifizierte Quellen

Alle **66 Quellen** in `gpg-mittelschule-9/src/curriculum/outline.json` wurden am 2026-12-02 einmalig abgerufen (HTTP 200) und ihre realen Seitentitel geprüft (Domains: `lehrplanplus.bayern.de`, `european-union.europa.eu`, `bpb.de`, `hanisauland.de`, `klexikon.zum.de`, `hdg.de`, `kz-gedenkstaette-dachau.de`, `gedenkstaette-flossenbuerg.de`, `bundespraesident.de`, `bundestag.de`, `gesetze-im-internet.de`, `bundeswehr.de`, `destatis.de`, `statistik.bayern.de`, `umweltbundesamt.de`, `lfu.bayern.de`, `stmwi.bayern.de`, `stmas.bayern.de`, `km.bayern.de`, `bmz.de`, `un.org`, `nato.int`, `osce.org`, `bamf.de`, `jugendmigrationsdienste.de`, `anerkennung-in-deutschland.de`). Seiten mit 404/403/429-Antworten wurden verworfen. Aktuelle Tagesstatistiken werden nicht aus dem Gedächtnis zitiert, sondern verlinkt.

## Karten, Entdecker-Grafiken und Labore

- **Karten (`gpg-mittelschule-9/src/data/maps.json`, 171 KB):** Kombiniert gemeinfreie, bereits projizierte Natural-Earth-v5.1.1-Ausschnitte aus dem Repository (`world`, `germany`, `bavaria` aus `gpg-mittelschule-5` und die Länderebene `europe` aus `gpg-mittelschule-8`; Quellenhinweis in `gpg-mittelschule-9/src/data/NOTICE.md`). Schema- und Teilungskarten sind ausdrücklich als vereinfachte Darstellungen beschriftet.
- **30 Inline-SVGs (`src/figures/`):** Jede Lektion besitzt ein eigenes barrierefreies SVG mit anklickbaren und per Tastatur bedienbaren Entdecker-Bereichen (`data-part`) sowie Erklärungsleiste. Alle vier Lernbereiche besitzen einheitliche SVG-Icons (`src/figures/icons.ts`) und eigene Akzentfarben (`[data-lb="1".."4"]`) in Hell- und Dunkelmodus.
- **7 interaktive Live-SVG-Labore (`src/labs.ts`):** `eu-beitritt` (`gpg9-eu-erweiterung`, M-Zug), `lieferkette` (`gpg9-bayern-vernetzt`), `co2-budget` (`gpg9-klimawandel-ursachen`), `alterspyramide` (`gpg9-alterspyramide-demografie`), `systemvergleich-waage` (`gpg9-wirtschaft-brd-ddr`), `friedensmission-mandat` (`gpg9-nato-osze-bundeswehr`) und `migration-push-pull` (`gpg9-migration-ursachen`). Jedes Labor zeigt live aktualisierte, maßstäbliche SVG-Grafiken und drei beim Start unerfüllte Ziele.

## Bestehende ZAM-Karten (`replaces-de-by.json`)

Geprüft gegen den ZAM-Bestand (`zam-os/zam`, Commit `d1fcaaa1a391c7945f55c7808a6e68bd382706df`): Es gibt keine `de-by-mittelschule-*`-Zellen in `tests/fixtures/curriculum/` oder `src/kernel/library/bundled-cells.ts`. Überschneidende Themen in Realschul- und Gymnasialzellen (z. B. EU, Globalisierung, Klimawandel, DDR/Deutsche Einheit, Kalter Krieg oder Politik 10) bleiben bei ihrer jeweiligen Schulart aktiv. Daher bleibt `replaces-de-by.json` leer (`"status": "proposal-only"`, `"approved": null`), und `cell.json` deklariert weder `replaces` noch `retired_items`.

## Verifikation

- `cd gpg-mittelschule-9 && npm ci && npx tsc --noEmit && npm test && npm run build && npm run package:zip && node scripts/check-curriculum.mjs`: **211 Vitest-Tests bestanden** (3 Dateien: 139 Paket-Tests, 60 Feedback-Tests, 12 Progress-Merge-Tests), Single-File-Build `dist/index.html` (`541.96 kB`, gzip `181.37 kB`), Offline-ZIP `release/ZAM-Academy-GPG-9-offline.zip` über `verify-release.mjs` geprüft, **29 wörtliche Kompetenzerwartungen (`14 R` + `15 M`), 0 not found**, beide SHA-256-Prüfsummen verifiziert.
- Chrome Headless DOM-Sweep (`--dump-dom`, `#lesson=<id>&level=1|2` sowie `#view=path` und `#view=reference` auf `gpg-mittelschule-9/dist/index.html`): alle **60 Lektionsansichten** sowie Lernpfad und Nachschlagen ohne `NaN`/`undefined`/`Infinity`, mit Figure-SVG, Werkstatt und `.draft-privacy`/`.storage-hint` geprüft (`60/60 ok`).
- Chrome Headless Screenshots (`--window-size`, Hell- und Dunkelmodus via `--force-dark-mode`): Lernpfad, Nachschlagen, alle 7 Live-SVG-Labore, alle 5 weiteren Kartenlektionen sowie 5 repräsentative Schaubilder aus LB 1–4 (`eu-organe`, `einheit`, `terrorismus`, `konflikt`, `migration-politik-region`) visuell in Hell und Dunkel geprüft.
- Root- und `zam-core`-Prüfung (`zam-core@0.54.0` nach Merge mit `origin/main` `a152ebaa`): `node scripts/run-package-checks.mjs app gpg-mittelschule-9`, `node scripts/run-package-checks.mjs cells '["gpg-mittelschule-9"]'`, `gpg-mittelschule-9/scripts/validate-cell.mjs` (30 Atome / 60 Karten idempotent installiert), `scripts/validate-cells.mjs` (alle Zellen inkl. `gpg-mittelschule-9/cell.json` ohne Distraktor-Warnungen), `scripts/build-catalog.mjs` (**146 Zellen**), Root-Tests (**85/85 bestanden**) sowie `node scripts/package-version.mjs check origin/main`.

## Offene Punkte vor Freigabe

- **Lehrkraft-Videos (`AGENTS.md` § 4):** Gemäß Regel für neue Pakete wurden zunächst keine externen Video-Links hinterlegt; ein separater Schritt wählt und prüft passende deutschsprachige Erklärvideos via YouTube-oEmbed.
- **Mapping-Freigabe (`replaces-de-by.json`):** `"approved"` steht auf `null` (Vorschlag ohne Übertragung schulartfremder Bestände; Entscheidung bei Thomas).
