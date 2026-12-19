# Geschichte/Politik/Geographie 6 · Bavarian Mittelschule

The German-language path for Grade 6 Regelklasse has 19 lessons, 19 atoms and 38 cards. The published app path, cell identifier, storage keys and LB 3 links still use `politik-mittelschule-6`.

| Learning area | Lessons | Topics |
| --- | ---: | --- |
| Lebensraum Erde | 4 | Europe including Türkiye, tourism, Central and South America, colonisation, natural hazards |
| Zeit und Wandel | 5 | Medieval work and town life, knowledge exchange, ocean voyages, Reformation |
| Politik und Gesellschaft | 7 | Castles, monasteries, education, power, estates, livelihoods and freedoms |
| Lebenswelt | 3 | Choosing a home, municipal government and local participation |

Every lesson includes an interactive inline SVG, a quick check, a six-part classification workshop with live feedback and two writing levels. A successful check, workshop and Level 1 self-assessment count towards completion. The [coverage matrix](coverage.json) marks three objectives as supported. Learners investigate a real town, conduct a voluntary family interview and try local participation outside the app. A fictional example is available for learners who prefer to keep family decisions private.

Progress and drafts stay in the local browser profile. On a shared account use “Lokalen Fortschritt zurücksetzen” to delete both. The single-file build and ZIP work offline. Only deliberate clicks open source links. See the [coverage notes](../docs/politik-mittelschule-6-coverage.md) for curriculum, maps, illustration and card history.

## Develop and verify

```sh
npm ci
npm run dev
npm run typecheck
npm test
npm run package:zip
node scripts/check-curriculum.mjs
ZAM_CORE=file:///absolute/path/to/zam-core/dist/index.js node scripts/validate-cell.mjs
```

Vite serves the package at `http://localhost:5261/politik-mittelschule-6/`. The ZIP is `release/ZAM-Academy-Politik-6-offline.zip`.
