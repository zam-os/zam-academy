# Physik 13 Gymnasium – Lehrplanabgleich und Bestandszuordnung

Stand des Abgleichs: **12. Dezember 2026**.

## 1. Abgedeckte Fachlehrpläne (LehrplanPLUS Bayern)

Das Paket deckt beide Fachlehrpläne der 13. Jahrgangsstufe am bayerischen Gymnasium ab. Nicht enthalten ist die **Lehrplanalternative Astrophysik**, die der Fachlehrplan als Alternative nennt.

| Anforderungsniveau | Offizielle URL | Abrufdatum | SHA-256 | KEs | Lektionen |
| --- | --- | --- | --- | --- | --- |
| Grundlegend (`gA`) | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/physik/grundlegend` | 2026-12-12 | `b1990ab99bde6a2d738eb1f78ddd9dfb28d3d9655e2ad8f6ca05735fccc9ceae` | 24 (LB 1: 8, LB 2: 6, LB 3: 2, LB 4: 8) | 29 (28 gemeinsam, 1 nur gA) |
| Erhöht (`eA`) | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/physik/erhoeht` | 2026-12-12 | `d1c40fcc22e8ac0e6656419ad3cae0ec4809b348647edf7bda9e20efbc95a526` | 38 (LB 1: 12, LB 2: 6, LB 3: 3, LB 4: 10, LB 5: 7) | 49 (28 gemeinsam, 21 nur eA) |

Die Seiten wurden direkt von `lehrplanplus.bayern.de` mit Browser-User-Agent geladen (keine Archivkopie). Die Kompetenzerwartungen wurden per Skript aus der Seite übernommen und danach wortgleich gegen den whitespace-normalisierten Seitentext gesucht: **62 rows, 0 not found** (geschützte Bindestriche U+2011 bleiben erhalten). Jede der 50 Lektionen ist mindestens einer Kompetenzerwartung zugeordnet, jede Kompetenzerwartung mindestens einer Lektion ihres Niveaus (`tests/curriculum.test.ts`). 14 Zeilen tragen den Status `supported`: Schülerexperimente des LB 5, eigene Recherche, Präsentation und Diskussion finden im Unterricht statt; die App liefert Fachinhalt, Modell, Planung und Auswertung.

Wiederholt und vorausgesetzt werden Inhalte aus Physik 10 (Zerfallsgleichungen, Halbwertszeit, Äquivalenz von Masse und Energie), Physik 11 (Relativitätstheorie, nur E² = (pc)² + (m₀c²)²) und Physik 12 (Wellen, Interferenz, Bragg-Bedingung, Röntgenröhre).

## 2. Lektionsübersicht (50 Lektionen, 50 Modelle, 46 Rechengeneratoren, 150 ZAM-Karten)

