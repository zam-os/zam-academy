# Latein 5 (1. Fremdsprache) · Gymnasium Bayern

Ein ZAM-Academy-Lernpaket für Latein als 1. Fremdsprache in Jahrgangsstufe 5 am bayerischen Gymnasium, erstellt nach dem [offiziellen LehrplanPLUS-Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/5/latein/1-fremdsprache) (abgerufen und geprüft am 24. November 2026).

Das Paket umfasst 44 Lektionen in acht Lernbereichen, 132 Werkstatt-Runden (drei je Lektion), 132 Aufgaben mit Tipp (Kurzcheck und zwei Kurzantworten je Lektion), 88 freiwillige Bonusaufgaben ohne Tipp (zwei je Lektion), 44 Schreib- und Übersetzungsaufgaben mit freiwilligem zweiten Text, 21 Formentabellen und 132 ZAM-Karten. Die Abdeckungsmatrix in `coverage.json` bildet alle 53 übergeordneten Kompetenzerwartungen (`L5-01`–`L5-53`) ab; die offizielle Lehrplanseite nennt keine Stundenangaben je Lernbereich.

| Lernbereich | Schwerpunkte |
| --- | --- |
| Salve, Roma! Klang, Wortschatz und Europa | Aussprache und Betonung der vorletzten Silbe, Grundwortschatz, Wortarten, Wortfelder und Wortfamilien, Wortbildung, Abkürzungen und Sprüche, Lehn- und Fremdwörter, romanische Sprachen |
| Nomina in Form: Deklinationen, Pronomina und Zahlen | a- und o-Deklination, 3. Deklination mit i-Stämmen, u- und e-Deklination (Formenmaschinen), Adjektive und KNG-Kongruenz, Personal-, Possessiv-, Reflexiv- und Relativpronomen, Zahlen I–XII |
| Verben in Aktion: Konjugationen und alle Aktiv-Tempora | Präsens aller Konjugationen und Imperativ I, esse/posse/velle/nōlle/mālle, Imperfekt und Futur I, sechs Arten der Perfektbildung, Plusquamperfekt und Futur II, Hintergrund und Ereignis |
| Satzbau und Kasus: Vom Einzelwort zum ganzen Satz | Abfrageschema, Rektion und Wortstellung, Funktionen von Genitiv, Dativ und Akkusativ, Ablativ (Mittel, Grund, Trennung, Zeit), Fragen und Nebensätze, aktiver AcI |
| Urbs Roma: Topografie, Bauten und Caput Mundi | Sieben Hügel und Forum Romanum (vereinfachte Karte), Kolosseum, Circus und Konstantinsbogen, Thermen, Aquädukt und Ostia, Rundbogen und Kunst, griechische Kultur in Rom |
| Alltag in Rom: Senat, Familie, Schule und Kalender | Senat und Werte (pietās, virtūs, fidēs), familia und tria nōmina, Sklaven und Gladiatoren, Schule, Schreiben und Kleidung, Stunden und Kalender (Kalenden, Nonen, Iden) |
| Götter, Helden und Roms Gründung | Opfer, Tempel und Auspizien (dō ut dēs), zwölf Gottheiten und ihre Zeichen, Unterwelt, Herkules und Aeneas, Romulus und die Könige bei Vergil und Livius |
| Texte knacken: Übersetzen, Prüfen und Klug Lernen | Vorerschließung, Fehlerprüfung am Übersetzungsentwurf, Vorlesen und Stellungnahme, Lernplan und Hilfsmittel, Standbild und Zusammenarbeit |

Keine Lehrervideos (`AGENTS.md` Abschnitt 4). Echte Partnergespräche, freie Vorträge im Klassenverband, aktuelle Sachrecherchen und Museumsbesuche bleiben als `supported` außerhalb der App; die App liefert Materialtexte, Sprachausgabe (sofern lokal vorhanden), Musterlösungen und Bewertungskriterien. Alle Quellenlinks wurden am 24. November 2026 live abgerufen und mit ihrem `<title>` in `source-checks.json` festgehalten.

