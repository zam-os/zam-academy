# Geography 10 Mittelschule curriculum coverage

The package serves the Mittlere-Reife-Klasse (M10) in Bavaria and takes its scope
from learning area 1, *Lebensraum Erde*, of [LehrplanPLUS GPG
M10](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/10/gpg/mittlere-reife-klasse#78694).
The ISB page does not specify hours for this area. History, Politics and
Society, and Life and Society are separate learning areas of the combined
subject.

The M9 curriculum and Academy path introduce globalisation, climate change,
and demographic change. M10 applies these foundations to a place-based
investigation. The worked case links a South Asia overview map to Delhi,
distinguishes population counts and shares, and uses an ESA satellite
observation from 29 April 2022 and public documents on heat response in Delhi.
The case studies exposure, vulnerability, and feedback using both climate and
urban development. Model examples and practice diagrams are labelled. The
city population comparison uses invented numbers for arithmetic practice.

[coverage.json](../geographie-mittelschule-10/coverage.json) maps both
competence rows and both content items to the seven lessons. Both competences
are marked `supported`: the app supplies a worked example, exercises and a
project rubric. Learners find and evaluate current evidence independently and
discuss their results in class. The following command checks the verbatim
wording in the committed excerpt. Passing the downloaded full HTML as the
last argument checks both it and the excerpt against the recorded hashes.

```sh
cd geographie-mittelschule-10
node scripts/check-curriculum.mjs
```

## Legacy inventory

The ZAM bundled and legacy curriculum fixtures contain no matching
`de-by` Geography or GPG cell for Mittelschule Grade 10 or the adjacent
Grade 9. The published GPG 9 Academy package retains its own cards. Its
climate and demographic lessons are prior learning for the new retrieval
items. This cell declares zero replacements and zero retirements.
