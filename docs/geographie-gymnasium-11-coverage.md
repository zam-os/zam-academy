# Geographie 11 Gymnasium: Lehrplanabgleich, Quellen und Kartenabgleich

Paket: `geographie-gymnasium-11/` · 28 Lektionen · 10 Live-SVG-Labore · 18 dreiteilige Entdeckerbilder · 56 ZAM-Karten (`version: "0.0"`).

## G9-Stundentafel

Nach der bayerischen Stundentafel (`BayGSO Anlage 1`, https://www.gesetze-bayern.de/Content/Document/BayGSO-ANL_1) schließt Geographie 11 am neunjährigen bayerischen Gymnasium (G9) direkt an Jahrgangsstufe 10 (`geographie-gymnasium-10/`) an und bereitet auf die Qualifikationsphase (Q12/Q13) sowie die Wissenschaftswoche vor.

## Offizieller LehrplanPLUS (Geographie 11 Gymnasium)

Der Live-[Fachlehrplan Geographie 11 (Gymnasium)](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/geographie) wurde am 7. Dezember 2026 mit einem Browser-User-Agent direkt abgerufen (HTTP 200) und unverändert unter `geographie-gymnasium-11/tests/fixtures/curriculum.html` abgelegt (SHA-256 `d9e16aff019830d96b6dfb38f7361c588ee820a3bea12588593dd25e2abe6fc0`). Der Fachlehrplan gilt gemeinsam für alle Ausbildungsrichtungen am bayerischen Gymnasium.

| Lernbereich | Stundenansatz laut Lehrplan | Kompetenzerwartungen | Lektionen |
| --- | --- | ---: | ---: |
| 1 Geographische Arbeitstechniken | fortlaufend (im Kontext von LB 2–6) | 8 | 4 (+ Verknüpfungen in LB 2–6) |
| 2 Einblick in die Globalisierung | ca. 6 Std. | 4 | 4 |
| 3 Die USA im Spannungsfeld globaler Einflüsse | ca. 14 Std. | 6 | 6 |
| 4 Russland – Raum als Potenzial und Herausforderung | ca. 10 Std. | 5 | 5 |
| 5 China – Global Player mit nationaler und globaler Agenda | ca. 12 Std. | 5 | 5 |
| 6 Australien und Ozeanien zwischen Vulnerabilität und Nachhaltigkeit | ca. 12 Std. | 5 | 4 |

`node geographie-gymnasium-11/scripts/check-curriculum.mjs` prüft alle Kompetenzerwartungen und sämtliche Einträge unter „Inhalte zu den Kompetenzen“ gegen den gespeicherten Quelltext: **33 wörtliche Kompetenzreihen, 0 nicht gefunden; 30 Inhaltspunkte, 0 nicht gefunden; SHA-256 stimmt überein.**

Sechs Kompetenzreihen in LB 1, LB 4 und LB 6 tragen den Status `supported` (statt `implemented`), weil ihr voller Kompetenzaufbau eigene praktische Schülerhandlungen voraussetzt:

- `1.3`: Mehrschichtige Kausal- und Klimaprofile anlegen – in der App anhand geführter Profile, Werkstatt und Labore (`usa-relief-klima`, `kontinentalklima-labor`) vorbereitet; eigenes Zeichnen auf Papier bleibt Präsenzaufgabe.
- `1.4`: Geeignete digitale Darstellungsformen unter Anleitung wählen – in der App als Werkstätten und Aufgaben angelegt; eigene Erstellung in Tabellenkalkulation oder GIS bleibt im Unterricht.
- `1.7`: Informationen aus wissenschaftlichen Publikationen recherchieren und verarbeiten – Kriterien und Wissenschaftswochen-Vorbereitung in `quellen-modelle-medienbilder`; eigenständige Literatursuche erfolgt im Kurs.
- `4.5`: Geeignetes digitales Material (z. B. Satellitenbilder) zur Beschreibung ökologischer Veränderungen in Russland auswerten – schematische Signaturen und Verweis auf Copernicus Data Space bereiten vor; eigenständiges Arbeiten im digitalen Globus bleibt im Unterricht.
- `6.2`: Aktuelle Probleme und Schutzmöglichkeiten eines sensiblen Ökosystems mithilfe von Satelliten- oder Luftbildern darstellen – Great-Barrier-Reef-Auswertung und Deutsche-UNESCO-Kommission-/NASA-/Copernicus-Verlinkung bereiten vor; freie Originalbild-Auswertung bleibt eigene Übung.
- `6.5`: Typische Reiseformen junger Erwachsener präsentieren und deren Nachhaltigkeit bewerten – quantitativer Vergleich im `reise-nachhaltigkeit`-Labor und Urteilsaufgaben; die eigene Präsentation im Kurs bleibt Unterrichtsleistung.

## Geprüfte Quellenbasis (29 Angebote)

Jede verlinkte Quelle in `geographie-gymnasium-11/src/curriculum/index.ts` (`SOURCES`) wurde am 7. Dezember 2026 einzeln mit `curl -sL --compressed -A "Mozilla/5.0"` abgerufen (HTTP 200 und realer Seitentitel geprüft). Seiten mit Bot-Schutz, 403/502 oder 404 (`data.worldbank.org`, `bundeswirtschaftsministerium.de`, `lfu.bayern.de/wasser/hochwasser/index.htm`, `bundesnetzagentur.de/...`, `whc.unesco.org`, `www2.gbrmpa.gov.au`, `www.usgs.gov`, `www.noaa.gov`) wurden bewusst weggelassen bzw. durch direkt abrufbare offizielle Angebote (`earthquake.usgs.gov`, `science.nasa.gov`, `earthobservatory.nasa.gov`, `unesco.de/welterbe`) ersetzt; alle Welt- und Regionalkarten (`world`, `usa`, `russia`, `china`, `oceania`) stammen aus Natural Earth v5.1.1 (gemeinfrei) und werden offline als Inline-SVG gerendert.

## Vorhandene ZAM-Karten (`replaces-de-by.json`, `approved`)

Geprüft in `zam-os/zam` auf Commit `215ee0dc470436bc38286b52fad5e5f8630db8d4` (`tests/fixtures/curriculum/`) und durch Thomas am **2026-12-08** ausdrücklich freigegeben (*„Mappings freigegeben. Du darfst als Admin mergen“*):

- `de-by:gymnasium-11-geographie-globalisierung-wirtschaftsraeume-global-cities-disparitaeten` (4 Karten, Snapshot-SHA-256 `ded858f3ebed6f5389bbb8b6c5c149e32bd36047b9c133512d4412389b6f3770`)

| Alte Karte (`de-by`) | Kategorie | Umsetzung in `cell.json` | Kurze Begründung |
| --- | --- | --- | --- |
| `01K8GBJ0000000000000000J01` | A (`replace`) | `geo11-containerisierung-check` (`replaces`) | Identischer Einzelabruf zur Standardisierung durch den ISO-Überseecontainer seit den 1960er-Jahren |
| `01K8GBJ0000000000000000J02` | C (`keep-active`) | – | Mehrteilige Synthese zu vier Globalisierungstriebkräften, Wertschöpfungsketten, Outsourcing/Offshoring und Nearshoring |
| `01K8GBJ0000000000000000J03` | A (`replace`) | `geo11-global-city-check` (`replaces`) | Identischer Einzelabruf zum Global-City-Kernkonzept nach Saskia Sassen (Steuerungszentrale & APS) |
| `01K8GBJ0000000000000000J04` | C (`keep-active`) | – | Mehrteilige Synthese über Global Cities (Sassen) und Fragmentierende Entwicklung (Fred Scholz) |

### Abgrenzung zu Nachbarjahrgangsstufen

- `de-by:gymnasium-10-geographie-geooekozonen-klimawandel-kippelemente` ist bereits in `geographie-gymnasium-10/` erfasst.
- `de-by:gymnasium-12-geographie-stadtentwicklung-charta-von-athen-suburbanisierung-nachhaltige-stadt` (Stadtmodelle, Charta von Athen, Schwammstadt) und `de-by:gymnasium-13-geographie-klimawandel-kippelemente-ipcc-ressourcen` (Erdsystemphysik, Kippelemente, IPCC/Paris, Nil/Rohstoffe) gehören thematisch zur Qualifikationsphase Q12/Q13 und bleiben hier bewusst unberührt.

`geographie-gymnasium-11/cell.json` deklariert die beiden freigegebenen Kategorie-A-Ersetzungen (`replaces`, keine `retired_items`). `geographie-gymnasium-11/scripts/validate-migration.mjs` ist in `scripts/package-ci.json` unter `cellChecks` eingetragen und prüft Übernahme, Upgrade, Idempotenz und Kollisionsschutz mit `zam-core`.
