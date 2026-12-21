# Gesunde Ernährung (`gesunde-ernaehrung`)

Erwachsenen-Lernpfad im Weltwissen-Atlas der ZAM Academy (**Gesundheit & Energie › Ernährung** · **Stufe 1: LB 1 & LB 3**, 8 Kernlektionen, 4 interaktive Hauptlabore, 32 ZAM-Karten).

- **Wissenschaftliche Grundlegung & Auswahlplan:** [`docs/plans/2026-12-21-gesunde-ernaehrung-konzept.md`](../docs/plans/2026-12-21-gesunde-ernaehrung-konzept.md)
- **Geprüfte Primärquellen:** [`docs/gesunde-ernaehrung-quellen.md`](../docs/gesunde-ernaehrung-quellen.md) & [`coverage.json`](coverage.json)
- **ZAM-Zelle:** `zam-academy:gesunde-ernaehrung` ([`cell.json`](cell.json) · 8 Atome, 32 Karten, `typical_age_min: 18`)

## Inhalte in Stufe 1 (`v0.0`)

- **Lernbereich 1 — Energie, Sättigung & Flüssigkeit (4 Lektionen · `--stage-hue: 142`):**
  1. `energie-saettigung-alltag` — Sättigungsarchitektur, Energiedichte & Ballaststoffe (≥ 30 g/Tag) inkl. BIÖG-Leitplanke
  2. `trinken-koffein-alkohol` — Wasser (~1,5 l), freie Zucker (< 10 % / < 5 %) ohne Süßstoff-Ersatz (WHO 2023), dosis-/zeitabhängiges Koffein-Schlafmodell (Gardiner 2023/2025) & Alkohol (DGE 2024) inkl. Schwangerschafts-Leitplanke (**Hauptlabor 1a**)
  3. `upf-verarbeitungsgrad` — Ultra-Processed Foods differenziert von klugen Alltags-Basics (TK-Gemüse, Hülsenfrüchte im Glas, Vollkornbrot)
  4. `alltagsteller-makros` — Alltagsteller nach DGE 2024 (Gemüse/Obst, Vollkorn, gute Pflanzenöle, ≤ 300 g Fleisch/Wurst, ≤ 6 g Salz) inkl. Kleinkind-Nuss- & B12-Leitplanken (**Hauptlabor 1b**)
- **Lernbereich 3 — Einkaufen, Etiketten-Detektiv & Budget-Kompetenz (4 Lektionen · `--stage-hue: 38`):**
  5. `zutatenliste-lmiv` — EU-LMIV-Zutatenliste, QUID, 14 Allergene, „ohne Zuckerzusatz“ (VO (EG) Nr. 1924/2006 ≠ zuckerfrei) & Kinder-Marketing (VZ Marktcheck 2025) inkl. Allergie-/112-Leitplanke
  6. `naehrwerttabelle-nutriscore` — „Big 7“ pro 100 g/ml & freiwilliger Nutri-Score (§ 4a LMIDV) innerhalb derselben Kategorie (**Hauptlabor 3a · 8 Produktpaare**)
  7. `budget-naehrstoffdichte` — Budgetbewusstes Einkaufen mit Grundpreis & Abtropfgewicht (§§ 4, 5 PAngV) & Preis-Nährstoff-Champions (**Hauptlabor 3b · 60-€-Wochenkorb**)
  8. `einkaufs-umgebungsdesign` — Essumgebung, Portionsgrößeneffekt (Hollands 2015) & 18:30-Uhr-Abend-Defaults

Stufe 2 (LB 2 Mikronährstoffe/Kostformen/Grenzen & LB 4 Feierabendküche/BfR-Küchensicherheit) und Stufe 3 (LB 5 1 000 Tage/Kleinkind-Sicherheit & LB 6 Familienküche/Responsive Feeding) bauen nahtlos auf diesen stabilen semantischen Lektions-IDs auf.

## Lokale Entwicklung & Prüfung

```bash
npm ci
npm run dev          # Dev-Server auf http://localhost:5432/gesunde-ernaehrung/
npx tsc --noEmit
npm test
npm run build
npm run package:zip  # Erstellt & prüft release/ZAM-Academy-Gesunde-Ernaehrung-offline.zip
```
