# Quellen- und Evidenzprotokoll: `gesunder-koerper` (Stufe 3 Vollausbau · LB 1 bis LB 6)

- **Stand der Live-Prüfung:** `2026-12-23`
- **Paketversion:** `0.2` (22 Lektionen, 8 Hauptlabore, 88 ZAM-Karten)
- **Konzeptgrundlage:** [docs/plans/2026-12-23-gesunder-koerper-konzept.md](plans/2026-12-23-gesunder-koerper-konzept.md)

## 1. Verlinkte Seiten in App, `coverage.json` und `cell.json` (146 URLs)

143 Adressen belegen Aussagen und stehen auch in `coverage.json` und `cell.json`. Die drei letzten der Tabelle sind Hilfsangebote, die nur die App verlinkt. Alle 146 Adressen wurden am 2026-12-23 mit `curl -sL -A "Mozilla/5.0"` abgerufen. 145 antworteten mit HTTP 200 ohne Weiterleitung auf eine andere Adresse. Die Seite zu `celis-2017` (Universität Glasgow) war bei der Prüfung zu Stufe 3 nicht erreichbar (mehrfach Zeitüberschreitung). Ihr Eintrag stammt vom Abruf zu Stufe 2 am selben Tag. Gelesen wurde der HTML-`<title>`, bei 12 PDF-Dateien stattdessen das Dokument selbst. Alle 44 PMC-Seiten zeigten dem Skript beim letzten Abruf eine Bot-Abfrage statt des Titels. Diese Abfrage wurde nicht umgangen: Die Titel wurden an der öffentlichen Schnittstelle des NCBI geprüft und sind so gekennzeichnet, wo die Seite selbst nie einen zeigte.

