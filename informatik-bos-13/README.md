# Informatik 13 · Berufsoberschule Bayern

This German-language training app covers both versions of the Bavarian grade 13 computer science curriculum. Its [ZAM cell](cell.json) links 131 review cards to 43 lessons. Package version 0.0 is open for teacher review.

## Using the course

Select the course on **Lernpfad**. W, IW, S, ABU and GH share 14 optional modules with 35 lessons. Technik has 15 modules with 38 lessons. Its first two modules, modelling and simulation and object-oriented analysis, are compulsory.

In **Mein Schuljahr**, tick the modules chosen by your school. The coloured bar shows their share of the 56 teaching periods and reports any shortfall or excess. Select a module name to jump to its lessons. The planner keeps a separate selection for each course. The full path and its progress total remain available for revision and direct links from ZAM.

Each lesson combines a worked example, a quick check and a workshop with three goals. For example, vary the time step in the predator–prey simulation to see when the numerical approximation breaks down. To finish a lesson, answer the quick check, reach all three goals and solve each exercise type at both levels. Level 1 provides guidance. Level 2 asks you to apply the idea in another situation. **Fachbegriffe** links terms and rules back to the lessons.

Progress, course selection, module choices and theme stay in this browser under keys prefixed with `informatik_bos13_`. Resetting progress clears both module plans and lesson results. The app works offline. The ZIP includes one self-contained HTML file and launchers for Windows, macOS and Linux.

See the [curriculum audit](../docs/informatik-bos-13-coverage.md) for sources, classroom requirements and the review history check.

## Development

Run these commands in this directory.

```sh
npm ci
npm run dev  # http://localhost:5428/informatik-bos-13/
npm run typecheck
npm test
npm run build
npm run package:zip
node scripts/check-curriculum.mjs
node scripts/verify-release.mjs
node scripts/verify-browser.mjs
```

Set `CHROME_BIN` to the Chrome executable outside the default macOS installation. Set `BROWSER_QA_DIR` to save screenshots. The offline archive is `release/ZAM-Academy-Informatik-13-BOS-offline.zip`.
