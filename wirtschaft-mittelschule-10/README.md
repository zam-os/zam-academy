# Wirtschaft und Beruf 10 Mittelschule (LehrplanPLUS Bayern)

Lernpaket für **Wirtschaft und Beruf (WiB)** in Jahrgangsstufe 10 an der bayerischen Mittelschule. WiB 10 wird nur in der **Mittlere-Reife-Klasse (M10)** unterrichtet; die Regelklasse endet mit WiB 9.

- **Live:** https://academy.zam-os.org/wirtschaft-mittelschule-10/
- **ZAM-Zelle:** `zam-academy:wirtschaft-mittelschule-10` ([`cell.json`](cell.json), 22 Atome, 44 Lernkarten)
- **Lehrplanabdeckung:** [`coverage.json`](coverage.json) (alle 17 Kompetenzerwartungen der Mittlere-Reife-Klasse M10 wortgleich abgeglichen; `node scripts/check-curriculum.mjs`)
- **Bestandsabgleich:** [`replaces-de-by.json`](replaces-de-by.json) (`proposal-only`, kein Altbestand an Mittelschul-Zellen; `cell.json` deklariert weder `replaces` noch `retired_items`) und [Dokumentation](../docs/wirtschaft-mittelschule-10-coverage.md)

## Inhalt und Umfang

Der M-Zug M10 lernt 22 Lektionen über alle fünf Lernbereiche.

- **Lernbereich 1 · Projekt** (2 Lektionen): die Schülerfirma als vollständige Handlung (Initiative, Planung, Durchführung, Präsentation, Reflexion) mit Gewinn- und Soll-Ist-Rechnung, die Leittextmethode selbständig mit eigenen Themenvorschlägen, Leitfragen, Zeitpuffer und Selbstkontrolle.
- **Lernbereich 2 · Berufsorientierung** (6 Lektionen): Berufswahlprozess aktuell und abschließend verwalten mit Lebensplanentwurf, Wege nach dem mittleren Schulabschluss (FOS, BOS, Fachschule, Ausbildung), regionaler und überregionaler Ausbildungsmarkt mit Beratungsangeboten, Existenzgründung und unternehmerische Selbständigkeit als Langzeitziel mit Break-even-Labor, Bewerbungsmappe überarbeiten und Vorstellungsgespräche erproben.
- **Lernbereich 3 · Wirtschaft** (9 Lektionen): Unternehmen der Region in der Zusammenschau, harte und weiche Standortfaktoren mit gewichteter Nutzwertanalyse (Labor), Strukturwandel im Früher-Heute-Vergleich, Standortsicherung, globale Verflechtungen und erweiterter Wirtschaftskreislauf, Innovation und Wettbewerbsfähigkeit, Rechtsformen GmbH und AG, Börse und Aktie mit langfristigem Kurslabor sowie Chancen und Risiken von Aktien mit Streuungslabor.
- **Lernbereich 4 · Recht** (4 Lektionen): bürgerliches und öffentliches Recht, allgemeine Handlungsfreiheit und ihre drei Schranken (Art. 2 Abs. 1 GG), Rechte durchsetzen vor Gerichten mit Kostenrechnung nach GKG und § 91 ZPO, Vertragsfreiheit mit Antrag und Annahme und ihren Grenzen.
- **Lernbereich 5 · Technik** (1 Lektion): technische Innovation und wirtschaftliche Entwicklung mit Produktivität, Stückkosten und dem Automatisierungsmodell (Wiederholung aus WiB 9).

Die App enthält **22 dreiteilige interaktive SVG-Schaubilder**, **5 live reagierende SVG-Labore** mit erreichbaren Zielen, **19 Rechenaufgaben-Familien** auf zwei Niveaus, **22 Fallwerkstätten**, **44 Schreibaufgaben** auf zwei Stufen und eine Formelsammlung. Jeder Lernbereich hat eine eigene Akzentfarbe. Fallbeispiele und Werte sind erfundene Lernmodelle; aktuelle Zahlen und Rechtsnormen verlinkt die App bei den amtlichen Quellen.

Lehrkraft-Videos sind noch nicht eingebunden; sie werden in einem eigenen Schritt ergänzt und geprüft.

## Entwicklung und Prüfung

```bash
npm ci
npm run dev      # http://localhost:5348/wirtschaft-mittelschule-10/
npm test
npm run build    # Einzeldatei in dist/index.html
npm run package:zip
node scripts/check-curriculum.mjs
node scripts/verify-release.mjs
```

## Datenschutz und Hinweise für Eltern und Lehrkräfte

Fortschritt und eigene Begründungstexte bleiben ausschließlich lokal im `localStorage` des Browsers (`wib_ms10_academy_progress_v1`), getrennt nach Benutzerkonto des Geräts, Browser, Profil und Herkunft; es findet keine Synchronisierung, Auswertung oder Übertragung an Dritte statt. Hast du dein eigenes Benutzerkonto oder teilst du es mit anderen? Falls du ein Konto mit anderen Lernenden teilst, lösche am Ende den Lernstand und alle eigenen Texte über **„Fortschritt zurücksetzen“** in der Seitenleiste.
