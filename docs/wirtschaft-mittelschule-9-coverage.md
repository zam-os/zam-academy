# Wirtschaft und Beruf 9 Mittelschule · Lehrplanabdeckung und Bestandsabgleich

Stand: 3. Dezember 2026 (`version: "0.0"`, Lehrkraftprüfung und Erklärvideos noch offen).

## 1. Amtliche Lehrplanquellen und Wortlautprüfung

Das Paket deckt beide Klassenarten von **Wirtschaft und Beruf (WiB) 9** an der bayerischen Mittelschule ab: `31` Lektionen in der Regelklasse **R9**, `39` Lektionen in der Mittlere-Reife-Klasse **M9** (`39` Lektionen insgesamt; jede R9-Lektion gehört auch zum M-Zug).

Beide Fachlehrpläne wurden direkt von lehrplanplus.bayern.de abgerufen (`curl -A "Mozilla/5.0"`, kein Wayback-Snapshot nötig), byte-genau als Fixtures in `wirtschaft-mittelschule-9/tests/fixtures/` gesichert und mit [`wirtschaft-mittelschule-9/scripts/check-curriculum.mjs`](../wirtschaft-mittelschule-9/scripts/check-curriculum.mjs) gegen [`coverage.json`](../wirtschaft-mittelschule-9/coverage.json) geprüft: `30 verbatim competence rows (12 R, 18 M), 0 not found; both curriculum SHA-256 hashes match.`

| Klassenart | Amtliche Quelle | SHA-256 des Abrufs | Kompetenzerwartungen | Lektionen |
| --- | --- | --- | --- | --- |
| Regelklasse (R9) | [WiB R9](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/wib/regelklasse) | `9edb502ee2b05231cba1f2839b6557e235816b10b3d787ff9f511956ee80ac00` | `12` (`8 implemented`, `4 supported`) | `31` |
| Mittlere-Reife-Klasse (M9) | [WiB M9](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/wib/mittlere-reife-klasse) | `c05abfe5c44f83cf71ee71f1f2759af84bfaa7d654ff7c50d1d8eecaa180b95d` | `18` (`10 implemented`, `8 supported`) | `39` |

