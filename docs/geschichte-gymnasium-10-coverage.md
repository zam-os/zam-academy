# History 10 Gymnasium curriculum and legacy cards

The package follows the shared Bavarian curriculum for all Gymnasium tracks.
The [subject curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/geschichte)
was read on 5 December 2026. [The coverage matrix](../geschichte-gymnasium-10/coverage.json)
contains the live HTML's SHA-256, the 17 exact expectations and evidence for
each lesson.

| Area | Curriculum hours | Lessons | Evidence |
| --- | ---: | ---: | --- |
| 1 · Divided Germany and reunification | 17 | 10 | Electoral comparison, Berlin border views, three migration paths, Jewish communities, political posters, the Leipzig protest and steps to unity |
| 2 · European integration and a globalised world | 11 | 6 | Treaty timeline, EU membership comparison for 2003, 2004 and 2007, UN resolutions and voting evidence, a supply chain and Kosovo case study |

Two rows are marked `supported`. The app prepares the analysis and
presentation of political advertising. Selecting and discussing a current
example and presenting findings take place in class. The supply-chain lesson
prepares individual judgments for a class discussion on the effects of
globalisation.

[Grade 9](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/geschichte)
introduces the occupation period, the founding of the two states and the
Cold War. Grade 10 uses them as background for a detailed comparison and for
reunification, European integration and post-Cold-War developments.
[Grade 11](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/geschichte)
develops historical memory and migration in Bavaria as distinct areas.
The Grade 10 tasks use remembrance and migration in the context of divided
Germany and the years after 1945.

To repeat the wording check after saving the live curriculum HTML:

```sh
node geschichte-gymnasium-10/scripts/check-curriculum.mjs /path/to/geschichte-10.html
```

## Legacy card inventory

[The approved mapping](../geschichte-gymnasium-10/replaces-de-by.json) accounts for
the four Grade 10 cards. It records the upstream ZAM commit and the SHA-256 of
the byte-exact fixture.

| Legacy retrieval | Category | Handling |
| --- | --- | --- |
| Start date of Berlin Wall construction | A | Transfer to the identical date retrieval |
| Postwar order, Cold War and early division through 1961 | C | Keep active. The prompt spans Grade 9 background and Grade 10 material. |
| Treaty that secured full sovereignty in 1990 | A | Transfer to the identical treaty retrieval |
| Ostpolitik, the peaceful revolution and reunification | C | Keep active. Several lessons cover the topics through separate tasks. |

Thomas approved both transfers on 5 December 2026. Cell version
`2026.12.2` declares the two replacements and retains both compound cards
in active review. The CI migration check exercises first installation,
upgrade from `2026.12.1`, repeat installation, and rollback when a learner
already holds cards on both sides of a transfer.

The Grade 9 package lists the four Grade 10 items as keep-active in its
own inventory. The legacy Grade 9 and 11 cells teach earlier
material. The Grade 12 and 13 cells remain in upper-secondary scope. The Grade
13 items overlap with reunification but ask for a different date, broader
explanations or a compound retrieval involving the legal basis of accession.
