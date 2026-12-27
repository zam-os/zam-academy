# Englisch 5 Realschule Bayern · ZAM Academy

**43 Kernlektionen, je drei Kurzaufgaben pro Lektion und 86 ZAM-Karten**. Gemeinsamer Lernpfad für alle Schülerinnen und Schüler der 5. Jahrgangsstufe nach dem [LehrplanPLUS Englisch 5](https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/5/englisch), geprüft am 7. November 2026.

| Etappe | Ort auf der Karte | Lektionen | Schwerpunkt |
| --- | --- | ---: | --- |
| Englisch als Weltsprache & UK | London | 5 | Britische Inseln, UK und Republik Irland, Landesteile und Hauptstädte, Englisch im Alltag, Classroom Phrases (Hören), Wörterbuch |
| Alltagsleben in Großbritannien | Bristol | 8 | Höflichkeitsformeln, Familie und Wohnformen (Hören), Haustiere und Gartenbild (Szene), Feste im Jahreslauf, Einkaufen (how much/many), Kleidung (this/that/these/those), Gesundheit (should, Sprachmittlung), verantwortungsbewusster Konsum (Grafik) |
| Schule in Großbritannien | Oakfield School (erfunden) | 5 | Schulalltag und Uniform, Räume und Präpositionen, Stundenplan und Zahlen/Uhrzeiten (Sprachmittlung), Schulweg mit Grafik und Wegbeschreibung (Sprachmittlung), Lernmethoden |
| Freizeit, Reisen & Medien | Wales | 6 | Hobbys und Sport (Gerund, Chunks), Charity & Community, Mediennutzung, Sehenswürdigkeiten im UK (Sprachmittlung), Feriendialog (Hören), Urlaubspostkarte |
| Sprachwerkstatt: Wortschatz & Grammatik | York | 15 | to be, have got, Artikel und Plural, ’s/of-Genitiv und Possessivbegleiter, Personal- und Fragepronomen, Simple Present, Present Progressive, Kontrast der Gegenwartszeiten, Simple Past (was/were & -ed), Simple Past (unregelmäßig & did/didn’t), Modalverben (can/could/may/must), Fragen und Kurzantworten, Imperativ und Let’s, Satzbau und Linking Words, Aussprache und IPA |
| Geschichten, Gedichte & Lesetagebuch | Edinburgh | 4 | Detektivgeschichte und Kontext-Erschließung, Lesetagebuch zur Ganzschrift, zwei gemeinfreie Originalgedichte von Robert Louis Stevenson, Schreibwerkstatt |

Die Etappen sind der didaktische Lernpfad, keine neue Nummerierung des Lehrplans. [coverage.json](coverage.json) ordnet 36 Kompetenz- und Themenzeilen mit dem Originalwortlaut des ISB den fünf Lernbereichen zu, ordnet jede der 33 genannten Wortschatz- und Grammatikstrukturen einzeln einer Lektion zu und führt die Themenstunden 20/45/25/35/15 auf. Der [Bestandsabgleich](../docs/englisch-5-bestandsabgleich.md) erläutert die Abgrenzung zur Grundschule (Jgst. 3/4) und zu Englisch 6 sowie die Zuordnung der acht vorhandenen ZAM-Karten.

## So läuft eine Lektion

Die Startseite ist eine Karte der Britischen Inseln. Mia und Leo aus München reisen von Ort zu Ort; jede fertige Lektion wird eine Postkarte. Alle Lektionen sind von Anfang an offen und laufen in denselben fünf Schritten:

1. **Entdecken**: ein Bild anfassen, das sofort reagiert.
2. **Verstehen**: kurze Stücke mit je einem Gedanken, dazwischen Fragen und der Merksatz.
3. **Werkstatt**: drei Runden, zum Beispiel Karten sortieren, Stellen im Text markieren, einen Satz-Zug ordnen, im Bild suchen oder ein Gespräch führen.
4. **Üben**: eine Aufgabenreihe aus Schnellcheck und drei Kurzaufgaben mit Tipp, gefolgt von zwei schwereren freiwilligen Bonusaufgaben ohne Tipp.
5. **Zeigen**: selbst schreiben oder sprechen, dann mit einem möglichen Muster vergleichen; darunter ein freiwilliger zweiter Text.

Die drei Sterne stehen nur für gelöste Aufgaben: Werkstatt, Aufgaben, Bonus. Eine Lektion ist geschafft, wenn die Werkstatt und die vier Aufgaben mit Tipp fertig sind (der Bonus ist freiwillig), bei den drei Hörlektionen zusätzlich nach einer Zuhörübung, bei „A holiday postcard from Brighton“ und der Schreibwerkstatt mit eigenem Text und Mustervergleich. Freie Texte werden nicht automatisch bewertet. Ein späterer Fehlklick nimmt nichts weg, und was vor Version 0.2 geschafft war (einschließlich vollständig gelöster ehemaliger Level-2-Lektionen), zählt weiter.

| Ordner | Inhalt |
| --- | --- |
| `src/curriculum/` | Lehrplanbindung, Materialien, Kurzaufgaben, Sprachaufgaben mit Muster und Quellen |
| `src/studio/content/` | Erklärungen, Runden und Aufgaben der Lektionen, eine Datei je Etappe (Sprachwerkstatt: `forms.ts` und `tenses.ts`) |
| `src/studio/scenes/` | die Bilder, alle in diesem Repository gezeichnet |
| `src/studio/engine.ts` | die Regeln der Runden und Aufgaben, ohne Seite |
| `src/studio/lesson.ts`, `journey.ts` | die Lektionsseite und die Reisekarte |

