# Grade 12/13 Gymnasium English (Bavaria)

The package serves the joint Fachlehrplan for **grades 12 and 13** in both
variants: **grundlegendes Anforderungsniveau (gA)** and **erhöhtes
Anforderungsniveau (eA)**. There is no second-foreign-language variant and no
Profilbereich at 12/13. Both curriculum pages were fetched on 2026-12-09 with
`curl -sL --compressed -A "Mozilla/5.0 …"`; the byte-exact snapshots are
`tests/fixtures/zam-e12-grundlegend.html` and
`tests/fixtures/zam-e12-erhoeht.html`.

| Page | SHA-256 |
| --- | --- |
| [Grade 12/13 English, gA][ga] | `90b64ca993b6ffd492dfd4c173a04f8377969d74ccef5cc071e84a9d13a0f31e` |
| [Grade 12/13 English, eA][ea] | `f8edc1efeb6c1ffe4477a631425a70970428f37f94cfe6a128aecbea957acb8d` |
| [Grade 11 English][e11], neighbouring grade | `dc85d863bccb6909b902f23fa041427112a3f2aff2d09ae76ad942f5ab2527fe` |

The [coverage matrix](../englisch-gymnasium-12/coverage.json) keeps all
189 rows in source order: 88 gA rows (64 `implemented`,
24 `supported`) and 101 eA rows (67 `implemented`,
34 `supported`). Rows of kind `inhalt` are the Themengebiete of
Lernbereich 5; its two umbrella Kompetenzerwartungen cite all topic lessons of
their level. Running `node scripts/check-curriculum.mjs` normalises whitespace,
finds every row verbatim in the page of its level and checks the gA, eA and
Grade 11 snapshots plus the two legacy fixture hashes.

## Learning path

The level selector on the learning path shows the 50 lessons of the
grundlegendes Anforderungsniveau or all 58 lessons of the erhöhtes
Anforderungsniveau; the 8 eA-only lessons are marked in the lesson
heading. A deep link to an eA-only lesson switches the level, and progress of
both levels is kept.

| Area | What the package provides | What remains in class |
| --- | --- | --- |
| LB 1.1 communication | Two-pass listening, stance and intention, implicit listening (eA), reading strategies, implicit meaning, image and text, conversation, discussion, presentation, thinking on your feet (eA), writing process, argument, source-based and creative writing, chart to text, guiding the reader (eA), mediation for an audience, mediation strategies, culture-bound explanation (eA) | Natural recordings, live conversation, an audience, spontaneous mediation |
| LB 1.2 language | Register and connotation, tense, aspect and inversion, intonation and varieties, spelling, punctuation and emotion, subjunctive (eA) | Extended free speaking and diagnostic feedback beyond self-checks |
| LB 2 intercultural | Orientation knowledge, perspective change, values and human rights, texts in their cultural dimension, staying open in encounters | Real encounters and current class research |
| LB 3 text and media | Summary, analysis with evidence, media design, perspectives, writing into the text, tools and first impressions, interpretation with background knowledge (eA) | Authentic feature films, complete novels and media projects |
| LB 4 methods | Patterns in the language system, varieties, repair strategies, language and culture, English and German compared, persuasion, self-evaluation, learning from encounters, complex situations (eA) | Teacher conference, corpus work and independent long-form research |
| LB 5 topics | Ireland, Nigeria, cultural life in the UK and the USA, science and the environment, immigration and ethnic groups, political systems, international relations (eA), identities, religion and values, media, Shakespeare, current events, literature and media | Teacher choice of topics, current examples and complete literary works |

Every lesson has an original practice text or dialogue, a three-goal workshop,
one quick check, two short-form exercises and two distinct writing or transfer
tasks. The 58 workshops total 174 goals. The app stores drafts and
progress under `englisch_gym12_progress_v1`; the privacy note explains local
storage, and reset deletes both progress and text. It never records, rates or
sends free text.

No current statistics are built from memory. Historical or factual links point
to source pages whose titles were read with `curl`; the 32 entries in
[`source-checks.json`](../englisch-gymnasium-12/source-checks.json) include both
curriculum pages, government and institution pages, Full Fact, Cambridge
Dictionary, the Folger Shakespeare Library and the BBC. A page-title challenge
or unreadable response is not linked.

## Legacy cells: proposal only

