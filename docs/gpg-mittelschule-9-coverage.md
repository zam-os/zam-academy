# Grade 9 History, Politics and Geography curriculum coverage and ZAM cards

The [GPG 9 Mittelschule package](../gpg-mittelschule-9/) has 30 lessons (28 for the regular class and 30 for the M track) and 60 ZAM cards.

## Subject and tracks

Under the Bavarian Mittelschule regulations (BayMSO, Annex 1) and LehrplanPLUS, history, politics and geography form the integrated subject **Geschichte/Politik/Geographie (GPG)**. The Academy registers this offer under `gpg` for grades 5–10. All three subject paths in the Atlas lead to the same app.

- [LehrplanPLUS for the regular class](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/gpg/regelklasse) was retrieved on 2 December 2026. SHA-256 `bc3f9fb228d982fe8cd426a93a13cb2165ae8cd5c9d32d75dbea1fa5cc2155fc` (`tests/fixtures/curriculum-r.html` in the package).
- [LehrplanPLUS for the M track](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/gpg/mittlere-reife-klasse) was retrieved on 2 December 2026. SHA-256 `82ab68c6d15b5a8771314ea068892b2a6516ad244835d802c2133d3aae9265bc` (`tests/fixtures/curriculum-m.html` in the package).

The [coverage matrix](../gpg-mittelschule-9/coverage.json) maps each official objective to lessons and documents where the app prepares learners for further classroom work.

| Learning area | Regular-class objectives | M-track objectives | Lessons | Classroom activities supported by the app |
| --- | ---: | ---: | ---: | --- |
| 1 · Lebensraum Erde | 4 | 4 | 8 (7 shared, 1 M only) | |
| 2 · Zeit und Wandel | 4 | 4 | 9 | Visits to Nazi memorial sites (R and M, 2.1) and research on the attacks of 11 September 2001 (M, 2.4) |
| 3 · Politik und Gesellschaft | 3 | 4 | 7 (6 shared, 1 M only) | Research on a current political event (M, 3.4) |
| 4 · Lebenswelt | 3 | 3 | 6 | Research and presentation on a current conflict (4.1), discussion of local migration policy (4.2), and investigation of local integration services (4.3) |

## Geography learning path in version 0.1

The “Zum Geographie-Lernpfad” entry groups learning area 1 by topic. The M track adds the lesson on EU accession criteria and trade-offs. The lessons distinguish the EU single market, the euro area and the Schengen area. They use a Bavarian exporter and an Austria–Bavaria tourism project to illustrate economic and political links. In the transfer task, learners weigh sourcing costs and delivery risk for a fictional bicycle manufacturer in Upper Franconia. The EU map highlights the selected accession group on present-day borders.

## Neighbouring grades

- [GPG 8](../gpg-mittelschule-8/) covers North America and energy policy, the Weimar Republic, National Socialism, the Second World War through 8 May 1945, occupation zones, constitutional institutions, elections, the welfare state, pensions and organic farming. GPG 9 builds on that material in lessons on memorial sites, the end of the Second World War, political systems and demographic change.
- GPG 10 (M track, retrieved on 2 December 2026) covers research-based country or regional profiles, milestones in the history of human rights, protection of fundamental and human rights, and the UN Convention on the Rights of the Child.

## Source verification

The initial 66 URLs in `src/curriculum/outline.json` returned HTTP 200 on 2 December 2026. Their page titles were checked before the package was released. The version 0.1 source list adds the [EU country profile for Ireland](https://european-union.europa.eu/principles-countries-history/eu-countries/ireland_de), the [Bavarian Export Award 2025](https://www.stmwi.bayern.de/presse/pressemeldungen/495-2025/), and the [Interreg Austria–Bavaria project list](https://www.interreg-bayaut.net/unsere-projekte/projekte-2021-2027/). The page titles were checked on 3 December 2026 with `curl -fsSL -A 'Mozilla/5.0' URL`. The latter list describes the tourism platform in the results of project `BA0100099`.

## Maps, diagrams and labs

- `src/data/maps.json` contains projected Natural Earth v5.1.1 extracts (world, Germany and Bavaria from `gpg-mittelschule-5`, Europe from `gpg-mittelschule-8`). The app labels schematic boundaries and maps. See the [map data notice](../gpg-mittelschule-9/src/data/NOTICE.md).
- Each lesson has a diagram or map with selectable areas and text feedback. Each learning area has its own icon and accent colour in both themes.
- Seven labs cover EU accession, a supply chain, a CO₂ budget, a population pyramid, a comparison of economic systems, a peacekeeping mandate and migration factors. Each has a live SVG and three goals that are open at the start.

## Existing ZAM cards and updates

The inventory check in `zam-os/zam` at commit `d1fcaaa1a391c7945f55c7808a6e68bd382706df` found zero older `de-by-mittelschule-*` cells. The Realschule and Gymnasium cells cover their respective school curricula. [The mapping file](../gpg-mittelschule-9/replaces-de-by.json) records an empty proposal with approval open.

Cell version `2026.12.1` clarifies the answer about the purpose of the European Coal and Steel Community using the existing item ID. An upgrade from the published cell in a disposable zam-core library refreshed the wording and preserved the learner card record.

## Verification for version 0.1

- In the app, `npm ci`, `npx tsc --noEmit`, `npm test` (212 tests in three files), `npm run build` and `npm run package:zip` passed. `node scripts/check-curriculum.mjs` matched all 29 indexed R/M objectives and both snapshot hashes. On 3 December 2026 a whitespace-normalised comparison matched all eight “Lebensraum Erde” entries against both live LehrplanPLUS pages.
- A headless Chrome DOM sweep passed 76 lesson and level routes in each theme. It checked the 60 full-package routes and the 16 Geography routes for titles, task prompts, interactive figures and workshops. The browser run also checked both track filters, reference and back navigation, the published card-link format, keyboard selection on the EU map and the supply-chain transfer task.
- The repository checks use `node --test scripts/*.test.mjs`, `node scripts/package-version.mjs check origin/main`, `node scripts/build-catalog.mjs` and `ZAM_CORE=<zam-core@0.54.0> node scripts/run-package-checks.mjs cells '["gpg-mittelschule-9"]'`. The cell check validates 60 cards and confirms repeat installation.

Teacher acceptance remains open. Any teacher videos will be evaluated separately.
