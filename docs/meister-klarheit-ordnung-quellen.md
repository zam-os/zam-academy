# Quellen- und Bestandsdokumentation: `meister-klarheit-ordnung` (Stufe 1)

Dokumentation nach [`AGENTS.md`](../AGENTS.md) (§ 1, § 3, § 7) und [`docs/erwachsenen-lernpfade.md`](erwachsenen-lernpfade.md) (§ 3.2) für die erste Ausbaustufe (`LB 1` und `LB 3`, 8 Lektionen, 32 ZAM-Karten).

## 1. Geprüfte klickbare Primärquellen in der App (`src/curriculum/sources.ts` & `coverage.json`)

Alle 16 in der App verlinkten Quellen wurden am **2026-12-20** per `curl -sL -A "Mozilla/5.0"` (und `fetch`) geöffnet und auf **HTTP 200** sowie den tatsächlichen HTML-`<title>` geprüft (keine 403-Seiten, keine Startseiten-Redirects).

| ID | URL | HTTP | Geprüfter Seitentitel | Einsatz in Lektionen |
| --- | --- | --- | --- | --- |
| `mcmains-kastner-2011` | https://pmc.ncbi.nlm.nih.gov/articles/PMC3072218/ | 200 | Interactions of Top-Down and Bottom-Up Mechanisms in Human Visual Cortex - PMC | `visuelle-ruhe`, `entruempeln-zufluss` |
| `hagger-2016` | https://kops.uni-konstanz.de/handle/123456789/38961 | 200 | A Multilab Preregistered Replication of the Ego-Depletion Effect | `visuelle-ruhe` |
| `gollwitzer-sheeran-2006` | https://kops.uni-konstanz.de/handle/123456789/10973 | 200 | Implementation intentions and goal achievement : a meta-analysis of effects and processes | `tagesreset-notfall` |
| `sheeran-2025` | https://kops.uni-konstanz.de/handle/123456789/69905 | 200 | The when and how of planning : Meta-analysis of the scope and components of implementation intentions in 642 tests | `tagesreset-notfall` |
| `gardner-lally-2012` | https://pmc.ncbi.nlm.nih.gov/articles/PMC3505409/ | 200 | Making health habitual: the psychology of ‘habit-formation’ and general practice - PMC | `fluss-und-wip`, `tagesreset-notfall` |
| `uba-reinigung` | https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/haushalt-wohnen/reinigung-im-haushalt | 200 | Weniger ist mehr: umweltfreundlich reinigen \| Umweltbundesamt | `fluss-und-wip` |
| `apa-hoarding` | https://www.psychiatry.org/patients-families/hoarding-disorder/what-is-hoarding-disorder | 200 | Psychiatry.org - What is Hoarding Disorder? | `entruempeln-zufluss` |
| `callewaert-2014` | https://pmc.ncbi.nlm.nih.gov/articles/PMC4249026/ | 200 | Microbial Odor Profile of Polyester and Cotton Clothes after a Fitness Session - PMC | `faserkunde-alltag` |
| `laitala-2018` | https://www.mdpi.com/2071-1050/10/7/2524 | 200 | Does Use Matter? Comparison of Environmental Impacts of Clothing Based on Fiber Type | `faserkunde-alltag`, `sortieren-temperatur-maschine` |
| `din-iso3758` | https://doi.org/10.31030/3516077 | 200 | DIN EN ISO 3758 - 2024-04 - DIN Media | `pflegeetikett-iso-3758` |
| `ginetex-de` | https://ginetex.de/pflegekennzeichnung/pflegesymbole/ | 200 | Pflegesymbole - GINETEX GERMANY | `pflegeetikett-iso-3758` |
| `uba-waschen` | https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/haushalt-wohnen/waesche-waschen-waschmittel | 200 | Klimabewusstes Wäschewaschen entlastet die Umwelt und spart Kosten \| Umweltbundesamt | `faserkunde-alltag`, `pflegeetikett-iso-3758`, `waschmittel-dosierung`, `sortieren-temperatur-maschine` |
| `warentest-fein` | https://www.test.de/Feinwaschmittel-im-Test-4494903-4494880/ | 200 | Wäsche waschen: Was, wie, womit – ein Ratgeber \| Stiftung Warentest (Stand 26.06.2024) | `waschmittel-dosierung` |
| `forum-waschen` | https://www.forum-waschen.de/ | 200 | Home - Forum Waschen | `waschmittel-dosierung` |
| `bzga-hygiene` | https://www.infektionsschutz.de/hygienetipps/haushaltshygiene/ | 200 | Haushaltshygiene | `waschmittel-dosierung`, `sortieren-temperatur-maschine` |
| `napper-thompson-2016` | https://pearl.plymouth.ac.uk/bms-research/1144 | 200 | "Release of synthetic microplastic plastic fibres from domestic washing" by Imogen E. Napper and Richard C. Thompson | `sortieren-temperatur-maschine` |

