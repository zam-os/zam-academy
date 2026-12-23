import type { SourceRef, Stage, StudyRef } from "../model/types";

export const EDITORIAL_DATE = "2026-12-23";

export const STAGES: readonly Stage[] = [
  {
    lb: 1,
    topicCode: "etappe-1",
    title: "Schlafen",
    shortTitle: "Schlafen",
    subtitle: "Schlafdruck und innere Uhr, Schlafbedarf, Hilfe bei Schlafproblemen, Schichtdienst",
    icon: "moon",
  },
  {
    lb: 2,
    topicCode: "etappe-2",
    title: "In Bewegung kommen",
    shortTitle: "In Bewegung kommen",
    subtitle: "Sicher starten, Bewegungswoche, Schritte und Puste, weniger sitzen",
    icon: "walk",
  },
];

export interface HelplineEntry {
  readonly name: string;
  readonly contact: string;
  readonly availability: string;
  readonly is24_7: boolean;
  readonly purpose: string;
  readonly url: string;
}

/** Most urgent help first. Numbers and hours were read on the linked pages on EDITORIAL_DATE. */
export const HELPLINES: readonly HelplineEntry[] = [
  {
    name: "Notruf",
    contact: "112",
    availability: "24/7",
    is24_7: true,
    purpose:
      "Lebensgefahr: Verdacht auf Herzinfarkt oder Schlaganfall, Zusammenbruch, Bewusstlosigkeit, Hitzschlag",
    url: "https://gesund.bund.de/notfallnummern",
  },
  {
    name: "Patientenservice 116117",
    contact: "116 117",
    availability: "24/7",
    is24_7: true,
    purpose: "Dringende Beschwerden außerhalb der Sprechzeiten, die nicht lebensbedrohlich sind",
    url: "https://www.116117.de/de/aerztlicher-bereitschaftsdienst.php",
  },
  {
    name: "Psychotherapeutische Sprechstunde",
    contact: "116 117",
    availability: "24/7",
    is24_7: true,
    purpose: "Termin für ein erstes Gespräch, zum Beispiel bei länger dauernden Schlafproblemen. Ohne Überweisung möglich.",
    url: "https://www.116117.de/de/psychotherapie.php",
  },
];

/**
 * Institutional pages were opened on EDITORIAL_DATE: HTTP 200, real title read. Study pages on PMC sometimes show
 * scripts a bot check; their titles were read through the NCBI interface (docs/gesunder-koerper-quellen.md).
 */
