# Grade 13 English at the Bavarian Berufsoberschule

## Curriculum check on 18 December 2026

The [official BOS 13 subject curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/englisch)
applies to all programmes from 2019/20. It lists five areas without teaching
hours. The first area has separate stages for communication skills and
language resources. The other four areas each have one stage.

The package follows the [grade 13 FOS app](../englisch-fos-13/) where the
curricula coincide. It has separate browser keys, lesson links, atom and
item IDs, a BOS source snapshot and its own curriculum bindings. The wording
in rows 1.2.3, 4.3 and 5.1 follows the BOS page. The
[grade 12 BOS curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/englisch)
and [preceding package](../englisch-bos-12/) already cover working conditions,
media and social change. The new tasks use that experience to argue about
competing interests, mediate from German into English and question evidence.

| Area | Examples in the app | Further work in class |
| --- | --- | --- |
| 1.1 Communication | Identify implied disagreement, defend a shift timetable, interpret fiction, write an inquiry and mediate an article for an apprentice | Authentic recordings and texts, unscripted debate and live mediation |
| 1.2 Language | Practise collocations, complex clauses, hedging, cohesion and pitch contours | Feedback on pronunciation, fluency and emotional cues |
| 2 Intercultural competence | Clarify a supervisor’s indirect request and compare perspectives on trade | Respond to real partners |
| 3 Texts and media | Interpret survey data, rank arguments and write a 240–300 word essay on recruitment | Present findings orally and verify sources independently |
| 4 Methods | Paraphrase, cite a fictional source, use SQ3R and prepare for questions | Peer feedback and live presentations |
| 5 Topics | Explore social challenges, globalisation, language and power, literature and current events across English-speaking cultures | Read a complete novel and follow current reporting |

The [matrix](../englisch-bos-13/coverage.json) distinguishes 12 implemented
expectations from 18 supported ones. Run `node scripts/check-curriculum.mjs`
inside the package. It decompresses the saved BOS page, verifies SHA-256
`1dbbadec796bd10b7af26305c5d2c26b72fed2406a286265131c282430f42b43`
and compares the ordered headings, topics and normalised text of all 30
expectations. It also checks that all 42 lessons have a mapping.

## Resources and evidence

The [source record](../englisch-bos-13/source-checks.json) lists 15 titles,
URLs, retrieval dates and SHA-256 hashes of the decoded HTTP bodies. Each
page was retrieved with `curl -fsSL --compressed -A "Mozilla/5.0"` and its
HTML title checked. The lesson materials include simulated interviews,
fictional surveys and practice texts. They do not quote the linked sites
as empirical evidence for those scenarios. The local voice and transcript
prepare learners for authentic listening. The app includes no video embeds.

## Existing cards

At [zam-os/zam commit 215ee0d](https://github.com/zam-os/zam/tree/215ee0dc470436bc38286b52fad5e5f8630db8d4/tests/fixtures/curriculum),
the following checks found only Gymnasium English fixtures among the legacy
cells and no matching BOS registration.

```sh
git ls-tree -r --name-only 215ee0d tests/fixtures/curriculum | grep -Ei 'de-by-.*englisch'
git grep -Ei 'bos.*englisch|englisch.*bos' 215ee0d -- src/kernel/library/bundled-cells.ts
```

The three legacy Gymnasium English cells for grades 11–13 stay with their
school type. Shared themes such as literature and global challenges do not
establish an equivalent retrieval task for a BOS card. No BOS 12 or 13
history is mapped. The new cell declares neither
`replaces` nor `retired_items`. The [package validation script](../englisch-bos-13/scripts/validate-cell.mjs)
checks lesson links, prerequisites, enrolment and a repeat installation in a
temporary library.
