# Quellen- und Bestandsdokumentation: `meister-klarheit-ordnung` (Vollausbau Stufen 1–3)

Dokumentation nach [`AGENTS.md`](../AGENTS.md) (§ 1, § 3, § 7) und [`docs/erwachsenen-lernpfade.md`](erwachsenen-lernpfade.md) (§ 3.2) für den Vollausbau Variante B (`LB 1` bis `LB 6`, 22 Lektionen, 8 Hauptlabore, 88 ZAM-Karten).

## 1. Geprüfte klickbare Primärquellen in der App (`src/curriculum/sources.ts` & `coverage.json`)

Alle **43** in der App verlinkten Quellen wurden am **2026-12-20** bzw. **2026-12-21** per `curl -sL -A "Mozilla/5.0"` / `fetch` geöffnet und auf **HTTP 200** sowie den tatsächlichen HTML-`<title>` bzw. verifizierten PDF-Download geprüft (keine 403-Seiten, keine Startseiten-Redirects). Hinweis zu PMC-Links (`mcmains-kastner-2011`, `gardner-lally-2012`, `callewaert-2014`, `allen-2016`, `cardinale-2017`): `pmc.ncbi.nlm.nih.gov` liefert bei automatisierten oder gehäuften `curl`-Abrufen teils eine temporäre Browser-/reCAPTCHA-Prüfseite (ebenfalls HTTP 200); die exakten Artikel-Titel und Volltexte wurden jeweils bei ungedrosseltem Zugriff bzw. über PubMed/DOI-Metadaten abgeglichen.

