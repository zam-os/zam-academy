# Chemie 9 Gymnasium · ZAM Academy

Lehrplan-Paket für das bayerische Gymnasium (Jahrgangsstufe 9,
[LehrplanPLUS Chemie 9 NTG](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/chemie/ch-ntg)
sowie [LehrplanPLUS Chemie 9 HG/SG/MuG/WWG/SWG](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/chemie/ch)).
Veröffentlicht unter `https://academy.zam-os.org/chemie-gymnasium-9/`.

## Ausbildungsrichtungen im Paket

- **NTG (35 Lektionen, 5 Etappen):** Deckt alle verpflichtenden Inhalte von C9 LB 1 bis LB 5 einschließlich des Profilbereichs (28 Profil-Richtstunden) vollständig ab:
  1. **Wie Chemiker denken und arbeiten** (LB 1 · 4 Lektionen)
  2. **Atombau und gekürztes Periodensystem** (LB 2 · 5 Lektionen, inkl. Profil Spektren)
  3. **Donator-Akzeptor-Konzept: Elektronenübergänge** (LB 3 · 7 Lektionen, inkl. Profil Redoxreihe/Batterien)
  4. **Moleküle: Orbital- bis EPA-Modell & Kohlenwasserstoffe** (LB 4 · 9 Lektionen, inkl. Profil Bromwasser-Nachweis)
  5. **Wechselwirkungskonzept und Stoffeigenschaften** (LB 5 · 10 Lektionen, inkl. Profil Gruppennachweise, Viskosität/Siedetemperatur, Löslichkeit, Kalorimetrie)
- **HG, SG, MuG, WWG, SWG (10 Pflichtlektionen + Verweis):**
  - Lernbereich 1 (Berufsfelder: `quellen-berufe`), Lernbereich 5 (Atombau & gekürztes PSE: 3 Lektionen) und Lernbereich 6 (Elektronenübergänge: 6 Lektionen).
  - Für die in diesen Ausbildungsrichtungen erst in Jahrgangsstufe 9 unterrichteten Grundlagen (C9 LB 1 Basis und LB 2–4: Stoffe, chemische Reaktion, Salze/Kern-Hülle-Modell) verweist das Paket im Lernpfad auf [`chemie-gymnasium-8`](https://academy.zam-os.org/chemie-gymnasium-8/); die ZAM-Zelle dort bindet diese Atome bereits direkt für `HG`, `SG`, `MuG`, `WWG` und `SWG` in Jahrgangsstufe 9.

## Lerninhalt & ZAM-Zelle

- **35 Lektionen** mit dreiteiligem interaktiven Entdecker-Schaubild, vollständigem Erklärungstext mit Beispiel und Merksatz, Formelsammlung, Schnellcheck (3 Optionen), interaktivem SVG-Labor (35 eigenständige Modelle/Versuche, 16 mit ziehbaren Griffen, mindestens 3 Ziele) und Aufgabengeneratoren auf zwei Stufen (`Level 1` angeleitet, `Level 2` Transfer).
- **105 ZAM-Karten** (`cell.json`: 35 Atome 1 : 1 zu den Lektionen, 70 `tier1_fast` mit kuratierten Distraktoren + 35 `tier2_synthesis` mit Musterlösung).
- **Altzellen-Abgleich:** `replaces-de-by.json` ist freigegeben (`"status": "approved"`, `"approved": "2026-12-03"`); `cell.json` deklariert die 3 Kategorie-A-Ersetzungen (5 Kategorie-C-Karten bleiben aktiv), geprüft durch `scripts/validate-migration.mjs`.
- **Schreibkonvention & Datenschutz:** Deutsche Dezimalkommata (`fmt()`), echtes Minuszeichen `−` (U+2212), keine Drittanfragen, keine Lehrer-Videos (separater Folgeschritt). Lernstand und Einstellung werden ausschließlich lokal im Browser unter `chemie_gym9_academy_progress_v1` und `chemie_gym9_theme` gespeichert.

## Entwicklung & Prüfung

```bash
npm ci
npm run dev          # http://localhost:5331/chemie-gymnasium-9/
npx tsc --noEmit
npm test
npm run build
npm run package:zip
node scripts/verify-release.mjs
```

Ausführliche Lehrplan- und Altzellen-Dokumentation unter
[`docs/chemie-gymnasium-9-coverage.md`](../docs/chemie-gymnasium-9-coverage.md).
