# Quellen- und Bestandsdokumentation: `gesunde-ernaehrung` (Stufe 2 · LB 1–LB 4)

Dokumentation nach [`AGENTS.md`](../AGENTS.md) (§ 1, § 3, § 6, § 7) und [`docs/erwachsenen-lernpfade.md`](erwachsenen-lernpfade.md) (§ 3.2) für **Stufe 2** der abgestimmten Variante B (`LB 1` bis `LB 4`, 15 Kernlektionen, 6 Hauptlabore, 60 ZAM-Karten).

## 1. Geprüfte klickbare Primärquellen in der App (`src/curriculum/sources.ts` & `coverage.json`)

Alle **52** in der App verlinkten Quellen (31 aus Stufe 1 + 21 für LB 2 und LB 4 inkl. DAAB-Anaphylaxie-Notfallplan, DZG-Zöliakie-Diagnostik, BfR-PI 27/2023 Vitamin D, BfR FAQ Eisen, DGE FAQ Eisen, DGE Intervallfasten und BZfE Hülsenfrüchte) wurden am **2026-12-21** live per `curl -sSL -A "Mozilla/5.0"` geöffnet und auf **direktes HTTP 200 (0 Redirects)** sowie den tatsächlichen HTML-`<title>` bzw. PDF-Download geprüft:

