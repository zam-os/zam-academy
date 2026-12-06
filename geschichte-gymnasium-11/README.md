# Geschichte 11 Gymnasium

Deutsches Lernpaket für die 11. Jahrgangsstufe am bayerischen Gymnasium und
alle Ausbildungsrichtungen. Die 15 Lektionen folgen vollständig dem
[LehrplanPLUS-Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/geschichte):
neun Lektionen untersuchen Erinnerungskultur, digitale und filmische
Geschichtsdarstellungen, Mittelalterrezeption, Kolonialgeschichte, die
Erinnerung an Holocaust bzw. Shoa und DDR-Zeitzeugnisse. Sechs Lektionen
verfolgen Migration in Bayern von der Frühen Neuzeit bis zum 20. Jahrhundert.

Jede Lektion verbindet drei Erklärungsabschnitte, einen Schnellcheck, eine
lokale Quellen- oder Kategorienwerkstatt, eine auf den Gegenstand abgestimmte
Visualisierung und zwei Schreibaufgaben. Prozessflüsse, Perspektivenlinsen,
Vergleiche, Routen und Chronologien helfen beim historischen Denken statt nur
zu dekorieren. Level 1
arbeitet mit Leitfragen; Level 2 überträgt die Kriterien auf einen neuen Fall.
Die Werkstätten beginnen ungelöst und enthalten erreichte Vergleichslösungen,
Quellenkritik oder eine kontrollierbare Zeitleiste. Persönliche Texte werden
nicht gelesen oder bewertet und bleiben nur im lokalen Browserprofil.

Version 0 wartet auf die Annahme durch eine Lehrkraft. Siehe den
[Lehrplan- und Altbestandsabgleich](../docs/geschichte-gymnasium-11-coverage.md).

## Start und Build

```sh
npm ci
npm run dev
npx tsc --noEmit
npm test
npm run build
npm run package:zip
```

Der Entwicklungsserver nutzt Port `5357`. Der Single-File-Build in
`dist/index.html` läuft offline. Das ZIP enthält App, Starter und `cell.json`
unter `release/ZAM-Academy-Geschichte-11-Gymnasium-offline.zip`.
Verlinkte Archiv- und Fachseiten öffnen erst nach einem Klick und benötigen
dann eine Internetverbindung.

Fortschritt und Texte bleiben im aktuellen Browserprofil. Bei einem geteilten
Benutzerkonto löscht **Lokalen Fortschritt zurücksetzen** nach der Sitzung
beide Datenarten. Die Academy-Zelle besitzt 15 Atome und 45 Karten, jeweils
mit Verweis auf die zugehörige Lektion.

## Quellen und Migrationsbestand

Alle Sach- und Quellenlinks werden in der App als externe Belege angezeigt;
die App selbst sendet keine Anfragen. Verfasste Fälle sind ausdrücklich als
Lernmaterial gekennzeichnet. Belegte Ausschnitte tragen Urheber, Datum,
Fundstelle und die Kennzeichnung ihres Quellenkontexts.

Der vorhandene alte Grade-11-Geschichtsbestand in `zam-os/zam` behandelt
Reichsgründung, Bismarck, Imperialismus und den Ersten Weltkrieg. Er ist
bereits dem aktuellen Grade-8-Paket zugeordnet und bleibt dort aktiv. Für den
aktuellen Grade-11-Scope entstehen daher keine Ersetzungen oder Stilllegungen.
