# Biologie 12 Gymnasium

A German practice app for Grade 12 biology at the Bavarian nine-year Gymnasium. It follows both LehrplanPLUS Fachlehrpläne of the Qualifikationsphase: [grundlegendes Anforderungsniveau (gA)](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/biologie/grundlegend) and [erhöhtes Anforderungsniveau (eA)](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/biologie/erhoeht).

Learners choose their Anforderungsniveau on the learning path. The gA path has 41 lessons; the eA path adds 17 lessons for content that only the eA plan names, 58 in total. In the gA view the eA lessons stay reachable in a folded list and do not count towards gA progress. The four stages follow the Lernbereiche:

| Stage | Lernbereich | gA | eA |
| --- | --- | ---: | ---: |
| B12 LB 1 | Biologische Sachverhalte betrachten – Erkenntnisse gewinnen – kommunizieren – bewerten | 5 | 5 |
| B12 LB 2 | Genetik und Gentechnik | 21 | 33 |
| B12 LB 3 | Evolution | 9 | 12 |
| B12 LB 4 | Verhaltensökologie – Evolution und Angepasstheit von Verhalten | 6 | 8 |

Every lesson has an explanation with a worked example and key rule, a four-part explorer figure, a quick check, a workshop (sorting or ordering) and two written tasks: guided practice with hints (Level 1) and transfer (Level 2), each compared with a model answer and three criteria. Nineteen interactive models cover experiment design, the genetic code and mutations, gene expression, HIV therapy, antibiotics and ribosomes, gene regulation, PCR, the cell cycle, meiosis and non-disjunction, CRISPR/Cas, crosses, sampling statistics, pedigrees, gel electrophoresis, allele drift, selection forms, Hamilton's rule, optimal foraging and fight escalation. The reference view collects the key rules.

## Run locally or offline

```bash
npm ci
npm run dev        # http://localhost:5383/biologie-gymnasium-12/
npm test           # verbatim curriculum check and Vitest suite
npm run package:zip
node scripts/verify-browser.mjs   # headless Chrome: every lesson, both levels, both themes, two widths
```

Extract `release/ZAM-Academy-Biologie-12-Gymnasium-offline.zip` and open the HTML file. The app needs no server or network; progress, the chosen Anforderungsniveau and written answers stay in this browser (`biologie_gy12_academy_progress_v1`). "Lokalen Fortschritt zurücksetzen" deletes the texts too.

## ZAM cell and legacy cards

[`cell.json`](cell.json) has 58 lesson atoms and 174 cards (three per lesson) with real ULIDs. Atoms of the 17 eA lessons bind `track: "eA"`; shared atoms bind no track, and no shared atom depends on an eA atom. The [coverage matrix](coverage.json) maps all 58 gA and 68 eA Kompetenzerwartungen verbatim.

[`replaces-de-by.json`](replaces-de-by.json) maps the 16 items of four legacy cells: 7 A, 0 B, 9 C. Thomas approved it on 2026-12-12 ("Mapping approved", in the Claude Code session for PR #334). The seven A successors declare `replaces`; the nine C items stay active, and nothing is retired. [`scripts/validate-migration.mjs`](scripts/validate-migration.mjs) checks the transfer. See the [curriculum and legacy comparison](../docs/biologie-gymnasium-12-coverage.md).

The package version is 0.0: teacher review and teacher videos are open.