| ID | URL | HTTP | Geprüfter Seitentitel / Dateityp | Einsatz in Lektionen |
| --- | --- | --- | --- | --- |
| `dge-empfehlungen` | https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-empfehlungen/ | 200 | Gut essen und trinken – die DGE-Empfehlungen \| DGE | `upf-verarbeitungsgrad`, `alltagsteller-makros`, `kostformen-vegan-trends`, `budget-naehrstoffdichte`, `einkaufs-umgebungsdesign`, `basisvorrat-komponenten`, `feierabend-low-energy`, `naehrstoffschonung-acrylamid` |
| `dge-kreis` | https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-ernaehrungskreis/ | 200 | DGE-Ernährungskreis \| DGE | `energie-saettigung-alltag`, `upf-verarbeitungsgrad`, `basisvorrat-komponenten` |
| `dge-ballaststoffe` | https://www.dge.de/gesunde-ernaehrung/faq/ausgewaehlte-fragen-und-antworten-zu-ballaststoffen/ | 200 | FAQ Ballaststoffe \| DGE | `energie-saettigung-alltag`, `alltagsteller-makros`, `kostformen-vegan-trends` |
| `dge-wasser` | https://www.dge.de/wissenschaft/referenzwerte/wasser/ | 200 | Wasser \| DGE | `trinken-koffein-alkohol` |
| `dge-alkohol` | https://www.dge.de/gesunde-ernaehrung/faq/alkohol/ | 200 | FAQ Alkohol \| DGE | `trinken-koffein-alkohol` |
| `dge-speisesalz` | https://www.dge.de/gesunde-ernaehrung/faq/speisesalz/ | 200 | FAQ Speisesalz \| DGE | `alltagsteller-makros`, `mikronaehrstoffe-alltag` |
| `dge-natrium` | https://www.dge.de/wissenschaft/referenzwerte/natrium/ | 200 | Natrium \| DGE | `alltagsteller-makros` |
| `dge-vegan` | https://www.dge.de/gesunde-ernaehrung/faq/faqs-vegane-ernaehrung/ | 200 | FAQ zur veganen Ernährung \| DGE | `alltagsteller-makros`, `kostformen-vegan-trends` |
| `dge-beratung` | https://www.dge.de/ernaehrungsberatung/ | 200 | Suche Ernährungsberater*in \| DGE | `energie-saettigung-alltag`, `kostformen-vegan-trends`, `grenzen-essstoerungen-allergien` |
| `bzfe-pyramide` | https://www.bzfe.de/essen-und-gesundheit/ernaehrungspyramide | 200 | Die Ernährungspyramide \| Bundeszentrum für Ernährung (BZfE) | `energie-saettigung-alltag`, `budget-naehrstoffdichte`, `einkaufs-umgebungsdesign`, `feierabend-low-energy` |
| `bzfe-nutriscore` | https://www.bzfe.de/kueche-und-alltag/einkaufen/nutri-score | 200 | Nutri-Score \| Bundeszentrum für Ernährung (BZfE) | `naehrwerttabelle-nutriscore` |
| `who-healthy-diet` | https://www.who.int/news-room/fact-sheets/detail/healthy-diet | 200 | Healthy diet | `energie-saettigung-alltag`, `upf-verarbeitungsgrad` |
| `who-sugars` | https://www.who.int/publications/i/item/9789241549028 | 200 | Guideline: sugars intake for adults and children | `trinken-koffein-alkohol` |
| `who-nss` | https://www.who.int/publications/i/item/9789240073616 | 200 | Use of non-sugar sweeteners: WHO guideline | `trinken-koffein-alkohol` |
| `who-sodium` | https://www.who.int/news-room/fact-sheets/detail/sodium-reduction | 200 | Sodium reduction | `alltagsteller-makros` |
| `gil-koffein` | https://www.gesund-ins-leben.de/fuer-fachkreise/familien-vor-und-in-der-schwangerschaft/handlungsempfehlungen/weitere-gesundheitsaspekte/koffein-in-der-schwangerschaft/ | 200 | Koffein in der Schwangerschaft- Netzwerk Gesund ins Leben | `trinken-koffein-alkohol` |
| `gil-alkohol` | https://www.gesund-ins-leben.de/fuer-fachkreise/familien-vor-und-in-der-schwangerschaft/handlungsempfehlungen/weitere-gesundheitsaspekte/alkohol-vor-und-in-der-schwangerschaft/ | 200 | Alkohol vor und in der Schwangerschaft- Netzwerk Gesund ins Leben | `trinken-koffein-alkohol` |
| `gil-kleinkind` | https://www.gesund-ins-leben.de/fuer-fachkreise/ernaehrung-und-bewegung-fuer-kleinkinder/handlungsempfehlungen/ernaehrung/ernaehrungsweise/ | 200 | Ernährungsweise- Netzwerk Gesund ins Leben | `alltagsteller-makros` |
| `bfr-nuesse` | https://www.bfr.bund.de/presseinformation/erstickungsgefahr-von-kleinkindern-durch-nuesse/ | 200 | Erstickungsgefahr von Kleinkindern durch Nüsse - BfR | `alltagsteller-makros` |
| `bfr-kraeutertee` | https://www.bfr.bund.de/presseinformation/kraeutertees-unbedingt-mit-kochendem-wasser-aufgiessen/ | 200 | Kräutertees unbedingt mit kochendem Wasser aufgießen - BfR | `naehrwerttabelle-nutriscore` |
| `bioeg-essstoerungen` | https://essstoerungen.bioeg.de/ | 200 | Essstörungen Startseite: BIÖG Essstörungen | `energie-saettigung-alltag`, `grenzen-essstoerungen-allergien`, `zutatenliste-lmiv` |
| `sgb5-43` | https://www.gesetze-im-internet.de/sgb_5/__43.html | 200 | § 43 SGB 5 - Einzelnorm | `energie-saettigung-alltag`, `grenzen-essstoerungen-allergien`, `zutatenliste-lmiv` |
| `bmleh-health-claims` | https://www.bmleh.de/DE/themen/ernaehrung/lebensmittel-kennzeichnung/pflichtangaben/naehrwertinformationen-health-claims.html | 200 | BMLEH - Pflichtangaben - Nährwert- und gesundheitsbezogene Angaben bei Lebensmitteln – die Health Claims-Verordnung | `zutatenliste-lmiv`, `naehrwerttabelle-nutriscore` |
| `bmleh-allergene` | https://www.bmleh.de/DE/themen/ernaehrung/lebensmittel-kennzeichnung/pflichtangaben/allergenkennzeichnung.html | 200 | BMLEH - Pflichtangaben - Allergenkennzeichnung ist Pflicht | `grenzen-essstoerungen-allergien`, `zutatenliste-lmiv` |
| `bmleh-leitsaetze` | https://www.bmleh.de/SharedDocs/Downloads/DE/_Ernaehrung/Lebensmittel-Kennzeichnung/leitsatze-gesamt.pdf?__blob=publicationFile&v=2 | 200 | BMLEH / DLMBK: Leitsätze des Deutschen Lebensmittelbuchs gesamt (PDF) | `zutatenliste-lmiv` |
| `frsaftv-3` | https://www.gesetze-im-internet.de/frsaftv_2004/__3.html | 200 | § 3 FrSaftErfrischGetrV - Einzelnorm | `zutatenliste-lmiv` |
| `lebensmittelklarheit-zucker` | https://www.lebensmittelklarheit.de/fragen-antworten/ananas-im-eigenen-saft-ohne-zuckerzusatz | 200 | Ananas im eigenen Saft ohne Zuckerzusatz \| Lebensmittelklarheit | `zutatenliste-lmiv` |
| `vz-kinderlebensmittel` | https://www.verbraucherzentrale.de/sites/default/files/2025-03/marktcheck-kinderlebensmittel-2025.pdf | 200 | Verbraucherzentrale Baden-Württemberg e. V. (März 2025): Marktcheck Kinderlebensmittel 2025 (PDF, 2418 KB) | `zutatenliste-lmiv` |
| `lmidv-4a` | https://www.gesetze-im-internet.de/lmidv/__4a.html | 200 | § 4a LMIDV - Einzelnorm | `naehrwerttabelle-nutriscore` |
| `pangv-4` | https://www.gesetze-im-internet.de/pangv_2022/__4.html | 200 | § 4 PAngV - Einzelnorm | `budget-naehrstoffdichte`, `einkaufs-umgebungsdesign` |
| `pangv-5` | https://www.gesetze-im-internet.de/pangv_2022/__5.html | 200 | § 5 PAngV - Einzelnorm | `budget-naehrstoffdichte` |
| `dge-jod` | https://www.dge.de/gesunde-ernaehrung/faq/jod/ | 200 | FAQ Jod \| DGE | `mikronaehrstoffe-alltag` |
| `dge-vitd` | https://www.dge.de/gesunde-ernaehrung/faq/vitamin-d/ | 200 | FAQ Vitamin D \| DGE | `mikronaehrstoffe-alltag` |
| `dge-folat` | https://www.dge.de/gesunde-ernaehrung/faq/folat/ | 200 | FAQ Folat \| DGE | `mikronaehrstoffe-alltag`, `naehrstoffschonung-acrylamid` |
| `dge-eisen` | https://www.dge.de/wissenschaft/referenzwerte/eisen/ | 200 | Eisen \| DGE | `mikronaehrstoffe-alltag` |
| `dge-b12` | https://www.dge.de/gesunde-ernaehrung/faq/vitamin-b12/ | 200 | FAQ Vitamin B₁₂ \| DGE | `kostformen-vegan-trends` |
| `gil-folsaeure` | https://www.gesund-ins-leben.de/fuer-fachkreise/familien-vor-und-in-der-schwangerschaft/handlungsempfehlungen/supplemente/supplement-folsaeure/ | 200 | Supplement Folsäure- Netzwerk Gesund ins Leben | `mikronaehrstoffe-alltag` |
| `gil-jod` | https://www.gesund-ins-leben.de/fuer-fachkreise/familien-vor-und-in-der-schwangerschaft/handlungsempfehlungen/supplemente/supplement-jod/ | 200 | Supplement Jod- Netzwerk Gesund ins Leben | `mikronaehrstoffe-alltag` |
| `bfr-nem` | https://www.bfr.bund.de/lebensmittel-und-futtermittelsicherheit/gesundheitliche-risikobewertung-spezieller-lebensmittelgruppen/gesundheitliche-bewertung-von-nahrungsergaenzungsmitteln/ | 200 | Gesundheitliche Bewertung von Nahrungsergänzungsmitteln - BfR | `mikronaehrstoffe-alltag`, `kostformen-vegan-trends` |
| `sgb5-20` | https://www.gesetze-im-internet.de/sgb_5/__20.html | 200 | § 20 SGB 5 - Einzelnorm | `grenzen-essstoerungen-allergien` |
| `bfr-infektionen` | https://www.bfr.bund.de/fragen-und-antworten/thema/lebensmittelinfektionen-im-privathaushalt-quellen-erkennen-risiken-vermeiden/ | 200 | Lebensmittelinfektionen im Privathaushalt – Quellen erkennen, Risiken vermeiden - BfR | `kostformen-vegan-trends`, `basisvorrat-komponenten`, `feierabend-low-energy`, `gar-kuehl-sicherheit`, `naehrstoffschonung-acrylamid` |
| `bfr-kuehlen` | https://www.bfr.bund.de/fragen-und-antworten/thema/korrektes-kuehlen-von-lebensmitteln-im-privathaushalt/ | 200 | Korrektes Kühlen von Lebensmitteln im Privathaushalt - BfR | `basisvorrat-komponenten`, `feierabend-low-energy`, `gar-kuehl-sicherheit`, `naehrstoffschonung-acrylamid` |
| `bfr-acrylamid` | https://www.bfr.bund.de/fragen-und-antworten/thema/fragen-und-antworten-zu-acrylamid-in-lebensmitteln/ | 200 | Fragen und Antworten zu Acrylamid in Lebensmitteln - BfR | `naehrstoffschonung-acrylamid` |
| `who-five-keys` | https://www.who.int/docs/default-source/food-safety/five-keys-to-safer-food-poster/5keys-en.pdf | 200 | WHO: Five Keys to Safer Food (PDF) | `feierabend-low-energy`, `gar-kuehl-sicherheit` |
| `bzfe-haltbarkeit` | https://www.bzfe.de/kueche-und-alltag/kochen/haltbarkeit-von-lebensmitteln | 200 | Haltbarkeit von Lebensmitteln \| Bundeszentrum für Ernährung (BZfE) | `basisvorrat-komponenten`, `gar-kuehl-sicherheit`, `naehrstoffschonung-acrylamid` |
| `bfr-vitd-2023` | https://www.bfr.bund.de/presseinformation/hochdosierte-nahrungsergaenzungsmittel-mit-vitamin-d-koennen-langfristig-die-gesundheit-beeintraechtigen-1/ | 200 | Hochdosierte Nahrungsergänzungsmittel mit Vitamin D können langfristig die Gesundheit beeinträchtigen - BfR | `mikronaehrstoffe-alltag` |
| `bfr-eisen-nem` | https://www.bfr.bund.de/fragen-und-antworten/thema/fragen-und-antworten-zu-eisen-in-lebensmitteln/ | 200 | Fragen und Antworten zu Eisen in Lebensmitteln - BfR | `mikronaehrstoffe-alltag` |
| `dge-eisen-faq` | https://www.dge.de/gesunde-ernaehrung/faq/eisen/ | 200 | FAQ Eisen \| DGE | `mikronaehrstoffe-alltag` |
| `dge-intervallfasten` | https://www.dge.de/gesunde-ernaehrung/diaeten-und-fasten/intervallfasten/ | 200 | Intervallfasten \| DGE | `kostformen-vegan-trends` |
| `daab-anaphylaxie` | https://www.daab.de/fileadmin/images/Anaphylaxie/paedadogisches_Material/Anaphylaxie-Notfallplan.pdf | 200 | DAAB: Anaphylaxie-Notfallplan (PDF) | `grenzen-essstoerungen-allergien` |
| `dzg-zoeliakie` | https://www.dzg-online.de/wie-wird-die-diagnose-gestellt | 200 | Wie wird die Diagnose gestellt? \| DZG Online | `grenzen-essstoerungen-allergien` |
| `bzfe-huelsenfruechte` | https://www.bzfe.de/kueche-und-alltag/kochen/how-to-obst-und-gemuese/how-to-huelsenfruechte | 200 | How-to: Hülsenfrüchte \| Bundeszentrum für Ernährung (BZfE) | `feierabend-low-energy` |

