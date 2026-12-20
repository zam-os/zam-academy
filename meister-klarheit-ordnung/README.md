# Meister der Klarheit und Ordnung (Stufe 1)

Interaktives Erwachsenen-Lernpaket im Weltwissen-Atlas der ZAM Academy (`https://academy.zam-os.org/meister-klarheit-ordnung/`).

## Umfang (Stufe 1)

Stufe 1 bildet das wissenschaftlich abgestimmte Fundament aus [docs/plans/2026-12-20-meister-klarheit-ordnung-konzept.md](../docs/plans/2026-12-20-meister-klarheit-ordnung-konzept.md) mit **8 Kernlektionen** in zwei Lernbereichen und **32 ZAM-Karten**:

- **Lernbereich 1 · Klarheit als System (4 Lektionen):** Visuelle Ruhe & Umgebungsreibung, Flussprinzip ($L = \lambda \cdot T / 2$) mit WIP-Limits & Kindersicherheit, 12-Minuten-Tagesreset & 3-Minuten-Niedrigenergie-Modus, Entrümpeln & Zufluss-Kontrolle — inklusive **Hauptlabor 1 (Fluss-, WIP- & Ausfalltag-Simulator)**.
- **Lernbereich 3 · Textil- & Waschmeisterschaft (4 Lektionen):** Faserkunde (Zellulose, Protein, Synthetik inkl. *Micrococcus*-Geruch), DIN EN ISO 3758:2024-04 (inkl. Trocknungs-Entscheidung), Waschmittel-Chemie & Dosierung nach Wasserhärte (inkl. ausdrücklicher Wollfreigabe), 20–40/60-°C-Strategie & Maschinenpflege — inklusive **Hauptlabor 3 (Etikett-, Programm-, Dosier- & Trocknungs-Prüfstand)**.

Jede Lektion enthält ein interaktives dreiteiliges Inline-SVG-Schaubild, einen Schnellcheck, eine interaktive Werkstatt mit Live-SVG-Status sowie Schreibaufgaben auf Level 1 (mit Leitfragen) und Level 2 (Transfer).

## Entwicklung & Prüfung

- Dev-Server: `npm run dev` (Port `5431`)
- Typecheck & Tests: `npx tsc --noEmit && npm test`
- Single-File-Build & Offline-ZIP: `npm run build && npm run package:zip`

## Datenschutz & Grenzen

Keine Konten, kein Tracking, keine externen Laufzeitanfragen. Fortschritt und eigene Texte bleiben ausschließlich lokal in `localStorage` (`meister_klarheit_ordnung_progress_v1`) und werden über „Lokalen Fortschritt zurücksetzen“ vollständig gelöscht. Das Paket vermittelt Alltagswissen und ersetzt keine medizinische, psychotherapeutische oder rechtliche Beratung.
