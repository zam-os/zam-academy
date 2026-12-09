# Physik 12 Gymnasium – Lehrplanabgleich & Bestandszuordnung

Stand des Abgleichs: **9. Dezember 2026**.

## 1. Abgedeckte Fachlehrpläne (LehrplanPLUS Bayern)

Dieses Paket deckt beide offiziellen Fachlehrpläne der 12. Jahrgangsstufe am bayerischen Gymnasium ab (ausgenommen bleibt die Lehrplanalternative Biophysik; Quanten-, Atom-, Kern- und Astrophysik folgen in Jahrgangsstufe 13):

| Anforderungsniveau | Offizielle URL | Abrufdatum | SHA-256 | KEs | Lektionen |
| --- | --- | --- | --- | --- | --- |
| Grundlegendes Anforderungsniveau (`gA`) | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/physik/grundlegend` | 2026-12-08 | `c99bd1a7057bb4f30b2a9200c6c048c5ea4d71ee0e8ed646ce3a7bc30f7a035c` | 20 (LB 1: 9, LB 2: 5, LB 3: 6) | 21 gemeinsame |
| Erhöhtes Anforderungsniveau (`eA`) | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/physik/erhoeht` | 2026-12-08 | `1f049c03db30c733b83e4030c04db555c4ca626eaf3a3df56c9ec34e2a1dd315` | 44 (LB 1: 11, LB 2: 9, LB 3: 14, LB 4: 10) | 42 gesamt (21 + 21) |

Die wortgleiche Prüfung aller 64 Kompetenzerwartungen gegen die direkt abgerufenen HTML-Seiten (ohne Archivkopie, mit Normalisierung von Leerraum und Bewahrung von geschützten Bindestrichen U+2011) ergibt **`64 rows, 0 not found`**, mit vollständiger Abdeckung aller **42 Lektionen** (`42/42`) in [`physik-gymnasium-12/coverage.json`](../physik-gymnasium-12/coverage.json). Kompetenzerwartungen mit obligaten Schülerexperimenten im Labor, eigenständiger Recherche oder Präsentationen tragen den Status `"supported"` und verweisen auf das integrierte Versuchsnotizbuch bzw. den Unterricht.

## 2. Lektionsübersicht (42 Lektionen, 42 Modelle, 38 Rechen-Generatoren, 126 ZAM-Karten)