## Hören, Sprechen und Grenzen

Drei eigens verfasste Skripte (Klassenzimmer-Dialog, Sprachnachricht einer Familie aus Leeds, Schulhof-Gespräch nach den Ferien) enthalten Gesprächsmerkmale und beschriebene Hintergrundgeräusche. Sie können von einer **installierten lokalen englischen Computerstimme** oder von einem Partner vorgelesen werden; Remote-Stimmen sind ausgeschlossen, das Transkript bleibt zunächst zugeklappt. Die Computerstimme ersetzt keine natürlichen Sprecher, Songs, Raps oder Filme. Es gibt keine Mikrofonaufnahme; Aussprache und Flüssigkeit werden nicht bewertet.

Der Jahreswortschatz von ca. 700 Wörtern und Wendungen, eine vollständige Ganzschrift (Lektüre) und spontane Gespräche im Klassenzimmer bleiben zusätzliche Lernarbeit. Eine fachliche Abnahme durch eine Lehrkraft steht aus.

## Material und Quellen

Personen, Dialoge, Umfragewerte und Geschichten sind als erfunden gekennzeichnet; der Dialog im Schulsanitätsraum ist ausdrücklich keine medizinische Beratung. Alle Bilder sind selbst gezeichnete SVG-Bilder; was eines zeigt, steht auch als Text daneben oder in seiner Beschreibung. Die Karte ist vereinfacht und nicht maßstabsgetreu. Landeskundliche und sprachliche Angaben stützen sich auf die in `src/curriculum/outline.json` verlinkten Quellen (LehrplanPLUS Bayern, Fachprofil Moderne Fremdsprachen, UK Office for National Statistics, Government of Ireland – `gov.ie`, GOV.UK, NHS, Charity Commission, Historic Royal Palaces – Tower of London, Cadw Wales, Cambridge Learner’s Dictionary, British Council LearnEnglish). Die beiden Gedichte „Time to Rise“ und „Rain“ aus Robert Louis Stevensons „A Child’s Garden of Verses“ (1885) sind gemeinfrei und wörtlich aus Project Gutenberg (eBook #19722) übernommen. Quellen öffnen erst auf Klick. Lehrervideos sind nach dem Academy-Standard nicht enthalten.

## Lokale Daten und ZAM

Texte und Fortschritt bleiben in `localStorage` dieses Browsers (`englisch_rs5_academy_progress_v1`, Theme `englisch_rs5_theme`, ruhige Ansicht `englisch_rs5_motion`). Neben jedem Textfeld erklärt „Wo bleibt mein Text?“, was bei einem geteilten Benutzerkonto gilt; „Fortschritt zurücksetzen“ löscht auch die Texte. Mehrere Tabs führen abgeschlossene Schritte zusammen; ein geänderter Entwurf verliert seine alte Selbsteinschätzung. Keine Konten, Cookies oder Analyse-Dienste.

`cell.json` ist die einzige Kartenquelle; die App liest Schnellcheck-Frage und Antwort daraus. Die 129 einmal erzeugten ULIDs und 43 Lektionsanker stehen ohne Kartentext in `tests/fixtures/public-contract.json`. Alle 86 Karten haben die Sprache `en`, verlinken ihre Lektion und binden Etappe und Lernbereich für Jahrgangsstufe 5 mit `exam_relevant: false`.

**Thomas hat die Zuordnung der acht alten Englisch-5-Karten am 8. November 2026 freigegeben (4 A / 0 B / 4 C, `replaces-de-by.json`).** Ab `2026.11.2` trägt jeder der vier A-Nachfolger ein `replaces` auf seine alte Karte aus `de-by:realschule-5-englisch-grundlagen-to-be-have-got`, sodass deren Lernverlauf unverändert übergeht. Die vier C-Karten bleiben aktiv; `retired_items` gibt es nicht.

## Entwickeln und prüfen

```sh
npm ci
npm run dev          # http://localhost:5223/englisch-realschule-5/
npm run typecheck
npm test
npm run package:zip  # Build, Offline-ZIP und Artefaktprüfung
ZAM_CORE=<Datei-URL von zam-core@0.54.0/dist/index.js> node scripts/validate-migration.mjs
```

`npm run test:browser` startet einen eigenen Chrome ohne Fenster mit leerem Profil und prüft die gebaute `dist/index.html` ohne Netz. Es öffnet jeden Schritt jeder Lektion und misst ihn so, wie er aufgeht: höchstens 120 Wörter auf einmal, höchstens 40 vor der ersten Handlung, kein Text unter 14 px (auch in Bildern), Kontrast 4,5:1, kein seitliches Scrollen bei 320 px. Das Muster, das Lernende im letzten Schritt selbst öffnen, kommt dazu. Außerdem spielt es Lektionen samt beiden Textfeldern durch und lädt sie neu. `CHROME_BIN` und `BROWSER_QA_DIR` wählen Browser und Ordner für Bildschirmfotos; `BROWSER_QA_PART` (`studio` oder `lessons`) und `BROWSER_QA_VIEWS` (zum Beispiel `light-1280,dark-320`) prüfen nur einen Teil.

Dieselben vier Entwicklungswerkzeuge wie in Englisch 8, 9 und 10: TypeScript, Vite, Singlefile und Vitest. `scripts/validate-migration.mjs` prüft in Wegwerfbibliotheken die veröffentlichte Zelle mit den vier freigegebenen `replaces` (Historien gehen unverändert über, die vier C-Karten bleiben aktiv, wiederholte Installation ändert nichts) und die Kollisionssicherung.
