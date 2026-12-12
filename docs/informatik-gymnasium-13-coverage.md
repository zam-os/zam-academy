# Grade 13 Computer Science curriculum and legacy inventory

The [standard course](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/informatik/grundlegend)
also covers late-starting Computer Science in Grade 13. The
[advanced course](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/informatik/erhoeht)
uses its own order and hours. The [matrix](../informatik-gymnasium-13/coverage.json)
records both responses retrieved on 12 December 2026. Run
`node scripts/check-curriculum.mjs` inside the package to verify hashes, area
titles, hours, the order and wording of 50 competences and 38 content bullets
against the two compressed snapshots. The checker normalizes whitespace.

| Area | Standard and late-starting | Advanced |
| --- | --- | --- |
| 1 | Formal languages and automata, 16 h | Internet of Things, 15 h |
| 2 | Computer architecture, 16 h | Artificial intelligence, 34 h |
| 3 | Limits of computation, 13 h | Formal languages and automata, 24 h |
| 4 | Artificial intelligence, 18 h | Algorithms, complexity and computability, 32 h |

[Grade 12](../informatik-gymnasium-12/) introduced programming, recursion and
information security across the three routes. Its advanced course already
includes architecture. The standard path now uses the bus and register
machine workshops to explore this topic. The advanced path adds a
physical computing project, inference, nondeterminism, Turing machines,
algorithm design and complexity classes. Grade 13 ends the sequence.

Ten competence rows are marked `supported`. The app provides worked examples,
executable models and test cases. Pupils still write independent programs,
design a machine on paper, work together on hardware and test networked
systems under supervision. The local role and storage simulations never
connect to real devices. The neural network trains on synthetic positions,
and the entrance case uses fictional counts. Background references include
the [NIST device capabilities catalogue](https://pages.nist.gov/IoT-Device-Cybersecurity-Requirement-Catalogs/technical/)
and the [Clay Mathematics Institute description of P versus NP](https://www.claymath.org/millennium/p-vs-np/).

## Legacy inventory

The [approved mapping](../informatik-gymnasium-13/replaces-de-by.json) accounts for
all eight items of the two Grade 13 fixtures in zam-os/zam. The curriculum
checker verifies their original bytes and item IDs. The Grade 12 network
and cryptography fixtures are already inventoried in the
[Grade 12 mapping](../informatik-gymnasium-12/replaces-de-by.json). Its
inventory also includes the older Grade 11 sorting and graph tile. This
package proposes no transfer from those fixtures.

| Source | A transfers | C items remaining active |
| --- | --- | --- |
| Formal languages | The five components of a DFA | Pushdown automata, the full hierarchy, the compound construction and pumping proof |
| Computability | General halting decision, polynomial certificate verification | The compound machine and diagonal proof, the extended NP-completeness prompt |

Thomas approved the three A transfers on 12 December 2026 in the Codex chat
for [PR #339](https://github.com/zam-os/zam-academy/pull/339). Cell version
`2026.12.2` declares these three replacements. No B rows or retirements
are present. Run `scripts/validate-migration.mjs` with the CI-pinned ZAM_CORE
to check both learners' card IDs, schedules and review logs, the active
legacy items, repeated installs and rollback on each possible collision.
