# Latin 9 Gymnasium L1 coverage

The package follows the Bavarian
[LehrplanPLUS Fachlehrplan Latein 9](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/latein),
retrieved on 2026-12-01. The
[subject profile](https://www.lehrplanplus.bayern.de/fachprofil/gymnasium/latein/9)
explains the common curriculum for L1 and L2 from Grade 9. The learning path
assumes the L1 sequence through Grade 8. Its Grade 9 cell binds the shared
curriculum and the app title identifies the requested L1 route.

## Curriculum

| Area | Lessons | Scope |
| --- | ---: | --- |
| 1.1 | 4 | Phaedrus 1,1 and 1,13 as the permitted transition reading selection |
| 1.2 | 6 | Nepos, Caesar and Suetonius with excerpts, biographical selection, narration and perspective |
| 1.3 | 5 | Martial 1,32, 1,47 and 5,43, the elegiac couplet, translation comparison, satire and reception |
| 2.1 | 2 | Selected reading vocabulary, word families, governed forms and a model dictionary entry |
| 2.2 | 3 | Historic present, indirect speech and previously taught constructions in original prose |
| 3 | 2 | Reading strategies and a source workshop, with additional exercises in the reading stages |

The official subject page gives no hour allocation for these areas.
[The coverage matrix](../latein-gymnasium-9-l1/coverage.json) maps 51
competencies and identifies where the app provides preparation for oral
recitation, independent research and presentation. The oral tasks give
learners marking and delivery criteria for self-check or peer feedback.
The independent research and presentation tasks can extend beyond the app.

The preceding [Grade 8 L1 curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/latein/1-fremdsprache)
already introduces the gerundive and advanced syntax. Grade 9 uses those
structures as tools for reading. The
[Grade 10 curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/latein)
extends literary reading to subjects including speech and correspondence,
as well as Catullus and Ovid. The app keeps the Grade 9 focus on transition
reading, historical prose and Martial. The curriculum test validates all
three source hashes, checks the wording of all 51 entries and checks the
legacy fixture hash. The lesson tests check the mapping in both directions.

The [source record](../latein-gymnasium-9-l1/source-checks.json) includes
the page titles, response locations and passage verification. Original
passages use the cited editions with punctuation and orthography adjusted
for consistency. The app includes a public-domain reproduction of
[Turner's *Snow Storm*](https://commons.wikimedia.org/wiki/File:Joseph_Mallord_William_Turner_-_Snow_Storm,_Hannibal_and_his_Army_Crossing_the_Alps_-_WGA23167.jpg)
from the Web Gallery of Art via Wikimedia Commons. The caption and source
link also identify the [Tate collection record](https://www.tate.org.uk/art/artworks/turner-snow-storm-hannibal-and-his-army-crossing-the-alps-n00490).

## Legacy card history

[The approved mapping](../latein-gymnasium-9-l1/replaces-de-by.json)
accounts for all four items from the old Grade 9 fixture with one A
transfer and three C rows. The transfer moves the review history for
Caesar's narrative third person to `l9-caesar-perspektive-check`. Grade 8
L1 owns the approved transfer for
`Carthago delenda est`. The two remaining composites stay active because
they extend beyond a single equivalent retrieval. The neighbouring Grade
8 cell falls within the earlier Grade 7 L1 review. The old Grade 10 cell
ties its metrics card to Ovid's epic and supplies no migration candidate
for this package's Martial lesson.

The old fixture is pinned to its byte-exact SHA-256 from the ZAM checkout.
The first publication ships the approved mapping. The migration test
checks fresh installs, repeated installs, installs alongside Grade 8 L1
in both orders and the collision guard for a learner with both cards.
