# Politik und Gesellschaft 12 · Fachoberschule Bayern

Lernpaket für das Fach **Politik und Gesellschaft** an der Fachoberschule in Bayern, Jahrgangsstufe 12, nach dem amtlichen [Fachlehrplan des LehrplanPLUS](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/pug) (gültig ab Schuljahr 2018/19). Ein Fachlehrplan gilt für alle Ausbildungsrichtungen.

## Aufbau des Lernpfads (5 Stufen · 42 Lektionen)

1. **Methoden** (LB 1, in alle Lernbereiche integriert; 7 Lektionen) – wissenschaftliche Textquellen, Schaubilder, Statistiken und Wahlplakate (Labor zur gekürzten Achse), Karikaturen, thematische Karten (Labor zur Klassengrenze), Film-, Ton- und Nachrichtenquellen, Reden und Diskussion, Recherche.
2. **Politisches System** (LB 2, ca. 16 Std.; 12 Lektionen) – Menschenbild des Grundgesetzes, wehrhafte Demokratie (Labor Parteiverbot), Verfassungsprinzipien, Vergleich mit der Weimarer Reichsverfassung und der Verfassung der USA, Verfassungsorgane, Gesetzgebung (Labor Bundesrat), Kontrolle (Labor Minderheitenrechte), Parteien (Labor nach der Wahl-O-Mat-Regel mit erfundenen Modellparteien), Wahlrecht 2023 (Labor Zweitstimmendeckung), Volksentscheide in Bayern, Interessenverbände.
3. **Gesellschaft** (LB 3, ca. 16 Std.; 9 Lektionen) – Pflichtthema Gesellschaftsstruktur in 5 Lektionen (Gesellschaftsmodelle, soziale Ungleichheit mit Labor zur Armutsgefährdungsschwelle, Pluralismus, Lebensplanung, gesellschaftlicher Wandel) und alle vier Wahlthemen des Lehrplans.
4. **Medien, Kultur, Wirtschaft** (LB 4, ca. 8 Std.; 6 Lektionen) – alle drei Wahlmodule mit je zwei Lektionen.
5. **Internationale Politik** (LB 5, ca. 16 Std.; 8 Lektionen) – Konfliktanalyse, EU als Akteur, UNO (Labor Sicherheitsrat), NGOs, Rolle Deutschlands sowie die drei Herausforderungen Globalisierung versus Regionalisierung, Ökologie und Bevölkerungsentwicklung (Labor natürliches Wachstum).

29 Lektionen sind Pflicht und zählen zum Fortschritt; 13 Lektionen gehören zu Wahlthemen (LB 3), Wahlmodulen (LB 4) und den aktuellen Herausforderungen (LB 5), von denen die Klasse auswählt. Sie tragen in der App das Zeichen „Wahl“.

Jede Lektion bietet ein interaktives Schaubild, einen Schnellcheck mit drei Optionen, eine Zuordnungs- oder Reihenfolgewerkstatt sowie Schreibaufgaben auf zwei Stufen (*Level 1 · mit Leitfragen* und *Level 2 · Transfer*). **10 Lektionen** enthalten ein Labor mit live aktualisierter SVG-Grafik und drei Erkundungszielen, **8 Lektionen** einen Methoden-Kriterienkatalog.

## Datenschutz & Offline-Nutzung

Lernstand und eigene Texte bleiben ausschließlich lokal im Browser (`politik_fos12_academy_progress_v1`). Ein klickbarer Hinweis (`ⓘ`) neben dem Textfeld und die Hinweise in `README-START.txt` erläutern die Nutzung auf geteilten Geräten; „Lokalen Fortschritt zurücksetzen“ löscht Lernstand und Texte. Externe Quellenlinks öffnen nur auf Klick.

## Entwickeln und prüfen

```sh
npm ci
npm run dev          # http://localhost:5396/politik-fos-12/
npm run typecheck
npm test
npm run build
npm run package:zip  # release/ZAM-Academy-Politik-12-FOS-offline.zip
node scripts/check-curriculum.mjs
ZAM_CORE=file:///absoluter/pfad/zu/zam-core/dist/index.js node scripts/validate-cell.mjs
```

Die ZAM-Zelle (`cell.json`) umfasst 42 Atome und 84 Karten mit echten ULIDs und kuratierten Distraktoren; jedes Atom ist an seinen Lernbereich gebunden, die Lektionen der Wahlmodule an LB 4.1, 4.2 oder 4.3. Es gibt keinen Altbestand in ZAM, daher ist `replaces-de-by.json` ein leerer Vorschlag. Das Paket startet in Version `0.0` mit Status `ready` (Lehrkraftprüfung offen). Lehrplanabdeckung: [coverage.json](coverage.json) und [../docs/politik-fos-12-coverage.md](../docs/politik-fos-12-coverage.md).