export const SOURCES: readonly SourceRef[] = [
  {
    id: "niosh-schlafdruck",
    short: "NIOSH: Schlafdruck",
    label:
      "NIOSH: Module 2. Sleep Pressure: Homeostatic Sleep Drive",
    url: "https://archive.cdc.gov/www_cdc_gov/niosh/work-hour-training-for-nurses/longhours/mod2/11.html",
  },
  {
    id: "niosh-innere-uhr",
    short: "NIOSH: Innere Uhr",
    label:
      "NIOSH: Module 2. Circadian Rhythms",
    url: "https://archive.cdc.gov/www_cdc_gov/niosh/work-hour-training-for-nurses/longhours/mod2/13.html",
  },
  {
    id: "niosh-abendwach",
    short: "NIOSH: Wachsignal",
    label:
      "NIOSH: Module 2. Circadian Rhythms That Promote Wakefulness",
    url: "https://archive.cdc.gov/www_cdc_gov/niosh/work-hour-training-for-nurses/longhours/mod2/15.html",
  },
  {
    id: "niosh-nacht",
    short: "NIOSH: Nachtarbeit",
    label:
      "NIOSH: Module 2. Desynchronization of Homeostatic and Circadian Processes",
    url: "https://archive.cdc.gov/www_cdc_gov/niosh/work-hour-training-for-nurses/longhours/mod2/17.html",
  },
  {
    id: "niosh-licht",
    short: "NIOSH: Licht",
    label:
      "NIOSH: Module 2. Effects of Light on Circadian Rhythms",
    url: "https://archive.cdc.gov/www_cdc_gov/niosh/work-hour-training-for-nurses/longhours/mod2/19.html",
  },
  {
    id: "niosh-nachmittag",
    short: "NIOSH: Nachmittagstief",
    label:
      "NIOSH: Module 2. Afternoon Dip in Wakefulness",
    url: "https://archive.cdc.gov/www_cdc_gov/niosh/work-hour-training-for-nurses/longhours/mod2/21.html",
  },
  {
    id: "niosh-irrtuemer",
    short: "NIOSH: Irrtümer",
    label:
      "NIOSH: Module 3. Common and Critical Misconceptions and Individual Differences",
    url: "https://archive.cdc.gov/www_cdc_gov/niosh/work-hour-training-for-nurses/longhours/mod3/07.html",
  },
  {
    id: "iqwig-schlafdauer",
    short: "IQWiG: Schlafdauer",
    label:
      "IQWiG: Was ist „normaler“ Schlaf?",
    url: "https://www.gesundheitsinformation.de/was-ist-normaler-schlaf_1899.html",
  },
  {
    id: "iqwig-schlaftipps",
    short: "IQWiG: Schlafprobleme",
    label:
      "IQWiG: Was tun bei Schlafproblemen?",
    url: "https://www.gesundheitsinformation.de/was-tun-bei-schlafproblemen.html",
  },
  {
    id: "sciencedaily-warmbad",
    short: "ScienceDaily",
    label:
      "ScienceDaily: Take a bath 90 minutes before bedtime to get better sleep",
    url: "https://www.sciencedaily.com/releases/2019/07/190719173554.htm",
  },
  {
    id: "iqwig-kvt",
    short: "IQWiG: KVT",
    label:
      "IQWiG: Hilft eine kognitive Verhaltenstherapie bei Schlafstörungen?",
    url: "https://www.gesundheitsinformation.de/hilft-eine-kognitive-verhaltenstherapie-bei-schlafstoerungen.html",
  },
  {
    id: "iqwig-schlafmittel",
    short: "IQWiG: Schlafmittel",
    label:
      "IQWiG: Schlafstörung: Behandlung mit Schlaf- und Beruhigungsmitteln",
    url: "https://www.gesundheitsinformation.de/schlafstoerung-behandlung-mit-schlaf-und-beruhigungsmitteln.html",
  },
  {
    id: "iqwig-absetzen",
    short: "IQWiG: Absetzen",
    label:
      "IQWiG: Schlafstörung: Schlaf- und Beruhigungsmittel absetzen",
    url: "https://www.gesundheitsinformation.de/schlafstoerung-schlaf-und-beruhigungsmittel-absetzen.html",
  },
  {
    id: "iqwig-schlafapnoe",
    short: "IQWiG: Schlafapnoe",
    label:
      "IQWiG: Obstruktive Schlafapnoe",
    url: "https://www.gesundheitsinformation.de/obstruktive-schlafapnoe.html",
  },
  {
    id: "iqwig-ruecken",
    short: "IQWiG: Rücken",
    label:
      "IQWiG: Rückenschmerzen: Wann zur Ärztin oder zum Arzt?",
    url: "https://www.gesundheitsinformation.de/rueckenschmerzen-wann-zur-aerztin-oder-zum-arzt.html",
  },
  {
    id: "dguv-schicht",
    short: "DGUV",
    label:
      "DGUV Information 206-027: Leben mit Schichtarbeit – Tipps für Beschäftigte (PDF)",
    url: "https://publikationen.dguv.de/widgets/pdf/download/article/3551",
  },
  {
    id: "runter-vom-gas",
    short: "Runter vom Gas",
    label:
      "Runter vom Gas: Unfallursache: Müdigkeit am Steuer",
    url: "https://www.runtervomgas.de/ratgeber-und-service/unfallursachen/muedigkeit-am-steuer/",
  },
  {
    id: "arbzg-2",
    short: "§ 2 ArbZG",
    label:
      "Arbeitszeitgesetz: § 2 Begriffsbestimmungen",
    url: "https://www.gesetze-im-internet.de/arbzg/__2.html",
  },
  {
    id: "arbzg-6",
    short: "§ 6 ArbZG",
    label:
      "Arbeitszeitgesetz: § 6 Nacht- und Schichtarbeit",
    url: "https://www.gesetze-im-internet.de/arbzg/__6.html",
  },
  {
    id: "gbund-herzinfarkt",
    short: "gesund.bund.de: Herzinfarkt",
    label:
      "gesund.bund.de: Herzinfarkt: Ursachen, Behandlung, Rehabilitation",
    url: "https://gesund.bund.de/herzinfarkt",
  },
  {
    id: "gbund-khk",
    short: "gesund.bund.de: Herzkranzgefäße",
    label:
      "gesund.bund.de: Koronare Herzkrankheit: Ursachen, Therapie",
    url: "https://gesund.bund.de/koronare-herzkrankheit",
  },
  {
    id: "gbund-schlaganfall",
    short: "gesund.bund.de: Schlaganfall",
    label:
      "gesund.bund.de: Schlaganfall: Symptome und Behandlung",
    url: "https://gesund.bund.de/schlaganfall",
  },
  {
    id: "gbund-hitze",
    short: "gesund.bund.de: Hitze",
    label:
      "gesund.bund.de: Auswirkungen von Hitze auf die Gesundheit",
    url: "https://gesund.bund.de/hitze-und-gesundheit",
  },
  {
    id: "fast-test",
    short: "Schlaganfall-Hilfe",
    label:
      "Stiftung Deutsche Schlaganfall-Hilfe: Der FAST-Test: Schnell einen Schlaganfall erkennen!",
    url: "https://www.schlaganfall-hilfe.de/de/verstehen-vermeiden/schlaganfall-erkennen/fast-test",
  },
  {
    id: "grc-2025",
    short: "GRC 2025",
    label:
      "Deutscher Rat für Wiederbelebung: Pressemitteilung zu den Leitlinien 2025 (PDF)",
    url: "https://www.grc-org.de/files/Pressreleases/document/GRC_Pressemitteilung_Leitlinien_final.pdf",
  },
  {
    id: "drk-reanimation",
    short: "DRK 2026",
    label:
      "Deutsches Rotes Kreuz: Rundschreiben zur neuen Reanimationsleitlinie, Mai 2026 (PDF)",
    url: "https://jugendrotkreuz.de/fileadmin/user_upload/Bundesleitungsbriefe_und_Rundschreiben/Mediathek_Rundschreiben_2026/2026-05-06_B_Anlage_DRK-RS_Reanimationsleitlinie.pdf",
  },
  {
    id: "hs-ausdauer",
    short: "Herzstiftung: Ausdauer",
    label:
      "Deutsche Herzstiftung: Ausdauer für Einsteiger: Was Sie wissen müssen",
    url: "https://herzstiftung.de/ihre-herzgesundheit/gesund-bleiben/sport-und-bewegungsmangel/ausdauer-fuer-einsteiger",
  },
  {
    id: "hs-infekt",
    short: "Herzstiftung: Infekt",
    label:
      "Deutsche Herzstiftung: Wann ist Sport nach Erkältungen wieder ratsam?",
    url: "https://herzstiftung.de/herz-sprechstunde/alle-fragen/sport-nach-erkaeltung",
  },
  {
    id: "hs-myokarditis",
    short: "Herzstiftung: Herzmuskel",
    label:
      "Deutsche Herzstiftung: Symptome einer Herzmuskelentzündung",
    url: "https://herzstiftung.de/infos-zu-herzerkrankungen/herzmuskelentzuendung/symptome",
  },
  {
    id: "cochrane-muskelkater",
    short: "Cochrane 2011",
    label:
      "Cochrane: Stretching to prevent or reduce muscle soreness after exercise (Herbert et al., CD004577)",
    url: "https://www.cochrane.org/evidence/CD004577_stretching-prevent-or-reduce-muscle-soreness-after-exercise",
  },
  {
    id: "who-bewegung",
    short: "WHO",
    label:
      "WHO: Physical activity (Fact sheet)",
    url: "https://www.who.int/news-room/fact-sheets/detail/physical-activity",
  },
  {
    id: "who-europa",
    short: "WHO Europa",
    label:
      "WHO Europa: Physical activity (Fact sheet)",
    url: "https://www.who.int/europe/news-room/fact-sheets/item/physical-activity",
  },
  {
    id: "nhs-bewegung",
    short: "NHS",
    label:
      "NHS: Physical activity guidelines for adults aged 19 to 64",
    url: "https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/",
  },
  {
    id: "columbia-pausen",
    short: "Columbia University",
    label:
      "Columbia University: Rx for Prolonged Sitting: A Five-Minute Stroll Every Half Hour",
    url: "https://www.cuimc.columbia.edu/news/rx-prolonged-sitting-five-minute-stroll-every-half-hour",
  },
  {
    id: "bmj-snacks",
    short: "BMJ Group",
    label:
      "BMJ Group: Exercise snacks may boost cardiorespiratory fitness of physically inactive adults",
    url: "https://bmjgroup.com/exercise-snacks-may-boost-cardiorespiratory-fitness-of-physically-inactive-adults/",
  },
  {
    id: "borbely-2016",
    short: "Borbély 2016",
    label:
      "Borbély, A. A. et al. (2016): The two-process model of sleep regulation: a reappraisal. Journal of Sleep Research 25(2), 131–143. DOI 10.1111/jsr.12371",
    url: "https://scholarlypublications.universiteitleiden.nl/handle/1887/112704",
  },
  {
    id: "chang-2015",
    short: "Chang 2015",
    label:
      "Chang, A.-M. et al. (2015): Evening use of light-emitting eReaders negatively affects sleep, circadian timing, and next-morning alertness. Proceedings of the National Academy of Sciences 112(4), 1232–1237. DOI 10.1073/pnas.1418490112",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4313820/",
  },
  {
    id: "brown-2022",
    short: "Brown 2022",
    label:
      "Brown, T. M. et al. (2022): Recommendations for daytime, evening, and nighttime indoor light exposure to best support physiology, sleep, and wakefulness in healthy adults. PLOS Biology 20(3), e3001571. DOI 10.1371/journal.pbio.3001571",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8929548/",
  },
  {
    id: "dutheil-2021",
    short: "Dutheil 2021",
    label:
      "Dutheil, F. et al. (2021): Effects of a Short Daytime Nap on the Cognitive Performance: A Systematic Review and Meta-Analysis. International Journal of Environmental Research and Public Health 18(19), 10212. DOI 10.3390/ijerph181910212",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8507757/",
  },
  {
    id: "windred-2024",
    short: "Windred 2024",
    label:
      "Windred, D. P. et al. (2024): Sleep regularity is a stronger predictor of mortality risk than sleep duration: A prospective cohort study. Sleep 47(1), zsad253. DOI 10.1093/sleep/zsad253",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10782501/",
  },
  {
    id: "yin-2017",
    short: "Yin 2017",
    label:
      "Yin, J. et al. (2017): Relationship of Sleep Duration With All-Cause Mortality and Cardiovascular Events: A Systematic Review and Dose-Response Meta-Analysis of Prospective Cohort Studies. Journal of the American Heart Association 6(9), e005947. DOI 10.1161/JAHA.117.005947",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5634263/",
  },
  {
    id: "vandongen-2003",
    short: "Van Dongen 2003",
    label:
      "Van Dongen, H. P. et al. (2003): The Cumulative Cost of Additional Wakefulness: Dose-Response Effects on Neurobehavioral Functions and Sleep Physiology From Chronic Sleep Restriction and Total Sleep Deprivation. Sleep 26(2), 117–126. DOI 10.1093/sleep/26.2.117",
    url: "https://www.med.upenn.edu/uep/assets/user-content/documents/VanDongen_etal_Sleep_26_2_2003.pdf",
  },
  {
    id: "irish-2015",
    short: "Irish 2015",
    label:
      "Irish, L. A. et al. (2015): The role of sleep hygiene in promoting public health: A review of empirical evidence. Sleep Medicine Reviews 22, 23–36. DOI 10.1016/j.smrv.2014.10.001",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4400203/",
  },
  {
    id: "stutz-2019",
    short: "Stutz 2019",
    label:
      "Stutz, J. et al. (2019): Effects of Evening Exercise on Sleep in Healthy Participants: A Systematic Review and Meta-Analysis. Sports Medicine 49(2), 269–287. DOI 10.1007/s40279-018-1015-0",
    url: "https://www.research-collection.ethz.ch/entities/publication/23a2c653-9ac8-4455-bbd4-1d2eb502377d",
  },
  {
    id: "baron-2017",
    short: "Baron 2017",
    label:
      "Baron, K. G. et al. (2017): Orthosomnia: Are Some Patients Taking the Quantified Self Too Far? Journal of Clinical Sleep Medicine 13(2), 351–354. DOI 10.5664/jcsm.6472",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5263088/",
  },
  {
    id: "edinger-2021",
    short: "Edinger 2021",
    label:
      "Edinger, J. D. et al. (2021): Behavioral and psychological treatments for chronic insomnia disorder in adults: an American Academy of Sleep Medicine clinical practice guideline. Journal of Clinical Sleep Medicine 17(2), 255–262. DOI 10.5664/jcsm.8986",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7853203/",
  },
  {
    id: "benjafield-2019",
    short: "Benjafield 2019",
    label:
      "Benjafield, A. V. et al. (2019): Estimation of the global prevalence and burden of obstructive sleep apnoea: a literature-based analysis. The Lancet Respiratory Medicine 7(8), 687–698. DOI 10.1016/S2213-2600(19)30198-5",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7007763/",
  },
  {
    id: "shriane-2023",
    short: "Shriane 2023",
    label:
      "Shriane, A. E. et al. (2023): Healthy sleep practices for shift workers: consensus sleep hygiene guidelines using a Delphi methodology. Sleep 46(12), zsad182. DOI 10.1093/sleep/zsad182",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10710992/",
  },
  {
    id: "torquati-2018",
    short: "Torquati 2018",
    label:
      "Torquati, L. et al. (2018): Shift work and the risk of cardiovascular disease. A systematic review and meta-analysis including dose–response relationship. Scandinavian Journal of Work, Environment & Health 44(3), 229–238. DOI 10.5271/sjweh.3700",
    url: "https://www.sjweh.fi/Shift-work-and-the-risk-of-cardiovascular-disease-A-systematic-review-and-meta-analysis,237999,0,2.html",
  },
  {
    id: "thompson-2007",
    short: "Thompson 2007",
    label:
      "Thompson, P. D. et al. (2007): Exercise and Acute Cardiovascular Events: Placing the Risks Into Perspective: A Scientific Statement From the American Heart Association Council on Nutrition, Physical Activity, and Metabolism and the Council on Clinical Cardiology. Circulation 115(17), 2358–2368. DOI 10.1161/CIRCULATIONAHA.107.181485",
    url: "https://scholarcommons.sc.edu/sph_epidemiology_biostatistics_facpub/340/",
  },
  {
    id: "riebe-2015",
    short: "Riebe 2015",
    label:
      "Riebe, D. et al. (2015): Updating ACSM’s Recommendations for Exercise Preparticipation Health Screening. Medicine & Science in Sports & Exercise 47(11), 2473–2479. DOI 10.1249/MSS.0000000000000664",
    url: "https://digitalcommons.uri.edu/kinesiology_facpubs/180/",
  },
  {
    id: "vanoosterhout-2020",
    short: "van Oosterhout 2020",
    label:
      "van Oosterhout, R. E. M. et al. (2020): Sex Differences in Symptom Presentation in Acute Coronary Syndromes: A Systematic Review and Meta-analysis. Journal of the American Heart Association 9(9), e014733. DOI 10.1161/JAHA.119.014733",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7428564/",
  },
  {
    id: "bull-2020",
    short: "Bull 2020",
    label:
      "Bull, F. C. et al. (2020): World Health Organization 2020 guidelines on physical activity and sedentary behaviour. British Journal of Sports Medicine 54(24), 1451–1462. DOI 10.1136/bjsports-2020-102955",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7719906/",
  },
  {
    id: "sherrington-2019",
    short: "Sherrington 2019",
    label:
      "Sherrington, C. et al. (2019): Exercise for preventing falls in older people living in the community. Cochrane Database of Systematic Reviews 2019(1), CD012424.pub2. DOI 10.1002/14651858.CD012424.pub2",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6360922/",
  },
  {
    id: "arem-2015",
    short: "Arem 2015",
    label:
      "Arem, H. et al. (2015): Leisure Time Physical Activity and Mortality: A Detailed Pooled Analysis of the Dose-Response Relationship. JAMA Internal Medicine 175(6), 959. DOI 10.1001/jamainternmed.2015.0533",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4451435/",
  },
  {
    id: "jakicic-2019",
    short: "Jakicic 2019",
    label:
      "Jakicic, J. M. et al. (2019): Association between Bout Duration of Physical Activity and Health: Systematic Review. Medicine & Science in Sports & Exercise 51(6), 1213–1219. DOI 10.1249/MSS.0000000000001933",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6527142/",
  },
  {
    id: "dossantos-2022",
    short: "dos Santos 2022",
    label:
      "dos Santos, M. et al. (2022): Association of the “Weekend Warrior” and Other Leisure-time Physical Activity Patterns With All-Cause and Cause-Specific Mortality: A Nationwide Cohort Study. JAMA Internal Medicine 182(8), 840. DOI 10.1001/jamainternmed.2022.2488",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9257680/",
  },
  {
    id: "paluch-2022",
    short: "Paluch 2022",
    label:
      "Paluch, A. E. et al. (2022): Daily steps and all-cause mortality: a meta-analysis of 15 international cohorts. The Lancet Public Health 7(3), e219–e228. DOI 10.1016/S2468-2667(21)00302-9",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9289978/",
  },
  {
    id: "chaudhry-2020",
    short: "Chaudhry 2020",
    label:
      "Chaudhry, U. A. R. et al. (2020): The effects of step-count monitoring interventions on physical activity: systematic review and meta-analysis of community-based randomised controlled trials in adults. International Journal of Behavioral Nutrition and Physical Activity 17, 129. DOI 10.1186/s12966-020-01020-8",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7545847/",
  },
  {
    id: "ekelund-2019",
    short: "Ekelund 2019",
    label:
      "Ekelund, U. et al. (2019): Dose-response associations between accelerometry measured physical activity and sedentary time and all cause mortality: systematic review and harmonised meta-analysis. BMJ 366, l4570. DOI 10.1136/bmj.l4570",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6699591/",
  },
  {
    id: "buffey-2022",
    short: "Buffey 2022",
    label:
      "Buffey, A. J. et al. (2022): The Acute Effects of Interrupting Prolonged Sitting Time in Adults with Standing and Light-Intensity Walking on Biomarkers of Cardiometabolic Health in Adults: A Systematic Review and Meta-analysis. Sports Medicine 52(8), 1765–1787. DOI 10.1007/s40279-022-01649-4",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9325803/",
  },
  {
    id: "shrestha-2018",
    short: "Shrestha 2018",
    label:
      "Shrestha, N. et al. (2018): Workplace interventions for reducing sitting at work. Cochrane Database of Systematic Reviews 2018(12), CD010912.pub5. DOI 10.1002/14651858.CD010912.pub5",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6517221/",
  },
  {
    id: "celis-2017",
    short: "Celis-Morales 2017",
    label:
      "Celis-Morales, C. A. et al. (2017): Association between active commuting and incident cardiovascular disease, cancer, and mortality: prospective cohort study. BMJ 357, j1456. DOI 10.1136/bmj.j1456",
    url: "https://eprints.gla.ac.uk/138376/",
  },
  {
    id: "stamatakis-2022",
    short: "Stamatakis 2022",
    label:
      "Stamatakis, E. et al. (2022): Association of wearable device-measured vigorous intermittent lifestyle physical activity with mortality. Nature Medicine 28(12), 2521–2529. DOI 10.1038/s41591-022-02100-x",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9800274/",
  },
  {
    id: "holtermann-2021",
    short: "Holtermann 2021",
    label:
      "Holtermann, A. et al. (2021): The physical activity paradox in cardiovascular disease and all-cause mortality: the contemporary Copenhagen General Population Study with 104 046 adults. European Heart Journal 42(15), 1499–1511. DOI 10.1093/eurheartj/ehab087",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8046503/",
  },
];

