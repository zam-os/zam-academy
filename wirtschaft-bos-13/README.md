# Wirtschaft 13 Berufsoberschule · ZAM Academy

Lernpaket für die beiden profilbildenden Wirtschaftsfächer der bayerischen
Berufsoberschule, Jahrgangsstufe 13, Ausbildungsrichtung Wirtschaft (W). Für
BWL laufen zwei Fachlehrpläne nebeneinander; die App schaltet zwischen ihnen
um.

| Auswahl in der App | BWL-Teil | VWL-Teil | Lektionen |
| --- | --- | --- | ---: |
| **Lehrplan bis 2027/28** (Standard) | Betriebswirtschaftslehre/Rechnungswesen 13 (BwR), gültig ab 2019/20 | Volkswirtschaftslehre 13, gültig ab 2019/20 | 46 |
| **Lehrplan ab 2028/29** | Betriebswirtschaftslehre 13 (BWL) | dieselbe | 52 |

Der Link `?plan=alt` oder `?plan=neu` öffnet den gewünschten Stand. Der
Fortschritt bleibt beim Wechsel erhalten.

## Inhalt

| Bereich | BwR 13 | BWL 13 | Lektionen |
| --- | --- | --- | ---: |
| Jahresabschluss und Finanzierung | LB 1 | LB 1 | 11 (je 10 pro Plan) |
| Marketing planen und steuern | – | LB 2 | 6 |
| Produktion und Kosten | LB 3 | LB 3 | 8 (7 in BwR) |
| Controlling | LB 2 | LB 4 | 10 (6 in BwR, 8 in BWL) |
| Personal führen und entwickeln | LB 4 | – | 3 |
| VWL: Wirtschafts- und Fiskalpolitik | LB 1 | LB 1 | 4 |
| VWL: Arbeitsmarkt | LB 2 | LB 2 | 4 |
| VWL: Strukturpolitik | LB 3 | LB 3 | 3 |
| VWL: Wettbewerbspolitik | LB 4 | LB 4 | 3 |
| VWL: Umweltpolitik | LB 5 | LB 5 | 3 |
| VWL: Entwicklungspolitik | LB 6 | LB 6 | 3 |

Jede der 58 Lektionen hat eine Erklärung, ein durchgerechnetes oder
ausformuliertes Beispiel, einen Merksatz, ein anklickbares Schaubild, einen
Schnellcheck, eine Fallwerkstatt und je eine Schreibaufgabe auf zwei Niveaus.
Dazu kommen 34 verschiedene Labore mit je drei Zielen (in 36 Lektionen),
32 Aufgabengeneratoren auf zwei Niveaus (in 33 Lektionen) und eine
Formelsammlung, die sich nach dem gewählten Lehrplan richtet.

Kennzahlen, Bezugsgrößen und Vorzeichen folgen der Merkhilfe BwR und IBV des
ISB (Stand Oktober 2021), zum Beispiel Anfangsbestände bei Rentabilitäten und
„negativ = ungünstig“ bei Abweichungen.

## Entwickeln und prüfen

```bash
npm ci
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/verify-release.mjs
node scripts/check-curriculum.mjs
```

Entwicklungsserver: `npm run dev` (Port 5423). Das Offline-Paket liegt danach
in `release/ZAM-Academy-Wirtschaft-13-BOS-offline.zip`.

Aufbau: `src/curriculum/lessons-*.ts` enthält die Lektionen in einer kurzen
Schreibform, `src/curriculum/lesson.ts` macht daraus die Datensätze.
`src/wirtschaft.ts` enthält die reinen Rechenfunktionen, `src/labs-bwl.ts` und
`src/labs-vwl.ts` die Labore, `src/exercises/generators.ts` die Aufgaben. Die
174 Karten stehen nur in [`cell.json`](cell.json).

Die App lädt nichts von Dritten. Fortschritt und eigene Texte bleiben im
Browser (`wirtschaft_bos13_academy_progress_v1`); „Fortschritt zurücksetzen“
löscht beides.

Lehrplanabgleich, Bestand und offene Punkte:
[`docs/wirtschaft-bos-13-coverage.md`](../docs/wirtschaft-bos-13-coverage.md).
