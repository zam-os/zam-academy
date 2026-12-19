# Grade 11 Computer Science at the Bavarian Gymnasium

The German-language package follows the Bavarian Grade 11 curricula for
Computer Science at the NTG and late-starting Computer Science at the HG, SG,
MuG and SWG. Choose the track on the learning path. The app remembers the
choice in the browser and shares progress for common lessons.

| Area | Workshop examples |
| --- | --- |
| Graphs (NTG) | Directed edges and matrix entries, breadth-first traversal, weighted routes |
| Algorithms (late-starting track) | Variables, loops, functions, boundary tests and a sorting pass |
| Coding and encryption | GTIN verification, binary and hexadecimal, Caesar shifts, signatures |
| Networks and the web | Addressing and layers, cookies and data minimisation, a local HTTP client case for the NTG |
| Artificial intelligence | Classification, nearest neighbours, held-out tests, a perceptron and evaluating proposals |
| Extension (NTG) | Design and test a step-free route on a school campus |

Every lesson has a short check, three workshop objectives and guided and
transfer tasks. The build runs offline and stores progress in the browser.
Each of the 44 review cards in `cell.json` links to its lesson. Version 0.0
is awaiting teacher review.

```sh
npm ci
npm test
npm run build
npm run package:zip
```

See the [curriculum and legacy inventory](../docs/informatik-gymnasium-11-coverage.md).
