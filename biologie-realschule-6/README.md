# Biologie 6 · Realschule Bayern

Ein Paket der ZAM Academy nach dem
[Fachlehrplan Biologie 6 Realschule](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/6/biologie),
geprüft am 13. November 2026. Ein gemeinsamer Lernpfad für alle
Wahlpflichtfächergruppen.

| Lernbereich | Lektionen | Inhalt |
| --- | ---: | --- |
| 1 · Biologisch arbeiten | 5 | fairer Versuch, Mikroskop, Bestimmungsschlüssel, Daten und Quellen, Fakten und Werte |
| 2 · Fortpflanzung und Sexualität | 10 | Erbanlagen und Umwelt, Befruchtung, Pubertät, Geschlechtsorgane, Verhütung, ungeschlechtliche Fortpflanzung, Blüte, Bestäubung, Samenausbreitung, Keimung |
| 3 · Vielfalt der Wirbeltiere | 8 | Ordnen nach Merkmalen, Fische, Amphibien, Reptilien, Vögel, Säugetiere, Körpertemperatur, Verhalten |
| 4 · Ökosystem vor Ort | 7 | Hecke als Ökosystem, Jahreszeiten, Nischen, Insekten, Nahrungsnetz, Stoffe und Energie, Eingriffe und Schutz |

## So läuft eine Lektion

Die Startseite ist ein Forschungscamp mit vier Orten: Forscherwagen, Garten,
Weiher und Hecke. Romy und Malik forschen mit. Jede fertige Lektion hängt ein
Bild an „Deine Bilderleine“. Alle Lektionen sind von Anfang an frei und haben
dieselben fünf Schritte:

1. **Entdecken:** ein Bild, das sofort antwortet, zum Beispiel Bohnen gießen,
   den Grasfrosch durch das Jahr schieben oder die Eidechse einen Tag begleiten.
2. **Verstehen:** drei kurze Abschnitte mit je einem Gedanken und der Merksatz.
   „Alles noch einmal lesen“ öffnet den ganzen Text.
3. **Werkstatt:** drei Runden, zum Beispiel zuordnen, ein Modell einstellen, im
   Bild finden, Aussagen prüfen oder ein Gespräch führen.
4. **Üben:** eine Aufgabenreihe mit Schnellcheck, drei Aufgaben mit Tipp und zwei
   schwereren Bonusaufgaben.
5. **Zeigen:** frei schreiben und mit einer möglichen Antwort vergleichen. Ein
   zweiter Text ist freiwillig. In drei Lektionen der Hecke kommt der Feldbogen
   für die eigene Untersuchung draußen dazu. Die App bewertet freie Texte nicht;
   beim Feldbogen prüft sie nur, ob Felder leer oder sehr kurz sind und ob das
   Datum gültig ist.

Die Bonusaufgaben zeigen keinen Tipp; Hilfe kommt erst nach einer falschen
Antwort. Sie fragen etwas anderes als die Pflichtaufgaben: mit Messwerten
rechnen, einen Fehler im Versuch finden oder das Wissen auf einen neuen Fall
anwenden.

Die drei Sterne stehen für Werkstatt, Aufgaben und Bonus. Fertig ist eine
Lektion mit der Werkstatt und den Aufgaben mit Tipp; Bonus, zweiter Text und
Feldbogen sind freiwillig. Eine spätere falsche Antwort nimmt nichts weg. Der
Abschluss zeigt bearbeitete Aufgaben, kein geprüftes Wissen, und ändert nichts
an den Karten in ZAM.

Version 0.0 hatte zwei Level, das zweite war ein zweiter Schreibauftrag. Er ist
jetzt der freiwillige zweite Text beim Zeigen. Fertige Lektionen bleiben fertig,
eigene Texte und der Feldbogen bleiben erhalten, und alte Links mit `&level=`
öffnen die Lektion.

Das Paket hat 90 Werkstattrunden, 120 Pflichtaufgaben (30 davon Schnellchecks),
60 Bonusaufgaben und 60 Schreibaufträge mit möglicher Antwort. Alles, was sich
ziehen lässt, geht auch mit Antippen und mit der Tastatur; eine ruhige Ansicht
schaltet Bewegung aus. Jeder Lernbereich hat in beiden Farbschemata eine eigene
Farbe.

| Ordner | Inhalt |
| --- | --- |
| `src/curriculum/` | ganze Texte, Schnellchecks, Schreibaufträge mit möglicher Antwort, Quellen |
| `src/studio/content/` | Abschnitte, Runden und Aufgaben der Lektionen |
| `src/studio/scenes/` | die Bilder, alle in diesem Repository gezeichnet |
| `src/studio/engine.ts` | Regeln der Runden und Aufgaben, ohne Seite |
| `src/studio/lesson.ts`, `camp.ts`, `field-sheet.ts` | Lektionsseite, Startseite mit Bilderleine und Feldbogen |

