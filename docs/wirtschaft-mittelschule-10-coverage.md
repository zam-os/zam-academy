# Wirtschaft und Beruf 10 Mittelschule · Lehrplanabdeckung und Bestandsabgleich

Stand: 5. Dezember 2026 (`version: "0.0"`, Lehrkraftprüfung und Erklärvideos noch offen).

## 1. Amtliche Lehrplanquelle und Wortlautprüfung

Das Paket deckt **Wirtschaft und Beruf (WiB) 10** an der bayerischen Mittelschule ab. WiB 10 wird **nur in der Mittlere-Reife-Klasse (M10)** unterrichtet; die Regelklasse endet mit WiB 9 (der Fachlehrplan `mittelschule/10/wib/regelklasse` existiert nicht und leitet auf die Startseite um). Das Paket umfasst `22` Lektionen über alle fünf Lernbereiche.

Der Fachlehrplan wurde direkt von lehrplanplus.bayern.de abgerufen (`curl -A "Mozilla/5.0"`, kein Wayback-Snapshot nötig), byte-genau als Fixture in `wirtschaft-mittelschule-10/tests/fixtures/wib10-mittlere-reife-klasse.html` gesichert und mit [`wirtschaft-mittelschule-10/scripts/check-curriculum.mjs`](../wirtschaft-mittelschule-10/scripts/check-curriculum.mjs) gegen [`coverage.json`](../wirtschaft-mittelschule-10/coverage.json) geprüft: `17 verbatim competence rows (all M10), 0 not found; the curriculum SHA-256 hash matches.`

| Klassenart | Amtliche Quelle | SHA-256 des Abrufs | Kompetenzerwartungen | Lektionen |
| --- | --- | --- | --- | --- |
| Mittlere-Reife-Klasse (M10) | [WiB M10](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/10/wib/mittlere-reife-klasse) | `500f060f00661406ebace8eacfda2c8f1753b787553f732527c12a6237779b62` | `17` (`9 implemented`, `8 supported`) | `22` |

