# Chemie 12 Gymnasium – Lehrplanabgleich & Bestandszuordnung

Stand des Abgleichs: **9. Dezember 2026**.

## 1. Abgedeckte Fachlehrpläne (LehrplanPLUS Bayern)

Dieses Paket deckt beide offiziellen Fachlehrpläne der 12. Jahrgangsstufe am bayerischen Gymnasium (Oberstufe, Q12) über alle acht Lernbereiche ab (Säure-Base-Gleichgewichte, Farbstoffe sowie Kunststoffe/Biomoleküle der Q13 folgen in Jahrgangsstufe 13; die 11. Jahrgangsstufe NTG mit Lebensmittel- und Arzneimittelchemie ist im Paket `chemie-gymnasium-11` abgedeckt):

| Anforderungsniveau | Offizielle URL | Abrufdatum | SHA-256 | KEs | Lektionen |
| --- | --- | --- | --- | --- | --- |
| Grundlegendes Anforderungsniveau (`gA`) | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/chemie/grundlegend` | 2026-12-09 | `d06767fa0129a9ecda7a35eca3ebbf1767043ec8df7735ff42eef51ce371c408` | 75 | 32 gemeinsame |
| Erhöhtes Anforderungsniveau (`eA`) | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/chemie/erhoeht` | 2026-12-09 | `d3a89cff6494ba1249bdbeb2f005042c66575e9d8f4c06a1d80ae65da10c566d` | 92 | 44 gesamt (32 + 12) |

Die wortgleiche Prüfung durch `node chemie-gymnasium-12/scripts/check-curriculum.mjs` gegen die komprimierten HTML-Originale (`tests/fixtures/curriculum-ga.html.gz` und `curriculum-ea.html.gz`, mit Normalisierung von Leerraum) liefert **`gA: 75 verbatim competence rows, 0 not found; SHA-256 matches.`** und **`eA: 92 verbatim competence rows, 0 not found; SHA-256 matches.`** in [`chemie-gymnasium-12/coverage.json`](../chemie-gymnasium-12/coverage.json).

Kompetenzerwartungen mit realen Laborpraktika, Experimentierplanung, Exkursionen oder selbstständiger Internetrecherche tragen den Status `"supported"` und benennen im `evidence`-Feld genau, welche gedankliche Vorbereitung bzw. Simulation das Paket übernimmt und was im Unterricht verbleibt. Die `gA`-Kompetenz zur Entropie/Gibbs-Helmholtz-Gleichung (`entropie-gibbs-qualitativ`) ist strikt qualitativ ohne Zahlenrechnungen umgesetzt; quantitative Gibbs-Helmholtz- und Nernst-Aufgaben liegen erst in den `eA`-Lektionen (`nernst-konzentrationszelle`, `gibbs-helmholtz-quantitativ`). In LB 5 werden Verbrennungsenthalpien ausschließlich kalorimetrisch und über Standardbildungsenthalpien (Satz von Hess) bestimmt, nicht über Bindungsenergien.

## 2. Lektionsübersicht (44 Lektionen, 44 SVG-Labore, 132 ZAM-Karten)

