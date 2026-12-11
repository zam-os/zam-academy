# Deutsch 12/13 · Bavarian Gymnasium (Qualifikationsphase)

Hands-on training app for German in the Bavarian Gymnasium Qualifikationsphase
(grades 12 and 13). It follows the single joint [LehrplanPLUS Fachlehrplan
Deutsch 12/13](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/deutsch/regulaer)
(erhöhtes Anforderungsniveau, all Ausbildungsrichtungen — there is no separate gA
plan for Deutsch). 63 lessons in four Lernbereiche, 126 linked ZAM cards
(63 atoms × 2). Version `0.1`: teacher review is still open. Version 0.1 adopts
strengths from the parallel Claude worktree into the existing lessons (authentic
primary texts: Rilke „Der Panther“, Büchner „Hessischer Landbote“ and „Woyzeck“;
deeper genre narratology; Vormärz/Naturalismus lineage; language-acquisition
theories) without changing published lesson/item ids or card text — see
[../docs/deutsch-gymnasium-12-vergleich-claude.md](../docs/deutsch-gymnasium-12-vergleich-claude.md).

- **Sprechen und Zuhören** (10 lessons): verstehendes Zuhören, gesprochene Texte,
  interpretierender Vortrag, Referat und Rede, Medien, Rhetorik,
  Gesprächsanalyse, Prüfungsgespräch und Moderation, digitale Meinungsbildung,
  szenisches Spiel.
- **Lesen und Medien** (30 lessons): Lektüre und Lesestrategien, Epochenüberblick,
  Simulationsraum, Gattungen; Weimarer Klassik, Romantik, Schwarze Romantik
  (Hoffmann), Poetischer Realismus (Fontane), Moderne um 1900 (Hofmannsthal,
  Trakl), Kafka, Mann und Hesse, Exilliteratur, Nachkriegsliteratur (Borchert),
  DDR und Mauerfall, Erinnerungskultur (Schlink), Gegenwart (Kehlmann);
  Motivvergleich, Kunstverbund, Epochen/Kanon, ästhetische Qualität, produktives
  Gestalten, Ganzschriften; Theorietexte, Sachtextanalyse, Framing,
  Medienrecherche, Mediengesellschaft, Film.
- **Schreiben** (13 lessons): Grundformen, Kohärenz/Kohäsion, Mitschrift, Exzerpt
  und Zitat, Textverarbeitung, Planung/Gliederung, thematische Entfaltung,
  Informieren/Definieren, Sachtextanalyse, Interpretation,
  Erörterung/Kommentar/Essay, Überarbeitung, Teamüberarbeitung.
- **Sprache und Rechtschreibung** (10 lessons): Varietäten/Mehrsprachigkeit,
  Sprachphilosophie, Kommunikation und Macht, Manipulation, Textgestaltung in
  Medien, Sprachwandel, Grammatik/Semantik, Verdichtung, Wortschatz,
  Rechtschreibung und Normen.

## Lesson anatomy

Each lesson has two plain-text paragraphs with a worked example, a `takeaway`
(Merke), a material text (primary excerpt or constructed example), a three-step
visual workshop (comparison, sentence, chart, storyboard, constellation, timeline
or outline) with three reachable goals — none reached at the start — a quick
check, two case decisions (three options each) and a writing task per level
(Level 1 Anwenden, Level 2 Transfer) with a model answer and a three-point
self-assessment rubric. The quick check is assembled from the lesson's tier-1 ZAM
card, so card text lives only in `cell.json`. Completion = quick check + both
cases correct + draft compared and all three criteria confirmed.

The app ships no recordings: the two listening lessons
(`d12-zuhoeren-diskurs`, `d12-hoertext-vertiefen`) fold a read-aloud text that a
partner reads before disclosure. Drafts and progress stay in `localStorage`
under `deutsch_gym12_progress_v1`, separated per device account, browser, profile
and origin; a small marker explains this, and „Lokalen Fortschritt zurücksetzen“
deletes the drafts too. The app never reads, rates or sends free learner text.

## Curriculum, sources and cards

[coverage.json](coverage.json) records all 57 verbatim LehrplanPLUS expectations
(42 `implemented`, 15 `supported`) mapped bidirectionally to the lessons;
`npm run check:curriculum` re-extracts them from the stored page and compares them
in order. [source-checks.json](source-checks.json) records 29 fetched sources with
their real titles and SHA-256 (Wikisource and Projekt Gutenberg for public-domain
primary texts, verified encyclopedia pages for copyrighted contemporary works).
See [../docs/deutsch-gymnasium-12-coverage.md](../docs/deutsch-gymnasium-12-coverage.md).

[replaces-de-by.json](replaces-de-by.json) is `approved` (`approved: "2026-12-10"`,
Thomas: „Du darfst als Admin mergen, Mapping-Freigabe erteilt.“, OpenCode-Chat zu
PR #325). It maps the 12 items of the three legacy Oberstufe cells
(`de-by:gymnasium-11-deutsch-romantik-…`, `de-by:gymnasium-12-deutsch-literatur-der-moderne-…`,
`de-by:gymnasium-13-deutsch-gegenwartsliteratur-…`) as 6 A (same single retrieval)
and 6 B (whole multi-part prompt, answer and sample solution on one dedicated
successor). `cell.json` declares exactly those twelve `replaces` and no
`retired_items`; `scripts/validate-cell.mjs` checks the fresh install and
`scripts/validate-migration.mjs` checks that the 12 histories transfer unchanged,
old ids leave active reviews, reinstall is idempotent and a library holding both
ids refuses the automatic merge.

## Run and verify

```bash
npm ci
npm run dev            # dev server on :5376
npm run typecheck      # tsc --noEmit (src and tests)
npm test               # vitest: metadata, coverage, mapping, visuals, events, storage
npm run check:curriculum
npm run build
npm run package:zip    # build + offline ZIP + verify-release
npm run test:browser   # headless Chrome over every lesson, level and theme
```

The release ZIP is `release/ZAM-Academy-Deutsch-Gymnasium-12-offline.zip`.
`test:browser` needs `CHROME_BIN` (or Chrome on PATH) and writes a report and
screenshots to `BROWSER_QA_DIR`. Cell validation with the pinned zam-core:

```bash
ZAM_CORE=file:///…/zam-core/dist/index.js node scripts/validate-cell.mjs
ZAM_CORE=file:///…/zam-core/dist/index.js node scripts/validate-migration.mjs
```
