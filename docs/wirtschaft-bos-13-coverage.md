# Wirtschaft 13 Berufsoberschule: Lehrpläne, Umfang und Nachweise

Stand: 17. Dezember 2026. Das Paket `wirtschaft-bos-13` umfasst 58 Lektionen,
58 Atome und 174 Karten für die Ausbildungsrichtung Wirtschaft (W) an der
bayerischen Berufsoberschule. Version 0.0: Keine Lehrkraft hat es bisher
geprüft.

## Drei Fachlehrpläne, zwei Stände

Alle Seiten wurden am 17.12.2026 mit Browser-User-Agent direkt von LehrplanPLUS
abgerufen. Die SHA-256-Werte gehören zu den LF-normalisierten Snapshots in
`wirtschaft-bos-13/tests/fixtures/`.

| Fachlehrplan | gültig ab | Stand in der App | SHA-256 |
| --- | --- | --- | --- |
| [Betriebswirtschaftslehre/Rechnungswesen 13 (W)](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/bwl-rechnungswesen) | 2019/20 | bis 2027/28 (Standard) | `bf0abdca54dfc704936860eb23065cb92a96d8988baa2a5a1d4d84d56153660d` |
| [Betriebswirtschaftslehre 13 (W)](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/betriebswirtschaftslehre) | 2028/29 | ab 2028/29 | `d02aee3207a1dd5bb835d918adc78b3fa1de319d6fbe61196a6f2e442253ab60` |
| [Volkswirtschaftslehre 13 (W)](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/volkswirtschaftslehre) | 2019/20 | beide | `9b5a593158fa01dd548a74d931b406a3fe72c29281926171249fae2e8a01b64e` |

**Warum beide Stände?** Der neue Plan BWL 13 gilt an der Berufsoberschule erst
ab dem Schuljahr 2028/29. Wer 2026/27 oder 2027/28 die 13. Klasse besucht, wird
nach BwR 13 unterrichtet und geprüft. Der Standard ist deshalb BwR 13; der neue
Plan ist vollständig enthalten. Der Aufbau folgt `wirtschaft-fos-13` (und
`physik-fos-13`).

Das erweiternde Wahlpflichtfach [Wirtschaft und Recht 12/13 BOS](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/wirtschaft-und-recht)
richtet sich an die Ausbildungsrichtungen T, ABU und GH (nicht W) und ist kein
Teil dieses Pakets.

Nur in BwR 13: Lohmann-Ruchti-Effekt, flexible Plankostenrechnung (2 Lektionen),
Personal (3 Lektionen). Nur in BWL 13: Risiko in der Investitionsrechnung,
Marketing (6 Lektionen), Ziele der Produktion, strategische Kostenrechnung und
Zielkostenrechnung (4 Lektionen).

## Verhältnis zum FOS-13-Paket

FOS 13 und BOS 13 haben für die Ausbildungsrichtung Wirtschaft (W) in allen drei
Fachlehrplänen (BwR 13, BWL 13, VWL 13) dieselben Lernbereiche, Stundenansätze
und fachlichen Inhalte. Das Paket übernimmt die im PR #372 (`b6442900`, nach
zwei Reviews) gemergte Lektions-, Labor- und Generatorbasis mit eigener
App-Adresse (`/wirtschaft-bos-13/`), eigenem Speicherschlüssel
(`wirtschaft_bos13_academy_progress_v1`, `wirtschaft_bos13_theme`), eigenem
Dev-Port (`5423`), eigenen BOS-Lehrplan-Snapshots und einer eigenen ZAM-Zelle
(`zam-academy:wirtschaft-bos-13`, `school_type: "bos"`) mit 58 neu erzeugten
Atom-ULIDs und 174 neu erzeugten Karten-ULIDs.

Der zeilenweise Abgleich der live abgerufenen BOS-13- und FOS-13-Seiten ergab
neben den schulartspezifischen Querverweisen drei redaktionelle
Abweichungen:

| Stelle | FOS 13 | BOS 13 |
| --- | --- | --- |
| BwR 13 LB 2, 2. Kompetenzerwartung | `bestimmen geeignete Messgrößen (Scores) zur Messung der Zielerreichung.` | `bestimmen geeignete Messgrößen, (Scores) zur Messung der Zielerreichung.` |
| VWL 13 Kopfzeile | nennt „gültig ab Schuljahr 2019/20“ | führt keine Zeile „gültig ab Schuljahr 2019/20“ (Jahrgangsdurchlauf folgt VWL 12 BOS ab 2018/19) |
| VWL 13 LB 5, Inhalte 3 | `internationale Klimakonferenzen/‑protokolle` | `Internationale Klimakonferenzen/-protokolle` |

