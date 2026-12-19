# Englisch 10 Mittelschule · Lehrplan- und Bestandsabgleich

Das Paket bedient den M-Zug der bayerischen Mittelschule in M10. Der offizielle
Fachlehrplan wurde am 5. Dezember 2026 mit einem Browser-User-Agent abgerufen.
Der bytegleiche Ausgang liegt als
[`curriculum.html`](../englisch-mittelschule-10/tests/fixtures/curriculum.html)
vor; sein SHA-256 ist
`484fb4efb3199c196efc7cdb7916e35f6e217e5f4b6ce4ee8ab78f486e2296a3`.

Die [`coverage.json`](../englisch-mittelschule-10/coverage.json) enthält alle
60 Kompetenz-, Sprachmittel- und Themenzeilen in der Reihenfolge der Quelle.
`npm run check:curriculum` liest die Statements erneut aus dem HTML,
vereinheitlicht nur Leerraum und prüft Seite, Hash und bidirektionale
Lektionszuordnung. Ergebnis: **60 Zeilen, 0 nicht gefunden, 36 Lektionen
zugeordnet**.

## Lernpfad

| Lernbereich | Paketpraxis | Grenze |
| --- | --- | --- |
| 1.1 Kommunikative Fertigkeiten | Bewerbung und Beruf, Bank/Behörde/Fundbüro, komplexe Sprachmittlung, längere fiktive Hör- und Lesetexte, Diskussion, Präsentation, Kommentar, Anfrage und Bewerbungsschreiben | Natürliche Varietäten, Störgeräusche, spontane Partnergespräche, längere freie Texte und Aussprachequalität bleiben zusätzlich im Unterricht |
| 1.2 Sprachliche Mittel | `whose/whom`, Adverbvergleich, present perfect progressive, past perfect simple, SVO mit adverbials, if-clauses Type II/III, Passiv, reported speech, Phrasal Verbs, Kollokationen, Gerundmuster, `used to`, `would rather`, idiomatische Wendungen und IPA | Der Umfang von ungefähr 450 neuen Wörtern wird nicht durch eine erfundene Gesamtzählung behauptet |
| 2 Interkulturelle Kompetenzen | Global English im Beruf sowie begrenzte, mehrperspektivische Arbeit zu USA, UK/Commonwealth, Indien, Australien und Jugendwerten | Kein einzelnes Material vertritt ein Land; aktuelle Primärquellen und persönliche Begegnung ergänzen die App |
| 3 Text- und Medienkompetenzen | Bewerbungsformular und E-Mail, Leserbrief/Kommentar, Infografik mit Werbungskritik, Textsortenmerkmale und Veränderung einer Geschichte | Eigenständige Film-/Quellenrecherche und lange Ganzschriften bleiben zusätzliche Leistungen |
| 4 Methodische Kompetenzen | Zweisprachiges Wörterbuch, Rückprüfung, IPA, Wortnetze, false friends, Lernlog, globale/selektive/genaue/inferenzierende Lese- und Hörtechniken, Zukunftsplan | Auswahl und tatsächliches Nachschlagen müssen Lernende an eigenen Dokumenten weiterführen |
| 5 Themengebiete | USA, Australien, Indien, UK/Commonwealth, Englisch im Beruf, Selbständigkeit, globale Verantwortung, Jugendkultur, Bank/Fundbüro/Behörden/Agenturen, Ausbildung, Mobilität, Werbung, Feste und aktuelle Interessen | Aktuelle Themen werden als Quellenfrage bearbeitet, nicht mit ungesicherten Statistiken aus Erinnerung beantwortet |

M9 wird als Nachbarjahrgang geprüft. Das Paket wiederholt Bewerbung,
Gesprächsstrategien, Wörterbucharbeit und Perspektivkritik nur als Fundamente;
M10 führt ausdrücklich Type II/III, present perfect progressive, past perfect,
`whose/whom`, Adverbvergleich, Passiv und indirekte Rede produktiv weiter.
Lehrpläne anderer Schularten wurden weder als M10-Deckung noch als identische
Prüfungsform benutzt.

## Quellen und Interaktion

Die App zeigt nur die offizielle M10-Quelle, die M9-Nachbarquelle und ein
verifiziertes Cambridge-Dictionary-Beispiel. Am 5. Dezember 2026 wurden ihre
Seitentitel gelesen:

- `LehrplanPLUS - Mittelschule - 10 - Englisch - Fachlehrpläne`
- `LehrplanPLUS - Mittelschule - 9 - Englisch - Fachlehrpläne`
- `RECORD | English meaning - Cambridge Dictionary`

Die Materialien selbst sind eigene, fiktive Übungstexte. Keine Statistik wird
aus Erinnerung als aktuelle Tatsache ausgegeben. Acht Hörskripte verwenden nur
lokale Browserstimmen; ohne verfügbare lokale Stimme bleiben Transkript und
Partnerlesen zugänglich. Die App nimmt nichts auf und bewertet Aussprache,
freie Texte oder spontane Dialoge nicht automatisch.

## Bestandsabgleich

Der rekursive Baum von [`zam-os/zam` Commit
`d1fcaaa`](https://github.com/zam-os/zam/tree/d1fcaaa1a391c7945f55c7808a6e68bd382706df/tests/fixtures)
enthält keine `de-by:mittelschule-…-englisch`-Zelle und keine Altzelle für
Mittelschule Englisch 10. Gymnasium- und Realschulzellen haben einen anderen
Schulkontext. [`replaces-de-by.json`](../englisch-mittelschule-10/replaces-de-by.json)
steht deshalb auf `proposal-only` mit `approved: null`, leeren Quellen und
leeren Zeilen.

Die neue Zelle enthält 36 Atome und 72 neue Karten. Sie erklärt weder
`replaces` noch `retired_items`; keine Lernhistorie wird übertragen. Eine
spätere Zuordnung darf nur nach Thomas' ausdrücklicher Freigabe angelegt
werden. Version 0.0 bedeutet Lehrkraftprüfung offen, nicht Freigabe einer
Kartenmigration.
