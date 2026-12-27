# Geschichte 6 · Realschule Bayern

Ein Paket der ZAM Academy nach dem
[Fachlehrplan Geschichte 6 Realschule](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/6/geschichte),
geprüft am 18. November 2026. Ein gemeinsamer Lernpfad für alle
Wahlpflichtfächergruppen.

42 Lektionen führen von Methoden und der Steinzeit über Ägypten, Griechen und
Römer bis zu den Franken und Karl dem Großen; zwei Längsschnitte behandeln
Technik und Persönlichkeiten.

| Lernbereich | Lektionen | Inhalt |
| --- | ---: | --- |
| 1 · Geschichte erforschen | 6 | Quellen und Darstellungen, Zeitrechnung, Karten und Schaubilder, Archäologie am Beispiel Ötzi, Schulbuch und Film, historisches Erzählen |
| 2 · Steinzeit und Kelten | 4 | Zeit und Quellenarten, Altsteinzeit, Jungsteinzeit, Kelten in Süddeutschland |
| 3 · Ägypten | 4 | Nil, Pharao und Monarchie, Pyramiden, Merkmale der Hochkultur |
| 4 · Griechen | 7 | Poleis, Kolonisation und Migration, Olympia und Theater, Tempel und Statuen, Verfassungen, Perserkriege, Perikles |
| 5 · Römer | 9 | Aufstieg, Republik, Caesar und Augustus, Großstadt Rom, Familie, Provinz Raetien und Limes, Juden, Christentum, Erbe Roms |
| 6 · Frühmittelalter | 5 | Ende Westroms, Wanderungen und Dreiteilung, Islam, Franken, Karl der Große |
| 7 · Technik im Wandel | 4 | Überlebenstechniken, Bewässerung in Ägypten, Bauen bei Griechen und Römern, Technik heute |
| 8 · Menschen machen Geschichte | 3 | Hatschepsut, Alexander der Große, Augustus und Karl |

## So läuft eine Lektion

Die Startseite „Grab dich durch die Zeit!“ ist eine Grabung im Querschnitt: Ein
Weg mit 42 Halten führt durch die Schichten, Frida und Levent graben mit. Jede
fertige Lektion bringt einen Fund in „Dein Museum“. Alle Lektionen sind von
Anfang an frei und haben dieselben fünf Schritte:

1. **Entdecken:** ein Bild oder eine Karte, die sofort antwortet, zum Beispiel
   das Jahr am Nil weiterdrehen, die Volksversammlung leeren oder das Römische
   Reich wachsen lassen.
2. **Verstehen:** drei kurze Abschnitte mit je einem Gedanken und der Merksatz.
   „Alles noch einmal lesen“ öffnet den ganzen Text.
3. **Werkstatt:** drei Runden, zum Beispiel zuordnen, auf die Zeitleiste legen,
   im Bild finden, ein Bild einstellen, Aussagen prüfen oder ein Gespräch führen.
4. **Üben:** eine Aufgabenreihe mit Schnellcheck, drei Aufgaben mit Tipp und zwei
   schwereren Bonusaufgaben.
5. **Zeigen:** frei schreiben und mit einer möglichen Antwort vergleichen. Ein
   zweiter Text ist freiwillig. Die App bewertet freie Texte nicht.

Die Bonusaufgaben zeigen keinen Tipp; Hilfe kommt erst nach einer falschen
Antwort. Sie fragen etwas anderes als die Pflichtaufgaben: eine Quelle prüfen,
mit Jahreszahlen rechnen, eine Behauptung am Fund messen oder „Was wäre, wenn?“
beantworten.

Die drei Sterne stehen für Werkstatt, Aufgaben und Bonus. Fertig ist eine
Lektion mit der Werkstatt und den Aufgaben mit Tipp; der Bonus ist freiwillig.
Eine spätere falsche Antwort nimmt nichts weg. Der Abschluss zeigt bearbeitete
Aufgaben, kein geprüftes Wissen, und ändert nichts an den Karten in ZAM.

Version 0.0 hatte zwei Level, das zweite war ein zweiter Schreibauftrag. Er ist
jetzt der freiwillige zweite Text beim Zeigen. Fertige Lektionen bleiben fertig,
eigene Texte bleiben erhalten, und alte Links mit `&level=` öffnen die Lektion.

Das Paket hat 126 Werkstattrunden, 168 Pflichtaufgaben (42 davon Schnellchecks),
84 Bonusaufgaben und 84 Schreibaufträge mit möglicher Antwort. Alles, was sich
ziehen lässt, geht auch mit Antippen und mit der Tastatur; eine ruhige Ansicht
schaltet Bewegung aus. Jeder Lernbereich hat in beiden Farbschemata eine eigene
Farbe.

