# Geography 13 for Bavarian Gymnasien

Choose the basic course (gA, 21 lessons) or the advanced course (eA, 33 lessons). Both paths revisit Grade 12 methods before exploring the world economy, resources, migration and urban development. A course switch preserves progress in shared lessons. Inside a lesson, Level 1 provides guiding questions and Level 2 asks for transfer to a different case.

Each lesson combines a worked example with an interactive classification exercise, two checks and two writing prompts. Pass both checks and the workshop to complete the lesson. Compare your writing with a sample answer and three criteria. The twelve interactive models track their goals separately.

The app keeps progress and drafts in the browser profile. On a shared account, use the reset button on the learning path to clear both. Maps and diagrams work offline. External readings open on request.

## Development

Run these commands from this directory.

```sh
npm ci
npm run dev  # http://localhost:5392/geographie-gymnasium-13/
npm run typecheck
npm test
node scripts/check-curriculum.mjs
npm run package:zip
```

The release ZIP contains a standalone HTML file and launchers for Windows, macOS and Linux. The [ZAM cell](cell.json) links 66 practice items to the lessons. See the [curriculum and legacy notes](../docs/geographie-gymnasium-13-coverage.md).
