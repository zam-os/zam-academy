# Politik und Gesellschaft 10 · Gymnasium Bayern

Lernpaket für das Fach **Politik und Gesellschaft** am Gymnasium in Bayern, Jahrgangsstufe 10, nach beiden amtlichen Fachlehrplänen des [LehrplanPLUS Bayern](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/pug/einstuendig):
- **HG, SG, NTG, MuG, WWG** (einstündig, ca. 28 Std., 21 Lektionen)
- **SWG** (zweistündig, ca. 56 Std., alle 30 Lektionen inklusive 9 SWG-Vertiefungen)

## Aufbau des Lernpfads (4 Lernbereiche · 30 Lektionen)

1. **LB 1 · Werte leben im demokratischen Staat** (ca. 6 Std. / SWG ca. 14 Std., 8 Lektionen: 5 gemeinsam + 3 SWG) – Politik in Lebensbereichen, Inselspiel, Thomas Hobbes’ *Leviathan* (SWG), Absolutismus/NS-Diktatur als Gegenbild (SWG), Menschenwürde (Art. 1 GG) und Grundrechte (Art. 2–19 GG), Grundrechte im Spannungsfeld, Verfassungskern & wehrhafte Demokratie (Art. 1, 20, 79 Abs. 3 GG) sowie politische Karikaturen auswerten (SWG).
2. **LB 2 · Politische Verantwortung übernehmen für sich und andere** (ca. 8 Std. / SWG ca. 16 Std., 9 Lektionen: 7 gemeinsam + 2 SWG) – Mitwirkung & Volkssouveränität, pluralistische Demokratie, Filterblasen & Urteilsbildung, Interessengruppen & Gemeinwohl (SWG), Parteien vs. Verbände (SWG), Parteienfunktionen & Parteienspektrum, Funktionen demokratischer Wahlen, Bundestagswahlsystem (630 Sitze & Zweitstimmendeckung) sowie politische Verantwortung einüben.
3. **LB 3 · Das Zusammenwirken der politischen Institutionen in Deutschland verstehen** (ca. 8 Std. / SWG ca. 16 Std., 8 Lektionen: 5 gemeinsam + 3 SWG) – Politikzyklus, fünf ständige Verfassungsorgane, Gewaltenteilung & Gewaltenverschränkung (SWG), Stellung und Handlungsspielraum des Bundeskanzlers, Abgeordnete (Art. 38 GG) & Arbeitsweise des Bundestags, Gesetzgebungsverfahren (Einspruchs- vs. Zustimmungsgesetz), Akteurseinfluss im Planspiel (SWG) sowie Problemlösungsfähigkeit der Demokratie (SWG).
4. **LB 4 · Grundzüge der internationalen Zusammenarbeit erfassen** (ca. 6 Std. / SWG ca. 10 Std., 5 Lektionen: 4 gemeinsam + 1 SWG) – Ziele deutscher Außenpolitik im Grundgesetz, internationale Organisationen (UN, EU, NATO, Europarat, OSZE), deutsche Außenpolitik am Beispiel, Chancen und Grenzen des Multilateralismus (SWG) sowie mediale Darstellung außenpolitischer Debatten.

Jede der **30 Lektionen** bietet ein interaktives Entdecker-Schaubild, einen Schnellcheck mit drei Optionen, eine Zuordnungs- oder Reihenfolgewerkstatt sowie Schreibaufgaben auf zwei Stufen (*Level 1 · mit Leitfragen* und *Level 2 · Transfer*). **12 Lektionen** enthalten ein interaktives Labor mit live aktualisierter SVG-Grafik und drei Erkundungszielen; **6 Lektionen** stellen Methoden-Kriterienkataloge bereit.

## Datenschutz & Offline-Nutzung

Lernstand, gewählte Ausbildungsrichtung und eigene Texte bleiben ausschließlich lokal im Browser (`politik_gy10_academy_progress_v1`). Ein klickbarer Hinweis (`ⓘ`) direkt neben dem Textfeld und die Hinweise in `README-START.txt` erläutern die Nutzung auf geteilten Geräten; „Lokalen Fortschritt zurücksetzen“ löscht sowohl den Lernstand als auch alle gespeicherten Texte. Externe Quellenlinks öffnen nur auf Klick.

## Entwickeln und prüfen

```sh
npm ci
npm run dev          # http://localhost:5339/politik-gymnasium-10/
npm run typecheck
npm test
npm run build
npm run package:zip  # release/ZAM-Academy-Politik-10-Gymnasium-offline.zip
node scripts/check-curriculum.mjs
ZAM_CORE=file:///absoluter/pfad/zu/zam-core/dist/index.js node scripts/validate-cell.mjs
```

Die ZAM-Zelle (`cell.json`) umfasst 30 Atome und 60 Karten mit echten ULIDs und kuratierten Distraktoren (21 gemeinsame Atome ohne `track`-Bindung, 9 SWG-Vertiefungsatome mit `track: "SWG"`). Das Paket startet in Version `0.0` mit Status `ready` (Lehrkraftprüfung offen). Details zur Lehrplanabdeckung und zum Altbestand stehen in [coverage.json](coverage.json) sowie in [../docs/politik-gymnasium-10-coverage.md](../docs/politik-gymnasium-10-coverage.md).
