# Politik und Gesellschaft 12 Gymnasium – Lehrplanabgleich & Bestandszuordnung

Stand des Abgleichs: **9. Dezember 2026**.

## 1. Abgedeckte Fachlehrpläne (LehrplanPLUS Bayern)

Das Paket deckt beide offiziellen Fachlehrpläne der Jahrgangsstufe 12 im Fach Politik und Gesellschaft am bayerischen Gymnasium ab:

| Anforderungsniveau | Offizielle URL | Abruf | SHA-256 | KEs | Lektionen |
| --- | --- | --- | --- | --- | --- |
| Grundlegend (`gA`), LB 1–4, ca. 56 Std. | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/pug/grundlegend` | 2026-12-09, direkt | `7affc0d848dc13bb33c656691fa3385f838ff0cae5d75e08abdea0976dd06b94` | 30 (LB 1: 7, LB 2: 9, LB 3: 10, LB 4: 4) | 28 gemeinsame |
| Erhöht (`eA`), LB 1–5, ca. 112 Std. | `https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/pug/erhoeht` | 2026-12-09, direkt | `23540e8e2bfd02aaeba230aeacdb53fd4fd039ce06b75ae47fb0914ca7dc02b9` | 49 (LB 1: 12, LB 2: 13, LB 3: 6, LB 4: 13, LB 5: 5) | 48 (28 + 20 eA) |

Beide Seiten liegen byte-genau in `politik-gymnasium-12/tests/fixtures/`. `node politik-gymnasium-12/scripts/check-curriculum.mjs` prüft beide Hashes und sucht jede Kompetenzerwartung (Leerraum normalisiert) im Seitentext: **`79 verbatim competence rows (30 gA, 49 eA), 0 not found`**.

**Gliederung.** Die Lernbereichsnummern unterscheiden sich: Das eA hat mit LB 3 „Politische Theorien und Utopien für die Gestaltung der Zukunft nutzen“ einen eigenen Lernbereich. Der Lernpfad folgt deshalb der eA-Gliederung in fünf Stufen; Stufe 4 (Politische Systeme) entspricht gA LB 3 / eA LB 4, Stufe 5 (Demokratieförderung) gA LB 4 / eA LB 5. Jede Lektion nennt beide Nummern im Feld `lehrplan`.

**Wortlaut.** Eine Kompetenzerwartung des eA (LB 2, KE 2) enthält auf der Lehrplanseite die Zeichenfolge „Schaubilds[/decision]“. Sie wurde wortgleich übernommen, weil `coverage.json` den Seitentext abbildet; ein Hinweis an das ISB wäre sinnvoll.

**Nachbarjahrgänge.** PuG 10 und 11 (Außenpolitik, Vereinte Nationen, Rechtsstaat, Extremismus, Populismus, Medien) werden als Rückgriffe aufgegriffen. Themen der Jahrgangsstufe 13 (Völkerrecht und internationale Konfliktbearbeitung, soziale Ungleichheit, Sozialstaat, soziologische Theorien, Modernisierung) bleiben ausgespart; ein Test (`LATER_GRADE_RE`) sichert typische Begriffe dieser Bereiche ab.

**Unterstützte statt eingelöste Kompetenzen (`status: "supported"`, 12 Zeilen).** Befragungen, Planspiel, Podiumsdiskussionen, eigene Recherchen, das Schulprojekt und Audio-/Videobeiträge finden im Unterricht statt; die App bereitet sie vor:

- `gA` LB 1, KE 6: Rechtsgrundlagen (Art. 24, 35, 87a, 115a GG, Out-of-Area-Urteil 1994, ParlBG) und Parlamentsvorbehalt werden mit Labor und Werkstatt erarbeitet; die Befragung einer Zeitzeugin oder eines Experten zu einem aktuellen Einsatz findet im Unterricht statt.
- `gA` LB 2, KE 2: pg12-eu-lebenswelt verbindet EU-Regeln im Alltag mit der quellenkritischen Lektüre des Eurobarometers und plant ein Schaubild; aktuelle Umfragewerte recherchieren die Lernenden selbst (keine Zahlen aus der App).
- `gA` LB 3, KE 2: pg12-systeme-indizes arbeitet die Kriterien von Freedom House und BTI heraus (Status-Rechner, Kriterienkatalog); die aktuelle Weltkarte werten die Lernenden auf den Herausgeberseiten aus.
- `gA` LB 3, KE 10: pg12-digitalisierung-willensbildung vergleicht Chancen und Gefahren digitaler Willensbildung in Demokratie und Diktatur und bereitet eine Podiumsdiskussion vor; die Statistik recherchieren die Lernenden, die Diskussion findet im Unterricht statt.
- `eA` LB 1, KE 8: Rechtsgrundlagen werden analysiert (Labor zu Art. 24, 35, 87a, 115a GG und ParlBG, Out-of-Area-Urteil); die Befragung einer Zeitzeugin oder eines Experten findet im Unterricht statt.
- `eA` LB 2, KE 2: pg12-eu-lebenswelt verbindet EU-Regeln im Alltag mit der quellenkritischen Lektüre des Eurobarometers und plant ein Schaubild; aktuelle Umfragewerte recherchieren die Lernenden selbst (keine Zahlen aus der App).
- `eA` LB 2, KE 6: pg12-eu-planspiel-trilog bereitet ein Planspiel vor (Phasenwerkstatt, Trilog-Simulator) und leitet die Reflexion an; das Planspiel selbst wird im Unterricht gespielt.
- `eA` LB 3, KE 6: pg12-eigene-utopie leitet das Entwickeln eigener Utopien an und prüft sie im Utopie-Prüfstand auf Realisierbarkeit und fdGO; Audio- und Videobeiträge entstehen außerhalb der App.
- `eA` LB 4, KE 2: pg12-systeme-indizes arbeitet die Kriterien von Freedom House und BTI heraus (Status-Rechner, Kriterienkatalog); die aktuelle Weltkarte werten die Lernenden auf den Herausgeberseiten aus.
- `eA` LB 4, KE 7: pg12-personalisierung erläutert Personalisierung und Präsidentialisierung mit Chancen und Gefahren; die eigene Länderrecherche führen die Lernenden außerhalb der App durch.
- `eA` LB 4, KE 10: pg12-projekt-gegen-antidemokratie bereitet das Projekt vor (Strategien gegen Parolen, Antisemitismusprävention, Schule ohne Rassismus, Projektplanung); Durchführung und Präsentation finden in der Schule statt.
- `eA` LB 4, KE 13: pg12-digitalisierung-willensbildung vergleicht Chancen und Gefahren digitaler Willensbildung in Demokratie und Diktatur und bereitet eine Podiumsdiskussion vor; die Statistik recherchieren die Lernenden, die Diskussion findet im Unterricht statt.

Aktuelle Statistiken (Eurobarometer, Freedom House, BTI, Fragile States Index, Nachrichtennutzung) werden nicht aus dem Gedächtnis angegeben; die Lektionen verlinken die Herausgeber und lassen die Werte recherchieren.

## 2. Lektionsübersicht (48 Lektionen, 48 Schaubilder, 15 Labore, 8 Kriterienkataloge, 96 ZAM-Karten)

| Stufe | Lektion (`id`) | Titel | Niveaus | Lernbereich | Labor | Kriterien |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `pg12-friedensbegriff` | Was ist Frieden? Negativer und positiver Frieden | `gA`, `eA` | LB 1 | — | — |
| 1 | `pg12-kriegsbegriff` | Kriegsbegriffe und Erscheinungsformen von Krieg | `eA` | LB 1 | — | — |
| 1 | `pg12-sicherheit-herausforderungen` | Herausforderungen für Frieden und Sicherheit im 21. Jahrhundert | `gA`, `eA` | LB 1 | — | — |
| 1 | `pg12-aussenpolitik-mittel-motive` | Mittel und Einflussfaktoren deutscher Außenpolitik | `gA`, `eA` | LB 1 | — | ✓ |
| 1 | `pg12-terrorismus-narrative` | Terrorismus: Narrative, globale Bedrohung und Bekämpfung | `eA` | LB 1 | — | — |
| 1 | `pg12-hybride-bedrohungen` | Hybride Bedrohungen einstufen: Auffälligkeit, Bedrohung oder Krieg? | `gA`, `eA` | LB 1 | `hybridEinstufungLab` | — |
| 1 | `pg12-resilienz-vernetzte-sicherheit` | Vernetzte Gefahrenanalyse und Resilienz von Staat und Gesellschaft | `eA` | LB 1 | — | — |
| 1 | `pg12-bundeswehr-parlamentsarmee` | Die Bundeswehr als Parlamentsarmee: Einsätze und ihre Rechtsgrundlagen | `gA`, `eA` | LB 1 | `bundeswehrEinsatzLab` | — |
| 1 | `pg12-waffenlieferungen` | Waffenlieferungen: Rahmenbedingungen und Zielkonflikte | `eA` | LB 1 | — | — |
| 1 | `pg12-zivile-konfliktbearbeitung` | Zivile Konfliktbearbeitung: Ablauf, Methoden und Ziele | `gA`, `eA` | LB 1 | — | — |
| 1 | `pg12-entwicklungszusammenarbeit-bmz` | Entwicklungszusammenarbeit für positiven Frieden: Initiativen des BMZ | `eA` | LB 1 | — | — |
| 1 | `pg12-konfliktzyklus-vernetzt` | Der Konfliktzyklus: Polizei, Justiz und Diplomatie im Auslandseinsatz | `eA` | LB 1 | `konfliktzyklusLab` | — |
| 2 | `pg12-europaeische-einigung` | Die europäische Einigung als Friedens- und Demokratieprojekt | `gA`, `eA` | LB 2 | — | — |
| 2 | `pg12-eu-lebenswelt` | Die EU in meiner Lebenswelt – eigene Erfahrungen und Eurobarometer | `gA`, `eA` | LB 2 | — | — |
| 2 | `pg12-eu-wertegemeinschaft` | Die EU als Wertegemeinschaft: Präambel, Art. 2 EUV und Grundrechtecharta | `gA`, `eA` | LB 2 | — | — |
| 2 | `pg12-eu-wertverstoesse` | Wenn Mitgliedstaaten Werte verletzen: Art. 7, Rechtsstaatsmechanismus und EuGH | `eA` | LB 2 | — | — |
| 2 | `pg12-eu-institutionen` | Der institutionelle Aufbau der EU nach dem Vertrag von Lissabon | `gA`, `eA` | LB 2 | — | — |
| 2 | `pg12-eu-rechtsetzung` | Rechtsetzung in der EU: Verordnung, Richtlinie, Beschluss und qualifizierte Mehrheit | `gA`, `eA` | LB 2 | `qmvRatLab` | — |
| 2 | `pg12-eu-planspiel-trilog` | Planspiel Rechtsetzung: Kompromisse im Trilog | `eA` | LB 2 | `trilogLab` | — |
| 2 | `pg12-europaeisierung-recht` | Europäisierung des Rechts: Chancen und Probleme am Beispiel | `gA`, `eA` | LB 2 | — | — |
| 2 | `pg12-eu-lobbyismus` | Interessengruppen in der EU: Lobbyismus, Verbände und NGOs | `eA` | LB 2 | — | — |
| 2 | `pg12-gasp-gsvp` | Die Gemeinsame Außen- und Sicherheitspolitik: Strukturen, Möglichkeiten, Grenzen | `gA`, `eA` | LB 2 | `gaspEntscheidLab` | — |
| 2 | `pg12-eu-demokratisierung` | Mehr Demokratie für die EU? Reformvorschläge auf dem Prüfstand | `gA`, `eA` | LB 2 | — | ✓ |
| 2 | `pg12-eu-erweiterung` | EU-Erweiterung: Kopenhagener Kriterien und Aufnahmefähigkeit | `eA` | LB 2 | — | — |
| 2 | `pg12-eu-zukunftsszenarien` | Szenarien für die Zukunft der EU | `gA`, `eA` | LB 2 | — | ✓ |
| 2 | `pg12-europaeisches-bewusstsein` | Europäisches Bewusstsein stärken | `gA`, `eA` | LB 2 | — | — |
| 3 | `pg12-individuum-staat-ideologien` | Individuum und Staat: Konservatismus, Liberalismus, Sozialismus | `eA` | LB 3 (eA) | `ideologieKompassLab` | — |
| 3 | `pg12-aufklaerung-staatstheorien` | Staatstheorien der Aufklärung: Locke, Montesquieu, Rousseau | `eA` | LB 3 (eA) | `gewaltenteilungLab` | — |
| 3 | `pg12-utopie-dystopie` | Utopien und Dystopien: Merkmale und zeitgenössische Beispiele | `eA` | LB 3 (eA) | — | ✓ |
| 3 | `pg12-prognose-politikberatung` | Utopie oder Prognose? Funktionen für die Politik | `eA` | LB 3 (eA) | — | — |
| 3 | `pg12-eigene-utopie` | Eigene Utopien entwickeln – realistisch, wünschenswert, demokratisch? | `eA` | LB 3 (eA) | `utopiePruefstandLab` | — |
| 4 | `pg12-systeme-indizes` | Demokratie und Diktatur messen: Freedom House und Transformationsindex | `gA`, `eA` | LB 3 (gA) · LB 4 (eA) | `freedomStatusLab` | ✓ |
| 4 | `pg12-dimensionen-herrschaft` | Sechs Dimensionen von Herrschaft: Demokratie, autoritäres und totalitäres Regime | `gA`, `eA` | LB 3 (gA) · LB 4 (eA) | `herrschaftsDimensionenLab` | — |
| 4 | `pg12-menschenrechte-norm-realitaet` | Menschenrechte: Verfassungsnorm und Verfassungsrealität | `gA`, `eA` | LB 3 (gA) · LB 4 (eA) | — | — |
| 4 | `pg12-parlamentarisch-praesidentiell` | Parlamentarisches und präsidentielles Regierungssystem im Vergleich | `gA`, `eA` | LB 3 (gA) · LB 4 (eA) | `regierungssystemLab` | — |
| 4 | `pg12-semipraesidentiell` | Das semipräsidentielle System: Frankreich und die Kohabitation | `eA` | LB 3 (gA) · LB 4 (eA) | — | — |
| 4 | `pg12-systemempfehlung` | Verfassungsberatung: Parlamentarisch oder präsidentiell für eine junge Demokratie? | `eA` | LB 3 (gA) · LB 4 (eA) | — | ✓ |
| 4 | `pg12-personalisierung` | Personalisierung und Präsidentialisierung: Chancen und Gefahren | `eA` | LB 3 (gA) · LB 4 (eA) | — | — |
| 4 | `pg12-mischformen-systemwandel` | Mischformen zwischen Demokratie und Diktatur und Systemwandel | `gA`, `eA` | LB 3 (gA) · LB 4 (eA) | — | — |
| 4 | `pg12-antidemokratische-tendenzen` | Antidemokratische Tendenzen und freiheitssichernde Mechanismen | `gA`, `eA` | LB 3 (gA) · LB 4 (eA) | — | — |
| 4 | `pg12-projekt-gegen-antidemokratie` | Projekt: Antidemokratischen Einstellungen in der Schule begegnen | `eA` | LB 3 (gA) · LB 4 (eA) | — | — |
| 4 | `pg12-wandel-kompromiss` | Gesellschaftlicher Wandel und politische Reaktionen: Kompromisse brauchen Zeit | `gA`, `eA` | LB 3 (gA) · LB 4 (eA) | — | — |
| 4 | `pg12-reformvorschlaege-brd` | Die Demokratie weiterentwickeln: Reformvorschläge für Deutschland | `gA`, `eA` | LB 3 (gA) · LB 4 (eA) | — | — |
| 4 | `pg12-digitalisierung-willensbildung` | Digitalisierung und politische Willensbildung in Demokratie und Diktatur | `gA`, `eA` | LB 3 (gA) · LB 4 (eA) | — | ✓ |
| 5 | `pg12-fragile-staatlichkeit` | Fragile Staatlichkeit: Merkmale und Grenzen der Kategorisierung | `eA` | LB 4 (gA) · LB 5 (eA) | `fragilitaetLab` | — |
| 5 | `pg12-state-building` | State Building: Voraussetzungen und Ziele | `gA`, `eA` | LB 4 (gA) · LB 5 (eA) | `stateBuildingLab` | — |
| 5 | `pg12-demokratisierung-innen-aussen` | Demokratisierung von innen und Demokratieförderung von außen | `gA`, `eA` | LB 4 (gA) · LB 5 (eA) | — | ✓ |
| 5 | `pg12-demokratiefoerderung-bilanz` | Chancen und Grenzen der Demokratieförderung | `gA`, `eA` | LB 4 (gA) · LB 5 (eA) | `demokratisierungsMixLab` | — |

## 3. Prüfung von Rechtsgrundlagen und Quellen

- Vertragstexte wurden im Wortlaut gelesen (dejure.org, 2026-12-09): Art. 2, 7, 16, 17, 31, 42, 49 EUV und Art. 288, 294, 354 AEUV. Die Labore übernehmen daraus die doppelte Mehrheit (55 %, mindestens 15 Staaten, 65 % der Bevölkerung, Sperrminorität mindestens vier Staaten) und die konstruktive Enthaltung (ein Drittel der Staaten und der Bevölkerung); die Lektion zu Wertverstößen gibt die Mehrheiten des Artikel-7-Verfahrens wieder (vier Fünftel des Rates ohne den betroffenen Staat, Einstimmigkeit im Europäischen Rat).
- Die BMZ-Initiative „Beschäftigungsoffensive Nahost“ (Cash for Work, gestartet auf der Syrienkonferenz im Februar 2016) wurde auf `https://www.bmz.de/de/themen/flucht` nachgelesen.
- Jede der Quellen in `outline.json` wurde einmal abgerufen und ihr echter Seitentitel gelesen (`curl -sL -A "Mozilla/5.0" <url>` und `<title>`). Seiten, die nicht lieferten (EUR-Lex, Consilium, Europäisches Parlament, IPCC: Bot-Schutz; einige Wikipedia- und bpb-Pfade: 404), wurden nicht verlinkt; die EU-Verträge sind über dejure.org verlinkt.
- Die Labore „Einstufung hybrider Maßnahmen“, „Konfliktzyklus“, „Theorien-Kompass“, „Staatlichkeits-Check“, „State-Building-Engpass“ und „Maßnahmen-Mix“ sind didaktische Modelle; Prompt und Auswertung sagen das ausdrücklich. Regelgebundene Labore (Parlamentsarmee, doppelte Mehrheit, GASP, Freedom-House-Status, Regierungssysteme) folgen den Rechtsnormen bzw. der veröffentlichten Methode.

