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
  {
    lb: 3,
    topicCode: "etappe-3",
    title: "Grundkraft",
    shortTitle: "Grundkraft",
    subtitle: "Kleine Dosis, fünf Grundbewegungen, Schritt für Schritt steigern, Gleichgewicht",
    icon: "strength",
  },
  {
    lb: 4,
    topicCode: "etappe-4",
    title: "Rücken & Gelenke",
    shortTitle: "Rücken & Gelenke",
    subtitle: "Rückenschmerz verstehen, aktiv bleiben, Lasten bewegen, Schreibtisch und Knie",
    icon: "spine",
  },
  {
    lb: 5,
    topicCode: "etappe-5",
    title: "Belastung steuern",
    shortTitle: "Belastung steuern",
    subtitle: "Langsam steigern, nach einem Infekt zurückkommen, Hitze und Sonne einplanen",
    icon: "sun",
  },
  {
    lb: 6,
    topicCode: "etappe-6",
    title: "Notfälle & Vorsorge",
    shortTitle: "Notfälle & Vorsorge",
    subtitle: "Die ersten Minuten, Blutdruck und Rauchstopp, Früherkennung informiert wählen",
    icon: "heart",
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
  {
    id: "who-kreuzschmerz",
    short: "WHO: Kreuzschmerz",
    label:
      "WHO: Low back pain (Fact sheet)",
    url: "https://www.who.int/news-room/fact-sheets/detail/low-back-pain",
  },
  {
    id: "who-rueckenleitlinie",
    short: "WHO 2023: Kreuzschmerz-Leitlinie",
    label:
      "WHO: WHO releases guidelines on chronic low back pain (7. Dezember 2023)",
    url: "https://www.who.int/news/item/07-12-2023-who-releases-guidelines-on-chronic-low-back-pain",
  },
  {
    id: "iqwig-kreuzschmerz",
    short: "IQWiG: Rückenschmerzen",
    label:
      "IQWiG: Rücken- und Kreuzschmerzen",
    url: "https://www.gesundheitsinformation.de/ruecken-und-kreuzschmerzen.html",
  },
  {
    id: "iqwig-ruecken-bewegung",
    short: "IQWiG: Bewegung bei Rückenschmerz",
    label:
      "IQWiG: Warum Bewegung bei Rückenschmerzen wichtig ist",
    url: "https://www.gesundheitsinformation.de/warum-bewegung-bei-rueckenschmerzen-wichtig-ist.html",
  },
  {
    id: "iqwig-nacken",
    short: "IQWiG: Nackenschmerzen",
    label:
      "IQWiG: Nackenschmerzen",
    url: "https://www.gesundheitsinformation.de/nackenschmerzen.html",
  },
  {
    id: "iqwig-knie",
    short: "IQWiG: Kniearthrose",
    label:
      "IQWiG: Kniearthrose (Gonarthrose)",
    url: "https://www.gesundheitsinformation.de/kniearthrose-gonarthrose.html",
  },
  {
    id: "iqwig-knie-uebungen",
    short: "IQWiG: Knie stärken",
    label:
      "IQWiG: Was kann ich selbst tun, um meine Knie zu stärken?",
    url: "https://www.gesundheitsinformation.de/was-kann-ich-selbst-tun-um-meine-knie-zu-staerken.html",
  },
  {
    id: "iqwig-osteoporose",
    short: "IQWiG: Osteoporose",
    label:
      "IQWiG: Osteoporose und Knochenbrüche",
    url: "https://www.gesundheitsinformation.de/osteoporose-und-knochenbrueche.html",
  },
  {
    id: "iqwig-knochen",
    short: "IQWiG: Knochen stärken",
    label:
      "IQWiG: Die Knochen stärken und Brüchen vorbeugen",
    url: "https://www.gesundheitsinformation.de/die-knochen-staerken-und-bruechen-vorbeugen.html",
  },
  {
    id: "degam-2026",
    short: "DEGAM 2026",
    label:
      "DEGAM Guidelines: Protection against the overuse and underuse of health care – deciding together (englische Kurzfassung 2026, PDF)",
    url: "https://www.degam.de/files/Inhalte/Leitlinien-Inhalte/Dokumente/DEGAM-S2-Leitlinien/053-045%20Schutz%20vor%20Ueber-und%20Unterversorgung/oeffentlich/7-aktualisierung/degam-ll-schutz-ueberunterversorgung-2026-en-kurz-rz_300326.pdf",
  },
  {
    id: "dguv-208-033",
    short: "DGUV Information 208-033",
    label:
      "DGUV Information 208-033: Muskel-Skelett-Belastungen – erkennen und beurteilen (Fassung Februar 2023, PDF)",
    url: "https://publikationen.dguv.de/widgets/pdf/download/article/458",
  },
  {
    id: "lasthandhabv-2",
    short: "§ 2 LasthandhabV",
    label:
      "§ 2 LasthandhabV: Maßnahmen",
    url: "https://www.gesetze-im-internet.de/lasthandhabv/__2.html",
  },
  {
    id: "lasthandhabv-4",
    short: "§ 4 LasthandhabV",
    label:
      "§ 4 LasthandhabV: Unterweisung",
    url: "https://www.gesetze-im-internet.de/lasthandhabv/__4.html",
  },
  {
    id: "lasthandhabv-anhang",
    short: "Anhang LasthandhabV",
    label:
      "Anhang LasthandhabV: Merkmale einer Gefährdung",
    url: "https://www.gesetze-im-internet.de/lasthandhabv/anhang.html",
  },
  {
    id: "arbstaettv-anhang",
    short: "Anhang Nr. 6.1 ArbStättV",
    label:
      "Anhang ArbStättV, Nr. 6.1: Allgemeine Anforderungen an Bildschirmarbeitsplätze",
    url: "https://www.gesetze-im-internet.de/arbst_ttv_2004/anhang.html",
  },
  {
    id: "nhs-kraft",
    short: "NHS: Kraft und Beweglichkeit",
    label:
      "NHS: How to improve your strength and flexibility",
    url: "https://www.nhs.uk/live-well/exercise/how-to-improve-strength-flexibility/",
  },
  {
    id: "nhs-kraftuebungen",
    short: "NHS: Kraftübungen",
    label:
      "NHS: Strength exercises",
    url: "https://www.nhs.uk/live-well/exercise/strength-exercises/",
  },
  {
    id: "nhs-gleichgewicht",
    short: "NHS: Gleichgewichtsübungen",
    label:
      "NHS: Balance exercises",
    url: "https://www.nhs.uk/live-well/exercise/balance-exercises/",
  },
  {
    id: "nhs-nach-geburt",
    short: "NHS: Bewegung nach der Geburt",
    label:
      "NHS: Keeping fit and healthy with a baby",
    url: "https://www.nhs.uk/baby/support-and-services/keeping-fit-and-healthy-with-a-baby/",
  },
  {
    id: "nhs-schwangerschaft",
    short: "NHS: Bewegung in der Schwangerschaft",
    label:
      "NHS: Exercise in pregnancy",
    url: "https://www.nhs.uk/pregnancy/keeping-well/exercise/",
  },
  {
    id: "acsm-2026",
    short: "ACSM 2026",
    label:
      "Currier, B. S. et al. (2026): American College of Sports Medicine Position Stand. Resistance Training Prescription for Muscle Function, Hypertrophy, and Physical Performance in Healthy Adults: An Overview of Reviews. Medicine & Science in Sports & Exercise 58(4), 851–872. DOI 10.1249/MSS.0000000000003897",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823/",
  },
  {
    id: "currier-2023",
    short: "Currier 2023",
    label:
      "Currier, B. S. et al. (2023): Resistance training prescription for muscle strength and hypertrophy in healthy adults: a systematic review and Bayesian network meta-analysis. British Journal of Sports Medicine 57(18), 1211–1220. DOI 10.1136/bjsports-2023-106807",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10579494/",
  },
  {
    id: "iversen-2021",
    short: "Iversen 2021",
    label:
      "Iversen, V. M. et al. (2021): No Time to Lift? Designing Time-Efficient Training Programs for Strength and Hypertrophy: A Narrative Review. Sports Medicine 51(10), 2079–2095. DOI 10.1007/s40279-021-01490-1",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8449772/",
  },
  {
    id: "grgic-2022",
    short: "Grgic 2022",
    label:
      "Grgic, J. et al. (2022): Effects of resistance training performed to repetition failure or non-failure on muscular strength and hypertrophy: A systematic review and meta-analysis. Journal of Sport and Health Science 11(2), 202–211. DOI 10.1016/j.jshs.2021.01.007",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9068575/",
  },
  {
    id: "peterson-2010",
    short: "Peterson 2010",
    label:
      "Peterson, M. D. et al. (2010): Resistance exercise for muscular strength in older adults: A meta-analysis. Ageing Research Reviews 9(3), 226–237. DOI 10.1016/j.arr.2010.03.004",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2892859/",
  },
  {
    id: "momma-2022",
    short: "Momma 2022",
    label:
      "Momma, H. et al. (2022): Muscle-strengthening activities are associated with lower risk and mortality in major non-communicable diseases: a systematic review and meta-analysis of cohort studies. British Journal of Sports Medicine 56(13), 755–763. DOI 10.1136/bjsports-2021-105061",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9209691/",
  },
  {
    id: "garcia-hermoso-2018",
    short: "García-Hermoso 2018",
    label:
      "García-Hermoso, A. et al. (2018): Muscular Strength as a Predictor of All-Cause Mortality in an Apparently Healthy Population: A Systematic Review and Meta-Analysis of Data From Approximately 2 Million Men and Women. Archives of Physical Medicine and Rehabilitation 99(10), 2100–2113. DOI 10.1016/j.apmr.2018.01.008",
    url: "https://academica-e.unavarra.es/entities/publication/f5e06f47-c805-485a-bbf0-fe3e00edfd08",
  },
  {
    id: "kikuchi-2017",
    short: "Kikuchi 2017",
    label:
      "Kikuchi, N.; Nakazato, K. (2017): Low-load bench press and push-up induce similar muscle hypertrophy and strength gain. Journal of Exercise Science & Fitness 15(1), 37–42. DOI 10.1016/j.jesf.2017.06.003",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5812864/",
  },
  {
    id: "plotkin-2022",
    short: "Plotkin 2022",
    label:
      "Plotkin, D. et al. (2022): Progressive overload without progressing load? The effects of load or repetition progression on muscular adaptations. PeerJ 10, e14142. DOI 10.7717/peerj.14142",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9528903/",
  },
  {
    id: "coleman-2024",
    short: "Coleman 2024",
    label:
      "Coleman, M. et al. (2024): Gaining more from doing less? The effects of a one-week deload period during supervised resistance training on muscular adaptations. PeerJ 12, e16777. DOI 10.7717/peerj.16777",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10809978/",
  },
  {
    id: "howe-2011",
    short: "Howe 2011",
    label:
      "Howe, T. E. et al. (2011): Exercise for preventing and treating osteoporosis in postmenopausal women. Cochrane Database of Systematic Reviews 2011(7), CD000333.pub2. DOI 10.1002/14651858.CD000333.pub2",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12744941/",
  },
  {
    id: "woodley-2020",
    short: "Woodley 2020",
    label:
      "Woodley, S. J. et al. (2020): Pelvic floor muscle training for preventing and treating urinary and faecal incontinence in antenatal and postnatal women. Cochrane Database of Systematic Reviews 2020(5), CD007471.pub4. DOI 10.1002/14651858.CD007471.pub4",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7203602/",
  },
  {
    id: "menezes-costa-2012",
    short: "Menezes Costa 2012",
    label:
      "da C. Menezes Costa, L. et al. (2012): The prognosis of acute and persistent low-back pain: a meta-analysis. CMAJ 184(11), E613–E624. DOI 10.1503/cmaj.111271",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3414626/",
  },
  {
    id: "brinjikji-2015",
    short: "Brinjikji 2015",
    label:
      "Brinjikji, W. et al. (2015): Systematic Literature Review of Imaging Features of Spinal Degeneration in Asymptomatic Populations. American Journal of Neuroradiology 36(4), 811–816. DOI 10.3174/ajnr.A4173",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4464797/",
  },
  {
    id: "dahm-2010",
    short: "Dahm 2010",
    label:
      "Dahm, K. T. et al. (2010): Advice to rest in bed versus advice to stay active for acute low-back pain and sciatica. Cochrane Database of Systematic Reviews 2010(6), CD007612.pub2. DOI 10.1002/14651858.CD007612.pub2",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12161166/",
  },
  {
    id: "hayden-2021",
    short: "Hayden 2021",
    label:
      "Hayden, J. A. et al. (2021): Exercise therapy for chronic low back pain. Cochrane Database of Systematic Reviews 2021(9), CD009790.pub2. DOI 10.1002/14651858.CD009790.pub2",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8477273/",
  },
  {
    id: "verbeek-2011",
    short: "Verbeek 2011",
    label:
      "Verbeek, J. H. et al. (2011): Manual material handling advice and assistive devices for preventing and treating back pain in workers. Cochrane Database of Systematic Reviews 2011(6), CD005958.pub3. DOI 10.1002/14651858.CD005958.pub3",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13501096/",
  },
  {
    id: "vonarx-2021",
    short: "von Arx 2021",
    label:
      "von Arx, M. et al. (2021): From Stoop to Squat: A Comprehensive Analysis of Lumbar Loading Among Different Lifting Styles. Frontiers in Bioengineering and Biotechnology 9, 769117. DOI 10.3389/fbioe.2021.769117",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8599159/",
  },
  {
    id: "hoe-2018",
    short: "Hoe 2018",
    label:
      "Hoe, V. C. et al. (2018): Ergonomic interventions for preventing work-related musculoskeletal disorders of the upper limb and neck among office workers. Cochrane Database of Systematic Reviews 2018(10), CD008570.pub3. DOI 10.1002/14651858.CD008570.pub3",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6517177/",
  },
  {
    id: "lawford-2024",
    short: "Lawford 2024",
    label:
      "Lawford, B. J. et al. (2024): Exercise for osteoarthritis of the knee. Cochrane Database of Systematic Reviews 2024(12), CD004376.pub4. DOI 10.1002/14651858.CD004376.pub4",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11613324/",
  },
  {
    id: "dhillon-2023",
    short: "Dhillon 2023",
    label:
      "Dhillon, J. et al. (2023): Effects of Running on the Development of Knee Osteoarthritis: An Updated Systematic Review at Short-Term Follow-up. Orthopaedic Journal of Sports Medicine 11(3), 23259671231152900. DOI 10.1177/23259671231152900",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9983113/",
  },
  {
    id: "gbund-muskelfaserriss",
    short: "gesund.bund.de: Muskelfaserriss",
    label:
      "gesund.bund.de: Muskelfaserriss: Behandlung und Vorbeugung",
    url: "https://gesund.bund.de/muskelfaserriss",
  },
  {
    id: "esc-2025-presse",
    short: "ESC 2025: Herzmuskelentzündung",
    label:
      "European Society of Cardiology: New Guidelines for myocarditis and pericarditis aim to improve diagnosis and treatment – and help patients return to exercise and work more quickly (29.08.2025)",
    url: "https://www.escardio.org/news/press/press-releases/New-Guidelines-for-myocarditis-and-pericarditis-aim-to-improve-diagnosis-and-treatment-and-help-patients-return-to-exercise-and-work-more-quickly/",
  },
  {
    id: "drk-hitzschlag",
    short: "DRK: Hitzschlag",
    label:
      "Deutsches Rotes Kreuz: Hitzschlag - was tun?",
    url: "https://www.drk.de/hilfe-in-deutschland/erste-hilfe/hitzschlag/",
  },
  {
    id: "dwd-hitze",
    short: "DWD: Hitzewarnung",
    label:
      "Deutscher Wetterdienst: Hitzewarnung",
    url: "https://www.dwd.de/DE/leistungen/hitzewarnung/hitzewarnung.html",
  },
  {
    id: "bfs-uvi",
    short: "BfS: UV-Index",
    label:
      "Bundesamt für Strahlenschutz: Was ist der UV-Index?",
    url: "https://www.bfs.de/DE/themen/opt/uv/uv-index/einfuehrung/einfuehrung_node.html",
  },
  {
    id: "bfs-uv-tipps",
    short: "BfS: UV-Schutz",
    label:
      "Bundesamt für Strahlenschutz: Tipps zum UV-Schutz",
    url: "https://www.bfs.de/DE/themen/opt/uv/schutz/tipps/tipps_node.html",
  },
  {
    id: "iqwig-blutdruck",
    short: "IQWiG: Bluthochdruck",
    label:
      "IQWiG: Bluthochdruck (Hypertonie)",
    url: "https://www.gesundheitsinformation.de/bluthochdruck-hypertonie.html",
  },
  {
    id: "iqwig-blutdruck-messen",
    short: "IQWiG: Blutdruck messen",
    label:
      "IQWiG: Wie wird der Blutdruck gemessen?",
    url: "https://www.gesundheitsinformation.de/wie-wird-der-blutdruck-gemessen.html",
  },
  {
    id: "iqwig-blutdruck-mittel",
    short: "IQWiG: Blutdruckmittel",
    label:
      "IQWiG: Mit welchen Medikamenten wird Bluthochdruck behandelt?",
    url: "https://www.gesundheitsinformation.de/mit-welchen-medikamenten-wird-bluthochdruck-behandelt.html",
  },
  {
    id: "nvl-hypertonie-3",
    short: "NVL Hypertonie, Kapitel 3",
    label:
      "Nationale VersorgungsLeitlinie Hypertonie, Version 1, Kapitel 3: Diagnostik der Hypertonie",
    url: "https://www.leitlinien.de/themen/hypertonie/version-1/kapitel-3",
  },
  {
    id: "iqwig-rauchen",
    short: "IQWiG: Rauchen",
    label:
      "IQWiG: Rauchen",
    url: "https://www.gesundheitsinformation.de/rauchen.html",
  },
  {
    id: "rauchfrei-info",
    short: "rauchfrei-info.de",
    label:
      "Bundesinstitut für Öffentliche Gesundheit: rauchfrei-info.de",
    url: "https://www.rauchfrei-info.de/",
  },
  {
    id: "gba-check-up",
    short: "G-BA: Check-up",
    label:
      "Gemeinsamer Bundesausschuss: Gesundheitsuntersuchungen („Check-up“)",
    url: "https://www.g-ba.de/themen/methodenbewertung/erwachsene/gesundheitsuntersuchungen/",
  },
  {
    id: "gbund-krebsfrueherkennung",
    short: "gesund.bund.de: Krebsfrüherkennung",
    label:
      "gesund.bund.de: Informationen zu Krebsfrüherkennung",
    url: "https://gesund.bund.de/krebsfrueherkennung",
  },
  {
    id: "kid-prostata",
    short: "Krebsinformationsdienst: Prostata",
    label:
      "Krebsinformationsdienst: Prostatakrebs: Vorsorge, Früherkennung und PSA-Wert",
    url: "https://www.krebsinformationsdienst.de/prostatakrebs/frueherkennung",
  },
  {
    id: "gba-mammographie",
    short: "G-BA: Entscheidungshilfe Mammographie",
    label:
      "Gemeinsamer Bundesausschuss: Entscheidungshilfe zum Mammographie-Screening (PDF, 19.12.2024)",
    url: "https://www.g-ba.de/downloads/17-98-2232/2024-12-19_G-BA_Entscheidungshilfe_Mammographie_bf.pdf",
  },
  {
    id: "gba-darm-frauen",
    short: "G-BA: Darmkrebs, Frauen",
    label:
      "Gemeinsamer Bundesausschuss: Versicherteninformation Darmkrebs-Früherkennung für Frauen (PDF, 16.01.2025)",
    url: "https://www.g-ba.de/downloads/17-98-4774/2025-01-16_G-BA_Versicherteninformation_Darmkrebsfrueherkennung_Frauen_bf.pdf",
  },
  {
    id: "gba-darm-maenner",
    short: "G-BA: Darmkrebs, Männer",
    label:
      "Gemeinsamer Bundesausschuss: Versicherteninformation Darmkrebs-Früherkennung für Männer (PDF, 16.01.2025)",
    url: "https://www.g-ba.de/downloads/17-98-4778/2025-01-16_G-BA_Versicherteninformation_Darmkrebsfrueherkennung_Maenner_bf.pdf",
  },
  {
    id: "gba-lunge",
    short: "G-BA: Lungenkrebs",
    label:
      "Gemeinsamer Bundesausschuss: Versicherteninformation Lungenkrebs-Früherkennung (PDF, 18.12.2025)",
    url: "https://www.g-ba.de/downloads/17-98-6054/2025-12-18_G-BA_VI_Lungenkrebsfrueherkennung_BF.pdf",
  },
  {
    id: "gba-zervix",
    short: "G-BA: Gebärmutterhalskrebs",
    label:
      "Gemeinsamer Bundesausschuss: Programm zur Früherkennung von Gebärmutterhalskrebs",
    url: "https://www.g-ba.de/themen/methodenbewertung/erwachsene/krebsfrueherkennung/gebaermutterhalskrebs-screening/",
  },
  {
    id: "gba-zervix-20",
    short: "G-BA: Gebärmutterhalskrebs, 20 bis 34",
    label:
      "Gemeinsamer Bundesausschuss: Gebärmutterhalskrebs-Früherkennung für Frauen zwischen 20 und 34 Jahren (PDF, 16.01.2025)",
    url: "https://www.g-ba.de/downloads/17-98-4865/2025-01-16_G-BA_Versicherteninformation_Gebaermutterhalskrebsscreening_Frauen_20-34_bf.pdf",
  },
  {
    id: "kid-hautkrebs",
    short: "Krebsinformationsdienst: Hautkrebs",
    label:
      "Krebsinformationsdienst: Hautkrebsscreening und Hautkrebs-Früherkennung",
    url: "https://www.krebsinformationsdienst.de/hautkrebs/frueherkennung",
  },
  {
    id: "rki-impfkalender",
    short: "RKI: Impfkalender 2026",
    label:
      "Robert Koch-Institut: Impfkalender, Stand Juli 2026 (PDF)",
    url: "https://www.rki.de/DE/Themen/Infektionskrankheiten/Impfen/Informationsmaterialien/verschiedene-Sprachen/Impfkalender/Impfkalender_Deutsch.pdf?__blob=publicationFile&v=9",
  },
  {
    id: "rki-epid-28-2026",
    short: "RKI: COVID-19-Impfung 2026",
    label:
      "Robert Koch-Institut: Epidemiologisches Bulletin 28/2026 (Aktualisierung der COVID-19-Impfempfehlung)",
    url: "https://www.rki.de/DE/Aktuelles/Publikationen/Epidemiologisches-Bulletin/2026/28_26.html",
  },
  {
    id: "sgb5-20",
    short: "§ 20 SGB V",
    label:
      "SGB V: § 20 Primäre Prävention und Gesundheitsförderung",
    url: "https://www.gesetze-im-internet.de/sgb_5/__20.html",
  },
  {
    id: "sgb5-25",
    short: "§ 25 SGB V",
    label:
      "SGB V: § 25 Gesundheitsuntersuchungen",
    url: "https://www.gesetze-im-internet.de/sgb_5/__25.html",
  },
  {
    id: "schuster-2025",
    short: "Schuster 2025",
    label:
      "Schuster Brandt Frandsen, J. et al. (2025): How much running is too much? Identifying high-risk running sessions in a 5200-person cohort study. British Journal of Sports Medicine 59(17), 1203–1210. DOI 10.1136/bjsports-2024-109380",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12421110/",
  },
  {
    id: "dupuy-2018",
    short: "Dupuy 2018",
    label:
      "Dupuy, O. et al. (2018): An Evidence-Based Approach for Choosing Post-exercise Recovery Techniques to Reduce Markers of Muscle Damage, Soreness, Fatigue, and Inflammation: A Systematic Review With Meta-Analysis. Frontiers in Physiology 9, 403. DOI 10.3389/fphys.2018.00403",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5932411/",
  },
  {
    id: "grande-2020",
    short: "Grande 2020",
    label:
      "Grande, A. J. et al. (2020): Exercise versus no exercise for the occurrence, severity, and duration of acute respiratory infections. Cochrane Database of Systematic Reviews 2020(4), CD010596.pub3. DOI 10.1002/14651858.CD010596.pub3",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7127736/",
  },
  {
    id: "winklmayr-2022",
    short: "Winklmayr 2022",
    label:
      "Winklmayr, C. et al. (2022): Heat-Related Mortality in Germany From 1992 to 2021. Deutsches Ärzteblatt International. DOI 10.3238/arztebl.m2022.0202",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9639227/",
  },
  {
    id: "racinais-2015",
    short: "Racinais 2015",
    label:
      "Racinais, S. et al. (2015): Consensus recommendations on training and competing in the heat. British Journal of Sports Medicine 49(18), 1164–1173. DOI 10.1136/bjsports-2015-094915",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4602249/",
  },
  {
    id: "emberson-2014",
    short: "Emberson 2014",
    label:
      "Emberson, J. et al. (2014): Effect of treatment delay, age, and stroke severity on the effects of intravenous thrombolysis with alteplase for acute ischaemic stroke: a meta-analysis of individual patient data from randomised trials. The Lancet 384(9958), 1929–1935. DOI 10.1016/S0140-6736(14)60584-5",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4441266/",
  },
  {
    id: "cornelissen-2013",
    short: "Cornelissen 2013",
    label:
      "Cornelissen, V. A.; Smart, N. A. (2013): Exercise Training for Blood Pressure: A Systematic Review and Meta-analysis. Journal of the American Heart Association 2(1), e004473. DOI 10.1161/JAHA.112.004473",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3603230/",
  },
  {
    id: "mons-2015",
    short: "Mons 2015",
    label:
      "Mons, U. et al. (2015): Impact of smoking and smoking cessation on cardiovascular events and mortality among older adults: meta-analysis of individual participant data from prospective cohort studies of the CHANCES consortium. BMJ 350, h1551. DOI 10.1136/bmj.h1551",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4413837/",
  },
  {
    id: "stead-2016",
    short: "Stead 2016",
    label:
      "Stead, L. F. et al. (2016): Combined pharmacotherapy and behavioural interventions for smoking cessation. Cochrane Database of Systematic Reviews 2016(3), CD008286.pub3. DOI 10.1002/14651858.CD008286.pub3",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10042551/",
  },
  {
    id: "lindson-2023",
    short: "Lindson 2023",
    label:
      "Lindson, N. et al. (2023): Pharmacological and electronic cigarette interventions for smoking cessation in adults: component network meta-analyses. Cochrane Database of Systematic Reviews 2023(9), CD015226.pub2. DOI 10.1002/14651858.CD015226.pub2",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10495240/",
  },
  {
    id: "krogsboll-2019",
    short: "Krogsbøll 2019",
    label:
      "Krogsbøll, L. T. et al. (2019): General health checks in adults for reducing morbidity and mortality from disease. Cochrane Database of Systematic Reviews 2019(1), CD009009.pub3. DOI 10.1002/14651858.CD009009.pub3",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6353639/",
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
  {
    id: "steffens-2016",
    short: "Steffens 2016",
    label:
      "Steffens, D. et al. (2016): Prevention of Low Back Pain: A Systematic Review and Meta-analysis. JAMA Internal Medicine 176(2), 199–208. DOI 10.1001/jamainternmed.2015.7431",
  },
  {
    id: "pocovi-2024",
    short: "Pocovi 2024",
    label:
      "Pocovi, N. C. et al. (2024): Effectiveness and cost-effectiveness of an individualised, progressive walking and education intervention for the prevention of low back pain recurrence in Australia (WalkBack): a randomised controlled trial. The Lancet 404(10448), 134–144. DOI 10.1016/S0140-6736(24)00755-4",
  },
  {
    id: "coenen-2014",
    short: "Coenen 2014",
    label:
      "Coenen, P. et al. (2014): The effect of lifting during work on low back pain: a health impact assessment based on a meta-analysis. Occupational and Environmental Medicine 71(12), 871–877. DOI 10.1136/oemed-2014-102346",
  },
  {
    id: "wilke-1999",
    short: "Wilke 1999",
    label:
      "Wilke, H. J. et al. (1999): New In Vivo Measurements of Pressures in the Intervertebral Disc in Daily Life. Spine 24(8), 755–762. DOI 10.1097/00007632-199904150-00005",
  },
  {
    id: "saraceni-2020",
    short: "Saraceni 2020",
    label:
      "Saraceni, N. et al. (2020): To Flex or Not to Flex? Is There a Relationship Between Lumbar Spine Flexion During Lifting and Low Back Pain? A Systematic Review With Meta-analysis. Journal of Orthopaedic & Sports Physical Therapy 50(3), 121–130. DOI 10.2519/jospt.2020.9218",
  },
  {
    id: "halonen-2024",
    short: "Halonen 2024",
    label:
      "Halonen, E. J. et al. (2024): Does Taking a Break Matter—Adaptations in Muscle Strength and Size Between Continuous and Periodic Resistance Training. Scandinavian Journal of Medicine & Science in Sports 34(10), e14739. DOI 10.1111/sms.14739",
  },
  {
    id: "swain-2020",
    short: "Swain 2020",
    label:
      "Swain, C. T. V. et al. (2020): No consensus on causality of spine postures or physical exposure and low back pain: A systematic review of systematic reviews. Journal of Biomechanics 102, 109312. DOI 10.1016/j.jbiomech.2019.08.006",
  },
  {
    id: "ettehad-2016",
    short: "Ettehad 2016",
    label:
      "Ettehad, D. et al. (2016): Blood pressure lowering for prevention of cardiovascular disease and death: a systematic review and meta-analysis. The Lancet 387(10022), 957–967. DOI 10.1016/S0140-6736(15)01225-8",
  },
  {
    id: "jha-2013",
    short: "Jha 2013",
    label:
      "Jha, P. et al. (2013): 21st-Century Hazards of Smoking and Benefits of Cessation in the United States. New England Journal of Medicine 368(4), 341–350. DOI 10.1056/NEJMsa1211128",
  },
  {
    id: "bretthauer-2022",
    short: "Bretthauer 2022",
    label:
      "Bretthauer, M. et al. (2022): Effect of Colonoscopy Screening on Risks of Colorectal Cancer and Related Death. New England Journal of Medicine 387(17), 1547–1556. DOI 10.1056/NEJMoa2208375",
  },
  {
    id: "thomalla-2018",
    short: "Thomalla 2018",
    label:
      "Thomalla, G. et al. (2018): MRI-Guided Thrombolysis for Stroke with Unknown Time of Onset. New England Journal of Medicine 379(7), 611–622. DOI 10.1056/NEJMoa1804355",
  },
  {
    id: "nogueira-2018",
    short: "Nogueira 2018",
    label:
      "Nogueira, R. G. et al. (2018): Thrombectomy 6 to 24 Hours after Stroke with a Mismatch between Deficit and Infarct. New England Journal of Medicine 378(1), 11–21. DOI 10.1056/NEJMoa1706442",
  },
];

/** Glossary, in alphabetical order. */
export const TERMS: readonly (readonly [string, string])[] = [
  [
    "Absolute und relative Zahl",
    "Relativ heißt „18 % weniger“, absolut heißt „98 statt 120 von 10 000“. Beides kann denselben Unterschied beschreiben. Nur die absolute Zahl zeigt, wie groß er ist.",
  ],
  [
    "Aerobe Bewegung oder Ausdauer",
    "Bewegung, bei der Herz und Atmung über Minuten schneller arbeiten, zum Beispiel zügiges Gehen, Radfahren oder Schwimmen.",
  ],
  [
    "Akutes Koronarsyndrom",
    "Sammelname für Herzinfarkt und seine Vorstufe. Ein Herzkranzgefäß ist plötzlich stark verengt oder verschlossen.",
  ],
  [
    "Arthrose",
    "Umbau in einem Gelenk, bei dem der Knorpel dünner wird. Sie ist nicht heilbar, gezielte Bewegung kann die Beschwerden aber lindern.",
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
    "Falscher Alarm",
    "Ein auffälliges Testergebnis, obwohl die gesuchte Krankheit nicht da ist. Fachleute sagen „falsch-positiv“.",
  ],
  [
    "FAST-Test",
    "Kurzer Test bei Verdacht auf Schlaganfall: lächeln, Arme strecken, einen Satz nachsprechen und bei einem auffälligen Zeichen sofort die 112 rufen.",
  ],
  [
    "Früherkennung",
    "Untersuchung von Menschen ohne Beschwerden, um eine Krankheit oder ihre Vorstufe früh zu finden. Sie ist freiwillig.",
  ],
  [
    "Hitzschlag",
    "Lebensgefährliche Überhitzung mit mehr als 40 °C Körpertemperatur und gestörtem Bewusstsein. 112 rufen und sofort kühlen.",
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
    "Kauda-Syndrom",
    "Sehr seltener Notfall: Ein Nervenbündel im unteren Rücken ist stark gequetscht. Zeichen sind Taubheit im Genital- oder Gesäßbereich und neue Störungen beim Wasserlassen oder Stuhlgang.",
  ],
  [
    "KVT-I",
    "Kognitive Verhaltenstherapie für Insomnie. Leitlinien empfehlen sie bei Erwachsenen als erste Behandlung.",
  ],
  [
    "Lastmoment",
    "Drehwirkung einer Last auf den unteren Rücken: Gewichtskraft mal waagerechter Abstand zum Körper, gemessen in Newtonmeter (Nm).",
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
    "Muskelversagen",
    "Der Punkt in einem Satz, an dem keine weitere saubere Wiederholung mehr gelingt. Für den Trainingserfolg ist er nicht nötig.",
  ],
  [
    "Myokarditis",
    "Entzündung des Herzmuskels, oft nach einem Infekt. Zeichen sind Luftnot, Brustschmerz, Herzstolpern oder lange Erschöpfung.",
  ],
  [
    "Nachtarbeitnehmende",
    "Wer normalerweise Nachtarbeit in Wechselschicht leistet oder an mindestens 48 Tagen im Jahr nachts arbeitet (§ 2 Abs. 5 ArbZG).",
  ],
  [
    "Packungsjahr",
    "Eine Schachtel Zigaretten am Tag über ein Jahr. Eine halbe Schachtel am Tag über 30 Jahre sind 15 Packungsjahre.",
  ],
  [
    "Satz und Wiederholung",
    "Eine Wiederholung ist eine ganze Bewegung, zum Beispiel einmal aufstehen und wieder hinsetzen. Mehrere Wiederholungen ohne Pause sind ein Satz.",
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
    "Systolisch und diastolisch",
    "Der obere und der untere Blutdruckwert. Der obere entsteht, wenn das Herz pumpt, der untere, wenn es sich füllt.",
  ],
  [
    "Überdiagnose",
    "Ein echter Befund, der ohne die Untersuchung nie Beschwerden gemacht hätte. Behandelt wird er oft trotzdem.",
  ],
  [
    "Unspezifischer Rückenschmerz",
    "Rückenschmerz, für den sich keine einzelne eindeutige Ursache finden lässt. Das trifft auf die meisten Betroffenen zu.",
  ],
  [
    "UV-Index",
    "Weltweit einheitliches Maß dafür, wie stark die Sonne ungeschützte Haut verbrennen kann. Ab 3 brauchst du Schutz.",
  ],
  [
    "Zeitgeber",
    "Signal, das die innere Uhr stellt. Das stärkste ist Licht.",
  ],
];
