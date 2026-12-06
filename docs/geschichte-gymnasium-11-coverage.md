# Geschichte 11 Gymnasium: Lehrplan und Altbestand

Das Paket folgt dem gemeinsamen bayerischen
[Fachlehrplan Geschichte 11](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/geschichte)
für alle Ausbildungsrichtungen. Die offizielle HTML-Seite wurde am 6. Dezember
2026 mit dem im [Curriculum-Link](../geschichte-gymnasium-11/coverage.json)
angegebenen Browser-User-Agent gespeichert. Der SHA-256 der gespeicherten
Datei ist
`59a585ca066505ed655e9946ffe60bb7f6113cdd439ced49c40cc5afc058b4ce`.

Der Check normalisiert Markup und Leerraum, liest die Erwartungen direkt aus
den beiden Bereichen und vergleicht sie als Zeichenfolgen:

```sh
node geschichte-gymnasium-11/scripts/check-curriculum.mjs
```

Ergebnis: **15 Erwartungen in zwei Lernbereichen, 0 fehlend oder verändert;
SHA-256 stimmt.**

| Lernbereich | Stunden | Lektionen | Nachweis im Paket |
| --- | ---: | ---: | --- |
| 1 · Geschichte erinnern | 15 | 9 | Quellenausschnitt, digitale Prüfmatrix, Mittelaltervergleich, koloniale Erinnerung, Holocaust-Gedenken, Leugnungsprüfung, DDR-Zeitzeugnisvergleich, individuelle und kollektive Gedächtnisse, Datenwerkstatt |
| 2 · Migration in Bayern von der Frühen Neuzeit bis zum 20. Jahrhundert | 12 | 6 | Migrationsmodell, Hugenotten und Salzburger Exulanten, Binnenwanderung und Auswanderung, NS-Gewaltmigration und Biografie, Aufnahme nach 1945, Integrationsbedingungen und Chronologie |

Drei Kompetenzerwartungen haben den Status `supported`: Ergebnisse zum
Mittelalterbild, zur lokalen Kolonialerinnerung und zur diskutierten
Integrationspolitik werden in der App vorbereitet, das konkrete Präsentieren
oder gemeinsame Diskutieren bleibt im Unterricht. Die übrigen zwölf Zeilen
sind `implemented`; die Werkstätten bearbeiten nicht nur Wissen, sondern auch
Quellenkritik, Perspektivität und Urteilskriterien.

Grade 10 behandelt Erinnern und Migration nur in den dortigen Zusammenhängen
deutsche Teilung, jüdisches Leben nach 1945 und Wiederaufbau. Geschichte 11
weitet diese Vorkenntnisse auf Geschichtskultur, digitale Narrationen,
Erinnerungsverantwortung und die lange bayerische Migrationsgeschichte aus.
Die frühere Grade-11-Zelle zu Reichsgründung, Bismarck, Imperialismus und
Erstem Weltkrieg gehört stofflich zum heutigen Grade-8-Paket; sie wird deshalb
nicht noch einmal in dieses Paket aufgenommen.

## Geprüfte Quellen

Die im Paket sichtbaren Seiten wurden am 6. Dezember 2026 mit `curl -L -A
"Mozilla/5.0"` geöffnet. Folgende tatsächliche Seitentitel wurden gelesen und
gegen die Verlinkung geprüft:

| ID | Gelesener Seitentitel |
| --- | --- |
| Lehrplan | `LehrplanPLUS - Gymnasium - 11 - Geschichte - Fachlehrpläne` |
| Geschichtskultur | `Geschichte und Erinnerung | bpb.de` |
| Anne Frank | `Wer ist Anne Frank? | Anne Frank Haus` |
| Kolonialpolitik | `LeMO Zeitstrahl - Kaiserreich - Außenpolitik - Kolonialpolitik` |
| Völkermord an Herero und Nama | `LeMO Zeitstrahl - Kaiserreich - Außenpolitik - Herero-Krieg 1904` |
| Holocaust | `Einführung in den Holocaust | Holocaust-Enzyklopädie` |
| Stolpersteine | `Startseite | Stolpersteine` |
| Holocaustleugnung | `Holocaust denial / History / Auschwitz-Birkenau` |
| Zeitzeugen | `Start | Zeitzeugenbüro` |
| DDR-Bericht | `Oktober 1989 - Bundesarchiv` |
| Neuanfänge | `Portal Neuanfänge: Neuanfänge` |
| Fachliteratur Gastarbeiter | `Gastarbeiter – Historisches Lexikon Bayerns` |
| Fachliteratur Vertriebene | `Flüchtlinge und Vertriebene – Historisches Lexikon Bayerns` |
| Hugenotten | `Deutsche Hugenotten-Gesellschaft e.V. - Geschichte der Hugenotten - Überblick` |
| Erlangen 1686 | `Erlangen – Wikipedia` |
| Salzburger Exulanten | `Salzburger Exulanten – Wikipedia` |
| Auswandererhaus | `Durch Raum und Zeit – Deutsches Auswandererhaus Bremerhaven` |
| Flucht und Vertreibung | `LeMO Kapitel: Flucht und Vertreibung` |
| Arbeitsmigration | `LeMO Jahreschronik 1955` |
| Migration und Integration | `Migration und Integration | Themen | bpb.de` |