| ID | URL | HTTP | Geprüfter Seitentitel / Dateityp | Einsatz in Lektionen |
| --- | --- | --- | --- | --- |
| `mcmains-kastner-2011` | https://pmc.ncbi.nlm.nih.gov/articles/PMC3072218/ | 200 | Interactions of Top-Down and Bottom-Up Mechanisms in Human Visual Cortex - PMC | `visuelle-ruhe`, `entruempeln-zufluss`, `garderoben-workflow`, `zonen-kueche-familie` |
| `hagger-2016` | https://kops.uni-konstanz.de/handle/123456789/38961 | 200 | A Multilab Preregistered Replication of the Ego-Depletion Effect | `visuelle-ruhe` |
| `gollwitzer-sheeran-2006` | https://kops.uni-konstanz.de/handle/123456789/10973 | 200 | Implementation intentions and goal achievement : a meta-analysis of effects and processes | `tagesreset-notfall` |
| `sheeran-2025` | https://kops.uni-konstanz.de/handle/123456789/69905 | 200 | The when and how of planning : Meta-analysis of the scope and components of implementation intentions in 642 tests | `tagesreset-notfall` |
| `gardner-lally-2012` | https://pmc.ncbi.nlm.nih.gov/articles/PMC3505409/ | 200 | Making health habitual: the psychology of ‘habit-formation’ and general practice - PMC | `fluss-und-wip`, `tagesreset-notfall`, `wochen-quartals-rhythmus` |
| `uba-reinigung` | https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/haushalt-wohnen/reinigung-im-haushalt | 200 | Weniger ist mehr: umweltfreundlich reinigen \| Umweltbundesamt | `fluss-und-wip`, `sinner-ph-reiniger`, `chemie-sicherheit`, `gezielte-hygiene` |
| `uba-lueften` | https://www.umweltbundesamt.de/themen/gesundheit/umwelteinfluesse-auf-den-menschen/schimmel/wie-luefte-ich-richtig-tipps-tricks-zur | 200 | Wie lüfte ich richtig? – Tipps und Tricks zur Schimmelvermeidung \| Umweltbundesamt | `raumklima-schimmel` |
| `uba-schimmel-pdf` | https://www.umweltbundesamt.de/system/files/medien/4031/publikationen/240513_uba_fb_schimmelleitfaden_0.pdf | 200 | PDF (8619 KB, UBA Schimmelleitfaden 2024) | `raumklima-schimmel` |
| `who-dampness` | https://www.who.int/publications/i/item/9789289041683 | 200 | WHO guidelines for indoor air quality : dampness and mould | `raumklima-schimmel` |
| `allen-2016` | https://pmc.ncbi.nlm.nih.gov/articles/PMC4892924/ | 200 | Associations of Cognitive Function Scores with Carbon Dioxide, Ventilation, and Volatile Organic Compound Exposures in Office Workers - PMC | `raumklima-schimmel` |
| `uba-inhaltsstoffe` | https://www.umweltbundesamt.de/themen/chemikalien/wasch-reinigungsmittel/inhaltsstoffe | 200 | Inhaltsstoffe \| Umweltbundesamt | `sinner-ph-reiniger`, `chemie-sicherheit` |
| `bfr-vergiftung` | https://www.bfr.bund.de/cm/350/risiko-vergiftungsunfaelle-bei-kindern.pdf | 200 | PDF (1365 KB, BfR 2017: Risiko Vergiftungsunfälle bei Kindern) | `chemie-sicherheit`, `zonen-kueche-familie` |
| `bfr-kuehlen` | https://www.bfr.bund.de/fragen-und-antworten/thema/korrektes-kuehlen-von-lebensmitteln-im-privathaushalt/ | 200 | Korrektes Kühlen von Lebensmitteln im Privathaushalt - BfR | `zonen-kueche-familie` |
| `bfr-lebensmittel` | https://www.bfr.bund.de/cm/350/verbrauchertipps_schutz_vor_lebensmittelinfektionen_im_privathaushalt.pdf | 200 | PDF (369 KB, BfR 2020: Schutz vor Lebensmittelinfektionen im Privathaushalt) | `gezielte-hygiene`, `zonen-kueche-familie` |
| `cardinale-2017` | https://pmc.ncbi.nlm.nih.gov/articles/PMC5517580/ | 200 | Microbiome analysis and confocal microscopy of used kitchen sponges reveal massive colonization by Acinetobacter, Moraxella and Chryseobacterium species - PMC | `gezielte-hygiene` |
| `apa-hoarding` | https://www.psychiatry.org/patients-families/hoarding-disorder/what-is-hoarding-disorder | 200 | Psychiatry.org - What is Hoarding Disorder? | `entruempeln-zufluss` |
| `callewaert-2014` | https://pmc.ncbi.nlm.nih.gov/articles/PMC4249026/ | 200 | Microbial Odor Profile of Polyester and Cotton Clothes after a Fitness Session - PMC | `faserkunde-alltag` |
| `laitala-2018` | https://www.mdpi.com/2071-1050/10/7/2524 | 200 | Does Use Matter? Comparison of Environmental Impacts of Clothing Based on Fiber Type | `faserkunde-alltag`, `sortieren-temperatur-maschine`, `mechanik-trocknen-lagern`, `garderoben-workflow` |
| `din-iso3758` | https://doi.org/10.31030/3516077 | 200 | DIN EN ISO 3758 - 2024-04 - DIN Media | `pflegeetikett-iso-3758`, `flecken-triage`, `mechanik-trocknen-lagern` |
| `ginetex-de` | https://ginetex.de/pflegekennzeichnung/pflegesymbole/ | 200 | Pflegesymbole - GINETEX GERMANY | `pflegeetikett-iso-3758`, `flecken-triage`, `mechanik-trocknen-lagern` |
| `uba-waschen` | https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/haushalt-wohnen/waesche-waschen-waschmittel | 200 | Klimabewusstes Wäschewaschen entlastet die Umwelt und spart Kosten \| Umweltbundesamt | `faserkunde-alltag`, `pflegeetikett-iso-3758`, `waschmittel-dosierung`, `sortieren-temperatur-maschine`, `flecken-triage`, `wochen-quartals-rhythmus` |
| `warentest-fein` | https://www.test.de/Feinwaschmittel-im-Test-4494903-4494880/ | 200 | Wäsche waschen: Was, wie, womit – ein Ratgeber \| Stiftung Warentest (Stand 26. Juni 2024) | `waschmittel-dosierung` |
| `forum-waschen` | https://www.forum-waschen.de/ | 200 | Home - Forum Waschen | `waschmittel-dosierung`, `flecken-triage` |
| `bzga-hygiene` | https://www.infektionsschutz.de/hygienetipps/haushaltshygiene/ | 200 | Haushaltshygiene | `waschmittel-dosierung`, `sortieren-temperatur-maschine`, `gezielte-hygiene`, `wochen-quartals-rhythmus` |
| `napper-thompson-2016` | https://pearl.plymouth.ac.uk/bms-research/1144 | 200 | "Release of synthetic microplastic plastic fibres from domestic washing" by Imogen E. Napper and Richard C. Thompson | `sortieren-temperatur-maschine` |
| `uba-motten` | https://www.umweltbundesamt.de/kleidermotte | 200 | Kleidermotten \| Umweltbundesamt | `mechanik-trocknen-lagern`, `garderoben-workflow`, `wochen-quartals-rhythmus` |
| `ustg-14b` | https://www.gesetze-im-internet.de/ustg_1980/__14b.html | 200 | § 14b UStG - Einzelnorm | `aufbewahrungsfristen` |
| `bgb-195` | https://www.gesetze-im-internet.de/bgb/__195.html | 200 | § 195 BGB - Einzelnorm | `aufbewahrungsfristen` |
| `bgb-199` | https://www.gesetze-im-internet.de/bgb/__199.html | 200 | § 199 BGB - Einzelnorm | `aufbewahrungsfristen` |
| `bgb-438` | https://www.gesetze-im-internet.de/bgb/__438.html | 200 | § 438 BGB - Einzelnorm | `aufbewahrungsfristen` |
| `bgb-634a` | https://www.gesetze-im-internet.de/bgb/__634a.html | 200 | § 634a BGB - Einzelnorm | `aufbewahrungsfristen` |
| `bmf-erechnung` | https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html | 200 | Bundesfinanzministerium - Fragen und Antworten zur Einführung der obligatorischen (verpflichtenden) E-Rechnung zum 1. Januar 2025 | `aufbewahrungsfristen` |
| `vz-aufbewahrung` | https://www.verbraucherzentrale.de/wissen/digitale-welt/datenschutz/aufbewahrungspflichten-welche-unterlagen-muss-ich-wie-lange-behalten-84296 | 200 | Aufbewahrungspflichten: Welche Unterlagen muss ich wie lange behalten? \| Verbraucherzentrale.de | `post-und-open-loops`, `aufbewahrungsfristen` |
| `bbk-nina` | https://www.bbk.bund.de/DE/Warnung-Vorsorge/Warn-App-NINA/Funktion-Inhalt/funktion-inhalt_node.html | 200 | NINA Funktionen und Inhalte - BBK | `digitale-ruhe-triage` |
| `bsi-backup` | https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Cyber-Sicherheitsempfehlungen/Daten-sichern-verschluesseln-und-loeschen/Datensicherung-und-Datenverlust/datensicherung-und-datenverlust_node.html | 200 | BSI - Datensicherung und Datenverlust | `digitale-resilienz`, `wochen-quartals-rhythmus` |
| `bsi-backup-praxis` | https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Cyber-Sicherheitsempfehlungen/Daten-sichern-verschluesseln-und-loeschen/Datensicherung-und-Datenverlust/Datensicherung-wie-geht-das/datensicherung-wie-geht-das_node.html | 200 | BSI - Datensicherung - wie geht das? | `digitale-resilienz`, `wochen-quartals-rhythmus` |
| `bsi-passwoerter` | https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Cyber-Sicherheitsempfehlungen/Accountschutz/Sichere-Passwoerter-erstellen/sichere-passwoerter-erstellen_node.html | 200 | BSI - Sichere Passwörter erstellen | `digitale-resilienz` |
| `bsi-2fa-bewertung` | https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Cyber-Sicherheitsempfehlungen/Accountschutz/Zwei-Faktor-Authentisierung/Bewertung-2FA-Verfahren/bewertung-2fa-verfahren_node.html | 200 | BSI - Vergleich gängiger Verfahren der 2FA | `digitale-resilienz` |
| `bsi-passkeys` | https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Cyber-Sicherheitsempfehlungen/Accountschutz/Passkeys/passkeys-anmelden-ohne-passwort_node.html | 200 | BSI - Passkeys - anmelden ohne Passwort | `digitale-resilienz` |
| `bsi-200-4-pdf` | https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Grundschutz/Hilfsmittel/Standard200_4_BCM/Standard_200-4_Vorschlaege_zu_BC_Strategien.pdf?__blob=publicationFile&v=5 | 200 | PDF (703 KB, BSI 2023: Hilfsmittel zu BSI-Standard 200-4 BCM) | `digitale-resilienz` |
| `bzfe-haltbarkeit` | https://www.bzfe.de/kueche-und-alltag/kochen/haltbarkeit-von-lebensmitteln | 200 | Haltbarkeit von Lebensmitteln \| Bundeszentrum für Ernährung (BZfE) | `zonen-kueche-familie` |
| `uba-lebensmittel` | https://www.umweltbundesamt.de/themen/abfall-ressourcen/abfallwirtschaft/abfallvermeidung/lebensmittelabfaelle | 200 | Lebensmittelabfälle \| Umweltbundesamt | `zonen-kueche-familie` |
| `destatis-zve` | https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Einkommen-Konsum-Lebensbedingungen/Zeitverwendung/Tabellen/erwerbsarbeit-unbezahlte-arbeit-geschlecht-zve.html | 200 | Zeitverwendungserhebung (ZVE) 2022 - Statistisches Bundesamt | `mental-load-sichtbar` |

