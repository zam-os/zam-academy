# Chemie 12 Berufsoberschule: Lehrplan, Umfang und Nachweise

Stand: 13. Dezember 2026. Das Paket umfasst 49 Lektionen in 7 Etappen mit 49 Atomen und 147 Karten.

## Offizielle Grundlage

LehrplanPLUS führt für Chemie 12 an der Berufsoberschule drei Fachlehrpläne, alle gültig ab Schuljahr 2018/19. Sie wurden am 13.12.2026 direkt mit einem Browser-User-Agent abgerufen (keine Archivfassung); die Seiten liegen gzip-komprimiert in `chemie-bos-12/tests/fixtures/`, die SHA-256-Hashes der **entpackten** HTML-Bytes stehen als `curriculum_sha256` in [coverage.json](../chemie-bos-12/coverage.json).

| Ausbildungsrichtung | Fachlehrplan | SHA-256 |
| --- | --- | --- |
| Technik (T) | [bos/12/chemie/t](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/chemie/t) | `5443b990…91d15ce3` |
| Agrarwirtschaft, Bio- und Umwelttechnologie (ABU) | [bos/12/chemie/abu](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/chemie/abu) | `cab19aab…41d723ff` |
| Gesundheit (GH) | [bos/12/chemie/gh](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/chemie/gh) | `ac722255…f6a41047` |

Die Adressen `bos/12/chemie`, `…/s`, `…/w` und `…/iw` liefern nur die Startseite. Für die Ausbildungsrichtungen Sozialwesen (S), Wirtschaft und Verwaltung (W) sowie Internationale Wirtschaft (IW) sieht LehrplanPLUS statt des Pflichtfachs Chemie 12 das eigenständige erweiternde Wahlpflichtfach [Aspekte der Chemie 12](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/aspekte_der_chemie) vor (ACh12 LB 1–5; inhaltlich deckungsgleich mit GH LB 1–5 ohne Organik). Es wird hier bewusst als eigenes Wahlpflichtfach abgegrenzt.

| Lernbereich | T | ABU | GH | Lektionen |
| --- | --- | --- | --- | --- |
| Wie Chemiker denken und arbeiten | LB 1 (ohne Stundenangabe), 12 Erwartungen | LB 1, 13 | LB 1, 11 | 5 |
| Aufbau des Periodensystems | LB 2 (ca. 6 Std.), 3 | LB 2 (6), 3 | LB 2 (6), 3 | 4 |
| Salze und Ionenbindung | LB 3 (12), 8 | LB 3 (14), 8 | LB 3 (12), 8 | 6 |
| Molekulare Stoffe und Elektronenpaarbindung | LB 4 (12), 6 | LB 4 (14), 6 | LB 4 (14), 6 | 11 |
| Säure-Base-Reaktionen | LB 5 (14), 6 | LB 5 (16), 7 | LB 5 (12), 6 | 6 |
| Funktionelle Gruppen, Ester und Biomoleküle | LB 6 (12), 5 | LB 6 (18), 5 | LB 6 (12), 3 | 10 (T 5, ABU 6, GH 6) |
| Reaktionsgeschwindigkeit und chemisches Gleichgewicht | – | LB 7 (16), 7 | – | 7 |

Zusammen 126 Kompetenzerwartungen (T 40, ABU 49, GH 37). Sie stehen wortgleich in `coverage.json`. Geprüft wird das mit `node scripts/check-curriculum.mjs` im Paket, das sowohl jede Zeile aus `coverage.json` im Text der entpackten Seite sucht als auch rückwärts prüft, dass keine Kompetenzerwartung aus den Fixtures fehlt, und die SHA-256 der entpackten HTML-Bytes vergleicht. Ergebnis am 13.12.2026: `T: 40 verbatim competence rows (40 in fixture), 0 not found, 0 uncovered; SHA-256 matches.`, `ABU: 49 … (49 in fixture)`, `GH: 37 … (37 in fixture)`. `tests/curriculum.test.ts` prüft die Zeilenzahlen, dass jede Lektion jeder Ausbildungsrichtung in einer Zeile dieser Richtung vorkommt und dass jede Zeile auf mindestens eine Lektion desselben Lernbereichs verweist.

## Was das Paket leistet und was im Unterricht bleibt

- `implemented` (84 Zeilen): Erklärung, Modell oder Werkstatt und Aufgaben decken die Erwartung ab.
- `supported` (42 Zeilen): Das Paket liefert Fachwissen, ein interaktives Modell und Übungen zur Planung, Auswertung und Deutung; die praktische Tätigkeit selbst geschieht im Fachraum. Das betrifft Gefahrstoffrecherche im Sicherheitsdatenblatt und Entsorgung im Fachraum, Molekülbaukästen, selbstständige Quellenbeschaffung sowie alle Erwartungen, die eigene Schülerexperimente oder Ableitungen aus experimentellen Beobachtungen verlangen (Salzbildung, Microscale-Elektrolyse, Destillation Ethanol/Wasser, Indikatoren, Springbrunnenversuch, Reversibilität bei NH₄Cl, Neutralisation, Lösungsmittelversuche, Esterkondensation und Versuche zur Reaktionsgeschwindigkeit in ABU).

## Fachliche Entscheidungen

