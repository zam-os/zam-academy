# Grade 13 Computer Science at the Bavarian Gymnasium

Choose the course on your timetable. Standard and late-starting Computer
Science share the same Grade 13 curriculum. The two paths share 12 lessons
and retain progress when you switch courses.

| Course | Lessons | Topics |
| --- | ---: | --- |
| Standard (gA), including late-starting | 14 | Formal languages and automata, computer architecture, limits of computation and AI |
| Advanced (eA) | 23 | Connected devices, AI and inference, formal languages and machines, algorithms and complexity |

Each of the 25 German lessons has a worked example, a short check, three
workshop goals and two exercises per level. Completing a lesson requires
both task types on each level, the check and all goals. Repeating a task type alternates between its original case and a comparison, with feedback for each wrong choice. The glossary links back to the
workshops. Progress stays in local browser storage. The offline archive
contains the single-file app and launchers for Windows, macOS and Linux.

The [coverage and legacy inventory](../docs/informatik-gymnasium-13-coverage.md)
lists classroom activities and three approved card transfers. Version 0.0
awaits teacher review. The 50 review cards link directly to the lessons.

```sh
npm ci
npm run dev
npm run typecheck
npm test
npm run build
npm run package:zip
node scripts/verify-release.mjs
```