/** Studies whose abstract was read, but which have no freely readable page that could be checked. */
export const STUDIES_WITHOUT_PAGE: readonly StudyRef[] = [
  {
    id: "haghayegh-2019",
    short: "Haghayegh 2019",
    label:
      "Haghayegh, S. et al. (2019): Before-bedtime passive body heating by warm shower or bath to improve sleep: A systematic review and meta-analysis. Sleep Medicine Reviews 46, 124–135. DOI 10.1016/j.smrv.2019.04.008",
  },
  {
    id: "vanstraten-2018",
    short: "van Straten 2018",
    label:
      "van Straten, A. et al. (2018): Cognitive and behavioral therapies in the treatment of insomnia: A meta-analysis. Sleep Medicine Reviews 38, 3–16. DOI 10.1016/j.smrv.2017.02.001",
  },
  {
    id: "riemann-2023",
    short: "Riemann 2023",
    label:
      "Riemann, D. et al. (2023): The European Insomnia Guideline: An update on the diagnosis and treatment of insomnia 2023. Journal of Sleep Research 32(6), e14035. DOI 10.1111/jsr.14035",
  },
  {
    id: "hasselqvist-2015",
    short: "Hasselqvist-Ax 2015",
    label:
      "Hasselqvist-Ax, I. et al. (2015): Early Cardiopulmonary Resuscitation in Out-of-Hospital Cardiac Arrest. New England Journal of Medicine 372(24), 2307–2315. DOI 10.1056/NEJMoa1405796",
  },
  {
    id: "ekelund-2016",
    short: "Ekelund 2016",
    label:
      "Ekelund, U. et al. (2016): Does physical activity attenuate, or even eliminate, the detrimental association of sitting time with mortality? A harmonised meta-analysis of data from more than 1 million men and women. The Lancet 388(10051), 1302–1310. DOI 10.1016/S0140-6736(16)30370-1",
  },
  {
    id: "duran-2023",
    short: "Duran 2023",
    label:
      "Duran, A. T. et al. (2023): Breaking Up Prolonged Sitting to Improve Cardiometabolic Risk: Dose–Response Analysis of a Randomized Crossover Trial. Medicine & Science in Sports & Exercise 55(5), 847–855. DOI 10.1249/MSS.0000000000003109",
  },
  {
    id: "rodriguez-2026",
    short: "Rodríguez 2026",
    label:
      "Rodríguez, M. Á. et al. (2026): Effect of exercise snacks on fitness and cardiometabolic health in physically inactive individuals: systematic review and meta-analysis. British Journal of Sports Medicine 60(2), 133–141. DOI 10.1136/bjsports-2025-110027",
  },
];

