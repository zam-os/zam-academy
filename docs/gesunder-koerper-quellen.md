# Quellen- und Evidenzprotokoll: `gesunder-koerper` (Stufe 1 · LB 1 und LB 2)

- **Stand der Live-Prüfung:** `2026-12-23`
- **Paketversion:** `0.0` (8 Lektionen, 4 Hauptlabore, 32 ZAM-Karten)
- **Konzeptgrundlage:** [docs/plans/2026-12-23-gesunder-koerper-konzept.md](plans/2026-12-23-gesunder-koerper-konzept.md)

## 1. Verlinkte Seiten in App, `coverage.json` und `cell.json` (65 URLs)

Alle 65 Adressen wurden am 2026-12-23 mit `curl -sL -A "Mozilla/5.0"` abgerufen. Alle antworteten mit HTTP 200 ohne Weiterleitung auf eine andere Adresse. Gelesen wurde der HTML-`<title>`, bei 4 PDF-Dateien stattdessen das Dokument selbst. 14 PMC-Seiten zeigten dem Skript beim letzten Abruf eine Bot-Abfrage statt des Titels. Diese Abfrage wurde nicht umgangen: Ihr Titel stammt aus den öffentlichen Schnittstellen des NCBI (bei `chaudhry-2020` von Europe PMC) und ist so gekennzeichnet.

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

## 2. Studien ohne frei prüfbare Seite (7, nur mit DOI genannt)

Diese Arbeiten stehen in der App ohne Link. Keine Kernaussage stützt sich nur auf sie: Ein Test verlangt für jede Aussage mindestens eine verlinkte Quelle aus Abschnitt 1.

- `haghayegh-2019`: Haghayegh, S. et al. (2019): Before-bedtime passive body heating by warm shower or bath to improve sleep: A systematic review and meta-analysis. Sleep Medicine Reviews 46, 124–135. DOI 10.1016/j.smrv.2019.04.008
- `vanstraten-2018`: van Straten, A. et al. (2018): Cognitive and behavioral therapies in the treatment of insomnia: A meta-analysis. Sleep Medicine Reviews 38, 3–16. DOI 10.1016/j.smrv.2017.02.001
- `riemann-2023`: Riemann, D. et al. (2023): The European Insomnia Guideline: An update on the diagnosis and treatment of insomnia 2023. Journal of Sleep Research 32(6), e14035. DOI 10.1111/jsr.14035
- `hasselqvist-2015`: Hasselqvist-Ax, I. et al. (2015): Early Cardiopulmonary Resuscitation in Out-of-Hospital Cardiac Arrest. New England Journal of Medicine 372(24), 2307–2315. DOI 10.1056/NEJMoa1405796
- `ekelund-2016`: Ekelund, U. et al. (2016): Does physical activity attenuate, or even eliminate, the detrimental association of sitting time with mortality? A harmonised meta-analysis of data from more than 1 million men and women. The Lancet 388(10051), 1302–1310. DOI 10.1016/S0140-6736(16)30370-1
- `duran-2023`: Duran, A. T. et al. (2023): Breaking Up Prolonged Sitting to Improve Cardiometabolic Risk: Dose–Response Analysis of a Randomized Crossover Trial. Medicine & Science in Sports & Exercise 55(5), 847–855. DOI 10.1249/MSS.0000000000003109
- `rodriguez-2026`: Rodríguez, M. Á. et al. (2026): Effect of exercise snacks on fitness and cardiometabolic health in physically inactive individuals: systematic review and meta-analysis. British Journal of Sports Medicine 60(2), 133–141. DOI 10.1136/bjsports-2025-110027

## 3. Wie die App die Sicherheit von Aussagen zeigt

Unter jedem Absatz stehen die Kernaussagen mit einer von vier Angaben und der Quelle.

- **in Experimenten geprüft:** Verglichen wurde mit einer anderen Bedingung oder Gruppe.
- **in Daten beobachtet:** Gezählt, geschätzt oder verglichen wurde, ohne einzugreifen. Bei Zusammenhängen bleibt die Ursache offen. Das Konzept nennt diese Angabe „Zusammenhang beobachtet“; so passte sie nicht zu Häufigkeiten.
- **fachliche Empfehlung:** Fachleute, Leitlinien oder Behörden raten dazu oder ordnen es so ein.
- **rechtlich geregelt:** Es steht in einem Gesetz, hier in §§ 2 und 6 des Arbeitszeitgesetzes.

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

## 5. Bewusst nicht gelehrt

- **10 000 Schritte als Ziel:** Die Zahl stammt laut Paluch 2022 aus einer Werbekampagne in Japan. Die App zeigt eine Kurve ohne Schwelle.
- **„Sitzen ist das neue Rauchen“, „Bewegung zählt erst ab zehn Minuten“, „Sport am Abend stört den Schlaf“:** Der erste Satz kommt nicht vor. Die beiden anderen stehen nur dort, wo die Lektion sie prüft und widerlegt.
- **„Schlafhygiene“ als Behandlung:** Einzelne Regeln sind plausibel, allein empfiehlt sie die Leitlinie nicht als Behandlung einer Insomnie.
- **„Atypische“ Zeichen bei Frauen:** Brustschmerz ist bei Frauen und Männern das häufigste Zeichen eines Herzinfarkts (van Oosterhout 2020). Die App nennt weitere Zeichen, die bei Frauen häufiger dazukommen.
- **Eigene Messwerte:** Die App fragt weder Schlafdauer noch Puls, Gewicht oder Schritte ab.

## 6. Grenzen der Modelle

- **Schlafdruck & innere Uhr (1a):** zeigt Richtungen, keine Messwerte. Die Zeitkonstanten formen nur die Kurve, deshalb trägt die Achse keine Zahlen. Um wie viele Minuten Licht die innere Uhr verstellt, ist von Mensch zu Mensch verschieden und steht nicht im Labor.
- **Schlafproblem-Lotse (1b) und Warnzeichen-Lotse (2a):** erfundene Fälle, keine Diagnose, keine Eingabe eigener Beschwerden.
- **Wochen-Bewegungsbudget (2b):** Die Minuten der Alltagsbausteine sind angenommen und so beschriftet. Die Zielwerte sind die der WHO. Tonis Arbeitstag steht nur zum Vergleich daneben.
- **Dosiskurve und Schrittkurve:** Beide Schaubilder zeichnen veröffentlichte Risikoverhältnisse im Maßstab. Es sind beobachtete Zusammenhänge, keine Vorhersagen für eine einzelne Person.

## 7. Bestehende ZAM-Karten

Die Zelle enthält weder `replaces` noch `retired_items`. Die Schulkarten zum Heben in `biologie-realschule-5` und `nt-mittelschule-5` bleiben nach dem Konzept (Abschnitt 6) unverändert; Stufe 1 fragt das Heben nicht ab. Was `traegheit-besiegen` schon abfragt (Schläfrigkeit und Ermüdung, Merkmale einer Schlafstörung, Sekundenschlaf, Alkohol und Traumschlaf, „jede Bewegung zählt“, Ruhezeit nach § 5 ArbZG), und Koffein aus `gesunde-ernaehrung` kommt in den Karten nicht noch einmal vor.
