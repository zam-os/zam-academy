# English 6 (2nd Foreign Language) · Bavarian Gymnasium

A ZAM Academy learning package for English as a **second foreign language** in Bavarian Gymnasium grade 6 (`Englisch 6 (2. Fremdsprache)`), the first year of English at the Gymnasium after Grundschule English. It follows the [official LehrplanPLUS curriculum](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/6/englisch/2-fremdsprache), checked on 28 December 2026. Learner guidance is in German. Examples and practice materials are in English.

Version 0.1 takes Zoe and Kit on an illustrated ferry trip through 43 lessons in eight stages. Each lesson starts with a picture search. Three short explanations lead into matching, marking and a conversation. Tap or use the keyboard throughout. Dragging is optional. Open **Weiter entdecken** for the original interactive tools, or **Alles noch einmal lesen** for the full reading. The maps have a labelled view that scrolls independently on narrow screens.

The [coverage matrix](coverage.json) links 39 expectations and topics to the lessons. It covers the 30 top-level expectations in learning areas 1–4, two further expectations and seven topics in area 5. Grammar sublists remain inside the parent row. The curriculum gives no hours per area. All 129 ZAM cards still link to the same lessons.

| Stage | Lessons |
| --- | --- |
| Hello, English! | greetings and polite answers (chat), classroom English and imperatives (chat), numbers and dates (date card), the time (clock with a.m./p.m.), English around the world (country–nationality table) |
| Family, friends and home | relatives and possessive determiners (family tree), `to be`, `have got` with pets and plurals (word machine), rooms, `there is/are` and prepositions (room picture), describing friends with `I like doing`, `me too`, `not … either` |
| Small words | `a`/`an`/`the`, subject and object pronouns, `'s` and `of` genitive with `whose`, `this`/`that`/`these`/`those` (near and far), `some`/`any`, `much`/`many`/`a lot of` (countable and uncountable) |
| Every day, now, yesterday, soon | simple present (frequency week), present progressive and aspect, simple past, `going to` (timelines), `can`, `must`, `needn't`, `mustn't` (signs) |
| Sentences and questions | S-V-O and place before time, questions with `do`/`does`, subject and object questions, `whose` and prepositions at the end, question tags, `because`/`when`/`that` clauses (coloured sentence blocks) |
| Everyday life in the UK | a school day in Leeds (timetable), table talk, shopping with pounds and pence (shop calculator), clothes and phrasal verbs (outfit), festivals (calendar with weekdays) |
| Britain and North America | UK, Great Britain and Ireland (map), London sights (map), the USA with the Lower 48, Alaska, Hawaii and Canada (map), Washington, D.C. and New York (two maps), city and country (scene) |
| Tools for learning | a voice message (listening, moods), a postcard and an animal story (layout), an email and a picture description (layout), mediation of a leisure-centre page (layout), IPA, minimal pairs and question intonation (listening), word building with `un-`, `re-`, `-er`, false friends and word-for-word errors, a public-domain rhyme and a role play |

The [source record](source-checks.json) lists the titles checked on 28 December 2026. Figures, conversations and prices are invented for practice. There are no teacher videos.

## Use

Open `dist/index.html` or extract `release/ZAM-Academy-Englisch-2FS-Gymnasium-6-offline.zip` and open its HTML. Lessons need no server. Source links open only on a click. Progress uses the package key `englisch_2fs_gym6_academy_progress_v1`.

A postcard records completion of the three workshop rounds, the quick check and three guided answers. The voice message and pronunciation lessons also require listening to a local English voice or a partner. The two optional bonus tasks give help after an error and earn a separate star. Both writing prompts include a model and a checklist. The former second prompt is now **Extra**. Writing and bonus work are optional.

Links with `&level=1` or `&level=2` still reach the lesson. Existing workshop and quiz marks carry over. The old pair of answers credits the first two guided tasks. An assessed first draft credits the third once when loading an old save. Both drafts and listening records survive. Current writing and bonus work cannot replace a required answer.

**For families and teachers**

Drafts, self-assessments and progress stay in this browser on this device. The app does not record speech or grade writing. A shared account also shares stored work. Use **Lokalen Fortschritt zurücksetzen** to clear it, including drafts.

## Develop and verify

```sh
npm ci
npx tsc --noEmit
npm test
npm run build
npm run package:zip
ZAM_CORE=file:///path/to/zam-core/dist/index.js node scripts/validate-cell.mjs
for part in studio positions lessons measure
do
  BROWSER_QA_PART="$part" node scripts/verify-browser.mjs || exit 1
done
```

`npm test` checks the saved curriculum hashes and all 39 verbatim coverage rows before Vitest. Use `zam-core` 0.54.0, the version pinned in repository CI. `npm run dev` uses port 5281.

## Curriculum boundary and old cards

The package builds on Grundschule English 3/4 and on what pupils know from their first foreign language. Grade 7 as second foreign language introduces the present perfect, past progressive, will and timetable future, comparison, adverbs, relative clauses, possessive pronouns, `could`/`may`/`might`/`should` and conditional I, plus Cornwall or the Lake District, Florida or the Rockies, Celts, Romans and 1066. A test keeps those targets out. Grade 6 as *first* foreign language is a separate package (`englisch-gymnasium-6`).

ZAM holds no `de-by` cell for English as second foreign language, so this cell declares no `replaces` and no `retired_items`. The cards bind to the curriculum subject `englisch-2fs`, matching the atlas cell, so that they do not mix with Grade 6 English as first foreign language. See [the curriculum record](../docs/englisch-2fs-gymnasium-6-coverage.md).
