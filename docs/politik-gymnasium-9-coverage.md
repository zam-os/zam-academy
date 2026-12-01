# Politik und Gesellschaft 9 Gymnasium (SWG) – Lehrplan- und Bestandsabgleich

## 1. Amtliche Lehrplangrundlage

- **Quelle:** `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/pug` (*Politik und Gesellschaft 9 (SWG)*, Gymnasium Bayern)
- **Abgerufen am:** 2026-12-01
- **Unveränderter HTML-Snapshot:** [`politik-gymnasium-9/tests/fixtures/curriculum.html`](../politik-gymnasium-9/tests/fixtures/curriculum.html)
- **SHA-256 des Snapshots:** `015a917bf4b33edc0050e802225523e032eb4d9fb21f70a99d54ead11a6cafb4`
- **Verifikation:** `node politik-gymnasium-9/scripts/check-curriculum.mjs` prüft den SHA-256 des Snapshots und sucht alle **22 Kompetenzerwartungen** wortwörtlich (`22 verbatim competence rows, 0 not found`).

## 2. Aufbau und Abdeckung (28 Lektionen · 22 Kompetenzerwartungen)

| Bereich | Stunden | Lektionen | Kompetenzerwartungen | Abdeckung (`implemented` / `supported`) |
| --- | --- | --- | --- | --- |
| LB 1 · Auswirkungen von Politik erfahren – Politik für Jugendliche, Politik von Jugendlichen | ca. 18 Std. | 9 | 7 | 4 `implemented`, 3 `supported` (eigene Umfragen unter Gleichaltrigen, Kindernachrichten/Präsentation, selbst organisierte Expertenbefragung + Zeitungs-/Blogartikel) |
| LB 2 · Zusammenhalten früher und heute – den gesellschaftlichen Wandel verstehen | ca. 14 Std. | 7 | 6 | 5 `implemented`, 1 `supported` (Durchführung der eigenen Schülererhebung in der Lerngruppe) |
| LB 3 · Politik mitgestalten in der Kommune und im Freistaat Bayern | ca. 14 Std. | 7 | 5 | 4 `implemented`, 1 `supported` (reale Organ-Erkundung und Schautafel-Ausstellung im Schulgebäude) |
| LB 4 · Globalisierung verstehen und mitgestalten | ca. 10 Std. | 5 | 4 | 3 `implemented`, 1 `supported` (eigene Präsentation eines Fallbeispiels zu staatlichen und zivilgesellschaftlichen Akteuren) |

In Jahrgangsstufe 9 am Sozialwissenschaftlichen Gymnasium (SWG) umfasst der Fachlehrplan vier verpflichtende Lernbereiche (ca. 56 Stunden) ohne Profilbereich. Alle Zeilen in [`politik-gymnasium-9/coverage.json`](../politik-gymnasium-9/coverage.json) unterscheiden zwischen in der App vollständig umgesetzten Übungs- und Modellphasen (`implemented`: 16) und Aufgaben, deren reale Erhebung, Erkundung oder Präsentation im Unterricht stattfindet (`supported`: 6).

## 3. Abgrenzung zu Nachbarjahrgängen

- **Jahrgangsstufe 8 (PuG 8 SWG):** Jugendphase, Sozialisationsinstanzen, Normen, Konfliktanalyse und erste kommunale Beteiligung werden als bekannt vorausgesetzt und über gezielte Rückblicke in `pg9-politik-alltag-jugend` und `pg9-kommunale-selbstverwaltung` aufgegriffen.
- **Geschichte 9:** Die Entstehung des Grundgesetzes und der Bayerischen Verfassung nach 1945 wird über Querverweise in `pg9-grundgesetz-strukturprinzipien` und `pg9-bayerische-verfassung-organe` verknüpft.
- **Jahrgangsstufe 10+ (PuG 10 ff.):** Themen wie Bundestagswahlrecht (Erst-/Zweitstimme, Fünf-Prozent-Hürde), Bundesgesetzgebungsverfahren/Vermittlungsausschuss, konstruktives Misstrauensvotum, EU-Organe und UN-Sicherheitsrat gehören in die Oberstufe bzw. Klasse 10+ und bleiben gezielt ausgeklammert (abgesichert über `LATER_GRADE_RE` in den Paket-Tests).

## 4. Verifizierte Quellenbasis

Alle 75 in `outline.json` und `cell.json` verlinkten Quellen wurden am 2026-12-01 per HTTPS direkt abgerufen und anhand von HTTP-Status 200 und ihrem echten `<title>` geprüft (LehrplanPLUS Bayern, Fachprofil, bpb Politiklexikon & Zahlen und Fakten, Shell Jugendstudie 2024, Grundgesetz Art. 1/3/5/8/17/20/28/79, AGG, JuSchG, SGB VIII, Bayerische Verfassung, BayGO, BayLKrO, BayBezO, Bayerischer Landtag, Bayerisches Landesportal, Bayerischer Verfassungsgerichtshof, BJR, FSK, USK, KJM, UNICEF, kinderrechte.de, Destatis, UNRIC SDGs, BMZ, Amnesty International, Ärzte ohne Grenzen, Klexikon sowie geprüfte deutschsprachige Wikipedia-Artikel).

## 5. Altbestandsabgleich (`replaces-de-by.json`)

- **Geprüftes Repository:** `zam-os/zam`, Commit `d1fcaaa1a391c7945f55c7808a6e68bd382706df` (`tests/fixtures/curriculum/`, `src/kernel/library/bundled-cells.ts`).
- **Befund:** In `zam-os/zam` existiert **keine** `de-by`-Zelle für Politik und Gesellschaft bzw. Sozialkunde am Gymnasium (weder für Jahrgangsstufe 8 noch für 9 oder 10). Die vorhandenen Grade-9-Zellen `de-by:gymnasium-9-geschichte-weimarer-republik-nationalsozialismus-shoah` und `de-by:gymnasium-9-wirtschaft-recht-arbeitsrecht-soziale-marktwirtschaft-konjunktur` gehören zu Geschichte 9 bzw. Wirtschaft und Recht 9 und bleiben unberührt.
- **Ergebnis:** [`politik-gymnasium-9/replaces-de-by.json`](../politik-gymnasium-9/replaces-de-by.json) trägt `"status": "proposal-only"`, `"approved": null`, `"sources": []`, `"rows": []`; `cell.json` deklariert weder `replaces` noch `retired_items`.