## 2. Weitere im Lektionstext zitierte Facharbeiten (CrossRef/OpenAlex geprüft, nicht als 403-Link in der App)

Die folgenden Standardwerke werden im Lektionstext namentlich zitiert und sind im Konzeptdokument ([`docs/plans/2026-12-20-meister-klarheit-ordnung-konzept.md`](plans/2026-12-20-meister-klarheit-ordnung-konzept.md), § 7.1) über CrossRef/OpenAlex verifiziert. Ihre Verlagsseiten liefern gegenüber Skript-Abrufen HTTP 403/Bot-Sperren und werden daher gemäß `AGENTS.md` § 3 nicht direkt als Weblink in der App verlinkt:

- **Little, J. D. C. (1961):** *A Proof for the Queuing Formula: L = λ W*. Operations Research, 9(3), 383–387 (`10.1287/opre.9.3.383`).
- **Saxbe, D. E., & Repetti, R. (2010):** *No Place Like Home: Home Tours Correlate With Daily Patterns of Mood and Cortisol*. PSPB, 36(1), 71–81 (`10.1177/0146167209352864`).
- **Roster, C. A., Ferrari, J. R., & Jurkat, M. P. (2016):** *The dark side of home: Assessing possession ‘clutter’ on subjective well-being*. J. Environ. Psychol., 46, 32–41 (`10.1016/j.jenvp.2016.03.003`).
- **Risko, E. F., & Gilbert, S. J. (2016):** *Cognitive Offloading*. Trends in Cognitive Sciences, 20(9), 676–688 (`10.1016/j.tics.2016.07.002`).
- **Wood, W., & Rünger, D. (2016):** *Psychology of Habit*. Annual Review of Psychology, 67(1), 289–314 (`10.1146/annurev-psych-122414-033417`).
- **Friese, M., et al. (2019):** *Is Ego Depletion Real? An Analysis of Arguments*. PSPR, 23(2), 107–131 (`10.1177/1088868318762183`).
- **Lally, P., et al. (2010):** *How are habits formed: Modelling habit formation in the real world*. EJSP, 40(6), 998–1009 (`10.1002/ejsp.674`; in der App über den frei zugänglichen Überblicksartikel Gardner, Lally & Wardle 2012 auf PMC verlinkt).
- **Arkes, H. R., & Blumer, C. (1985):** *The psychology of sunk cost*. OBHDP, 35(1), 124–140 (`10.1016/0749-5978(85)90049-4`).
- **Laitala, K., Boks, C., & Klepp, I. G. (2011):** *Potential for environmental improvements in laundering*. IJCS, 35(2), 254–264 (`10.1111/j.1470-6431.2010.00968.x`; in der App flankiert durch Laitala, Klepp & Henry 2018, Open Access).

## 3. Abgleich bestehender ZAM-Zellen (`de-by`)

`meister-klarheit-ordnung` ist ein neuer Erwachsenen-Lernpfad im Bereich `Weltwissen › Alltag & Lebensführung`. In ZAM bestehen keine `de-by`-Schulzellen zu Wohnraumordnung, Pflegekennzeichnung nach DIN EN ISO 3758 oder Haushalts-Waschchemie. `meister-klarheit-ordnung/cell.json` deklariert daher weder `replaces` noch `retired_items`, und es ist kein `replaces-de-by.json` erforderlich.
