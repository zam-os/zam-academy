# Super-Mom / Super-Dad (`super-eltern`)

Erwachsenen- und Familien-Lernpfad im **Weltwissen** (*Familie & Fürsorge › Elternschaft & Kinder · 0–10 Jahre*), **Stufe 2 (`v0.1`)** auf Basis des abgestimmten wissenschaftlichen Konzepts in [docs/plans/2026-12-22-super-eltern-konzept.md](../docs/plans/2026-12-22-super-eltern-konzept.md).

## Umfang in Stufe 2 (`v0.1`)

- **4 aktive Lernbereiche · 16 Kernlektionen · 6 interaktive Hauptlabore · 64 ZAM-Karten (16 Atome):**
  - **LB 1 (`etappe-1` · Warm-Koralle `--stage-hue: 348`):** Entwicklung, Bindung & altersgerechte Bedürfnisse (0–10 Jahre)
    1. `bindung-feinfuehligkeit` — Bindung, „Serve and Return“ & Beziehungsreparatur statt Perfektion (inkl. NZFH-Schütteltrauma-Notfallkette, § 1631 Abs. 2 BGB & 24/7- vs. Tages-Hilfen)
    2. `entwicklungsfenster-beduerfnisse` — Entwicklungsfenster (0–10 J.), Exekutive Funktionen & realistische Erwartungen (**Hauptlabor 1a:** Alters- & Bedürfnis-Kompass 0–10 Jahre + AWMF-S2k-Medienanker)
    3. `kinderschlaf-sids-routinen` — Kindlicher Schlaf, Abendroutinen & sichere Schlafumgebung (**Hauptlabor 1b:** Schlaf- & SIDS-Sicherheits-Prüfstand 0–10 Jahre inkl. getrennter Einschlaf-Ablage vs. Drehen & Familienbett-Ausschlussregeln)
    4. `selbstwirksamkeit-alltag` — Selbstwirksamkeit, Prozess-Lob & altersgerechte Alltagsbeteiligung
  - **LB 2 (`etappe-2` · Tief-Pflaume `--stage-hue: 292`):** Emotionale Co-Regulation, gewaltfreie Grenzen & Familienfrieden
    5. `coregulation-autonomiephase` — Emotionale Co-Regulation & Wutanfälle in der Autonomiephase (**Hauptlabor 2:** Alltagskonflikt- & Co-Regulations-Prüfstand inkl. 2-Uhr-Nachtkrise mit real 24/7 erreichbaren Hilfen)
    6. `autoritative-grenzen-gewaltfrei` — Autoritative Grenzen, Gewaltfreiheit (§ 1631 Abs. 2 BGB) & Schütteltrauma-Schutz
    7. `geschwister-konflikte-reparieren` — Konflikte fair begleiten, Reparieren nach Eskalation & ohne Beschämung führen
    8. `frustration-autonomie-mut` — Frustrationstoleranz stärken statt „Rasenmäher-Eltern“ (Scaffolding)
  - **LB 3 (`etappe-3` · Sonnen-Bernstein `--stage-hue: 38`):** Spielen, Sprache & 0-€-Freizeit statt Event-Stress
    9. `freies-spiel-weniger-spielzeug` — Freies Spiel, Risikospiel & Spielzeug-Reduktion (inkl. BfR-Knopfzellen- & BAG-Ertrinkungsschutz)
    10. `dialogisches-vorlesen-sprache` — Dialogisches Vorlesen, Gesprächswechsel & frühe Lernfreude für 0 €
    11. `bewegung-natur-null-euro` — Bewegung (BIÖG & WHO altersgenau inkl. `< 1 J.` wache Bauchlage), Natur & 0-€-Freizeit (**Hauptlabor 3:** 0-€-Spiel-, Bewegungs- & Freizeit-Baukasten + BAG-Ertrinkungsschutz)
    12. `spielimpuls-ohne-animateur` — Spiel begleiten ohne Dauer-Animation & Konsum-Events durchschauen (+ AWMF-S2k-Medienanker)
  - **LB 4 (`etappe-4` · Ozean-Indigo `--stage-hue: 214`):** Kindersicherheit, Unfallprävention & Medienbegleitung (0–10 Jahre)
    13. `unfallschutz-wasser-knopfzellen` — Akute Unfallprävention: Stilles Ertrinken, Knopfzellen, Sturz & Verbrühung (**Hauptlabor 4a:** Akuter Kinder- & Haushaltssicherheits-Prüfstand 0–10 Jahre)
    14. `verkehr-vorsorge-notfall` — Verkehrssicherheit (§§ 21, 21a StVO), Vorsorge (U1–U9 + neue U10), STIKO & 24/7-Notfallkette
    15. `bildschirmzeit-awmf-vorbild` — Altersgerechte Bildschirmzeiten (AWMF S2k `027-075`, 0–12 J.) & Schutz vor Technoference (**Hauptlabor 4b:** AWMF-S2k-Medien- & Bildschirmzeit-Prüfstand 0–10 Jahre)
    16. `medienregeln-sharenting-schutz` — Mitwachsende Medienregeln, Kinderschutz (§§ 12, 14 JuSchG) & Sharenting (§§ 22, 23 KunstUrhG)
- **Geplante Ausbaustufe 3 (`v0.2`):** LB 5 (Familiengemeinschaft & Kinderfreundschaften) + LB 6 (Co-Parenting, Parental Burnout BR² & Frühe Hilfen).

## Datenschutz & Ethik

- **Vollständig offline & lokal:** Keine externen Requests, keine Konten, kein Tracking. Fortschritt und eigene Übungstexte liegen ausschließlich in `localStorage` (`super_eltern_progress_v1`, `super_eltern_reset_epoch_v1`, `super_eltern_theme`) und werden per „Lokalen Fortschritt zurücksetzen“ auch tab-übergreifend sicher entfernt.
- **Keine persönlichen Kinderdaten, kein „Eltern-Score“:** Alle Übungen nutzen die fiktive Nachbarschaft (*Alex & Sam* mit *Mika* & *Lina* sowie die alleinerziehende *Kim* mit *Noah*).
- **Klare Grenzen & Hilfen:** Ersetzt keine kinderärztliche, psychotherapeutische oder rechtliche Beratung; stigmafreie 24/7- und Tages-Hilfsnummern sind direkt auf der Startseite, in den Lektionen und im Bereich *Nachschlagen* verankert.

## Entwicklung & Prüfung

```bash
npm ci
npm run dev        # http://localhost:5433/super-eltern/
npx tsc --noEmit
npm test
npm run build
npm run package:zip
```
