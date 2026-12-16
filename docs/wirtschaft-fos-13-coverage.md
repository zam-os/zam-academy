# Wirtschaft 13 Fachoberschule: Lehrpläne, Umfang und Nachweise

Stand: 15. Dezember 2026. Das Paket `wirtschaft-fos-13` umfasst 58 Lektionen,
58 Atome und 174 Karten für die Ausbildungsrichtung Wirtschaft (W). Version 0.0:
Keine Lehrkraft hat es bisher geprüft.

## Drei Fachlehrpläne, zwei Stände

Alle Seiten wurden am 15.12.2026 mit Browser-User-Agent direkt von LehrplanPLUS
abgerufen. Die SHA-256-Werte gehören zu den LF-normalisierten Snapshots in
`wirtschaft-fos-13/tests/fixtures/`.

| Fachlehrplan | gültig ab | Stand in der App | SHA-256 |
| --- | --- | --- | --- |
| [Betriebswirtschaftslehre/Rechnungswesen 13 (W)](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/bwl-rechnungswesen) | 2019/20 | bis 2027/28 (Standard) | `8904c4b3fb666f0f5c3451cdf45a2c437ea86b93ceaddfa774d02fd44276a9a3` |
| [Betriebswirtschaftslehre 13 (W)](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/betriebswirtschaftslehre) | 2028/29 | ab 2028/29 | `9f59beccb4c8d4824725c5e7ee7066e81c1f33cb36a98992cb52998e66f8bdb9` |
| [Volkswirtschaftslehre 13 (W)](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/volkswirtschaftslehre) | 2019/20 | beide | `e461e6a2fd6e509a3efe7134bdcbf7aa9acaa19656be170bffffe8f289ec1aba` |

**Warum beide Stände?** Der neue Plan BWL 13 gilt erst ab dem Schuljahr 2028/29.
Wer 2026/27 oder 2027/28 die 13. Klasse besucht, wird nach BwR 13 unterrichtet
und geprüft. Der Standard ist deshalb BwR 13; der neue Plan ist vollständig
enthalten. Der Aufbau folgt `physik-fos-13`, das dieselbe Lage hat.

Nur in BwR 13: Lohmann-Ruchti-Effekt, flexible Plankostenrechnung (2 Lektionen),
Personal (3 Lektionen). Nur in BWL 13: Risiko in der Investitionsrechnung,
Marketing (6 Lektionen), Ziele der Produktion, strategische Kostenrechnung und
Zielkostenrechnung (4 Lektionen).

## Lernbereiche

| Plan | LB | Titel | Stunden | Erwartungen | davon `supported` |
| --- | ---: | --- | ---: | ---: | ---: |
| BwR 13 | 1 | Den Jahresabschluss analysieren und weitere Formen der Finanzierung nutzen | 40 | 7 | 1 |
| BwR 13 | 2 | Mithilfe des Controllings das Unternehmen operativ und strategisch steuern | 40 | 5 | 1 |
| BwR 13 | 3 | Den Faktoreinsatz optimieren, Kosteneinflussgrößen unterscheiden und bei Änderung der Beschäftigung die optimale Anpassungsform ermitteln | 40 | 5 | 1 |
| BwR 13 | 4 | Personal sach- und personenorientiert führen und zukunftsorientiert entwickeln | 20 | 3 | 0 |
| BWL 13 | 1 | Den Jahresabschluss analysieren und Finanzierungs- und Investitionsentscheidungen treffen | 40 | 5 | 2 |
| BWL 13 | 2 | Marketingprozesse planen und steuern | 25 | 6 | 2 |
| BWL 13 | 3 | Den Faktoreinsatz optimieren, Kosteneinflussgrößen unterscheiden und bei Änderung der Beschäftigung die optimale Anpassungsform in der Produktion ermitteln | 40 | 7 | 1 |
| BWL 13 | 4 | Mithilfe des Controllings ein Unternehmen strategisch steuern | 35 | 6 | 1 |
| VWL 13 | 1 | Wirtschaftspolitische Konzeptionen und fiskalpolitische Maßnahmen beurteilen | 12 | 2 | 0 |
| VWL 13 | 2 | Beschäftigungs- und arbeitsmarktpolitische Maßnahmen analysieren und beurteilen | 18 | 3 | 3 |
| VWL 13 | 3 | Strukturpolitische Maßnahmen beurteilen | 14 | 2 | 0 |
| VWL 13 | 4 | Wettbewerbspolitische Maßnahmen beurteilen | 12 | 2 | 1 |
| VWL 13 | 5 | Umweltpolitische Maßnahmen beurteilen | 14 | 3 | 0 |
| VWL 13 | 6 | Entwicklungspolitische Problemstellungen analysieren und beurteilen | 14 | 3 | 1 |

