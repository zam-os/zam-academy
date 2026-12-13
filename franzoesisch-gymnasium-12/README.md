# Français 12 — gA, eA und spät beginnende Fremdsprache

Eigenständiges, offlinefähiges Lernpaket für **Französisch 12 am bayerischen
Gymnasium**. Die App deckt in einer gemeinsamen Hülle drei amtliche
LehrplanPLUS-Tracks ab:

- gA für die 1., 2. und 3. Fremdsprache (gemeinsamer Plan 12/13)
- eA (gemeinsamer Plan 12/13)
- gA für die spät beginnende Fremdsprache (Plan 12)

Der ausgewählte Track steuert Lernpfad und Fortschritt. Die 59 Kernlektionen
verteilen sich auf 54 gA-, 54 eA- und 53 spät-beginnende Lektionen. Sie
verbinden Erklärung, Beispiel, Schnellcheck, Werkstatt, drei-step Textfall und
Schreibaufgaben auf zwei Niveaus. Echte Hör-, Sprech-, Präsentations- und
Medienpraxis sowie aktuelle Recherche bleiben ergänzend im Unterricht; die App
bewertet weder Stimme noch eigene Texte.

## Fachliche Quelle und Abdeckung

`coverage.json` enthält **240 wortgetreue Zeilen** aus den drei Byte-Snapshots:
216 Kompetenzerwartungen und 24 ausdrücklich gelistete Themeninhalte. Die
Schülerinnen und Schüler finden dort Kommunikation und Sprachmittlung,
Participe présent und vernetztes Grammatikwissen, Interkulturalität, komplexe
Text- und Medienarbeit, Methodik sowie Gesellschaft, Grand Paris, Regionen,
laïcité, deutsch-französische Geschichte, Francophonie, Québec, Wirtschaft,
Nachhaltigkeit, KI, Literatur, Film, Chanson, Karikaturen und Medien.

Die Curriculum- und Hash-Prüfung läuft mit:

```bash
npm run check:curriculum
```

Sie meldet alle 240 Zeilen wortgleich (`0 not found`) und prüft gA, eA, den
spät-beginnenden Plan sowie den F11-Nachbar-Snapshot bytegenau.

## ZAM-Zelle und Bestand

`cell.json` ist die einzige Kartenquelle. Sie enthält 59 Atome und 118 Karten;
alle 177 ULIDs sind in `tests/fixtures/public-contract.json` festgeschrieben.
Jede Karte verlinkt ihre Lektion.

`replaces-de-by.json` ist freigegeben (`"approved": "2026-12-09"`). Die vier
alten F12-Karten sind als **2 A / 2 C** dokumentiert. Die beiden A-Nachfolger
für das La-Haine-Leitmotiv und laïcité deklarieren je ein `replaces`;
`cell.json` enthält kein `retired_items`. Die beiden C-Karten bleiben aktiv.
Die alte Zelle der Jahrgangsstufe 13 (Francophonie) führt seit dem
13. Dezember 2026 Französisch 13.

## Lokal entwickeln

```bash
npm ci
npm test
npm run dev
```

Der feste Entwicklungsport ist `5372`.

## Release und Prüfen

```bash
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/verify-browser.mjs
```

Fortschritt und eigene Texte bleiben in `localStorage` getrennt unter
`franzoesisch_gym12_academy_progress_v1`. „Lernstand und eigene Texte
zurücksetzen“ löscht beides. Die Offline-ZIP enthält das Single-File-HTML und
Starter für Windows, macOS und Linux.

Die Lehrkraftfreigabe bleibt offen; `publication.json` steht deshalb bei
Version `0.0`.
