# English 12 Berufsoberschule (Bavaria)

An offline learning package for Grade 12 at a Bavarian Berufsoberschule. One
LehrplanPLUS curriculum applies to all programmes. The package has 44 lessons
in six stages and 88 linked ZAM cards.

Each lesson pairs a worked example with an interactive visual workshop, a quick
check, two short language exercises and guided and transfer tasks. The BOS topics
include barriers to sport and physical activity, tourism and environmental
trade-offs, media, pluralism, social challenges, changing work and current events.

Open **Prüfungstraining** from the learning path for three original practice sets.
The reading set uses three texts about the same local decision. The writing set
pairs an interactive chart with English and German sources and a full model essay.
The speaking set gives four roles, a mid-discussion update and a solo rehearsal.
Practise live interaction and authentic listening and viewing with partners or in
class. The listening lessons use an installed local voice or a partner reading.

Progress and optional drafts stay in the current browser profile. The reset
button clears both. Learners compare written or spoken work with model responses
and criteria.

## Run and verify

```sh
npm ci
npm run dev         # http://localhost:5404/englisch-bos-12/
npm run typecheck
npm test
npm run package:zip
node scripts/verify-browser.mjs
```

The ZIP in `release/` opens offline on Windows, macOS and Linux. Set `CHROME_BIN`
if Chrome is installed somewhere other than the script’s default. See the
[curriculum matrix](coverage.json), [checked source titles](source-checks.json)
and [curriculum notes](../docs/englisch-bos-12-coverage.md).