`node wirtschaft-fos-13/scripts/check-curriculum.mjs` prüft beide Richtungen:
jede Zeile aus `coverage.json` steht wortgleich im Snapshot, und jede
Kompetenzerwartung des Snapshots steht in `coverage.json` (BwR 20/20, BWL 24/24,
VWL 15/15).

## Zuordnung und Grenzen

Jede Zeile in `coverage.json` nennt ihren Fachlehrplan (`curriculum`) und alle
Stände, in denen er gilt (`plans`). Anders als in `physik-fos-13` (ein `plan` je
Zeile) gehört VWL 13 zu beiden Ständen; seine 15 Zeilen stünden sonst doppelt in
der Matrix.

`supported` heißt: Das Paket bereitet vor, ein Teil der Erwartung gelingt aber
nur im Unterricht.

| Plan | LB | Erwartung (Anfang) | Status | Lektionen |
| --- | ---: | --- | --- | --- |
| BwR | 1 | ermitteln Kennzahlen zur Beurteilung eines Unternehmens aus den Interessenslagen … | implemented | `ja-strukturbilanz`, `ja-bilanzkennzahlen`, `ja-liquiditaet`, `ja-rentabilitaet` |
| BwR | 1 | führen Bilanz-, Liquiditäts- und Erfolgsanalysen durch, indem sie auf die dazu … | supported | `ja-bilanzkennzahlen`, `ja-liquiditaet`, `ja-rentabilitaet`, `ja-leverage`, `ja-empfehlungen` |
| BwR | 1 | leiten aus den Ergebnissen der Jahresabschlussanalyse und den finanzwirtschaftlichen … | implemented | `ja-empfehlungen` |
| BwR | 1 | entscheiden über den Einsatz von Leasing und berücksichtigen hierzu auch die … | implemented | `ja-leasing` |
| BwR | 1 | entscheiden über den Einsatz von Factoring und beurteilen die Auswirkung auf die … | implemented | `ja-factoring` |
| BwR | 1 | nutzen den Lohmann‑Ruchti‑Effekt, um die Kapazität zu erweitern. | implemented | `ja-lohmann-ruchti` |
| BwR | 1 | berücksichtigen bei Investitions‑ und Finanzierungsentscheidungen den Faktor Zeit. | implemented | `ja-kapitalwert` |
| BwR | 2 | erstellen ausgehend von dem bestehenden Unternehmensleitbild und einer strategischen … | implemented | `co-situationsanalyse`, `co-balanced-scorecard` |
| BwR | 2 | berücksichtigen, im Sinne der Ganzheitlichkeit, verschiedene Perspektiven des … | implemented | `co-balanced-scorecard`, `co-messgroessen` |
| BwR | 2 | hinterfragen kritisch die angewandten Kennzahlen in Bezug auf das Erreichen der … | implemented | `co-messgroessen` |
| BwR | 2 | erläutern die Wechselwirkungen zwischen den verschiedenen Perspektiven der Balanced … | implemented | `co-ursache-wirkung` |
| BwR | 2 | ermitteln und analysieren auf der Grundlage von Planwerten Abweichungen im Rahmen der … | supported | `co-plankosten`, `co-abweichungen` |
| BwR | 3 | unterscheiden im industriellen Fertigungsprozess zwischen leistungsabhängigen und nicht … | implemented | `pr-verbrauchsfunktion` |
| BwR | 3 | schätzen ab, wie sich die Kosten bei Veränderung der Kosteneinflussgrößen ändern. | implemented | `pr-einflussgroessen` |
| BwR | 3 | unterscheiden bei Änderung der Beschäftigung zwischen konstanter und variabler … | implemented | `pr-zeitlich-intensitaet`, `pr-quantitativ-selektiv`, `pr-betriebsgroesse` |
| BwR | 3 | berechnen für die relevanten Anpassungsformen die Kosten und Erlöse, ermitteln hierzu … | supported | `pr-zeitlich-intensitaet`, `pr-betriebsgroesse`, `pr-anpassungsentscheidung` |
| BwR | 3 | berücksichtigen für die Anpassungsentscheidung auch nicht betriebsergebnisrelevante … | implemented | `pr-gesellschaftliche-kosten` |
| BwR | 4 | entwerfen auf Grundlage verschiedener Theorien Konzepte, um die Mitarbeiter zu … | implemented | `pe-motivation` |
| BwR | 4 | beurteilen Führungsverhalten und Managementtechniken im Hinblick auf die Zusammenarbeit … | implemented | `pe-fuehrung` |
| BwR | 4 | entwerfen ein unternehmensspezifisches Konzept zur Aus-, Weiter- und Fortbildung zum … | implemented | `pe-personalentwicklung` |
| BWL | 1 | stellen den Jahresabschluss des Unternehmens in einer analysegerechten Form dar. | implemented | `ja-strukturbilanz` |
| BWL | 1 | berechnen Bilanz-, Liquiditäts- und Erfolgskennzahlen und werten die Kennzahlen auch … | supported | `ja-bilanzkennzahlen`, `ja-liquiditaet`, `ja-rentabilitaet`, `ja-leverage`, `ja-empfehlungen` |
| BWL | 1 | entwickeln kollaborativ aus den Ergebnissen der Jahresabschlussanalyse und den … | supported | `ja-empfehlungen` |
| BWL | 1 | diskutieren über den Einsatz von Leasing und Factoring als Finanzierungssurrogate auch … | implemented | `ja-leasing`, `ja-factoring` |
| BWL | 1 | vergleichen statische Investitionsverfahren mit der dynamischen Investitionsrechnung, … | implemented | `ja-kapitalwert`, `ja-risiko` |
| BWL | 2 | beschreiben die Planungsebenen des Marketings und begründen die Bedeutung des … | implemented | `mk-planungsebenen` |
| BWL | 2 | beschreiben Marktattraktivität und Wettbewerbsvorteil als zentrale Einflussgrößen des … | implemented | `mk-erfolgsfaktoren` |
| BWL | 2 | entwickeln ausgehend von einer vorliegenden strategischen Situationsanalyse … | supported | `mk-scoring` |
| BWL | 2 | analysieren die Marktsituation des gesamten Unternehmens und begründen geeignete … | implemented | `mk-normstrategien` |
| BWL | 2 | entwickeln ausgehend von dem Marktattraktivität-/Wettbewerbsvorteil-Portfolio … | supported | `mk-marketingkonzept` |
| BWL | 2 | diskutieren die Auswirkungen von Marketingstrategien und -maßnahmen auf den Einzelnen, … | implemented | `mk-verantwortung` |
| BWL | 3 | beschreiben Ziele der betrieblichen Grundfunktion Produktion und deren zentrale … | implemented | `pr-ziele` |
| BWL | 3 | stellen den Zusammenhang zwischen der Produktions- und Kostenfunktion dar. | implemented | `pr-verbrauchsfunktion` |
| BWL | 3 | unterscheiden im industriellen Fertigungsprozess zwischen leistungsabhängigen und … | implemented | `pr-verbrauchsfunktion` |
| BWL | 3 | erläutern, wie sich die Kosten bei Veränderungen von exemplarischen … | implemented | `pr-einflussgroessen` |
| BWL | 3 | unterscheiden bei Änderung der Beschäftigung zwischen konstanter und variabler … | implemented | `pr-zeitlich-intensitaet`, `pr-quantitativ-selektiv`, `pr-betriebsgroesse` |
| BWL | 3 | wählen den Anpassungsvorschlag aus, der zur Optimierung des betrieblichen Ergebnisses … | supported | `pr-anpassungsentscheidung` |
| BWL | 3 | analysieren für die Anpassungsentscheidung auch nicht betriebsergebnisrelevante … | implemented | `pr-gesellschaftliche-kosten` |
| BWL | 4 | entwickeln ausgehend von geeigneten analogen oder digitalen Quellen sowie einer … | supported | `co-situationsanalyse`, `co-balanced-scorecard`, `co-messgroessen` |
| BWL | 4 | erläutern die Wechselwirkungen zwischen den verschiedenen Perspektiven der Balanced … | implemented | `co-ursache-wirkung` |
| BWL | 4 | stellen die Notwendigkeit einer strategischen Ausrichtung der Kostenrechnung dar, indem … | implemented | `co-kostenrechnung-strategisch` |
| BWL | 4 | beschreiben im Rahmen der Zielkostenrechnung mögliche Ansätze zur Ermittlung des … | implemented | `co-zielkosten` |
| BWL | 4 | berechnen den Zielkostenindex mithilfe vorliegender Daten und entwickeln selbstständig … | implemented | `co-zielkostenindex` |
| BWL | 4 | diskutieren die Ausgestaltung der Funktionen-Komponenten-Matrix vor dem Hintergrund … | implemented | `co-matrix-nachhaltig` |
| VWL | 1 | vertreten begründet auf Grundlage einer kritischen Analyse der unterschiedlichen … | implemented | `wp-ziele`, `wp-konzeptionen` |
| VWL | 1 | bewerten fiskalpolitische Maßnahmen hinsichtlich der zu erwartenden Wirkungen und … | implemented | `wp-fiskalpolitik`, `wp-staatsverschuldung` |
| VWL | 2 | analysieren anhand von aktuellen arbeitsmarktpolitischen Größen den Arbeitsmarkt in … | supported | `am-messung`, `am-ursachen` |
| VWL | 2 | beurteilen aktuelle beschäftigungs- und arbeitsmarktpolitische Maßnahmen auf deren … | supported | `am-massnahmen` |
| VWL | 2 | analysieren auf Basis der Entwicklung volkswirtschaftlicher Kennzahlen den Zusammenhang … | supported | `am-wachstum-tarif` |
| VWL | 3 | analysieren und beurteilen die Ursachen und die Auswirkungen des Strukturwandels in … | implemented | `sp-strukturwandel` |
| VWL | 3 | bewerten ausgewählte Maßnahmen zur Verbesserung der regionalen Wirtschaftsstruktur und … | implemented | `sp-regional`, `sp-sektoral` |
| VWL | 4 | prüfen anhand gesetzlicher Regelungen, ob in ausgewählten Fällen der Wettbewerb als … | implemented | `wb-gwb`, `wb-uwg` |
| VWL | 4 | diskutieren kritisch mögliche Auswirkungen wettbewerbspolitischer Maßnahmen unter … | supported | `wb-rollen` |
| VWL | 5 | treffen reflektiert als Konsument wirtschaftliche Entscheidungen unter Berücksichtigung … | implemented | `um-konsum` |
| VWL | 5 | analysieren ausgewählte Maßnahmen der Umweltpolitik im Hinblick auf das Erreichen … | implemented | `um-instrumente` |
| VWL | 5 | beurteilen die Notwendigkeit internationaler Vereinbarungen sowie deren Einhaltung zur … | implemented | `um-international` |
| VWL | 6 | begründen die Notwendigkeit einer nachhaltigen Verbesserung der Lebensverhältnisse in … | implemented | `ep-entwicklungsstand` |
| VWL | 6 | beurteilen kritisch die Effektivität einer ausgewählten entwicklungspolitischen … | implemented | `ep-massnahmen` |
| VWL | 6 | analysieren die Auswirkungen des Welthandels auf zu entwickelnde Länder und diskutieren … | supported | `ep-welthandel` |

