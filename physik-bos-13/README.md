# Physik 13 Berufsoberschule · ZAM Academy

Physik für die 13. Klasse an der Berufsoberschule in Bayern. Die App hat drei
Lernwege, einen je Fachlehrplan; oben im Lernpfad wählt man den eigenen:

| Lernweg | Fachlehrplan | Lektionen | Kompetenzerwartungen | Stunden |
| --- | --- | ---: | ---: | ---: |
| Technik, bis 2027/28 (Standard) | [Physik 13 (T), gültig ab 2019/20](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/physik/t) | 41 | 29 | 140 |
| Technik, ab 2028/29 | [Physik 13 (T), gültig ab 2028/29](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/physik/t_gueltig_ab_28_29) | 32 | 26 | 140 |
| ABU | [Physik Additum 13 (ABU)](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/physik/wahl-abu) | 20 | 14 | 56 |

Zusammen sind es 56 Lektionen mit 56 Modellen, 43 Aufgabengeneratoren auf zwei
Stufen und 168 ZAM-Karten. Der Lehrplanabgleich und die offenen Punkte stehen
in [docs/physik-bos-13-coverage.md](../docs/physik-bos-13-coverage.md).

## Aufbau

- `src/curriculum/lessons-*.json`: eine Datei je Etappe; `plans` nennt die
  Lernwege einer Lektion. `sources.ts` hält Lernbereiche, Stunden und Anker.
- `src/models/labs.ts`, `labs-abu.ts`: Regler, Anzeigen und Diagramme;
  `schroedinger.ts` löst die stationäre Schrödingergleichung numerisch.
- `src/ui/scenes.ts`: eine Zeichnung je Modell, darüber das Diagramm aus `lab.ts`.
- `src/exercises/generators.ts`: Level 1 geführt, Level 2 Transfer.
- `cell.json`: der einzige Ort der Karten.

`_` und `^` in Lerntexten (`E_kin,max`, `e^{−λt}`) setzt `rich()` in
`src/workshop.ts` als Index und Hochzahl.

## Datenschutz

Keine Konten, kein Tracking, keine externen Anfragen zur Laufzeit. Lernstand,
Texte und Versuchsnotizen bleiben unter `physik_bos13_academy_progress_v1`, das
Farbschema unter `physik_bos13_theme` im Browser. „Lokalen Fortschritt
zurücksetzen“ löscht auch die Texte. Videos enthält das Paket nicht.

## Entwicklung

```bash
npm ci
npm run dev          # Port 5426
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/check-curriculum.mjs
node scripts/verify-release.mjs
```