`coverage.json` übernimmt die BOS-13-Kompetenzerwartung wörtlich.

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

`node wirtschaft-bos-13/scripts/check-curriculum.mjs` prüft beide Richtungen:
jede Zeile aus `coverage.json` steht wortgleich im Snapshot, und jede
Kompetenzerwartung des Snapshots steht in `coverage.json` (BwR 20/20, BWL 24/24,
VWL 15/15).

## Zuordnung und Grenzen

Jede Zeile in `coverage.json` nennt ihren Fachlehrplan (`curriculum`) und alle
Stände, in denen er gilt (`plans`). VWL 13 gehört zu beiden Ständen.
`supported` heißt: Das Paket bereitet vor, ein Teil der Erwartung gelingt aber
nur im Unterricht (14 Zeilen insgesamt: Recherche echter Unternehmens-,
Arbeitsmarkt-, Tarif- und Außenhandelsdaten, eigenes Zeichnen/Tabellenkalkulation/Präsentation
im Unterricht, Gruppenkollaboration und Rollenspiel).

## Nachbarpaket

- `wirtschaft-bos-12` liefert die vollständige Grundlage der 12. Klasse der
  Berufsoberschule (BWL 12 ab 2027/28 mit Bilanz, GuV, Bewertung,
  Ergebnisverwendung, Voll- und Teilkostenrechnung, statischer
  Investitionsrechnung, Finanzierung und Personal sowie VWL 12 mit Markt,
  Preisbildung, BIP, Verteilung, Geldpolitik und Außenwirtschaft).
- Dieses Paket wiederholt davon nur, was zur Abgrenzung nötig ist (etwa in
  `ja-kapitalwert`, `wp-ziele`, `am-wachstum-tarif`, `ep-entwicklungsstand`).
- Die Personal-Lektionen in BwR 13 LB 4 richten sich an Kohorten, die in
  BOS 12 noch nach dem älteren BwR-12-Plan (ohne Personal) unterrichtet wurden.

## Fachliche Grundlagen

- **Merkhilfe BwR und IBV des ISB (Stand Oktober 2021):** Formeln,
  Bezugsgrößen und Vorzeichen aller Kennzahlen, der Plankostenrechnung und der
  Messgrößen der Balanced Scorecard.
- **Gesetze im Internet:** §§ 1, 18, 19, 35, 36, 42 GWB, §§ 3, 5, 6, 7, 8 UWG,
  Artikel 9, 28, 91a, 109 und 115 GG, § 1 StabG, §§ 3 und 16 SGB III,
  §§ 266, 268, 275 HGB, § 1 BBiG.
- Alle 66 externen Quellen in `src/curriculum/sources.ts` wurden am 17.12.2026
  abgerufen und auf HTTP 200 sowie ihren echten Seitentitel geprüft.
- Fallwerte (Isarwerk AG, Modellregionen, Modellländer) sind erfunden und so
  gekennzeichnet. Aktuelle Statistiken nennt das Paket nicht aus dem Gedächtnis,
  sondern verlinkt die amtlichen Quellen.

## Bestand in ZAM

Geprüft am 17. Dezember 2026 auf `zam-os/zam` (`main`, Commit
`215ee0dc470436bc38286b52fad5e5f8630db8d4`): In `zam-os/zam` gibt es keine
`de-by`-Zelle für Wirtschaft, BWL oder VWL an der Berufsoberschule (die einzige
BOS-Zelle ist `de-by:bos-10-optik`). Die drei thematisch verwandten
Gymnasium-Zellen (`de-by:gymnasium-11/12/13-wirtschaft-recht-…`) sind bereits
vollständig in den Gymnasium-Paketen (`wirtschaft-recht-gymnasium-11/-12/-13`)
zugeordnet und werden nicht doppelt beansprucht. Dieses Paket enthält daher kein
`replaces-de-by.json`, keine `replaces` und keine `retired_items`.

## Bindung der Zelle

Jedes Atom ist an den Lernbereich jedes Plans gebunden, zu dem seine Lektion
gehört (`school_type: "bos"`, `grade: 13`, `track: "W"`): BwR 13 mit
`subject: "bwr"`, BWL 13 mit `"bwl"`, VWL 13 mit `"vwl"`. BwR und BWL sind
schriftliches Abiturprüfungsfach (`exam_relevant: true`), VWL nicht
(`exam_relevant: false`).
