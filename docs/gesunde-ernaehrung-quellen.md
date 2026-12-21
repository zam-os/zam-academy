# Quellen- und Bestandsdokumentation: `gesunde-ernaehrung` (Stufe 1 · LB 1 & LB 3)

Dokumentation nach [`AGENTS.md`](../AGENTS.md) (§ 1, § 3, § 6, § 7) und [`docs/erwachsenen-lernpfade.md`](erwachsenen-lernpfade.md) (§ 3.2) für **Stufe 1** der abgestimmten Variante B (`LB 1` und `LB 3`, 8 Kernlektionen, 4 Hauptlabore, 32 ZAM-Karten).

## 1. Geprüfte klickbare Primärquellen in der App (`src/curriculum/sources.ts` & `coverage.json`)

Alle **31** in der App verlinkten Quellen wurden am **2026-12-21** live per `curl -sSL -A "Mozilla/5.0"` geöffnet und auf **direktes HTTP 200 (0 Redirects)** sowie den tatsächlichen HTML-`<title>` bzw. PDF-Download geprüft (die ursprünglich erwogene BVL-Seite wurde zugunsten der zuverlässiger erreichbaren BMLEH-Health-Claims-Seite ersetzt):

| ID | URL | HTTP | Geprüfter Seitentitel / Dateityp | Einsatz in Lektionen |
| --- | --- | --- | --- | --- |
| `dge-empfehlungen` | https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-empfehlungen/ | 200 | Gut essen und trinken – die DGE-Empfehlungen \| DGE | `upf-verarbeitungsgrad`, `alltagsteller-makros`, `budget-naehrstoffdichte`, `einkaufs-umgebungsdesign` |
| `dge-kreis` | https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-ernaehrungskreis/ | 200 | DGE-Ernährungskreis \| DGE | `energie-saettigung-alltag`, `upf-verarbeitungsgrad` |
| `dge-ballaststoffe` | https://www.dge.de/gesunde-ernaehrung/faq/ausgewaehlte-fragen-und-antworten-zu-ballaststoffen/ | 200 | FAQ Ballaststoffe \| DGE | `energie-saettigung-alltag`, `alltagsteller-makros` |
| `dge-wasser` | https://www.dge.de/wissenschaft/referenzwerte/wasser/ | 200 | Wasser \| DGE | `trinken-koffein-alkohol` |
| `dge-alkohol` | https://www.dge.de/gesunde-ernaehrung/faq/alkohol/ | 200 | FAQ Alkohol \| DGE | `trinken-koffein-alkohol` |
| `dge-speisesalz` | https://www.dge.de/gesunde-ernaehrung/faq/speisesalz/ | 200 | FAQ Speisesalz \| DGE | `alltagsteller-makros` |
| `dge-natrium` | https://www.dge.de/wissenschaft/referenzwerte/natrium/ | 200 | Natrium \| DGE | `alltagsteller-makros` |
| `dge-vegan` | https://www.dge.de/gesunde-ernaehrung/faq/faqs-vegane-ernaehrung/ | 200 | FAQ zur veganen Ernährung \| DGE | `alltagsteller-makros` |
| `dge-beratung` | https://www.dge.de/ernaehrungsberatung/ | 200 | Suche Ernährungsberater*in \| DGE | `energie-saettigung-alltag` |
| `bzfe-pyramide` | https://www.bzfe.de/essen-und-gesundheit/ernaehrungspyramide | 200 | Die Ernährungspyramide \| Bundeszentrum für Ernährung (BZfE) | `energie-saettigung-alltag`, `budget-naehrstoffdichte`, `einkaufs-umgebungsdesign` |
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
| `bioeg-essstoerungen` | https://essstoerungen.bioeg.de/ | 200 | Essstörungen Startseite: BIÖG Essstörungen | `energie-saettigung-alltag`, `zutatenliste-lmiv` |
| `sgb5-43` | https://www.gesetze-im-internet.de/sgb_5/__43.html | 200 | § 43 SGB 5 - Einzelnorm | `energie-saettigung-alltag`, `zutatenliste-lmiv` |
| `bmleh-health-claims` | https://www.bmleh.de/DE/themen/ernaehrung/lebensmittel-kennzeichnung/pflichtangaben/naehrwertinformationen-health-claims.html | 200 | BMLEH - Pflichtangaben - Nährwert- und gesundheitsbezogene Angaben | `zutatenliste-lmiv`, `naehrwerttabelle-nutriscore` |
| `bmleh-allergene` | https://www.bmleh.de/DE/themen/ernaehrung/lebensmittel-kennzeichnung/pflichtangaben/allergenkennzeichnung.html | 200 | BMLEH - Pflichtangaben - Allergenkennzeichnung ist Pflicht | `zutatenliste-lmiv` |
| `bmleh-leitsaetze` | https://www.bmleh.de/SharedDocs/Downloads/DE/_Ernaehrung/Lebensmittel-Kennzeichnung/leitsatze-gesamt.pdf?__blob=publicationFile&v=2 | 200 | PDF (BMLEH / DLMBK: Leitsätze gesamt, u. a. Brot & Kleingebäck) | `zutatenliste-lmiv` |
| `frsaftv-3` | https://www.gesetze-im-internet.de/frsaftv_2004/__3.html | 200 | § 3 FrSaftErfrischGetrV - Einzelnorm | `zutatenliste-lmiv` |
| `lebensmittelklarheit-zucker` | https://www.lebensmittelklarheit.de/fragen-antworten/ananas-im-eigenen-saft-ohne-zuckerzusatz | 200 | Ananas im eigenen Saft ohne Zuckerzusatz \| Lebensmittelklarheit | `zutatenliste-lmiv` |
| `vz-kinderlebensmittel` | https://www.verbraucherzentrale.de/sites/default/files/2025-03/marktcheck-kinderlebensmittel-2025.pdf | 200 | PDF (2418 KB, Verbraucherzentrale Baden-Württemberg e. V., März 2025) | `zutatenliste-lmiv` |
| `lmidv-4a` | https://www.gesetze-im-internet.de/lmidv/__4a.html | 200 | § 4a LMIDV - Einzelnorm | `naehrwerttabelle-nutriscore` |
| `pangv-4` | https://www.gesetze-im-internet.de/pangv_2022/__4.html | 200 | § 4 PAngV - Einzelnorm | `budget-naehrstoffdichte`, `einkaufs-umgebungsdesign` |
| `pangv-5` | https://www.gesetze-im-internet.de/pangv_2022/__5.html | 200 | § 5 PAngV - Einzelnorm | `budget-naehrstoffdichte` |

