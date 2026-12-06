# Chemie 11 Fachoberschule: Lehrplan, Umfang und Nachweise

Stand: 6. Dezember 2026. Das Paket umfasst 49 Lektionen in 8 Etappen mit 49 Atomen und 147 Karten.

## Offizielle Grundlage

LehrplanPLUS führt für Chemie 11 an der Fachoberschule drei Fachlehrpläne, alle gültig ab Schuljahr 2017/18. Sie wurden am 6.12.2026 direkt mit einem Browser-User-Agent abgerufen (keine Archivfassung); die Seiten liegen gzip-komprimiert in `chemie-fos-11/tests/fixtures/`, ihre SHA-256 stehen als `curriculum_sha256` in [coverage.json](../chemie-fos-11/coverage.json).

| Ausbildungsrichtung | Fachlehrplan | SHA-256 |
| --- | --- | --- |
| Technik (T) | [fos/11/chemie/t](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/chemie/t) | `3ab28382…1817d910` |
| Agrarwirtschaft, Bio- und Umwelttechnologie (ABU) | [fos/11/chemie/abu](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/chemie/abu) | `c4ba17a3…5af293de` |
| Sozialwesen (S) | [fos/11/chemie/s](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/chemie/s) | `2d89d286…4d55606d` |

Die Adressen `fos/11/chemie`, `…/g`, `…/ges`, `…/w` und `…/iw` liefern nur die Startseite; für andere Ausbildungsrichtungen gibt es keinen Fachlehrplan Chemie 11.

| Lernbereich | T | ABU | S | Lektionen |
| --- | --- | --- | --- | --- |
| Wie Chemiker denken und arbeiten | LB 1 (begleitend), 11 Erwartungen | LB 1, 11 | LB 1, 11 | 5 |
| Aufbau des Periodensystems | LB 2 (ca. 6 Std.), 3 | LB 2 (6), 3 | LB 2 (6), 3 | 4 |
| Salze und Ionenbindung | LB 3 (14), 7 | LB 3 (14), 7 | LB 3 (12), 8 | 6 |
| Molekulare Stoffe und Elektronenpaarbindung | LB 4 (14), 6 | LB 4 (14), 6 | LB 4 (14), 6 | 11 (davon Destillation für T und ABU in LB 7) |
| Stöchiometrie | LB 5 (6), 3 | LB 5 (6), 3 | – | 4 |
| Säure-Base-Reaktionen | LB 6 (16), 7 | LB 6 (16), 7 | LB 5 (12), 6 | 6 |
| Biomoleküle | – | – | LB 6 (12), 6 | 6 |
| Chemisches Praktikum | LB 7 (in LB 1–6 eingerechnet), 15 | LB 7, 14 | – | 7 |

Zusammen 143 Kompetenzerwartungen (T 52, ABU 51, S 40). Sie stehen wortgleich in `coverage.json`. Geprüft wird das mit `node scripts/check-curriculum.mjs` im Paket, das jede Zeile im Text der gespeicherten Seite sucht und die SHA-256 vergleicht. Ergebnis am 6.12.2026: `T: 52 verbatim competence rows, 0 not found; SHA-256 matches.`, `ABU: 51 …, 0 not found`, `S: 40 …, 0 not found`. `tests/curriculum.test.ts` prüft die Zeilenzahlen, dass jede Lektion jeder Ausbildungsrichtung in einer Zeile dieser Richtung vorkommt und dass jede Zeile außerhalb von LB 7 auf eine Lektion desselben Lernbereichs verweist.

## Was das Paket leistet und was im Unterricht bleibt

- `implemented` (100 Zeilen): Erklärung, Modell oder Werkstatt und Aufgaben decken die Erwartung ab.
- `supported` (43 Zeilen): Das Paket liefert Fachwissen, ein Modell und Übungen zur Planung, Auswertung und Deutung; die Tätigkeit selbst geschieht im Fachraum. Das betrifft alle Zeilen des Chemischen Praktikums (T, ABU) und in allen Richtungen die Schülerexperimente (Salzbildung, Neutralisation, Seife, Denaturierung), die Recherche im Sicherheitsdatenblatt, Molekülbaukästen und Programme zur Moleküldarstellung.

## Fachliche Entscheidungen

**Drei Fachlehrpläne, drei Pfade.** T und ABU sind fast gleich; sie unterscheiden sich in LB 4 (Eignung als Schmiermittel bzw. als Lösungsmittel), in den Kontexten der Stöchiometrie (großtechnisch bzw. agrar-, bio- und umwelttechnisch) und im Praktikum (Pflanzenfarbstoffe und Acidität von Alkoholen und Carbonsäuren nur in T). S hat keine Stöchiometrie und kein Chemisches Praktikum, dafür Biomoleküle; die Schülerexperimente stehen bei S in den Lernbereichen selbst. Die App wählt die Ausbildungsrichtung im Lernpfad (Voreinstellung T); die Rechenaufgaben der Stöchiometrie ziehen ihren Kontext aus der gewählten Richtung.

