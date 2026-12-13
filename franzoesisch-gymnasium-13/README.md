# Français 13 — gA, eA und spät beginnende Fremdsprache

Eigenständiges, offlinefähiges Lernpaket für das **Abiturjahr Französisch am
bayerischen Gymnasium**. Eine App-Hülle bedient drei amtliche
LehrplanPLUS-Tracks:

- gA für die 1., 2. und 3. Fremdsprache (gemeinsamer Plan 12/13)
- eA (gemeinsamer Plan 12/13)
- gA für die spät beginnende Fremdsprache (Plan 13)

gA und eA haben für die Jahrgangsstufen 12 und 13 einen gemeinsamen
Fachlehrplan. Französisch 12 ist das erste Jahr dieses Plans; Französisch 13
lehrt dieselben Kompetenzerwartungen mit neuen Inhalten für das Abiturjahr.
Der gewählte Track steuert Lernpfad und Fortschritt: 36 Lektionen in gA,
38 in eA und 22 in der spät beginnenden Fremdsprache, zusammen 51.

Jede Lektion verbindet Erklärung, Beispiel, Merksatz, Schnellcheck, eine
Werkstatt (Markieren, Lücken wählen, Zuordnen oder Ordnen), einen Textfall in
drei Schritten und eine Schreibaufgabe auf zwei Niveaus. Die sieben
Grammatiklektionen haben zusätzlich Übungsrunden mit je sechs Sätzen pro
Niveau. Echte Hör-, Sprech- und Präsentationspraxis bleibt im Unterricht; die
App bewertet weder Stimme noch eigene Texte.

## Inhalte

| Stufe | Schwerpunkte |
| --- | --- |
| 1 Abiturkompetenzen | Implizites und Haltungen hören, explizit und implizit lesen, Plakat und Schaubild, Debatte, Exposé, Kommentar, kreatives Schreiben, Mediation; spät: Strategien, Sprechen, E-Mail und Forum, Mitteln |
| 2 Grammatik für Stil | subjonctif nach Konjunktionen, concordance des temps, participe présent, gérondif und adjectif verbal, Passiv und mise en relief; spät: discours indirect au passé, subjonctif, Passiv rezeptiv und suivre |
| 3 Wortschatz und Klang | Register und Konnotation, Angleichung und Zeichensetzung, Liaison und Varietäten; spät: Umschreiben und Grammatikbegriffe, Lautschrift |
| 4 Interkulturell handeln | tu und vous, Stereotype, Menschenrechte 1789 und 1948, Missverständnisse; spät: laïcité im Vergleich, Studium und Beruf |
| 5 Literatur und Film | Erzählinstanz und Fokalisierung, Filmsprache, Figuren deuten; spät: Texte, Karikaturen und Filmszenen |
| 6 Sprache reflektieren | Verbalstil und Franglais, Sprachlenkung und inklusive Sprache, Selbstevaluation; spät: Hilfsmittel und Idiomatik |
| 7 Frankreich und die Frankophonie | Ve République, Absolutismus und Revolution (eA), Kriege und Résistance, Élysée und Aachen, Francophonie und Négritude, Québec, Normandie, Arbeit und Energie, Gesellschaft, Medien, Roman und nouvelle, Molière, Voltaire und Verlaine (eA), Film, Chanson und Malerei |

Gemeinfreie Zitate (Molière, Voltaire, Verlaine, Erklärung von 1789, DUDH,
Verfassung von 1958) sind an den verlinkten Quellen geprüft; alle anderen
Übungstexte sind eigene Texte.

## Fachliche Quelle und Abdeckung

`coverage.json` enthält **236 wortgetreue Zeilen** aus den drei
Byte-Snapshots vom 13. Dezember 2026 (84 gA, 96 eA, 56 spät beginnend;
213 Kompetenzerwartungen und 23 Themeninhalte). Die Prüfung läuft mit:

```bash
npm run check:curriculum
```

Sie meldet `236 verbatim rows … 0 missing` und prüft die Hashes der drei
Snapshots und des F12-Plans der spät beginnenden Fremdsprache.

## ZAM-Zelle und Bestand

`cell.json` ist die einzige Kartenquelle: 51 Atome und 102 Karten, je Lektion
eine Schnellkarte mit zwei begründeten Distraktoren und eine Synthesekarte.
Alle 153 ULIDs sind in `tests/fixtures/public-contract.json` festgeschrieben.

`replaces-de-by.json` ist freigegeben (`"approved": "2026-12-13"`). Es
betrifft die alte Zelle
`de-by:gymnasium-13-franzoesisch-francophonie-maghreb-quebec-ben-jelloun`:
1 A (die Négritude-Karte) und 3 C (aktiv). Der A-Nachfolger
`fr13-francophonie-outre-mer-check` erklärt das einzige `replaces`; es gibt kein
`retired_items`. `ZAM_CORE=… node scripts/validate-migration.mjs` prüft den
Übergang der Lernhistorie.

## Lokal entwickeln

```bash
npm ci
npm test
npm run dev
```

Der feste Entwicklungsport ist `5392`.

## Release und Prüfen

```bash
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/verify-browser.mjs
ZAM_CORE=<file URL of zam-core's dist/index.js> node scripts/validate-cell.mjs
```

Fortschritt und eigene Texte bleiben in `localStorage` unter
`franzoesisch_gym13_academy_progress_v1`. „Lernstand und eigene Texte
zurücksetzen“ löscht beides. Die Offline-ZIP enthält das Single-File-HTML und
Starter für Windows, macOS und Linux.

Die Lehrkraftfreigabe ist offen; `publication.json` steht deshalb bei
Version `0.0`.