## 2. Weitere in den Lektionen zitierte Facharbeiten (CrossRef/PubMed geprüft, als Textzitat in der App)

Die folgenden 20 Facharbeiten (13 aus Stufe 1 + 7 für Stufe 2) werden in den jeweiligen Lektionen sowohl im Fließtext als auch unter „Quellen zu dieser Lektion → Zitierte Fachstudien (Auswahl)“ mit Autor, Jahr, Journal und DOI nachgewiesen und sind im Gesamtkonzept ([`docs/plans/2026-12-21-gesunde-ernaehrung-konzept.md`](plans/2026-12-21-gesunde-ernaehrung-konzept.md), § 7.1) über CrossRef und PubMed/EuropePMC-Abstracts verifiziert. Da die Verlags- bzw. PMC-Seiten automatisierte Skriptabrufe mit HTTP 403, JS-Redirects oder Bot-Prüfseiten blockieren, werden sie gemäß `AGENTS.md` § 3 nicht als direkter Weblink verlinkt:

- **Rolls, B. J. (2009):** *The relationship between dietary energy density and energy intake.* Physiology & Behavior, 97(5), 609–615 (`10.1016/j.physbeh.2009.03.011`).
- **Reynolds, A. et al. (2019):** *Carbohydrate quality and human health: a series of systematic reviews and meta-analyses.* The Lancet, 393(10170), 434–445 (`10.1016/S0140-6736(18)31809-9`).
- **Gardiner, C. et al. (2023):** *The effect of caffeine on subsequent sleep: A systematic review and meta-analysis.* Sleep Medicine Reviews, 69, 101764 (`10.1016/j.smrv.2023.101764`).
- **Gardiner, C. L. et al. (2025):** *Dose and timing effects of caffeine on subsequent sleep: a randomized clinical crossover trial.* SLEEP, 48(4), zsae230 (`10.1093/sleep/zsae230`).
- **Hall, K. D. et al. (2019):** *Ultra-Processed Diets Cause Excess Calorie Intake and Weight Gain.* Cell Metabolism, 30(1), 67–77.e3 (`10.1016/j.cmet.2019.05.008`).
- **Lane, M. M. et al. (2024):** *Ultra-processed food exposure and adverse health outcomes: umbrella review.* BMJ, 384, e077310 (`10.1136/bmj-2023-077310`).
- **Forde, C. G., Mars, M., & de Graaf, K. (2020):** *Ultra-Processing or Oral Processing?* Current Developments in Nutrition, 4(3), nzaa019 (`10.1093/cdn/nzaa019`).
- **Estruch, R. et al. (2018):** *Primary Prevention of Cardiovascular Disease with a Mediterranean Diet (PREDIMED, republished).* NEJM, 378(25), e34 (`10.1056/NEJMoa1800389`).
- **Hooper, L. et al. (2020):** *Reduction in saturated fat intake for cardiovascular disease.* Cochrane Database Syst Rev, (5), CD011737 (`10.1002/14651858.CD011737.pub2`).
- **He, F. J., Li, J., & MacGregor, G. A. (2013):** *Effect of longer term modest salt reduction on blood pressure.* BMJ, 346, f1325 (`10.1136/bmj.f1325`).
- **Julia, C., Gokani, N., Hercberg, S., & Garde, A. (2025):** *Ten years of Nutri-Score front-of-pack nutrition labelling in Europe.* Nature Food, 6(3), 239–243 (`10.1038/s43016-025-01141-y`).
- **Rao, M. et al. (2013):** *Do healthier foods and diet patterns cost more than less healthy options?* BMJ Open, 3(12), e004277 (`10.1136/bmjopen-2013-004277`).
- **Hollands, G. J. et al. (2015):** *Portion, package or tableware size for changing selection and consumption.* Cochrane Database Syst Rev, (9), CD011045 (`10.1002/14651858.CD011045.pub2`).
- **Alaze-Hagemann, F. et al. (2026):** *Nutrition, Physical Activity and Other Health Aspects Before and During Pregnancy – Recommendations by the Nationwide “Healthy Start Network” (Netzwerk Gesund ins Leben) 2026.* Geburtshilfe und Frauenheilkunde, 86(06), e60–e97 (`10.1055/a-2827-5905`).
- **Gardner, C. D. et al. (2018):** *Effect of Low-Fat vs Low-Carbohydrate Diet on 12-Month Weight Loss in Overweight Adults (DIETFITS).* JAMA, 319(7), 667–679 (`10.1001/jama.2018.0245`).
- **Liu, D. et al. (2022):** *Calorie Restriction with or without Time-Restricted Eating in Weight Loss.* NEJM, 386(16), 1495–1504 (`10.1056/NEJMoa2114833`).
- **Sacks, F. M. et al. (2009):** *Comparison of Weight-Loss Diets with Different Compositions of Fat, Protein, and Carbohydrates.* NEJM, 360(9), 859–873 (`10.1056/NEJMoa0804748`).
- **Mills, S. et al. (2017):** *Frequency of eating home cooked meals and potential benefits for diet and health (cross-sectional observational).* IJBNPA, 14, 109 (`10.1186/s12966-017-0567-y`).
- **Monsivais, P., Aggarwal, A., & Drewnowski, A. (2014):** *Time Spent on Home Food Preparation and Indicators of Healthy Eating (observational).* AJPM, 47(6), 796–802 (`10.1016/j.amepre.2014.07.033`).
- **Wolfson, J. A., & Bleich, S. N. (2015, online 2014):** *Is cooking at home associated with better diet quality or weight-loss intention? (observational).* Public Health Nutrition, 18(8), 1397–1406 (`10.1017/s1368980014001943`).