| LB | Lektion (`id`) | Niveaus | ZAM-Atom (`slug`) |
| --- | --- | --- | --- |
| 1 | `erkenntnisweg-hypothesen`, `daten-modelle-simulation`, `fachsprache-quellen`, `bewerten-nachhaltigkeit` | `gA`, `eA` | `c12-erkenntnisweg-hypothesen` .. `c12-bewerten-nachhaltigkeit` |
| 2 | `spektren-quantenzahlen`, `elektronenkonfiguration-pse`, `nebengruppen-ionen` | `gA`, `eA` | `c12-spektren-quantenzahlen` .. `c12-nebengruppen-ionen` |
| 2 | `komplexe-koordinative-bindung` | `eA` | `c12-komplexe-koordinative-bindung` |
| 3 | `ionennachweise-salze`, `nachweise-funktionelle-gruppen`, `validitaet-blindproben` | `gA`, `eA` | `c12-ionennachweise-salze` .. `c12-validitaet-blindproben` |
| 3 | `chromatographie-auswertung`, `redox-titration-manganometrie`, `komplexometrische-titration-edta`, `fotometrie-lambert-beer` | `eA` | `c12-chromatographie-auswertung` .. `c12-fotometrie-lambert-beer` |
| 4 | `welle-teilchen-orbitale`, `molekuelorbitale-lcao`, `mo-schemata-zweite-periode`, `hybridisierung-molekuelbau`, `stoffklassen-wechselwirkungen` | `gA`, `eA` | `c12-welle-teilchen-orbitale` .. `c12-stoffklassen-wechselwirkungen` |
| 5 | `rohstoffe-energietraeger`, `systeme-energie-enthalpie`, `satz-von-hess`, `alkane-alkene-mechanismen`, `halogenkohlenwasserstoffe` | `gA`, `eA` | `c12-rohstoffe-energietraeger` .. `c12-halogenkohlenwasserstoffe` |
| 5 | `aromaten-benzol-mesomerie`, `induktive-mesomere-effekte`, `elektrophile-aromatische-substitution`, `nukleophile-substitution-aromaten` | `eA` | `c12-aromaten-benzol-mesomerie` .. `c12-nukleophile-substitution-aromaten` |
| 6 | `reaktionsgeschwindigkeit-diagramme`, `stosstheorie-reaktionsbedingungen`, `katalyse-abgaskatalysator` | `gA`, `eA` | `c12-reaktionsgeschwindigkeit-diagramme` .. `c12-katalyse-abgaskatalysator` |
| 7 | `dynamisches-gleichgewicht`, `prinzip-le-chatelier`, `massenwirkungsgesetz-kc`, `haber-bosch-ozeane` | `gA`, `eA` | `c12-dynamisches-gleichgewicht` .. `c12-haber-bosch-ozeane` |
| 7 | `loeslichkeitsprodukt-kl` | `eA` | `c12-loeslichkeitsprodukt-kl` |
| 8 | `galvanische-zelle-arbeit`, `spannungsreihe-standardpotential`, `primaerzellen-brennstoffzelle`, `entropie-gibbs-qualitativ`, `kopplung-elektrolyse-akkus` | `gA`, `eA` | `c12-galvanische-zelle-arbeit`, `c12-spannungsreihe-standardpotential`, `c12-primaerzellen-brennstoffzelle`, `c12-entropie-gibbs-qualitativ`, `c12-kopplung-elektrolyse-akkus` |
| 8 | `nernst-konzentrationszelle`, `gibbs-helmholtz-quantitativ` | `eA` | `c12-nernst-konzentrationszelle`, `c12-gibbs-helmholtz-quantitativ` |

## 3. Altbestandsabgleich (`replaces-de-by.json`)

Status: **`approved`** (`"approved": "2026-12-10"` durch Thomas im Chat zu `zam-os/zam-academy#319`). Gemäß `AGENTS.md` §6 übernimmt `chemie-gymnasium-12/cell.json` direkt bei Erstveröffentlichung die fünf freigegebenen Kategorie-A-Ersetzungen (`replaces`); keine Alt-Karte wird stillgelegt (keine `retired_items`). Die vier byte-genauen Snapshot-Dateien aus `zam-os/zam` (Commit `215ee0dc470436bc38286b52fad5e5f8630db8d4`) liegen unter [`chemie-gymnasium-12/tests/fixtures/`](../chemie-gymnasium-12/tests/fixtures/), geprüft durch [`chemie-gymnasium-12/scripts/validate-migration.mjs`](../chemie-gymnasium-12/scripts/validate-migration.mjs) (`cellChecks: ["validate-migration"]` in `scripts/package-ci.json`).

### Abgegrenzte Nachbarklassen-Zellen

1. `de-by:gymnasium-12-chemie-chemisches-gleichgewicht-massenwirkungsgesetz-le-chatelier` (4 Karten) → im LehrplanPLUS C12 LB 7.
2. `de-by:gymnasium-12-chemie-elektrochemie-galvanische-zelle-nernst-gleichung-elektrolyse` (4 Karten) → im LehrplanPLUS C12 LB 8.
3. `de-by:gymnasium-12-chemie-saeure-base-gleichgewichte-ph-wert-titration-puffer` (4 Karten) → entstammt dem alten G8-Lehrplan Q12; im G9-LehrplanPLUS liegen Brønsted-Säure-Base-Rechnungen, Titrationskurven und Puffer erst in **Chemie 13 LB 3**, daher bleiben alle 4 Karten hier Kategorie **C (`keep-active`)** zur späteren Übernahme in `chemie-gymnasium-13`.
4. `de-by:gymnasium-13-chemie-komplexchemie-ligandenfeldtheorie-chelate-haemoglobin` (4 Karten) → trägt im Namen Jgst. 13 (früheres G8), behandelt aber den Chelateffekt und EDTA-Komplexe, die im G9-LehrplanPLUS in **Chemie 12 (`eA`) LB 2.3 und LB 3** liegen (die beiden Kristallfeldtheorie-Karten `J01`/`J02` sowie mehrteilige `J04` bleiben Kategorie **C (`keep-active`)**, während `J03` für den Chelateffekt als Kategorie **A** am 2026-12-10 freigegeben wurde).
5. `de-by:gymnasium-13-chemie-farbstoffe-mesomerie-chromophore-azofarbstoffe-spektroskopie` → nicht aufgenommen; Farbstoffe, Chromophore und Farbigkeit verbleiben vollständig in **Chemie 13 LB 2**.

