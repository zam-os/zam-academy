# Geschichte/Politik/Geographie 9 Mittelschule · ZAM Academy

Interaktive Lern-App für das Fach **Geschichte/Politik/Geographie (GPG)** in Jahrgangsstufe 9 an der bayerischen Mittelschule (**Regelklasse `R` und M-Zug `M`**) nach dem offiziellen LehrplanPLUS Bayern.

An der Mittelschule ist Politik und Gesellschaft gemeinsam mit Geschichte und Geographie im Fachverbund GPG verankert; im Atlas der ZAM Academy öffnen alle drei Pfade (`Geschichte`, `Politik und Gesellschaft`, `Geographie`) dieses Paket.

## Geography learning path

Choose “Zum Geographie-Lernpfad” on the start page or open the [Geography deep link](https://academy.zam-os.org/gpg-mittelschule-9/#fach=geographie). It opens the “Lebensraum Erde” learning area for the regular class (seven lessons) and the M track (eight lessons). The route groups lessons into the European Union, globalisation, and climate change. The offline app offers the same route. Both views use the same local GPG progress and lesson links.

The LehrplanPLUS objectives are mapped for both tracks in [the coverage matrix](coverage.json). The regional trade and cooperation examples cite the Bavarian Ministry of Economic Affairs' 2025 export award and the Interreg Austria–Bavaria project list in the corresponding lesson.

## Inhalt

- **30 Lektionen** in vier Lernbereichen (`28` für Regelklasse, `30` für M-Zug):
  1. **Lebensraum Erde** (8 Lektionen): Europäische Einigung ab 1951, EU-Organe und Binnenmarkt, EU-Erweiterung & Kopenhagener Kriterien (nur M-Zug), Globalisierung weltweit, Bayern in globalen Wertschöpfungsketten, Ursachen des Klimawandels, Folgen global und in Bayern, Klimaschutz-Abkommen und lokale Maßnahmen.
  2. **Zeit und Wandel** (9 Lektionen): NS-Gedenkstätten (Dachau, Flossenbürg), der 8. Mai 1945 zwischen Befreiung und Niederlage, Alltag und Wirtschaft in der DDR, Glasnost & Perestroika in der UdSSR, Friedliche Revolution 1989 und Deutsche Einheit 1990, Wandel der Gesellschaft in der Bundesrepublik, demographischer Wandel und Alterspyramide, der 11. September 2001 sowie Sicherheitsmaßnahmen und Grundrechte seit 2001.
  3. **Politik und Gesellschaft** (7 Lektionen): BRD und DDR im Wirtschaftsvergleich, Demokratie vs. SED-Diktatur, Formen und Motive des Terrorismus, Terrorismus als Bedrohung für Freiheit und wehrhafte Demokratie, UNO und Friedenssicherung, NATO / OSZE / Bundeswehr mit Parlamentsvorbehalt sowie Analyse eines aktuellen politischen Ereignisses (nur M-Zug).
  4. **Lebenswelt** (6 Lektionen): Gesellschaftliche Konflikte systematisch analysieren, Perspektivenwechsel mit Sach- und Werturteil, Ursachen und Formen von Migration (Push-/Pull-Faktoren, Flucht vs. Arbeitsmigration), Migration als politisches Streitthema und regionale Auswirkungen in Bayern, sprachliche und berufliche Integrationsherausforderungen sowie lokale und staatliche Unterstützungsangebote.
- **30 Inline-SVG-Schaubilder und Offline-Karten** (Natural Earth v5.1.1, projiziert in `src/data/maps.json`) mit anklickbaren und per Tastatur bedienbaren Entdecker-Bereichen.
- **7 interaktive Rechen-, Abwägungs- und Entscheidungs-Labore** mit live aktualisierten maßstäblichen SVG-Grafiken (`eu-beitritt`, `lieferkette`, `co2-budget`, `alterspyramide`, `systemvergleich-waage`, `friedensmission-mandat`, `migration-push-pull`).
- **Zwei Aufgabenstufen** je Lektion (`Level 1 · Mit Leitfragen arbeiten` und `Level 2 · Auf einen neuen Fall übertragen`) mit Selbsteinschätzung und lokalem Speicher (`gpg_ms9_academy_progress_v1`).
- **60 verknüpfte ZAM-Karten** in [`cell.json`](cell.json) (2 Karten je Lektion, keine automatische Übertragung älterer Bestände in [`replaces-de-by.json`](replaces-de-by.json)).

## Hinweis für Lehrkräfte und Eltern zum lokalen Speicher

Lernstand und eigene Freitexte bleiben ausschließlich im aktuellen Browser dieses Benutzerkontos (`localStorage`, Schlüssel `gpg_ms9_academy_progress_v1`) und werden nicht übertragen oder automatisch bewertet. Teilen sich mehrere Schülerinnen und Schüler an einem Schulrechner dasselbe Windows-/macOS-Benutzerkonto oder dasselbe Browser-Profil, sollen sie am Ende über **„Lokalen Fortschritt zurücksetzen“** ihren Lernstand und die eigenen Texte löschen.

## Skripte

```bash
npm ci
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/check-curriculum.mjs
```

Für den lokalen Entwicklungsserver: `npm run dev` (Standardport `5328`).