## 3. Bestandsabgleich (`replaces-de-by.json`)

`gesunde-ernaehrung` ist ein Erwachsenen-Lernpaket im Weltwissen (`typical_age_min: 18`, `subject: "ernaehrung"`). Geprüft wurden die thematisch angrenzenden Schulkartenbestände (`de-by:*`), insbesondere die bayerische Biologie-Zelle `de-by:realschule-8-biologie-ernaehrung-verdauung` (4 Atome, 8 Karten zu Grundnährstoffen, Verdauungstrakt, Verdauungsenzymen und Dünndarm-Resorption) sowie die bestehenden Schulpakete (`biologie-realschule-8/10`, `biologie-gymnasium-5/9/10/11` inkl. schulischer Lebensmittelverderb-/Hygiene-Karten in Klasse 9, `biologie-fos-11/12`, `biologie-bos-12`, `nt-mittelschule-5/6/7/8/9/10`, `chemie-gymnasium-11`, `politik-gymnasium-8`, `wirtschaft-mittelschule-7`, `wirtschaft-recht-realschule-8/9`).

Inhaltlich besteht **keine atomare Überschneidung** zwischen den schulischen Biologie-/Wirtschafts-Zellen und den 60 alltags-, kennzeichnungs-, SGB-V- und haushaltsbezogenen Erwachsenenkarten von `gesunde-ernaehrung` (Stufe 2). Alle bestehenden `de-by:*`-Zellen bleiben deshalb unberührt; `replaces`, `retired_items` und `replaces-de-by.json` entfallen.
