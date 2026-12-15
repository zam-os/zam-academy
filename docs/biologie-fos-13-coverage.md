# Curriculum coverage and legacy inventory: Biologie 13 Fachoberschule (ABU, GH, S)

## Curriculum basis and snapshots

- **Source URLs** (alle gültig ab Schuljahr 2019/20, geprüft am `2026-12-14`):
  - **ABU** (Agrarwirtschaft, Bio- und Umwelttechnologie): `https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/biologie/abu`
    - Snapshot: [`biologie-fos-13/tests/fixtures/curriculum-abu.html.gz`](../biologie-fos-13/tests/fixtures/curriculum-abu.html.gz)
    - SHA-256: `4725ca314c42bb703e2d494ec83e9d46f6db178662ef653a75237b1c9fb8a5bc`
  - **GH** (Gesundheit): `https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/biologie/g`
    - Snapshot: [`biologie-fos-13/tests/fixtures/curriculum-gh.html.gz`](../biologie-fos-13/tests/fixtures/curriculum-gh.html.gz)
    - SHA-256: `df9b0f290abc63c9f18e8b6d42a04b558e57c52bacf0fe783993a44abccf8501`
  - **S** (Sozialwesen): `https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/biologie/s`
    - Snapshot: [`biologie-fos-13/tests/fixtures/curriculum-s.html.gz`](../biologie-fos-13/tests/fixtures/curriculum-s.html.gz)
    - SHA-256: `c8f6ac1774b52d3ecf55920b085fa187a324a247e8a7a2595203b21f602e0fae`
- **Scope note:** Biologie wird in Jahrgangsstufe 13 der Fachoberschule in Bayern in den drei Ausbildungsrichtungen **ABU**, **GH** und **S** mit jeweils eigenem Fachlehrplan unterrichtet. Das erweiternde Wahlpflichtfach „Aspekte der Biologie 12 oder 13“ (G, T, W, IW) ist ein gesondertes Wahlpflichtangebot und nicht Gegenstand dieses Pakets. Lernbereich 1 begleitet in allen drei Ausbildungsrichtungen das gesamte Schuljahr ohne eigenen Stundenrichtwert.
- **Verbatim check:** `node scripts/check-curriculum.mjs` in `biologie-fos-13/` verifiziert alle **101 Kompetenzerwartungen** verbatim gegen die drei entpackten HTML-Snapshots (`ABU: 47`, `GH: 28`, `S: 26`, `0 not found`; alle drei SHA-256 stimmen überein). Alle 41 Lektionen sind in `coverage.json` auf Lehrplankompetenzen abgebildet (`0` `optional_lessons`).

## Delimitation from neighbouring grades

- **FOS 11 Biologie (ABU)** (`biologie-fos-11`): Grundlagen von Cytologie, Membrantransport, Mikrobiologie, Biomolekülen, Cytogenetik und Basis-Immunologie werden in FOS 13 vorausgesetzt und dort, wo sie vertieft werden (z. B. Biomembran beim Ruhepotenzial, DNA bei Gentechnik/PCR), ausdrücklich als Wiederholung eingeordnet.
- **FOS 12 Biologie (ABU, GH, S)**: Stoffwechselphysiologie (lichtabhängige/-unabhängige Fotosynthesereaktionen, Zellatmung, Enzymatik) und klassische/molekulare Grundgenetik (Proteinbiosynthese, Mendel, Stammbaumanalyse) bleiben in FOS 12; FOS 13 baut darauf auf (Angewandte Genetik, Epigenetik, Neuro-/Muskel-/Hormonphysiologie, Evolution vertieft, Angewandte Ökologie, Immunologie in S).

## Coverage matrix by track and stage

| Stage | Titel | Zweige & LB-Zuordnung | Lektionen | Live-Modelle |
| --- | --- | --- | --- | --- |
| 1 | Denk- und Arbeitsweisen | B13 LB 1 (ABU, GH, S) | 3 | 1 (`versuchsdesign`) |
| 2 | Neuro- und Muskelphysiologie | B13 LB 2 (ABU, GH) · LB 3 (S) | 10 | 7 (`ruhepotenzial`, `aktionspotenzial`, `erregungsleitung`, `synapse`, `muskelkontraktion`, `auge_kontrast`, `sehschaerfe`) |
| 3 | Hormonsystem und Stress | B13 LB 2 (ABU, GH) | 4 | 2 (`blutzucker`, `zyklus`) |
| 4 | Evolution | B13 LB 3 (ABU) · LB 2 (S) | 7 | 2 (`artbildung`, `hardy_weinberg`) |
| 5 | Angewandte Genetik | B13 LB 4 (ABU) | 5 | 2 (`pcr_gel`, `epigenetik`) |
| 6 | Immunologie | B13 LB 4 (S) | 3 | 3 (`antibiotika`, `agglutination`, `impfschutz`) |
| 7 | Ökologie und angewandte Ökologie | B13 LB 5 (ABU) · LB 3 (GH) | 9 | 5 (`fotosynthese_oeko`, `population_oeko`, `ellenberg_wald`, `ozon_immission`, `gewaesser_bsb5`) |
| **Gesamt** | **ABU: 31 · GH: 23 · S: 18 Lektionen** | **101 Kompetenzen (87 `implemented`, 14 `supported`)** | **41** | **22 Live-Modelle, 41 Entdeckerbilder, 123 ZAM-Karten** |

