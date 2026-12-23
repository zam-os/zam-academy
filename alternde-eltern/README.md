# Fürsorge für alternde Eltern (`alternde-eltern`)

Lernpfad für Erwachsene im **Weltwissen** (Fach `alternde-eltern`), Stufe 1 (`v0.0`). Grundlage ist das wissenschaftliche Konzept in [docs/plans/2026-12-23-alternde-eltern-konzept.md](../docs/plans/2026-12-23-alternde-eltern-konzept.md), die Quellenprüfung steht in [docs/alternde-eltern-quellen.md](../docs/alternde-eltern-quellen.md).

## Umfang

2 Lernbereiche, 8 Lektionen, 3 Hauptlabore und 32 ZAM-Karten in 8 Atomen.

| Lernbereich | Lektion | Schaubild und Labor |
| --- | --- | --- |
| **LB 1 · Veränderungen und Notfälle erkennen** (`etappe-1`, `--stage-hue: 272`) | `ploetzlich-verwirrt-notfall` | Zeitachse von der Minute bis zum Jahrzehnt · **Hauptlabor 1:** Zeichen-Lotse |
| | `veraenderungen-beobachten` | Beobachtungsbogen mit vier Fragen |
| | `vergesslichkeit-abklaeren` | Weg von der Auffälligkeit bis zur Klarheit |
| | `hoeren-sehen-kontakt` | Gesprächsrunde mit vier Stufen von Lärm |
| **LB 3 · Vorsorge und Ordnung** (`etappe-3`, `--stage-hue: 218`) | `vollmacht-und-betreuung` | Wer darf was · **Hauptlabor 2:** Vorsorge-Kompass |
| | `patientenverfuegung-wuensche` | Situation und Festlegung |
| | `notfallmappe-digital` | Mappe mit Fächern und sicherem Ort |
| | `telefonbetrug-erkennen` | Anruf-Drehbuch · **Hauptlabor 3:** Anruf-Prüfstand |

Geplant sind LB 2 und LB 4 (Stufe 2) sowie LB 5 und LB 6 (Stufe 3). Lektions-IDs sind ab ihrer ersten Veröffentlichung unveränderlich.

## Besonderheiten

- **„Wie sicher ist das?“** steht an jeder Kernaussage: *in Experimenten geprüft*, *in Daten beobachtet*, *fachliche Empfehlung* oder *rechtlich geregelt*, jeweils mit verlinkter Quelle. Die Struktur dazu ist `Claim` in `src/model/types.ts`.
- **Neun Schutzhinweise** aus dem Konzept stehen in `src/curriculum/safety.ts`, vollständig auf der Startseite und über dem Text jeder Lektion, die sie betrifft. Tests prüfen Reihenfolge und Inhalt.
- **Nummern, Beträge und gesetzliche Fristen** stehen nur in `src/data/rechtsstand.ts`, mit Quelle und Prüfdatum. Ein Test verbietet sie in allen anderen Dateien unter `src/`. Ändert sich eine Angabe, wird diese eine Zeile angepasst. Danach liest man die Stellen, die sie verwenden.
- **Regeln der Labore**, durch Tests über alle Einstellungen gesichert: Im Zeichen-Lotsen führt jede plötzliche Verwirrtheit oder Teilnahmslosigkeit zu Hause zur 112, in der Klinik zum Personal, und kein Text stellt eine Diagnose. Der Vorsorge-Kompass zeigt nie auf Kinder ohne Vollmacht, die Notvertretung gibt es nur unter Eheleuten und nur für Gesundheitsfragen, und eine unaufschiebbare Behandlung wartet nie. Im Anruf-Prüfstand ist Auflegen und selbst Zurückrufen auch bei echten Anrufen an jeder Stelle richtig, die Nummer im Display nie.
- **Belege verraten nichts:** In den Laboren erscheinen die Quellen zu einem Fall erst nach der ersten Entscheidung.
- **Sätze, die nicht vorkommen dürfen** (Konzept § 2.9), stehen als Test in `tests/curriculum.test.ts`.
- Alex, Sam, Kim, Toni, Renate, Gerda, Walter, Hilde, Ayşe und Mehmet sind erfunden. Die App fragt nicht nach den eigenen Eltern, nach Diagnosen oder Papieren und vergibt keine persönlichen Punkte. Hinweise zum Recht gelten für Deutschland und ersetzen keine Beratung.

## Datenschutz

Keine externen Anfragen, keine Konten, kein Tracking. Fortschritt und eigene Texte liegen nur in `localStorage` (`alternde_eltern_progress_v1`, `alternde_eltern_reset_epoch_v1`, `alternde_eltern_theme`). „Lokalen Fortschritt zurücksetzen“ löscht beides, auch in anderen offenen Tabs.

## Entwicklung

```bash
npm ci
npm run dev        # http://localhost:5436/alternde-eltern/
npx tsc --noEmit
npm test
npm run build
npm run package:zip
```