| LB | Lektion (`id`) | Titel | Niveaus | Modell | Rechnen | ZAM-Atom (`slug`) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `ef-feldbegriff` | Elektrisches und magnetisches Feld | `gA`, `eA` | `efield` | `efield` | `ph12-ef-feldbegriff` |
| 1 | `ef-superposition` | Superposition von Feldern | `gA`, `eA` | `superpos` | — | `ph12-ef-superposition` |
| 1 | `ef-coulomb` | Coulomb-Gesetz und Regression | `eA` | `coulomb` | `coulomb` | `ph12-ef-coulomb` |
| 1 | `ef-kondensator` | Plattenkondensator, Kapazität und Feldenergie | `gA`, `eA` | `capacitor` | `capacitor` | `ph12-ef-kondensator` |
| 1 | `ef-materie` | Elektrische Felder in Materie (Dielektrikum) | `eA` | `dielectric` | `dielectric` | `ph12-ef-materie` |
| 1 | `ef-rc-entladung` | Auf- und Entladung am RC-Glied | `gA`, `eA` | `rc` | `rc` | `ph12-ef-rc-entladung` |
| 1 | `ef-rc-dgl` | Differentialgleichung des Kondensators | `eA` | `rcdgl` | `rcdgl` | `ph12-ef-rc-dgl` |
| 1 | `ef-potential` | Potential, Spannung und Feldanalogien | `gA`, `eA` | `potential` | `potential` | `ph12-ef-potential` |
| 1 | `ef-teilchen-laengs` | Geladene Teilchen im Längsfeld und Relativität | `gA`, `eA` | `relparticle` | `relparticle` | `ph12-ef-teilchen-laengs` |
| 1 | `ef-querfeld` | Geladene Teilchen im elektrischen Querfeld | `eA` | `deflection` | `deflection` | `ph12-ef-querfeld` |
| 1 | `ef-magnetfeld` | Magnetische Flussdichte und Materie in der Spule | `gA`, `eA` | `solenoid` | `solenoid` | `ph12-ef-magnetfeld` |
| 1 | `ef-lorentzkraft` | Lorentzkraft und Kreisbahnen | `gA`, `eA` | `lorentz` | `lorentz` | `ph12-ef-lorentzkraft` |
| 1 | `ef-wien-massenspektrometer` | Wien-Filter und Massenspektrometer | `gA`, `eA` | `massspec` | `massspec` | `ph12-ef-wien-massenspektrometer` |
| 1 | `ef-hall-beschleuniger` | Hall-Effekt, Hall-Sonde und Beschleuniger | `gA`, `eA` | `hall` | `hall` | `ph12-ef-hall-beschleuniger` |
| 2 | `in-induktionsgesetz` | Magnetischer Fluss und Induktionsgesetz | `gA`, `eA` | `induction` | `induction` | `ph12-in-induktionsgesetz` |
| 2 | `in-wechselspannung` | Erzeugung sinusförmiger Wechselspannung | `gA`, `eA` | `generator` | `generator` | `ph12-in-wechselspannung` |
| 2 | `in-selbstinduktion` | Selbstinduktion, L und Energie der Spule | `gA`, `eA` | `selfind` | `selfind` | `ph12-in-selbstinduktion` |
| 2 | `in-rl-dgl` | Ein- und Ausschaltvorgänge bei L und R | `eA` | `rldgl` | `rldgl` | `ph12-in-rl-dgl` |
| 2 | `in-anwendungen` | Technische Induktionsanwendungen | `gA`, `eA` | `eddybrake` | — | `ph12-in-anwendungen` |
| 2 | `in-schwingkreis` | Freier elektromagnetischer Schwingkreis | `gA`, `eA` | `lc` | `lc` | `ph12-in-schwingkreis` |
| 2 | `in-schwingkreis-dgl` | DGL und Analogie zum Federpendel | `eA` | `lcanalogy` | `lcanalogy` | `ph12-in-schwingkreis-dgl` |
| 2 | `in-daempfung` | Gedämpfte Schwingung | `eA` | `damped` | `damped` | `ph12-in-daempfung` |
| 2 | `in-resonanz` | Erzwungene Schwingung und Resonanz | `eA` | `resonance` | `resonance` | `ph12-in-resonanz` |
| 2 | `in-zeiger` | Zeigerdiagramm am Ohm’schen Widerstand | `eA` | `phasor` | `phasor` | `ph12-in-zeiger` |
| 2 | `in-wechselstrom-bauteile` | Kondensator, Spule und Filter im Wechselstromkreis | `eA` | `acfilter` | `acfilter` | `ph12-in-wechselstrom-bauteile` |
| 3 | `em-dipol-nahfeld` | Hertzscher Dipol und Nahfeld | `eA` | `dipole` | `dipole` | `ph12-em-dipol-nahfeld` |
| 3 | `em-maxwell` | Maxwellgleichungen und Ablösung der Welle | `eA` | `maxwell` | — | `ph12-em-maxwell` |
| 3 | `em-fernfeld-polarisation` | Fernfeld des Dipols und Polarisation | `gA`, `eA` | `polarization` | `polarization` | `ph12-em-fernfeld-polarisation` |
| 3 | `em-wellengleichung` | Ebene elektromagnetische Welle | `eA` | `emwave` | `emwave` | `ph12-em-wellengleichung` |
| 3 | `em-interferenz-stehend` | Doppelspalt und stehende Welle | `gA`, `eA` | `doubleslit` | `doubleslit` | `ph12-em-interferenz-stehend` |
| 3 | `em-zeiger-kohaerenz` | Zeigeraddition und Kohärenzbedingungen | `eA` | `wavephasor` | `wavephasor` | `ph12-em-zeiger-kohaerenz` |
| 3 | `em-gitter-led` | Optisches Gitter, LED-Spektren und Messunsicherheit | `gA`, `eA` | `grating` | `grating` | `ph12-em-gitter-led` |
| 3 | `em-mehrfachspalt` | Vom Mehrfachspalt zum Gitter | `eA` | `multislit` | `multislit` | `ph12-em-mehrfachspalt` |
| 3 | `em-einfachspalt` | Beugung am Einfachspalt im Zeigermodell | `eA` | `singleslit` | `singleslit` | `ph12-em-einfachspalt` |
| 3 | `em-bragg` | Bragg-Reflexion und Strukturanalyse | `eA` | `bragg` | `bragg` | `ph12-em-bragg` |
| 3 | `em-roentgen` | Röntgenbremsstrahlung und medizinische Anwendung | `gA`, `eA` | `xray` | `xray` | `ph12-em-roentgen` |
| 3 | `em-spektrum` | Universalität des elektromagnetischen Spektrums | `gA`, `eA` | `spectrum` | `spectrum` | `ph12-em-spektrum` |
| 3 | `em-alltag-bewerten` | Elektromagnetische Wellen im Alltag bewerten | `gA`, `eA` | `emutility` | — | `ph12-em-alltag-bewerten` |
| 4 | `ex-felder-messung` | Experimentelle Feldauswertung und Regression | `eA` | `rcregress` | `rcregress` | `ph12-ex-felder-messung` |
| 4 | `ex-teilchen-spule` | Magnetfeldstruktur und Spulenvermessung | `eA` | `helmholtz` | `helmholtz` | `ph12-ex-teilchen-spule` |
| 4 | `ex-schwingung-ac` | Digitale Messwerterfassung und Wechselstrom | `eA` | `daq` | `daq` | `ph12-ex-schwingung-ac` |
| 4 | `ex-interferenz-fehler` | Strukturgrößen per Interferenz und Messunsicherheit | `eA` | `structure` | `structure` | `ph12-ex-interferenz-fehler` |