### Was im Unterricht bleibt

- **BwR 13 LB 1** (`ja-empfehlungen`): Alle Kennzahlen des Lehrplans mit Laboren und Aufgaben, dazu Zeit-, Branchen- und Normvergleich an Fallwerten. Der gezielte Zugriff auf Informationen echter Unternehmen bleibt Rechercheaufgabe im Unterricht; die App verlinkt das Unternehmensregister und die Bundesbank.
- **BwR 13 LB 2** (`co-abweichungen`): Beschäftigungs-, Verbrauchs- und Gesamtabweichung mit Labor, Aufgaben und Verantwortlichkeiten; das Labor zeigt die Gesamtbetrachtung, die Stückbetrachtung wird erklärt und berechnet. Das eigene Zeichnen beider Darstellungen bleibt im Unterricht.
- **BwR 13 LB 3** (`pr-anpassungsentscheidung`): Abschnittsweise Funktionsterme, Kosten, Erlöse und Vergleich der Wege mit Laboren und Aufgaben. Die eigene grafische Darstellung entsteht im Unterricht.
- **BWL 13 LB 1** (`ja-empfehlungen`): Alle im Lehrplan genannten Kennzahlen mit Laboren und Aufgaben; Norm-, Branchen- und Zeitvergleich an Fallwerten. Die Recherche echter Vergleichsdaten bleibt im Unterricht.
- **BWL 13 LB 1** (`ja-empfehlungen`): Aufbau begründeter Empfehlungen mit Werkstatt und Schreibaufgaben. Kollaboration und Präsentation mit Software finden im Unterricht statt.
- **BWL 13 LB 2** (`mk-scoring`): Von der SWOT-Analyse zum Scoring und Portfolio mit Labor und Aufgaben. Das Labor ist ein digitales Hilfsmittel; die eigene Tabellenkalkulation entsteht im Unterricht.
- **BWL 13 LB 2** (`mk-marketingkonzept`): Aufbau eines Konzepts mit vier Instrumenten als Werkstatt und Schreibaufgabe. Kollaboration und Präsentation finden im Unterricht statt.
- **BWL 13 LB 3** (`pr-anpassungsentscheidung`): Vergleich der Wege mit Kosten-, Deckungsbeitrags- und Gewinnfunktion in Labor und Aufgaben. Die eigene grafische Darstellung mit Software bleibt im Unterricht.
- **BWL 13 LB 4** (`co-messgroessen`): Situationsanalyse, Aufbau der Balanced Scorecard und alle genannten Messgrößen mit Labor und Aufgaben. Die Arbeit mit eigenen Quellen und die Diskussion in der Gruppe bleiben im Unterricht.
- **VWL 13 LB 2** (`am-ursachen`): Messkonzepte, Ursachen, klassische und keynesianische Arbeitslosigkeit mit zwei Laboren, Folgen für das eigene Berufsleben als Schreibaufgabe. Die Auswertung aktueller Daten geschieht im Unterricht; die App verlinkt Bundesagentur und Destatis.
- **VWL 13 LB 2** (`am-massnahmen`): Aktive und passive Arbeitsmarktpolitik, Beschäftigungspolitik und Wirkungsprüfung an Fallwerten. Aktuelle Maßnahmen werden im Unterricht recherchiert.
- **VWL 13 LB 2** (`am-wachstum-tarif`): Wachstum, Produktivität, Lohnstückkosten und Positionen der Tarifparteien mit Labor und Aufgaben. Aktuelle Tarifverhandlungen und Ländervergleiche werden im Unterricht ausgewertet.
- **VWL 13 LB 4** (`wb-rollen`): Vier Rollen mit Interessen und Argumenten in Werkstatt und Schreibaufgaben. Das Rollenspiel findet im Unterricht statt.
- **VWL 13 LB 6** (`ep-welthandel`): Terms of Trade, Monokultur, Protektionismus und Überschüsse mit Labor und Aufgaben. Aktuelle Daten zur deutschen Verflechtung werden im Unterricht ausgewertet.

