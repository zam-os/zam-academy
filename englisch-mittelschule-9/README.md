# Englisch 9 · Mittelschule Bayern

Offlinefähiges ZAM-Academy-Paket für Regelklasse (R9) und M-Zug (M9). Es enthält 36 Lektionen: 32 gemeinsame und vier M9-Erweiterungen. Jede Lektion hat Erklärung, Beispiel, Material, Schnellcheck, zwei Kurzaufgaben, drei erreichbare Werkstattziele und zwei eigenständige Schreib- oder Anwendungsaufgaben.

| Bereich | Inhalte |
| --- | --- |
| Kommunikation | Bewerbungs- und Beratungsgespräch, Gesundheit und Dienste, Sprachmittlung, Verein, Konflikt, Präsentation |
| Sprachwerkstatt | Zeitbezüge, past progressive, present perfect, Zukunft, SVO, Type I, Passiv, Adverbien, phrasal verbs, Kollokationen, Gerund, Modals und Wunschformen |
| Welt und Gesellschaft | Global English, Südafrika, Indien, Australien, Aotearoa Neuseeland und Stereotypkritik |
| Texte und Medien | Bewerbung, Servicebericht, Infografik und Perspektivwechsel in einer Geschichte |
| Lernstrategien | Wörterbuch und Lautschrift, Wortnetze, Lernlog, Inferenz und M9-Übergang nach dem mittleren Schulabschluss |

Die vier M9-Erweiterungen behandeln Speech Fillers, Reparatur/Umformulierung bei Sprachmittlung, komplexe Inferenz sowie Bewerbungsplanung nach dem mittleren Schulabschluss. Acht fiktive Hörskripte nutzen ausschließlich bereits installierte lokale Stimmen; Transkript und Partnerlesen bleiben als Fallback verfügbar. Fortschritt und freie Texte bleiben in `localStorage`. Es gibt keine Lehrvideos und keine Laufzeitrequests an Dritte.

Die Zelle `zam-academy:englisch-mittelschule-9` enthält 36 Atome mit 72 Wiederholungskarten. [`coverage.json`](coverage.json) bildet 62 offizielle Statements je Track ab. [`replaces-de-by.json`](replaces-de-by.json) ist proposal-only mit leeren Quellen und Zeilen. Version 0.0 steht zur Lehrkraftprüfung bereit.

## Entwicklung

```bash
npm ci
npx tsc --noEmit
npm test
npm run build
npm run package:zip
```

Der Entwicklungsserver verwendet Port 5336. Die ZIP-Datei enthält ein eigenständiges `index.html`, das in einem aktuellen Browser direkt geöffnet werden kann.