**Chemisches Praktikum.** Der Fachlehrplan sagt, die Stunden des Praktikums seien in LB 1 bis 6 eingerechnet. Zeilen von LB 7 verweisen deshalb auch auf Lektionen anderer Lernbereiche (etwa Elektrolyse, Ionengitter, Indikatoren); eigene Lektionen gibt es für Laborgeräte, Ölfleckversuch, Ionennachweise, Blattfarbstoffe, Maßlösungen, Titration und Acidität. Die Destillation steht didaktisch in Etappe 4, weil sie mit Wasserstoffbrücken gedeutet wird; sie ist für T und ABU an LB 7 und für S an LB 4 gebunden, wo der Fachlehrplan S sie als Schülerexperiment nennt.

**pH-Skala als einfaches Hilfsmittel.** Die Kompetenzerwartung lautet in allen drei Fachlehrplänen „verwenden die pH-Skala als einfaches Hilfsmittel zur quantitativen Angabe des sauren, neutralen oder basischen Charakters von Lösungen“. Die Inhalte zu den Kompetenzen grenzen das ein: „pH-Skala zur Einschätzung des Charakters einer Lösung (stark sauer, schwach sauer, neutral, schwach basisch, stark basisch; keine quantitativen Zusammenhänge)“ und beim Universalindikator „keine Verwendung des pH-Werts als Maß für die Konzentration an Oxonium-Ionen“ (T und ABU: „noch keine …“). Das Paket ordnet Lösungen mit pH-Werten ein (stark sauer bis stark basisch), rechnet aber keine pH-Werte und spricht nicht vom Faktor zehn. Gleichgewichte, Säurekonstanten und Puffer gehören in Chemie 12 (T, ABU: „Reaktionsgeschwindigkeit und chemisches Gleichgewicht“); der Doppelpfeil zeigt nur die Umkehrbarkeit.

**Zahlenwerte.** Elektronegativitäten sind die gerundeten Pauling-Werte des Schultafelwerks (H 2,1, C 2,5, N 3,0, O 3,5, Cl 3,0), wie in den Chemie-Paketen des Gymnasiums. Das molare Volumen beträgt 22,4 L/mol bei 0 °C und 24,0 L/mol bei 20 °C, jeweils 1013 hPa. Die Energiefaktoren (17 und 37 kJ/g) stammen aus der Lebensmittelinformationsverordnung. Siedetemperaturen und Löslichkeiten der Alkane und Alkanole sind gerundete Tabellenwerte. Benzin wird als Octan mit 0,74 kg/L modelliert. Der Ölfleckversuch rechnet mit einer Lösung 1 : 1000 und dem Würfelmodell; die Siedetemperaturen der Ethanol-Wasser-Gemische (etwa 92 °C bei 10 %, 84 °C bei 40 %) sind gerundet. Aktuelle Emissions- oder Nitratwerte nennt das Paket nicht.

**Über den Wortlaut hinaus, klein gehalten.** Verzweigte Alkane (2-Methylpropan) erscheinen als Beispiel der IUPAC-Regeln, Zersetzungsspannung und Gegenstromkühler als Begriffe im Praktikum.

## Nachbarjahrgänge

Am 6.12.2026 wurden auch die Fachlehrpläne Chemie 12 (T, ABU: Funktionelle Gruppen und Reaktionsmechanismen, Reaktionsgeschwindigkeit und chemisches Gleichgewicht, Redoxreaktionen und Elektrochemie) und Chemie 13 (T: Biomoleküle, Polymere, Stoffe mit delokalisierten Elektronensystemen; ABU: Biomoleküle und Tenside, Polymere, delokalisierte Systeme) abgerufen. Nichts davon wird vorweggenommen; Oxidationszahlen, Reaktionsmechanismen, Massenwirkungsgesetz und galvanische Zellen fehlen bewusst. Für S gibt es kein Chemie 12. Das Paket baut auf Grundwissen der Mittleren Reife auf (Teilchenmodell, Stoffgemische) und führt alles, was die Fachlehrpläne nennen, selbst ein, weil Schülerinnen und Schüler aus verschiedenen Schularten kommen.

## Quellen

Die App verlinkt nur die drei Fachlehrpläne (im Fuß der Seite). Ihre Seitentitel wurden am 6.12.2026 mit `curl` gelesen: dreimal „LehrplanPLUS - Fachoberschule - 11 - Chemie - Fachlehrpläne“. Erklärvideos folgen gemäß `AGENTS.md` Abschnitt 4 in einem eigenen Schritt.

## Bestandsabgleich der alten Karten

In zam-os/zam gibt es keine `de-by`-Zellen für Chemie an der Fachoberschule oder Berufsoberschule. Geprüft am 6.12.2026 über den Baum von `main` (`tests/fixtures/curriculum/`, 270 Dateien; einzige BOS-Zelle ist `de-by-bos-10-optik`) und `src/kernel/library/bundled-cells.ts`. Das Paket hat deshalb kein `replaces-de-by.json`, kein `retired_items` und kein `scripts/validate-migration.mjs`; die Zelle deklariert keine `replaces`. Inhaltlich benachbarte Gymnasialzellen (`de-by-gymnasium-12-chemie-saeure-base-gleichgewichte-…`, `…-elektrochemie-…`) gehören zum Gymnasium und bleiben dort; ob eine davon später dieser Zelle zugeordnet werden soll, ist eine Frage für Thomas.