| LB | Lektion (`id`) | Titel | Niveaus | Modell | Rechnen | ZAM-Atom |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `qo-elektronenbeugung` | Elektronenbeugungsröhre: Elektronen zeigen Interferenz | `gA`, `eA` | `ebeam` | — | `ph13-qo-elektronenbeugung` |
| 1 | `qo-de-broglie` | De-Broglie-Beziehung: Impuls und Wellenlänge | `gA`, `eA` | `dbfit` | `dbfit` | `ph13-qo-de-broglie` |
| 1 | `qo-doppelspalt-elektron` | Doppelspalt mit einzelnen Elektronen | `gA`, `eA` | `qslit` | `qslit` | `ph13-qo-doppelspalt-elektron` |
| 1 | `qo-photon` | Das Photon als Quantenobjekt | `gA`, `eA` | `photonslit` | `photonslit` | `ph13-qo-photon` |
| 1 | `qo-photonenimpuls` | Energie und Impuls des Photons | `gA`, `eA` | `photonmomentum` | `photonmomentum` | `ph13-qo-photonenimpuls` |
| 1 | `qo-roentgen-h` | Röntgenbremsspektrum: h aus der Grenzfrequenz | `gA` | `bremsspektrum` | `bremsspektrum` | `ph13-qo-roentgen-h` |
| 1 | `qo-mach-zehnder` | Einzelne Photonen im Mach-Zehnder-Interferometer | `eA` | `mzi` | `mzi` | `ph13-qo-mach-zehnder` |
| 1 | `qo-photoeffekt` | Photoeffekt und Lichtquantenhypothese | `eA` | `photoeffect` | `photoeffect` | `ph13-qo-photoeffekt` |
| 1 | `qw-wellenfunktion` | Wellenfunktion, Superposition und Wahrscheinlichkeit | `gA`, `eA` | `psi` | `psi` | `ph13-qw-wellenfunktion` |
| 1 | `qw-komplementaritaet` | Komplementarität: Weginformation oder Interferenz | `gA`, `eA` | `whichpath` | `whichpath` | `ph13-qw-komplementaritaet` |
| 1 | `qw-messprozess` | Der quantenphysikalische Messprozess | `gA`, `eA` | `measurement` | `measurement` | `ph13-qw-messprozess` |
| 1 | `qw-nichtlokalitaet` | Nicht-Lokalität und verzögerte Entscheidung | `gA`, `eA` | `entangled` | `entangled` | `ph13-qw-nichtlokalitaet` |
| 1 | `qw-unbestimmtheit` | Wellenpakete und Heisenberg’sche Unbestimmtheitsrelation | `eA` | `wavepacket` | `wavepacket` | `ph13-qw-unbestimmtheit` |
| 1 | `qw-quantenradierer` | Der Quantenradierer | `eA` | `eraser` | `eraser` | `ph13-qw-quantenradierer` |
| 1 | `qw-dekohaerenz` | Dekohärenz: vom Quantenobjekt zum Alltagsgegenstand | `eA` | `decoherence` | `decoherence` | `ph13-qw-dekohaerenz` |
| 1 | `qw-quantentechnik` | Quantenphysik in Technik und Gesellschaft | `eA` | `qkd` | `qkd` | `ph13-qw-quantentechnik` |
| 2 | `at-potentialtopf` | Elektron im unendlich hohen Potentialtopf | `gA`, `eA` | `well` | `well` | `ph13-at-potentialtopf` |
| 2 | `at-schroedinger` | Die stationäre Schrödinger-Gleichung im Potentialtopf | `eA` | `shooting` | `shooting` | `ph13-at-schroedinger` |
| 2 | `at-weitere-potentiale` | Endlich tiefe Töpfe, Coulomb-Potential und Tunneleffekt | `gA`, `eA` | `finitewell` | `finitewell` | `ph13-at-weitere-potentiale` |
| 2 | `at-orbitale` | Orbitale und Quantenzahlen des Wasserstoffatoms | `gA`, `eA` | `orbital` | `orbital` | `ph13-at-orbitale` |
| 2 | `at-wasserstoffspektrum` | Wasserstoffspektrum bestätigt das Energieniveauschema | `gA`, `eA` | `hspec` | `hspec` | `ph13-at-wasserstoffspektrum` |
| 2 | `at-wasserstoffaehnlich` | Wasserstoffähnliche Systeme und das Moseley-Gesetz | `eA` | `hlike` | `hlike` | `ph13-at-wasserstoffaehnlich` |
| 2 | `at-emission-absorption` | Emission und Absorption: das Energieniveauschema der Atomhülle | `gA`, `eA` | `levels` | `levels` | `ph13-at-emission-absorption` |
| 2 | `at-pauli` | Mehrere Elektronen: Pauli-Prinzip und Energieniveauschema | `eA` | `pauli` | `pauli` | `ph13-at-pauli` |
| 2 | `at-franck-hertz` | Franck-Hertz-Versuch: Anregung durch Elektronenstöße | `gA`, `eA` | `franckhertz` | `franckhertz` | `ph13-at-franck-hertz` |
| 3 | `st-methoden` | Methoden der Strukturuntersuchung | `gA`, `eA` | `probe` | `probe` | `ph13-st-methoden` |
| 3 | `st-standardmodell` | Grundaussagen des Standardmodells | `gA`, `eA` | `quarks` | — | `ph13-st-standardmodell` |
| 3 | `st-grundlagenforschung` | Wert der Grundlagenforschung und Großforschungseinrichtungen | `gA`, `eA` | `research` | — | `ph13-st-grundlagenforschung` |
| 3 | `st-roentgenstruktur` | Strukturuntersuchung mit Röntgenstrahlung und Synchrotronstrahlung | `eA` | `xrd` | `xrd` | `ph13-st-roentgenstruktur` |
| 4 | `kp-bindungsenergie` | Massendefekt und mittlere Bindungsenergie je Nukleon | `gA`, `eA` | `binding` | `binding` | `ph13-kp-bindungsenergie` |
| 4 | `kp-energiebilanz` | Energiebilanzen bei Zerfällen und Kernreaktionen | `gA`, `eA` | `qvalue` | `qvalue` | `ph13-kp-energiebilanz` |
| 4 | `kp-impulsbilanz` | Impulsbilanzen und Anregungsenergien von Kernen | `eA` | `recoil` | `recoil` | `ph13-kp-impulsbilanz` |
| 4 | `kp-kernmodell` | Ein Potentialtopfmodell des Atomkerns | `gA`, `eA` | `nucleuswell` | `nucleuswell` | `ph13-kp-kernmodell` |
| 4 | `kp-strahlungsentstehung` | Entstehung von α-, β- und γ-Strahlung | `gA`, `eA` | `barrier` | `barrier` | `ph13-kp-strahlungsentstehung` |
| 4 | `kp-spektren` | Energiespektren der Strahlungsarten | `gA`, `eA` | `spectra` | `spectra` | `ph13-kp-spektren` |
| 4 | `kp-nuklidkarte` | Nuklidkarte und Zerfallsreihen | `eA` | `chart` | `chart` | `ph13-kp-nuklidkarte` |
| 4 | `kp-erhaltungssaetze` | Erhaltungssätze und Standardmodell als Werkzeuge der Erkenntnis | `eA` | `conservation` | — | `ph13-kp-erhaltungssaetze` |
| 4 | `kp-geiger-mueller` | Ionisierende Strahlung und das Geiger-Müller-Zählrohr | `gA`, `eA` | `gm` | `gm` | `ph13-kp-geiger-mueller` |
| 4 | `kp-zerfallsgesetz` | Aktivität, Zerfallsgesetz und Halbwertszeit | `gA`, `eA` | `decay` | `decay` | `ph13-kp-zerfallsgesetz` |
| 4 | `kp-zerfall-dgl` | Zerfallsgesetz aus der Differentialgleichung | `eA` | `decayeuler` | `decayeuler` | `ph13-kp-zerfall-dgl` |
| 4 | `kp-anwendungen` | Altersbestimmung und Anwendungen des Zerfallsgesetzes | `gA`, `eA` | `c14` | `c14` | `ph13-kp-anwendungen` |
| 4 | `kp-strahlenschutz` | Strahlenbelastung, Dosis und Strahlenschutz | `gA`, `eA` | `dose` | `dose` | `ph13-kp-strahlenschutz` |
| 4 | `kp-kernreaktor` | Kernspaltung, Kettenreaktion und Kernreaktor | `gA`, `eA` | `chain` | `chain` | `ph13-kp-kernreaktor` |
| 5 | `ex-polarisation` | Polarisation: Licht hinter zwei Filtern | `eA` | `malus` | `malus` | `ph13-ex-polarisation` |
| 5 | `ex-lichtuebertragung` | Informationsübertragung mit Licht | `eA` | `optlink` | `optlink` | `ph13-ex-lichtuebertragung` |
| 5 | `ex-elektronenbeugung-h` | h aus der Elektronenbeugung mit Messunsicherheit | `eA` | `ehunc` | `ehunc` | `ph13-ex-elektronenbeugung-h` |
| 5 | `ex-gegenfeld` | h mit der Gegenfeldmethode bestimmen | `eA` | `gegenfeld` | `gegenfeld` | `ph13-ex-gegenfeld` |
| 5 | `ex-spektrometer` | Ein Gitterspektrometer aufbauen und kalibrieren | `eA` | `calibration` | `calibration` | `ph13-ex-spektrometer` |
| 5 | `ex-absorption` | Absorption und Reichweite von β- und γ-Strahlung | `eA` | `absorber` | `absorber` | `ph13-ex-absorption` |
| 5 | `ex-alltagsradioaktivitaet` | Radioaktivität im Alltag messen und bewerten | `eA` | `everyday` | `everyday` | `ph13-ex-alltagsradioaktivitaet` |

