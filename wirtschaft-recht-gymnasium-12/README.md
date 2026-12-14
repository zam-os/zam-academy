# Economics and Law 12 · Bavarian Gymnasium

The Academy package follows the Grade 12 LehrplanPLUS for *Wirtschaft und Recht* at the foundational (gA) and advanced (eA) levels. Use the level selector to choose the 19-lesson gA path or the 32-lesson eA path. Both include business administration, economics and civil law.

The lessons combine worked examples, diagrams, classification workshops, individual cases and writing tasks with a comparison answer on each practice level. Ten interactive models expose how assumptions change the result. They include the break-even point, economic indicators, pension funding and good-faith acquisition. Seven models also have generated calculation tasks on both levels. The 65 ZAM cards link to their corresponding lessons.

The app can run offline from a single HTML file. The browser stores progress, drafts and practice notes locally. The reset button under *Quellen & Praxis* clears the package’s data in that browser profile. The theme selector follows the system by default and also offers light and dark modes. The app makes no background network requests. Legal and curriculum sources open when selected.

```sh
npm ci
npm run dev         # http://localhost:5377
npm run typecheck
npm test
npm run package:zip
node scripts/verify-release.mjs
node scripts/check-curriculum.mjs
node scripts/verify-legacy.mjs
```

See the [curriculum and legacy-card review](../docs/wirtschaft-recht-gymnasium-12-coverage.md) for expectations that require external practice and the approved mapping for existing cards. Version 0.0 is open for teacher review.
