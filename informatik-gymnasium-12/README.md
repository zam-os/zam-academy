# Grade 12 Computer Science at the Bavarian Gymnasium

Choose the course listed on your timetable. The selected course determines
lesson order and official learning-area numbers. Progress on a lesson counts
in every course that includes it.

| Course | Lessons | Topics |
| --- | ---: | --- |
| Standard level (gA) | 15 | Recursion and depth-first search, linked lists, binary trees, concurrent processes, information security and a software project |
| Advanced level (eA) | 22 | The standard topics with Huffman coding, processor and logic models, a register machine, operating systems, scheduling and advanced projects |
| Late-starting Computer Science | 14 | Object-oriented modelling, recursion, linked lists, graph algorithms, information security and privacy, and a software project |

Each German-language lesson has a worked example, an illustrated workshop
with three objectives, a quick check and guided and transfer exercises. The
reference view collects rules and terms. The single-file build also runs
offline and stores progress in the browser. The 58 ZAM review cards link
directly to their lessons.

Version 0.0 is awaiting teacher review. The [curriculum and legacy inventory](../docs/informatik-gymnasium-12-coverage.md)
describes the classroom work supported by the app and the draft card mapping.

```sh
npm ci
npm test
npm run build
npm run package:zip
node scripts/check-curriculum.mjs
node scripts/verify-release.mjs
```