## Nachbarpakete

- `wirtschaft-fos-11` liefert die Grundlagen, auf denen diese Lektionen
  aufbauen: Bilanz und GuV (für die Jahresabschlussanalyse), Vollkostenrechnung
  (für Produktion und Controlling), Markt, Monopol, Staatseingriffe und
  Wettbewerbspolitik (für Mindestpreise, GWB und Umweltpolitik).
- Aus VWL 12 in `wirtschaft-fos-12` werden BIP und Wachstum, Verteilung (Gini),
  Inflation und internationaler Handel vorausgesetzt. Sie kommen hier nur kurz
  als Wiederholung vor, etwa in `wp-ziele`, `am-wachstum-tarif` und
  `ep-entwicklungsstand`.
- `wirtschaft-fos-12` behandelt statische Investitionsrechnung, Teilkosten,
  Bewertung und Ergebnisverwendung sowie Personal nach dem neuen Plan BWL 12.
  Dieses Paket wiederholt davon nur, was für die Abgrenzung nötig ist.
- Die Personal-Lektionen hier gelten für BwR 13 LB 4. Schülerinnen und Schüler,
  die in der 12. Klasse noch den alten Plan hatten, haben den Stoff dort nicht
  gelernt.

## Fachliche Grundlagen

- **Merkhilfe BwR und IBV des ISB (Stand Oktober 2021):** Formeln,
  Bezugsgrößen und Vorzeichen aller Kennzahlen, der Plankostenrechnung und der
  Messgrößen der Balanced Scorecard. Das ISB hat 2026 eine vorläufige Merkhilfe
  BWL veröffentlicht, die bisher keine Inhalte der 13. Klasse enthält.
