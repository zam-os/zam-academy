# Trägheit besiegen & echte Erholung (`traegheit-besiegen`)

Lernpfad für Erwachsene im **Weltwissen** (Fach `antrieb-erholung`), Stufe 2 (`v0.1`). Grundlage ist das wissenschaftliche Konzept in [docs/plans/2026-12-22-traegheit-besiegen-konzept.md](../docs/plans/2026-12-22-traegheit-besiegen-konzept.md), die Quellenprüfung steht in [docs/traegheit-besiegen-quellen.md](../docs/traegheit-besiegen-quellen.md).

## Umfang

4 Lernbereiche, 16 Lektionen, 6 Hauptlabore und 64 ZAM-Karten in 16 Atomen.

| Lernbereich | Lektion | Schaubild und Labor |
| --- | --- | --- |
| **LB 1 · Erschöpfung verstehen** (`etappe-1`, `--stage-hue: 222`) | `erholungsparadox-teufelskreis` | Kreislauf · **Hauptlabor 1a:** Erholungs-Modell |
| | `muedigkeit-richtig-lesen` | Zustands-Kompass |
| | `willenskraft-und-umgebung` | Zeitachse der Strategien |
| | `warnzeichen-und-hilfe` | Stufen der Dringlichkeit · **Hauptlabor 1b:** Warnzeichen- & Hilfe-Lotse |
| **LB 2 · Anfangen statt aufschieben** (`etappe-2`, `--stage-hue: 24`) | `aufschieben-gefuehle` | Kreislauf mit Ausstieg |
| | `erster-handgriff` | Wand und Treppe · **Hauptlabor 2a:** Startschwellen-Werkstatt |
| | `wenn-dann-plaene` | Bauteile und Wirkung · **Hauptlabor 2b:** Wenn-Dann-Plan-Werkstatt |
| | `zeit-fristen-streichen` | Zeitbalken mit Puffer |
| **LB 3 · Scheinerholung erkennen** (`etappe-3`, `--stage-hue: 330`) | `medien-erholung-oder-flucht` | Drei-Fragen-Weiche |
| | `serien-spiele-schlusspunkt` | Abend-Zeitleiste mit Ausstiegen |
| | `smartphone-umgebung` | Langer Weg, kurzer Weg · **Hauptlabor 3:** Handy- und Reibungs-Prüfstand |
| | `feierabend-alkohol` | Drei Nächte nach Menge |
| **LB 4 · Echte Erholung** (`etappe-4`, `--stage-hue: 148`) | `vier-erholungserfahrungen` | Vier Erfahrungen · **Hauptlabor 4:** Erholungs-Mix-Planer |
| | `pausen-mikropausen` | Arbeitstag-Leiste mit Pausen |
| | `bewegung-natur` | Eine Einheit und mehrere Wochen |
| | `menschen-hobby-sinn` | Bausteine nach Zeit und Kraft |

LB 5 und LB 6 folgen in der dritten Stufe. Lektions-IDs sind ab ihrer ersten Veröffentlichung unveränderlich.

## Besonderheiten

- **„Wie sicher ist das?“** steht an jeder Kernaussage: *in Experimenten geprüft*, *Zusammenhang beobachtet* oder *fachliche Empfehlung*, jeweils mit verlinkter Quelle. Die Struktur dazu ist `Claim` in `src/model/types.ts`.
- **Vier Schutzhinweise** (Suizidgedanken, Alkoholentzug, Schläfrigkeit am Steuer, anhaltende Beschwerden) stehen in `warnzeichen-und-hilfe` vor dem Lerntext. Tests prüfen Reihenfolge und Inhalt.
- **Regeln der Labore**, durch Tests über alle Kombinationen gesichert: Bei dauerhaft hoher Last wird kein Abend „stabil“, solange keine Aufgabe wegfällt. „Einfach motivierter sein“ senkt die Startschwelle nie. Lebensgefahr wird nur über die 112 gelöst, Schläfrigkeit am Steuer nur durch Anhalten. Am Handy-Prüfstand genügt eine Bremse ohne bereitliegende Alternative nie, und kein Abend gelingt, an dem ein wichtiger Anruf nicht durchkommt. Im Erholungs-Mix passt kein überfüllter Abend und keiner mit Dienstmails; ein ruhiger Serienabend kann dagegen die volle Lösung sein.
- Alex, Sam, Kim und Toni sind erfunden. Die App fragt keine Gesundheitsdaten ab und vergibt keine persönlichen Punkte.

## Datenschutz

Keine externen Anfragen, keine Konten, kein Tracking. Fortschritt und eigene Texte liegen nur in `localStorage` (`traegheit_besiegen_progress_v1`, `traegheit_besiegen_reset_epoch_v1`, `traegheit_besiegen_theme`). „Lokalen Fortschritt zurücksetzen“ löscht beides, auch in anderen offenen Tabs.

## Entwicklung

```bash
npm ci
npm run dev        # http://localhost:5434/traegheit-besiegen/
npx tsc --noEmit
npm test
npm run build
npm run package:zip
```
