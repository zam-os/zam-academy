# Mathematik 5 Realschule

LehrplanPLUS Bayern, ein Fachlehrplan für alle Schülerinnen und Schüler: **52 Lektionen**, **156 ZAM-Karten**.

| Lernbereich | Stunden | Erwartungen | Lektionen |
| --- | --- | --- | --- |
| LB 1 Natürliche Zahlen | 50 | 12 | 18 |
| LB 2 Ganze Zahlen | 20 | 5 | 6 |
| LB 3 Geometrische Grundvorstellungen und Grundbegriffe | 30 | 6 | 12 |
| LB 4 Größen | 20 | 6 | 7 |
| LB 5 Umfang und Flächeninhalt ebener Figuren | 15 | 6 | 6 |
| LB 6 Auswertung von Daten | 5 | 3 | 3 |

Wahlpflichtfächergruppen beginnen erst in Jahrgangsstufe 7. Darum gibt es hier keine Zweigauswahl, und die Atome der Zelle tragen keinen `track`.

## So läuft eine Lektion

Die Startseite heißt „Hier wächst deine Stadt!“: eine Stadt im Bau mit sechs Vierteln, eines je Lernbereich, und einer Straße mit 52 Bauplätzen. Ida und Deniz führen durch die Lektionen. Jede fertige Lektion wird ein Bauwerk, der eigene Plan kommt in die Mappe. Alle Lektionen sind von Anfang an offen und laufen in denselben fünf Schritten:

1. **Entdecken:** ein Bild, das sofort antwortet, zum Beispiel ein Hochhaus aufstocken, Kugeln den Hügel hinunterrollen lassen, Lichter im Rechenzentrum schalten oder Gleise links von der Null bauen.
2. **Verstehen:** drei kurze Stücke mit je einem Gedanken (in zwölf Lektionen vier) und die Merkkarte. „Alles noch einmal lesen“ öffnet den vollen Text mit Beispiel und Formeln.
3. **Werkstatt:** ein Modell zum Ziehen, Schieben oder Eintippen und drei Bauaufträge. Das sind die drei Ziele, die das Labor der Lektion schon hatte.
4. **Üben:** eine Reihe aus dem Schnellcheck, drei erzeugten Aufgaben mit Tipp und zwei Bonusaufgaben. Die Bonusaufgaben sind schwerer und haben keinen Tipp; nach einer falschen Antwort kommt ein Hinweis. Neben den Aufgaben wächst das Bauwerk der Lektion. „Rechenweg zeigen“ löst eine Aufgabe und bietet danach eine neue an.
5. **Zeigen:** ein eigener Plan mit dem Modell und ein eigener Satz, danach ein Muster zum Vergleichen. Die App bewertet den Text nicht.

Die drei Sterne stehen nur für gelöste Aufgaben: Werkstatt, Aufgaben, Bonus. Eine Lektion ist fertig, wenn die Werkstatt, der Schnellcheck und die drei Aufgaben gelöst sind; der Bonus ist freiwillig. Eine spätere falsche Antwort nimmt nichts weg. Lernstände aus den Versionen mit zwei Levels zählen weiter, auch wenn jemand nur Level 2 gelöst hat. Der Abschluss zeigt, dass geübt wurde, nicht mehr; er ändert nichts am Lernstand in ZAM.

Alles, was sich ziehen lässt, geht auch mit den Pfeiltasten und mit den Reglern daneben. Eine ruhige Ansicht schaltet die Bewegungen aus. Jeder Lernbereich hat einen eigenen Akzent, hell und dunkel. Preise, Temperaturen, Umfragen und Maße in Bildern und Aufgaben sind erfundene Beispiele.

Zeichnen, Messen, Falten und Spannen am Geobrett übst du auf Papier und mit echtem Material; die App erläutert und überprüft die zugehörigen Begriffe und Rechnungen. Lehrervideos folgen nach dem Paketstandard als eigener Schritt, darum verlinkt dieses Paket noch keine.

| Ordner | Inhalt |
| --- | --- |
| `src/curriculum/` | volle Texte, Merksätze, Schnellchecks, Regler und Ziele der Modelle, Aufgabengeneratoren |
| `src/studio/content/` | erste Bilder, kurze Stücke, Hinweise und eigene Pläne der Lektionen |
| `src/studio/scenes/` | Bilder und Modelle, alle in diesem Repository gezeichnet |
| `src/studio/bench.ts`, `tasks.ts` | mit einem Modell arbeiten, eine Aufgabe lösen |
| `src/studio/lesson.ts`, `way.ts`, `site.ts`, `folder.ts` | Lektionsseite, Stadt, Baustelle und Mappe |

## Lehrplan und Nachbarjahrgänge

