# Politik und Gesellschaft 12 · Gymnasium Bayern

Lernpaket für das Fach **Politik und Gesellschaft** am Gymnasium in Bayern, Jahrgangsstufe 12, nach beiden amtlichen Fachlehrplänen des [LehrplanPLUS Bayern](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/pug/grundlegend):
- **grundlegendes Anforderungsniveau (gA)** – Lernbereiche 1–4, ca. 56 Std., 28 Lektionen
- **erhöhtes Anforderungsniveau (eA)** – Lernbereiche 1–5, ca. 112 Std., alle 48 Lektionen inklusive 20 eA-Vertiefungen

## Aufbau des Lernpfads (5 Stufen · 48 Lektionen)

Die Stufen folgen der Gliederung des eA; im gA entsprechen Stufe 4 und 5 den Lernbereichen 3 und 4.

1. **Frieden & Sicherheit** (gA LB 1 · eA LB 1; 12 Lektionen: 6 gemeinsam + 6 eA) – Friedens- und Kriegsbegriffe, Herausforderungen und umfassender Sicherheitsbegriff, Mittel und Einflussfaktoren deutscher Außenpolitik, Terrorismus (eA), hybride Bedrohungen, Resilienz (eA), Bundeswehr als Parlamentsarmee, Waffenlieferungen (eA), zivile Konfliktbearbeitung, Entwicklungszusammenarbeit des BMZ (eA), Konfliktzyklus (eA).
2. **Europa & EU** (gA LB 2 · eA LB 2; 14 Lektionen: 10 gemeinsam + 4 eA) – europäische Einigung, EU im Alltag und Eurobarometer, Wertegemeinschaft (Art. 2 EUV), Wertverstöße und Art. 7 (eA), Institutionen, Rechtsetzung und doppelte Mehrheit, Planspiel und Trilog (eA), Europäisierung des Rechts, Lobbyismus (eA), GASP/GSVP, Demokratisierung der EU, Erweiterung (eA), Zukunftsszenarien, europäisches Bewusstsein.
3. **Theorien & Utopien** (nur eA LB 3; 5 Lektionen) – Liberalismus, Konservatismus, Sozialismus; Locke, Montesquieu, Rousseau; Utopien und Dystopien; Prognosen und Politikberatung; eigene Utopien.
4. **Systeme im Vergleich** (gA LB 3 · eA LB 4; 13 Lektionen: 9 gemeinsam + 4 eA) – Demokratie-Indizes, Dimensionen von Herrschaft, Verfassungsnorm und -realität, parlamentarisch/präsidentiell, semipräsidentiell (eA), Systemempfehlung (eA), Personalisierung (eA), Mischformen und Systemwandel, antidemokratische Tendenzen, Schulprojekt (eA), Wandel und Kompromiss, Reformvorschläge, Digitalisierung.
5. **Demokratieförderung** (gA LB 4 · eA LB 5; 4 Lektionen: 3 gemeinsam + 1 eA) – fragile Staatlichkeit (eA), State Building, Demokratisierung von innen und außen, Chancen und Grenzen.

Jede Lektion bietet ein interaktives Entdecker-Schaubild, einen Schnellcheck mit drei Optionen, eine Zuordnungs- oder Reihenfolgewerkstatt sowie Schreibaufgaben auf zwei Stufen (*Level 1 · mit Leitfragen* und *Level 2 · Transfer*). **15 Lektionen** enthalten ein Labor mit live aktualisierter SVG-Grafik und drei Erkundungszielen, **8 Lektionen** einen Methoden-Kriterienkatalog.

## Datenschutz & Offline-Nutzung

Lernstand, gewähltes Anforderungsniveau und eigene Texte bleiben ausschließlich lokal im Browser (`politik_gy12_academy_progress_v1`). Ein klickbarer Hinweis (`ⓘ`) neben dem Textfeld und die Hinweise in `README-START.txt` erläutern die Nutzung auf geteilten Geräten; „Lokalen Fortschritt zurücksetzen“ löscht Lernstand und Texte. Externe Quellenlinks öffnen nur auf Klick.

## Entwickeln und prüfen

```sh
npm ci
npm run dev          # http://localhost:5375/politik-gymnasium-12/
npm run typecheck
npm test
npm run build
npm run package:zip  # release/ZAM-Academy-Politik-12-Gymnasium-offline.zip
node scripts/check-curriculum.mjs
ZAM_CORE=file:///absoluter/pfad/zu/zam-core/dist/index.js node scripts/validate-cell.mjs
```

Die ZAM-Zelle (`cell.json`) umfasst 48 Atome und 96 Karten mit echten ULIDs und kuratierten Distraktoren (28 gemeinsame Atome, 20 eA-Atome mit `track: "eA"`). Das Paket startet in Version `0.0` mit Status `ready` (Lehrkraftprüfung offen). Lehrplanabdeckung und Bestandsabgleich: [coverage.json](coverage.json) und [../docs/politik-gymnasium-12-coverage.md](../docs/politik-gymnasium-12-coverage.md).
