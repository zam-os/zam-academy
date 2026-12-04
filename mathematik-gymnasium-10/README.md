# Mathematik 10 Gymnasium

Offline-first training for Grade 10 at the Bavarian Gymnasium. It follows
the shared [LehrplanPLUS Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/mathematik)
for all Ausbildungsrichtungen. The five stages cover exponential growth
and logarithms, probability trees and simulations, sine and cosine,
polynomials, and solid geometry.

The 22 lessons each have a worked example, a quick check, a lab with three
goals, two generators for guided and transfer practice, and a link to the
formula collection. Learners can compare graphs, sample random outcomes,
rotate a plane figure, and drag parallel cross-sections. The 66 ZAM cards
link to the corresponding lessons. Progress stays in the browser.

## Development

```sh
npm ci
npm test
npm run dev         # http://localhost:5339/
npm run package:zip # standalone HTML, launchers and a German quick-start guide
```

Vite builds one HTML file in `dist/index.html`. The ZIP runs without a server.
The app and the Academy registry display version 0.0, with teacher review
pending.

See [curriculum coverage and legacy inventory](../docs/mathematik-gymnasium-10-coverage.md)
for the competency matrix and the proposed card transfers.
