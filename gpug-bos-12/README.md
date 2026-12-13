# Grade 12 History, Politics and Society · Bavarian BOS

The German-language package follows the common curriculum for all
Berufsoberschule tracks. It has 43 lessons across eight learning areas,
including all four optional topics in area 6 and all three elective modules
in area 7. The curriculum requires choosing one module in area 7.

Each lesson has a short explanation, a diagram, a source or case workshop,
a quick check and two writing tasks with a comparison answer. Learners can
try three Security Council votes to see how a veto and the minimum number of
yes votes affect the outcome. The 129 ZAM cards link to their lessons.

Progress and writing drafts stay in the current browser profile. On a
shared browser profile, use **Lokalen Fortschritt zurücksetzen** to clear
both. The offline ZIP contains the single-page app, ZAM cell and three
platform launchers. Source links open on request.

```sh
npm ci
npm run dev         # http://localhost:5397/gpug-bos-12/
npm run typecheck
npm test
npm run package:zip
node scripts/check-curriculum.mjs
node scripts/verify-release.mjs
node scripts/verify-browser.mjs
```

[Curriculum coverage and legacy inventory](../docs/gpug-bos-12-coverage.md)