Die Fachlehrplan-Seite nennt keine Stundenzahlen je Lernbereich; die Stundentafel steht in [BayMSO Anlage 1](https://www.gesetze-bayern.de/Content/Document/BayMSO-ANL_1) und weist für Wirtschaft und Beruf in Jahrgangsstufe 10 zwei Wochenstunden aus (Fassung mit Geltung ab 01.08.2026, abgerufen am 5. Dezember 2026).

## 2. Lernbereiche und Lektionen

| LB | Lernbereich | Lektionen M10 | Labore |
| --- | --- | --- | --- |
| 1 | Projekt | `2` (`pr-schuelerfirma-handlung`, `pr-leittext-selbstaendig`) | — |
| 2 | Berufsorientierung | `6` (`bo-berufswahlportfolio`, `bo-wege-nach-mittlerem-abschluss`, `bo-arbeitsmarkt-beratung`, `bo-existenzgruendung`, `bo-bewerbungsmappe`, `bo-vorstellungsgespraech`) | `startupPlan` |
| 3 | Wirtschaft | `9` (`wi-region-unternehmen`, `wi-standortfaktoren`, `wi-strukturwandel`, `wi-standortsicherung`, `wi-global-verflechtung`, `wi-innovation-wettbewerb`, `wi-rechtsformen-gmbh-ag`, `wi-boerse-aktie`, `wi-aktien-chancen-risiken`) | `locationCompare`, `stockCourse`, `aktienMix` |
| 4 | Recht | `4` (`re-buergerliches-oeffentliches-recht`, `re-handlungsfreiheit`, `re-gerichte-rechtsdurchsetzung`, `re-vertragsfreiheit`) | — |
| 5 | Technik | `1` (`te-innovation-wirtschaft`) | `automationShift` (Wiederholung aus WiB 9) |

Jede Lektion hat zwei Absätze mit Rechen- oder Fallbeispiel, einen Merksatz, einen Schnellcheck mit zwei plausiblen Fehlantworten, eine Fallwerkstatt, ein dreiteiliges SVG-Schaubild und Schreibaufgaben auf zwei Niveaus. 19 Lektionen haben Rechenaufgaben aus Generatoren auf zwei Niveaus (Niveau 1 mit Leitfragen, Niveau 2 Transfer); 5 Lektionen haben ein Labor mit erreichbarem Ziel, das zu Beginn nicht erreicht ist. Jeder Lernbereich hat eine eigene Akzentfarbe. Die drei Lektionen ohne Rechenaufgabe (`bo-vorstellungsgespraech`, `re-buergerliches-oeffentliches-recht`, `re-handlungsfreiheit`) tragen ihre Kompetenz über Fallwerkstatt und Schreibaufgaben, wie es der Lehrplan nahelegt (Erproben, Unterscheiden, Ableiten).

## 3. Unterrichtsbegleitende Kompetenzen (`status: "supported"`)

Was nur im echten Leben geschieht, beansprucht die App nicht: die Projektdurchführung im Team mit einer echten Schülerfirma oder einem Planspiel, das Führen des eigenen Berufswahlportfolios und der eigene Lebensplanentwurf, die eigene Recherche im Agenturbezirk und der Beratungstermin, die eigene Bewerbungsmappe und das echte Erproben des Vorstellungsgesprächs, die Recherche zu echten Unternehmen, Maßnahmen, Verflechtungen und Innovationsbeispielen der eigenen Region. Die App bereitet diese Schritte mit Fällen, Rechnungen und Laboren vor; `evidence` in `coverage.json` sagt für jede Zeile, was im Unterricht bleibt.

## 4. Rechtsgrundlagen und Zahlen, die die Lektionen nennen

Alle Normen wurden auf gesetze-im-internet.de gelesen; der Seitentitel jedes verlinkten Quelllinks wurde am 5. Dezember 2026 erneut geprüft (alle Titel passend zur Beschriftung). Die bpb-Lexikonartikel und die Seiten der Bundesagentur für Arbeit, des Kultusministeriums und der Deutschen Börse wurden ebenfalls abgerufen und ihre Titel gelesen.

- **Rechtsformen:** § 5 GmbHG (Stammkapital mindestens 25.000 €, Summe der Geschäftsanteile = Stammkapital), §§ 7, 8 AktG (Grundkapital mindestens 50.000 €, Stückaktie anteilig mindestens 1 €), §§ 105, 161 HGB (OHG, KG), § 705 BGB (GbR), § 1 GewO (Gewerbefreiheit).
- **Recht:** Art. 2 Abs. 1 GG (freie Entfaltung der Persönlichkeit mit den drei Schranken Rechte anderer, verfassungsmäßige Ordnung, Sittengesetz), Art. 91a GG (Gemeinschaftsaufgabe regionale Wirtschaftsstruktur), §§ 134, 138, 145 BGB (Verbot, Sittenwidrigkeit/Wucher, Bindung an den Antrag), § 91 ZPO (Kostenpflicht der unterliegenden Partei), §§ 67, 68 OWiG (Einspruch gegen den Bußgeldbescheid binnen zwei Wochen bei der erlassenden Behörde; Entscheidung durch das Amtsgericht), GKG Anlage 2 (Gebührentabelle, Fundstelle BGBl. 2025 I Nr. 109) und Anlage 1 (KV 1100 Mahnverfahren 0,5 mindestens 38 €, KV 1210 Verfahren 3,0). Der Weg gegen einen Bußgeldbescheid ist der Einspruch zum Amtsgericht (OWiG); Widerspruch und Verwaltungsgericht gelten für Verwaltungsbescheide wie die Baugenehmigung, das Strafgericht für Strafsachen.
- **Bildungswege:** Fachoberschule, Berufsoberschule und Fachschule nach den Seiten des Bayerischen Kultusministeriums; Aufstiegs-BAföG. FOS und BOS sind gestuft: nach der 12. Jahrgangsstufe (Fachabiturprüfung) die Fachhochschulreife, nach der 13. (Abiturprüfung) die fachgebundene Hochschulreife, mit Nachweis einer zweiten Fremdsprache die allgemeine Hochschulreife. Die Fallwerkstatt trennt deshalb Hochschulreife (13. Klasse), Fachhochschulreife (12. Klasse) und berufliche Ausbildung/Aufstieg.
- **Prüfungsrelevanz:** Alle 22 Atome tragen `exam_relevant: true`, weil die Abschlussprüfung der Mittelschule nach MSO § 29 Abs. 3 Nr. 4 eine Projektprüfung mit Lerninhalten des Fachs Wirtschaft und Beruf umfasst (live auf gesetze-bayern.de gelesen). Das weicht bewusst von der WiB-7/8/9-Familie (`false`) ab, deren Abschlussprüfung ohne WiB-Prüfung stattfindet; in M10 ist WiB Teil der Projektprüfung.

Konkrete Börsenkurse, Förderbeträge, Regionalzahlen und Renditen nennt die App nicht aus dem Gedächtnis: Rechnungen arbeiten mit ausdrücklich so bezeichneten Modellzahlen (etwa der erfundene Zehnjahres-Kursverlauf, die angenommenen Renditen und schlechten Jahre der Anlagen, die Modellregion Musterfeld). Aktuelle Außenhandelsdaten verlinkt die App beim Statistischen Bundesamt, echte Kurse bei der Deutschen Börse. Die Gerichtskostenrechnung nutzt die geprüfte GKG-Tabelle; die Anwaltskosten sind ausdrücklich als angenommene Modellwerte bezeichnet.

## 5. Nachbarklassen

- **WiB 9** ([`wirtschaft-mittelschule-9`](../wirtschaft-mittelschule-9/)) führt im M-Zug Berufswahlportfolio, Lebensplan und Startposition, Betriebspraktikum, Berufsberatung, Bewerbungsmappe und Vorstellungsgespräch sowie den regionalen Arbeitsmarkt unter dem Aspekt des mittleren Schulabschlusses ein. WiB 10 baut darauf auf: Der Berufswahlprozess wird **abschließend** verwaltet, das berufliche Spektrum **nach dem mittleren Schulabschluss** erweitert (FOS, BOS, Fachschule), der Markt **überregional** betrachtet, die Bewerbungsmappe **überarbeitet** und die Existenzgründung als Langzeitziel neu erarbeitet. Die Sektorenanteile und das Automatisierungsmodell werden aus WiB 9 wiederholt und vertieft.
- **WiB 10 gehört zur Mittlere-Reife-Klasse M10**; die Regelklasse R10 hat kein WiB. Das Paket beansprucht keine Regelklassen-Lektionen.
- Die Realschule (`bwr-realschule-10`) und das Gymnasium (`wirtschaft-recht-gymnasium-10`) haben eigene Fachlehrpläne und bleiben bei ihrer Schulart.

## 6. Bestandsabgleich vorhandener ZAM-Karten

[`replaces-de-by.json`](../wirtschaft-mittelschule-10/replaces-de-by.json) ist `"status": "proposal-only"`, `"approved": null`, mit leeren `sources` und `rows`. In `zam-os/zam` (Stand `e6a235f75fe87b9d57af38bd61011027b891492c`, `tests/fixtures/curriculum/` und `src/kernel/library/bundled-cells.ts`) gibt es keine `de-by:mittelschule-*`-Zelle; die Wirtschaftszellen gehören zu Realschule und Gymnasium (u. a. `de-by:realschule-8-wirtschaft-recht-konsum-geld-jugend`, `de-by:realschule-10-wirtschaft-recht-strafrecht-arbeitsrecht-sozialstaat`, `de-by:gymnasium-9-wirtschaft-recht-arbeitsrecht-soziale-marktwirtschaft-konjunktur`, `de-by:gymnasium-10-wirtschaft-recht-bgb-vertragsrecht-unternehmen`, `de-by:gymnasium-11-wirtschaft-recht-vwl-vgr-ezb-geldpolitik-fiskalpolitik`) und bleiben dort, wie Thomas am 28. November 2026 für WiB 8 entschieden hat („Nachbarzellen bleiben bei ihrer Schulart“, siehe [`wirtschaft-mittelschule-8-coverage.md`](wirtschaft-mittelschule-8-coverage.md)). Die Academy-Zellen `wirtschaft-mittelschule-7/8/9` sind eigene Pakete, keine `de-by`-Altzellen. [`cell.json`](../wirtschaft-mittelschule-10/cell.json) deklariert `22` neue Atome und `44` neue Karten ohne `replaces` oder `retired_items`; das Mapping braucht damit keine Freigabe.

## 7. Datenschutz

Fortschritt und eigene Begründungstexte bleiben ausschließlich lokal im `localStorage` (`wib_ms10_academy_progress_v1`), getrennt nach Benutzerkonto des Geräts, Browser, Profil und Herkunft. Die App liest, bewertet oder verschickt diese Texte nicht. „Fortschritt zurücksetzen“ löscht den Lernstand und alle eigenen Texte. Wird ein Benutzerkonto von mehreren Lernenden gemeinsam genutzt, sollten Lernstand und Texte am Ende einer Sitzung gelöscht werden. Es gibt keine externen Laufzeitanfragen, Konten oder Telemetrie; Lehrkraft-Videos sind nicht eingebunden.
