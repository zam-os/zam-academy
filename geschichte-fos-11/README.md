# Geschichte 11 Fachoberschule

Deutsches Lernpaket für die 11. Jahrgangsstufe der bayerischen
Fachoberschule, für alle Ausbildungsrichtungen. Die 29 Lektionen folgen den
fünf Lernbereichen des
[LehrplanPLUS-Fachlehrplans](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/geschichte):

1. **Methoden** (6): Textquellen, Fotos, Plakate und Statistiken,
   Karikaturen, Geschichtskarten, Ton- und Filmdokumente, Fachsprache und
   Recherche.
2. **Neue Epoche?** (3): regionale Spuren in Bayern, Epochengrenzen als
   Konstrukte, Herausforderungen der Gegenwart.
3. **Ideen und Ideologien** (6): Leitideen der USA, Marxismus und
   Sowjetsystem, bipolare Welt, Krisen und Kriege, Entspannungspolitik, Ende
   des Kalten Kriegs.
4. **Deutschland seit 1945** (8): doppelte Staatsgründung, Markt- und
   Planwirtschaft, Politik, Gesellschaft und Kultur in Ost und West, deutsche
   Frage, gegensätzliche Deutungen, Friedliche Revolution und Einheit,
   Deutschland seit 1990.
5. **Umgang mit Diktaturen** (6): Auseinandersetzung mit dem
   Nationalsozialismus in Bundesrepublik und DDR, Erinnerung heute,
   Aufarbeitung der DDR, revisionistische Thesen, Geschichtsdebatten in der
   Demokratie.

Jede Lektion verbindet drei Erklärungsabschnitte mit einem Merksatz, einen
Schnellcheck, eine Werkstatt (Zuordnung oder Zeitleiste, ungelöst zu Beginn),
eine Visualisierung und zwei Schreibaufgaben: Level 1 mit Leitfragen, Level 2
als Transfer auf einen neuen Fall. Die Lernenden vergleichen ihren Text mit
einer möglichen Antwort und schätzen ihn selbst nach drei Kriterien ein.

Version 0 wartet auf die Annahme durch eine Lehrkraft. Siehe den
[Lehrplan- und Altbestandsabgleich](../docs/geschichte-fos-11-coverage.md).

## Start und Build

```sh
npm ci
npm run dev
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/check-curriculum.mjs
```

Der Entwicklungsserver nutzt Port `5367`. Der Single-File-Build in
`dist/index.html` läuft offline. Das ZIP enthält App, Starter und `cell.json`
unter `release/ZAM-Academy-Geschichte-11-Fachoberschule-offline.zip`.
Verlinkte Archiv- und Fachseiten öffnen erst nach einem Klick und benötigen
dann eine Internetverbindung.

Fortschritt und Texte bleiben im aktuellen Browserprofil
(`geschichte_fos11_academy_progress_v1`). Bei einem geteilten Benutzerkonto
löscht **Lokalen Fortschritt zurücksetzen** nach der Sitzung beide
Datenarten. Die App liest, bewertet und sendet die Texte nicht.

## ZAM-Zelle

`cell.json` hat 29 Atome und 87 Karten (je zwei Schnellkarten und eine
Synthesekarte), jede mit Verweis auf ihre Lektion. Zwei Karten übernehmen
mit `replaces` die Lernverläufe alter Karten der Gymnasium-13-Zelle zur
Nachkriegszeit (J01 Grundgesetz, J03 Beitritt und Zwei-plus-Vier-Vertrag);
die beiden Sammelkarten J02 und J04 bleiben aktiv. Thomas hat diese
Zuordnung am 8. Dezember 2026 freigegeben (`replaces-de-by.json`).

```sh
ZAM_CORE=<file URL von zam-core/dist/index.js> node scripts/validate-migration.mjs
```
