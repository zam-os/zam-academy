# ZAM Academy — Englisch 5. Klasse Mittelschule

Eigenständige Offline-Web-App für Englisch in der **5. Klasse Mittelschule** nach dem bayerischen **LehrplanPLUS**.

## Aufbau des Pakets

- **6 Lernstufen, 36 Lektionen** (je 6 Lektionen pro Lernbereich/Stufe):
  1. `world` — Großbritannien und Weltsprache Englisch (UK/Irland-Karte, Klassensprache, Begrüßung, Wörterbuch-Fachbegriffe, Laute/IPA)
  2. `everyday` — Alltagsleben, Familie und Einkaufen (Hörnachricht Familie, Wohn-/Haustierszene mit Präpositionen, Tagesablauf & Mahlzeiten, Grundzahlen bis 100 mit Zahlenmaschine, Einkauf mit `much/many/a lot of`, `some/any/no/this/that`)
  3. `school` — Schulleben und Lernstrategien (Britischer Schultag, Stundenplan & interaktive Uhr, Schulweg-Grafik, Steckbrief & Rechtschreibung, Wordwebs & Lernkarten, Suchendes Lesen)
  4. `leisure` — Freizeit, Hobbys, Feste und Schreiben (Hobbys & Gerund nach `like/dislike`, Wünsche & Konjunktionen `and/but/because`, britische Feste, Einladungen & Einkaufslisten, Sprachmittlung, Rätsel & Reime)
  5. `grammar1` — Sprachwerkstatt I: Nomen, Begleiter und Pronomen (`a/an/the` & regelmäßiger Plural, `men/women/children/food/fruit`, Subjektpronomen, Possessivbegleiter & `’s`-Genitiv, `to be`, `have got`)
  6. `grammar2` — Sprachwerkstatt II: Zeiten, Fragen und Satzbau (`simple present` Aussagen & `don't/doesn't/Do/Does`, W-Fragen `who/what/where/when/how/why`, Imperativ, `simple past` mit `was/were/-ed`, unregelmäßigen Verben, `did/didn't` und `SVO`)
- **108 Werkstatt-Runden** (3 pro Lektion), **108 Pflichtaufgaben mit Tipp** (Schnellcheck und zwei Kurzantworten je Lektion, unverändert seit Version 0.0), **72 freiwillige Bonusaufgaben ohne Tipp** (2 pro Lektion), **36 Schreib-/Sprechaufgaben mit freiwilligem zweitem Text** und **108 ZAM-Lernkarten** (`cell.json`, 3 pro Atom).
- **Lehrplan-Abgrenzung zur 6. Klasse Mittelschule:** `present progressive`, `will-future`, `of-Genitiv`, Objektpronomen, Modalverben-Grammatik (`can/must`), Adjektivsteigerung und das Themenfeld `USA` sind ausdrücklich ausgeklammert und gehören erst zu Jahrgangsstufe 6.

## So läuft eine Lektion

Die Startseite ist eine Karte der Britischen Inseln. Mia und Leo reisen durch sechs Orte, einen je Lernstufe: London, Bristol, Leeds, Caernarfon, Belfast und Edinburgh. Die Orte sind die Kulisse der Stufe, nicht ihr Lehrplanthema. Jede geschaffte Lektion bringt eine Postkarte ins Album. Alle Lektionen sind von Anfang an offen und laufen in denselben fünf Schritten:

1. **Entdecken:** ein Bild anfassen, das sofort antwortet, zum Beispiel eine Uhr stellen, Zimmer beleuchten oder das Verb eines Satz-Zugs tauschen.
2. **Verstehen:** kurze Stücke mit je einem Gedanken, farbige Satzteile und die Merkkarte.
3. **Werkstatt:** drei Runden, zum Beispiel sortieren, im Text markieren, im Bild suchen, Sätze einstellen oder ein Gespräch führen.
4. **Üben:** eine Aufgabenreihe aus Schnellcheck und zwei Aufgaben mit Tipp, danach zwei schwerere freiwillige Bonusaufgaben ohne Tipp.
5. **Zeigen:** frei schreiben oder sprechen und danach mit einem möglichen Muster vergleichen; darunter ein freiwilliger zweiter Text.

Die drei Sterne stehen nur für gelöste Aufgaben: Werkstatt, Aufgaben, Bonus. Eine Lektion ist geschafft, wenn die Werkstatt und die drei Aufgaben mit Tipp gelöst sind (der Bonus ist freiwillig). In den Hörlektionen gehört das Hören dazu (Sprachausgabe oder Vorlesen durch einen Partner), bei Einladungen und Sprachmittlung ein eigener Text mit Mustervergleich. Ein späterer Fehlklick nimmt nichts weg, und alles, was vor Version 0.2 geschafft war (einschließlich vollständig gelöster ehemaliger Level-2-Lektionen), zählt weiter. Das belegt geübte Aufgaben, keine geprüfte Sprachkompetenz.

| Ordner | Inhalt |
| --- | --- |
| `src/curriculum/` | Lehrplanbezug, Lesetexte, Schnellcheck, Kurzantworten, Schreibaufgaben mit Mustern, Quellen |
| `src/studio/content/` | Erklärungen, Runden und Bonusaufgaben der Lektionen |
| `src/studio/scenes/` | die Bilder, alle in diesem Repository gezeichnet |
| `src/studio/engine.ts` | Regeln der Runden und Aufgaben, ohne Seite |
| `src/studio/lesson.ts`, `journey.ts` | Lektionsseite und Reisekarte |

Fortschritt und Texte bleiben im `localStorage` dieses Browsers (`englisch_ms5_academy_progress_v1`, Farbschema `englisch_ms5_theme`, ruhige Ansicht `englisch_ms5_motion`). Neben jedem Textfeld erklärt „Wo bleibt mein Text?“, was bei einem geteilten Benutzerkonto zu tun ist. „Lokalen Fortschritt zurücksetzen“ löscht auch die Texte.

## Entwicklung und Prüfung

```bash
npm ci
npx tsc --noEmit
npm test
npm run check:curriculum
npm run build
npm run package:zip
```

`npm run test:browser` startet das installierte Chrome ohne Fenster mit leerem Profil (auf anderen Systemen als macOS den Pfad in `CHROME_BIN` angeben) und prüft `dist/index.html`. Es öffnet jeden Schritt jeder Lektion in hellem und dunklem Design und misst: höchstens 120 Wörter auf einmal, höchstens 40 vor der ersten Aktion, keine Schrift unter 14 px (auch nicht in Bildern), Kontrast 4,5 : 1, kein seitliches Scrollen bei 320 px. In Fenstern von 1280×800, 1366×650 und 375×700 prüft es, dass die erste Aktion beim Öffnen sichtbar ist und nach einer falschen Karte Karte und Tipp sichtbar bleiben. Dazu kommen Schnellcheck, Textvergleich, Neuladen, Partner-Vorlesen und Dialoge.

`BROWSER_QA_PART` (`positions`, `studio` oder `lessons`) und `BROWSER_QA_VIEWS` (zum Beispiel `light-1280,dark-320`) wählen einen Teil aus, sodass die Teile gleichzeitig laufen können. `BROWSER_QA_DIR` bestimmt den Ordner für Bilder und Bericht. Die Sprachausgabe mit einer echten Stimme braucht weiterhin eine Prüfung von Hand.
