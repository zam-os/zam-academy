# Gesunder Körper im Alltag (`gesunder-koerper`)

Lernpfad für Erwachsene im **Weltwissen** (Fach `koerper-alltag`), Stufe 2 (`v0.1`). Grundlage ist das wissenschaftliche Konzept in [docs/plans/2026-12-23-gesunder-koerper-konzept.md](../docs/plans/2026-12-23-gesunder-koerper-konzept.md), die Quellenprüfung steht in [docs/gesunder-koerper-quellen.md](../docs/gesunder-koerper-quellen.md).

## Umfang

4 Lernbereiche, 16 Lektionen, 6 Hauptlabore und 64 ZAM-Karten in 16 Atomen.

| Lernbereich | Lektion | Schaubild und Labor |
| --- | --- | --- |
| **LB 1 · Schlafen** (`etappe-1`, `--stage-hue: 232`) | `schlafdruck-innere-uhr` | Zwei Vorgänge · **Hauptlabor 1a:** Schlafdruck & innere Uhr |
| | `schlafbedarf-schlafmythen` | Tipps nach Art des Belegs |
| | `schlafprobleme-hilfe` | Hilfeweg · **Hauptlabor 1b:** Schlafproblem-Lotse |
| | `schlaf-schichtdienst` | 24-Stunden-Ring nach dem Nachtdienst |
| **LB 2 · In Bewegung kommen** (`etappe-2`, `--stage-hue: 138`) | `sicher-beginnen-warnzeichen` | Stufen der Dringlichkeit · **Hauptlabor 2a:** Warnzeichen-Lotse |
| | `bewegungswoche` | Dosiskurve · **Hauptlabor 2b:** Wochen-Bewegungsbudget |
| | `schritte-intensitaet` | Schrittkurve |
| | `sitzen-wege-snacks` | Zwei Arbeitstage im Maßstab |
| **LB 3 · Grundkraft** (`etappe-3`, `--stage-hue: 14`) | `kraft-kleine-dosis` | Kraftzuwachs und Sterberisiko nach Art des Belegs |
| | `grundbewegungen-zuhause` | Fünf Bewegungen, je drei Varianten |
| | `kraft-steigern` | Ende eines Satzes · **Hauptlabor 3:** Kraft-Steigerungs-Planer |
| | `gleichgewicht-knochen` | Fünf Stufen bis zum Einbeinstand |
| **LB 4 · Rücken & Gelenke** (`etappe-4`, `--stage-hue: 288`) | `rueckenschmerz-verstehen` | Bandscheibenbefunde ohne Schmerzen |
| | `ruecken-aktiv-bleiben` | Ampel für Rückenschmerz |
| | `heben-tragen` | Fünf Fragen vor dem Heben · **Hauptlabor 4:** Hebel- & Rücken-Prüfstand |
| | `arbeitsplatz-gelenke` | Eine Stunde am Schreibtisch, Knorpel bei Last und Entlastung |

Geplant sind zwei weitere Lernbereiche: Belastung steuern, Notfälle & Vorsorge (Stufe 3). Lektions-IDs sind ab ihrer ersten Veröffentlichung unveränderlich.

## Besonderheiten

- **„Wie sicher ist das?“** steht an jeder Kernaussage: *in Experimenten geprüft*, *in Daten beobachtet*, *fachliche Empfehlung* oder *rechtlich geregelt*, jeweils mit verlinkter Quelle. Die Struktur dazu ist `Claim` in `src/model/types.ts`.
- **Schutzhinweise stehen vor dem Lerntext.** Alle Lektionen aus LB 2 bis LB 4 beginnen damit. `sicher-beginnen-warnzeichen`, `bewegungswoche`, `grundbewegungen-zuhause` und `kraft-steigern` zeigen die volle Liste aus fünf Hinweisen, LB 3 dazu, wer vorher fachlichen Rat holt, und die drei Lektionen zum Rücken den Rücken-Notfall. Tests prüfen Reihenfolge und Inhalt.
- **Regeln der Labore**, durch Tests über alle Einstellungen gesichert: Im Schlafmodell senkt ein Nickerchen den Schlafdruck am Abend immer, ein langes stärker als ein kurzes; helles Abendlicht stellt die Uhr nie nach vorn. Im Schlafproblem-Lotsen löst kein Fall mit einem Schlafmittel ohne Praxis. Im Warnzeichen-Lotsen löst Weitertrainieren keinen Fall mit Warnzeichen, und Lebensgefahr wird nur über die 112 gelöst. Im Wochen-Bewegungsbudget ersetzt Ausdauer nie Kraft, und Arbeitsminuten von Toni gelten nicht als Training. Im Kraft-Planer beginnt niemand nach einer Woche Urlaub bei null, mit Beschwerden bleibt der Plan pausiert, und nach Luftnot führt nur die ärztliche Abklärung weiter. Im Hebel-Prüfstand halbiert der halbe Abstand das Lastmoment, die Form des Rückens ändert es nicht, und ein Verletzungsrisiko zeigt er nie.
- **Sätze, die nicht vorkommen dürfen** (Konzept § 2.9), stehen als Test in `tests/curriculum.test.ts`, zum Beispiel ein Tagesziel von 10 000 Schritten.
- Alex, Sam, Kim, Toni und Renate sind erfunden. Die App fragt keine Gesundheitsdaten ab und vergibt keine persönlichen Punkte.

## Datenschutz

Keine externen Anfragen, keine Konten, kein Tracking. Fortschritt und eigene Texte liegen nur in `localStorage` (`gesunder_koerper_progress_v1`, `gesunder_koerper_reset_epoch_v1`, `gesunder_koerper_theme`). „Lokalen Fortschritt zurücksetzen“ löscht beides, auch in anderen offenen Tabs.

## Entwicklung

```bash
npm ci
npm run dev        # http://localhost:5435/gesunder-koerper/
npx tsc --noEmit
npm test
npm run build
npm run package:zip
```