| Ordner | Inhalt |
| --- | --- |
| `src/curriculum/` | ganze Texte, Schnellchecks, Schreibaufträge mit möglicher Antwort, Quellen |
| `src/studio/content/` | Abschnitte, Runden und Aufgaben der Lektionen |
| `src/studio/scenes/` | die Bilder und Karten, alle in diesem Repository gezeichnet |
| `src/studio/engine.ts` | Regeln der Runden und Aufgaben, ohne Seite |
| `src/studio/lesson.ts`, `dig.ts`, `museum.ts` | Lektionsseite, Startseite und Museum |
| `src/data/` | Küsten und Flüsse aus Natural Earth, siehe [NOTICE](src/data/NOTICE.md) |

## Umfang und Belege

[`coverage.json`](coverage.json) ordnet alle 44 Kompetenzerwartungen wortgleich
zu; `node scripts/check-curriculum.mjs` prüft sie gegen die gespeicherte
Lehrplanseite. Drei Zeilen tragen `supported`: eigene Comics und Rollenspiele,
der eigene Geschichtsfries und genaue Karten sowie die Arbeit mit dem eigenen
Schulbuch und echten Filmen bleiben im Unterricht.

Alle Bilder sind vereinfachte Zeichnungen (Inline-SVG), keine Fotos. Alte
Grenzen und Wege sind grob eingezeichnet; für genaue Karten braucht es
Schulbuch oder Geschichtsatlas. Gespräche in der Werkstatt sind erfunden und
sagen das auch. Zwei kurze Originalquellen (Augustus, Res Gestae 34; Plinius,
Briefe 10, 96) stehen in einer für die App geschriebenen Übersetzung mit Link
zum lateinischen Text. Quellenlinks öffnen erst auf Klick.

Fortschritt und eigene Texte bleiben im `localStorage` dieses Browsers
(`geschichte_rs6_academy_progress_v1`, Farbschema `geschichte_rs6_theme`, ruhige
Ansicht `geschichte_rs6_motion`). Neben jedem Textfeld erklärt „Wo bleibt mein
Text?“, was bei einem geteilten Benutzerkonto zu tun ist. „Lokalen Fortschritt
zurücksetzen“ löscht auch die Texte. Keine Konten, kein Tracking, keine externen
Schriften oder Anfragen. Lehrervideos fügt ein späterer Schritt hinzu.

## Entwickeln und prüfen

```sh
npm ci
npm run dev             # http://localhost:5258/geschichte-realschule-6/
npx tsc --noEmit
npm test
npm run package:zip     # Build, ZIP und verify:release
npm run test:browser
node scripts/check-curriculum.mjs
ZAM_CORE=file:///<zam-core>/dist/index.js node scripts/validate-migration.mjs
```

`npm run package:zip` erzeugt `release/ZAM-Academy-Geschichte-6-offline.zip`
mit einer HTML-Datei, die ohne Server und Internet läuft, und Startdateien für
Windows, macOS und Linux, und prüft das Ergebnis.

`npm run test:browser` startet das installierte Chrome ohne Fenster und mit
leerem Profil (`CHROME_BIN`, falls Chrome woanders liegt) und prüft
`dist/index.html`. Es öffnet jeden Schritt jeder Lektion hell und dunkel bei
1280 und 320 Pixeln und misst: höchstens 120 Wörter auf einmal, höchstens 40 bis
zur ersten Aktion, keine Schrift unter 14 px (auch in Bildern), Kontrast 4,5:1,
kein seitliches Scrollen. In Fenstern von 1280×800, 1366×650 und 375×700 muss
der Startknopf und beim Öffnen einer Lektion die erste Aktion zu sehen sein, und
Karte und Hinweis bleiben nach einer falschen Karte sichtbar. Dazu kommen
Schnellcheck, beide Texte jeder Lektion, Neuladen und die Dialoge; Fehler der
Seite und Anfragen nach außen lassen die Prüfung scheitern. `BROWSER_QA_PART`
(`positions`, `studio` oder `lessons`), `BROWSER_QA_VIEWS` (etwa
`light-1280,dark-320`) und `BROWSER_QA_SLICE` (etwa `1/2`) wählen einen Teil, damit
Teile gleichzeitig laufen können. `BROWSER_QA_DIR` legt den Ordner für Bilder
und Bericht fest.

## ZAM-Zelle

`cell.json` ist die einzige Kartenliste: 42 Atome, eines pro Lektion, mit je
drei Karten (Schnellcheck, Merkkarte, Begründung). Jede Karte verweist auf
`https://academy.zam-os.org/geschichte-realschule-6/#lesson=<id>`. Lektions-,
Atom- und Kartenkennungen sind in `tests/fixtures/public-contract.json`
festgeschrieben.

Für die ältere Zelle `de-by:realschule-6-geschichte-urgeschichte-antike` (acht
Karten) gilt die von Thomas am 18.11.2026 freigegebene Zuordnung 4 A / 0 B / 4 C
in [`replaces-de-by.json`](replaces-de-by.json): Vier Lernhistorien gehen über
`replaces` auf ihre Nachfolger über, die vier C-Karten bleiben aktiv
(keine `retired_items`). `scripts/validate-migration.mjs` prüft das in
Wegwerf-Bibliotheken. Siehe
[Bestandsabgleich](../docs/geschichte-6-bestandsabgleich.md).