## Umfang und Belege

[`coverage.json`](coverage.json) ordnet alle 46 Kompetenzerwartungen wortgleich
zu. Neun Zeilen tragen `implemented`, 37 `supported`: Echte Versuche,
Mikroskopieren, Beobachten und Bestimmen draußen, Vorträge und Gespräche
bleiben im Unterricht. `node scripts/check-curriculum.mjs <gespeicherte-Seite.html>`
prüft Wortlaut und Prüfsumme einer gespeicherten Lehrplanseite; das Skript lädt
nichts herunter.

Alle Bilder sind vereinfachte Zeichnungen (Inline-SVG), keine Fotos und nicht
maßstabsgetreu. Menschen, Messwerte und Fälle im Camp sind erfunden. Die
Lektionen zu Pubertät, Geschlechtsorganen und Verhütung zeigen Organe nur als
Schema und fragen nie nach eigenen Erfahrungen. Quellenlinks öffnen erst auf
Klick.

Fortschritt, eigene Texte und Feldbogen bleiben im `localStorage` dieses
Browsers (`biologie_rs6_academy_progress_v1`, Farbschema `biologie_rs6_theme`,
ruhige Ansicht `biologie_rs6_motion`). Neben jedem Textfeld erklärt „Wo bleibt
mein Text?“, was bei einem geteilten Benutzerkonto zu tun ist. „Lokalen
Fortschritt zurücksetzen“ löscht auch die Texte. Keine Konten, kein Tracking,
keine externen Schriften oder Anfragen. Lehrervideos fügt ein späterer Schritt
hinzu.

## Entwickeln und prüfen

```sh
npm ci
npm run dev             # http://localhost:5239/biologie-realschule-6/
npx tsc --noEmit
npm test
npm run package:zip     # Build, ZIP und verify:release
npm run test:browser
ZAM_CORE=file:///<zam-core>/dist/index.js node scripts/validate-cell.mjs
```

`npm run package:zip` erzeugt `release/ZAM-Academy-Biologie-6-offline.zip` mit
einer HTML-Datei, die ohne Server und Internet läuft, und Startdateien für
Windows, macOS und Linux, und prüft das Ergebnis.

`npm run test:browser` startet das installierte Chrome ohne Fenster und mit
leerem Profil (`CHROME_BIN`, falls Chrome woanders liegt) und prüft
`dist/index.html`. Es öffnet jeden Schritt jeder Lektion hell und dunkel bei
1280 und 320 Pixeln und misst: höchstens 120 Wörter auf einmal, höchstens 40 bis
zur ersten Aktion, keine Schrift unter 14 px (auch in Bildern), Kontrast 4,5:1,
kein seitliches Scrollen. In Fenstern von 1280×800, 1366×650 und 375×700 muss
der Startknopf und beim Öffnen einer Lektion die erste Aktion zu sehen sein, und
Karte und Hinweis bleiben nach einer falschen Karte sichtbar. Dazu kommen
Schnellcheck, beide Texte jeder Lektion, der Feldbogen, Neuladen und die
Dialoge; Fehler der Seite und Anfragen nach außen lassen die Prüfung scheitern.
`BROWSER_QA_PART` (`positions`, `studio` oder `lessons`), `BROWSER_QA_VIEWS`
(etwa `light-1280,dark-320`) und `BROWSER_QA_SLICE` (etwa `1/2`) wählen einen
Teil, damit Teile gleichzeitig laufen können. `BROWSER_QA_DIR` legt den Ordner
für Bilder und Bericht fest.

## ZAM-Zelle

`cell.json` ist die einzige Kartenliste: 30 Atome, eines pro Lektion, mit je
zwei Karten. Jede Karte verweist auf
`https://academy.zam-os.org/biologie-realschule-6/#lesson=<id>`. Lektions-,
Atom- und Kartenkennungen sind in `tests/fixtures/public-contract.json`
festgeschrieben.

Für 40 ältere Karten aus fünf `de-by`-Zellen gilt die von Thomas am 14.11.2026
freigegebene Zuordnung 3 A / 0 B / 37 C in
[`replaces-de-by.json`](replaces-de-by.json): Drei Lernhistorien gehen über
`replaces` auf ihre Nachfolger über, die 37 C-Karten bleiben aktiv (keine
`retired_items`). `scripts/validate-cell.mjs` prüft das in
Wegwerf-Bibliotheken. Lehrplanabgleich, Nachbarklassen und Bestand stehen in
[docs/biologie-6-coverage.md](../docs/biologie-6-coverage.md).
