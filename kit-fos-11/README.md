# Künstliche Intelligenz, Informatik und Technologie 11 Fachoberschule · ZAM Academy

Eigenständige Lern-App für **KIT 11 an der bayerischen Fachoberschule** nach dem [Fachlehrplan Künstliche Intelligenz, Informatik und Technologie 11](https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/kuenstliche_intelligenz_informatik_u_technologie) im LehrplanPLUS (gültig ab Schuljahr 2026/27), gebündelt mit der ZAM-Wissenszelle `zam-academy:kit-fos-11`.

- **Online (nach Merge auf GitHub Pages):** `https://academy.zam-os.org/kit-fos-11/`
- **ZAM-Zelle:** [`cell.json`](cell.json) (`zam-academy:kit-fos-11`, 28 Atome, 84 Abrufkarten)
- **Offline-Paket:** `release/ZAM-Academy-KIT-11-offline.zip` (eine selbsttragende HTML-Datei ohne Fremd-Requests)

Ein Fachlehrplan „Informatik 11" der Fachoberschule existiert nicht: Laut [Fachprofil Informatik](https://www.lehrplanplus.bayern.de/fachprofil/fos/informatik) wird das Fach Informatik an der Fachoberschule erst in den Jahrgangsstufen 12 und 13 angeboten. In Jahrgangsstufe 11 steht stattdessen das Fach **Künstliche Intelligenz, Informatik und Technologie (KIT)** im Lehrplan. Dieses Paket deckt dessen sieben Lernbereiche vollständig ab.

Die Lernbereiche sind in Pflicht- und Wahlmodule aufgeteilt: LB 1, LB 2 und LB 7 sind Pflicht, aus LB 3 bis LB 6 werden zwei weitere Module gewählt. Das Paket enthält deshalb alle sieben Lernbereiche; die Lektionen der Wahlmodule sind in [`coverage.json`](coverage.json) als `optional_lessons` ausgewiesen.

## Lernbereiche und Aufbau

| Lernbereich | Stunden (ca.) | Etappe | Lektionen | Karten |
| --- | ---: | --- | ---: | ---: |
| `KIT11 LB 1` Arbeiten und Lernen mit KI | 12 | 1 · Arbeiten und Lernen mit KI | 4 | 12 |
| `KIT11 LB 2` Tabellenkalkulation | 8 | 2 · Tabellenkalkulation | 4 | 12 |
| `KIT11 LB 3` Maschinenbau (optional) | 12 | 3 · Maschinenbau | 4 | 12 |
| `KIT11 LB 4` Elektrotechnik – Gleichstromtechnik (optional) | 12 | 4 · Elektrotechnik | 4 | 12 |
| `KIT11 LB 5` Bautechnik (optional) | 12 | 5 · Bautechnik | 4 | 12 |
| `KIT11 LB 6` Informations- und Kommunikationstechnik (optional) | 12 | 6 · IuK | 4 | 12 |
| `KIT11 LB 7` Einfache kompetenzorientierte Projektarbeit | 12 | 7 · Projektarbeit | 4 | 12 |
| **Gesamt** | **80** | **7 Etappen** | **28** | **84** |

Jede Lektion hat

1. eine **Erklärung mit Beispiel und Merksatz** in Schulsprache und einen **Schnellcheck** mit drei Antworten;
2. eine **Werkstatt** mit genau drei Aufträgen, die zu Beginn offen sind — von der Zuordnung der Lernverfahren über den Prompt-Baukasten, das Bewertungsraster und die Knotenregel bis zum U-Wert und zum Bauablaufplan;
3. **Aufgaben auf zwei Stufen** (`Level 1: geführt`, `Level 2: Transfer`), je drei richtige pro Stufe;
4. Merksätze und Fachbegriffe in der Übersicht **Fachbegriffe**. Der Fortschritt bleibt im Browser (`localStorage`-Schlüssel `kit_fos11_academy_progress_v1` und `kit_fos11_theme`).

## Abgrenzung zum Unterricht

Ein Teil der Kompetenzerwartungen steht in [`coverage.json`](coverage.json) als `"status": "supported"`: das Arbeiten in einem echten Tabellenkalkulationsprogramm (LB 2), die Werkstoffprüfung und die Untersuchung einer realen Maschine (LB 3), die Untersuchung elektrotechnischer Systeme (LB 4), die praktischen Übungen zum Digitalisieren (LB 6) und die eigentliche Projektarbeit mit Präsentation und Reflexion (LB 7). Die App trainiert Begriffe, Modelle, Rechnungen und Entscheidungen; die Arbeit mit echten Werkzeugen, Werkstoffen und Systemen bleibt im Unterricht.

Für dieses Fach und diese Schulart gibt es keine alten `de-by`-Karten; die Zelle deklariert deshalb keine `replaces` und keine `retired_items`, und es gibt keine [`replaces-de-by.json`](replaces-de-by.json).

## Entwicklung und Prüfung

```bash
npm ci
npm run dev                  # Entwicklungsserver auf http://localhost:5364/kit-fos-11/
npm run typecheck
npm test
npm run build
npm run package:zip
node scripts/verify-release.mjs
node scripts/check-curriculum.mjs
ZAM_CORE=<file URL of zam-core's dist/index.js> node scripts/validate-cell.mjs
```

`node scripts/check-curriculum.mjs` prüft alle 26 Kompetenzerwartungen und alle 26 Inhalte aus [`coverage.json`](coverage.json) wörtlich gegen den gespeicherten Snapshot des Fachlehrplans in `tests/fixtures/` und dessen SHA-256. Die Zuordnung und die Abgrenzung zum Unterricht stehen in [`docs/kit-fos-11-coverage.md`](../docs/kit-fos-11-coverage.md). Paketversion 0.0 ist offen für die Lehrkraftprüfung.
