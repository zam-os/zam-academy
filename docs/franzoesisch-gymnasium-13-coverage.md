# Französisch 13 Gymnasium: Curriculums- und Bestandsabgleich

## Amtliche Quellen

Am 13. Dezember 2026 wurden die drei Fachlehrpläne der Jahrgangsstufe 13
direkt bei LehrplanPLUS abgerufen (Browser-User-Agent, Status 200):

| Track | URL | SHA-256 |
| --- | --- | --- |
| gA, 1.–3. Fremdsprache, Plan 12/13 | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/franzoesisch/grundlegend-1-2-3` | `5d6fba9098265956b9da1e29594f9ee92d5f54689815b23a8fcc18e9b447b217` |
| eA, Plan 12/13 | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/franzoesisch/erhoeht` | `358477f050892e875f371c9fc89bdae9898264e7b7638fd82686502b4815da4b` |
| gA, spät beginnende Fremdsprache, Plan 13 | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/franzoesisch/grundlegend-spaet` | `9f97c7f9ebef278015fb5cff5c570a70fcda5848e1c7109083041a045c7a08eb` |

Die Byte-Snapshots liegen in `franzoesisch-gymnasium-13/tests/fixtures/`.
Als Vorjahr der spät beginnenden Fremdsprache ist der F12-Plan mitgeführt
(`518152f13df790f2839ea98091ea726af27dcd55c68e233f56e65975b7992914`, derselbe
Snapshot wie in Französisch 12).

## Der gemeinsame Plan 12/13

Für gA und eA gibt es keinen eigenen Plan der Jahrgangsstufe 13: Beide Seiten
tragen den Titel „Gymnasium - 12, 13 - Französisch“, und ihr Text ist nach
Entfernen des Markups gleich mit den Snapshots, die Französisch 12 am
9. Dezember 2026 abgelegt hat (nur Jahrgangslinks und Markup unterscheiden
sich, daher andere Hashes). Französisch 12 deckt diese Kompetenzerwartungen
bereits ab. Französisch 13 deckt sie im Abiturjahr erneut ab, mit neuem
Material statt einer Kopie:

- Grammatik: subjonctif nach Konjunktionen, concordance des temps,
  participe présent, gérondif und adjectif verbal, Passiv und mise en relief
  (F12: participe présent als Verdichtung, Zeiten und Modi beim Überarbeiten)
- Themengebiete: Ve République, Absolutismus und Revolution (eA), 1870/71,
  Grande Guerre, Vichy und Résistance, Élysée und Aachen, Francophonie,
  Outre-mer und Négritude, Québec, Normandie und lieux de mémoire, Arbeit,
  Energie und KI, Gesellschaft, Medien, Roman und nouvelle, Molière, Voltaire
  und Verlaine (eA), Film, Chanson, Karikatur und Malerei
  (F12: Paris und Regionen, 14 juillet, laïcité, La Haine, Banlieue u. a.)
- Methoden und Texte: Fokalisierung, Filmsprache, Verbal- und Nominalstil,
  Franglais und loi Toubon, Euphemismus und inklusive Sprache, Selbstevaluation
  nach CECR

Thomas hat das Paket nach den Reviews am 13. Dezember 2026 zum Merge
freigegeben.

## Abdeckung

`coverage.json` bindet 236 wörtlich geprüfte Zeilen: 84 gA, 96 eA und 56 für
die spät beginnende Fremdsprache, davon 213 Kompetenzerwartungen und
23 Themeninhalte. Die gA- und eA-Zeilen stimmen im Wortlaut mit der
F12-Matrix überein; die 56 spät-Zeilen wurden aus dem F13-Snapshot gezogen.
`node scripts/check-curriculum.mjs` sucht jede Zeile nach Normalisierung der
Leerzeichen und HTML-Zeichen im jeweiligen Snapshot: `236 verbatim rows …
0 missing`. Der Pakettest prüft die Zuordnung in beiden Richtungen.

| Track | Lektionen |
| --- | ---: |
| gA 1.–3. Fremdsprache | 36 |
| eA | 38 |
| spät beginnende Fremdsprache | 22 |

eA-only sind „Absolutismus und Revolution“ und „Klassiker, Drama und Lyrik“
(ea:091 mit Absolutismus und Revolution, ea:095 mit Werken des 17. bis
19. Jahrhunderts, Drama und Lyrik, ea:073 mit Kontextdeutung). Neun
Themenlektionen bedienen auch die spät beginnende Fremdsprache.

67 Zeilen haben `"status": "supported"`: echtes Hören, Gespräche,
Diskussionen, Präsentationen, Aussprache, mündliches Mitteln, gesprochene
Varietäten, Begegnungen, die Wahl aktueller Anlässe sowie Spielfilm,
Ganzschrift, Theateraufführung oder Verfilmung, die die Lehrkraft wählt. Die
Lektionen bereiten sie mit Strategien, Wendungen und Musteranalysen vor; die
Praxis selbst bleibt im Unterricht. Die übrigen 169 sind `implemented`; ihr
Beleg nennt die Lektion und ihren Merksatz.

Aktuelle Zahlen (OIF-Mitglieder, Energieanteile, Bevölkerung) nennt das Paket
nicht; die Lektionen verweisen auf datierte offizielle Quellen. Daten und
Zitate der Verfassung (Artikel 1, 2, 6, 8, 12, 24, 49, 56), der DUDH
(Palais de Chaillot, Artikel 1), aus « Candide », « Le Misanthrope » und
« Chanson d'automne » wurden an den verlinkten Seiten geprüft.

## Quellen

`source-checks.json` führt die 20 angezeigten Quellen mit echtem Seitentitel
und SHA-256 vom 13. Dezember 2026; alle antworteten mit Status 200. Nicht
verlinkt wurden Seiten, die Skripte abweisen (Légifrance, UNESCO, Parcoursup,
education.gouv.fr: 403) oder in Wartung waren (OQLF). Eine Quelle für das
Gründungsjahr der Partnerschaft Bayern–Québec war nicht abrufbar; die
Lektion nennt deshalb kein Jahr.

## Bestandsabgleich

Geprüft wurde zam-os/zam auf Commit
`215ee0dc470436bc38286b52fad5e5f8630db8d4` (`tests/fixtures/curriculum`,
`src/kernel/library/bundled-cells.ts`). Nach Jahrgangsstufe 13 benannt ist für
Französisch am Gymnasium genau eine Zelle:
`de-by:gymnasium-13-franzoesisch-francophonie-maghreb-quebec-ben-jelloun`
(Snapshot-SHA-256 `87780b3a…ff203e4`, byte-gleich mit dem Snapshot in
Französisch 12).

`replaces-de-by.json` ist freigegeben (`"approved": "2026-12-13"`). Thomas
(@Josefczak) hat am 13. Dezember 2026 im Claude-Code-Chat zu PR #344
geschrieben: „Reviews sind fertig. Du darfst danach als Admin mergen.
Freigabe für Kartenübernahmen erteilt.“

| Karte | Kategorie | Zuordnung |
| --- | --- | --- |
| J01 Négritude (atomar) | A | `replace` durch `fr13-francophonie-outre-mer-check`; Frage, concept und fast_check bytegleich |
| J02 Francophonie-Synthese mit Zahlen | C | keep-active: zeitabhängige Statistiken, nicht teilbar |
| J03 Prix Goncourt Ben Jelloun | C | keep-active: Autor und Werk nicht im Plan festgelegt |
| J04 L'Enfant de sable | C | keep-active: Werk nicht im Plan festgelegt |

`cell.json` erklärt genau ein `replaces` und kein `retired_items`.
`scripts/validate-migration.mjs` (in `cellChecks`) installiert die alte Zelle,
erzeugt Lernstände und zeigt mit `zam-core@0.54.0`: Die J01-Historie wandert mit
allen FSRS-Feldern und Reviews, die drei C-Karten bleiben aktiv, eine
wiederholte Installation ändert nichts, und ein Lernender mit Karten auf alter
und neuer ID lässt die Installation mit vollständigem Rollback abbrechen.

Die vier Karten standen bisher in `franzoesisch-gymnasium-12/replaces-de-by.json`
als C keep-active ohne Nachfolger. Mit der Freigabe führt Französisch 13 die
nach Jahrgangsstufe 13 benannte Zelle; die F12-Zeilen werden in einem eigenen
PR darauf verwiesen, damit keine Karte in zwei Paketen geführt wird.

Die Zelle der Jahrgangsstufe 12 (Banlieue, laïcité) bleibt vollständig bei
Französisch 12.

## Prüfungen

- `npm ci && npx tsc --noEmit && npm test`: TypeScript sauber; die
  Curriculumsprüfung meldet 236/236 Zeilen; 6 Vitest-Dateien mit 241 Tests
  grün (Struktur und Schreibkonventionen jeder Lektion, lösbare Werkstätten,
  Übungspools auf zwei Niveaus ohne gemeinsame Sätze, Abschluss jeder
  Lektion über die Oberfläche in jsdom, Vertrag aller IDs, Matrix in beide
  Richtungen, Quellenregister, freigegebene Zuordnung).
- `npm run package:zip`: 335 kB Single-File-HTML; die ZIP enthält es mit drei
  Startern, `verify-release.mjs` besteht.
- `node scripts/verify-browser.mjs` (Chrome headless): 255 Zustände über alle
  51 Lektionen, beide Niveaus, hell, dunkel und 375 px; Track-Umschaltung
  (36/38/22), Quellen, Zurücksetzen, kein `NaN` oder `undefined`, kein
  horizontaler Überlauf, keine externen Anfragen.
- Gegen das in CI gepinnte `zam-core@0.54.0`: `scripts/validate-cells.mjs`
  installiert die Zelle und besteht die Distraktorprüfungen;
  `scripts/validate-cell.mjs` bestätigt 102 frische Karten und eine
  idempotente Wiederholungsinstallation.

## Offen

- Fachliche Freigabe durch eine Lehrkraft der Jahrgangsstufe; Version `0.0`.
- Lehrvideos werden in einem eigenen Schritt ergänzt.
- Verweis der vier F12-Zeilen auf diese Zuordnung (eigener PR).
