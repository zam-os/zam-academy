# English 6 at the Bavarian Gymnasium as a second foreign language

Checked on 28 December 2026 for package version 0.1.

## Scope

All branches follow the same [LehrplanPLUS curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/6/englisch/2-fremdsprache). This is the first year of English at the Gymnasium for pupils starting it as their second foreign language. The curriculum builds on primary English and the first foreign language. It gives no hours for individual learning areas. The [Atlas](zweite-fremdsprache-atlas.md) uses the subject `englisch-2fs`.

The [coverage matrix](../englisch-2fs-gymnasium-6/coverage.json) stores the full wording of E6F-01 through E6F-39, including the grammar sublists. Areas 1.1, 1.2, 2, 3 and 4 contribute 11, 8, 3, 5 and 3 expectations. Area 5 adds two expectations and seven topics. The [curriculum check](../englisch-2fs-gymnasium-6/scripts/check-curriculum.mjs) finds all 39 in the source. Tests compare lesson bindings in both directions.

| Curriculum snapshot | Boundary |
| --- | --- |
| [Grade 6, second foreign language](../englisch-2fs-gymnasium-6/tests/fixtures/lehrplanplus-e6-2fs.html) | The 43 lessons cover eight stages from greetings to independent language practice. |
| [Primary grades 3 and 4](../englisch-2fs-gymnasium-6/tests/fixtures/lehrplanplus-gs34.html) | Numbers, time, family and clothes connect familiar words to new sentences. |
| [Grade 6, first foreign language](../englisch-2fs-gymnasium-6/tests/fixtures/lehrplanplus-e6.html) | A separate second-year course teaches comparison, relative clauses, the present perfect and the will future. |
| [Grade 7, second foreign language](../englisch-2fs-gymnasium-6/tests/fixtures/lehrplanplus-e7-2fs.html) | The matrix records the next grammar and cultural topics. The tests guard against introducing these targets early. |

## What pupils can practise

[Journey](englisch-2fs-gymnasium-6/journey.jpg) · [Previous lesson](englisch-2fs-gymnasium-6/before.jpg) · [Updated lesson](englisch-2fs-gymnasium-6/after.jpg)

The five steps combine three interactive picture details, short explanations, the complete reading and its tool, matching, marking and a dialogue. Four required questions and two optional transfer tasks form one series. The two optional writing prompts include models and three self-checks each. The market scene gives pupils a shared subject for the picture description. A postcard records practice. It does not certify proficiency.

- **20 implemented rows** cover reading, writing, spelling, vocabulary and grammar, politeness, cultural knowledge and work with short texts, pictures and learning strategies. They include six of the seven topic blocks.
- **19 supported rows** require more practice. Listening with natural voices, reading aloud, speaking and mediation include E6F-01, 02, 04–07, 10 and 11. Vocabulary, pronunciation, intercultural attitudes and wider media include 13, 18, 19, 21, 23, 26 and 27. Organisation, textbook use, communication and current events include 28, 30, 31 and 37.
- **E6F-11 and E6F-31** now count as supported. A pupil can relay swimming pool information in writing and rehearse a conversation. A partner or teacher still needs to respond to spontaneous speech. The voice message and sound lesson require listening. Local speech synthesis or a partner can read the script. The app records no audio and includes no teacher videos.

## Source checks

The [source record](../englisch-2fs-gymnasium-6/source-checks.json) lists the exact titles and addresses for four official pages and 26 background pages. All returned HTTP 200. The matrix records separate SHA-256 values for the original snapshots and the latest downloads. The current Grade 6 second-language page has SHA-256 `36c36106aa4771c76765449748a7666fba60ea9981d2b7ae13960f4c0ae4ef91`. With `CURRICULUM_DIR` pointing at the four new downloads, the check also compares normalised text with each snapshot. All four matched.

The checks covered Year 7 and uniforms, the March patron saints' days, the Gunpowder Plot in 1605, Boxing Day, the UK capitals and EU departure, the bell in Elizabeth Tower, the Crown Jewels, Tower Bridge, Buckingham Palace and the London Eye. North American topics included the Lower 48, Alaska and Canada, Ottawa, the federal district, the National Mall, the dedication of the Statue of Liberty in 1886 and the opening of the Empire State Building in 1931. The source for the Mall did not establish free admission to every museum. The lesson makes no such claim. The rhyme lesson identifies Jane Taylor and the year 1806. The invented phone numbers use the Ofcom drama ranges 0161 496 0xxx and 07700 900xxx.

## Cards and history

The [cell](../englisch-2fs-gymnasium-6/cell.json) `zam-academy:englisch-2fs-gymnasium-6` stays at `2026.11.1`. Its [public contract](../englisch-2fs-gymnasium-6/tests/fixtures/public-contract.json) fixes the identifiers of 43 atoms and 129 items. Each lesson has one fast check and two recall items with sample solutions. Prerequisites point to earlier lessons. Curriculum bindings use `lehrplanplus-bayern`, `gymnasium`, grade 6 and `englisch-2fs`, with codes from `lb1.1` to `lb5` and no track. The domain stays under `englisch/`.

The [ZAM inventory on 24 November 2026](https://github.com/zam-os/zam/tree/67e190c2b7e5282851dfdd60ce21b69ed373dfa9) contained no separate `de-by` cell for this subject. The legacy starter grammar, past tenses and present perfect packages belong to the first-language courses for grades 5, 6 and 7 respectively. This package has no `replaces-de-by.json`, `replaces` or `retired_items`.

Thomas confirmed both decisions in the Claude Code session for [PR #195](https://github.com/zam-os/zam-academy/pull/195) on 24 November 2026. The subject decision was “Yes, englisch-2fs”. The grade 5 decision was “Starter-Karten bleiben bei englisch-gymnasium-5”.
