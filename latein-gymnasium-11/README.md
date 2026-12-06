# Latein 11 Gymnasium (Bayern)

Offlinefähiges Lernpaket für den gemeinsamen LehrplanPLUS-Fachlehrplan von
Latein 11 als 1. und 2. Fremdsprache am bayerischen Gymnasium. Das Paket enthält
41 Lektionen in sechs Etappen und 123 verknüpfte ZAM-Karten (drei je Lektion).
Jede Lektion verbindet Originallektüre und Erklärung mit einem interaktiven
Inline-SVG-Schaubild, einer Entdeckerwerkstatt samt Live-Fortschrittsanzeige,
Schnellcheck, Kurzaufgaben und zwei Aufgabenstufen mit Musterlösung und
Vergleichskriterien.

## Lernpfad

| Etappe | Lektionen | Schwerpunkt |
| --- | ---: | --- |
| Politik in Krisenzeiten | 12 | Sallusts *Bellum Catilinae*, Ciceros *Philippicae* 1–4, politische Briefe, Manipulation und Rezeption (Shakespeare, Gérôme) |
| Mythos – Verwandlung und Spiel | 11 | Ovids *Metamorphosen*: Proömium, Weltalter, Apollo & Daphne, Narziss, Pyramus & Thisbe, Daedalus & Icarus (Bruegel), Orpheus, Pythagoras, daktylischer Hexameter und Übersetzungsvergleich (Voß) |
| Denken – ein Schlüssel zur Welt | 8 | Antike Philosophie bei Thales, Pythagoras, Sokrates (David), Diogenes, Stoa/Kepos, Cicero als Sprachvermittler, Erasmus (*Moriae encomium*) und Raffaels *Schule von Athen* |
| Wortschatz | 3 | Lektürevokabular, Polysemie im Kontext und lateinische Wendungen |
| Formen- und Satzlehre | 3 | Besonderheiten der Lektüre, hierarchische Periodenanalyse und deutsch-lateinischer Sprachvergleich |
| Methodik | 4 | Kursorisches Lesen, Wörterbuch- und Grammatikarbeit, Übersetzungsvergleich mit kreativer Rezeption sowie Vorbereitung der Wissenschaftswoche |

Die App enthält interaktive Inline-SVG-Schaubilder (Sequenz, Flussdiagramm,
Vergleichswaage, Zeitachse, drei schematische Karten zu Italien, Griechenland und
dem östlichen Mittelmeer, Hexameterschema und syntaktische Einrückbäume), eine
Metrik- und Grammatik-Referenzansicht sowie stabile Deep-Links zu den
Lektionen. Das Paket ergänzt Unterricht, den die App nicht selbst durchführen
oder bewerten kann, insbesondere ausdrucksstarken lateinischen Lesevortrag und
die Durchführung sowie Präsentation von Projekten in der Wissenschaftswoche.
Fortschritt und freiwillige Texte bleiben ausschließlich unter
`latein_gym11_academy_progress_v1` im aktuellen Browser; die App liest, bewertet
oder versendet diese Texte nicht. „Lokalen Fortschritt zurücksetzen“ löscht
Fortschritt und Texte.

## Starten und prüfen

Der Entwicklungsserver verwendet Port 5363.

```sh
npm ci
npm run dev
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/check-curriculum.mjs
node scripts/verify-release.mjs
node scripts/verify-browser.mjs
```

`package:zip` baut das selbständige HTML (`dist/index.html`) und packt die
Startprogramme für macOS, Windows und Linux dazu. `verify-browser.mjs` prüft
den Lernpfad, alle 41 Lektionen in beiden Aufgabenstufen, Hell-, Dunkel- und
Mobilansicht (360 px), Inline-SVGs, alle vier Kunstwerke sowie lokale
Speicherung ohne Netzwerkrequests.

Die [Lehrplanmatrix](coverage.json) ordnet alle 54 wortwörtlich geprüften
LehrplanPLUS-Erwartungen den Lektionen zu (50 `implemented`, 4 `supported`,
0 nicht gefunden). [source-checks.json](source-checks.json) dokumentiert alle
26 Quellen mit realen Seitentiteln, HTTP-200-Nachweis und SHA-256 sowie den
Abgleich von 84 Original-Textabschnitten und die skandierten Hexameter. Weitere
Nachweise, die Abgrenzung zu den Jahrgangsstufen 10 und 12 sowie den
Kartenvorschlag dokumentiert
[docs/latein-gymnasium-11-coverage.md](../docs/latein-gymnasium-11-coverage.md).

Version 0.0 steht zur Lehrkraftprüfung bereit. Es gibt noch keine
Lehrkräfte-Videos. Thomas hat die Zuordnung alter Karten am 6. Dezember 2026
freigegeben: Zelle `2026.12.1` überträgt die drei Kategorie-A-Karten
`01K8GBE…J01` → `l11-sallust-stil-check`, `01K8GDB…J01` →
`l11-ovid-pythagoras-check` und `01K8GDB…J03` → `l11-ovid-hexameter-check`
per `replaces`. Die fünf übrigen Altkarten bleiben aktiv, und es gibt keine
`retired_items`.