## So läuft eine Lektion

Die Startseite ist eine vereinfachte Karte von Rom. Lucia und Marcus bauen die Stadt an acht Orten auf, je einem pro Lernbereich: Stadttor, Pantheon, Circus, Aquädukt, Kolosseum, Forum, Kapitol und Bibliothek. Die Orte sind die Kulisse eines Lernbereichs, nicht sein Lehrplanthema. Mit jeder fertigen Lektion wächst das Bauwerk, ein Haus kommt dazu, und das Kind bekommt ein Mosaik mit einem lateinischen Satz. Alle Lektionen sind von Anfang an offen und laufen in denselben fünf Schritten:

1. **Entdecken:** ein Bild anfassen, das sofort reagiert, zum Beispiel eine Endung an den Wortstein setzen, die Leitung des Aquädukts neigen oder den Rennwagen durch die Zeiten schieben.
2. **Verstehen:** kurze Stücke mit je einem Gedanken und die Merkkarte. In den elf Lektionen zu den Formen lassen sich dort alle Formen aufklappen.
3. **Werkstatt:** drei Runden, zum Beispiel Endungen einrasten lassen, Karten zuordnen, im Text markieren, eine Formenmaschine einstellen oder ein Gespräch auf Latein führen.
4. **Üben:** eine Aufgabenreihe aus Kurzcheck und zwei Aufgaben mit Tipp, danach zwei schwerere freiwillige Bonusaufgaben ohne Tipp.
5. **Zeigen:** übersetzen oder schreiben und danach mit einem Muster vergleichen; darunter ein freiwilliger zweiter Text.

Die drei Sterne stehen nur für gelöste Aufgaben: Werkstatt, Aufgaben, Bonus. Eine Lektion ist fertig, wenn die Werkstatt und die drei Aufgaben mit Tipp geschafft sind (der Bonus ist freiwillig). In den drei Vortragslektionen gehört lautes Lesen dazu (mit der Stimme des Geräts oder vor einem Menschen), in der Lektion zur Stellungnahme auch ein eigener Text mit Mustervergleich. Ein späterer falscher Klick nimmt nichts weg, und alles, was vor Version 0.2 geschafft war (einschließlich vollständig gelöster ehemaliger Level-2-Lektionen), zählt weiter. Der Abschluss dokumentiert eigene Übung, keine Leistungsbewertung.

| Ordner | Inhalt |
| --- | --- |
| `src/curriculum/` | Lehrplanbezüge, Lesetexte, Kurzchecks, Kurzantworten, Schreibaufgaben mit Muster, Quellen |
| `src/studio/content/` | Erklärungen, Runden und Bonusaufgaben der Lektionen |
| `src/studio/scenes/` | die Bilder, alle in diesem Repository gezeichnet |
| `src/studio/forms.ts`, `tables.ts` | Regeln für Deklination und Konjugation, Formentabellen |
| `src/studio/engine.ts` | Regeln der Runden und Aufgaben, ohne Seite |
| `src/studio/lesson.ts`, `city.ts` | Lektionsseite und Karte von Rom |

## Nutzung

Öffne `dist/index.html` oder entpacke `release/ZAM-Academy-Latein-Gymnasium-5-offline.zip` und starte die HTML-Datei lokal im Browser. Alle Quellenlinks öffnen sich nur auf Klick.

**Hinweis für Eltern und Lehrkräfte:** Antworten, eigene Entwürfe (z. B. Übersetzungen und Stellungnahmen) sowie Häkchen bleiben ausschließlich lokal in diesem Browser auf diesem Gerät (`localStorage`, Schlüssel `zam-academy:latein-gymnasium-5:v1`). Es findet keine Übertragung, Auswertung oder Synchronisation statt. Wenn mehrere Schülerinnen und Schüler dasselbe Benutzerkonto teilen, klicke am Ende auf „Lokalen Fortschritt zurücksetzen“ – dies löscht auch alle freien Texte. Eine kleine schaltbare Erklärung („Wo bleibt mein Text?“) steht direkt neben jedem Schreibfeld.