## 3. ZAM-Zelle

`zam-academy:physik-gymnasium-13`, Version `0.0.1`: 50 Atome mit je zwei Schnellkarten (`tier1_fast`, binärer `fast_check`) und einer Synthesekarte (`tier2_synthesis` mit Musterlösung). 28 Atome ohne Track-Bindung (gA und eA), 21 Atome mit `track: "eA"`, 1 Atom mit `track: "gA"` (`qo-roentgen-h`; im eA steht h über den Photoeffekt). Voraussetzungen bilden einen azyklischen Graphen; ein Atom eines Niveaus setzt nur Atome desselben Niveaus voraus. Die Zelle deklariert die vier freigegebenen `replaces` (Abschnitt 4) und **keine** `retired_items`.

## 4. Bestandszuordnung `replaces-de-by.json` (freigegeben am 2026-12-12)

Thomas hat die Zuordnung am 2026-12-12 in der Claude-Code-Desktopsitzung zu PR 337 freigegeben („Mapping approved“, Antwort auf die Frage nach 4 A / 0 B / 12 C).

Quelle: `zam-os/zam` @ `215ee0dc470436bc38286b52fad5e5f8630db8d4`, Byte-genaue Kopien in `physik-gymnasium-13/tests/fixtures/`:

| Alte Zelle | SHA-256 |
| --- | --- |
| `de-by:gymnasium-12-physik-atomphysik-bohrsches-atommodell-linien-spektren-kernspaltung` | `d45068f9dc00e0e70f5bf88686c4c8c261375785c8fdc7adaccb3c27f3ca6d4c` |
| `de-by:gymnasium-12-physik-quantenphysik-lichtelektrischer-effekt-de-broglie-heisenberg` | `827c0e87f46fcbfa3b2fd3e501606ee8e7580159399402bb36702a169b864de2` |
| `de-by:gymnasium-13-physik-astrophysik-hrd-sternentwicklung-kosmologie-hubble` | `9dccca91cdc8835f1f3cbb8ecc5bb9219ad06b0e4bca1fc4a8c5ca9778921706` |
| `de-by:gymnasium-13-physik-relativitaetstheorie-zeitdilatation-laengenkontraktion-e-mc2` | `a4ce3aa8360e0efee8e3a8ede23d2099f077b62d9ce77c71dbfc7c4dbff7b3a8` |