**`supported` rows (14):**
- **ABU (5):** LB 1 (freie Quellenrecherche/Präsentation, reale selbst geplante Experimente/Plenum, betriebliche fpA-Reflexion), LB 5 (experimentelle Bestimmung physikalischer/chemischer Gewässerparameter im Labor/Freiland, reales Aufsammeln/Bestimmen lebender Fließgewässerorganismen).
- **GH (7):** LB 1 (reale selbst geplante Experimente, praktische Gewebe-/Organuntersuchungen, freie Präsentation), LB 2 (reale Präparation eines Schweineauges), LB 3 (reale Fotosynthese-Schülerexperimente, gedruckte Heilpflanzen-Bestimmungsliteratur & Unterrichtsgang zu Fundorten).
- **S (2):** LB 1 (freie Fachliteraturrecherche/Präsentation, reale selbst geplante Labor-Experimente).

## Verified external sources (all checked live on 2026-12-14)

| Source key | URL | Observed HTML `<title>` |
| --- | --- | --- |
| `lehrplan-abu` | `https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/biologie/abu` | `LehrplanPLUS - Fachoberschule - 13 - Biologie - Fachlehrpläne` |
| `lehrplan-gh` | `https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/biologie/g` | `LehrplanPLUS - Fachoberschule - 13 - Biologie - Fachlehrpläne` |
| `lehrplan-s` | `https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/biologie/s` | `LehrplanPLUS - Fachoberschule - 13 - Biologie - Fachlehrpläne` |
| `fachprofil` | `https://www.lehrplanplus.bayern.de/fachprofil/fos/biologie` | `LehrplanPLUS - Fachoberschule - Biologie - Fachprofile` |
| `dasgehirn` | `https://www.dasgehirn.info/` | `Das Gehirn – der Kosmos im Kopf` |
| `drugcom` | `https://www.drugcom.de/` | `drugcom.de: Drogen und Sucht – Infos, Tests und Beratung` |
| `auge` | `https://www.gesundheitsinformation.de/wie-funktioniert-das-auge.html` | `Wie funktioniert das Auge? \| Gesundheitsinformation.de` |
| `schilddruese` | `https://www.gesundheitsinformation.de/wie-funktioniert-die-schilddruese.html` | `Wie funktioniert die Schilddrüse? \| Gesundheitsinformation.de` |
| `diabinfo` | `https://www.diabinfo.de/` | `diabinfo - Das Diabetesinformationsportal` |
| `familienplanung` | `https://www.familienplanung.de/` | `Startseite - familienplanung.de` |
| `hardy` | `https://de.wikipedia.org/wiki/Hardy-Weinberg-Gleichgewicht` | `Hardy-Weinberg-Gleichgewicht – Wikipedia` |
| `bvl-gentechnik` | `https://www.bvl.bund.de/DE/Arbeitsbereiche/06_Gentechnik/gentechnik_node.html` | `BVL - Gentechnik` |
| `gentg` | `https://www.gesetze-im-internet.de/gentg/` | `GenTG - nichtamtliches Inhaltsverzeichnis` |
| `gendg` | `https://www.gesetze-im-internet.de/gendg/` | `GenDG - nichtamtliches Inhaltsverzeichnis` |
| `pcr` | `https://de.wikipedia.org/wiki/Polymerase-Kettenreaktion` | `Polymerase-Kettenreaktion – Wikipedia` |
| `ethikrat` | `https://www.ethikrat.org/` | `Deutscher Ethikrat \| Deutscher Ethikrat` |
| `epigenetik` | `https://de.wikipedia.org/wiki/Epigenetik` | `Epigenetik – Wikipedia` |
| `rki-infektion` | `https://www.rki.de/DE/Themen/Infektionskrankheiten/infektionskrankheiten-node.html` | `RKI - Infektionskrankheiten` |
| `rki-antibiotika` | `https://www.rki.de/DE/Themen/Infektionskrankheiten/Antibiotikaresistenz/antibiotikaresistenz-node.html` | `RKI - Antibiotikaresistenz` |
| `rki-impfen` | `https://www.rki.de/DE/Themen/Infektionskrankheiten/Impfen/impfen-node.html` | `RKI - Impfen` |
| `pei` | `https://www.pei.de/DE/arzneimittel/impfstoffe/impfstoffe-node.html` | `Impfstoffe - Paul-Ehrlich-Institut` |
| `infektionsschutz` | `https://www.infektionsschutz.de/` | `Startseite: www.infektionsschutz.de` |
| `allergieinfo` | `https://www.allergieinformationsdienst.de/` | `Allergieinformationsdienst von Helmholtz Munich` |
| `liebesleben` | `https://www.liebesleben.de/fuer-alle/sexuell-uebertragbare-infektionen/hiv-aids/` | `HIV / Aids \| Ansteckung, Therapie & Anzeichen` |
| `lwf` | `https://www.lwf.bayern.de/` | `Bayerische Landesanstalt für Wald und Forstwirtschaft - Wald ist unser Thema` |
| `uba-ozon` | `https://www.umweltbundesamt.de/themen/klima-energie/fluorierte-treibhausgase-fckw` | `Fluorierte Treibhausgase und FCKW \| Umweltbundesamt` |
| `uba-wasser` | `https://www.umweltbundesamt.de/themen/wasser/fluesse` | `Flüsse \| Umweltbundesamt` |
| `lfu-wasser` | `https://www.lfu.bayern.de/wasser/index.htm` | `Wasser- Startseite - LfU Bayern` |
| `whg` | `https://www.gesetze-im-internet.de/whg_2009/` | `WHG - nichtamtliches Inhaltsverzeichnis` |
| `uba-boden` | `https://www.umweltbundesamt.de/themen/boden-flaeche/bodenbelastungen` | `Bodenbelastungen \| Umweltbundesamt` |
| `oekolandbau` | `https://www.oekolandbau.de/` | `Das Informationsportal rund um Öko-Landwirtschaft und Bio-Lebensmittel` |
| `lfl` | `https://www.lfl.bayern.de/` | `Bayerische Landesanstalt für Landwirtschaft - LfL` |
| `neobiota` | `https://neobiota.bfn.de/` | `Neobiota \| BFN` |
| `floraweb` | `https://www.floraweb.de/` | `FloraWeb - Willkommen bei FloraWeb` |

