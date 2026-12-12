# Economics and Law 13 · Bavarian Gymnasium

The Academy package follows the Grade 13 LehrplanPLUS for *Wirtschaft und Recht* at the foundational (gA) and advanced (eA) levels. Use the level selector to choose the 22-lesson gA path or the 34-lesson eA path. Both cover civil law on sales, criminal law, money and the price level, and external trade and currency. The eA path adds further contract types, impossibility, standard terms, legal interpretation, freedom of contract, justification and excuse, the Radbruch formula, current questions on money, game theory and a lesson on linked macroeconomic problems.

Every lesson has a worked example, a quick check, a classification workshop, a case and writing tasks with a model answer on two practice levels. Fifteen interactive models show how the facts change the result, for example the remedies for a breach of duty, the withdrawal deadline, the day-fine system, a weighted price basket, the transmission of monetary policy, the foreign-exchange market, a tariff in the market model and the trade game. Eight models also have generated calculation tasks on both levels. The 68 ZAM cards link to their lessons.

The app runs offline from a single HTML file. The browser stores progress, drafts and practice notes locally; the reset button under *Quellen & Praxis* clears them in that browser profile. The theme selector follows the system by default and also offers light and dark modes. The app makes no background network requests. Statutes and sources open only when selected.

```sh
npm ci
npm run dev         # http://localhost:5390
npm run typecheck
npm test
npm run package:zip
node scripts/verify-release.mjs
node scripts/check-curriculum.mjs
node scripts/verify-legacy.mjs
```

See the [curriculum and legacy-card review](../docs/wirtschaft-recht-gymnasium-13-coverage.md) for the coverage per level, the expectations that need practice outside the app and the approved mapping of existing cards. Version 0.0 is open for teacher review; teacher videos are added in a separate step.
