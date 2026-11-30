# Mathematik 9 Gymnasium

LehrplanPLUS Bayern, Gymnasium, Jahrgangsstufe 9, alle Ausbildungsrichtungen: **43 Lektionen**, **129 ZAM-Karten**. Jeder Lernbereich trägt eine eigene Akzentfarbe, und jede Lektion enthält eine Erklärung mit Beispiel und Merksatz, Formeln für die Formelsammlung, einen Schnellcheck, ein interaktives Labor mit ziehbaren Punkten und drei Aufträgen sowie zwei Aufgabengeneratoren auf zwei Stufen.

| Lernbereich | Stunden | Erwartungen | Lektionen |
| --- | --- | --- | --- |
| LB 1 Quadratwurzeln | 17 | 5 | 8 |
| LB 2.1 Quadratische Funktionen und quadratische Gleichungen | 18 | 5 | 7 |
| LB 2.2 Quadratische Funktionen in Anwendungen | 18 | 3 | 5 |
| LB 3 Wahrscheinlichkeit verknüpfter Ereignisse | 8 | 2 | 3 |
| LB 4 Ähnlichkeit und Strahlensatz | 14 | 3 | 5 |
| LB 5 Potenzfunktionen mit natürlichen Exponenten und Erweiterung des Potenzbegriffs | 9 | 4 | 4 |
| LB 6 Satz des Pythagoras | 11 | 3 | 4 |
| LB 7.1 Trigonometrie am rechtwinkligen Dreieck | 9 | 4 | 4 |
| LB 7.2 Sinus- und Kosinussatz | 8 | 2 | 3 |

Der Fachlehrplan Mathematik 9 gilt für alle Ausbildungsrichtungen des Gymnasiums und hat keinen Profilbereich. Darum hat das Paket keine Zweigauswahl, und die Atome in [cell.json](cell.json) tragen kein Feld `track`.

Ein Lektionsabschluss verlangt Schnellcheck, alle drei Laboraufträge und je drei richtige Aufgaben auf **beiden** Stufen. Fortschritt bleibt lokal im Browser. Die Arbeit mit einer externen Tabellenkalkulation (Heron-Verfahren) und einer dynamischen Mathematiksoftware, das Zeichnen von Hand sowie das Dokumentieren und Präsentieren eigener Lösungswege bleiben Teil des Unterrichts (`status: "supported"` in [coverage.json](coverage.json)); die App übt die zugehörigen Begriffe, Begründungen und Berechnungen. Lehrkraftprüfung und Lehrervideos stehen noch aus (Version `0.0`).

## Lehrplan und Nachbarjahrgänge

Der aktuelle [Fachlehrplan M9](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/mathematik) wurde am 30.11.2026 direkt abgerufen (SHA-256 `da429fd6e92f4c5eb263a01183002bf609bd09f7156a138d772c0cadaef8f3e5`). [source.json](src/curriculum/source.json) hält die 7 Lernbereiche, 112 Stunden und alle 31 Kompetenzerwartungen wortgleich fest; [coverage.json](coverage.json) ordnet sie den 43 Lektionen zu.

Aus Mathematik 8 knüpfen Bruchgleichungen (LB 2.2 und LB 4), lineare Gleichungssysteme mit zwei Unbekannten (LB 2.2), Laplace-Wahrscheinlichkeiten (LB 3) und Zellbezüge der Tabellenkalkulation (Heron-Verfahren) an. Inhalte aus Mathematik 10 und später (Bogenmaß, Sinus- und Kosinusfunktion, Pyramide, Kegel und Kugel, Pfadregeln, bedingte Wahrscheinlichkeit) werden nicht vorgezogen; Höhensatz und Kathetensatz gehören nicht zum LehrplanPLUS.

## Karten und Übernahme alter Karten

Jede Lektion hat genau ein Atom mit drei Karten: zwei `tier1_fast`-Karten mit binärem `fast_check` und eine `tier2_synthesis`-Karte mit `sample_solution`; jede Karte trägt zwei kuratierte Distraktoren mit Begründung. Alle IDs sind einmal erzeugte ULIDs und in [public-contract.json](tests/fixtures/public-contract.json) festgehalten.

Thomas hat die Kartenzuordnung am 30.11.2026 freigegeben ([replaces-de-by.json](replaces-de-by.json)): Drei Lernhistorien gehen auf je eine Nachfolgekarte über (Diskriminante, Definition des Sinus, Kosinussatz aus der alten Zelle der Jahrgangsstufe 10), eine mehrteilige Karte zu quadratischen Funktionen wird stillgelegt, acht Karten bleiben aktiv. Siehe den [Lehrplanabgleich](../docs/mathematik-gymnasium-9-coverage.md).

## Lokal starten und prüfen

```bash
npm ci
npm run dev        # http://localhost:5320/mathematik-gymnasium-9/
npx tsc --noEmit
npm test
npm run build      # eine Datei in dist/index.html
npm run package:zip
```

Übernahme der Lernhistorien prüfen (vom Repo-Wurzelverzeichnis):

```bash
ZAM_CORE=<file URL von zam-core dist/index.js> node mathematik-gymnasium-9/scripts/validate-migration.mjs
```
