# Grade 8 English curriculum and legacy inventory

The package serves Bavarian Mittelschule Grade 8. The two official subject curricula were retrieved on 29 November 2026. The byte-exact snapshots and SHA-256 hashes accompany the coverage matrix. The subject pages give five learning areas and leave lesson hours unspecified. [Standard class (R8)](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/8/englisch/regelklasse) · [Mittlere-Reife track (M8)](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/8/englisch/mittlere-reife-klasse)

| Area | Shared lessons | M8 depth |
| --- | --- | --- |
| 1. Communication and language | Interview and plans, job adverts and flashbacks, speaking and writing, mediation, job vocabulary, forms and intonation | More complex exchanges and mediation, emphatic pronouns, instead of with the gerund, and so that for purpose |
| 2. Intercultural competences | Canada, the USA and Jamaica on a map, everyday multilingualism, US regional comparison, travel services and polite refusals | Resolve misunderstandings at a hotel |
| 3. Text and media competences | CV and cover email, interview structure, storyboard and a series article | The same texts with two independent task levels and a viewpoint rewrite |
| 4. Methodological competences | Dictionary, word families, proofreading, and a listening and reading log | Draw and qualify inferences after an interruption in an interview |
| 5. Themes | Language and regional environments, travel and services, leisure jobs, camps, celebrations and youth media | Shared scenarios with more involved hotel and interview exchanges |

`cd englisch-mittelschule-8 && npm run check:curriculum` verifies 60 R8 and 61 M8 statements against the snapshots, including lexical and grammar subskills and the five topic entries for each track. The coverage matrix records what each app activity implements or supports. Natural audio and video with varied speakers and background noise, classroom dialogue, independent research across several sources, pronunciation and writing feedback, and the full productive vocabulary need additional practice. The six scripts can use an installed English voice, and every script includes a transcript for a partner read-aloud. The job profiles and story material are original fictional examples. Cultural material cites the Government of Canada, the Jamaica Tourist Board, the US National Park Service and the City of New York.

## Neighbouring grades

Grade 7 introduces the resultative present perfect with ever, never and already, and going to for recognition. Grade 8 uses for and since with continuing situations and makes intentions productive alongside the timetable present. It reads simple passives in contexts such as biographies and signs. Grade 9 develops those structures further, introduces type 1 if-clauses and broadens the focus to places such as South Africa and India. The Grade 8 package stays with the Grade 8 grammar and themes. [R7](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/7/englisch/regelklasse) · [M7](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/7/englisch/mittlere-reife-klasse) · [R9](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/englisch/regelklasse) · [M9](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/englisch/mittlere-reife-klasse)

The cell marks its R8 and M8 curriculum bindings `exam_relevant: false`. These lessons follow the Grade 8 curriculum. Learners can take the Quali in Grade 9. The Mittlere-Reife final examination takes place at the end of Grade 10. [Bavarian Ministry of Education](https://www.km.bayern.de/lernen/abschluesse/abschluesse-der-mittelschule)

## Legacy inventory

The active and legacy fixture trees at [zam-os/zam commit 9befcb9](https://github.com/zam-os/zam/tree/9befcb949a97ebdf9fc95c3cfa8a3befabc31244/tests/fixtures) contain no legacy `de-by:` Mittelschule English tiles for grades 7–9. The Grade 7 Academy tile and the English tiles for other school types have their own scope. The empty `replaces-de-by.json` inventory records the inspected revision. The Grade 8 cell has 36 atoms and 72 new cards with lesson links and R8 or M8 curriculum bindings. It declares no history transfers or retirements.
