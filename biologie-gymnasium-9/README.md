# Biologie 9 Gymnasium · ZAM Academy

Ein gemeinsamer Lernpfad für alle Ausbildungsrichtungen am bayerischen Gymnasium. Das Paket umfasst **32 Lektionen**, **32 interaktive 4‑teilige SVG‑Schaubilder**, **22 interaktive SVG‑Modelle**, **64 Schreibaufgaben auf zwei Niveaus** und **96 ZAM‑Karten**. Es folgt allen sechs Lernbereichen des offiziellen [LehrplanPLUS Biologie 9 Gymnasium](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/biologie).

| Lernbereich | Lektionen | Beispiele interaktiver Arbeit |
| --- | ---: | --- |
| B9 LB 1 · Erkenntnisse gewinnen – kommunizieren – bewerten | 5 | Quantitative Versuche mit Störgrößenkontrolle planen, Lichtmikroskop‑Bereiche erkunden, Insekten bestimmen, Fehlerquellen & Modelle prüfen, Quellen bewerten. |
| B9 LB 2 · Mikroorganismen in der Biotechnologie | 4 | Bakterium und Pilzzelle vergleichen, Hefe‑Gärung vs. Zellatmung im Bioreaktor steuern, Küchenhygiene und Haltbarmachung prüfen. |
| B9 LB 3 · Genetik und Gentechnik | 10 | Proteinfaltung und Denaturierung testen, komplementäre DNA‑Basenpaare bauen, Genwirkkette durchlaufen, Chromosomen‑Zählübungen, Mitose & Meiose vergleichen, Pränataldiagnostik & Gentechnik bewerten. |
| B9 LB 4 · Evolution | 4 | *Archaeopteryx* als Mosaikform auswerten, Populationsverschiebung durch Mutation/Selektion modellieren, Verbreitung von Allelen durch Selektion vergleichen, allopatrische Artbildung nachvollziehen. |
| B9 LB 5 · Biodiversität bei Wirbellosen – Variabilität und Angepasstheit | 6 | Skelett‑Grundbaupläne vergleichen, Insektenbeine & Flügel zu Lebensräumen prüfen, Kiemen/Tracheen/Kreisläufe gegenüberstellen, Mundwerkzeuge, Metamorphose‑Hormone und Bienen‑Facettenauge mit UV‑Sicht testen. |
| B9 LB 6 · Ökosystem Boden | 3 | Wasserkapazität von Sand, Lehm und Ton vergleichen, Humusbildung und Kohlenstoffatomkreislauf steuern, Bodenverdichtung und nachhaltigen Bodenschutz abwägen. |

Jede Lektion bietet eine verständliche Erklärung mit Beispiel und Merksatz, einen Schnellcheck mit Rückmeldung, eine Zuordnungs- oder Ordnungswerkstatt und Schreibaufgaben auf **Level 1 (mit Leitfragen)** und **Level 2 (Transfer)**. Eigene Entwürfe lassen sich gegen eine mögliche Musterlösung und drei Kriterien einschätzen. Lernstand und eigene Texte bleiben lokal in `localStorage` (`biologie_gy9_academy_progress_v1`).

## Hinweise für Eltern und Lehrkräfte

- **Geteiltes Gerät / Benutzerkonto:** Lernstand und freie Antworttexte bleiben ausschließlich lokal im verwendeten Browser gespeichert; es gibt keine Konten, keine Serverübertragung und keine automatische Bewertung. Teilen sich mehrere Schülerinnen und Schüler ein Gerät oder Benutzerkonto, löscht **Lokalen Fortschritt zurücksetzen** im Lernpfad alle gespeicherten Abschlüsse und Texte; der Hinweis neben dem Eingabefeld („Wo bleibt mein Text?“) erinnert direkt daran.
- **Praktische Unterrichtsanteile:** Sechs Kompetenzerwartungen mit realem Mikroskopieren, Freilandbeobachtung, Bestimmungsübungen oder Bodenproben sind in [coverage.json](coverage.json) als `supported` markiert und werden durch Unterrichts- und Exkursionspraxis ergänzt.
- **Entwicklungsstand:** Startversion `0.0` — eine fachliche Lehrkraftprüfung und kuratierte Erklärvideos (`teacherVideo`) sind noch offen.

Die [Abdeckungsmatrix](coverage.json) ordnet alle 42 Kompetenzerwartungen des LehrplanPLUS wortgetreu den Lektionen zu. Die [Dokumentation zu Lehrplanabdeckung und Bestandsabgleich](../docs/biologie-gymnasium-9-coverage.md) protokolliert alle Quellenprüfungen sowie den Vorschlag (`proposal-only`) zu bestehenden `de-by`-Karten der 9. und benachbarten 10. Jahrgangsstufe in [replaces-de-by.json](replaces-de-by.json).

## Ausführen und prüfen

```sh
npm ci
npm run dev         # http://localhost:5325/biologie-gymnasium-9/
npm run typecheck
npm test
npm run build
npm run package:zip
CHROME_BIN=/path/to/chrome node scripts/verify-browser.mjs
```

Die Browserprüfung öffnet die gebaute Einzeldatei `dist/index.html` ohne Netzwerkzugriff. Mit gesetztem `BROWSER_QA_DIR` speichert sie Screenshots im Hell- und Dunkelmodus. Das Offline-Archiv entsteht unter `release/ZAM-Academy-Biologie-9-Gymnasium-offline.zip`.

Alle Lernbereiche, die 32 vierteiligen Entdecker-Schaubilder und die 22 interaktiven SVG-Modelle sind als eigenständige Inline-SVGs umgesetzt und arbeiten vollständig ohne Drittanfragen oder externe Medien.
