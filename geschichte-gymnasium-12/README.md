# Grade 12 History · Bavarian Gymnasium

The German-language learning package follows both Bavarian LehrplanPLUS
courses. The basic route (gA) has 18 lessons. The advanced route (eA) adds
12 lessons on the French Revolution, European comparisons, modernization,
Jewish emancipation, NS resistance and the war of annihilation, divided
Germany, post-1990 policy, and public memory.

Each lesson pairs a historical diagram with a quick check, an interactive
chronology or classification workshop, and two writing tasks with a model
response and self-assessment criteria. Level 1 guides source-based reasoning.
Level 2 asks students to apply the method to a different case. The level is
independent of the choice between gA and eA.

## Run locally

```sh
npm ci
npm run dev
npm run typecheck
npm test
npm run package:zip
node scripts/verify-release.mjs
```

Open the development server on port 5379 or the standalone
`dist/index.html`. The built app keeps progress and drafts in the browser
profile. On a shared account, use the reset button in the learning path at
the end of the session to remove both. Reference links open on request.
Teachers can use the prompts and model responses for follow-up discussion.

The offline ZIP includes the app, launchers and `cell.json` with 60 practice
items. Each item opens its lesson. Version 0.0 is ready for teacher review.
See the [curriculum and legacy inventory](../docs/geschichte-gymnasium-12-coverage.md).
