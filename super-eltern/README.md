# Super-Mom / Super-Dad (`super-eltern`)

Erwachsenen- und Familien-Lernpfad im **Weltwissen** (*Familie & Fürsorge › Elternschaft & Kinder · 0–10 Jahre*), **Stufe 1 (`v0.0`)** auf Basis des abgestimmten wissenschaftlichen Konzepts in [docs/plans/2026-12-22-super-eltern-konzept.md](../docs/plans/2026-12-22-super-eltern-konzept.md).

## Umfang in Stufe 1 (`v0.0`)

- **2 aktive Lernbereiche · 8 Kernlektionen · 3 interaktive Hauptlabore · 32 ZAM-Karten (8 Atome):**
  - **LB 1 (`etappe-1` · Warm-Koralle `--stage-hue: 348`):** Entwicklung, Bindung & altersgerechte Bedürfnisse (0–10 Jahre)
    1. `bindung-feinfuehligkeit` — Bindung, „Serve and Return“ & Beziehungsreparatur statt Perfektion (inkl. NZFH-Schütteltrauma-Notfallkette, § 1631 Abs. 2 BGB & 24/7- vs. Tages-Hilfen)
    2. `entwicklungsfenster-beduerfnisse` — Entwicklungsfenster (0–10 J.), Exekutive Funktionen & realistische Erwartungen (**Hauptlabor 1a:** Alters- & Bedürfnis-Kompass 0–10 Jahre + AWMF-S2k-Medienanker)
    3. `kinderschlaf-sids-routinen` — Kindlicher Schlaf, Abendroutinen & sichere Schlafumgebung (**Hauptlabor 1b:** Schlaf- & SIDS-Sicherheits-Prüfstand 0–10 Jahre inkl. getrennter Einschlaf-Ablage vs. Drehen & Familienbett-Ausschlussregeln)
    4. `selbstwirksamkeit-alltag` — Selbstwirksamkeit, Prozess-Lob & altersgerechte Alltagsbeteiligung
  - **LB 3 (`etappe-3` · Sonnen-Bernstein `--stage-hue: 38`):** Spielen, Sprache & 0-€-Freizeit statt Event-Stress
    5. `freies-spiel-weniger-spielzeug` — Freies Spiel, Risikospiel & Spielzeug-Reduktion (inkl. BfR-Knopfzellen- & BAG-Ertrinkungsschutz)
    6. `dialogisches-vorlesen-sprache` — Dialogisches Vorlesen, Gesprächswechsel & frühe Lernfreude für 0 €
    7. `bewegung-natur-null-euro` — Bewegung (BIÖG & WHO altersgenau inkl. `< 1 J.` wache Bauchlage), Natur & 0-€-Freizeit (**Hauptlabor 3:** 0-€-Spiel-, Bewegungs- & Freizeit-Baukasten + BAG-Ertrinkungsschutz)
    8. `spielimpuls-ohne-animateur` — Spiel begleiten ohne Dauer-Animation & Konsum-Events durchschauen (+ AWMF-S2k-Medienanker)
- **Geplante Ausbaustufen:** Stufe 2 (`v0.1`: LB 2 Co-Regulation & gewaltfreie Grenzen + LB 4 Unfallprävention & Medienbegleitung), Stufe 3 (`v0.2`: LB 5 Familiengemeinschaft & Kinderfreundschaften + LB 6 Co-Parenting, Parental Burnout & Frühe Hilfen).

## Datenschutz & Ethik

- **Vollständig offline & lokal:** Keine externen Requests, keine Konten, kein Tracking. Fortschritt und eigene Übungstexte liegen ausschließlich in `localStorage` (`super_eltern_progress_v1`, `super_eltern_reset_epoch_v1`, `super_eltern_theme`) und werden per „Lokalen Fortschritt zurücksetzen“ auch tab-übergreifend sicher entfernt.
- **Keine persönlichen Kinderdaten, kein „Eltern-Score“:** Alle Übungen nutzen die fiktive Nachbarschaft (*Alex & Sam* mit *Mika* & *Lina* sowie die alleinerziehende *Kim* mit *Noah*).
- **Klare Grenzen & Hilfen:** Ersetzt keine kinderärztliche, psychotherapeutische oder rechtliche Beratung; stigmafreie 24/7- und Tages-Hilfsnummern sind direkt auf der Startseite, in LB 1 und im Bereich *Nachschlagen* verankert.

## Entwicklung & Prüfung

```bash
npm ci
npm run dev        # http://localhost:5433/super-eltern/
npx tsc --noEmit
npm test
npm run build
npm run package:zip
```
