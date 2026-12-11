# Deutsch 12/13 – comparison with the Claude worktree and derived improvements

Status: 11 December 2026. Compared the published package `deutsch-gymnasium-12`
(merge `c0215f1c`, PR #325) with the local worktree
`claude/deutsch-paket-12-gymnasium-438a13` (HEAD `ea277ef2`, package likewise
`deutsch-gymnasium-12`, 65 lessons). Both use the same JSON shell (per-Lernbereich
lesson JSON, three-goal workshop, quick check drawn from the tier-1 card, two case
decisions, two task levels). The comparison only serves to improve the existing
package; published ids stay unchanged. German lesson titles, curriculum terms and
quotations are kept in the original because they are the subject of the comparison.

## 1. Lesson matrix (topic-aligned)

| LB | Existing package (63) | Claude worktree (65) | Quality comparison |
| --- | --- | --- | --- |
| 1.1 | `d12-zuhoeren-diskurs` | `d12-zuhoeren-diskurs` | equivalent |
| 1.1 | `d12-hoertext-vertiefen` (constructed commentary) | `d12-hoertext-literarisch` (Rilke „Der Panther“) | **Claude stronger**: authentic literary listening material, repeated focused passes |
| 1.2 | `d12-vortrag-interpretierend` | `d12-vortrag-interpretierend` | equivalent (both „Mondnacht“) |
| 1.2 | `d12-referieren-rede` | `d12-rede-referat` | equivalent |
| 1.2 | `d12-medien-praesentation` | `d12-medien-praesentation` | equivalent |
| 1.2 | `d12-rhetorik-wirkung` | `d12-rhetorik-wirkung` | equivalent |
| 1.3 | `d12-gespraeche-analysieren` | `d12-gespraech-fairness` | equivalent |
| 1.3 | `d12-pruefung-moderation` | `d12-pruefungsgespraech-debatte` | equivalent |
| 1.3 | `d12-meinungsbildung-digital` | `d12-oeffentlichkeit-meinungsbildung` | equivalent |
| 1.4 | `d12-szenisch-interpretieren` (Schiller „Maria Stuart“) | `d12-szenische-interpretation` (Büchner „Woyzeck“) | **Claude stronger**: open form; tableau/role biography/direction as interpretation hypotheses |
| 2.1/2.2 | `d12-lektuere-repertoire` + `d12-epochen-ueberblick` | `d12-literaturgeschichte-orientierung` | existing splits finer; Claude bundles diachronic/synchronic |
| 2.1 | `d12-deutungshypothese-kontext` | `d12-deutungshypothese-mehrdeutigkeit` | equivalent |
| 2.1 | `d12-lesetechniken-strategien` | `d12-lesestrategien-relevanz` | equivalent |
| 2.2 | `d12-literatur-simulationsraum` | `d12-literatur-simulationsraum` | equivalent |
| 2.2 | `d12-gattungen-zusammenwirken` (one lesson) | `d12-epik-erzaehlweise` + `d12-drama-offen-geschlossen` + `d12-lyrik-form-bild` | **Claude deeper**: focalisation/erlebte Rede, Klotz closed/open, form–image tension |
| 2.2 | `d12-weimarer-klassik` | `d12-klassik-humanitaet` | equivalent |
| 2.2 | `d12-romantik-sehnsucht` | `d12-romantik-universalpoesie` | equivalent |
| 2.2 | `d12-schauerromantik-sandmann` | `d12-romantik-gefaehrdung` | equivalent |
| 2.2 | – (missing) | `d12-vormaerz-buechner` | **Claude adds**: Vormärz/idealism critique, real Woyzeck case |
| 2.2 | `d12-realismus-fontane` | `d12-realismus-poetisierung` + `d12-naturalismus-milieu` | **Claude adds**: Naturalism (milieu/heredity/Sekundenstil, Holz, Hauptmann) |
| 2.2 | `d12-moderne-um-1900` | `d12-jahrhundertwende-sprachskepsis` + `d12-expressionismus-weltende` | Claude splits finer; existing bundles |
| 2.2 | `d12-kafka-verwandlung` | `d12-kafka-parabel` („Vor dem Gesetz“) | existing matches the legacy B card (Verwandlung); Claude uses a different text |
| 2.2 | `d12-mann-hesse-grossepik` | – (missing) | **existing stronger**: hosts the legacy B synthesis Buddenbrooks/Steppenwolf |
| 2.2 | `d12-exilliteratur` | `d12-brecht-exilliteratur` | equivalent (both Brecht/exile) |
| 2.2 | `d12-nachkriegsliteratur` | `d12-nachkrieg-aufarbeitung` | equivalent |
| 2.2 | `d12-ddr-mauerfall` | `d12-zwei-staaten-literatur` | equivalent |
| 2.2 | `d12-erinnerungskultur-vorleser` | `d12-nach-1989-erinnerung` (partial) | **existing stronger**: hosts the legacy B synthesis Vorleser |
| 2.2 | `d12-gegenwartsliteratur-kehlmann` | `d12-gegenwart-identitaet` | existing hosts the legacy B card Kehlmann; Claude focuses identity/migration |
| 2.2 | `d12-motive-vergleichen` (Reise) | `d12-motive-vergleichen` (Stadt) | equivalent, different motif |
| 2.2 | `d12-orientierungswissen-kuenste` | `d12-kuenste-kontexte` | equivalent |
| 2.2 | `d12-epochen-kanon` + `d12-aesthetische-qualitaet` | `d12-kanon-wertung` | existing splits finer |
| 2.2 | `d12-gestaltend-produktiv` | `d12-gestaltend-produktiv` | equivalent |
| 2.2 | `d12-ganzschriften-lektuere` | `d12-ganzschriften-planen` | equivalent |
| 2.3 | `d12-theorietexte-diskurs` | `d12-theorietexte-nutzen` | equivalent (both Schiller Spieltrieb) |
| 2.3 | `d12-sachtext-analyse` (constructed commentary) | `d12-sachtext-landbote` (Büchner „Hessischer Landbote“) | **Claude stronger**: authentic historical pamphlet with figures + quotation |
| 2.3 | `d12-qualitaet-framing` | `d12-framing-vergleich` | equivalent |
| 2.4 | `d12-medien-recherche-quellen` | `d12-recherche-bibliothek` (BSB/IDS) | Claude more concrete institutions |
| 2.4 | `d12-mediengesellschaft-reflexion` | `d12-mediengesellschaft` | equivalent |
| 2.4 | `d12-film-multimediale-texte` | `d12-audiovisuell-analysieren` | equivalent |
| 3.1/3.2 | `d12-grundformen-kombinieren` + `d12-thematische-entfaltung` | `d12-entfaltung-kombinieren` | existing splits finer |
| 3.1 | `d12-kohaerenz-kohaesion` | `d12-kohaerenz-stil` | equivalent |
| 3.1 | `d12-mitschrift-struktur` | `d12-mitschrift-formalisiert` | equivalent |
| 3.1 | `d12-exzerpt-zitate-quellen` | `d12-zitieren-belegen` | equivalent |
| 3.1 | `d12-textverarbeitung-digital` | `d12-ueberarbeiten-digital-team` (partial) | existing has its own lesson |
| 3.2 | `d12-planen-gliederung` | `d12-gliederung-konzipieren` | equivalent |
| 3.2 | `d12-informieren-definieren` | `d12-informierender-text` | equivalent |
| 3.2 | `d12-sachtextanalyse-schreiben` | `d12-sachtextanalyse-schreiben` | equivalent |
| 3.2 | `d12-literatur-interpretieren` | `d12-interpretation-schreiben` + `d12-vergleich-schreiben` | Claude adds comparative interpretation |
| 3.2 | `d12-eroertern-kommentar-essay` | `d12-eroerterung-argumentieren` + `d12-kommentar-essay` | Claude splits finer |
| 3.3 | `d12-ueberarbeiten-kriterien` | `d12-ueberarbeiten-kriterien` | equivalent |
| 3.3 | `d12-ueberarbeiten-team-digital` | `d12-ueberarbeiten-digital-team` | equivalent |
| 4.1 | `d12-varietaeten-mehrsprachigkeit` | `d12-varietaeten-mehrsprachigkeit` + `d12-spracherwerb` | **Claude adds**: language acquisition (Skinner/Chomsky/Bruner, overgeneralisation) |
| 4.1 | `d12-sprachphilosophie` | `d12-sprache-denken-wirklichkeit` | equivalent |
| 4.1 | `d12-kommunikation-macht` | `d12-macht-dominanz` | equivalent |
| 4.1 | `d12-manipulation-persuasion` | `d12-persuasion-manipulation` | equivalent |
| 4.1 | `d12-textgestaltung-medien` | `d12-textgestaltung-medien` | equivalent |
| 4.2 | `d12-sprache-system-wandel` | `d12-sprachwandel-system` | equivalent |
| 4.2 | `d12-grammatik-semantik` | `d12-semantik-konnotation` | equivalent |
| 4.2 | `d12-verdichtung-abstrahierung` + `d12-wortschatz-nachschlagewerke` | `d12-verdichtung-wortschatz` | existing splits finer |
| 4.3 | `d12-rechtschreibung-normen` | `d12-rechtschreibung-normen` | equivalent |

## 2. Differences in lesson selection

- **Claude adds** dedicated lessons for Vormärz/Büchner, Naturalism, single-genre
  analysis (epic/drama/lyric), language acquisition and comparative writing.
- **Existing adds** dedicated lessons for Mann/Hesse, Schlink („Der Vorleser“) and
  Kehlmann — required because the approved legacy B syntheses retrieve exactly
  these works; Claude keeps those syntheses only as C (keep-active/retire) and
  thereby loses the retrieval in the new package.
- **Granularity:** existing splits canon/valuation, condensation/vocabulary,
  basic-forms/development, arguing/commenting finer; Claude bundles those and
  splits modernism/Expressionism and epic/drama/lyric finer instead.
- **Material:** Claude uses more authentic primary texts (Rilke, Büchner Landbote
  and Woyzeck, Hoddis/Heym); the existing package used constructed example texts
  in three places.

## 3. Derived improvements (implemented in the follow-up PR)

While preserving published ids (hard rule 6), Claude's strengths are folded into
the existing lessons without changing card text or ids:

1. `d12-hoertext-vertiefen` → authentic literary listening material (Rilke „Der
   Panther“) **plus** a retained pragmatic commentary, so coverage row 1.1.2
   (literary *and* pragmatic spoken texts) stays fully covered; listening
   directions in `src/material.ts` match each text's task.
2. `d12-sachtext-analyse` → authentic pamphlet (Büchner „Der Hessische Landbote“)
   plus a concrete in-app present-day commentary excerpt for the level-2
   comparison, with the model answer grounded in that excerpt's features.
3. `d12-szenisch-interpretieren` → Büchner „Woyzeck“ (open form); the excerpt marks
   internal cuts with `[…]` and preserves the stage directions; tableau/role
   biography/direction as interpretation hypotheses.
4. `d12-gattungen-zusammenwirken` → narratology (focalisation, erlebte Rede), Klotz
   closed/open form, form–image tension (Heym „Der Gott der Stadt“).
5. `d12-realismus-fontane` → Vormärz/Büchner and Naturalism (milieu, Sekundenstil,
   Holz, Hauptmann) as prehistory/radicalisation.
6. `d12-varietaeten-mehrsprachigkeit` → language acquisition (Skinner/Chomsky/
   Bruner, overgeneralisation).

New sources (rilke-panther, buechner-landbote, buechner-woyzeck, heym-gott) were
fetched independently and recorded with title + SHA-256 in `source-checks.json`.
Cards, ids and lesson count (63/126) stay unchanged; package version 0.0 → 0.1.
The review's note about restoring pre-0.1 drafts does not apply: there are no
existing learner progress states for this package.
