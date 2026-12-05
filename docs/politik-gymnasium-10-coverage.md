# Politik und Gesellschaft 10 Gymnasium (Bayern) – Lehrplan- und Bestandsabgleich

## 1. Amtliche Lehrplangrundlagen

In Jahrgangsstufe 10 (G9) am bayerischen Gymnasium gelten zwei amtliche Fachlehrpläne mit identischer Grundstruktur aus vier verpflichtenden Lernbereichen:

- **Einstündiger Fachlehrplan (HG, SG, NTG, MuG, WWG · ca. 28 Std.):**
  - Quelle: `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/pug/einstuendig`
  - Abgerufen am: 2026-12-04
  - Unveränderter HTML-Snapshot: [`politik-gymnasium-10/tests/fixtures/curriculum-einstuendig.html`](../politik-gymnasium-10/tests/fixtures/curriculum-einstuendig.html)
  - SHA-256 des Snapshots: `1cfd8e48ed11457fa9cbb24a6cbd0a5e26df329dbbea6db66df46db159b2ea98`
- **Zweistündiger Fachlehrplan (Sozialwissenschaftliches Gymnasium · SWG · ca. 56 Std.):**
  - Quelle: `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/pug/zweistuendig`
  - Abgerufen am: 2026-12-04
  - Unveränderter HTML-Snapshot: [`politik-gymnasium-10/tests/fixtures/curriculum-zweistuendig.html`](../politik-gymnasium-10/tests/fixtures/curriculum-zweistuendig.html)
  - SHA-256 des Snapshots: `15fad189504d90783d5caad3d25d60afa8109347a7fdf816b1c8b25a61621d26`
- **Verifikation:** `node politik-gymnasium-10/scripts/check-curriculum.mjs` prüft beide SHA-256-Prüfsummen und sucht alle **43 Kompetenzerwartungen** (`18 basis`, `25 swg`) wortwörtlich in den gespeicherten HTML-Snapshots (`43 verbatim competence rows (18 basis, 25 swg), 0 not found`).

## 2. Aufbau und Abdeckung (30 Lektionen · 43 Kompetenzerwartungen)

| Bereich | Stunden (`basis` / `swg`) | Lektionen (`basis` / gesamt) | Kompetenzen (`basis` / `swg`) | Status (`implemented` / `supported`) & Unterrichtsanteile |
| --- | --- | --- | --- | --- |
| LB 1 · Werte leben im demokratischen Staat | ca. 6 Std. / ca. 14 Std. | 5 / 8 (inkl. 3 SWG) | 5 / 6 | 11 `implemented`, 0 `supported` (Inselspiel, Hobbes, Absolutismus/NS, Art. 1–19 GG, Grundrechtskollision & Art. 79 Abs. 3 GG, Karikaturenanalyse) |
| LB 2 · Politische Verantwortung übernehmen für sich und andere | ca. 8 Std. / ca. 16 Std. | 7 / 9 (inkl. 2 SWG) | 7 / 9 | 14 `implemented`, 2 `supported` (`mitmischen.de`-Beitrag, schulische Wahlsimulation und Mitgestaltung vor Ort) |
| LB 3 · Das Zusammenwirken der politischen Institutionen in Deutschland verstehen | ca. 8 Std. / ca. 16 Std. | 5 / 8 (inkl. 3 SWG) | 3 / 6 | 2 `implemented`, 7 `supported` (kooperative Stationenarbeit, Abgeordnetenbefragung im Klassenraum, Planspiel Gesetzgebung, tagesaktuelle Problemlösungsrecherche) |
| LB 4 · Grundzüge der internationalen Zusammenarbeit erfassen | ca. 6 Std. / ca. 10 Std. | 4 / 5 (inkl. 1 SWG) | 3 / 4 | 6 `implemented`, 1 `supported` (eigenständige Internetrecherche zu aktuellen Projekten von UN, EU, NATO, Europarat, OSZE) |

Alle **21 gemeinsamen Kernlektionen** (`tracks: ["basis", "swg"]`) tragen in `politik-gymnasium-10/cell.json` keine `track`-Bindung, sodass sie in ZAM jede bayerische Gymnasiums-Ausbildungsrichtung erreichen. Alle **9 SWG-Vertiefungen** (`tracks: ["swg"]`: `pg10-staatstheorie-hobbes`, `pg10-historische-gegenbilder`, `pg10-karikaturen-grundrechte`, `pg10-interessengruppen-gemeinwohl`, `pg10-parteien-vs-interessenverbaende`, `pg10-parlamentarische-demokratie`, `pg10-gesetzgebung-einfluss`, `pg10-problemloesungsfaehigkeit`, `pg10-multilateralismus-grenzen`) binden in ZAM `"track": "SWG"` (`33 implemented`, `10 supported` in [`politik-gymnasium-10/coverage.json`](../politik-gymnasium-10/coverage.json)).