## Legacy ZAM `de-by` cell inventory

- Geprüft wurde der Upstream-Bestand in `zam-os/zam` (`tests/fixtures/curriculum/` via GitHub API am `2026-12-14`).
- **Befund:** In ZAM existieren **keine `de-by`-Zellen für Fachoberschule / Biologie**. Die vorhandenen Oberstufen-Biologie-`de-by`-Zellen gehören ausdrücklich zum Gymnasium (`de-by-gymnasium-12-biologie-gentechnik-crispr-cas-pcr-stammzellen-bioethik-kvt.json`, `de-by-gymnasium-12-biologie-molekulargenetik-dna-proteinbiosynthese-epigenetik-kvt.json`, `de-by-gymnasium-13-biologie-evolutionsbiologie-synthetische-theorie-artbildung-hominisation-kvt.json`, `de-by-gymnasium-13-biologie-verhaltensbiologie-oekologie-altruismus-biodiversitaet-kvt.json`) und werden bereits durch `biologie-gymnasium-12` bzw. `biologie-gymnasium-13` abgedeckt, sodass keine Altkarte doppelt gemappt werden darf.
- Analog zu `biologie-fos-11`, `chemie-fos-11` und `physik-fos-11` enthält `biologie-fos-13` daher weder `replaces-de-by.json` noch `replaces` oder `retired_items` in `cell.json`. Die Bestätigung dieser Eigenständigkeit gegenüber den Gymnasium-12/13-Zellen wird im PR bei Thomas angefragt.

## Open items before version `1.0`

- Fachliche Abnahme durch eine Biologie-Lehrkraft der Fachoberschule (ABU, GH, S); bis dahin bleibt das Paket auf Version `0.0` (`publication.json`: `status: "ready"`, `version: "0.0"`).
- Ergänzung geprüfter Erklärvideo-Links (`teacherVideo`) in einem eigenen Folgeschritt gemäß `AGENTS.md` Abschnitt 4.