/** Glossary, in alphabetical order. */
export const TERMS: readonly (readonly [string, string])[] = [
  [
    "Aerobe Bewegung oder Ausdauer",
    "Bewegung, bei der Herz und Atmung über Minuten schneller arbeiten, zum Beispiel zügiges Gehen, Radfahren oder Schwimmen.",
  ],
  [
    "Akutes Koronarsyndrom",
    "Sammelname für Herzinfarkt und seine Vorstufe. Ein Herzkranzgefäß ist plötzlich stark verengt oder verschlossen.",
  ],
  [
    "Benzodiazepine und Z-Substanzen",
    "Verschreibungspflichtige Schlafmittel. Sie können schnell abhängig machen und sind höchstens für wenige Wochen gedacht.",
  ],
  [
    "Beobachteter Zusammenhang",
    "Zwei Dinge treten gemeinsam auf. Ob das eine das andere verursacht, bleibt dabei offen.",
  ],
  [
    "Bewegungsparadox",
    "Beobachtung, dass viel Bewegung in der Freizeit mit einem niedrigeren, sehr schwere körperliche Arbeit aber mit einem höheren Risiko einhergeht.",
  ],
  [
    "Defibrillator (AED)",
    "Gerät für Laien, das bei einem Herzstillstand den Rhythmus prüft, Anweisungen gibt und wenn nötig einen Stromstoß abgibt.",
  ],
  [
    "Innere Uhr",
    "Körpereigener Rhythmus von ungefähr 24 Stunden. Er steuert, wann du wach und wann du müde wirst.",
  ],
  [
    "Insomnie",
    "Schlafstörung mit schlechtem Ein- oder Durchschlafen an mindestens drei Nächten pro Woche über mehr als einen Monat und Folgen am Tag.",
  ],
  [
    "KVT-I",
    "Kognitive Verhaltenstherapie für Insomnie. Leitlinien empfehlen sie bei Erwachsenen als erste Behandlung.",
  ],
  [
    "Leitstelle",
    "Hier landet dein Anruf bei der 112. Die Leitstelle schickt Hilfe und sagt dir am Telefon, was du tun sollst.",
  ],
  [
    "Mäßig anstrengend",
    "Du kannst dabei noch sprechen, aber nicht mehr singen. Herz und Atem gehen schneller.",
  ],
  [
    "Muskelkater",
    "Schmerz in einem ungewohnt belasteten Muskel, der meist ein bis zwei Tage später kommt und von allein vergeht.",
  ],
  [
    "Nachtarbeitnehmende",
    "Wer normalerweise Nachtarbeit in Wechselschicht leistet oder an mindestens 48 Tagen im Jahr nachts arbeitet (§ 2 Abs. 5 ArbZG).",
  ],
  [
    "Schlafapnoe",
    "Der Atem setzt im Schlaf immer wieder für mehr als zehn Sekunden aus. Typisch sind lautes Schnarchen und starke Müdigkeit am Tag.",
  ],
  [
    "Schlafdruck",
    "Bedürfnis nach Schlaf, das mit jeder wachen Stunde wächst und im Schlaf sinkt.",
  ],
  [
    "Schlafregeln (Schlafhygiene)",
    "Tipps wie dunkel, kühl und regelmäßig. Sie sind oft sinnvoll, ersetzen bei einer Schlafstörung aber keine Behandlung.",
  ],
  [
    "Sehr anstrengend",
    "Du schaffst nur noch ein paar Wörter, bevor du Luft holen musst. Eine Minute davon zählt ungefähr wie zwei mäßig anstrengende.",
  ],
  [
    "Sprechtest",
    "Einfaches Maß für Anstrengung: singen, sprechen oder nur noch einzelne Wörter.",
  ],
  [
    "Zeitgeber",
    "Signal, das die innere Uhr stellt. Das stärkste ist Licht.",
  ],
];
