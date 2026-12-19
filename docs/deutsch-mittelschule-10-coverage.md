# Deutsch 10 Mittelschule: Lehrplanabgleich und Bestandsabgleich

Das Paket [`deutsch-mittelschule-10/`](../deutsch-mittelschule-10/) folgt dem
bayerischen LehrplanPLUS für
[Deutsch M10, Mittlere-Reife-Klasse](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/10/deutsch).
Die amtliche Seite wurde am 5. Dezember 2026 abgerufen; der vollständige
HTML-Snapshot liegt gzip-komprimiert in den Test-Fixtures des Pakets.
`scripts/check-curriculum.mjs` prüft die SHA-256 der dekomprimierten Bytes,
vergleicht die Kompetenzerwartungen jedes Abschnitts in Quellreihenfolge mit
[`coverage.json`](../deutsch-mittelschule-10/coverage.json) und sucht jeden
Wortlaut im Text der Seite. Der amtliche Deutsch-Lehrplan nennt keine
Stundenansätze für die einzelnen Lernbereiche.

In Jahrgangsstufe 10 gibt es an der Mittelschule nur die Mittlere-Reife-Klasse;
ein Lehrplan für eine Regelklasse existiert nicht. Alle 41 Lektionen tragen
deshalb `tracks: ["M"]`, und die App hat keinen Klassenzug-Umschalter.

| Lernbereich | Zeilen | Umsetzung im Paket |
| --- | ---: | --- |
| LB 1 Sprechen und Zuhören | 15 | Podcast und Hörspiel mit Transkript, Stimmführung und Körpersprache, freie Präsentation, Bewerbungsgespräch, Debatte, Moderation, Lernbilanz, szenische Adaption |
| LB 2 Lesen – mit Texten und weiteren Medien umgehen | 16 | Textmuster und Schaubild, Hintergrundwissen, Lyrik vom Sturm und Drang bis zur Gegenwart, Novelle, Dramenszene, Deutungsvergleich, Rezension, Textfunktionen, Mediensprache und Medienprüfung |
| LB 3 Schreiben | 14 | Layout und Formular, Zitate, Schreibplan und Verdichtung, kreatives Schreiben, Erörterung, Leitartikel und Glosse, Stilmittel, Textvergleich, Geschäftsbrief und Bewerbung, Feedback und Revision |
| LB 4 Sprachgebrauch und Sprache | 15 | Fachsprachen, Mehrsprachigkeit und Sprachgeschichte, Sprache in Medien, Wortbildung und Flexion, indirekte Rede, Satzglieder, Nominalisierung, Rechtschreibstrategien, Fehlerschwerpunkte |

`coverage.json` bildet alle 60 Kompetenzerwartungen ab. 22 Zeilen haben den
Status `supported`: Sie bereiten Leistungen vor, die außerhalb der App
stattfinden (freies Sprechen, Präsentieren, Debattieren, Moderieren, szenisches
Spiel, eigene Recherche, Vergleich mit einer echten Aufführung oder
Verfilmung, Lektüre und Rezension eines selbst gewählten Werks, Produktion
digitaler Präsentationen, Ausfüllen echter Online-Formulare, Schreibkonferenzen
mit echten Mitschülerinnen und Mitschülern, eigene Übungsprogramme). 38 Zeilen
sind `implemented`. Eigene Texte werden nicht automatisch bewertet, sondern mit
einem Muster und drei Kriterien selbst eingeschätzt; das ersetzt kein
Lehrkraftfeedback.

## Zwei Hörtexte

Die Lektionen `podcast-vernetzen` und `hoerspiel-struktur` enthalten je eine
Hördatei, die lokal mit den installierten Stimmen des Betriebssystems erzeugt
wurde (Podcast: zwei Sprecher; Hörspiel: drei Stimmen mit synthetisierten
Geräuschen, Signaltönen und einer langen Pause). Beide Dateien liegen als
`src/audio/*.mp3` im Paket, werden in die Einzeldatei eingebettet und brauchen
zur Laufzeit keinen Sprachdienst. `src/audio/provenance.json` hält SHA-256 der
Dateien und der Transkripte fest; `check-curriculum.mjs` prüft, dass das
Transkript im Lernpfad dem Text entspricht, aus dem die Aufnahme erzeugt
wurde. Es sind Übungsaufnahmen, keine echten Sendungen.

## Literarische Texte