| ID | Live-`<title>` (2026-12-23) | URL |
| --- | --- | --- |
| `niosh-schlafdruck` | Module 2. Sleep Pressure: Homeostatic Sleep Drive \| NIOSH \| CDC | https://archive.cdc.gov/www_cdc_gov/niosh/work-hour-training-for-nurses/longhours/mod2/11.html |
| `niosh-innere-uhr` | Module 2. Circadian Rhythms \| NIOSH \| CDC | https://archive.cdc.gov/www_cdc_gov/niosh/work-hour-training-for-nurses/longhours/mod2/13.html |
| `niosh-abendwach` | Module 2. Circadian Rhythms That Promote Wakefulness \| NIOSH \| CDC | https://archive.cdc.gov/www_cdc_gov/niosh/work-hour-training-for-nurses/longhours/mod2/15.html |
| `niosh-nacht` | Module 2. Desynchronization of Homeostatic and Circadian Processes \| NIOSH \| CDC | https://archive.cdc.gov/www_cdc_gov/niosh/work-hour-training-for-nurses/longhours/mod2/17.html |
| `niosh-licht` | Module 2. Effects of Light on Circadian Rhythms \| NIOSH \| CDC | https://archive.cdc.gov/www_cdc_gov/niosh/work-hour-training-for-nurses/longhours/mod2/19.html |
| `niosh-nachmittag` | Module 2. Afternoon Dip in Wakefulness \| NIOSH \| CDC | https://archive.cdc.gov/www_cdc_gov/niosh/work-hour-training-for-nurses/longhours/mod2/21.html |
| `niosh-irrtuemer` | Module 3. Common and Critical Misconceptions and Individual Differences \| NIOSH \| CDC | https://archive.cdc.gov/www_cdc_gov/niosh/work-hour-training-for-nurses/longhours/mod3/07.html |
| `iqwig-schlafdauer` | Was ist „normaler“ Schlaf? \| Gesundheitsinformation.de | https://www.gesundheitsinformation.de/was-ist-normaler-schlaf_1899.html |
| `iqwig-schlaftipps` | Was tun bei Schlafproblemen? \| Gesundheitsinformation.de | https://www.gesundheitsinformation.de/was-tun-bei-schlafproblemen.html |
| `sciencedaily-warmbad` | Take a bath 90 minutes before bedtime to get better sleep \| ScienceDaily | https://www.sciencedaily.com/releases/2019/07/190719173554.htm |
| `iqwig-kvt` | Hilft eine kognitive Verhaltenstherapie bei Schlafstörungen? | https://www.gesundheitsinformation.de/hilft-eine-kognitive-verhaltenstherapie-bei-schlafstoerungen.html |
| `iqwig-schlafmittel` | Schlafstörung: Behandlung mit Schlaf- und Beruhigungsmitteln | https://www.gesundheitsinformation.de/schlafstoerung-behandlung-mit-schlaf-und-beruhigungsmitteln.html |
| `iqwig-absetzen` | Schlafstörung: Schlaf- und Beruhigungsmittel absetzen | https://www.gesundheitsinformation.de/schlafstoerung-schlaf-und-beruhigungsmittel-absetzen.html |
| `iqwig-schlafapnoe` | Obstruktive Schlafapnoe \| Gesundheitsinformation.de | https://www.gesundheitsinformation.de/obstruktive-schlafapnoe.html |
| `iqwig-ruecken` | Rückenschmerzen: Wann zur Ärztin oder zum Arzt? | https://www.gesundheitsinformation.de/rueckenschmerzen-wann-zur-aerztin-oder-zum-arzt.html |
| `dguv-schicht` | PDF: DGUV Information 206-027: Leben mit Schichtarbeit – Tipps für Beschäftigte | https://publikationen.dguv.de/widgets/pdf/download/article/3551 |
| `runter-vom-gas` | Unfallursache: Müdigkeit am Steuer \| Runter vom Gas | https://www.runtervomgas.de/ratgeber-und-service/unfallursachen/muedigkeit-am-steuer/ |
| `arbzg-2` | § 2 ArbZG - Einzelnorm | https://www.gesetze-im-internet.de/arbzg/__2.html |
| `arbzg-6` | § 6 ArbZG - Einzelnorm | https://www.gesetze-im-internet.de/arbzg/__6.html |
| `gbund-herzinfarkt` | Herzinfarkt: Ursachen, Behandlung, Rehabilitation | https://gesund.bund.de/herzinfarkt |
| `gbund-khk` | Koronare Herzkrankheit: Ursachen, Therapie \| gesund.bund.de | https://gesund.bund.de/koronare-herzkrankheit |
| `gbund-schlaganfall` | Schlaganfall: Symptome und Behandlung \| gesund.bund.de | https://gesund.bund.de/schlaganfall |
| `gbund-hitze` | Auswirkungen von Hitze auf die Gesundheit \| gesund.bund.de | https://gesund.bund.de/hitze-und-gesundheit |
| `fast-test` | Der FAST-Test: Schnell einen Schlaganfall erkennen! | https://www.schlaganfall-hilfe.de/de/verstehen-vermeiden/schlaganfall-erkennen/fast-test |
| `grc-2025` | PDF: Deutscher Rat für Wiederbelebung: Pressemitteilung zu den Leitlinien 2025 | https://www.grc-org.de/files/Pressreleases/document/GRC_Pressemitteilung_Leitlinien_final.pdf |
| `drk-reanimation` | PDF: Deutsches Rotes Kreuz: Rundschreiben zur neuen Reanimationsleitlinie, Mai 2026 | https://jugendrotkreuz.de/fileadmin/user_upload/Bundesleitungsbriefe_und_Rundschreiben/Mediathek_Rundschreiben_2026/2026-05-06_B_Anlage_DRK-RS_Reanimationsleitlinie.pdf |
| `hs-ausdauer` | Ausdauer für Einsteiger: Was Sie wissen müssen \|Herzstiftung | https://herzstiftung.de/ihre-herzgesundheit/gesund-bleiben/sport-und-bewegungsmangel/ausdauer-fuer-einsteiger |
| `hs-infekt` | Wann ist Sport nach Erkältungen wieder ratsam? \| Herzstiftung | https://herzstiftung.de/herz-sprechstunde/alle-fragen/sport-nach-erkaeltung |
| `hs-myokarditis` | Symptome einer Herzmuskelentzündung \| Herzstiftung | https://herzstiftung.de/infos-zu-herzerkrankungen/herzmuskelentzuendung/symptome |
| `cochrane-muskelkater` | Stretching to prevent or reduce muscle soreness after exercise \| Cochrane | https://www.cochrane.org/evidence/CD004577_stretching-prevent-or-reduce-muscle-soreness-after-exercise |
| `who-bewegung` | Physical activity | https://www.who.int/news-room/fact-sheets/detail/physical-activity |
| `who-europa` | Physical activity | https://www.who.int/europe/news-room/fact-sheets/item/physical-activity |
| `nhs-bewegung` | Physical activity guidelines for adults aged 19 to 64 - NHS | https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/ |
| `columbia-pausen` | Rx for Prolonged Sitting: A Five-Minute Stroll Every Half Hour \| Columbia University Irving Medical Center | https://www.cuimc.columbia.edu/news/rx-prolonged-sitting-five-minute-stroll-every-half-hour |
| `bmj-snacks` | Exercise snacks may boost cardiorespiratory fitness of physically inactive adults - BMJ Group | https://bmjgroup.com/exercise-snacks-may-boost-cardiorespiratory-fitness-of-physically-inactive-adults/ |
| `borbely-2016` | The two-process model of sleep regulation: a reappraisal | https://scholarlypublications.universiteitleiden.nl/handle/1887/112704 |
| `chang-2015` | Evening use of light-emitting eReaders negatively affects sleep, circadian timing, and next-morning alertness - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC4313820/ |
| `brown-2022` | Recommendations for daytime, evening, and nighttime indoor light exposure to best support physiology, sleep, and wakefulness in healthy adults - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC8929548/ |
| `dutheil-2021` | Effects of a Short Daytime Nap on the Cognitive Performance: A Systematic Review and Meta-Analysis - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC8507757/ |
| `windred-2024` | Sleep regularity is a stronger predictor of mortality risk than sleep duration: A prospective cohort study - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC10782501/ |
| `yin-2017` | Relationship of Sleep Duration With All‐Cause Mortality and Cardiovascular Events: A Systematic Review and Dose‐Response Meta‐Analysis of Prospective Cohort Studies - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC5634263/ |
| `vandongen-2003` | PDF: Van Dongen, H. P. et al. (2003): The Cumulative Cost of Additional Wakefulness: Dose-Response Effects on Neurobehavioral Functions and Sleep Physiology From Chronic Sleep Restriction and Total Sleep Deprivation. Sleep 26(2), 117–126. DOI 10.1093/sleep/26.2.117 | https://www.med.upenn.edu/uep/assets/user-content/documents/VanDongen_etal_Sleep_26_2_2003.pdf |
| `irish-2015` | The Role of Sleep Hygiene in Promoting Public Health: A Review of Empirical Evidence - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC4400203/ |
| `stutz-2019` | Effects of Evening Exercise on Sleep in Healthy Participants: A Systematic Review and Meta-Analysis | https://www.research-collection.ethz.ch/entities/publication/23a2c653-9ac8-4455-bbd4-1d2eb502377d |
| `baron-2017` | Orthosomnia: Are Some Patients Taking the Quantified Self Too Far? - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC5263088/ |
| `edinger-2021` | Behavioral and psychological treatments for chronic insomnia disorder in adults: an American Academy of Sleep Medicine clinical practice guideline - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC7853203/ |
| `benjafield-2019` | Estimation of the global prevalence and burden of obstructive sleep apnoea: a literature-based analysis - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC7007763/ |
| `shriane-2023` | Healthy sleep practices for shift workers: consensus sleep hygiene guidelines using a Delphi methodology (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC10710992/ |
| `torquati-2018` | Shift work and the risk of cardiovascular disease. A systematic review and meta-analysis including dose–response relationship | https://www.sjweh.fi/Shift-work-and-the-risk-of-cardiovascular-disease-A-systematic-review-and-meta-analysis,237999,0,2.html |
| `thompson-2007` | "Exercise and Cardiovascular Events - Placing the Risks Into Perspectiv" by Paul D. Thompson, Barry A. Franklin et al. | https://scholarcommons.sc.edu/sph_epidemiology_biostatistics_facpub/340/ |
| `riebe-2015` | "Updating ACSM's recommendations for exercise preparticipation health s" by Deborah Riebe, Barry A. Franklin et al. | https://digitalcommons.uri.edu/kinesiology_facpubs/180/ |
| `vanoosterhout-2020` | Sex Differences in Symptom Presentation in Acute Coronary Syndromes: A Systematic Review and Meta-analysis (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC7428564/ |
| `bull-2020` | World Health Organization 2020 guidelines on physical activity and sedentary behaviour (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC7719906/ |
| `sherrington-2019` | Exercise for preventing falls in older people living in the community (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC6360922/ |
| `arem-2015` | Leisure time physical activity and mortality: a detailed pooled analysis of the dose-response relationship (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC4451435/ |
| `jakicic-2019` | Association between Bout Duration of Physical Activity and Health: Systematic Review (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC6527142/ |
| `dossantos-2022` | Association of the "Weekend Warrior" and Other Leisure-time Physical Activity Patterns With All-Cause and Cause-Specific Mortality: A Nationwide Cohort Study (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC9257680/ |
| `paluch-2022` | Daily steps and all-cause mortality: a meta-analysis of 15 international cohorts (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC9289978/ |
| `chaudhry-2020` | The effects of step-count monitoring interventions on physical activity: systematic review and meta-analysis of community-based randomised controlled trials in adults (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC7545847/ |
| `ekelund-2019` | Dose-response associations between accelerometry measured physical activity and sedentary time and all cause mortality: systematic review and harmonised meta-analysis (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC6699591/ |
| `buffey-2022` | The Acute Effects of Interrupting Prolonged Sitting Time in Adults with Standing and Light-Intensity Walking on Biomarkers of Cardiometabolic Health in Adults: A Systematic Review and Meta-analysis (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC9325803/ |
| `shrestha-2018` | Workplace interventions for reducing sitting at work (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC6517221/ |
| `celis-2017` | Association between active commuting and incident cardiovascular disease, cancer, and mortality: prospective cohort study | https://eprints.gla.ac.uk/138376/ |
| `stamatakis-2022` | Association of wearable device-measured vigorous intermittent lifestyle physical activity with mortality (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC9800274/ |
| `holtermann-2021` | The physical activity paradox in cardiovascular disease and all-cause mortality: the contemporary Copenhagen General Population Study with 104 046 adults (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC8046503/ |
| `who-kreuzschmerz` | Low back pain | https://www.who.int/news-room/fact-sheets/detail/low-back-pain |
| `who-rueckenleitlinie` | WHO releases guidelines on chronic low back pain | https://www.who.int/news/item/07-12-2023-who-releases-guidelines-on-chronic-low-back-pain |
| `iqwig-kreuzschmerz` | Rücken- und Kreuzschmerzen \| Gesundheitsinformation.de | https://www.gesundheitsinformation.de/ruecken-und-kreuzschmerzen.html |
| `iqwig-ruecken-bewegung` | Warum Bewegung bei Rückenschmerzen wichtig ist | https://www.gesundheitsinformation.de/warum-bewegung-bei-rueckenschmerzen-wichtig-ist.html |
| `iqwig-nacken` | Nackenschmerzen \| Gesundheitsinformation.de | https://www.gesundheitsinformation.de/nackenschmerzen.html |
| `iqwig-knie` | Kniearthrose (Gonarthrose) \| Gesundheitsinformation.de | https://www.gesundheitsinformation.de/kniearthrose-gonarthrose.html |
| `iqwig-knie-uebungen` | Was kann ich selbst tun, um meine Knie zu stärken? | https://www.gesundheitsinformation.de/was-kann-ich-selbst-tun-um-meine-knie-zu-staerken.html |
| `iqwig-osteoporose` | Osteoporose und Knochenbrüche \| Gesundheitsinformation.de | https://www.gesundheitsinformation.de/osteoporose-und-knochenbrueche.html |
| `iqwig-knochen` | Die Knochen stärken und Brüchen vorbeugen | https://www.gesundheitsinformation.de/die-knochen-staerken-und-bruechen-vorbeugen.html |
| `degam-2026` | PDF: DEGAM Guidelines: Protection against the overuse and underuse of health care – deciding together (englische Kurzfassung 2026, PDF) | https://www.degam.de/files/Inhalte/Leitlinien-Inhalte/Dokumente/DEGAM-S2-Leitlinien/053-045%20Schutz%20vor%20Ueber-und%20Unterversorgung/oeffentlich/7-aktualisierung/degam-ll-schutz-ueberunterversorgung-2026-en-kurz-rz_300326.pdf |
| `dguv-208-033` | PDF: DGUV Information 208-033: Muskel-Skelett-Belastungen – erkennen und beurteilen (Fassung Februar 2023, PDF) | https://publikationen.dguv.de/widgets/pdf/download/article/458 |
| `lasthandhabv-2` | § 2 LasthandhabV - Einzelnorm | https://www.gesetze-im-internet.de/lasthandhabv/__2.html |
| `lasthandhabv-4` | § 4 LasthandhabV - Einzelnorm | https://www.gesetze-im-internet.de/lasthandhabv/__4.html |
| `lasthandhabv-anhang` | Anhang LasthandhabV - Einzelnorm | https://www.gesetze-im-internet.de/lasthandhabv/anhang.html |
| `arbstaettv-anhang` | Anhang ArbStättV - Einzelnorm | https://www.gesetze-im-internet.de/arbst_ttv_2004/anhang.html |
| `nhs-kraft` | How to improve your strength and flexibility - NHS | https://www.nhs.uk/live-well/exercise/how-to-improve-strength-flexibility/ |
| `nhs-kraftuebungen` | Strength exercises - NHS | https://www.nhs.uk/live-well/exercise/strength-exercises/ |
| `nhs-gleichgewicht` | Balance exercises - NHS | https://www.nhs.uk/live-well/exercise/balance-exercises/ |
| `nhs-nach-geburt` | Keeping fit and healthy with a baby - NHS | https://www.nhs.uk/baby/support-and-services/keeping-fit-and-healthy-with-a-baby/ |
| `nhs-schwangerschaft` | Exercise in pregnancy - NHS | https://www.nhs.uk/pregnancy/keeping-well/exercise/ |
| `acsm-2026` | American College of Sports Medicine Position Stand. Resistance Training Prescription for Muscle Function, Hypertrophy, and Physical Performance in Healthy Adults: An Overview of Reviews - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823/ |
| `currier-2023` | Resistance training prescription for muscle strength and hypertrophy in healthy adults: a systematic review and Bayesian network meta-analysis (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC10579494/ |
| `iversen-2021` | No Time to Lift? Designing Time-Efficient Training Programs for Strength and Hypertrophy: A Narrative Review (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC8449772/ |
| `grgic-2022` | Effects of resistance training performed to repetition failure or non-failure on muscular strength and hypertrophy: A systematic review and meta-analysis (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC9068575/ |
| `peterson-2010` | Resistance exercise for muscular strength in older adults: a meta-analysis (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC2892859/ |
| `momma-2022` | Muscle-strengthening activities are associated with lower risk and mortality in major non-communicable diseases: a systematic review and meta-analysis of cohort studies (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC9209691/ |
| `garcia-hermoso-2018` | Muscular strength as a predictor of all-cause mortality in an apparently healthy population: a systematic review and meta-analysis of data from approximately 2 million men and women | https://academica-e.unavarra.es/entities/publication/f5e06f47-c805-485a-bbf0-fe3e00edfd08 |
| `kikuchi-2017` | Low-load bench press and push-up induce similar muscle hypertrophy and strength gain (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC5812864/ |
| `plotkin-2022` | Progressive overload without progressing load? The effects of load or repetition progression on muscular adaptations (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC9528903/ |
| `coleman-2024` | Gaining more from doing less? The effects of a one-week deload period during supervised resistance training on muscular adaptations - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC10809978/ |
| `howe-2011` | Exercise for preventing and treating osteoporosis in postmenopausal women - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC12744941/ |
| `woodley-2020` | Pelvic floor muscle training for preventing and treating urinary and faecal incontinence in antenatal and postnatal women - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC7203602/ |
| `menezes-costa-2012` | The prognosis of acute and persistent low-back pain: a meta-analysis (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC3414626/ |
| `brinjikji-2015` | Systematic literature review of imaging features of spinal degeneration in asymptomatic populations (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC4464797/ |
| `dahm-2010` | Advice to rest in bed versus advice to stay active for acute low-back pain and sciatica (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC12161166/ |
| `hayden-2021` | Exercise therapy for chronic low back pain (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC8477273/ |
| `verbeek-2011` | Manual material handling advice and assistive devices for preventing and treating back pain in workers (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC13501096/ |
| `vonarx-2021` | From Stoop to Squat: A Comprehensive Analysis of Lumbar Loading Among Different Lifting Styles (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC8599159/ |
| `hoe-2018` | Ergonomic interventions for preventing work‐related musculoskeletal disorders of the upper limb and neck among office workers - PMC | https://pmc.ncbi.nlm.nih.gov/articles/PMC6517177/ |
| `lawford-2024` | Exercise for osteoarthritis of the knee (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC11613324/ |
| `dhillon-2023` | Effects of Running on the Development of Knee Osteoarthritis: An Updated Systematic Review at Short-Term Follow-up (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC9983113/ |
| `gbund-muskelfaserriss` | Muskelfaserriss: Behandlung und Vorbeugung \| gesund.bund.de | https://gesund.bund.de/muskelfaserriss |
| `esc-2025-presse` | New Guidelines for myocarditis and pericarditis aim to improve diagnosis and treatment – and help patients return to exercise and work more quickly | https://www.escardio.org/news/press/press-releases/New-Guidelines-for-myocarditis-and-pericarditis-aim-to-improve-diagnosis-and-treatment-and-help-patients-return-to-exercise-and-work-more-quickly/ |
| `drk-hitzschlag` | Hitzschlag - was tun? - DRK e.V. | https://www.drk.de/hilfe-in-deutschland/erste-hilfe/hitzschlag/ |
| `dwd-hitze` | Wetter und Klima - Deutscher Wetterdienst - Leistungen - Hitzewarnung | https://www.dwd.de/DE/leistungen/hitzewarnung/hitzewarnung.html |
| `bfs-uvi` | BfS - Was ist der UV-Index? | https://www.bfs.de/DE/themen/opt/uv/uv-index/einfuehrung/einfuehrung_node.html |
| `bfs-uv-tipps` | BfS - Tipps zum UV-Schutz | https://www.bfs.de/DE/themen/opt/uv/schutz/tipps/tipps_node.html |
| `iqwig-blutdruck` | Bluthochdruck (Hypertonie) \| Gesundheitsinformation.de | https://www.gesundheitsinformation.de/bluthochdruck-hypertonie.html |
| `iqwig-blutdruck-messen` | Wie wird der Blutdruck gemessen? \| Gesundheitsinformation.de | https://www.gesundheitsinformation.de/wie-wird-der-blutdruck-gemessen.html |
| `iqwig-blutdruck-mittel` | Mit welchen Medikamenten wird Bluthochdruck behandelt? | https://www.gesundheitsinformation.de/mit-welchen-medikamenten-wird-bluthochdruck-behandelt.html |
| `nvl-hypertonie-3` | 3 Diagnostik der Hypertonie — nvl-programm.de | https://www.leitlinien.de/themen/hypertonie/version-1/kapitel-3 |
| `iqwig-rauchen` | Rauchen \| Gesundheitsinformation.de | https://www.gesundheitsinformation.de/rauchen.html |
| `rauchfrei-info` | Startseite : rauchfrei-info.de | https://www.rauchfrei-info.de/ |
| `gba-check-up` | Gesundheitsuntersuchungen („Check-up“) - Gemeinsamer Bundesausschuss | https://www.g-ba.de/themen/methodenbewertung/erwachsene/gesundheitsuntersuchungen/ |
| `gbund-krebsfrueherkennung` | Informationen zu Krebsfrüherkennung \| gesund.bund.de | https://gesund.bund.de/krebsfrueherkennung |
| `kid-prostata` | Prostatakrebs: Vorsorge, Früherkennung und PSA Wert \| DKFZ - Krebsinformationsdienst | https://www.krebsinformationsdienst.de/prostatakrebs/frueherkennung |
| `gba-mammographie` | PDF: Informationen zum Mammographie-Screening. Eine Entscheidungshilfe | https://www.g-ba.de/downloads/17-98-2232/2024-12-19_G-BA_Entscheidungshilfe_Mammographie_bf.pdf |
| `gba-darm-frauen` | PDF: Versicherteninformation zur Darmkrebsfrüherkennung für Frauen | https://www.g-ba.de/downloads/17-98-4774/2025-01-16_G-BA_Versicherteninformation_Darmkrebsfrueherkennung_Frauen_bf.pdf |
| `gba-darm-maenner` | PDF: Versicherteninformation zur Darmkrebsfrüherkennung für Männer | https://www.g-ba.de/downloads/17-98-4778/2025-01-16_G-BA_Versicherteninformation_Darmkrebsfrueherkennung_Maenner_bf.pdf |
| `gba-lunge` | PDF: Lungenkrebs-Früherkennung für Raucherinnen und Raucher | https://www.g-ba.de/downloads/17-98-6054/2025-12-18_G-BA_VI_Lungenkrebsfrueherkennung_BF.pdf |
| `gba-zervix` | Programm zur Früherkennung von Gebärmutterhalskrebs - Gemeinsamer Bundesausschuss | https://www.g-ba.de/themen/methodenbewertung/erwachsene/krebsfrueherkennung/gebaermutterhalskrebs-screening/ |
| `gba-zervix-20` | PDF: Gebärmutterhalskrebs-Früherkennung für Frauen zwischen 20 und 34 Jahren | https://www.g-ba.de/downloads/17-98-4865/2025-01-16_G-BA_Versicherteninformation_Gebaermutterhalskrebsscreening_Frauen_20-34_bf.pdf |
| `kid-hautkrebs` | Hautkrebsscreening und Hautkrebs-Früherkennung \| DKFZ - Krebsinformationsdienst | https://www.krebsinformationsdienst.de/hautkrebs/frueherkennung |
| `rki-impfkalender` | PDF: RKI-Impfkalender-Juli-2026-Deutsch | https://www.rki.de/DE/Themen/Infektionskrankheiten/Impfen/Informationsmaterialien/verschiedene-Sprachen/Impfkalender/Impfkalender_Deutsch.pdf?__blob=publicationFile&v=9 |
| `rki-epid-28-2026` | RKI - Epidemiologisches Bulletin Ausgaben 2026 - Epidemiologisches Bulletin 28/2026 | https://www.rki.de/DE/Aktuelles/Publikationen/Epidemiologisches-Bulletin/2026/28_26.html |
| `sgb5-20` | § 20 SGB 5 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_5/__20.html |
| `sgb5-25` | § 25 SGB 5 - Einzelnorm | https://www.gesetze-im-internet.de/sgb_5/__25.html |
| `schuster-2025` | How much running is too much? Identifying high-risk running sessions in a 5200-person cohort study (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC12421110/ |
| `dupuy-2018` | An Evidence-Based Approach for Choosing Post-exercise Recovery Techniques to Reduce Markers of Muscle Damage, Soreness, Fatigue, and Inflammation: A Systematic Review With Meta-Analysis (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC5932411/ |
| `grande-2020` | Exercise versus no exercise for the occurrence, severity, and duration of acute respiratory infections (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC7127736/ |
| `winklmayr-2022` | Heat-Related Mortality in Germany From 1992 to 2021 (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC9639227/ |
| `racinais-2015` | Consensus recommendations on training and competing in the heat (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC4602249/ |
| `emberson-2014` | Effect of treatment delay, age, and stroke severity on the effects of intravenous thrombolysis with alteplase for acute ischaemic stroke: a meta-analysis of individual patient data from randomised trials (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC4441266/ |
| `cornelissen-2013` | Exercise training for blood pressure: a systematic review and meta-analysis (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC3603230/ |
| `mons-2015` | Impact of smoking and smoking cessation on cardiovascular events and mortality among older adults: meta-analysis of individual participant data from prospective cohort studies of the CHANCES consortium (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC4413837/ |
| `stead-2016` | Combined pharmacotherapy and behavioural interventions for smoking cessation (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC10042551/ |
| `lindson-2023` | Pharmacological and electronic cigarette interventions for smoking cessation in adults: component network meta-analyses (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC10495240/ |
| `krogsboll-2019` | General health checks in adults for reducing morbidity and mortality from disease (Titel über die Schnittstelle) | https://pmc.ncbi.nlm.nih.gov/articles/PMC6353639/ |
| Hilfe: 112 | Nummern für den Notfall \| gesund.bund.de | https://gesund.bund.de/notfallnummern |
| Hilfe: 116 117 | 116117.de - Der ärztliche Bereitschaftsdienst (medizinischer Notdienst) \| 116117.de | https://www.116117.de/de/aerztlicher-bereitschaftsdienst.php |
| Hilfe: 116 117, Psychotherapie | 116117.de - Psychotherapie | https://www.116117.de/de/psychotherapie.php |

## 2. Studien ohne frei prüfbare Seite (19, nur mit DOI genannt)

Diese Arbeiten stehen in der App ohne Link. Keine Kernaussage stützt sich nur auf sie: Ein Test verlangt für jede Aussage mindestens eine verlinkte Quelle aus Abschnitt 1.

- `haghayegh-2019`: Haghayegh, S. et al. (2019): Before-bedtime passive body heating by warm shower or bath to improve sleep: A systematic review and meta-analysis. Sleep Medicine Reviews 46, 124–135. DOI 10.1016/j.smrv.2019.04.008
- `vanstraten-2018`: van Straten, A. et al. (2018): Cognitive and behavioral therapies in the treatment of insomnia: A meta-analysis. Sleep Medicine Reviews 38, 3–16. DOI 10.1016/j.smrv.2017.02.001
- `riemann-2023`: Riemann, D. et al. (2023): The European Insomnia Guideline: An update on the diagnosis and treatment of insomnia 2023. Journal of Sleep Research 32(6), e14035. DOI 10.1111/jsr.14035
- `hasselqvist-2015`: Hasselqvist-Ax, I. et al. (2015): Early Cardiopulmonary Resuscitation in Out-of-Hospital Cardiac Arrest. New England Journal of Medicine 372(24), 2307–2315. DOI 10.1056/NEJMoa1405796
- `ekelund-2016`: Ekelund, U. et al. (2016): Does physical activity attenuate, or even eliminate, the detrimental association of sitting time with mortality? A harmonised meta-analysis of data from more than 1 million men and women. The Lancet 388(10051), 1302–1310. DOI 10.1016/S0140-6736(16)30370-1
- `duran-2023`: Duran, A. T. et al. (2023): Breaking Up Prolonged Sitting to Improve Cardiometabolic Risk: Dose–Response Analysis of a Randomized Crossover Trial. Medicine & Science in Sports & Exercise 55(5), 847–855. DOI 10.1249/MSS.0000000000003109
- `rodriguez-2026`: Rodríguez, M. Á. et al. (2026): Effect of exercise snacks on fitness and cardiometabolic health in physically inactive individuals: systematic review and meta-analysis. British Journal of Sports Medicine 60(2), 133–141. DOI 10.1136/bjsports-2025-110027
- `steffens-2016`: Steffens, D. et al. (2016): Prevention of Low Back Pain: A Systematic Review and Meta-analysis. JAMA Internal Medicine 176(2), 199–208. DOI 10.1001/jamainternmed.2015.7431
- `pocovi-2024`: Pocovi, N. C. et al. (2024): Effectiveness and cost-effectiveness of an individualised, progressive walking and education intervention for the prevention of low back pain recurrence in Australia (WalkBack): a randomised controlled trial. The Lancet 404(10448), 134–144. DOI 10.1016/S0140-6736(24)00755-4
- `coenen-2014`: Coenen, P. et al. (2014): The effect of lifting during work on low back pain: a health impact assessment based on a meta-analysis. Occupational and Environmental Medicine 71(12), 871–877. DOI 10.1136/oemed-2014-102346
- `wilke-1999`: Wilke, H. J. et al. (1999): New In Vivo Measurements of Pressures in the Intervertebral Disc in Daily Life. Spine 24(8), 755–762. DOI 10.1097/00007632-199904150-00005
- `saraceni-2020`: Saraceni, N. et al. (2020): To Flex or Not to Flex? Is There a Relationship Between Lumbar Spine Flexion During Lifting and Low Back Pain? A Systematic Review With Meta-analysis. Journal of Orthopaedic & Sports Physical Therapy 50(3), 121–130. DOI 10.2519/jospt.2020.9218
- `halonen-2024`: Halonen, E. J. et al. (2024): Does Taking a Break Matter—Adaptations in Muscle Strength and Size Between Continuous and Periodic Resistance Training. Scandinavian Journal of Medicine & Science in Sports 34(10), e14739. DOI 10.1111/sms.14739
- `swain-2020`: Swain, C. T. V. et al. (2020): No consensus on causality of spine postures or physical exposure and low back pain: A systematic review of systematic reviews. Journal of Biomechanics 102, 109312. DOI 10.1016/j.jbiomech.2019.08.006
- `ettehad-2016`: Ettehad, D. et al. (2016): Blood pressure lowering for prevention of cardiovascular disease and death: a systematic review and meta-analysis. The Lancet 387(10022), 957–967. DOI 10.1016/S0140-6736(15)01225-8
- `jha-2013`: Jha, P. et al. (2013): 21st-Century Hazards of Smoking and Benefits of Cessation in the United States. New England Journal of Medicine 368(4), 341–350. DOI 10.1056/NEJMsa1211128
- `bretthauer-2022`: Bretthauer, M. et al. (2022): Effect of Colonoscopy Screening on Risks of Colorectal Cancer and Related Death. New England Journal of Medicine 387(17), 1547–1556. DOI 10.1056/NEJMoa2208375
- `thomalla-2018`: Thomalla, G. et al. (2018): MRI-Guided Thrombolysis for Stroke with Unknown Time of Onset. New England Journal of Medicine 379(7), 611–622. DOI 10.1056/NEJMoa1804355
- `nogueira-2018`: Nogueira, R. G. et al. (2018): Thrombectomy 6 to 24 Hours after Stroke with a Mismatch between Deficit and Infarct. New England Journal of Medicine 378(1), 11–21. DOI 10.1056/NEJMoa1706442

## 3. Wie die App die Sicherheit von Aussagen zeigt

Unter jedem Absatz stehen die Kernaussagen mit einer von vier Angaben und der Quelle.

- **in Experimenten geprüft:** Verglichen wurde mit einer anderen Bedingung oder Gruppe.
- **in Daten beobachtet:** Gezählt, geschätzt oder verglichen wurde, ohne einzugreifen. Bei Zusammenhängen bleibt die Ursache offen. Das Konzept nennt diese Angabe „Zusammenhang beobachtet“; so passte sie nicht zu Häufigkeiten.
- **fachliche Empfehlung:** Fachleute, Leitlinien oder Behörden raten dazu oder ordnen es so ein.
- **rechtlich geregelt:** Es steht in einem Gesetz, hier in §§ 2 und 6 des Arbeitszeitgesetzes, in §§ 2 und 4 und im Anhang der Lastenhandhabungsverordnung, im Anhang der Arbeitsstättenverordnung und in §§ 20 und 25 des Fünften Buchs Sozialgesetzbuch. Beim Anspruch auf Früherkennung steht das Recht im Gesetz (§ 25), die Altersgrenzen legt der Gemeinsame Bundesausschuss in seinen Richtlinien fest.

## 4. Abweichungen vom Konzept

- **Schrittkurve:** Das Konzept nennt Ding 2025. Zu dieser Arbeit gibt es ein Erratum (10.1016/S2468-2667(25)00199-9), das wir nicht lesen konnten. Die Lektion und das Schaubild verwenden deshalb Paluch 2022, das im Volltext vorlag.
- **Schwere körperliche Arbeit:** Der Diskussionsbeitrag von Holtermann 2018 war nicht lesbar. Die App verwendet stattdessen Holtermann 2021 (104 046 Erwachsene aus Kopenhagen).
- **Sitzen und Bewegung:** Ekelund 2016 steht nur mit DOI in der App, weil die Seite im Repositorium der Universität Cambridge bei der Nachprüfung nicht mehr erreichbar war. Verlinkt ist daneben die WHO-Leitlinie (Bull 2020).
- **KVT-I:** Von den Arbeiten van Straten 2018 und Riemann 2023 lag nur der Abstract vor. Aussagen zur Behandlung stützen sich auf IQWiG und die Leitlinie der amerikanischen Schlafmedizin (Edinger 2021).
- **Pausen im Sitzen:** Von Duran 2023 lag nur der Abstract vor; verlinkt ist die Mitteilung der Universität, an der die Studie entstand.
- **Kurze kräftige Einheiten:** Von Rodríguez 2026 lag nur der Abstract vor; verlinkt ist die Mitteilung der BMJ Group. Der Befund zur Ausdauer stammt aus sechs der elf Studien.
- **Warme Dusche:** Von Haghayegh 2019 lag nur der Abstract vor; verlinkt ist die Mitteilung der Universität bei ScienceDaily. Das IQWiG hält den Nutzen solcher Hausmittel für unklar. Die App nennt beides.
- **Schlafmittel:** Die Grenze von vier Wochen gilt für Benzodiazepine und Z-Substanzen. Daridorexant ist laut IQWiG für lang anhaltende schwere Schlafstörungen zugelassen; die App nennt den Wirkstoff nicht, verweist für andere Mittel aber auf die Praxis.
- **Zeichen eines Schlaganfalls:** Die App ergänzt die Liste des Konzepts um Taubheit, Schwindel mit unsicherem Gang und starke Kopfschmerzen, wie es beide verlinkten Quellen tun.
- **Bettzeitverkürzung bei KVT-I:** Die App nennt keine Stundenzahl. Wie stark gekürzt wird, legt die Fachperson fest.

Stufe 2 (LB 3 und LB 4):

- **NVL „Nicht-spezifischer Kreuzschmerz“:** Beim Abruf am 2026-12-23 meldete leitlinien.de weiter, dass sie nicht mehr gültig ist und überarbeitet wird. Die App nennt sie nicht und stützt sich auf WHO, IQWiG und die Kurzfassung der DEGAM von 2026.
- **Steigerung und Wiedereinstieg:** Der Wiedereinstieg „eine Stufe leichter“ und „zwei Wiederholungen mehr pro Woche“ sind Faustregeln dieses Kurses. Studien, die genau diese Schritte prüfen, lagen uns nicht vor; Lektion, Labor und Karte sagen das. Belegt ist nur, dass eine Woche Pause wenig kostet (Coleman 2024) und lange Pausen schnell aufgeholt werden (Halonen 2024).
- **Schulungen zum Heben:** Verbeek 2011 wertet auch Schulungen mit Hilfsmitteln aus. Die App schreibt deshalb, dass Schulungen den Rückenschmerz nicht erkennbar senkten, und behauptet nicht, dass Hilfsmittel ihn nachweislich verhindern. Der Vorrang des Vermeidens stammt aus § 2 LasthandhabV.
- **Runder Rücken:** Saraceni 2020 und von Arx 2021 zeigen, dass die einfache Regel nicht belegt ist. Dass ein runder Rücken unschädlich ist, behauptet die App nicht: Die Beweissicherheit ist niedrig, und von Arx rechnet mit 30 Gesunden und 15 kg. Die Lektion nennt die Haltungsfrage offen und nimmt Menschen mit Osteoporose ausdrücklich aus (IQWiG: Schon ungünstiges Heben kann dann einen Wirbel brechen).
- **Druck in der Bandscheibe:** Wilke 1999 hat an einer einzigen Person gemessen. Die Lektion sagt das dazu; das Labor rechnet nur mit Kraft mal Abstand.
- **Arthrose und Training:** Lawford 2024 findet knapp 9 von 100 Punkten gegenüber Scheinbehandlung oder Zuwendung. Nur diese Zahl steht in der App, die Vergleiche mit anderen Gruppen nicht.
- **Laufen und Knie:** Die Anteile 3,5 %, 10,2 % und 13,3 % aus Alentorn-Geli 2017 im Konzept stehen nicht in der App, weil sich dafür keine frei lesbare Seite prüfen ließ. Verwendet wird Dhillon 2023 (17 Studien) ohne Prozentzahlen: Der Unterschied bei Knieschmerzen stammt fast nur aus einer der Studien.
- **Knochendichte:** Howe 2011 nennt für die Wirbelsäule 0,85 % über alle Trainingsarten und 3,2 % nur für gemischte Programme (4 Studien, 258 Frauen). Lektion und Karte sagen deshalb „meist rund 1 %“.
- **Grundbewegungen:** Das Bein im Stand nach hinten zu führen streckt die Hüfte. Die App nennt die Übung deshalb „Hüftstreckung“ und nicht „Hüftbeuge“ wie das Konzept.
- **Ausstrahlung ins Bein:** Schmerz bis in den Fuß mit Kribbeln oder Taubheit steht nach dem IQWiG als eigenes Warnzeichen im Hinweis, in der Lektion, in der Ampel, in der Werkstatt und auf einer Karte.
- **Studien, die nur als Abstract vorlagen:** Steffens 2016, Pocovi 2024, Coenen 2014, Wilke 1999, Saraceni 2020, Halonen 2024 und Swain 2020 stehen ohne Link in der App.

Stufe 3 (LB 5 und LB 6):

- **„Hilfe holen“ im Labor 5:** Das Konzept nennt eine einzige Handlung. Das Labor trennt sie in „heute noch in die Praxis“ und „112“, denn beides zu verwechseln wäre gefährlich.
- **Ein Zehntel mehr:** Schuster 2025 hat Läufe verglichen und nichts zugeteilt. Die App schreibt deshalb „kamen häufiger vor“, nennt die Grenze eine vorsichtige Faustregel dieses Kurses und überträgt sie nur mit diesem Hinweis auf Rad, Wandern und Schwimmen. Eine feste Prozentregel lehrt sie nicht.
- **„Halb so lang“ nach einem Infekt:** Faustregel dieses Kurses. Die Fristen (zwei bis drei beschwerdefreie Tage, meist 7 bis 14 Tage Pause, drei Monate nach einer Herzmuskelentzündung) stammen von der Deutschen Herzstiftung und stehen überall als fachliche Empfehlung.
- **Hitzekurve:** Temperatur und UV-Index im Schaubild gehören zu einem erfundenen Hitzetag. Geprüft ist nur, dass die UV-Strahlung mittags und die Hitze oft am Nachmittag am stärksten ist (BfS, DWD).
- **Thrombolyse:** Emberson 2014 zeigt den Nutzen bis viereinhalb Stunden. Die App nennt dazu das Blutungsrisiko und überlässt die Entscheidung der Klinik. Damit niemand wegen der Uhrzeit auf den Anruf verzichtet, sagt sie auch: Die 112 gilt Stunden später und beim Aufwachen mit Zeichen genauso. Zwei Versuche mit ausgewählten Menschen (Thomalla 2018, Nogueira 2018) zeigen, dass dann noch Behandlungen helfen können.
- **Zahlen je 10 000:** Die Merkblätter des Gemeinsamen Bundesausschusses rechnen je 1 000 Personen. Labor 6 rechnet sie auf 10 000 um, damit alle Punktefelder denselben Maßstab haben. „Weniger als 1 von 1 000“ steht dort als „höchstens 10 von 10 000“.
- **Falscher Alarm beim ersten Lungen-CT:** Das Schaubild im Merkblatt nennt für 1 000 Menschen 220 auffällige Befunde. Bei 194 gibt eine weitere Untersuchung Entwarnung, 26 bekommen eine Gewebeentnahme, und 12 davon haben Lungenkrebs. Labor 6 zeigt deshalb 1 940 und 140 von 10 000, zusammen 2 080 auffällige Befunde ohne Krebs. Die 70 Überdiagnosen in zehn Jahren stehen in der Grundlage, weil sie sich auf einen anderen Zeitraum beziehen.
- **Prostata abtasten:** Die Leistung steht im Labor, weil es sie für gesetzlich Versicherte noch gibt. Daneben steht, dass Fachleute davon abraten (Krebsinformationsdienst). Die Lektion nimmt sie als Beispiel dafür, dass ein Anspruch keine Empfehlung ist.
- **Mammographie:** Am 23.12.2026 gilt der Anspruch von 50 bis 75. Der Gemeinsame Bundesausschuss hat die Erweiterung auf 45 bis 49 beschlossen, teilnehmen können diese Frauen ab August 2027. Die Lektion nennt das, Labor 6 zeigt den heutigen Stand.
- **Reihenfolge in Labor 6:** Das Punktefeld bleibt grau, bis ein offenes Angebot gefunden ist, denn sein Titel würde die erste Frage beantworten. Eine Entscheidung zählt erst, wenn beide Zahlen richtig abgelesen sind.
- **Nutzen der Mammographie und der Lungen-CT:** Das sind Schätzungen aus Studien über Menschen, die jahrelang teilnehmen, keine Ergebnisse eines einzelnen Versuchs. Die Lektion kennzeichnet die Aussage zur Mammographie als beobachtet, Labor 6 nennt alle seine Zahlen Schätzungen.
- **Personen in Labor 6:** Sie haben nur Alter und Geschlecht und keine Namen, damit keine der fünf bekannten Personen eine Krankengeschichte bekommt.
- **Studien, die nur als Abstract vorlagen:** Ettehad 2016, Jha 2013, Bretthauer 2022, Thomalla 2018 und Nogueira 2018 stehen ohne Link in der App. Daneben ist jeweils eine Seite verlinkt, die dieselbe Aussage stützt.
- **COVID-19-Impfung:** Die STIKO hat die Empfehlung 2026 geändert. Maßgeblich ist das Epidemiologische Bulletin 28/2026, nicht ein älterer Kalender.

## 5. Bewusst nicht gelehrt

- **10 000 Schritte als Ziel:** Die Zahl stammt laut Paluch 2022 aus einer Werbekampagne in Japan. Die App zeigt eine Kurve ohne Schwelle.
- **„Sitzen ist das neue Rauchen“, „Bewegung zählt erst ab zehn Minuten“, „Sport am Abend stört den Schlaf“:** Der erste Satz kommt nicht vor. Die beiden anderen stehen nur dort, wo die Lektion sie prüft und widerlegt.
- **„Schlafhygiene“ als Behandlung:** Einzelne Regeln sind plausibel, allein empfiehlt sie die Leitlinie nicht als Behandlung einer Insomnie.
- **„Atypische“ Zeichen bei Frauen:** Brustschmerz ist bei Frauen und Männern das häufigste Zeichen eines Herzinfarkts (van Oosterhout 2020). Die App nennt weitere Zeichen, die bei Frauen häufiger dazukommen.
- **„Rücken gerade, sonst geht er kaputt“, Rückengurte, Bettruhe:** Diese Ratschläge stehen nur dort, wo die Lektion sie prüft.
- **Muskelkater oder Muskelversagen als Maß für gutes Training, feste Prozentregeln für die Steigerung:** kommen nicht vor.
- **Einbeinstand als Test für die Lebenserwartung:** Die App übt den Einbeinstand und sagt, dass seine Dauer nichts über einen einzelnen Menschen verrät.
- **„Bewegung stärkt das Immunsystem und schützt vor Erkältungen“:** In den Versuchen war die Zahl der Infekte gleich (Grande 2020). Die App sagt das und lobt Bewegung aus anderen Gründen.
- **„Vorsorge rettet Leben“ als Satz für alle Angebote:** steht nur als Werbespruch, den die Lektion prüft.
- **Impfstoffnamen, Dosierungen von Medikamenten und persönliche Risikorechner:** gehören in die Praxis.
- **Eigene Messwerte:** Die App fragt weder Schlafdauer noch Puls, Gewicht oder Schritte ab.

## 6. Grenzen der Modelle

- **Schlafdruck & innere Uhr (1a):** zeigt Richtungen, keine Messwerte. Die Zeitkonstanten formen nur die Kurve, deshalb trägt die Achse keine Zahlen. Um wie viele Minuten Licht die innere Uhr verstellt, ist von Mensch zu Mensch verschieden und steht nicht im Labor.
- **Schlafproblem-Lotse (1b) und Warnzeichen-Lotse (2a):** erfundene Fälle, keine Diagnose, keine Eingabe eigener Beschwerden.
- **Wochen-Bewegungsbudget (2b):** Die Minuten der Alltagsbausteine sind angenommen und so beschriftet. Die Zielwerte sind die der WHO. Tonis Arbeitstag steht nur zum Vergleich daneben.
- **Dosiskurve und Schrittkurve:** Beide Schaubilder zeichnen veröffentlichte Risikoverhältnisse im Maßstab. Es sind beobachtete Zusammenhänge, keine Vorhersagen für eine einzelne Person.
- **Kraft-Steigerungs-Planer (3):** Was Sam, Kim und Renate schaffen, ist erfunden. Der Plan zeigt eine mögliche Reihenfolge, kein Versprechen; das Tempo ist eine Faustregel. Mit Beschwerden oder Schmerz pausiert er immer.
- **Hebel- & Rücken-Prüfstand (4):** rechnet nur das Lastmoment der Kiste. Oberkörper, Beschleunigung und Muskelkräfte fehlen, das steht im Labor. Aus dem Lastmoment leitet er kein Verletzungsrisiko ab.
- **Belastungs-, Infekt- & Hitze-Planer (5):** vier erfundene Wochen mit festen Tagen. Die Balken zeigen Kilometer im Maßstab, keine Gesundheitswerte. Zwei Tage haben zwei richtige Antworten. Der Planer ersetzt keinen Trainingsplan und keine Untersuchung.
- **Vorsorge- & Früherkennungs-Kompass (6):** zeigt eine Auswahl der Angebote für gesetzlich Versicherte ohne besonderes Risiko, Stand 23.12.2026. Familiäre Vorbelastung, Schwangerschaft und Impfungen aus beruflichen Gründen fehlen, das steht im Labor. Die Zahlen gelten für Gruppen und sagen nichts über eine einzelne Person.

## 7. Bestehende ZAM-Karten

Die Zelle enthält weder `replaces` noch `retired_items`. Die Schulkarten zum Heben in `biologie-realschule-5` und `nt-mittelschule-5` (richtiges Heben, Getränkekiste, Haltung) bleiben nach dem Konzept (Abschnitt 6) unverändert. Die Karten zu `heben-tragen` fragen etwas anderes ab: Abstand und Lastmoment, was Schulungen bewirken, die Reihenfolge vor der Technik und die Pflicht des Arbeitgebers. Was `traegheit-besiegen` schon abfragt (Schläfrigkeit und Ermüdung, Merkmale einer Schlafstörung, Sekundenschlaf, Alkohol und Traumschlaf, „jede Bewegung zählt“, Ruhezeit nach § 5 ArbZG), und Koffein aus `gesunde-ernaehrung` kommt in den Karten nicht noch einmal vor.

Auch Stufe 3 übernimmt keine alte Karte. Langzeitschäden des Rauchens und Impfstoffarten bleiben bei `nt-mittelschule-8`, die Vorbeugung in der Jugend bei `biologie-gymnasium-10`, die W-Fragen beim Notruf bei `hsu-grundschule-4`. Die neuen Karten fragen, was Erwachsene entscheiden: die nächste lange Einheit, die Pause nach einem Infekt, die Uhrzeit bei Hitze, den FAST-Test, Messort und Grenzwert beim Blutdruck, absolute und relative Zahlen. Altersgrenzen von Früherkennung und Impfungen stehen auf keiner Karte, weil sie sich ändern.
