# Wirtschaft und Beruf 9 Mittelschule (LehrplanPLUS Bayern)

Lernpaket für **Wirtschaft und Beruf (WiB)** in Jahrgangsstufe 9 an der bayerischen Mittelschule für beide Klassenarten (**Regelklasse R9** und **Mittlere-Reife-Klasse M9**).

- **Live:** https://academy.zam-os.org/wirtschaft-mittelschule-9/
- **ZAM-Zelle:** `zam-academy:wirtschaft-mittelschule-9` ([`cell.json`](cell.json), 39 Atome, 78 Lernkarten)
- **Lehrplanabdeckung:** [`coverage.json`](coverage.json) (alle 12 Kompetenzerwartungen der Regelklasse R9 und alle 18 der Mittlere-Reife-Klasse M9 wortgleich abgeglichen; `node scripts/check-curriculum.mjs`)
- **Bestandsabgleich:** [`replaces-de-by.json`](replaces-de-by.json) (`proposal-only`, kein Altbestand an Mittelschul-Zellen; `cell.json` deklariert weder `replaces` noch `retired_items`) und [Dokumentation](../docs/wirtschaft-mittelschule-9-coverage.md)

## Inhalt und Umfang

Die Regelklasse R9 lernt 31 Lektionen, der M-Zug M9 alle 39.

- **Lernbereich 1 · Projekt** (3 Lektionen in R9 / 4 in M9): Projekt Wohnen als vollständige Handlung mit Flächen-, Farb- und Kostenrechnung, Leittextmethode selbständig mit eigenen Leitfragen und Zeitpuffer, Waren testen mit gewichteten Kriterien und Testbericht sowie eigene Themenvorschläge (M9).
- **Lernbereich 2 · Arbeit** (5 Lektionen in R9 und M9): Tertiarisierung und Sektoranteile, Globalisierung und neue Techniken, Mobilität, Flexibilität und lebenslanges Lernen, Beschäftigungsverhältnisse mit Minijob-Grenze (603 €) und Zeitarbeit, Arbeitslosigkeit und Qualifikation.
- **Lernbereich 3 · Berufsorientierung** (4 Lektionen in R9 / 10 in M9): Berufswahlportfolio, Anforderungsprofil und eigenes Profil, Aus-, Weiter- und Fortbildung, begründete Berufsentscheidung mit Nutzwert und Plan B; im M-Zug zusätzlich Lebensplan und Startposition, Betriebspraktikum, Berufsberatung und Informationsquellen, Bewerbungsmappe, Vorstellungsgespräch und regionaler Ausbildungsmarkt.
- **Lernbereich 4 · Wirtschaft** (12 Lektionen in R9 und M9): Betriebserkundung mit Planung, Organisation und Kontrolle, Personalwirtschaft, soziale und ökologische Verantwortung, Geldinstitute, bargeldloser Zahlungsverkehr, Geldanlagen, Kredite, soziale Marktwirtschaft mit magischem Viereck, Arbeitsmarkt, soziale Sicherung, Wachstum und Konjunktur, Preisstabilität.
- **Lernbereich 5 · Recht** (5 Lektionen in R9 und M9): Berufsausbildungsvertrag (§§ 11, 20, 22 BBiG), Rechte und Pflichten in der Ausbildung, Jugendarbeitsschutzgesetz in der Ausbildung, Geldgeschäfte von Jugendlichen und Erwachsenen sowie Sicherheit bei Onlinegeschäften und Onlinebanking.
- **Lernbereich 6 · Technik** (2 Lektionen in R9 / 3 in M9): technische Verfahren und Ausstattung im Projekt vergleichen, Grenzen der Machbarkeit sowie Qualitätskontrolle und professionelle Testverfahren (M9).

Die App enthält **39 dreiteilige interaktive SVG-Schaubilder**, **12 live reagierende SVG-Labore** mit erreichbaren Zielen, **25 Rechenaufgaben-Familien** auf zwei Niveaus, **39 Fallwerkstätten**, **78 Schreibaufgaben** auf zwei Stufen und eine Formelsammlung. Jeder Lernbereich hat eine eigene Akzentfarbe. Fallbeispiele und Werte sind erfundene Lernmodelle; aktuelle Zahlen verlinkt die App bei den amtlichen Quellen.

Lehrkraft-Videos sind noch nicht eingebunden; sie werden in einem eigenen Schritt ergänzt und geprüft.

## Entwicklung und Prüfung

```bash
npm ci
npm run dev      # http://localhost:5340/wirtschaft-mittelschule-9/
npm test
npm run build    # Einzeldatei in dist/index.html
npm run package:zip
node scripts/check-curriculum.mjs
node scripts/verify-release.mjs
```

## Datenschutz und Hinweise für Eltern und Lehrkräfte

Fortschritt und eigene Begründungstexte bleiben ausschließlich lokal im `localStorage` des Browsers (`wib_ms9_academy_progress_v1`), getrennt nach Benutzerkonto des Geräts, Browser, Profil und Herkunft; es findet keine Synchronisierung, Auswertung oder Übertragung an Dritte statt. Hast du dein eigenes Benutzerkonto oder teilst du es mit anderen? Falls du ein Konto mit anderen Lernenden teilst, lösche am Ende den Lernstand und alle eigenen Texte über **„Fortschritt zurücksetzen“** in der Seitenleiste.