## 2. Weitere im Lektionstext zitierte Facharbeiten (CrossRef/OpenAlex geprüft, nicht als 403-Link in der App)

Die folgenden Standardwerke werden im Lektionstext namentlich zitiert und sind im Konzeptdokument ([`docs/plans/2026-12-20-meister-klarheit-ordnung-konzept.md`](plans/2026-12-20-meister-klarheit-ordnung-konzept.md), § 7.1–7.2) über CrossRef/OpenAlex bzw. bibliografisch verifiziert. Ihre Verlagsseiten liefern gegenüber Skript-Abrufen HTTP 403/Bot-Sperren oder existieren nur als historische Print-Monografie und werden daher gemäß `AGENTS.md` § 3 nicht direkt als Weblink in der App verlinkt:

- **Little, J. D. C. (1961):** *A Proof for the Queuing Formula: L = λ W*. Operations Research, 9(3), 383–387 (`10.1287/opre.9.3.383`).
- **Saxbe, D. E., & Repetti, R. (2010):** *No Place Like Home: Home Tours Correlate With Daily Patterns of Mood and Cortisol*. PSPB, 36(1), 71–81 (`10.1177/0146167209352864`).
- **Roster, C. A., Ferrari, J. R., & Jurkat, M. P. (2016):** *The dark side of home: Assessing possession ‘clutter’ on subjective well-being*. J. Environ. Psychol., 46, 32–41 (`10.1016/j.jenvp.2016.03.003`).
- **Risko, E. F., & Gilbert, S. J. (2016):** *Cognitive Offloading*. Trends in Cognitive Sciences, 20(9), 676–688 (`10.1016/j.tics.2016.07.002`).
- **Wood, W., & Rünger, D. (2016):** *Psychology of Habit*. Annual Review of Psychology, 67(1), 289–314 (`10.1146/annurev-psych-122414-033417`).
- **Friese, M., et al. (2019):** *Is Ego Depletion Real? An Analysis of Arguments*. PSPR, 23(2), 107–131 (`10.1177/1088868318762183`).
- **Lally, P., et al. (2010):** *How are habits formed: Modelling habit formation in the real world*. EJSP, 40(6), 998–1009 (`10.1002/ejsp.674`; in der App über Gardner, Lally & Wardle 2012 auf PMC verlinkt).
- **Arkes, H. R., & Blumer, C. (1985):** *The psychology of sunk cost*. OBHDP, 35(1), 124–140 (`10.1016/0749-5978(85)90049-4`).
- **Sinner, H. (1960):** *Ueber das Waschen mit Haushaltwaschmaschinen*. Hamburg: Haus und Heim-Verlag (historische Print-Monografie).
- **Fisk, W. J., Lei-Gomez, Q., & Mendell, M. J. (2007):** *Meta-analyses of the associations of respiratory health effects with dampness and mold in homes*. Indoor Air, 17(4), 284–296 (`10.1111/j.1600-0668.2007.00475.x`).
- **Du, B., Tandoc, M. C., Mack, M. L., & Siegel, J. A. (2020):** *Indoor CO₂ concentrations and cognitive function: A critical review*. Indoor Air, 30(6), 1067–1082 (`10.1111/ina.12706`).
- **Bloomfield, S. F. (2003) & Bloomfield et al. (2016):** *Home hygiene: a risk approach* (`10.1078/1438-4639-00193`) und *Time to abandon the hygiene hypothesis… and the role of targeted hygiene* (`10.1177/1757913916650225`).
- **Laitala, K., Boks, C., & Klepp, I. G. (2011):** *Potential for environmental improvements in laundering*. IJCS, 35(2), 254–264 (`10.1111/j.1470-6431.2010.00968.x`; in der App flankiert durch Laitala, Klepp & Henry 2018, Open Access).
- **Chernev, A., Böckenholt, U., & Goodman, J. (2015):** *Choice overload: A conceptual review and meta-analysis*. J. Consum. Psychol., 25(2), 333–358 (`10.1016/j.jcps.2014.08.002`).
- **Mani, A., Mullainathan, S., Shafir, E., & Zhao, J. (2013):** *Poverty Impedes Cognitive Function*. Science, 341(6149), 976–980 (`10.1126/science.1238041`).
- **Lusardi, A., & Mitchell, O. S. (2014):** *The Economic Importance of Financial Literacy: Theory and Evidence*. J. Econ. Lit., 52(1), 5–44 (`10.1257/jel.52.1.5`).
- **Heylighen, F., & Vidal, C. (2008):** *Getting Things Done: The Science behind Stress-Free Productivity*. Long Range Planning, 41(6), 585–605 (`10.1016/j.lrp.2008.09.004`).
- **Mark, G., Gudith, D., & Klocke, U. (2008):** *The cost of interrupted work: More speed and stress*. CHI '08, 107–110 (`10.1145/1357054.1357072`).
- **Kushlev, K., Proulx, J., & Dunn, E. W. (2016):** *“Silence Your Phones”: Smartphone Notifications Increase Inattention and Hyperactivity Symptoms*. CHI '16, 1011–1020 (`10.1145/2858036.2858359`).
- **Parry, D. A. (2024):** *Does the Mere Presence of a Smartphone Impact Cognitive Performance? A Meta-Analysis of the “Brain Drain Effect”*. Media Psychology, 27(5), 737–762 (`10.1080/15213269.2023.2286647`).
- **Daminger, A. (2019):** *The Cognitive Dimension of Household Labor*. American Sociological Review, 84(4), 609–633 (`10.1177/0003122419859007`).
- **Aviv, E., Waizman, Y., Kim, E., Liu, J., & Rodsky, E. (2025):** *Cognitive household labor: gender disparities and consequences for maternal mental health and wellbeing*. Arch. Womens Ment. Health, 28(1), 5–14 (`10.1007/s00737-024-01490-w`).
- **Perry-Jenkins, M., & Gerstel, N. (2020):** *Work and Family in the Second Decade of the 21st Century*. J. Marriage Fam., 82(1), 420–453 (`10.1111/jomf.12636`).
- **Dai, H., Milkman, K. L., & Riis, J. (2014):** *The Fresh Start Effect: Temporal Landmarks Motivate Aspirational Behavior*. Management Science, 60(10), 2563–2582 (`10.1287/mnsc.2014.1901`).

## 3. Abgleich bestehender ZAM-Zellen (`de-by`) & Stabilität der veröffentlichten IDs

- In ZAM bestehen keine `de-by`-Schulzellen zu Wohnraumordnung, Raumklima/Haushalts-Rückstandschemie, Pflegekennzeichnung nach DIN EN ISO 3758, deutschen privaten Aufbewahrungsfristen oder Mental Load (`replaces` und `retired_items` entfallen).
- Beim Vollausbau auf Stufe 3 (`version: "2026.12.3"`, Paketversion `0.2`) bleiben sämtliche **15 veröffentlichten Lektions-IDs** sowie sämtliche **15 Atome und 60 Karten (75 ULIDs)** aus den Stufen 1 und 2 unverändert bestehen; neu hinzu kommen 7 Atome und 28 Karten mit 35 unabhängig kryptografisch gezogenen ULIDs (gesamt 22 Atome, 88 Karten, 110 eindeutige ULIDs).