## 4. Bestandsabgleich mit zam-os/zam (`replaces-de-by.json`)

Geprüft am 2026-12-09 auf `zam-os/zam` Commit `215ee0dc470436bc38286b52fad5e5f8630db8d4` (`tests/fixtures/curriculum/`, `src/kernel/library/bundled-cells.ts`): Es gibt **keine** `de-by`-Zelle zu Politik und Gesellschaft oder Sozialkunde am Gymnasium. Fachfremde Nachbarzellen mit Berührungspunkten – `de-by:gymnasium-12-geschichte-weimarer-republik-nationalsozialismus-shoah-totalitarismus` (Totalitarismus), `de-by:gymnasium-13-geschichte-nachkriegszeit-kalter-krieg-mauerfall-deutsche-einheit` (europäische Einigung, Kalter Krieg) und `de-by:gymnasium-13-wirtschaft-recht-wirtschaftspolitik-stabilitaetsgesetz-aussenhandel` – bleiben ihren Fächern vorbehalten und werden nicht berührt. `replaces-de-by.json` hat deshalb `status: "proposal-only"`, `approved: null`, leere `sources` und `rows`; die Zelle deklariert weder `replaces` noch `retired_items`.

**Totalitarismus-Karten.** Auf die Frage, ob diese Karten auch in PuG 12 genutzt werden sollen, antwortete Thomas am 2026-12-09: „Totalitarismus-Karten gerne wiederverwenden“. Die Zelle enthält aber trotz ihres Namens nur vier Items zu Weimarer Republik und NS-Diktatur: Art. 48/25/53 WRV (J01), Belastungsfaktoren Weimars (J02), Ermächtigungsgesetz (J03) und NS-Ideologie, Gleichschaltung und Shoah (J04). Keines fragt Wissen ab, das eine PuG-12-Lektion lehrt; ein Nachfolger in PuG 12 würde eine Lektion zitieren, die den Inhalt nicht behandelt. Deshalb gibt es keine Zuordnung. Stattdessen knüpft `pg12-dimensionen-herrschaft` im Lektionstext (`review`) an Ermächtigungsgesetz und Gleichschaltung an. Die vier Karten bleiben für ein künftiges Geschichte-12-Paket, das sie vor der angekündigten Entfernung der `de-by`-Zellen übernehmen sollte.

## 5. ZAM-Zelle

- 48 Atome, 96 Karten; Atom- und Item-IDs sind ULIDs, einmalig erzeugt (Skript außerhalb des Repos) und in `tests/fixtures/public-contract.json` festgehalten.
- Bindungen: Gemeinsame Atome der Stufen 1 und 2 (gleiche LB-Nummer in gA und eA) binden **ohne** `track`. Gemeinsame Atome der Stufen 4 und 5 binden **zweimal**: `track: "gA"` mit `lb3`/`lb4` und `track: "eA"` mit `lb4`/`lb5`, weil die LB-Nummern abweichen. eA-Vertiefungen binden `track: "eA"`. ZAM vergleicht Tracks nur, wenn Position und Bindung einen Track nennen (`bundled-cells.ts`, `bindingMatchesScope`); ob ZAM die Gruppen `gA`/`eA` für PuG 12 schon kennt, ist in zam-os/zam zu prüfen.
- Jede Schnellkarte hat zwei kuratierte Distraktoren mit Begründung; `ZAM_CORE=… node scripts/validate-cells.mjs politik-gymnasium-12` mit zam-core 0.54.0: „curated distractors pass zam-core's choice checks“.