## 3. Abgrenzung zu Nachbarjahrgängen

- **Jahrgangsstufen 8 & 9 (PuG 8/9 am SWG bzw. Neueinstieg in Klasse 10):** Jugendliche in HG, SG, NTG, MuG und WWG begegnen *Politik und Gesellschaft* in Jahrgangsstufe 10 erstmals als eigenständigem Fach; SWG-Klassen knüpfen an PuG 8/9 an. Daher bieten `pg10-politik-vorerfahrungen`, `pg10-menschenwuerde-grundrechte`, `pg10-verfassungskern-wehrhafte-demokratie` und `pg10-mitwirkung-volkssouveraenitaet` gezielte Rückblicks- und Orientierungsanker (`review`), ohne die 9. Klasse vorauszusetzen.
- **Geschichte 7, 9 & 10:** Bezüge zu Absolutismus, NS-Diktatur (in `pg10-historische-gegenbilder`), Grundgesetz-Entstehung und Nachkriegs-Westintegration (`pg10-aussenpolitik-grundgesetz`) verbinden sich fachübergreifend mit dem Geschichtsunterricht.
- **Oberstufe (PuG 11–13):** Vertiefungen der Qualifikationsphase (z. B. institutionelle Architektur von Europäischem Rat und GASP im Detail, Wirtschafts- und Währungsunion, EZB-Geldpolitik, Bretton-Woods/IWF/Weltbank, Kalter Krieg und nukleare Abschreckung, Ungleichheitsmaße wie Gini-Koeffizient) bleiben ausgeklammert und werden in `tests/politik-gymnasium-10.test.ts` (`LATER_GRADE_RE`) überprüft.

## 4. Verifizierte Quellenbasis

Alle **95** in `politik-gymnasium-10/src/curriculum/outline.json` und `politik-gymnasium-10/cell.json` verlinkten Quellen wurden am **2026-12-04** per HTTPS abgerufen und anhand von HTTP-Status 200 sowie ihrem echten `<title>` geprüft – darunter die beiden LehrplanPLUS-Fachlehrpläne und das Fachprofil, Grundgesetz-Einzelartikel (`Präambel`, `Art. 1–9`, `17`, `20–26`, `38`, `50`, `54`, `63`, `65`, `67`, `68`, `76`, `77`, `79`, `93`), Parteiengesetz (`PartG`), Bundeswahlgesetz (`BWahlG`), das Wahlsystem zur Bundestagswahl 2025 mit 630 festen Sitzen (`bundeswahlleiterin.de`), `bpb.de`, Deutscher Bundestag (Aufgaben, Gesetzgebung, Abgeordnete, Petitionsausschuss, `mitmischen.de`, `Lobbyregister`), Bundesrat, Bundesregierung, Bundespräsident, Auswärtiges Amt, BMZ, Europäische Union, UNRIC (`UN-Charta`), NATO (`Nordatlantikvertrag`), OSZE sowie geprüfte deutschsprachige Wikipedia-Artikel.

## 5. Altbestandsabgleich (`replaces-de-by.json`)

- **Geprüftes Repository:** `zam-os/zam`, Commit `d1fcaaa1a391c7945f55c7808a6e68bd382706df` (`tests/fixtures/curriculum/`, `src/kernel/library/bundled-cells.ts`).
- **Befund:** In `zam-os/zam` existiert **keine** `de-by`-Zelle für Politik und Gesellschaft bzw. Sozialkunde am Gymnasium (weder für Jahrgangsstufe 8 noch für 9 oder 10). Vorhandene Grade-10-Zellen anderer Fächer (z. B. Geschichte 10 oder Wirtschaft und Recht 10) bleiben unberührt.
- **Ergebnis:** [`politik-gymnasium-10/replaces-de-by.json`](../politik-gymnasium-10/replaces-de-by.json) trägt `"status": "proposal-only"`, `"approved": null`, `"sources": []`, `"rows": []`; `cell.json` deklariert weder `replaces` noch `retired_items`.
