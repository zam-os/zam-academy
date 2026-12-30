# Mathematics 6 for Bavarian Gymnasium

The [official curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/6/mathematik) was checked on 30 December 2026. All 33 expectations in [the source record](../mathematik-gymnasium-6/src/curriculum/source.json) match the downloaded page after whitespace normalization. [The coverage table](../mathematik-gymnasium-6/coverage.json) maps them to 47 lessons shared by all students. No track selector is needed.

| Section | Area | Hours | Expectations | Lessons |
| --- | ---: | ---: | ---: | ---: |
| 1.1 Fractions and parts of a whole | 1 | 13 | 4 | 6 |
| 1.2 Decimals | 1 | 11 | 3 | 5 |
| 1.3 Adding and subtracting rational numbers | 1 | 15 | 5 | 6 |
| 1.4 Multiplying and dividing rational numbers | 1 | 14 | 3 | 5 |
| 1.5 Combining the four operations | 1 | 15 | 4 | 5 |
| 2.1 Area | 2 | 12 | 4 | 6 |
| 2.2 Volume | 2 | 12 | 5 | 6 |
| Percentages, data and charts | 3 | 20 | 5 | 8 |

## Classroom work

The app implements 28 expectations and supports five more. The activities for these five rows extend into class.

- In area 1, check the quantities in a word problem. Draw a sketch and research any missing information.
- In area 2, unfold the faces of a cuboid, calculate their areas and present the method to classmates.
- In area 3, produce a chart in a spreadsheet, discuss potentially misleading axes and calculate the mean of raw data with the spreadsheet.

Students use rectangle area, prime factors and integers from earlier grades. The app covers one interest period and converts single-digit pure recurring decimals back into fractions. It leaves algebra with variables, linear equations, reflection, angle pairs, compound interest, medians, quartiles, box plots, congruence, Thales’ theorem and the general prism formula to later grades.

## Version 0.1

Each lesson has a three-state introductory drawing, three short explanations with a rule, a workshop, a single practice row and an optional written explanation. The full lesson is available under *Alles noch einmal lesen*. Solving the workshop, quick check and three guided problems completes a building. Two optional transfer problems add a star. A saved model and the rule appear in the town atlas.

| Entry to the same lesson before the upgrade | Entry in version 0.1 |
| --- | --- |
| ![Previous full page](mathematik-gymnasium-6/before.jpg) | ![The first choice in the river town](mathematik-gymnasium-6/after.jpg) |

The two factors control the highlighted area in hundredths. The sign of the product is explained separately.

![The decimal product workshop](mathematik-gymnasium-6/goal-md-3-dezimal-1.jpg)

The same browser measurement ran on 47 original pages and 705 new lesson views at 1280 px. The median and maximum visible word counts fell from 372 and 427 to 62 and 99. On entry the counts before the first action fell from 166 and 203 to 24 and 29. The median and maximum percentages of visible HTML text nodes below 14 px fell from 22 and 23 to zero. The separate studio check measures SVG text at display scale.

The [package README](../mathematik-gymnasium-6/README.md) lists reproducible checks. The browser suite uses headless Chrome and emulated touch. Its screenshots cover the learning path, the five steps, model settings, the atlas and the reference. Physical mobile devices, assistive technology and other browser engines still need testing. Teacher review remains open.

## Card histories

The [approved mapping](../mathematik-gymnasium-6/replaces-de-by.json) records two historical cells from zam-os/zam at `0dd65c8f58b7ece3edcf6aff1d5eced099b74e6c`. The [fixtures](../mathematik-gymnasium-6/tests/fixtures/) preserve the original bytes. Thomas approved the mapping on 8 November 2026. Cell version `2026.11.2` keeps all 47 atoms and 141 item identifiers.

| Category | Items | Treatment |
| --- | ---: | --- |
| A | 7 | A single successor carries `replaces` for each of `m6-erweitern-wert`, `m6-bruch-division`, `m6-endlich-nenner`, `m6-prozentwert`, `m6-parallelogramm`, `m6-trapez` and `m6-kreisdiagramm-25`. |
| B | 0 | No grouped item transfers as a whole. |
| C | 9 | Multipart items and material beyond this grade remain active, including the general prism formula. |

The migration check uses disposable databases. It checks all seven histories and 32 reviews, repeat installation, enrolment and rollback on each possible collision. This upgrade makes no changes to the cell, historical fixtures or approvals.
