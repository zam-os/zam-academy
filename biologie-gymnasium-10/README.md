# Biologie 10 Gymnasium · ZAM Academy

Ein gemeinsamer Lernpfad für alle Ausbildungsrichtungen am bayerischen Gymnasium. Das Paket umfasst **24 Lektionen**, **24 thematisch illustrierte, interaktive SVG-Szenen**, **16 eingebettete Modellansichten aus zehn Modelltypen mit animierten biologischen Prozessen**, **48 Schreibaufgaben auf zwei Niveaus** und **73 ZAM-Karten**. Es folgt allen vier Lernbereichen des offiziellen [LehrplanPLUS Biologie 10 Gymnasium](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/biologie).

| Lernbereich | Lektionen | Beispiele interaktiver Arbeit |
| --- | ---: | --- |
| B10 LB 1 · Erkenntnisse gewinnen – kommunizieren – bewerten | 5 | Hypothesen, quantitative Untersuchungen, Datendeutung, Modellgrenzen, Quellenprüfung und Gesundheitsurteile bearbeiten. |
| B10 LB 2 · Ökosystem Mensch | 5 | Mikrobiom verschieben, bakterielle und virale Infektionen unterscheiden, Abwehr und Allergie ordnen, Immunisierung und Antibiotikaresistenz modellieren. |
| B10 LB 3 · Stoff- und Energieumwandlung im Menschen | 11 | Nährstoffe vergleichen, Ernährung planen, Enzyme und Verdauung steuern, Resorption, Diffusion, Kreislauf und ATP-Bilanzen untersuchen. |
| B10 LB 4 · Vergangenheit und Zukunft des Menschen | 3 | Erdgeschichte ordnen, Homo sapiens systematisch einordnen, Fossilbefunde zu Hypothesen und kulturellen Wandel bewerten. |

Jede Lektion bietet eine Erklärung mit Beispiel und Merksatz, einen Schnellcheck, eine Zuordnungs- oder Ordnungswerkstatt und Schreibaufgaben auf **Level 1 (mit Leitfragen)** sowie **Level 2 (Transfer)**. Eigene Entwürfe lassen sich gegen eine mögliche Antwort und drei Kriterien einschätzen. Lernstand und Texte bleiben lokal in `localStorage` (`biologie_gy10_academy_progress_v1`).

## Hinweise für Eltern und Lehrkräfte

- **Geteiltes Gerät / Benutzerkonto:** Lernstand und freie Antworttexte bleiben nur im verwendeten Browser. Teile sich ein Benutzerkonto mehrere Lernende, löscht **Lokalen Fortschritt zurücksetzen** Abschlüsse und Texte; der Marker „Wo bleibt mein Text?“ erinnert direkt neben dem Eingabefeld daran.
- **Praktische Unterrichtsanteile:** Drei Kompetenzerwartungen zu realen Messungen, selbständiger Fachquellenrecherche und Fossilmaterial sind in [coverage.json](coverage.json) als `supported` markiert und werden durch Unterricht im Fachraum ergänzt.
- **Entwicklungsstand:** Paketversion `0.1`. Fachliche Lehrkraftprüfung und kuratierte Erklärvideos sind noch offen.

Die [Abdeckungsmatrix](coverage.json) ordnet alle 28 Kompetenzerwartungen wortgetreu den Lektionen zu. Die [Dokumentation](../docs/biologie-gymnasium-10-coverage.md) hält Curriculum- und Quellenprüfung fest. Thomas hat das Mapping in [replaces-de-by.json](replaces-de-by.json) am 5. Dezember 2026 freigegeben: Die vollständige Altkartenfrage `…J04` geht ungeteilt auf `b10-humanevolution-altfrage` über; die drei übrigen Historien bleiben aktiv.

## Ausführen und prüfen

```sh
npm ci
npm run dev         # http://localhost:5348/biologie-gymnasium-10/
npx tsc --noEmit
npm test
npm run build
npm run package:zip
CHROME_BIN=/path/to/chrome node scripts/verify-browser.mjs
ZAM_CORE=file:///pfad/zu/zam-core/dist/index.js node scripts/validate-migration.mjs
```

Die Browserprüfung öffnet `dist/index.html` vollständig offline und prüft alle 24 Lektionen auf beiden Niveaus in Hell/Dunkel und 1280/390 px. Das Offline-Archiv entsteht als `release/ZAM-Academy-Biologie-10-Gymnasium-offline.zip`. Alle Schaubilder und Modelle sind Inline-SVG; die App selbst stellt keine Drittanfragen.
