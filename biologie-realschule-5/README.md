# Biologie 5 Realschule · ZAM Academy

Eigenständiger Lernkurs für **Biologie 5** an der bayerischen Realschule nach dem [LehrplanPLUS](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/5/biologie): 25 Lektionen in vier Lernbereichen und eine ZAM-Zelle (`zam-academy:biologie-realschule-5`) mit 25 Atomen und 50 Wiederholungsfragen.

| Lernbereich | Ort auf der Karte | Lektionen | Schwerpunkt |
| --- | --- | ---: | --- |
| LB 1: Prozessbezogene Kompetenzen | Labor | 7 | Mess- und Laborgeräte, Beobachten, Vergleichen und Bestimmen, Erkenntnisweg, Lichtmikroskop, Modelle und Protokolle, Quellen und Steckbriefe, Fakten und Bewertungen |
| LB 2: Die Wissenschaft von den Lebewesen | Gewächshaus | 4 | Kennzeichen des Lebens bei Tier und Pflanze, Tier- und Pflanzenzelle, von der Zelle zum Organismus |
| LB 3: Bau und Funktion des menschlichen Körpers | Körperraum | 6 | Organe und Organsysteme, Atmung und Blutkreislauf, Verdauung, Ausscheidung und Nerven, Skelett und Wirbelsäule, Muskeln und Gelenke, Gesunderhaltung |
| LB 4: Tiere und Pflanzen in der Umgebung des Menschen | Außengelände | 8 | Wild lebende Säugetiere, Zucht, Nutz- und Heimtiere, Bau der Blütenpflanze, Blüte und Vielfalt, Wild- und Kulturpflanzen, Getreide und Kartoffel |

[coverage.json](coverage.json) ordnet alle 40 Kompetenzerwartungen im Wortlaut den Lektionen zu. Der [Bestandsabgleich](../docs/biologie-5-bestandsabgleich.md) erläutert die Zuordnung der 24 alten ZAM-Karten, die Thomas am 13. November 2026 freigegeben hat (5 Übertragungen, 19 Karten bleiben aktiv).

## So läuft eine Lektion

Die Startseite ist die Karte einer erfundenen Forschungsstation am Waldrand. Romy und Malik forschen dort mit; jede fertige Lektion wird eine Seite im Feldbuch und bringt etwas auf die Karte. Alle Lektionen sind von Anfang an offen und laufen in denselben fünf Schritten:

1. **Entdecken**: ein Bild anfassen, das sofort reagiert.
2. **Verstehen**: vier kurze Stücke mit Bild oder Kärtchen und der Merksatz. „Alles genau nachlesen“ enthält die ausführliche Erklärung.
3. **Werkstatt**: drei Runden, zum Beispiel Karten zuordnen, im Bild suchen, Stellen im Text markieren, ein Gespräch führen oder ein Modell einstellen.
4. **Üben**: eine Aufgabenreihe mit Schnellcheck, drei Aufgaben mit Tipp und zwei schwereren Bonusaufgaben.
5. **Zeigen**: selbst schreiben, dann mit einem möglichen Muster vergleichen. Ein zweiter Text ist freiwillig.

Fünf Runden sind einstellbare Modelle: Lichtmikroskop (Präparat, Okular, Objektiv, Schärfe), Zellbau, Torso, Arm mit Beuger und Strecker und ein Rinderstall.

Die 50 Bonusaufgaben zeigen keinen Tipp, Hilfe kommt erst nach einer falschen Antwort. Sie fragen nach etwas anderem als die Pflichtaufgaben: Versuche auswerten, Messwerte vergleichen, Schritte ordnen, aus dem Körperbau auf die Lebensweise schließen.

Die drei Sterne stehen nur für gelöste Aufgaben: Werkstatt, Aufgaben, Bonus. Eine Lektion ist geschafft, wenn die Werkstatt und die Aufgaben mit Tipp fertig sind; bei „Modelle, Protokolle und Darstellungsformen“ gehört der eigene Text dazu. Der Bonus ist freiwillig. Freie Texte werden nicht automatisch bewertet.

Bis Version 0.1 hatten die Lektionen zwei Levels. Jede dort gelöste Aufgabe zählt weiter, eine geschaffte Lektion bleibt geschafft, und alte Links mit `&level=` öffnen die Lektion. Dafür hält `src/studio/former-level.ts` die alten Aufgabennamen fest. Eine Bonusantwort macht ein halb fertiges altes Level 2 nicht voll.

| Ordner | Inhalt |
| --- | --- |
| `src/curriculum/` | Lektionen mit Lehrplanbindung, ausführliche Erklärung, Schreibaufgaben mit Muster und Quellen |
| `src/studio/content/` | Erklärstücke, Runden und Aufgaben, eine Datei je Ort |
| `src/studio/scenes/` | die Bilder, alle in diesem Repository gezeichnet |
| `src/studio/engine.ts` | die Regeln der Runden und Aufgaben, ohne Seite |
| `src/studio/lesson.ts`, `station.ts` | die Lektionsseite und die Karte |

## Lokal prüfen

```bash
npm ci
npx tsc --noEmit
npm test
npm run build
npm run package:zip
```

`npm run test:browser` prüft die gebaute App in einem eigenen Chrome ohne Fenster, das mit `--remote-debugging-port=9441` und leerem `--user-data-dir` läuft. Es öffnet jeden Schritt jeder Lektion und misst ihn so, wie er aufgeht: höchstens 120 Wörter auf einmal, höchstens 40 vor der ersten Handlung, kein Text unter 14 px (auch in Bildern), Kontrast 4,5:1, kein seitliches Scrollen bei 320 px, bei 1280, 768 und 320 px kein Text unter den Aufgabenpunkten. Außerdem füllt es beide Texte jeder Lektion aus und lädt eine Lektion neu. Der Lauf löscht den Lernstand dieser App in diesem Profil. `CHROME_DEBUG_PORT` und `BROWSER_QA_DIR` wählen Port und Ordner für Bildschirmfotos; `BROWSER_QA_PART` (`studio` oder `lessons`) und `BROWSER_QA_VIEWS` (zum Beispiel `light-1280,dark-320`) prüfen nur einen Teil.

## Datenschutz und Abgrenzung

- Fortschritt und eigene Texte bleiben in `localStorage` dieses Browsers (`biologie_rs5_progress_v1`). Neben dem Textfeld erklärt „Wo bleibt mein Text?“, was bei einem geteilten Benutzerkonto gilt; „Fortschritt zurücksetzen“ löscht auch die Texte.
- Keine externen Requests zur Laufzeit; Quellen sind Links, die erst auf Klick öffnen.
- Die Bilder sind vereinfacht und nicht maßstabsgetreu. Personen und Station sind erfunden.
- Echtes Mikroskopieren, Originalpflanzen, Schulversuche und Klassengespräche ergänzt der Kurs, ersetzt sie aber nicht. Eine Lehrkraft hat ihn noch nicht abgenommen.