Verfasste Übungsfälle sind in der App ausdrücklich als solche bezeichnet. Der
kurze, belegte Ausschnitt zur Online-Biografie trägt Urheber, Abrufdatum,
Fundstelle und Quellenkontext. Externe Links öffnen erst auf Klick.

## Altbestand

`zam-os/zam` wurde auf Commit
`215ee0dc470436bc38286b52fad5e5f8630db8d4` geprüft. Unter den nach Jahrgang 11
benannten Geschichte-Zellen ist nur
`de-by:gymnasium-11-geschichte-reichsgruendung-bismarck-imperialismus-erster-weltkrieg`.
Die vier Items behandeln Reichsgründung, Bismarcks Bündnissystem,
Imperialismus, Ersten Weltkrieg und 1917. Das aktuelle
Geschichte-11-Curriculum behandelt sie nicht; sie sind bereits als vier
Kategorie-C-Fälle in
[`geschichte-gymnasium-8/replaces-de-by.json`](../geschichte-gymnasium-8/replaces-de-by.json)
erfasst und bleiben dort aktiv.

Die beiden Nachbarjahrgangszellen wurden ebenfalls betrachtet:

| Zelle | Berührende alte Items | Vorläufige Einordnung und noch offene Frage |
| --- | --- | --- |
| Grade 11 · Reichsgründung, Bismarck, Imperialismus, Erster Weltkrieg | 4 Items, bereits im Grade-8-Mapping als C/`keep-active` erfasst | Eine erneute Bestandszeile würde dieselben Historien zwei Paketen zuordnen. **Thomas zu entscheiden: Soll die vorhandene Zuordnung ausschließlich im Grade-8-Mapping bleiben, wie hier umgesetzt?** |
| Grade 12 · Weimar, Nationalsozialismus und Shoah | 4 Items zu WRV/Präsidialregime, Machterhalt 1933, NS-Ideologie und Shoah | Sie lehren politische Ereignis- und Ideologiegeschichte; G11 fragt nach Erinnerung, Leugnung und Quellenkritik. Kein neues Item bewahrt die vollständige Altfrage. **Thomas zu entscheiden: Soll die Zelle trotzdem mit vier C/`keep-active`-Zeilen in dieses Mapping aufgenommen werden?** |
| Grade 13 · Nachkriegszeit, Kalter Krieg und deutsche Einheit | 4 Items zu doppelter Staatsgründung/Mauerbau, Grundlagenvertrag, Art. 23 GG und Zwei-plus-vier-Vertrag | G11 verwendet 1949, 1953, 1972, 1989 und 1990 als erinnerungskulturelle Grunddaten. Die alten atomaren bzw. zusammengesetzten Rechts- und Ereigniskarten fragen sachlich weiter und bleiben ohne gleichwertigen vollständigen Nachfolger. **Thomas zu entscheiden: Soll die Zelle trotzdem mit vier C/`keep-active`-Zeilen in dieses Mapping aufgenommen werden?** |

Bis zu dieser ausdrücklichen Entscheidung wird keine Nachbarjahrgangskarte
eingereiht, übertragen oder stillgelegt.

Die neue Datei
[`replaces-de-by.json`](../geschichte-gymnasium-11/replaces-de-by.json) hat
deshalb den Status `proposal-only`, `approved: null`, keine Quellen-Fixtures
und keine Zeilen. Eine A-, B- oder C-Entscheidung wird für die neue Zelle
nicht doppelt getroffen. `cell.json` erklärt weder `replaces` noch
`retired_items`. Der Altbestand wird nicht nachträglich stillgelegt oder von
einem Agenten freigegeben.
