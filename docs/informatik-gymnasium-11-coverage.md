# Grade 11 Computer Science curriculum and legacy inventory

The two Grade 11 subject curricula were retrieved directly from the Bavarian
State Institute for School Quality and Educational Research on 6 December
2026. The [coverage matrix](../informatik-gymnasium-11/coverage.json) records
the original competency and content text, lesson evidence and the SHA-256
of each captured page. The curriculum check compares each section in order,
including its hours. [NTG curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/informatik/ntg) · [Late-starting curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/informatik/mug_swg_sg)

| Learning area | NTG | Late-starting at HG, SG, MuG and SWG |
| --- | --- | --- |
| 1 | Graphs, adjacency matrix, breadth-first search, Dijkstra (10 h) | JavaScript building blocks, functions, arrays, tests and a sorting pass (22 h) |
| 2 | Coding, number bases, Caesar, signatures (11 h) | Shared lessons (11 h) |
| 3 | Internet structure, layers, web applications, privacy and a simple HTTP client (10 h) | Shared lessons without the HTTP-client implementation (9 h) |
| 4 | AI methods, nearest neighbours, train/test data, perceptron implementation and evaluation (16 h) | Shared lessons with a perceptron simulation as the workshop outcome (12 h) |
| 5 | Step-free campus routing extension (7 h) | — |

The app supports implementations with worked code and model controls.
Learners write and test their own programs in class. The AI applications
provide cases for discussion. The campus route provides a worked
problem, model decisions and a test plan for project work. The
cross-curricular Wissenschaftswoche belongs to the school. The WWG's
separate subject is Wirtschaftsinformatik. Shared lesson atoms bind the
five eligible tracks explicitly. A binding without a track would also match
a Grade 11 scope restricted to the WWG. [Subject profile](https://www.lehrplanplus.bayern.de/fachprofil/gymnasium/informatik)

The NTG route builds on Grade 10 object-oriented modelling and arrays.
The introductory route starts with values and control flow. Recursion,
dynamic lists, depth-first search and formal complexity analysis belong
to subsequent study. The introductory sorting lesson covers one
neighbour-swap pass. [Grade 10 curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/informatik) · [Grades 12 and 13 profiles](https://www.lehrplanplus.bayern.de/jahrgangsstufenprofil/gymnasium/12)

## Legacy cards

The [approved mapping](../informatik-gymnasium-11/replaces-de-by.json)
inventories the two Grade 11 tiles and examines two neighbouring Grade 12
tiles because they contain topics taught in Grade 11. Thomas approved
two single-question transfers on 6 December 2026 in the Codex chat for
[PR #289](https://github.com/zam-os/zam-academy/pull/289). One carries
review history for Dijkstra's nonnegative edge weights. The other carries
history for digital signature authenticity and integrity from the legacy
Grade 12 cryptography tile. Cell version 2026.12.3 carries these two
approved transfers.

The 14 other prompts stay active. The Grade 10 package already inventories
its recursion and dynamic data structures tile. The Grade 11 database
tile retrieves normal forms, SQL forms beyond the Grade 11 curriculum and
ACID. The algorithms tile includes asymptotic analysis and a broad graph
synthesis with depth-first search. The neighbouring tiles include RSA, OSI
layer numbering, TCP handshake flags and compound prompts. The router
retrieval stays active because it names the OSI model explicitly.
