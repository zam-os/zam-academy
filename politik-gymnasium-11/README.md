# Politik und Gesellschaft 11 · Gymnasium Bayern

Lernpaket für das Fach **Politik und Gesellschaft** am Gymnasium in Bayern, Jahrgangsstufe 11, nach beiden amtlichen Fachlehrplänen des [LehrplanPLUS Bayern](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/pug/zweistuendig):
- **HG, SG, NTG, MuG, WWG** (zweistündig, ca. 54 Std., 26 gemeinsame Lektionen)
- **SWG** (dreistündig, ca. 81 Std., alle 42 Lektionen inklusive 16 SWG-Vertiefungen)

## Aufbau des Lernpfads (5 Lernbereiche · 42 Lektionen)

1. **LB 1 · Die Bedeutung der demografischen Entwicklung für den gesellschaftlichen Zusammenhalt verstehen** (ca. 11 Std. / SWG ca. 17 Std., 8 Lektionen: 5 gemeinsam + 3 SWG) – Bevölkerungsstruktur & Altersaufbau, demografische Datenreihen & Diagrammkritik, Ursachen des demografischen Wandels & staatliche Lenkung, Generationenvertrag & Lebensbereiche, Solidarität & gleichwertige Lebensverhältnisse, Familienpolitik & Privatleben (SWG), Wertewandeltheorien (SWG) sowie Individualisierung & Lebensgestaltung (SWG).
2. **LB 2 · Politische Willensbildung im Medienzeitalter reflektieren** (ca. 12 Std. / SWG ca. 17 Std., 9 Lektionen: 6 gemeinsam + 3 SWG) – Medienlandschaft im Wandel, Medien als „Vierte Gewalt“ (Presserat & Unabhängigkeit), Inszenierung & Selbstdarstellung von Politik, digitaler Diskurs & Einflussnahme, Verschwörungsmythen durchschauen, Regulierung gegen Desinformation im Netz (Art. 5 Abs. 2 GG, DSA), Medien in verschiedenen Staatsformen (SWG), digitale Teilhabe & Barrierefreiheit (SWG) sowie Medienskepsis & Pressefreiheit (SWG).
3. **LB 3 · Für den demokratischen Rechtsstaat eintreten** (ca. 12 Std. / SWG ca. 17 Std., 9 Lektionen: 5 gemeinsam + 4 SWG) – Kennzeichen und Herausforderungen des Rechtsstaats (Unschuldsvermutung, Pre-Crime, Algorithmen), Extremismus, Fundamentalismus und Terrorismus, wehrhafte Demokratie im Grundgesetz (Art. 1, 9 Abs. 2, 18, 20 Abs. 4, 21 Abs. 2–4, 79 Abs. 3 GG), Strategien gegen alltägliche Ausgrenzungen, Wirkungsweisen von Populismus, Schutz- und Ordnungsfunktion des Rechts (SWG), Verbot vs. Anreiz am Beispiel Klimaschutz (SWG), Polarisierung vs. Kompromissfähigkeit (SWG) sowie politisches Argumentationstraining (SWG).
4. **LB 4 · Die föderale Demokratie Deutschlands mitgestalten** (ca. 8 Std. / SWG ca. 14 Std., 6 Lektionen: 4 gemeinsam + 2 SWG) – Mitwirkung in Kommune und Freistaat Bayern (Subsidiaritätsprinzip), direkte Demokratie in Bayern (Bürgerbegehren/Bürgerentscheid nach Art. 18a BayGO & Volksbegehren/Volksentscheid nach Art. 74/75 BV), Plebiszite auf Bundesebene, Föderalismus vs. Zentralismus im Kriterienvergleich, Jugendbeteiligung vor Ort (SWG) sowie kommunale Entscheidungsprozesse & Gemeinderat (SWG).
5. **LB 5 · Die politische Gestaltung globalen Zusammenlebens reflektieren** (ca. 11 Std. / SWG ca. 16 Std., 10 Lektionen: 6 gemeinsam + 4 SWG) – Dimensionen der Globalisierung weltweit, Nationalstaat vs. bilaterale & multilaterale Regelungen, Ziele & Aufbau der Vereinten Nationen, Legitimation, Veto & Durchsetzbarkeit im UN-Sicherheitsrat, Renationalisierung, Regionalisierung & Identität, Globalisierungsbefürworter vs. -kritiker, SDGs & UN-Hilfsorganisationen (SWG), UN-Reformvorschläge (SWG), Idee von Global Governance (SWG) sowie internationale Regime in der Praxis (SWG).

Jede der **42 Lektionen** bietet ein interaktives Entdecker-Schaubild, einen Schnellcheck mit drei Optionen, eine Zuordnungs- oder Reihenfolgewerkstatt sowie Schreibaufgaben auf zwei Stufen (*Level 1 · mit Leitfragen* und *Level 2 · Transfer*). **15 Lektionen** enthalten ein interaktives Labor mit live aktualisierter SVG-Grafik und drei Erkundungszielen; **7 Lektionen** stellen Methoden-Kriterienkataloge bereit.

## Datenschutz & Offline-Nutzung

Lernstand, gewählte Ausbildungsrichtung und eigene Texte bleiben ausschließlich lokal im Browser (`politik_gy11_academy_progress_v1`). Ein klickbarer Hinweis (`ⓘ`) direkt neben dem Textfeld und die Hinweise in `README-START.txt` erläutern die Nutzung auf geteilten Geräten; „Lokalen Fortschritt zurücksetzen“ löscht sowohl den Lernstand als auch alle gespeicherten Texte. Externe Quellenlinks öffnen nur auf Klick.

## Entwickeln und prüfen

```sh
npm ci
npm run dev          # http://localhost:5353/politik-gymnasium-11/
npm run typecheck
npm test
npm run build
npm run package:zip  # release/ZAM-Academy-Politik-11-Gymnasium-offline.zip
node scripts/check-curriculum.mjs
ZAM_CORE=file:///absoluter/pfad/zu/zam-core/dist/index.js node scripts/validate-cell.mjs
```

Die ZAM-Zelle (`cell.json`) umfasst 42 Atome und 84 Karten mit echten ULIDs und kuratierten Distraktoren (26 gemeinsame Atome ohne `track`-Bindung, 16 SWG-Vertiefungsatome mit `track: "SWG"`). Das Paket startet in Version `0.0` mit Status `ready` (Lehrkraftprüfung offen). Details zur Lehrplanabdeckung und zum Altbestand stehen in [coverage.json](coverage.json) sowie in [../docs/politik-gymnasium-11-coverage.md](../docs/politik-gymnasium-11-coverage.md).