Zwei Texte sind gemeinfrei und gegen [Wikisource](https://de.wikisource.org)
geprüft: die ersten vier Zeilen von Goethes „Willkommen und Abschied“ in der
Schreibweise des Erstdrucks von 1775 und die erste Strophe von Heines „Die
Lorelei“ in der Fassung des „Buchs der Lieder“ (1827). Alle übrigen Texte, Dialoge, Sachtexte, Schaubilder und
Datensätze sind eigens erstellte Übungsbeispiele und als solche gekennzeichnet.
Für das Gegenwartsgedicht in `lyrik-epochen`, die Novelle „Der Brief im
Spind“, die Szene „Die Schichtübergabe“ und das rezensierte Jugendbuch gilt
das ausdrücklich: Sie sind keine historischen oder verlegten Werke.

## Aufbau auf Klasse 9

Die Lektionen bauen auf
[Deutsch M9](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/deutsch/mittlere-reife-klasse)
auf, das am 5. Dezember 2026 ebenfalls abgerufen wurde (SHA-256
`235f0ccb452e658242ea686afc6f1fd52f16f64dcabbd6e18f2b448f881ee24b`, identisch
mit dem Fixture des Pakets `deutsch-mittelschule-9`). Beide Jahrgänge haben
dieselben 14 Abschnitte; M10 steigert die Anforderungen (selbständige
Sicherung längerer Ausführungen, Epochenwissen, journalistische Formen,
Fachsprachen, Sprachgeschichte). Die Lektionen der Klasse 9 zu indirekter Rede,
Satzgliedern und Rechtschreibstrategien werden in M10 mit neuen Materialien
vertieft; die Abschlussprüfung der Klasse 9 (Quali) ist nicht Gegenstand dieses
Pakets.

## Bestandsabgleich

Der Baum von `zam-os/zam` bei
[`d1fcaaa`](https://github.com/zam-os/zam/tree/d1fcaaa1a391c7945f55c7808a6e68bd382706df)
wurde auf Zellen und Importe für Mittelschule Deutsch geprüft (Curriculum-
Fixtures, Legacy-Fixtures, Index der gebündelten Zellen). Ergebnis:

- Es gibt **keine** `de-by`-Altzelle für Deutsch an der Mittelschule, in keiner
  Jahrgangsstufe.
- Die Academy-Zellen für Deutsch Mittelschule 5 bis 8 (und 9, sobald sie
  synchronisiert sind) gehören zu ihren eigenen Jahrgängen und behalten ihre
  Lernhistorien.
- Zwei schulartübergreifende Altzellen berühren Themen der Klasse 10, gehören
  aber anderen Schularten: `de-by:realschule-10-deutsch-dialektische-eroerterung-textanalyse-stilmittel`
  (Entscheidung im Paket `deutsch-realschule-10`) und
  `de-by:gymnasium-10-deutsch-expressionismus-episches-theater-brecht` (Gymnasium).

Die neue Zelle hat deshalb null A-, B- und C-Zeilen, keine `replaces`, keine
`retired_items` und installiert unabhängig. Thomas hat am 5. Dezember 2026 im
OpenCode-Chat zu Pull Request #282 bestätigt, dass keine Altzelle einer
Nachbarjahrgangsstufe in dieses Mapping gehört: „Kartenvorschlag angenommen, Du
darfst als Admin mergen.“ `replaces-de-by.json` steht deshalb auf `approved`
mit dem Datum `2026-12-05` und nennt seine Worte in `source`.

## Verlinkte Quellen

Jede verlinkte Seite wurde am 5. Dezember 2026 abgerufen und ihr echter
Seitentitel gelesen.

| ID | Seite | Titel der Seite |
| --- | --- | --- |
| `lehrplan-m` | https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/10/deutsch | LehrplanPLUS - Mittelschule - 10 - Deutsch - Fachlehrpläne |
| `mittlere-reife` | https://www.isb.bayern.de/schularten/mittelschule/mittlerer-schulabschluss/deutsch/ | Mittlerer Schulabschluss Deutsch \| Mittlerer Schulabschluss an der Mittelschule \| … |
| `fachprofil` | https://www.lehrplanplus.bayern.de/fachprofil/mittelschule/deutsch | LehrplanPLUS - Mittelschule - Deutsch - Fachprofile |
| `bewerbung` | https://www.planet-beruf.de/bildung/bewerbung | meinBERUF \| Bundesagentur für Arbeit |
| `regelwerk` | https://www.rechtschreibrat.com/DOX/RfdR_Amtliches-Regelwerk_2024.pdf | Amtliches Regelwerk der deutschen Rechtschreibung (2024), PDF |
| `grammis` | https://grammis.ids-mannheim.de/terms/view/400 | Konjunktiv I |
| `lesebuecher` | https://www.lesen.bayern.de/buchbesprechungen/ | Rezensionen und Buchtipps |
| `medieninfo` | https://www.medieninfo.bayern.de/ | Startseite \| klickpunkt.schule |
| `mpfs` | https://www.mpfs.de/ | Startseite - mpfs |
| `klicksafe` | https://www.klicksafe.de/ | klicksafe.de: Die EU-Initiative für mehr Sicherheit im Netz |
| `jugendschutz` | https://www.jugendschutz.net/ | Startseite \| jugendschutz.net |
| `goethe` | https://de.wikisource.org/wiki/Willkommen_und_Abschied_(1775) | Willkommen und Abschied (1775) – Wikisource |
| `heine` | https://de.wikisource.org/wiki/Ich_weiß_nicht,_was_soll_es_bedeuten | Ich weiß nicht, was soll es bedeuten – Wikisource |

Aktuelle Zahlen, etwa zur Mediennutzung, nennt die App nicht. Die Lektion
`medienkonsum-netzwerke` verweist auf die Studien des mpfs und macht die
eigene Recherche zur Aufgabe.

## Offene Punkte

- Erklärvideos sind vereinbarungsgemäß nicht enthalten.
- Eine Lehrkraft der Jahrgangsstufe hat das Paket noch nicht geprüft; die
  Version steht deshalb auf `0.0`.
- Gesprächsrunden, Vorträge, Debatten, szenisches Spiel, die Lektüre einer
  Ganzschrift, Theater- und Filmbesuche, eigene Recherchen, die Arbeit mit
  Schreib- und Präsentationsprogrammen sowie das Schreibportfolio mit
  Lehrkraftfeedback bleiben Unterricht.
