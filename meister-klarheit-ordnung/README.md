# Meister der Klarheit und Ordnung (Vollausbau · LB 1–6)

Interaktives Erwachsenen-Lernpaket im Weltwissen-Atlas der ZAM Academy (`https://academy.zam-os.org/meister-klarheit-ordnung/`).

## Umfang (Stufen 1–3 · Variante B vollständig)

Umsetzung aller sechs Lernbereiche aus [docs/plans/2026-12-20-meister-klarheit-ordnung-konzept.md](../docs/plans/2026-12-20-meister-klarheit-ordnung-konzept.md) mit **22 Kernlektionen**, **8 interaktiven Hauptlaboren** und **88 ZAM-Karten**:

- **Lernbereich 1 · Klarheit als System (4 Lektionen):** Visuelle Ruhe & Umgebungsreibung, Flussprinzip nach Little’s Law ($L = \lambda \cdot W$, periodisch $L = \lambda \cdot T / 2$) mit WIP-Limits & Kindersicherheit, 12-Minuten-Tagesreset & 3-Minuten-Niedrigenergie-Modus, Entrümpeln & Zufluss-Kontrolle — inklusive **Hauptlabor 1 (Fluss-, WIP- & Ausfalltag-Simulator)**.
- **Lernbereich 2 · Gesunder Lebensraum (4 Lektionen):** Raumklima, Stoßlüften & UBA-Schimmelzone (70–80 % vs. 100 % Tauwasser), Sinnerscher Kreis & 4 UBA-Grundmittel, chemische Gefahrensicherheit (Chlorgas-/Chloramin-Stopp, Rückstands-Verschleppung, Notfallkette) sowie gezielte Hygiene (*Targeted Hygiene*) — inklusive **Hauptlabor 2a (Feuchte-, Taupunkt- & Lüftungs-Simulator)** und **Hauptlabor 2b (Reiniger- & Rückstands-Prüfstand)**.
- **Lernbereich 3 · Textil- & Waschmeisterschaft (4 Lektionen):** Faserkunde (Zellulose, Protein, Synthetik inkl. *Micrococcus*-Geruch), DIN EN ISO 3758:2024-04 (inkl. Bügelstufen 120 / 160 / 210 °C & Trocknungs-Entscheidung), Waschmittel-Chemie & Dosierung nach Wasserhärte (inkl. ausdrücklicher Wollfreigabe & UBA-Füllgraden), 20–30/40/60-°C-Strategie & regelmäßige Maschinenpflege — inklusive **Hauptlabor 3 (Etikett-, Programm-, Dosier- & Trocknungs-Prüfstand)**.
- **Lernbereich 4 · Flecken, Form & Garderobe (3 Lektionen):** Flecken-Triage nach Stoffklasse & Pflegeetikett, mechanischer Waschschutz, Lüften statt Überwaschen & UBA-Mottenschutz sowie modulare Garderobe & geschlossener Wäsche-Kreislauf — inklusive **Hauptlabor 4 (12-Fälle-Flecken- & Formstabilitäts-Triage)**.
- **Lernbereich 5 · Informations-, Papier- & Digitale Grundordnung (4 Lektionen):** Ein-Eingang-Postfluss & Open Loops, deutsche Aufbewahrungs- & Verjährungsfristen (§ 14b UStG, §§ 195/199/438/634a BGB, Verbraucherzentrale, Abgrenzung zur Vorsorgemappe), Benachrichtigungs-Triage nach Konsequenz (inkl. BBK-Warn-App NINA) & ISO-Dateinamen sowie digitale Resilienz (BSI, 3-2-1-Offline-Backup, Passwortmanager, TOTP vs. Passkeys) — inklusive **Hauptlabor 5a (Dokumenten- & Fristen-Triage)** und **Hauptlabor 5b (Fiktiver Gerätesicherungs- & Verlust-Check)**.
- **Lernbereich 6 · Gemeinsame Ordnung im Alltag (3 Lektionen):** 4 Phasen kognitiver Hausarbeit (*Mental Load* nach Daminger 2019), ganze Verantwortungsketten & Ausfall-Stresstest, sichtbare Zonen (Küche/BZfE-Verbrauchsdatum + BfR-Kaltzone, reizarme Ruhezone, Kindersicherheit) sowie 3-Ebenen-Langzeitrhythmus & Fresh-Start-Neustart — inklusive **Hauptlabor 6 (4-Phasen-Verantwortungs- & Ausfall-Diagramm)**.

Jede Lektion enthält ein interaktives dreiteiliges Inline-SVG-Schaubild, einen Schnellcheck, eine interaktive Werkstatt mit Live-SVG-Status sowie Schreibaufgaben auf Level 1 (mit Leitfragen) und Level 2 (Transfer).

## Entwicklung & Prüfung

- Dev-Server: `npm run dev` (Port `5431`)
- Typecheck & Tests: `npx tsc --noEmit && npm test`
- Single-File-Build & Offline-ZIP: `npm run build && npm run package:zip`

## Datenschutz & Grenzen

Keine Konten, kein Tracking, keine externen Laufzeitanfragen. Fortschritt und eigene Texte bleiben ausschließlich lokal in `localStorage` (`meister_klarheit_ordnung_progress_v1`) und werden über „Lokalen Fortschritt zurücksetzen“ 2-Tab-abgesichert vollständig gelöscht. Das Paket vermittelt Alltagswissen und ersetzt keine medizinische, psychotherapeutische oder rechtliche Beratung.
