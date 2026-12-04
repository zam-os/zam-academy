# Grade 9 Mittelschule Informatics coverage and legacy inventory

Both Fachlehrpläne were fetched live from LehrplanPLUS Bayern on 2026-12-03.
Neither page specifies hours for the three Lernbereiche. The fixtures in
`informatik-mittelschule-9/tests/fixtures/` compress the downloaded HTML.
The SHA-256 digests are for the decompressed bytes.

| Track | Snapshot | SHA-256 |
| --- | --- | --- |
| [Informatik R9](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/informatik/regelklasse) | `curriculum-r.html.gz` | `ecd2859f3d79087c2fe7b3f21279961c4be78919c5d9ed5051acef0d8a7ee8ac` |
| [Informatik M9](https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/informatik/mittlere-reife-klasse) | `curriculum-m.html.gz` | `b08beb24a58fd394fe86ae4704117bf3481a2cd8849e00abfc0d1e0cfdf24f0f` |

The [coverage matrix](../informatik-mittelschule-9/coverage.json) records the
verbatim wording and evidence for each lesson. Run
`node informatik-mittelschule-9/scripts/check-curriculum.mjs` from the
repository root to verify all 14 competence expectations (7 R9, 7 M9) and all
14 content bullets (7 R9, 7 M9) in order. The package's `npm test` runs this
check automatically.

## Shared learning path, R9/M9 differences and grade progression

- **LB 1 · Digitaler Informationsaustausch** builds on Grade 8 data protection
  and digital information systems by introducing the technical structure of
  local networks (`Switch`, `Accesspoint`, `Router`), IPv4 addressing
  explicitly **without subnets** (`IP‑Adresse (ohne Subnetz)`), a LAN-to-Internet
  simulation uncovering apparent anonymity (`vermeintliche Anonymität`), and
  the complete process from URL entry via DNS name resolution to
  HTTP-Request/HTTP-Response and HTTPS (encryption and server authentication).
- **LB 2 · Datenverarbeitung** builds on Grade 8 spreadsheet basics (cells,
  rows, columns, relative/absolute references, basic arithmetic) and practises
  predefined functions (`SUMME`, `PRODUKT`, `QUOTIENT`, `RUNDEN`, `WURZEL`,
  `WENN`) across percentages, relative frequencies and geometry, plus
  proportionally scaled chart types. M9 explicitly adds **Liniendiagramm** to
  the R9 set (`Säulen-`, `Balken-`, `Streifen-`, `Kreisdiagramm`); the chart
  lesson and live chart workshop cover all five types.
- **LB 3 · Programmieren** deepens Grade 8 object manipulation, algorithmic
  structures (sequence, branch, loop, nesting) and variables (identifiers,
  data types, assignment), adding structured I/O applications (EVA principle),
  decomposition into reusable **Teilmethoden**, and systematic testing and
  optimisation of a mini-game. Relational databases, ER diagrams, forms and
  SQL queries belong to **Informatik M10** and are deliberately omitted here.

Four competence expectations and one content bullet differ between R9 and M9:

- **LB 1.1**: R9 represents local networks with guidance (*angeleitet*); M9
  does so independently.
- **LB 1.3**: R9 describes URL-to-web-page processes with guidance; M9 largely
  independently (*weitgehend selbständig*).
- **LB 2.1**: R9 applies predefined spreadsheet functions with guidance; M9
  largely independently.
- **LB 2 Content 2**: M9 adds *Liniendiagramm* to *Säulen-*, *Balken-*,
  *Streifen-* und *Kreisdiagramm*.
- **LB 3.2**: R9 implements I/O applications with submethods largely
  independently (*weitgehend selbständig*); M9 independently (*selbständig*).

The app addresses this progression via **Level 1 (geführt)** with hints and
step scaffolds and **Level 2 (Transfer)** without preset hints. Competences
that also involve full desktop spreadsheet software (LB 2.1, LB 2.2) or an
open-ended project implemented from scratch in a desktop IDE (LB 3.2) are
marked `"status": "supported"` in `coverage.json`, noting what remains in class.

### Didactic framing and ZAM cell conventions

- **Small didactic framing beyond verbatim keywords:** The lessons use the
  standard school framing **EVA-Prinzip** (*Eingabe → Verarbeitung → Ausgabe*)
  to structure I/O applications and **Punktnotation** (`drohne.sammle()`) to
  denote object method calls; both stay compact and serve the curriculum's
  *Ein- und Ausgabe* and *objektorientierte Arbeitsweise*.
- **Shared R9/M9 cards in `ms9-diagramme-waehlen`:** Because ZAM binds tracks at
  the atom level rather than per individual card, all three cards of the shared
  R/M atom `ms9-diagramme-waehlen` test the common R9/M9 core (pie/bar/column
  charts, 0-baseline, 25 % = 90°). The M9-only *Liniendiagramm* remains fully
  covered and marked `(M9)` in the lesson, explorer diagram, live chart
  workshop and exercises without pushing M9-only recall cards into R9 queues.
- **Plain spreadsheet/code syntax in `cell.json`:** Following the Informatics
  sibling cells (`sql`, `algorithmen`, `datennetze`, `informatik-gymnasium-9`,
  `informatik-mittelschule-7`), typed spreadsheet formulas such as
  `=WURZEL(B2^2+C2^2)` and `=WENN(B2>=50; 0; 4,90)` are kept as plain syntax
  strings rather than TeX `question_segments`/`concept_segments`, because the
  literal spreadsheet syntax is the recall target.

## Existing ZAM histories

The ZAM inventory at
[`d1fcaaa1a391c7945f55c7808a6e68bd382706df`](https://github.com/zam-os/zam/tree/d1fcaaa1a391c7945f55c7808a6e68bd382706df)
contains no legacy `de-by` Mittelschule Informatik cells for grades 6 through
10. The [migration inventory](../informatik-mittelschule-9/replaces-de-by.json)
therefore records zero sources and zero review-history transfers
(`"status": "proposal-only"`, `"approved": null`). Whether any overlapping
Gymnasium or Realschule cells below should remain strictly with their own
school types is left as an explicit confirmation question for Thomas in the PR:

| Legacy or sibling cell | Overlap in this package |
| --- | --- |
| `de-by:gymnasium-12-informatik-rechnernetze-osi-modell-tcp-ip-routing-dns` | DNS, IP and HTTP/HTTPS at Gymnasium Q12 depth |
| `de-by:gymnasium-9-informatik-oop-klassen-vererbung-algorithmen` | Objects and algorithms at Gymnasium 9 NTG depth |
| `zam-academy:datennetze` / `zam-academy:algorithmen` | Realschule IT 2.5.1 / 2.6.1 packages |
