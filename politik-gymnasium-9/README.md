# Politik und Gesellschaft 9 · Gymnasium Bayern (SWG)

Lernpaket für das Fach **Politik und Gesellschaft** am Sozialwissenschaftlichen Gymnasium (SWG) in Bayern, Jahrgangsstufe 9, nach dem [LehrplanPLUS Bayern](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/pug).

## Aufbau des Lernpfads (4 Lernbereiche · 28 Lektionen)

Alle vier verpflichtenden Lernbereiche (ca. 56 Stunden) des Fachlehrplans PuG 9 (SWG) sind vollständig abgebildet:

1. **LB 1 · Auswirkungen von Politik erfahren – Politik für Jugendliche, Politik von Jugendlichen** (ca. 18 Std., 9 Lektionen) – politische Auswirkungen auf Jugendliche, politisches Interesse & Studien, Mitwirkungsmöglichkeiten, Methoden politischer Konfliktaustragung, Strukturprinzipien des Grundgesetzes, Menschenwürde & Grundrechte, UN-Kinderrechtskonvention, Jugendschutz im Alltag & in den Medien (JuSchG, FSK, USK) sowie lokale Jugendpolitik & Expertenbefragung.
2. **LB 2 · Zusammenhalten früher und heute – den gesellschaftlichen Wandel verstehen** (ca. 14 Std., 7 Lektionen) – gesellschaftliche Rollenbilder im Wandel, Migration, Vielfalt & soziale Einbindung, Lebensläufe & Lebensentwürfe, Gleichheit vor dem Gesetz (Art. 3 GG & Generationengerechtigkeit), Spannungsfeld zwischen Recht und Gerechtigkeit, Toleranz & partnerschaftliches Handeln sowie sozialwissenschaftliche Erhebung, Validität, Diagramme & Datenschutz.
3. **LB 3 · Politik mitgestalten in der Kommune und im Freistaat Bayern** (ca. 14 Std., 7 Lektionen) – kommunale Selbstverwaltung (Gemeinde, Bürgermeister, Gemeinderat), dreistufige Kommunalverwaltung in Bayern (Gemeinde, Landkreis, Bezirk), Bayerische Verfassung & Verfassungsorgane (Landtag, Staatsregierung, Verfassungsgerichtshof), Zusammenwirken der Organe, Landesgesetzgebung & Volksbegehren/Volksentscheid, Aufgabenverteilung zwischen Kommune und Land (Subsidiarität) sowie kommunale Aufgaben, Finanzierung und lokalpolitisches Engagement mit Organ-Erkundung.
4. **LB 4 · Globalisierung verstehen und mitgestalten** (ca. 10 Std., 5 Lektionen) – politische und gesellschaftliche Dimensionen der Globalisierung, Chancen und Herausforderungen, globale Handlungsfelder und die 17 UN-Nachhaltigkeitsziele (SDGs), eigene Einflussnahme sowie Zusammenwirken staatlicher und zivilgesellschaftlicher Akteure (BMZ, kirchliche Hilfsorganisationen, NGOs).

Jede der **28 Lektionen** bietet ein interaktives Entdecker-Schaubild, einen Schnellcheck mit drei Optionen, eine Zuordnungs- oder Reihenfolgewerkstatt sowie Schreibaufgaben auf zwei Stufen (*Level 1 · mit Leitfragen* und *Level 2 · Transfer*). **12 Lektionen** enthalten zusätzlich ein interaktives Labor mit live aktualisierter SVG-Grafik und drei Erkundungszielen; **6 Lektionen** bieten gezielte Methoden-Kriterienkataloge.

## Datenschutz & Offline-Nutzung

Lernstand und eigene Textentwürfe bleiben ausschließlich lokal im Browser (`politik_gy9_academy_progress_v1`). Ein klickbarer Hinweis (`ⓘ`) direkt neben dem Textfeld und die Hinweise in `README-START.txt` erläutern die Nutzung auf geteilten Geräten; „Lokalen Fortschritt zurücksetzen“ löscht sowohl den Lernstand als auch alle gespeicherten Texte. Externe Quellenlinks öffnen nur auf Klick.

## Entwickeln und prüfen

```sh
npm ci
npm run dev          # http://localhost:5324/politik-gymnasium-9/
npm run typecheck
npm test
npm run build
npm run package:zip  # release/ZAM-Academy-Politik-9-Gymnasium-offline.zip
node scripts/check-curriculum.mjs
ZAM_CORE=file:///absoluter/pfad/zu/zam-core/dist/index.js node scripts/validate-cell.mjs
```

Die ZAM-Zelle (`cell.json`) umfasst 28 Atome und 56 Karten mit echten ULIDs, `track: "SWG"` und kuratierten Distraktoren. Das Paket startet in Version `0.0` mit Status `ready` (Lehrkraftprüfung offen). Details zur Lehrplanabdeckung und zum Altbestand stehen in [coverage.json](coverage.json) sowie in [../docs/politik-gymnasium-9-coverage.md](../docs/politik-gymnasium-9-coverage.md).