**Drei Fachlehrpläne, eine deckungsgleiche Etappennummerierung.** In jeder Ausbildungsrichtung entspricht Etappe `k` genau Lernbereich `k` (T: Etappen 1–6 = 36 Lektionen; ABU: Etappen 1–7 = 45 Lektionen; GH: Etappen 1–6 = 36 Lektionen). LB 1 bis LB 5 sind weitgehend gemeinsam; Unterschiede werden präzise gebunden: `schmier-loesemittel` (T, ABU), `korrespondierende-paare` (nur ABU in LB 5), in LB 6 gemeinsame Grundlagen zu funktionellen Gruppen und IUPAC-Nomenklatur (alle drei Richtungen), Lösungsmittel/Erdöl/Esterkondensation (T, ABU), Esterhydrolyse/Verseifung (ABU) sowie Kondensation und Biomoleküle (GH), und in LB 7 Kinetik, chemisches Gleichgewicht, MWG, K_S/K_B und pH-Berechnung (ABU).

**pH-Skala in LB 5 vs. pH-Berechnung in LB 7 (ABU).** In LB 5 aller drei Fachlehrpläne schränkt der Lehrplan ein: „pH-Skala zur Einschätzung des Charakters einer Lösung … (keine quantitativen Zusammenhänge)“. Die Lektion `indikatoren-ph` hält diese Grenze konsequent ein. Erst in LB 7 (nur ABU) führt `ionenprodukt-ph-berechnung` das Ionenprodukt des Wassers (`K_W = 10⁻¹⁴ mol²/L²`), `pH + pOH = 14` sowie die schulüblichen Näherungsformeln für starke und schwache Säuren und Basen ein. Die Rechenaufgaben zu schwachen Säuren und Basen bleiben strikt im Gültigkeitsbereich der Näherungsformel (Protolysegrad unter 5 %, Abweichung zur exakten quadratischen Gleichung unter 0,01 pH-Einheiten); das Labor zeigt für stark verdünnte Lösungen den exakten Wert und weist auf die Grenze der Näherung hin.

**Prüfungsrelevanz (`exam_relevant: false`).** Nach Anlage 2 der bayerischen FOBOSO ist Chemie in der 12. Klasse der Berufsoberschule in den Ausbildungsrichtungen T, ABU und GH das zweite Profilfach (Profilfach 2), nicht das schriftliche Fachabitur-Prüfungsfach (schriftliches Profilfach 1 ist Physik in T, Biologie in ABU bzw. Gesundheitswissenschaften in GH). Alle Lehrplan-Bindungen in `cell.json` tragen deshalb `exam_relevant: false`.

**Zahlenwerte.** Elektronegativitäten sind die gerundeten Pauling-Werte des Schultafelwerks (H 2,1, C 2,5, N 3,0, O 3,5, Cl 3,0). Das molare Volumen beträgt 22,4 L/mol bei 0 °C und 24,0 L/mol bei 20 °C (1013 hPa). Die LMIV-Energiefaktoren sind 17 kJ/g (Kohlenhydrate, Proteine) und 37 kJ/g (Fette). Beim Estergleichgewicht (Ethansäure + Ethanol) wird der schulübliche Referenzwert `K_c = 4` verwendet; `pK_S`- und `pK_B`-Werte stammen aus dem Schultafelwerk (Essigsäure 4,75, Ameisensäure 3,75, Citronensäure 1. Stufe 3,1, Phosphorsäure 1. Stufe 2,1, Kohlensäure 1. Stufe 6,5, Ammoniak `pK_B = 4,75`).

## Nachbarjahrgänge

Am 13.12.2026 wurden auch die Fachlehrpläne BOS 13 Chemie abgerufen (`bos/13/chemie/t`: Biomoleküle, Polymere, Stoffe mit delokalisierten Elektronensystemen; `bos/13/chemie/abu`: Biomoleküle und Tenside, Polymere, Stoffe mit delokalisierten Elektronensystemen; für GH gibt es kein Chemie 13, und für BOS 10/11 gibt es keine Fachlehrpläne Chemie). Themen der 13. Klasse (Polymere, Stoffe mit delokalisierten Elektronensystemen wie Farbstoffe, Tenside in ABU, Biomoleküle in T/ABU) werden bewusst nicht vorweggenommen; mesomere Grenzformeln einfacher anorganischer Moleküle (z. B. Schwefeltrioxid) sind dagegen regulärer Inhalt von C12 LB 4, und Biomoleküle stehen in GH regulär bereits in C12 LB 6.

## Quellen

Die App verlinkt im Fuß nur die drei offiziellen Fachlehrpläne. Ihre Seitentitel wurden am 13.12.2026 mit `curl`/Python gelesen: dreimal „LehrplanPLUS - Berufsoberschule - 12 - Chemie - Fachlehrpläne“. Erklärvideos folgen gemäß `AGENTS.md` Abschnitt 4 in einem eigenen Schritt.

## Bestandsabgleich der alten Karten

In `zam-os/zam` gibt es keine `de-by`-Zellen für Chemie an der Berufsoberschule (oder Fachoberschule). Geprüft am 13.12.2026 über `gh api 'repos/zam-os/zam/git/trees/main?recursive=1'` für `tests/fixtures/curriculum/`: Einzige BOS-Zelle ist `de-by-bos-10-optik-kvt.json`. Das Paket hat deshalb kein `replaces-de-by.json`, kein `retired_items` und kein `scripts/validate-migration.mjs`; die Zelle deklariert keine `replaces`. Inhaltlich verwandte Alt-Zellen anderer Schularten (`de-by:gymnasium-12-chemie-chemisches-gleichgewicht-…`, `de-by:gymnasium-12-chemie-saeure-base-gleichgewichte-…`, `de-by:gymnasium-10-chemie-…`, `de-by:gymnasium-9-chemie-…`, `de-by:realschule-10-chemie-…`) gehören zu Gymnasium bzw. Realschule und bleiben dort (keine schulartübergreifende Übernahme).