Two old cells from zam-os/zam (`tests/fixtures/curriculum`, commit
`215ee0dc470436bc38286b52fad5e5f8630db8d4`) are named after grades 12 and 13:
`de-by:gymnasium-12-englisch-american-dream-social-realities-ethnic-diversity`
and `de-by:gymnasium-13-englisch-postcolonialism-british-empire-nigeria-adichie`.
Their byte-exact snapshots and SHA-256 hashes are listed in
[`replaces-de-by.json`](../englisch-gymnasium-12/replaces-de-by.json). The current
joint plan does not name the American Dream, The Great Gatsby, the US Civil
Rights Movement, Kachru's circles or Adichie's talk as content, and this cell
offers no identical atomic retrieval for any of the eight items. All rows are
therefore category C with `keep-active`; the cell declares no `replaces` and no
`retired_items`, and the package needs no `validate-migration.mjs`.

| Cell | Item | Category | Proposal |
| --- | --- | :---: | --- |
| 12-englisch-american-dream-social-realities-ethnic-diversity | J01 | C | `keep-active`: Der aktuelle Fachlehrplan 12/13 nennt die Unabhängigkeitserklärung nicht als eigenes Themengebiet; die Karte fragt einen historischen Fakt ab, den dieses Paket nicht als identischen Abruf anbietet. Ohne freigegebenen Nachfolger bleibt sie aktiv. |
| 12-englisch-american-dream-social-realities-ethnic-diversity | J02 | C | `keep-active`: Der American Dream und The Great Gatsby sind im aktuellen Fachlehrplan 12/13 kein Themengebiet. Der mehrteilige Prompt darf nicht auf mehrere Karten verteilt werden; ein vollständiger Nachfolger existiert nicht, daher bleibt die Karte aktiv. |
| 12-englisch-american-dream-social-realities-ethnic-diversity | J03 | C | `keep-active`: Die Karte fragt das Modell Salad Bowl gegen Melting Pot ab. Das Paket behandelt Einwanderung und ethnische Gruppen in Lernbereich 5, prüft diesen Begriff aber nicht als eigenen Abruf; ohne identischen Nachfolger bleibt sie aktiv. |
| 12-englisch-american-dream-social-realities-ethnic-diversity | J04 | C | `keep-active`: Der aktuelle Fachlehrplan 12/13 nennt die US-Bürgerrechtsbewegung nicht als Inhalt. Der mehrteilige Prompt bleibt ungeteilt aktiv; ob die Karte stillgelegt werden soll, ist eine Entscheidung für Thomas. |
| 13-englisch-postcolonialism-british-empire-nigeria-adichie | J01 | C | `keep-active`: Das Paket übt den Perspektivenwechsel in Lernbereich 2 und behandelt Nigeria in Lernbereich 5, zitiert Adichies Vortrag aber nicht; die Kernaussage des Vortrags kommt hier nicht als eigener Abruf vor. Die Karte bleibt aktiv. |
| 13-englisch-postcolonialism-british-empire-nigeria-adichie | J02 | C | `keep-active`: Der mehrteilige Prompt zu Britischem Reich, Dekolonisation und Adichie darf nicht aufgeteilt werden. Das Paket behandelt Nigeria als Themengebiet, bietet aber keinen vollständigen Nachfolger für diese Gesamtaufgabe; sie bleibt aktiv. |
| 13-englisch-postcolonialism-british-empire-nigeria-adichie | J03 | C | `keep-active`: Kachrus Drei-Kreise-Modell ist im aktuellen Fachlehrplan 12/13 kein benannter Inhalt; das Paket übt Varietäten in Lernbereich 4, ohne dieses Modell als Abruf zu prüfen. Die Karte bleibt aktiv. |
| 13-englisch-postcolonialism-british-empire-nigeria-adichie | J04 | C | `keep-active`: Der mehrteilige Prompt zu Global Englishes und sprachlichem Imperialismus bleibt ungeteilt aktiv; das Paket übt Varietäten und Beeinflussungsstrategien in Lernbereich 4, ohne einen vollständigen Nachfolger für diese Gesamtaufgabe zu bieten. |

Whether any of these cards should be retired is a decision for Thomas; the
question is asked in the pull request. No neighbouring-grade cell is claimed.

[ga]: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/englisch/grundlegend
[ea]: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/englisch/erhoeht
[e11]: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/englisch
