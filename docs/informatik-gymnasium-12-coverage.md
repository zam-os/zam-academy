# Grade 12 Computer Science curriculum and legacy cards

The Bavarian State Institute for School Quality and Educational Research lists
three separate curricula. The [coverage matrix](../informatik-gymnasium-12/coverage.json)
maps their competencies and content bullets in published order and records the
SHA-256 of each uncompressed HTML response retrieved on 11 December 2026.
[Standard level](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/informatik/grundlegend) ·
[Advanced level](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/informatik/erhoeht) ·
[Late-starting Computer Science](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/informatik/grundlegend-spaet)

| Area | Standard | Advanced | Late-starting |
| --- | --- | --- | --- |
| 1 | Recursion and DFS, 8 h | Recursion and DFS, 8 h | Object-oriented modelling and programming, 37 h |
| 2 | Lists, 21 h | Lists, 21 h | Recursion, 5 h |
| 3 | Binary trees, 14 h | Trees, including Huffman coding, 16 h | Lists, 11 h |
| 4 | Concurrent processes, 9 h | Computer architecture and logic, 26 h | Graphs, DFS and Dijkstra, 10 h |
| 5 | Information security, 6 h | Operating systems and concurrency, 23 h | Privacy and information security, 6 h |
| 6 | Software development and project, 26 h | Information security, 6 h | Software development and project, 15 h |
| 7 | — | Software development and project, 40 h | — |

The app places depth-first search in area 1 for standard and advanced courses
and in area 4 for the late-starting course. It shares the lesson ID and
records the different area numbers in its curriculum bindings. The
late-starting route begins with classes and references, building on grade 11
control flow, functions and arrays. The regular routes build on the
graph and programming work from earlier grades. Formal languages and
computability follow in grade 13. The standard route meets processor and
register-machine models in grade 13. [Grade 11 package](../informatik-gymnasium-11/) ·
[Grade 13 profile](https://www.lehrplanplus.bayern.de/jahrgangsstufenprofil/gymnasium/13)

Rows marked `supported` name the practical work still to be completed.
Learners can follow model runs, adapt worked examples in an external
programming environment and use the case studies to prepare implementation,
testing and design. Team implementation with an actual repository, real
operating-system settings and independent programming are practical work.
The security analysis uses fictitious systems and case decisions. The privacy
lesson cites the corrected legal text in the BfDI edition of *DSGVO – BDSG*.
[Articles 5 and 6](https://www.bfdi.bund.de/SharedDocs/Downloads/DE/Broschueren/INFO1.pdf?__blob=publicationFile&v=18#page=148) ·
[Articles 15 to 17](https://www.bfdi.bund.de/SharedDocs/Downloads/DE/Broschueren/INFO1.pdf?__blob=publicationFile&v=18#page=161)

## Legacy card inventory

The [proposal](../informatik-gymnasium-12/replaces-de-by.json) covers the four
verified legacy snapshots. It proposes A mappings for the grade 10 stack
overflow and LIFO retrievals. Grade 10 inventoried those cards and kept them
active. The other 12 proposed rows keep their old cards active. They include
compound prompts across data structures, sorting and graphs, RSA and
OSI-specific network topics. Grade 11 already handled the Dijkstra-weight
and digital-signature transfers. Their ownership stays with the
[approved grade 11 mapping](../informatik-gymnasium-11/replaces-de-by.json).
The grade 11 database tile and grade 13 formal-language and computability
tiles remain outside this proposal.

The proposal has two suggested successors. Review histories stay with their
current cards pending approval. A follow-up activating either transfer must
also update the Grade 10 inventory so the activation has a single owner.