| Alte Karte | Kat. | Aktion | Nachfolger | Begründung |
| --- | --- | --- | --- | --- |
| `01K8GC40000000000000000J01` | A | `replace` | `ph13-franck-hertz-diskrete-energie` | Derselbe Einzelabruf: Was zeigen die Stromabfälle im Abstand von 4,9 V beim Franck-Hertz-Versuch mit Quecksilberdampf? Antwort jeweils: diskrete Energieportionen von 4,9 eV durch unelastische Elektronenstöße, also diskrete Energieniveaus der Hülle. Lektion at-franck-hertz (gA und eA). |
| `01K8GC40000000000000000J02` | C | `keep-active` | — | Mehrteilige Analyse des Bohr’schen Atommodells mit Postulaten und Rydberg-Formel. Der LehrplanPLUS Physik 13 ersetzt das Bohr-Modell durch Potentialtopf und Orbitale; keine Ph13-Karte hält den ganzen alten Abruf. Bleibt aktiv. |
| `01K8GC40000000000000000J03` | A | `replace` | `ph13-massendefekt-ursache` | Derselbe Einzelabruf: Warum ist die Kernmasse kleiner als die Summe der freien Nukleonenmassen? Antwort jeweils: freigesetzte Bindungsenergie, Δm = E_B / c². Lektion kp-bindungsenergie (gA und eA). Die gleichnamige Grade-10-Karte (G10 J03) ist bereits Physik 10 zugeordnet; hier geht es um die eigene Karte der alten Grade-12-Zelle. |
| `01K8GC40000000000000000J04` | C | `keep-active` | — | Mehrteilige Synthese zu Massendefekt, Bindungsenergiekurve, Spaltung und Fusion; die Ph13-Karten zerlegen den Inhalt auf mehrere Abrufe. Eine Geschichte darf nicht auf mehrere Karten verteilt werden. Bleibt aktiv. |
| `01K8GC30000000000000000J01` | A | `replace` | `ph13-photoeffekt-ekin-abhaengigkeit` | Derselbe Einzelabruf: Wovon hängt die maximale kinetische Energie der Photoelektronen ab? Antwort jeweils: nur von Frequenz und Kathodenmaterial, nicht von der Intensität. Nachfolger liegt auf dem eA-Atom qo-photoeffekt, weil der Photoeffekt im LehrplanPLUS Ph13 nur im eA steht; gA-Lernende mit dieser Karte behalten sie über den Nachfolger. |
| `01K8GC30000000000000000J02` | C | `keep-active` | — | Mehrteilige Synthese zu Photoeffekt, Wellentheorie, Einstein-Gleichung und Gegenfeldmethode; die Ph13-Karten zerlegen sie. Bleibt aktiv. |
| `01K8GC30000000000000000J03` | A | `replace` | `ph13-de-broglie-beziehung` | Derselbe Einzelabruf: De-Broglie-Wellenlänge eines Teilchens der Masse m mit Geschwindigkeit v, λ = h / (m · v) = h / p. Lektion qo-de-broglie (gA und eA). |
| `01K8GC30000000000000000J04` | C | `keep-active` | — | Mehrteilige Synthese zu Materiewellen, Elektronenbeugung und Heisenberg; im LehrplanPLUS Ph13 ist die Unbestimmtheitsrelation nur eA-Stoff, die Teile liegen auf verschiedenen Ph13-Karten. Bleibt aktiv. |
| `01K8GD30000000000000000J01` | C | `keep-active` | — | Astrophysik ist im LehrplanPLUS Ph13 nur Lehrplanalternative und nicht Teil dieses Pakets. Bleibt aktiv, bis ein Paket zur Lehrplanalternative Astrophysik sie übernimmt. |
| `01K8GD30000000000000000J02` | C | `keep-active` | — | Astrophysik (Lehrplanalternative), mehrteilige Synthese. Bleibt aktiv. |
| `01K8GD30000000000000000J03` | C | `keep-active` | — | Kosmologie gehört zur Lehrplanalternative Astrophysik, nicht zu diesem Paket. Bleibt aktiv. |
| `01K8GD30000000000000000J04` | C | `keep-active` | — | Kosmologie (Lehrplanalternative Astrophysik), mehrteilige Synthese. Bleibt aktiv. |
| `01K8GD40000000000000000J01` | C | `keep-active` | — | Spezielle Relativitätstheorie steht im LehrplanPLUS in Physik 11 (physik-gymnasium-11), nicht in Physik 13. Thomas entschied am 2026-12-12, dass Physik 11 diese Zelle übernimmt (zam-os/zam-academy#338: A → ph11-zeitdilatation). Physik 13 hat keinen Nachfolger. |
| `01K8GD40000000000000000J02` | C | `keep-active` | — | Relativitätstheorie (Physik 11), mehrteilige Synthese. Bleibt aktiv. |
| `01K8GD40000000000000000J03` | C | `keep-active` | — | E₀ = m₀ · c² ist Stoff aus Physik 10 und 11; in Ph13 nur vorausgesetzt. Die Zelle wird von Physik 11 zugeordnet (zam-os/zam-academy#338, dort C keep-active). |
| `01K8GD40000000000000000J04` | C | `keep-active` | — | Relativistische Dynamik (Physik 11), mehrteilige Synthese. Bleibt aktiv. |

**Zusammenfassung: 4 A / 0 B / 12 C.** Die vier A-Nachfolger tragen `replaces` in `cell.json`; der Photoeffekt-Nachfolger liegt auf dem eA-Atom `qo-photoeffekt`, weil der Photoeffekt im Physik-13-Plan nur im eA steht. [`validate-migration.mjs`](../physik-gymnasium-13/scripts/validate-migration.mjs) läuft als cellCheck in CI. Es prüft: 4 Historien wandern mit allen FSRS-Feldern und Reviews, 12 C-Karten bleiben aktiv, eine wiederholte Installation ändert nichts, und eine Kollision nach einer Vorabversion bricht mit der erwarteten Meldung ab.

### Abgrenzung zu Nachbarpaketen

- Die Grade-12-Zellen (Atomphysik, Quantenphysik) listet `physik-gymnasium-12` nur als C keep-active mit dem Hinweis, dass ihr Stoff in Physik 13 liegt; dieses Paket übernimmt sie.
- Die Grade-10-Kernphysikzelle bleibt bei `physik-gymnasium-10` (J01 und J03 dort bereits übernommen, J02 und J04 keep-active); sie wird hier nicht erneut zugeordnet.
- Die Grade-13-Relativitätszelle ist hier C keep-active, weil die spezielle Relativitätstheorie im LehrplanPLUS in Physik 11 steht. Thomas entschied am 2026-12-12, dass `physik-gymnasium-11` sie übernimmt ([#338](https://github.com/zam-os/zam-academy/pull/338): 1 A, 3 C).
- Die Grade-13-Astrophysikzelle bleibt C keep-active für ein mögliches Paket zur Lehrplanalternative Astrophysik.

## 5. Quellen

Jede in einer Lektion verlinkte Seite wurde am 2026-12-12 einmal abgerufen und ihr Seitentitel gelesen (`curl -sL -A "Mozilla/5.0 …" <url> | grep -o "<title…"`). Seiten, die Skripten mit 403 antworten (LEIFIphysik, BfS, BSI, Destatis), sind nicht verlinkt. Aktuelle Statistiken (Strahlenbelastung, Energiemix, Kosten von Forschungsanlagen) nennt die App nicht aus dem Gedächtnis; die Aufgaben verlangen die Recherche mit Quellenangabe.
