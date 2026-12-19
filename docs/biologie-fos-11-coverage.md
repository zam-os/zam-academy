# Curriculum coverage and legacy inventory: Biologie 11 Fachoberschule (ABU)

## Curriculum basis and snapshot

- **Source URL:** `https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/biologie/abu` (gültig ab Schuljahr 2017/18; inhaltsgleich mit `https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/biologie`)
- **Fetched:** `2026-12-06` (`LehrplanPLUS - Fachoberschule - 11 - Biologie - Fachlehrpläne`)
- **Snapshot file:** [`biologie-fos-11/tests/fixtures/curriculum.html.gz`](../biologie-fos-11/tests/fixtures/curriculum.html.gz)
- **SHA-256 of fetched HTML:** `89039553cbd7e957295e2a8a3c0863fb7e51e313220465ebec4dafac1b23471a` (142.527 bytes)
- **Scope note:** Biologie wird in Jahrgangsstufe 11 der Fachoberschule in Bayern ausschließlich in der Ausbildungsrichtung **Agrarwirtschaft, Bio- und Umwelttechnologie (ABU)** unterrichtet (`track: "ABU"`). Im Vergleich dazu hat die Berufsoberschule (BOS) in Jahrgangsstufe 11 keinen Biologie-Fachlehrplan (`bos/11/biologie` leitet auf die Startseite weiter).
- **Verbatim check:** `node scripts/check-curriculum.mjs` inside `biologie-fos-11/` verifies all **47 verbatim competence rows** against the decompressed HTML snapshot (`47 verbatim competence rows, 0 not found; curriculum SHA-256 matches.`). All 34 lessons map to curriculum rows (`0` `optional_lessons`).

## Delimitation from neighbouring grades

- **FOS 12 Biologie (ABU)** (`https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/biologie/abu`): Ökologie, Molekulargenetik/Genetik, Enzymatik, lichtabhängige und lichtunabhängige Reaktionen der Fotosynthese sowie Dissimilation/Ernährungsphysiologie werden bewusst für FOS 12 aufgespart (z. B. beim Praktikumsthema Fotosynthese in B11 LB 8.3 ohne Licht-/Dunkelreaktions-Chemie).
- **FOS 13 Biologie (ABU)**: Informations- und Steuerungssysteme (Neurobiologie), Evolutionstheorien vertieft, Angewandte Genetik und Angewandte Ökologie werden nicht vorweggenommen.
- **Mittelstufe / Übergang in die FOS 11:** Grundlegende Zell-, Mikroskopie- und Ernährungsbegriffe werden für Schülerinnen und Schüler aus Realschule, Wirtschaftsschule und Mittelschule (M-Zug) einheitlich aufgebaut und ausdrücklich als gemeinsame Arbeitsgrundlage für Labor- und fpA-Praxis eingeordnet.

## Lernbereich coverage matrix

| LB | Title | Curriculum hours | Lessons | Rows (`impl` / `supp`) | Lesson IDs |
| --- | --- | --- | --- | --- | --- |
| B11 LB 1 | Naturwissenschaftliche Denk- und Arbeitsweisen | begleitend | 4 | 11 (7 / 4) | `bf11-basiskonzepte-modelle`, `bf11-erkenntnisweg-grenzen`, `bf11-experiment-validitaet`, `bf11-quellen-fpa-bewerten` |
| B11 LB 2 | Grundlagen der Evolution | 6 Std. | 3 | 3 (3 / 0) | `bf11-kennzeichen-leben`, `bf11-taxonomie-stammbaum`, `bf11-evolution-artbildung` |
| B11 LB 3 | Cytologie | 12 Std. | 4 | 3 (3 / 0) | `bf11-procyte-eucyte`, `bf11-mikroskopie-organellen`, `bf11-biomembran-kompartiment`, `bf11-membrantransport-osmose` |
| B11 LB 4 | Mikrobiologie | 10 Std. | 4 | 4 (4 / 0) | `bf11-bakterien-vermehrung`, `bf11-autotroph-heterotroph`, `bf11-mikroben-wachstum-biotech`, `bf11-pilze-fortpflanzung-nutzen` |
| B11 LB 5 | Biomoleküle als Energieträger und Strukturelemente | 6 Std. | 4 | 3 (2 / 1) | `bf11-kohlenhydrate`, `bf11-lipide-phospholipide`, `bf11-proteine-strukturebenen`, `bf11-naehrwert-ernaehrung` |
| B11 LB 6 | Grundlagen der Cytogenetik | 10 Std. | 3 | 3 (3 / 0) | `bf11-dna-chromatin-chromosomen`, `bf11-zellzyklus-mitose-karyogramm`, `bf11-replikation-meselson-stahl` |
| B11 LB 7 | Immunologie | 12 Std. | 6 | 6 (6 / 0) | `bf11-viren-bakteriophage`, `bf11-infektionen-wirtschaft`, `bf11-spezifische-immunabwehr`, `bf11-immunisierung-impfschutz`, `bf11-hiv-retrovirus`, `bf11-fehlreaktionen-blutgruppen` |
| B11 LB 8 | Biologisches Praktikum | 28 Std. | 6 | 14 (3 / 11) | `bf11-prak-mikroskopieren`, `bf11-prak-mikrobiologie`, `bf11-prak-fotosynthese-elodea`, `bf11-prak-blattfarbstoffe`, `bf11-prak-umweltfaktoren`, `bf11-prak-pflanzensystematik` |
| **Gesamt** | **B11 LB 1–8** | **84 Std. + LB 1** | **34** | **47 (31 / 16)** | 102 ZAM-Karten, 16 Live-Labore, 34 Entdeckerbilder |

