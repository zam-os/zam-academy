# History 10 Gymnasium

A German-language learning package for Grade 10 at Bavarian Gymnasium, shared
by all tracks. Its 16 lessons follow the two areas of the
[LehrplanPLUS subject curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/geschichte).
Ten lessons cover divided Germany and reunification. Six cover European
integration and a globalised world through the early 21st century.

Every lesson combines an explanation, a quick check, a visual source workshop
and two writing tasks with a comparison answer and self-assessment criteria.
The guided level counts toward core progress. The transfer level applies
the same concepts to another case or asks for a reasoned judgment.

Three selectable comparisons show Berlin at the time of the Wall, changes
in EU membership and Kuwait's geography alongside a UN Security Council vote.
The app also includes a poster comparison, interactive timelines, diagrams,
and a reference for key dates and terms.

Version 0 is awaiting teacher acceptance. See the [curriculum check and legacy card inventory](../docs/geschichte-gymnasium-10-coverage.md).

## Run or build

```sh
npm ci
npm run dev
npm run build
npm run package:zip
```

The development server uses port 5345. The single-file build in
`dist/index.html` runs offline. The ZIP contains the app, launchers and
`cell.json` in `release/ZAM-Academy-Geschichte-10-Gymnasium-offline.zip`.
Linked archive sources open on click and require connectivity.

Progress and drafts are stored in the current browser profile. On a shared
account, use the learning path's reset after the session to clear both.
The Academy cell has one atom per lesson and 48 cards. Each card links to its
lesson. Open **ZAM-Lernkarten** for Studio enrolment or a copy of the cell.

## Archival material

The 1957 CDU poster by Paul Aigner is from the Stiftung Haus der Geschichte
collection, inventory number 1993/04/085. The app includes a resized
reproduction with its original [CC BY-SA 3.0 DE licence](https://creativecommons.org/licenses/by-sa/3.0/de/).
The East German panel is an authored sketch of selected visual evidence and
links to the [original SED poster in LeMO](https://www.hdg.de/lemo/bestand/objekt/plakat-gesamtdeutsche-beratung.html).
The maps are schematic. Links alongside them lead to official maps and
archival material for closer inspection.