Die Seiten nennen keine Stundenzahlen je Lernbereich; die Stundentafel steht in [BayMSO Anlage 1](https://www.gesetze-bayern.de/Content/Document/BayMSO-ANL_1).

## 2. Lernbereiche und Lektionen

| LB | Lernbereich | Lektionen R9 / M9 | Nur M9 | Labore |
| --- | --- | --- | --- | --- |
| 1 | Projekt | `3` / `4` | `pr-themenvorschlag` (eigene Themenvorschläge) | `productTest` |
| 2 | Arbeit | `5` / `5` | — | `automationShift` |
| 3 | Berufsorientierung | `4` / `10` | `bo-lebensplan-startposition`, `bo-betriebspraktikum-reflexion`, `bo-berufsberatung-informationen`, `bo-bewerbungsmappe-ausbildung`, `bo-vorstellungsgespraech`, `bo-regionaler-arbeitsmarkt` | `profileMatch` |
| 4 | Wirtschaft | `12` / `12` | — | `personnelPlan`, `giroMonth`, `investmentMix`, `loanCompare`, `pensionBalance`, `purchasingPower` |
| 5 | Recht | `5` / `5` | — | `apprenticeWeek` |
| 6 | Technik | `2` / `3` | `te-qualitaetskontrolle-testverfahren` (Vergleich mit Realsituationen in Unternehmen) | `toolCompare`, `qualityControl` |

Die Inhalte zu den Kompetenzen, die keine eigene Kompetenzerwartung haben, sind in die passenden Lektionen eingebaut, im M-Zug etwa Erwerbs- und Nichterwerbsarbeit (`bo-lebensplan-startposition`), die Bewerbung um einen Praktikumsplatz (`bo-betriebspraktikum-reflexion`) sowie schulische und betriebliche Berufsbildungsgänge (`bo-berufsberatung-informationen`, `bo-aus-weiter-fortbildung`).

Die Unterschiede folgen dem Wortlaut: In LB 3 hat die Regelklasse eine einzige Kompetenzerwartung (begründete Berufsentscheidung auf Grundlage eines dokumentierten Berufswahlprozesses), der M-Zug sechs (Lebensplanentwurf, mindestens einwöchiges Betriebspraktikum, Startposition und Hindernisse, Berufsberatung mit Profilvergleich, Bewerbungsmappe und Vorstellungsgespräch, regionaler Arbeitsmarkt unter dem Aspekt des mittleren Schulabschlusses). In LB 1 bringt der M-Zug „ggf. eigene Themenvorschläge mit ein“, in LB 6 vergleicht er zusätzlich mit „Qualitätskontrollen oder professionellen Testverfahren“. LB 2, 4 und 5 sind in beiden Klassenarten inhaltlich gleich; LB 2 und LB 4 unterscheiden sich nur in einzelnen Formulierungen („belegen“/„schlussfolgern“, „begründen“/„erkennen“, „in geeigneter Weise“), die die Zeilen in `coverage.json` wörtlich führen.

Jede Lektion hat zwei Absätze mit Rechen- oder Fallbeispiel, einen Merksatz, einen Schnellcheck mit zwei plausiblen Fehlantworten, eine Fallwerkstatt, ein dreiteiliges SVG-Schaubild und Schreibaufgaben auf zwei Niveaus. 25 Lektionen haben Rechenaufgaben aus Generatoren auf zwei Niveaus (Niveau 1 mit Leitfragen, Niveau 2 Transfer); 12 Lektionen haben ein Labor mit erreichbarem Ziel, das zu Beginn nicht erreicht ist. Jeder Lernbereich hat eine eigene Akzentfarbe.

## 3. Unterrichtsbegleitende Kompetenzen (`status: "supported"`)

Was nur im echten Leben geschieht, beansprucht die App nicht: die Projektdurchführung im Team mit den berufsorientierenden Wahlpflichtfächern, das Führen des eigenen Berufswahlportfolios und die eigene Berufsentscheidung, das Betriebspraktikum, der Termin bei der Berufsberatung, die eigene Bewerbungsmappe und das Rollenspiel zum Vorstellungsgespräch, die Recherche zum eigenen Agenturbezirk, die Betriebserkundung in Kleingruppen mit Präsentation und der reale Technikeinsatz im Projekt. Die App bereitet diese Schritte mit Fällen, Rechnungen und Laboren vor; `evidence` in `coverage.json` sagt für jede Zeile, was im Unterricht bleibt.

## 4. Rechtsgrundlagen und Zahlen, die die Lektionen nennen

Alle Normen wurden auf gesetze-im-internet.de gelesen; der Seitentitel jedes verlinkten Paragrafen wurde am 3. Dezember 2026 erneut geprüft (79 Quelllinks der App, alle Titel passend zur Beschriftung).

- **Ausbildung:** §§ 1, 10, 11, 13 bis 17, 20 bis 22 BBiG (Mindestinhalte in Textform, Pflichten, Freistellung, Zeugnis, Vergütung, Probezeit ein bis vier Monate, Kündigung).
- **Jugendarbeitsschutz:** §§ 8, 9, 11 bis 15, 19, 32 JArbSchG (8 Std. täglich und 40 Std. wöchentlich, 8,5 Std. nur als Ausgleich in derselben Woche, Anrechnung der Berufsschule, Pausen, Schichtzeit, 12 Std. Freizeit, 6 bis 20 Uhr mit Bäckerei-Ausnahme ab 16 Jahren 5 Uhr und ab 17 Jahren 4 Uhr, Fünf-Tage-Woche, Urlaub 30/27/25 Werktage, Erstuntersuchung).
- **Geldgeschäfte:** §§ 2, 104, 106, 107, 110, 1643, 1854 BGB; § 31 ZKG (Basiskonto für Verbraucherinnen und Verbraucher mit rechtmäßigem Aufenthalt in der EU); § 8 EinSiG (100.000 €); § 16 PAngV (effektiver Jahreszins); §§ 675l, 675u, 675v, 675x BGB; § 55 ZAG; §§ 312g, 312j, 355, 356 BGB (Widerruf 14 Tage ab Erhalt der Ware).
- **Arbeit und soziale Sicherung:** § 8 und § 20 SGB IV (Minijob-Grenze 603 € bei 13,90 € Mindestlohn), §§ 1, 8 AÜG (18 Monate, Gleichstellung), §§ 136, 149 SGB III (60 % bzw. 67 %), § 19 SGB II (Grundsicherungsgeld), §§ 1, 22 MiLoG (Mindestlohn erst ab 18 oder mit Berufsabschluss), § 1 StabG.

Konkrete Beitragssätze, Inflationsraten und Arbeitsmarktzahlen nennt die App nicht aus dem Gedächtnis: Rechnungen arbeiten mit ausdrücklich so bezeichneten Modellzahlen, aktuelle Werte verlinkt sie bei Destatis, EZB, Bundesagentur für Arbeit, BIBB und Deutscher Rentenversicherung.

## 5. Nachbarklassen

- **WiB 8** ([`wirtschaft-mittelschule-8`](../wirtschaft-mittelschule-8/)) führt Leittextmethode weitgehend selbständig, Betriebspraktikum mit JArbSchG (7 Std./35 Std. für Schulpraktika), Lohnabrechnung, Mindestlohn und einfachen Wirtschaftskreislauf ein. WiB 9 baut darauf auf: Leittextmethode selbständig, JArbSchG für Auszubildende (8 Std./40 Std.), Geldinstitute statt Lohnabrechnung; die Lektion `wi-geldinstitute` ergänzt den einfachen Wirtschaftskreislauf aus WiB 8 um den Geldstrom von Sparern über die Banken zu investierenden Unternehmen.
- **WiB 10** gehört zur Mittlere-Reife-Klasse M10 und wird hier nicht vorgezogen.
- Die Absätze in [`wirtschaft-mittelschule-8-coverage.md`](wirtschaft-mittelschule-8-coverage.md), die WiB 9 Verwaltung, Geldinstitute, Zahlungsverkehr, Geldanlagen, Kredite, soziale Marktwirtschaft und den Berufsausbildungsvertrag zuordnen, stimmen mit diesem Paket überein.

## 6. Bestandsabgleich vorhandener ZAM-Karten

[`replaces-de-by.json`](../wirtschaft-mittelschule-9/replaces-de-by.json) ist `"status": "proposal-only"`, `"approved": null`, mit leeren `sources` und `rows`. In `zam-os/zam` (Stand `d1fcaaa1a391c7945f55c7808a6e68bd382706df`, `tests/fixtures/curriculum/`) gibt es keine `de-by:mittelschule-*`-Zelle; die Wirtschaftszellen gehören zu Realschule und Gymnasium (u. a. `de-by:realschule-8-wirtschaft-recht-konsum-geld-jugend`, `de-by:realschule-10-wirtschaft-recht-strafrecht-arbeitsrecht-sozialstaat`, `de-by:gymnasium-9-wirtschaft-recht-arbeitsrecht-soziale-marktwirtschaft-konjunktur`, `de-by:gymnasium-11-wirtschaft-recht-vwl-vgr-ezb-geldpolitik-fiskalpolitik`) und bleiben dort, wie Thomas am 28. November 2026 für WiB 8 entschieden hat („Nachbarzellen bleiben bei ihrer Schulart“, siehe [`wirtschaft-mittelschule-8-coverage.md`](wirtschaft-mittelschule-8-coverage.md)). [`cell.json`](../wirtschaft-mittelschule-9/cell.json) deklariert `39` neue Atome und `78` neue Karten ohne `replaces` oder `retired_items`; das Mapping braucht damit keine Freigabe.

## 7. Datenschutz

Lernstand und freie Texte bleiben im `localStorage` (`wib_ms9_academy_progress_v1`). Neben jedem Textfeld erklärt ein kleiner aufklappbarer Hinweis die Speicherung; „Fortschritt zurücksetzen“ löscht Lernstand und Texte. Die App sendet keine Anfragen an Dritte; Quellen sind einfache Links.