**`supported` rows (16):** Vier Kompetenzerwartungen in LB 1 (eigenes Durchführen/Dokumentieren von Untersuchungen, selbstständige Datenrecherche, fachpraktische Ausbildung/Exkursionsbezug), eine in LB 5 (eigenständige labortechnische Nachweisreaktionen für Nährstoffe) und elf in LB 8 (reales Mikroskopieren und Anfertigen von Frischpräparaten, steriles Überimpfen und Bebrüten, reale Chromatografie/Extraktion, Felduntersuchungen an Gewässer-/Bodenproben sowie Arbeit mit realen Bestimmungsbüchern). Für alle `supported`-Reihen bereitet die App Auswertung, Versuchsplanung, Fehleranalyse, Protokollierung und Sicherheitsregeln vor; das praktische Arbeiten verbleibt im Labor bzw. in der fpA. LB 8 deckt sowohl die verpflichtenden Teilbereiche 8.1, 8.3 und 8.5 als auch beide Wahlbereiche 8.2 (Mikrobiologisches Praktikum) und 8.4 (Pflanzenfarbstoffe) ab.

## Verified external sources (all checked live on 2026-12-06)

| Source key | URL | Observed HTML `<title>` |
| --- | --- | --- |
| `lehrplan` | `https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/biologie/abu` | `LehrplanPLUS - Fachoberschule - 11 - Biologie - Fachlehrpläne` |
| `fachprofil` | `https://www.lehrplanplus.bayern.de/fachprofil/fos/biologie` | `LehrplanPLUS - Fachoberschule - Biologie - Fachprofile` |
| `fos12` | `https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/biologie/abu` | `LehrplanPLUS - Fachoberschule - 12 - Biologie - Fachlehrpläne` |
| `infektionsschutz` | `https://www.infektionsschutz.de/` | `Startseite: www.infektionsschutz.de` |
| `pei` | `https://www.pei.de/DE/arzneimittel/impfstoffe/impfstoffe-node.html` | `Impfstoffe - Paul-Ehrlich-Institut` |
| `liebesleben` | `https://www.liebesleben.de/fuer-alle/sexuell-uebertragbare-infektionen/hiv-aids/` | `HIV / Aids \| Ansteckung, Therapie & Anzeichen` |
| `blutspenden` | `https://www.blutspenden.de/rund-ums-blut/blutgruppen/` | `Alles über die Blutgruppen \| BZgA Blutspende - BIÖG Blutspende` |
| `allergieinfo` | `https://www.allergieinformationsdienst.de/` | `Allergieinformationsdienst von Helmholtz Munich` |
| `dge` | `https://www.dge.de/gesunde-ernaehrung/` | `Gesunde Ernährung \| DGE` |
| `bfr` | `https://www.bfr.bund.de/lebensmittel-und-futtermittelsicherheit/bewertung-mikrobieller-risiken-von-lebensmitteln/` | `Bewertung mikrobieller Risiken von Lebensmitteln - BfR` |
| `fnr` | `https://biogas.fnr.de/` | `Themenportal Biogas: biogas.fnr.de` |
| `lfl` | `https://www.lfl.bayern.de/ips/` | `Institut für Pflanzenschutz - LfL` |
| `floraweb` | `https://www.floraweb.de/` | `FloraWeb - Willkommen bei FloraWeb` |
| `uba-wasser` | `https://www.umweltbundesamt.de/themen/wasser/fluesse` | `Flüsse \| Umweltbundesamt` |
| `uba-boden` | `https://www.umweltbundesamt.de/themen/boden-flaeche` | `Boden \| Fläche \| Umweltbundesamt` |
| `meselson` | `https://de.wikipedia.org/wiki/Meselson-Stahl-Versuch` | `Meselson-Stahl-Versuch – Wikipedia` |

## Legacy ZAM `de-by` cell inventory

- Geprüft wurden sämtliche vorhandenen `de-by`-Fixtures im Repository (`git ls-files '*/tests/fixtures/de-by-*.json'`, 209 Dateien) sowie der Upstream-Bestand in `zam-os/zam` (`tests/fixtures/curriculum/` und `src/kernel/library/bundled-cells.ts`).
- **Befund:** In ZAM existieren **keine `de-by`-Zellen für Fachoberschule / Biologie**. Sämtliche Biologie-`de-by`-Zellen gehören zur Realschule oder zum Gymnasium (`biologie-realschule-*` und `biologie-gymnasium-5`..`11` decken die Zellen für Realschule und Gymnasium 5–11 ab; die Gymnasium-12/13-Biologiezellen zu Molekulargenetik, Gentechnik, Evolutionsbiologie und Verhaltensbiologie sind im Upstream noch offen und nicht Bestandteil dieses Mappings).
- Daher enthält `biologie-fos-11` weder eine `replaces-de-by.json` noch ein `validate-migration.mjs`; `cell.json` deklariert weder `replaces` noch `retired_items` (analog zu `physik-fos-11`).
- **Entscheidung von Thomas (2026-12-06):** „Genehmigung für die Eigenständigkeit erteilt.“ (erteilt im Chat zur PR-Freigabe) — `biologie-fos-11` bleibt eigenständig ohne Anspruch auf angrenzende `de-by`-Gymnasiums-Zellen (insbesondere `B11 LB 2` vs. Gymnasium 13 Evolutionsbiologie, `B11 LB 6` vs. Gymnasium 12 Molekulargenetik sowie Cytologie/Immunologie).

## Open items before version `1.0`

- Fachliche Abnahme durch eine Biologie-Lehrkraft der Fachoberschule (ABU), solange bleibt das Paket auf Version `0.0` (`publication.json`: `status: "ready"`, `version: "0.0"`).
- Ergänzung geprüfter Erklärvideo-Links (`teacherVideo`) in einem eigenen Folgeschritt gemäß `AGENTS.md` Abschnitt 4.
