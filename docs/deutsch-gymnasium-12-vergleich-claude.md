# Deutsch 12/13 – Vergleich mit dem Claude-Worktree und Verbesserungsableitung

Stand: 11. Dezember 2026. Verglichen wurden das veröffentlichte Paket
`deutsch-gymnasium-12` (Merge `c0215f1c`, PR #325) mit dem lokalen Worktree
`claude/deutsch-paket-12-gymnasium-438a13` (HEAD `ea277ef2`, Paket likewise
`deutsch-gymnasium-12`, 65 Lektionen). Beide nutzen dieselbe JSON-Hülle
(Lektions-JSON je Lernbereich, Werkstatt mit 3 Zielen, Schnellcheck aus der
Tier-1-Karte, 2 Fälle, 2 Aufgabenstufen). Der Vergleich dient nur der
Verbesserung des bestehenden Pakets; veröffentlichte Ids bleiben unverändert.

## 1. Lektions-Matrix (topic-aligned)

| LB | Bestehendes Paket (63) | Claude-Worktree (65) | Qualitätsvergleich |
| --- | --- | --- | --- |
| 1.1 | `d12-zuhoeren-diskurs` | `d12-zuhoeren-diskurs` | gleichwertig |
| 1.1 | `d12-hoertext-vertiefen` (gebauter Kommentar) | `d12-hoertext-literarisch` (Rilke „Der Panther“) | **Claude stärker**: echtes literarisches Hörtext-Material, mehrfaches Hören mit Fokuswechsel |
| 1.2 | `d12-vortrag-interpretierend` | `d12-vortrag-interpretierend` | gleichwertig (beide Mondnacht) |
| 1.2 | `d12-referieren-rede` | `d12-rede-referat` | gleichwertig |
| 1.2 | `d12-medien-praesentation` | `d12-medien-praesentation` | gleichwertig |
| 1.2 | `d12-rhetorik-wirkung` | `d12-rhetorik-wirkung` | gleichwertig |
| 1.3 | `d12-gespraeche-analysieren` | `d12-gespraech-fairness` | gleichwertig |
| 1.3 | `d12-pruefung-moderation` | `d12-pruefungsgespraech-debatte` | gleichwertig |
| 1.3 | `d12-meinungsbildung-digital` | `d12-oeffentlichkeit-meinungsbildung` | gleichwertig |
| 1.4 | `d12-szenisch-interpretieren` (Schiller „Maria Stuart“) | `d12-szenische-interpretation` (Büchner „Woyzeck“) | **Claude stärker**: offene Form, Standbild/Rollenbiografie/Regie als Deutungshypothesen |
| 2.1/2.2 | `d12-lektuere-repertoire` + `d12-epochen-ueberblick` | `d12-literaturgeschichte-orientierung` | bestehend feiner getrennt; Claude bündelt diachron/synchron |
| 2.1 | `d12-deutungshypothese-kontext` | `d12-deutungshypothese-mehrdeutigkeit` | gleichwertig |
| 2.1 | `d12-lesetechniken-strategien` | `d12-lesestrategien-relevanz` | gleichwertig |
| 2.2 | `d12-literatur-simulationsraum` | `d12-literatur-simulationsraum` | gleichwertig |
| 2.2 | `d12-gattungen-zusammenwirken` (eine Lektion) | `d12-epik-erzaehlweise` + `d12-drama-offen-geschlossen` + `d12-lyrik-form-bild` | **Claude tiefer**: Fokalisierung/erlebte Rede, Klotz geschlossen/offen, Form-Bild-Spannung |
| 2.2 | `d12-weimarer-klassik` | `d12-klassik-humanitaet` | gleichwertig |
| 2.2 | `d12-romantik-sehnsucht` | `d12-romantik-universalpoesie` | gleichwertig |
| 2.2 | `d12-schauerromantik-sandmann` | `d12-romantik-gefaehrdung` | gleichwertig |
| 2.2 | – (fehlt) | `d12-vormaerz-buechner` | **Claude ergänzt**: Vormärz/Idealismus-Kritik, realer Woyzeck-Fall |
| 2.2 | `d12-realismus-fontane` | `d12-realismus-poetisierung` + `d12-naturalismus-milieu` | **Claude ergänzt**: Naturalismus (Milieu/Vererbung/Sekundenstil, Holz, Hauptmann) |
| 2.2 | `d12-moderne-um-1900` | `d12-jahrhundertwende-sprachskepsis` + `d12-expressionismus-weltende` | Claude feiner getrennt; bestehend bündelt |
| 2.2 | `d12-kafka-verwandlung` | `d12-kafka-parabel` („Vor dem Gesetz“) | bestehend passt zur Legacy-B-Karte (Verwandlung); Claude anderer Text |
| 2.2 | `d12-mann-hesse-grossepik` | – (fehlt) | **bestehend stärker**: trägt die Legacy-B-Synthese Buddenbrooks/Steppenwolf |
| 2.2 | `d12-exilliteratur` | `d12-brecht-exilliteratur` | gleichwertig (beide Brecht/Exil) |
| 2.2 | `d12-nachkriegsliteratur` | `d12-nachkrieg-aufarbeitung` | gleichwertig |
| 2.2 | `d12-ddr-mauerfall` | `d12-zwei-staaten-literatur` | gleichwertig |
| 2.2 | `d12-erinnerungskultur-vorleser` | `d12-nach-1989-erinnerung` (teilweise) | **bestehend stärker**: trägt die Legacy-B-Synthese Vorleser |
| 2.2 | `d12-gegenwartsliteratur-kehlmann` | `d12-gegenwart-identitaet` | bestehend trägt die Legacy-B-Karte Kehlmann; Claude Fokus Identität/Migration |
| 2.2 | `d12-motive-vergleichen` (Reise) | `d12-motive-vergleichen` (Stadt) | gleichwertig, anderes Motiv |
| 2.2 | `d12-orientierungswissen-kuenste` | `d12-kuenste-kontexte` | gleichwertig |
| 2.2 | `d12-epochen-kanon` + `d12-aesthetische-qualitaet` | `d12-kanon-wertung` | bestehend feiner getrennt |
| 2.2 | `d12-gestaltend-produktiv` | `d12-gestaltend-produktiv` | gleichwertig |
| 2.2 | `d12-ganzschriften-lektuere` | `d12-ganzschriften-planen` | gleichwertig |
| 2.3 | `d12-theorietexte-diskurs` | `d12-theorietexte-nutzen` | gleichwertig (beide Schiller Spieltrieb) |
| 2.3 | `d12-sachtext-analyse` (gebauter Kommentar) | `d12-sachtext-landbote` (Büchner „Hessischer Landbote“) | **Claude stärker**: echte historische Flugschrift mit Zahlen+Zitat |
| 2.3 | `d12-qualitaet-framing` | `d12-framing-vergleich` | gleichwertig |
| 2.4 | `d12-medien-recherche-quellen` | `d12-recherche-bibliothek` (BSB/IDS) | Claude konkretere Institutionen |
| 2.4 | `d12-mediengesellschaft-reflexion` | `d12-mediengesellschaft` | gleichwertig |
| 2.4 | `d12-film-multimediale-texte` | `d12-audiovisuell-analysieren` | gleichwertig |
| 3.1/3.2 | `d12-grundformen-kombinieren` + `d12-thematische-entfaltung` | `d12-entfaltung-kombinieren` | bestehend feiner getrennt |
| 3.1 | `d12-kohaerenz-kohaesion` | `d12-kohaerenz-stil` | gleichwertig |
| 3.1 | `d12-mitschrift-struktur` | `d12-mitschrift-formalisiert` | gleichwertig |
| 3.1 | `d12-exzerpt-zitate-quellen` | `d12-zitieren-belegen` | gleichwertig |
| 3.1 | `d12-textverarbeitung-digital` | `d12-ueberarbeiten-digital-team` (teilweise) | bestehend eigene Lektion |
| 3.2 | `d12-planen-gliederung` | `d12-gliederung-konzipieren` | gleichwertig |
| 3.2 | `d12-informieren-definieren` | `d12-informierender-text` | gleichwertig |
| 3.2 | `d12-sachtextanalyse-schreiben` | `d12-sachtextanalyse-schreiben` | gleichwertig |
| 3.2 | `d12-literatur-interpretieren` | `d12-interpretation-schreiben` + `d12-vergleich-schreiben` | Claude ergänzt vergleichende Interpretation |
| 3.2 | `d12-eroertern-kommentar-essay` | `d12-eroerterung-argumentieren` + `d12-kommentar-essay` | Claude feiner getrennt |
| 3.3 | `d12-ueberarbeiten-kriterien` | `d12-ueberarbeiten-kriterien` | gleichwertig |
| 3.3 | `d12-ueberarbeiten-team-digital` | `d12-ueberarbeiten-digital-team` | gleichwertig |
| 4.1 | `d12-varietaeten-mehrsprachigkeit` | `d12-varietaeten-mehrsprachigkeit` + `d12-spracherwerb` | **Claude ergänzt**: Spracherwerb (Skinner/Chomsky/Bruner, Übergeneralisierung) |
| 4.1 | `d12-sprachphilosophie` | `d12-sprache-denken-wirklichkeit` | gleichwertig |
| 4.1 | `d12-kommunikation-macht` | `d12-macht-dominanz` | gleichwertig |
| 4.1 | `d12-manipulation-persuasion` | `d12-persuasion-manipulation` | gleichwertig |
| 4.1 | `d12-textgestaltung-medien` | `d12-textgestaltung-medien` | gleichwertig |
| 4.2 | `d12-sprache-system-wandel` | `d12-sprachwandel-system` | gleichwertig |
| 4.2 | `d12-grammatik-semantik` | `d12-semantik-konnotation` | gleichwertig |
| 4.2 | `d12-verdichtung-abstrahierung` + `d12-wortschatz-nachschlagewerke` | `d12-verdichtung-wortschatz` | bestehend feiner getrennt |
| 4.3 | `d12-rechtschreibung-normen` | `d12-rechtschreibung-normen` | gleichwertig |

## 2. Unterschiede in der Lektions-Wahl

- **Claude ergänzt** eigene Lektionen für Vormärz/Büchner, Naturalismus,
  Epik-/Drama-/Lyrik-Einzelanalyse, Spracherwerb und vergleichendes Schreiben.
- **Bestehend ergänzt** eigene Lektionen für Mann/Hesse, Schlink („Vorleser“) und
  Kehlmann – nötig, weil die freigegebenen Legacy-B-Synthesen genau diese Werke
  abrufen; Claude hält diese Synthesen nur als C (keep-active/retire) und verliert
  damit den Abruf im neuen Paket.
- **Granularität:** bestehend trennt Kanon/Wertung, Verdichtung/Wortschatz,
  Grundformen/Entfaltung, Erörtern/Kommentar feiner; Claude bündelt sie und trennt
  dafür Moderne/Expressionismus und Epik/Drama/Lyrik feiner.
- **Material:** Claude nutzt mehr echte Primärtexte (Rilke, Büchner Landbote und
  Woyzeck, Hoddis/Heym); bestehend nutzte an drei Stellen gebaute Beispieltexte.

## 3. Verbesserungsableitung (Umsetzung im Folge-PR)

Unter Wahrung der veröffentlichten Ids (Hard Rule 6) werden Claude's Stärken in
die bestehenden Lektionen übernommen, ohne Karten-Text oder Ids zu ändern:

1. `d12-hoertext-vertiefen` → echtes Hörtext-Material Rilke „Der Panther“.
2. `d12-sachtext-analyse` → echte Flugschrift Büchner „Der Hessische Landbote“.
3. `d12-szenisch-interpretieren` → Büchner „Woyzeck“ (offene Form), Standbild/
   Rollenbiografie/Regie als Deutungshypothesen.
4. `d12-gattungen-zusammenwirken` → Narratologie (Fokalisierung, erlebte Rede),
   Klotz geschlossen/offen, Form-Bild-Spannung (Heym).
5. `d12-realismus-fontane` → Vormärz/Büchner und Naturalismus (Milieu, Sekundenstil,
   Holz, Hauptmann) als Vorgeschichte/Radikalisierung.
6. `d12-varietaeten-mehrsprachigkeit` → Spracherwerb (Skinner/Chomsky/Bruner,
   Übergeneralisierung).

Neue Quellen (rilke-panther, buechner-landbote, buechner-woyzeck, heym-gott) werden
selbst abgerufen und mit Titel+SHA-256 in `source-checks.json` geführt. Karten,
Ids und Lektionszahl (63/126) bleiben unverändert; Package-Version 0.0 → 0.1.