## Entwicklung und Prüfung

```sh
npm ci
npx tsc --noEmit
npm test
npm run build
npm run package:zip
ZAM_CORE=file:///pfad/zu/zam-core/dist/index.js node scripts/validate-cell.mjs
npm run test:browser
```

`npm test` prüft vor Vitest automatisch die SHA-256-Prüfsummen aller drei LehrplanPLUS-Schnappschüsse sowie alle 53 Kompetenzzeilen in `coverage.json`. Als Referenz für `zam-core` dient Version `0.54.0` aus der Repository-CI. `npm run dev` läuft auf Port `5280`.

Die Vitest-Suite vergleicht alle Formen der Formenmaschinen und der Verbtabellen mit Tabellen, die von Hand geschrieben sind (80 Formen von acht Nomina, 180 von fünf regelmäßigen Verben, 180 von *esse, posse, velle, nōlle, mālle*). Außerdem spielt sie jede Lektion mit dem echten `main.ts` auf einer nachgebildeten Seite durch.

`npm run test:browser` startet das installierte Chrome ohne Fenster mit leerem Profil (`CHROME_BIN` auf anderen Systemen als macOS) und prüft `dist/index.html`: jeden Schritt jeder Lektion hell und dunkel mit höchstens 120 Wörtern auf einmal, höchstens 40 vor der ersten Handlung, keinem Text unter 14 px (auch in Bildern), Kontrast 4,5 : 1 und ohne seitliches Scrollen bei 320 px. In Fenstern von 1280×800, 1366×650 und 375×700 prüft es, dass die erste Handlung beim Öffnen sichtbar ist und dass nach einer falschen Karte eine Karte und der Hinweis sichtbar bleiben. `BROWSER_QA_PART` (`positions`, `studio` oder `lessons`), `BROWSER_QA_VIEWS` (zum Beispiel `light-1280,dark-320`) und `BROWSER_QA_SLICE` (zum Beispiel `1/2`) wählen einen Teil aus, damit mehrere Teile gleichzeitig laufen können. `BROWSER_QA_DIR` setzt den Ordner für Bilder und Bericht. Eine echte Vorlesestimme muss weiterhin ein Mensch prüfen.

## Lehrplanabgrenzung und Alt-Kartenbestand

Dieses Paket deckt ausschließlich **Latein als 1. Fremdsprache (L1) in Jahrgangsstufe 5** ab. Inhalte der Jahrgangsstufe 6 – insbesondere Passiv, Konjunktiv Imperfekt und Plusquamperfekt, Partizipien (PPP/PPA) und Participium Coniunctum, `īre`, Demonstrativpronomina (`hic`, `ille`, `iste`, `idem`, `ipse`), Numeralia bis 1000, passiver AcI sowie Pompeji/Vesuv, Römische Republik/Hannibal, Ovid und Plinius – sind ausgeschlossen und werden durch die Testsuite überwacht.

Eine Bestandsprüfung in `zam-os/zam` (`67e190c2b7e5282851dfdd60ce21b69ed373dfa9`) ergab keine `de-by`-Zelle für Latein 5 oder 6. Die früheste existierende Lateinzelle ist die Nachbarzelle `de-by:gymnasium-7-latein-aci-partizipialkonstruktionen-deklinationen` (`J01`–`J04`). Gemäß Thomas' Entscheidung vom 24. November 2026 verbleibt sie vollständig beim künftigen Latein-7-Paket; `replaces-de-by.json` (`status: "proposal-only"`, `approved: null`) hinterlegt daher keinen Verlaufstransfer. Siehe [`docs/latein-gymnasium-5-coverage.md`](../docs/latein-gymnasium-5-coverage.md).
