# Geographie 12 Gymnasium

A German-language learning package for Grade 12 at Bavarian Gymnasien. The basic curriculum path (gA) contains 21 lessons. The advanced path (eA) shares those lessons and adds seven extensions. Both paths cover all seven LehrplanPLUS learning areas.

Select your curriculum path on the home screen. Each lesson offers an explanation, a worked example, an interactive workshop, two quick checks and two writing tasks with a comparison answer. The guided and transfer exercises are available in both curriculum paths. The two quick checks and workshop count toward completion. Open-ended writing asks for a justified judgment and is self-assessed against criteria. Both writing levels appear in the lesson checklist. Twelve models let learners explore mechanisms such as albedo, ENSO, irrigation demand and flood storage. The app combines regional maps, a climate diagram, a soil profile and a NASA Earth Observatory observation with schematic models.

## Run locally

```sh
npm ci
npm run dev         # http://localhost:5378/geographie-gymnasium-12/
npm run typecheck
npm test
npm run package:zip
```

The ZIP includes a self-contained HTML file with launchers for Windows, macOS and Linux. Progress and writing drafts stay in the local browser profile. Clicking a source opens it in a separate tab.

The [ZAM cell](cell.json) contains 56 recall and transfer cards that link to the lessons. See the [curriculum and legacy-card notes](../docs/geographie-gymnasium-12-coverage.md).