## 2. Weitere in den Lektionen zitierte Facharbeiten (CrossRef/PubMed geprüft, als Textzitat in der App)

Die folgenden 13 Facharbeiten werden in den jeweiligen Lektionen sowohl im Fließtext als auch unter „Quellen zu dieser Lektion → Zitierte Fachstudien (Auswahl)“ mit Autor, Jahr, Journal und DOI nachgewiesen und sind im Gesamtkonzept ([`docs/plans/2026-12-21-gesunde-ernaehrung-konzept.md`](plans/2026-12-21-gesunde-ernaehrung-konzept.md), § 7.1) über CrossRef und PubMed/EuropePMC-Abstracts verifiziert. Da die Verlags- bzw. PMC-Seiten automatisierte Skriptabrufe mit HTTP 403, JS-Redirects oder Bot-Prüfseiten blockieren, werden sie gemäß `AGENTS.md` § 3 nicht als direkter Weblink verlinkt:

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

## 3. Bestandsabgleich (`replaces-de-by.json`)

`gesunde-ernaehrung` ist ein neues Erwachsenen-Lernpaket im Weltwissen (`typical_age_min: 18`, `subject: "ernaehrung"`). Geprüft wurden die thematisch angrenzenden Schulkartenbestände (`de-by:*`), insbesondere die bayerische Biologie-Zelle `de-by:realschule-8-biologie-ernaehrung-verdauung` (4 Atome, 8 Karten zu Grundnährstoffen, Verdauungstrakt, Verdauungsenzymen und Dünndarm-Resorption) sowie die bestehenden Schulpakete (`biologie-realschule-8/10`, `biologie-gymnasium-5/9/10/11`, `biologie-fos-11/12`, `biologie-bos-12`, `nt-mittelschule-5/6/7/8/9/10`, `chemie-gymnasium-11`, `politik-gymnasium-8`, `wirtschaft-mittelschule-7`, `wirtschaft-recht-realschule-8/9`).

Inhaltlich besteht **keine atomare Überschneidung** zwischen den 8 physiologisch-anatomischen Schul-Biologie-Karten aus `de-by:realschule-8-biologie-ernaehrung-verdauung` und den 32 alltags-, kennzeichnungs- und haushaltsbezogenen Erwachsenenkarten von `gesunde-ernaehrung`. Alle bestehenden `de-by:*`-Zellen bleiben deshalb unberührt; `replaces`, `retired_items` und `replaces-de-by.json` entfallen.