## 3. Bestandsabgleich alter ZAM-Karten (`replaces-de-by.json`)

Status: **`approved`** (`"approved": "2026-12-09"` durch Thomas zu `#317`; die drei A-Ersetzungen sind in `cell.json` aktiviert, `retired_items` bleibt leer). Referenz-Commit aus `zam-os/zam`: `ea825d1c1147fcc5f37de5817c2d6a7c05e2f7ed`. Prüfung im CI über [`physik-gymnasium-12/scripts/validate-migration.mjs`](../physik-gymnasium-12/scripts/validate-migration.mjs).

Durch die Umstellung vom achtjährigen auf das neunjährige Gymnasium (G8 → G9 / LehrplanPLUS) verschoben sich Themen zwischen den Jahrgangsstufen:

1. **Drei ältere `de-by:gymnasium-11-physik-*`-Zellen (12 Fragen)**: Diese Themen (elektrisches Feld/Kondensator, Magnetfeld/Lorentzkraft/Wien-Filter, Induktion/Schwingkreis) liegen im LehrplanPLUS G9 nun in **Physik 12**; in `physik-gymnasium-11/replaces-de-by.json` wurden alle 12 Karten mit Kategorie C (`keep-active`) beibehalten. Hier ersetzt `cell.json` gemäß Freigabe die 3 deckungsgleichen Einzelfragen (`01K8GB60000000000000000J01` → `ph12-lenzsche-regel`, `01K8GB50000000000000000J01` → `ph12-lorentzkraft-keine-arbeit`, `01K8GB50000000000000000J03` → `ph12-wien-filter-bedingung`, Kategorie **A**). Die übrigen 9 Karten bleiben **C (`keep-active`)**: darunter `01K8GB40000000000000000J01` (fragt nach `W_el` bei konstantem `Q` und doppeltem `d`, während `ph12-kondensator-ziehen` als mehrteilige `tier2_synthesis` aufgebaut ist) und `01K8GB60000000000000000J03` (fragt nach Periodendauer `T`, während `ph12-thomson-gleichung` nach `f₀` fragt) sowie Millikan und die mehrteiligen `tier2_synthesis`-Prompts.
2. **Zwei ältere `de-by:gymnasium-12-physik-*`-Zellen (8 Fragen)**: Quantenphysik (Photoeffekt, De Broglie, Heisenberg) sowie Bohr’sches Atommodell und Kernspaltung gehören im LehrplanPLUS G9 erst in **Physik 13** und werden daher vollständig mit Kategorie **C (`keep-active`)** unverändert weitergeführt.

Gesamtbilanz: **3 A / 0 B / 17 C** über alle 20 Bestandsfragen in 5 Snapshot-Dateien unter [`physik-gymnasium-12/tests/fixtures/`](../physik-gymnasium-12/tests/fixtures/).

Die Track-Bindung sitzt wie in `physik-gymnasium-11` im `curricula`-Eintrag der Atome in `cell.json`: `21` gemeinsame Atome ohne Trackbindung (`63` Karten) und `21` `eA`-spezifische Atome mit `"track": "eA"` (`63` Karten); die einzelnen `practice_items` tragen kein eigenes `track`-Feld.