Der aktuelle offizielle [Fachlehrplan M5](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/5/mathematik) wurde am 06.11.2026 direkt gelesen und am 26.12.2026 erneut mit der Matrix verglichen. [source.json](src/curriculum/source.json) hält Lernbereiche, Stunden und Kompetenzerwartungen sowie die Prüfsumme der gelesenen Seite fest; die Erwartungen wurden automatisch aus dieser Seite übernommen. [coverage.json](coverage.json) ordnet alle 38 Erwartungen konkreten Lektionen zu und nennt die Modelle der Werkstatt (dort „Labor“) und die Generatoren als Nachweis.

Aus M3/4 kommen die schriftlichen Verfahren, das Rechnen bis zur Million, Größen und einfache Kombinatorik; diese Teile sind als Vertiefung angelegt. M6-Inhalte werden nicht vorgezogen: kein Rechnen mit Brüchen und Dezimalzahlen (nur Kommaschreibweise und Alltagsbrüche bei Größen), keine Flächenformeln für Dreieck und Parallelogramm, kein Volumen, keine Gleichungen, keine Prozente, kein Begriff „direkt proportional“. Details stehen im [Lehrplanbericht](../docs/mathematik-5-coverage.md).

## Karten und alte Historien

Eine Lektion hat ein Atom mit drei Karten in [cell.json](cell.json): zwei kurze Abrufe und eine Transferfrage mit Musterlösung. Alle Kennungen sind einmal erzeugte ULIDs und in [public-contract.json](tests/fixtures/public-contract.json) fixiert.

Zwei alte Zellen enthalten 16 Karten. Bytegleiche Schnappschüsse, Herkunftscommit und SHA-256 stehen in [replaces-de-by.json](replaces-de-by.json). Acht A-Zeilen übertragen denselben Einzelabruf auf einen Nachfolger, acht C-Zeilen für mehrteilige Karten bleiben `keep-active`. Thomas hat die Zuordnung am 8. November 2026 **freigegeben**. Ab `2026.11.2` trägt jeder A-Nachfolger ein `replaces` auf seine alte Karte, deren Historie damit unverändert übergeht; `retired_items` gibt es nicht.

## Lokal starten und prüfen

Das Paket nutzt die TypeScript-, Vite- und Vitest-Werkzeuge der Mathematik-Referenz, keine neue Bibliothek.

```bash
npm ci
npm run dev          # http://localhost:5220/mathematik-realschule-5/
npm run typecheck
npm test
npm run build
npm run package:zip  # baut auch dist/
npm run verify:release
npm run test:browser # braucht dist/ und ein installiertes Chrome
```

`npm run test:browser` startet das installierte Chrome ohne Fenster und mit leerem Profil (`CHROME_BIN` nennt einen anderen Ort). Es öffnet jeden Schritt jeder Lektion hell und dunkel bei 1280 und 320 Pixel und misst: höchstens 120 Wörter auf einmal, höchstens 40 vor der ersten Aktion, kein Text unter 14 px (auch in Bildern), Kontrast 4,5 : 1, kein waagrechtes Scrollen, kein im Wort umbrochener Schrittname und nichts unter den Punkten der Aufgabenreihe oder dem Bild des Bauwerks. Die Schritte mit Punkten öffnet es auch bei 768 und 641 Pixel. Die fünf Aufgaben sieht es zusätzlich mit aufgeklapptem Rechenweg an; nur für ihn gilt die Grenze von 120 Wörtern nicht. Bei 1280×800, 1366×650 und 375×700 prüft es, ob die erste Aktion beim Öffnen sichtbar ist und ob Modell und Hinweis nach einem falschen Versuch zusammen zu sehen sind. Dazu kommen Schnellcheck, getippte Antwort, Vergleich mit dem Muster, Neuladen und Dialoge; Seitenfehler und fremde Anfragen lassen den Lauf scheitern. `BROWSER_QA_PART` (`positions`, `studio` oder `lessons`), `BROWSER_QA_VIEWS` (zum Beispiel `light-1280,dark-320`) und `BROWSER_QA_SLICE` (zum Beispiel `1/2`) wählen einen Teil, so können Teile gleichzeitig laufen. `BROWSER_QA_DIR` nennt den Ordner für Bilder und Bericht.

Die Einzeldatei liegt in `dist/index.html`, das Offlinepaket in `release/ZAM-Academy-Mathematik-5-offline.zip`. Zum Lernen braucht es weder Server noch Konto noch Netz. Lernstand und Texte bleiben im `localStorage` dieses Browsers (`mathe_rs5_academy_progress_v1`, Farbschema `mathe_rs5_theme`, ruhige Ansicht `mathe_rs5_motion`). Neben jedem Textfeld erklärt „Wo bleibt mein Text?“, was bei einem geteilten Benutzerkonto zu tun ist; „Fortschritt zurücksetzen“ löscht auch die Texte.

Am Repository-Stamm, mit zam-core in der in CI festgelegten Version:

```bash
node --test scripts/build-catalog.test.mjs scripts/academy-registry.test.mjs
ZAM_CORE=<Datei-URL von zam-core/dist/index.js> node scripts/validate-cells.mjs
ZAM_CORE=<Datei-URL von zam-core/dist/index.js> node mathematik-realschule-5/scripts/validate-migration.mjs
```
