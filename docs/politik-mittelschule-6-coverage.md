# GPG 6 Mittelschule coverage

The [Grade 6 Regelklasse curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/6/gpg/regelklasse) specifies four learning areas and no individual hour allocations. The M track starts in Grade 7. On 18 December 2026 the live page and the pinned November snapshot returned the same 14 expectations after whitespace normalization. From the package directory, `node scripts/check-curriculum.mjs` verifies the fixture SHA-256 and compares every list entry in order with [coverage.json](../politik-mittelschule-6/coverage.json), including area and position.

| Area | Expectations | Lessons | Evidence and limits |
| --- | ---: | ---: | --- |
| Lebensraum Erde | 4 | 4 | Compare Lisbon and Istanbul, evaluate Alpine and Mediterranean tourism, trace the Andes and Amazon, distinguish Spanish motives from Indigenous experiences, and contrast hazards in Passau and Peru. |
| Zeit und Wandel | 5 | 5 | Follow grain to a bakery, interpret a town plan, trace knowledge through translation, connect navigation to Atlantic exchange and assess the consequences of the Reformation. Checking a real townscape on a present-day map or on site remains a classroom task. |
| Politik und Gesellschaft | 2 | 7 | Interpret castle and monastery life, compare powers of a duke and an abbot, examine education and livelihoods, and distinguish legal freedoms from practical barriers. |
| Lebenswelt | 3 | 3 | Compare travel time and family support, distinguish local roles and practise a cycle parking proposal. The voluntary family interview, current local research and participation are outside the app. |

The three rows requiring outside work are marked `supported`. The app provides a model town plan, open interview questions with a fictional alternative, and a rehearsal for a youth forum. It collects no addresses or interview records automatically.

[Grade 5 GPG](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/5/gpg) introduces social hierarchy via ancient Egypt. The estates lesson reuses the skill of reading a model and introduces a different historical hierarchy. The [Grade 7 Regelklasse curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/7/gpg/regelklasse) addresses industrialisation, the social question and the First World War in learning area 3.

## Source checks

The Grade 5 map skills recur in the first lesson. Grade 7 moves on to Asia and Africa. The following source titles include the original LB 3 checks and the municipal law pages opened on 18 December 2026.

| Source opened | Page title read | Use |
| --- | --- | --- |
| [Bavarian Palace Administration](https://www.burg-burghausen.de/deutsch/burg/entsteh.htm) | Bayerische Schlösserverwaltung \| Burg Burghausen \| Entstehungsgeschichte | Gate, living quarters and Burghausen's role as a ducal residence |
| [Haus der Bayerischen Geschichte](https://hdbg.eu/kloster/index.php/detail/geschichte?id=KS0405) | Haus der Bayerischen Geschichte - Klöster in Bayern | Tegernsee's landholdings, scribes and book production |
| [Historisches Lexikon Bayerns](https://www.historisches-lexikon-bayerns.de/Lexikon/Hofmark) | Hofmark – Historisches Lexikon Bayerns | Examples of judicial and manorial rights held by religious institutions |
| [Deutsches Historisches Museum](https://www.dhm.de/bildung/ida/mittelalter/stand/) | Ist mein Leben vorbestimmt? - Die Ständegesellschaft des Mittelalters | Estate model, rights and social dependencies |
| [Schloss Braunfels](https://www.museum.de/audioguide/411/29/DE) | Zünfte | Guild rules, entry and training |
| [Gesetze im Internet](https://www.gesetze-im-internet.de/gg/BJNR000010949.html) | GG - Grundgesetz für die Bundesrepublik Deutschland | Equality before the law, religious freedom and occupational freedom, articles 3, 4 and 12 |
| [Bavarian municipal code, Art. 29](https://www.gesetze-bayern.de/Content/Document/BayGO-29) | GO: Art. 29 Hauptorgane - Bürgerservice | Council and mayor |
| [Art. 36](https://www.gesetze-bayern.de/Content/Document/BayGO-36) | GO: Art. 36 Vollzug der Beschlüsse des Gemeinderats - Bürgerservice | Chairing meetings and carrying out decisions |
| [Art. 18a](https://www.gesetze-bayern.de/Content/Document/BayGO-18a) | GO: Art. 18a Bürgerbegehren und Bürgerentscheid - Bürgerservice | Petition and referendum |

## Offline maps

[Map paths](../politik-mittelschule-6/src/figures/maps.json) derive from [Natural Earth v5.1.1, 1:110m countries](https://github.com/nvkelso/natural-earth-vector/blob/v5.1.1/geojson/ne_110m_admin_0_countries.geojson) (public domain). The SVGs use present-day outlines. The Europe window maps longitude and latitude to `((lon + 16) × 11.5, (60 − lat) × 16)`, the Americas to `((lon + 119) × 7.3, (26 − lat) × 7.3)`. The river, mountain and land-bridge overlays are schematic. The medieval street plan is fictional.

## Illustrations (v0.3)

Version 0.3 replaces the former static raster home image (`burg-und-kloster.jpg`) with a drawn inline SVG journey map (`src/studio/trail.ts`, continuing Samira and Toni from Grade 5 GPG across four Grade 6 landscape bands) and 19 reactive inline SVG lesson scenes (`src/studio/scenes/{earth,history,society,community}.ts`), plus two comparison scenes (`ferriesCompare`, `colonialViews`) and 19 drawn find icons (`src/studio/icons.ts`). All drawings are offline inline SVGs without third-party requests or external fonts.

## Grade 6 five-step upgrade (v0.3)

All 19 lessons use five short steps (*Entdecken*, *Verstehen*, *Werkstatt*, *Üben*, *Zeigen*) and a single task row (quick check + 3 required tasks with tip + 2 harder voluntary bonus tasks without tip, removing Level 2 selection while preserving the former Level 2 writing task as voluntary *Extra* Text 2). The 14 verbatim expectations, `coverage.json`, `cell.json` (19 atoms, 38 cards), `replaces-de-by.json`, and storage key (`politik_ms6_academy_progress_v1`) remain unchanged; v0.2 completed lessons stay completed via migration.

## Existing cards and integration

The bundled and legacy fixture inventories in [zam-os/zam at 319bfa9](https://github.com/zam-os/zam/tree/319bfa93a435dd2597f159f533356bad2ec90718/tests/fixtures) contain no `de-by` cell for GPG in Mittelschule. Medieval history cells for Grade 7 Realschule and Gymnasium are outside the mapping. The mapping stays empty and the cell declares no transfers or retirements.

## One package for Grade 6

Grades 5, 8 and 9 have integrated GPG packages. Grade 7 has a politics package for LB 3. Grade 6 already used the atlas subject `gpg` and the published cell `zam-academy:politik-mittelschule-6`. Expanding this cell keeps one Grade 6 binding per lesson and preserves LB 3 URLs, IDs, slugs and local progress. The two tiers now have two curated distractors per item. The mapping remains proposal-only with no approval, replacements or retirements.
