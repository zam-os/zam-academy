# Physik 9 Gymnasium · ZAM Academy

A German-language learning package based on the Bavarian LehrplanPLUS Grade 9 Physics curriculum for all Gymnasium tracks. It contains 31 lessons: 27 for everyone, three required lessons for the NTG profile area and one optional NTG project. GitHub Pages publishes the [Academy package](https://academy.zam-os.org/physik-gymnasium-9/) after merge. Version 0.0 awaits teacher review.

| Section | Lessons | Examples of adjustable models |
| --- | ---: | --- |
| Ph9 1.1 · Mechanische Energie | 6 | Half-pipe energy shares, height and kinetic energy, frictionless energy balance, ramp work, stair power and timing uncertainty |
| Ph9 1.2 · Elektrische Energie | 5 | Charge and electrons, potential steps, mixed circuits with three resistors, power balance, energy-flow diagram |
| Ph9 2 · Atome | 4 | Fluorescence and photon energy, continuous and line spectra, hydrogen energy levels, atmospheric absorption |
| Ph9 3.1 · Das Teilchenmodell | 5 | Particles and absolute temperature, inner energy, heating curve of ice, gas pressure, pressure changes with a valve |
| Ph9 3.2 · Thermischer Energietransport und Klima | 7 | Heat capacity, work and heat, vacuum flask, greenhouse jars, one-layer radiation model, argument chain, yearly energy use |
| Ph9 4.1 · NTG profile | 3 | Ocean water column, feedback rounds, fingerprints of alternative explanations |
| Ph9 4.2 · NTG project | 1 | Wall insulation with the thermal–electrical analogy |

Every lesson has a worked example, a quick check, a workshop, an adjustable diagram with two goals that start open, and written practice on two levels. Twenty-one lessons also generate numerical exercises on both levels. A local notebook records the four common student experiments and one NTG investigation. The app provides model data and preparation; learners do their own measurements, research in the linked official sources, presentations and discussions in class. Current climate statistics are not stated from memory: tasks ask learners to look them up in the linked sources.

Completing a lesson requires the model goals, the quick check, the workshop and a self-assessed answer on each level. Calculation lessons also require three independently solved exercises on each level.

The ZIP includes a self-contained HTML app and start files for macOS, Windows and Linux. The Academy catalogue exposes the 93-card ZAM cell. Cell version `2026.11.1` moves three approved legacy histories from two old Grade 8 cells whose topics LehrplanPLUS now teaches in Grade 9; the other 13 legacy cards stay active. If a learner already has both cards of a replacement pair, ZAM refuses the update and preserves both histories. See the [coverage and legacy-card notes](../docs/physik-gymnasium-9-coverage.md) for scope and evidence.

## For parents and teachers

Progress, written answers and experiment notes stay in local browser storage. Device accounts, browsers, profiles and website origins have separate storage. If pupils share a browser profile, use **Lokalen Fortschritt zurücksetzen** in the learning path at the end of each session to clear both progress and texts. Learners compare their own written answers with the examples and criteria.

## Run locally

```sh
npm ci
npm run dev         # http://localhost:5323/physik-gymnasium-9/
npm run typecheck
npm test
npm run package:zip # release/ZAM-Academy-Physik-9-Gymnasium-offline.zip
```

`ZAM_CORE=<file URL of zam-core's dist/index.js> node scripts/validate-migration.mjs` checks the approved history transfers in throw-away libraries.