- **Gesetze im Internet:** §§ 1, 18, 19, 35, 36, 42 GWB, §§ 3, 5, 6, 7, 8 UWG
  (einschließlich der Regel zu künftigen Umweltaussagen in § 5 Abs. 3 Nr. 4),
  Artikel 28, 91a, 109 und 115 GG, § 1 StabG, §§ 3 und 16 SGB III.
- Fallwerte (Isarwerk AG, Modellregionen, Modellländer) sind erfunden und so
  gekennzeichnet. Aktuelle Statistiken gibt das Paket nicht aus dem Gedächtnis
  an, es verlinkt die amtlichen Quellen.

## Bestand in ZAM

In zam-os/zam gibt es keine `de-by`-Zelle für Wirtschaft an der Fachoberschule.
Thematisch verwandt sind drei Zellen des Gymnasiums. Ihre Karten sind bereits
vollständig in den Zuordnungen der Gymnasium-Pakete erfasst:

| Alte Zelle | Erfasst in |
| --- | --- |
| `de-by:gymnasium-11-wirtschaft-recht-vwl-vgr-ezb-geldpolitik-fiskalpolitik` | `wirtschaft-recht-gymnasium-11` |
| `de-by:gymnasium-12-wirtschaft-recht-mikrooekonomie-marktformen-monopol-marktversagen` | `wirtschaft-recht-gymnasium-11`, `wirtschaft-recht-gymnasium-12` |
| `de-by:gymnasium-13-wirtschaft-recht-wirtschaftspolitik-stabilitaetsgesetz-aussenhandel` | `wirtschaft-recht-gymnasium-11`, `-12`, `-13` |

Inhaltlich berühren sie `wp-ziele`, `wp-konzeptionen`, `wp-fiskalpolitik`,
`wp-staatsverschuldung` und `ep-welthandel`. Ihre Karten sind
den Gymnasium-Paketen aber schon freigegeben zugeordnet; eine zweite Zuordnung
würde dieselben Lernstände doppelt beanspruchen. Dieses Paket enthält deshalb kein
`replaces-de-by.json`, keine `replaces` und keine `retired_items`.

## Bindung der Zelle

Jedes Atom ist an den Lernbereich jedes Plans gebunden, zu dem seine Lektion
gehört: BwR 13 mit `subject: "bwr"`, BWL 13 mit `"bwl"`, VWL 13 mit `"vwl"`.
Getrennte Fachkennungen sind nötig, weil dieselbe Nummer in den BWL-Plänen
verschiedene Inhalte meint (LB 2 ist in BwR Controlling, in BWL Marketing).
BwR und BWL sind schriftliches Prüfungsfach (`exam_relevant: true`), VWL nicht.
