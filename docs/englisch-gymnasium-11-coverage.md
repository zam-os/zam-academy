# Grade 11 Gymnasium English (Bavaria)

The package serves the shared Fachlehrplan for **1. und 2. Fremdsprache** in
Grade 11 and all Ausbildungsrichtungen. There is no Profilbereich, track split
or second package. The curriculum page was fetched on 2026-12-06 with
`curl -sL --compressed -A "Mozilla/5.0"`; the byte-exact snapshot is
`tests/fixtures/zam-e11-live.html`.

| Page | SHA-256 |
| --- | --- |
| [Grade 11 English][e11] | `dc85d863bccb6909b902f23fa041427112a3f2aff2d09ae76ad942f5ab2527fe` |
| [Grade 10 English][e10], neighbouring grade | `b5df8660245c9a1b8dc3ea8028acbc083bc0e51dd70628aeca4ae4b619a9a3bd` |

The official plan names no hours per Lernbereich except for the compulsory
thematic sequence **Visionen der Zukunft aus Vergangenheit und Gegenwart**:
at least six hours in the first half-year. The
[coverage matrix](../englisch-gymnasium-11/coverage.json) keeps all 44
top-level expectations and topic entries in source order. The four grammar
subitems belong to one expectation, E11-19. Running
`node scripts/check-curriculum.mjs` normalises whitespace, finds all 44
competences verbatim and checks the E11 and Grade 10 snapshots plus the legacy
fixture hash.

## Learning path

| Area | What the package provides | What remains in class |
| --- | --- | --- |
| LB 1.1 communication | Two-pass listening, complex reading, multimodal text, reasoned discussion, TED-style presentation, digital argument, formal enquiry and situation-bound mediation | Natural recordings and live conversation, presentation, audience questions and spontaneous mediation |
| LB 1.2 language | Gerunds, participles and own subject, aspect, relative clauses, emphasis, prosody, register and topic vocabulary | Extended free speaking and diagnostic feedback beyond self-checks |
| LB 2 intercultural | Empire and Commonwealth, indigenous perspectives, Canada, India, South Africa, 2020 Black Lives Matter, hybridity, world cities, globalisation and World Englishes | Real intercultural encounters and current class research |
| LB 3 text and media | News and fact checking, implicit analysis, literature/film/song comparison, comment, creative vlog and film analysis | Authentic feature films, complete novels and media projects in class |
| LB 4 methods | Self-evaluation, error log, note taking/making, authentic encounters and critical source use | Teacher conference, corpus work and independent long-form research |
| LB 5 topics | Postcolonial worlds, world cities, industrialisation/globalisation/digitalisation, current events, World Englishes and the future-visions sequence | Teacher choice of one country, current examples and literary/film extracts |

Every lesson has an original practice text or dialogue, a three-goal workshop,
one quick check, two short-form exercises and two distinct writing/transfer
tasks. The 46 workshops total 138 goals. The app stores 92 task drafts and
progress under `englisch_gym11_progress_v1`; the privacy note explains local
storage and reset deletes both progress and text. It never records, rates or
sends free text.

No current statistics are built from memory. Historical or factual links point
to source pages whose titles were read with `curl`; the 12 entries in
[`source-checks.json`](../englisch-gymnasium-11/source-checks.json) include the
curriculum, government and institution pages, Full Fact, Cambridge Dictionary,
the British Library and the BBC BLM explainer. A page-title challenge or
unreadable response is not linked.

## Legacy cell: proposal only

The byte-exact legacy fixture is
`de-by-gymnasium-11-englisch-shakespeare-dramatic-conventions-global-challenges`
from zam-os/zam commit
`0dd65c8f58b7ece3edcf6aff1d5eced099b74e6c`. Its SHA-256 is
`625d1c6d7306d8e6972b8488e130ad90fe9e2cefbe73507e4c2c9c83948ba5c9`.
Thomas explicitly approved the A/B transfer on 2026-12-06 in the Copilot chat
for PR #301 with „Mapping-Freigabe erteilt! Du darfst als Admin mergen.“
The [mapping](../englisch-gymnasium-11/replaces-de-by.json) is therefore
`approved`; `cell.json` declares exactly two `replaces` and no `retired_items`.
`scripts/validate-migration.mjs` checks moved histories, idempotence and
collision rollback with disposable zam-core libraries.

| Item | Category | Approved decision |
| --- | :---: | --- |
| J01 | C | `keep-active`: soliloquy and Shakespearean conventions are not a complete topic in the current E11 plan. |
| J02 | C | `keep-active`: the Shakespeare/Globe/blank-verse/tragic-hero composite has no single curricular successor and must not be split. |
| J03 | A | `replace`: the successor `e11-postcolonial-hybridity-check` keeps the same Cultural Hybridity/Third Space retrieval, answer and binary contrast. |
| J04 | B | `replace`: the whole Empire, decolonisation, Commonwealth, writing back, Adichie, Windrush, diaspora and hybridity prompt, concept and sample solution remain on one card, `e11-postcolonial-hybridity-composite`. |

No neighbouring-grade item is adopted. The Grade 10 package already holds a
separate approved B composite that mentions Black Lives Matter; claiming that
history again would be ambiguous. J01 and J02 remain active, while J03 and J04
move intact to their two approved successors.

[e10]: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/englisch
[e11]: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/englisch