### Zuordnungs-Tabelle (16 Altkarten: 5 A / 0 B / 11 C)

| Altzelle | Alte Item-ID | Kategorie | Aktion | Nachfolger (`academy_slug`) | Kurzbegründung |
| --- | --- | --- | --- | --- | --- |
| Gleichgewicht (`GC5`) | `01K8GC50000000000000000J01` | **A** | `replace` | `c12g-dynamisches-gleichgewicht` | Identischer Einzelabruf zu Merkmalen des dynamischen Gleichgewichts (`v_hin = v_rück`, konstante Konzentrationen). |
| Gleichgewicht (`GC5`) | `01K8GC50000000000000000J02` | C | `keep-active` | — | Mehrteilige MWG-Syntheseaufgabe (vier Teilbereiche pro Prompt). |
| Gleichgewicht (`GC5`) | `01K8GC50000000000000000J03` | **A** | `replace` | `c12g-le-chatelier-temperatur` | Identischer Einzelabruf zu Temperaturerhöhung bei exothermer Reaktion nach Le Chatelier. |
| Gleichgewicht (`GC5`) | `01K8GC50000000000000000J04` | C | `keep-active` | — | Mehrteilige Haber-Bosch-Syntheseaufgabe. |
| Säure-Base (`GC6`) | `01K8GC60000000000000000J01`–`J04` | C | `keep-active` | — | Thema liegt im LehrplanPLUS vollständig in Chemie 13 LB 3 (nicht C12). |
| Elektrochemie (`GC7`) | `01K8GC70000000000000000J01` | **A** | `replace` | `c12g-galvanische-zelle-anode` | Identischer Einzelabruf zu Oxidation = Anode (Minuspol im galvanischen Element). |
| Elektrochemie (`GC7`) | `01K8GC70000000000000000J02` | C | `keep-active` | — | Mehrteilige Daniell- und Nernst-Syntheseaufgabe. |
| Elektrochemie (`GC7`) | `01K8GC70000000000000000J03` | **A** | `replace` | `c12g-li-ionen-interkalation` | Identischer Einzelabruf zur reversiblen Interkalation in Lithium-Ionen-Akkus. |
| Elektrochemie (`GC7`) | `01K8GC70000000000000000J04` | C | `keep-active` | — | Mehrteilige Elektrolyse-/Faraday-/Akku-Syntheseaufgabe. |
| Komplexchemie (`GD6`) | `01K8GD60000000000000000J01` | C | `keep-active` | — | Oktaedrische Kristallfeldaufspaltung (`t2g`/`eg`) gehört nicht zum LehrplanPLUS C12. |
| Komplexchemie (`GD6`) | `01K8GD60000000000000000J02` | C | `keep-active` | — | Mehrteilige Ligandenfeld-/Spektrochemische-Reihe-Syntheseaufgabe. |
| Komplexchemie (`GD6`) | `01K8GD60000000000000000J03` | **A** | `replace` | `c12g-chelateffekt-entropie` | Identischer Einzelabruf zum Entropiegewinn (`ΔS > 0`) bei Chelatkomplexen (`eA` C12 LB 2.3; freigegeben am 2026-12-10). |
| Komplexchemie (`GD6`) | `01K8GD60000000000000000J04` | C | `keep-active` | — | Mehrteilige Chelat-/EDTA-/Hämoglobin-Syntheseaufgabe. |

Die Track-Bindung erfolgt wie in `physik-gymnasium-12` im `curricula`-Eintrag der Atome: `32` gemeinsame Atome tragen kein `track`-Feld (`96` Karten), `12` `eA`-spezifische Atome tragen `"track": "eA"` (`36` Karten).
