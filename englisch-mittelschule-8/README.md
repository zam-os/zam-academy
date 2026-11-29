# Grade 8 English · Bavarian Mittelschule

An offline ZAM Academy package for the standard class (R8) and the Mittlere-Reife track (M8). There are 36 lessons: 32 shared and four M8 extensions. Each lesson has a short explanation and example, three workshop goals, a quick check, two short answers and a task at each of two levels.

| Area | Learner activities |
| --- | --- |
| Communication | Listen for details and inferences, read job ads, give a short talk, write a message and mediate at a hotel |
| Language | Compare with as … as, distinguish quantities, build relative clauses, express plans and duration, and recognise the passive |
| Intercultural learning | Explore a map of North America and the Caribbean, compare Denali and the Everglades, and navigate travel services |
| Text and media | Write a CV and cover email, continue an illustrated story and check claims about a series |
| Learning methods | Use dictionary entries and word families, correct spellings and keep a learning log |

M8 adds a hotel complaint role-play, emphatic pronouns, instead of and so that, and inference from an interrupted interview. Choose the track and task level independently. Six original listening scripts use installed English voices when available. A transcript supports partner read-aloud. Drafts and progress are saved in the browser. Version 0.0 is awaiting teacher review.

The Academy cell, `zam-academy:englisch-mittelschule-8`, contains 72 review cards. See the [curriculum and legacy inventory](../docs/englisch-mittelschule-8-coverage.md).

## Development

```bash
npm ci
npm run typecheck
npm test
npm run dev
npm run package:zip
```

The development server uses port 5311. The ZIP contains a self-contained `index.html` that opens directly in a current browser.
