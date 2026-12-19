# Latein 10 Gymnasium (Bayern)

Offlinefähiges Lernpaket für den gemeinsamen LehrplanPLUS-Fachlehrplan von
Latein 10 als 1. und 2. Fremdsprache am bayerischen Gymnasium. Das Paket enthält
41 Lektionen in sechs Etappen und 123 verknüpfte ZAM-Karten (drei je Lektion).
Jede Lektion verbindet Originallektüre und Erklärung mit einer
Entdeckerwerkstatt, Schnellcheck, Kurzaufgaben und zwei Aufgabenstufen mit
Muster und Vergleichskriterien.

## Lernpfad

| Etappe | Lektionen | Schwerpunkt |
| --- | ---: | --- |
| Rede und Brief | 14 | Ciceros Prozessreden und Plinius’ Briefe: Redeaufbau, Stilmittel, Werte, Briefgattung und Rezeption |
| Liebe und Leidenschaft | 11 | Catull und Ovids *Ars amatoria*: Elegie, elegisches Distichon, Übersetzungsvergleich und Rezeption |
| Rom und Europa | 6 | Einhard, *Legenda aurea*, Carmina Burana, Piccolomini und lateinische Inschriften |
| Wortschatz | 3 | Lektürevokabular, Polysemie und Wendungen im Kontext |
| Formen- und Satzlehre | 3 | Besonderheiten der Lektüre, Satzperioden und lateinisch-deutscher Sprachvergleich |
| Methodik | 4 | Kursorisches Lesen, Wörterbuch- und Grammatikarbeit, Übersetzungsvergleich sowie Recherche und Präsentation |

Die App enthält Werkstätten, interaktive Schaubilder, eine Formensammlung und
stabile Deep-Links zu den Lektionen. Das Paket ergänzt Unterricht, den die App
nicht selbst durchführen oder bewerten kann, insbesondere Vorträge, freies
Sprechen, das Präsentieren und gemeinsame Projekte. Fortschritt und freiwillige
Texte bleiben ausschließlich unter `latein_gym10_academy_progress_v1` im
aktuellen Browser; die App liest, bewertet oder versendet diese Texte nicht.
„Lokalen Fortschritt zurücksetzen“ löscht Fortschritt und Texte.

## Starten und prüfen

Der Entwicklungsserver verwendet Port 5337.

```sh
npm ci
npm run dev
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/verify-browser.mjs
```

`package:zip` baut das selbständige HTML und packt die Startprogramme für
macOS, Windows und Linux dazu. `verify-browser.mjs` prüft den Lernpfad, beide
Aufgabenstufen, Desktop- und Mobilansichten sowie lokale Speicherung ohne
Netzwerkrequests.

Die [Lehrplanmatrix](coverage.json) ordnet alle 52 wortwörtlich geprüften
LehrplanPLUS-Erwartungen den Lektionen zu. [source-checks.json](source-checks.json)
dokumentiert die 29 Quellen mit realen Seitentiteln und den Vergleich der
222 lateinischen Textzeilen. Weitere Nachweise, die Abgrenzung zu den
Jahrgangsstufen 9 und 11 sowie den Kartenvorschlag dokumentiert
[docs/latein-gymnasium-10-coverage.md](../docs/latein-gymnasium-10-coverage.md).

Version 0.1 steht zur Lehrkraftprüfung bereit. Es gibt noch keine
Lehrkräfte-Videos. Thomas hat die Zuordnung alter Karten am 6. Dezember 2026 freigegeben:
Version `2026.12.2` überträgt die alte Hexameter-Karte `…J03` mit `replaces`
auf `l10-distichon-check`. Die drei übrigen alten Karten bleiben aktiv, und es
gibt keine `retired_items`.
