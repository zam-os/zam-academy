# Geography 10 Mittelschule curriculum coverage

The package serves the Mittlere-Reife-Klasse (M10) in Bavaria and takes its scope
from learning area 1, *Lebensraum Erde*, of [LehrplanPLUS GPG
M10](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/10/gpg/mittlere-reife-klasse#78694).
The ISB page does not specify hours for this area. History, Politics and
Society, and Life and Society are separate learning areas of the combined
subject.

The [GPG M9 curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/gpg/mittlere-reife-klasse)
covers the effects of climate change in learning area 1 and changes in the
composition of German society in learning area 2. M10 builds on the former
in the urban heat risk lesson and introduces the distinction between urban
population counts and shares in the population lesson. The worked case
links a South Asia overview map to Delhi,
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
Grade 9. The related Gymnasium Grade 9 cell tests development indicators,
demographic transition and metropolitan growth. The Gymnasium Grade 12
cell tests models of urban structure and development, including the Athens
Charter and gentrification. The new M10 cards ask for different retrievals,
including the urban population share, heat exposure and local adaptation.
This cell declares zero replacements and zero retirements.

The curriculum binding uses `track: "M"` for the Mittlere-Reife-Klasse.
The optional `exam_relevant` field describes exam relevance independently
of the school track.
