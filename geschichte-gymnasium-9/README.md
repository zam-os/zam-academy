# History 9 Gymnasium

A German-language learning package for Grade 9 at Bavarian Gymnasium, shared
by all tracks. The 22 lessons follow the five areas of the
[LehrplanPLUS subject curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/geschichte)
from the Weimar Republic through the end of the Cold War.

Each lesson combines an explanation, a quick check, a source workshop and
two writing tasks with a comparison answer and self-assessment criteria.
The guided level counts toward core progress. The transfer level applies
the same concepts to another question or weighs a historical interpretation.
The local app includes timelines, a voting chart, diagrams, five selectable map
comparisons, a map of occupied Germany and a historical photograph from Saigon. The map sketches help
locate places and compare changes. Linked archival maps give geographic detail.

The version displayed in the app is the Academy package version. Version 0
is awaiting teacher acceptance. See the [coverage and history inventory](../docs/geschichte-gymnasium-9-coverage.md)
for the scope of the lessons and activities supported in class.

## Run or build

```sh
npm ci
npm run dev
npm run build
npm run package:zip
```

The development server uses port 5331. The build in `dist/index.html` runs
offline. The release script packages it with launchers and `cell.json` in
`release/ZAM-Academy-Geschichte-9-Gymnasium-offline.zip`. Source links open
when clicked and require connectivity. Progress and drafts are stored in the
current browser profile and are cleared together by the reset in the learning
path. On a shared account, use that reset after the session.

## ZAM and credits

The Academy cell has one atom per lesson and 66 cards. Each card links to its
lesson. Open **ZAM-Lernkarten** for Studio enrolment or a copy of the cell.
The lesson app's local progress is independent of the repetition schedule.

The Saigon photograph is an official U.S. Army photograph, public domain
in the United States. The reproduction is resized from the
[Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:MPs_outside_US_Embassy,_Saigon_morning_of_31_January_1968.jpg).
The [U.S. Army occupation map](https://commons.wikimedia.org/wiki/File:US_Army_Germany_occupation_zones_1945.jpg) appeared in Earl F. Ziemke’s *The U.S. Army in the Occupation of Germany* (1975) and depicts the 1946 zones. It is also public domain in the United States. The image exercise also links to the Associated Press account of Art
Greenspon's photograph. Excerpts and adapted translations identify their
origin in the lesson.
