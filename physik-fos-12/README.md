# Grade 12 Physics at the Bavarian Fachoberschule

The package has 22 lessons for Technik and 10 for Agrarwirtschaft, Bio- und
Umwelttechnologie (ABU). It follows the LehrplanPLUS curriculum in use in
school year 2026/27. See the [curriculum and coverage notes](../docs/physik-fos-12-coverage.md).

- **Technik:** circular motion, mechanical oscillations and waves, classical
  fields, and electromagnetic induction.
- **ABU:** heat and thermodynamics, and the dynamics of liquids and gases.

Learners change parameters in diagrams and models, compare scenarios, and test
their predictions. Each lesson contains a worked example, a short quiz, a
classification exercise and a written application. Thirty lessons also generate
guided calculations and transfer problems. The formula reference follows the
selected track. The experiment notebook supports planning and recording
classroom measurements.

Families and teachers can use the same offline activities at home or in class.
Progress, written answers and experiment notes stay in the local browser
profile. Learners who share a device account can use „Lokalen Fortschritt
zurücksetzen“ in the learning path at the end of the session to clear their
progress and all written entries.

The ZAM cell has 96 practice items. Each item links to the lesson that teaches
it. Package version 0.0 is ready for publication and awaits teacher review.

## Development and offline release

```sh
npm ci
npm test
npm run dev
npm run package:zip
```

The development server uses port 5381. The ZIP in `release/` contains a
self-contained HTML file and launchers for Windows, macOS and Linux.
