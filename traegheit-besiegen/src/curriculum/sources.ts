import type { SourceRef, Stage, StudyRef } from "../model/types";

export const EDITORIAL_DATE = "2026-12-22";

export const STAGES: readonly Stage[] = [
  {
    lb: 1,
    topicCode: "etappe-1",
    title: "Erschöpfung verstehen",
    shortTitle: "Erschöpfung verstehen",
    subtitle: "Erholungsparadox, Arten von Müdigkeit, Umgebung und Warnzeichen",
    icon: "moon",
  },
  {
    lb: 2,
    topicCode: "etappe-2",
    title: "Anfangen statt aufschieben",
    shortTitle: "Anfangen statt aufschieben",
    subtitle: "Gefühl erkennen, erster Handgriff, Wenn-Dann-Plan, Zeit und Puffer",
    icon: "play",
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
      "Lebensgefahr: akute Suizidgefahr, Krampfanfall, Verwirrtheit oder Bewusstseinsstörung beim Alkoholentzug",
    url: "https://gesund.bund.de/notfallnummern",
  },
  {
    name: "TelefonSeelsorge",
    contact: "0800 1110111, 0800 1110222 oder 116 123",
    availability: "24/7, anonym",
    is24_7: true,
    purpose: "Reden in einer seelischen Krise. Bei akuter Gefahr geht die 112 vor.",
    url: "https://www.telefonseelsorge.de/telefon/",
  },
  {
    name: "Patientenservice 116117",
    contact: "116 117",
    availability: "24/7",
    is24_7: true,
    purpose:
      "Dringende Beschwerden außerhalb der Sprechzeiten; vermittelt auch psychotherapeutische Sprechstunden",
    url: "https://www.116117.de/de/psychotherapie.php",
  },
  {
    name: "Info-Telefon Depression",
    contact: "0800 3344533",
    availability: "Mo, Di, Do 13–17 Uhr; Mi, Fr 8:30–12:30 Uhr",
    is24_7: false,
    purpose: "Informationen zu Krankheit, Behandlung und Anlaufstellen. Kein Notruf.",
    url: "https://www.deutsche-depressionshilfe.de/hilfe/info-telefon",
  },
  {
    name: "BIÖG-Telefonberatung zur Suchtvorbeugung",
    contact: "0221 892031",
    availability: "Mo–Do 10–22 Uhr, Fr–So 10–18 Uhr (Festnetztarif)",
    is24_7: false,
    purpose: "Fragen zu Alkohol und anderen Suchtmitteln, Vermittlung an Beratungsstellen",
    url: "https://www.bioeg.de/service/beratungsangebote/sucht/",
  },
  {
    name: "Sucht- und Drogen-Hotline",
    contact: "01806 313031",
    availability: "täglich 8–24 Uhr (0,20 € pro Anruf)",
    is24_7: false,
    purpose: "Beratung durch Fachkräfte der Suchthilfe, auch für Angehörige",
    url: "https://www.bioeg.de/service/beratungsangebote/sucht/",
  },
  {
    name: "DHS-Suchthilfeverzeichnis",
    contact: "Suche im Internet",
    availability: "Beratungsstellen mit eigenen Sprechzeiten",
    is24_7: false,
    purpose: "Suchtberatung in deiner Nähe finden",
    url: "https://www.dhs.de/service/suchthilfeverzeichnis/",
  },
];

/** Every page was opened on EDITORIAL_DATE: HTTP 200, no redirect, real title read. */
export const SOURCES: readonly SourceRef[] = [
  {
    id: "gbund-notfall",
    short: "gesund.bund.de",
    label: "gesund.bund.de: Nummern für den Notfall",
    url: "https://gesund.bund.de/notfallnummern",
  },
  {
    id: "sdd-akut",
    short: "Depressionshilfe, akut",
    label: "Stiftung Deutsche Depressionshilfe: Akute Suizidgefahr, schnelle Hilfe und Notfallkontakte",
    url: "https://www.deutsche-depressionshilfe.de/akut",
  },
  {
    id: "sdd-suizid",
    short: "Depressionshilfe",
    label: "Stiftung Deutsche Depressionshilfe: Suizidalität erkennen & Hilfe finden",
    url: "https://www.deutsche-depressionshilfe.de/wissen/suizidalitaet",
  },
  {
    id: "sdd-telefon",
    short: "Info-Telefon Depression",
    label: "Stiftung Deutsche Depressionshilfe: Info-Telefon Depression",
    url: "https://www.deutsche-depressionshilfe.de/hilfe/info-telefon",
  },
  {
    id: "psychenet",
    short: "psychenet.de",
    label: "psychenet.de (Universitätsklinikum Hamburg-Eppendorf): Suizidalität",
    url: "https://www.psychenet.de/de/psychische-gesundheit/themen/suizidalitaet.html",
  },
  {
    id: "telefonseelsorge",
    short: "TelefonSeelsorge",
    label: "TelefonSeelsorge Deutschland: Telefon",
    url: "https://www.telefonseelsorge.de/telefon/",
  },
  {
    id: "116117",
    short: "116117",
    label: "116117.de: Psychotherapie (psychotherapeutische Sprechstunde und Akutbehandlung)",
    url: "https://www.116117.de/de/psychotherapie.php",
  },
  {
    id: "iqwig-depression",
    short: "IQWiG, Depression",
    label: "IQWiG, gesundheitsinformation.de: Depression",
    url: "https://www.gesundheitsinformation.de/depression.html",
  },
  {
    id: "iqwig-hilfe",
    short: "IQWiG, Anlaufstellen",
    label: "IQWiG, gesundheitsinformation.de: Wer hilft bei Depressionen?",
    url: "https://www.gesundheitsinformation.de/wer-hilft-bei-depressionen.html",
  },
  {
    id: "iqwig-burnout",
    short: "IQWiG, Burnout",
    label: "IQWiG, gesundheitsinformation.de: Was ist ein Burnout?",
    url: "https://www.gesundheitsinformation.de/was-ist-ein-burnout.html",
  },
  {
    id: "degam-muedigkeit",
    short: "DEGAM-Leitlinie",
    label: "DEGAM: S3-Leitlinie Müdigkeit, AWMF-Register 053-002 (gültig bis 12/2027)",
    url: "https://www.degam.de/leitlinie-s3-053-002",
  },
  {
    id: "gbund-adhs",
    short: "gesund.bund.de, ADHS",
    label: "gesund.bund.de: ADHS, Symptome, Ursachen und Behandlung",
    url: "https://gesund.bund.de/adhs",
  },
  {
    id: "kdl-entzug",
    short: "Kenn dein Limit",
    label: "BIÖG, Kenn dein Limit: Alkoholentzug",
    url: "https://www.kenn-dein-limit.de/alkoholkonsum/alkoholismus/alkoholentzug/",
  },
  {
    id: "bioeg-sucht",
    short: "BIÖG, Suchtberatung",
    label: "BIÖG: Beratungsangebote Sucht (Rufnummern und Beratungszeiten)",
    url: "https://www.bioeg.de/service/beratungsangebote/sucht/",
  },
  {
    id: "dhs-verzeichnis",
    short: "DHS",
    label: "Deutsche Hauptstelle für Suchtfragen (DHS): Suchthilfeverzeichnis",
    url: "https://www.dhs.de/service/suchthilfeverzeichnis/",
  },
  {
    id: "runter-vom-gas",
    short: "Runter vom Gas",
    label: "Runter vom Gas (BMV und DVR): Unfallursache Müdigkeit am Steuer",
    url: "https://www.runtervomgas.de/ratgeber-und-service/unfallursachen/muedigkeit-am-steuer/",
  },
  {
    id: "dvr-hellwach",
    short: "DVR",
    label: "Deutscher Verkehrssicherheitsrat: Hellwach und sicher in die Ferien",
    url: "https://www.dvr.de/presse/presseinformationen/hellwach-und-sicher-in-die-ferien",
  },
  {
    id: "dguv-muedigkeit",
    short: "DGUV",
    label: "DGUV, Arbeit & Gesundheit: Was gegen Müdigkeit am Steuer hilft",
    url: "https://aug.dguv.de/verkehrssicherheit/muedigkeit-am-steuer/",
  },
  {
    id: "adac-sekundenschlaf",
    short: "ADAC",
    label: "ADAC: Sekundenschlaf am Steuer, Symptome, Vorbeugung und was bei Unfall gilt",
    url: "https://www.adac.de/gesundheit/gesund-unterwegs/strasse/muedigkeit-sekundenschlaf-auto/",
  },
  {
    id: "who-arbeit",
    short: "WHO",
    label: "WHO: Mental health at work (englisch)",
    url: "https://www.who.int/news-room/fact-sheets/detail/mental-health-at-work",
  },
  {
    id: "arbschg-4",
    short: "§ 4 ArbSchG",
    label: "§ 4 Arbeitsschutzgesetz: Allgemeine Grundsätze",
    url: "https://www.gesetze-im-internet.de/arbschg/__4.html",
  },
  {
    id: "wendsche-2017",
    short: "Wendsche 2017",
    label:
      "Wendsche, J. & Lohmann-Haislah, A. (2017): A Meta-Analysis on Antecedents and Outcomes of Detachment from Work. Frontiers in Psychology 7. DOI 10.3389/fpsyg.2016.02072",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5233687/",
  },
  {
    id: "steed-2021",
    short: "Steed 2021",
    label:
      "Steed, L. B. et al. (2021): Leaving Work at Work: A Meta-Analysis on Employee Recovery From Work. Journal of Management 47(4), 867–897. DOI 10.1177/0149206319864153",
    url: "https://pdxscholar.library.pdx.edu/busadmin_fac/146/",
  },
  {
    id: "hahn-2011",
    short: "Hahn 2011",
    label:
      "Hahn, V. C. et al. (2011): Learning how to recover from job stress: Effects of a recovery training program. Journal of Occupational Health Psychology 16(2), 202–216. DOI 10.1037/a0022169",
    url: "https://kops.uni-konstanz.de/entities/publication/9abecf9d-b44a-44d9-bddb-b888ba9a464c",
  },
  {
    id: "kroese-2014",
    short: "Kroese 2014",
    label:
      "Kroese, F. M. et al. (2014): Bedtime procrastination: introducing a new area of procrastination. Frontiers in Psychology 5. DOI 10.3389/fpsyg.2014.00611",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4062817/",
  },
  {
    id: "scullin-2018",
    short: "Scullin 2018",
    label:
      "Scullin, M. K. et al. (2018): The effects of bedtime writing on difficulty falling asleep. Journal of Experimental Psychology: General 147(1), 139–146. DOI 10.1037/xge0000374",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5758411/",
  },
  {
    id: "hagger-2016",
    short: "Hagger 2016",
    label:
      "Hagger, M. S. et al. (2016): A Multilab Preregistered Replication of the Ego-Depletion Effect. Perspectives on Psychological Science 11(4), 546–573. DOI 10.1177/1745691616652873",
    url: "https://kops.uni-konstanz.de/entities/publication/b014f185-b8d7-4fb7-85de-173bc46581f1",
  },
  {
    id: "vohs-2021",
    short: "Vohs 2021",
    label:
      "Vohs, K. D. et al. (2021): A Multisite Preregistered Paradigmatic Test of the Ego-Depletion Effect. Psychological Science 32(10), 1566–1581. DOI 10.1177/0956797621989733",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12422598/",
  },
  {
    id: "duckworth-2016",
    short: "Duckworth 2016",
    label:
      "Duckworth, A. L., Gendler, T. S. & Gross, J. J. (2016): Situational Strategies for Self-Control. Perspectives on Psychological Science 11(1), 35–55. DOI 10.1177/1745691615623247",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4736542/",
  },
  {
    id: "milyavskaya-2017",
    short: "Milyavskaya 2017",
    label:
      "Milyavskaya, M. & Inzlicht, M. (2017): What’s So Great About Self-Control? Social Psychological and Personality Science 8(6), 603–611. DOI 10.1177/1948550616679237 (Manuskript bei PsyArXiv)",
    url: "https://www.psyarxiv.org/preprint/mg7w3/v1",
  },
  {
    id: "barham-2023",
    short: "Barham 2023",
    label:
      "Barham, M., Bauerle, T. & Eiter, B. (2023): Are Fatigue and Sleepiness the Same? Mining, Metallurgy & Exploration 41, 53. DOI 10.1007/s42461-023-00892-1",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11440622/",
  },
  {
    id: "trudel-2025",
    short: "Trudel 2025",
    label:
      "Trudel, C. et al. (2025): Boredom signals deviation from a cognitive homeostatic set point. Communications Psychology 3, 22. DOI 10.1038/s44271-025-00209-6",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11811027/",
  },
  {
    id: "albulescu-2022",
    short: "Albulescu 2022",
    label:
      "Albulescu, P. et al. (2022): “Give me a break!” A systematic review and meta-analysis on the efficacy of micro-breaks. PLOS ONE 17(8), e0272460. DOI 10.1371/journal.pone.0272460",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9432722/",
  },
  {
    id: "wender-2022",
    short: "Wender 2022",
    label:
      "Wender, C. L. A., Manninen, M. & O’Connor, P. J. (2022): The Effect of Chronic Exercise on Energy and Fatigue States. Frontiers in Psychology 13, 907637. DOI 10.3389/fpsyg.2022.907637",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9206544/",
  },
  {
    id: "sirois-pychyl-2013",
    short: "Sirois & Pychyl 2013",
    label:
      "Sirois, F. & Pychyl, T. (2013): Procrastination and the Priority of Short-Term Mood Regulation. Social and Personality Psychology Compass 7(2), 115–127. DOI 10.1111/spc3.12011",
    url: "https://eprints.whiterose.ac.uk/id/eprint/91793/",
  },
  {
    id: "sirois-2014",
    short: "Sirois 2014",
    label:
      "Sirois, F. M. (2014): Procrastination and Stress: Exploring the Role of Self-compassion. Self and Identity 13(2), 128–145. DOI 10.1080/15298868.2013.763404",
    url: "https://eprints.whiterose.ac.uk/id/eprint/91791/",
  },
  {
    id: "beutel-2016",
    short: "Beutel 2016",
    label:
      "Beutel, M. E. et al. (2016): Procrastination, Distress and Life Satisfaction across the Age Range. PLOS ONE 11(2), e0148054. DOI 10.1371/journal.pone.0148054",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4752450/",
  },
  {
    id: "johansson-2023",
    short: "Johansson 2023",
    label:
      "Johansson, F. et al. (2023): Associations Between Procrastination and Subsequent Health Outcomes Among University Students in Sweden. JAMA Network Open 6(1), e2249346. DOI 10.1001/jamanetworkopen.2022.49346",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9857662/",
  },
  {
    id: "rozental-2018",
    short: "Rozental 2018",
    label:
      "Rozental, A. et al. (2018): Targeting Procrastination Using Psychological Treatments. Frontiers in Psychology 9, 1588. DOI 10.3389/fpsyg.2018.01588",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6125391/",
  },
  {
    id: "niermann-2014",
    short: "Niermann 2014",
    label:
      "Niermann, H. C. M. & Scheres, A. (2014): The relation between procrastination and symptoms of ADHD in undergraduate students. International Journal of Methods in Psychiatric Research 23(4), 411–421. DOI 10.1002/mpr.1440",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6878228/",
  },
  {
    id: "mccrea-2008",
    short: "McCrea 2008",
    label:
      "McCrea, S. M. et al. (2008): Construal Level and Procrastination. Psychological Science 19(12), 1308–1314. DOI 10.1111/j.1467-9280.2008.02240.x",
    url: "https://kops.uni-konstanz.de/entities/publication/42507a45-e0af-45cf-a38e-51b39cb0e5f4",
  },
  {
    id: "ghibellini-2025",
    short: "Ghibellini 2025",
    label:
      "Ghibellini, R. & Meier, B. (2025): Interruption, recall and resumption: a meta-analysis of the Zeigarnik and Ovsiankina effects. Humanities and Social Sciences Communications 12, 962. DOI 10.1057/s41599-025-05000-w",
    url: "https://www.nature.com/articles/s41599-025-05000-w",
  },
  {
    id: "gollwitzer-2006",
    short: "Gollwitzer 2006",
    label:
      "Gollwitzer, P. M. & Sheeran, P. (2006): Implementation Intentions and Goal Achievement: A Meta-analysis. Advances in Experimental Social Psychology 38, 69–119. DOI 10.1016/s0065-2601(06)38002-1",
    url: "https://kops.uni-konstanz.de/entities/publication/2e749bfb-8533-437c-8203-7e788c910c5f",
  },
  {
    id: "sheeran-2025",
    short: "Sheeran 2025",
    label:
      "Sheeran, P., Listrom, O. & Gollwitzer, P. M. (2025): The when and how of planning: Meta-analysis of implementation intentions in 642 tests. European Review of Social Psychology 36(1), 162–194. DOI 10.1080/10463283.2024.2334563",
    url: "https://kops.uni-konstanz.de/entities/publication/cf394f1f-49d8-4256-bf24-df7af124514a",
  },
  {
    id: "wang-2021",
    short: "Wang 2021",
    label:
      "Wang, G., Wang, Y. & Gai, X. (2021): A Meta-Analysis of the Effects of Mental Contrasting With Implementation Intentions on Goal Attainment. Frontiers in Psychology 12, 565202. DOI 10.3389/fpsyg.2021.565202",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8149892/",
  },
  {
    id: "thomas-koenig-2018",
    short: "Thomas & König 2018",
    label:
      "Thomas, K. E. & König, C. J. (2018): Knowledge of Previous Tasks: Task Similarity Influences Bias in Task Duration Predictions. Frontiers in Psychology 9, 760. DOI 10.3389/fpsyg.2018.00760",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5976789/",
  },
  {
    id: "harkin-2016",
    short: "Harkin 2016",
    label:
      "Harkin, B. et al. (2016): Does Monitoring Goal Progress Promote Goal Attainment? Psychological Bulletin 142(2), 198–229. DOI 10.1037/bul0000025",
    url: "https://eprints.whiterose.ac.uk/id/eprint/87431/",
  },
  {
    id: "aeon-2021",
    short: "Aeon 2021",
    label:
      "Aeon, B., Faber, A. & Panaccio, A. (2021): Does time management work? A meta-analysis. PLOS ONE 16(1), e0245066. DOI 10.1371/journal.pone.0245066",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7799745/",
  },
  {
    id: "bisin-hyndman-2020",
    short: "Bisin & Hyndman 2020",
    label:
      "Bisin, A. & Hyndman, K. (2020): Present-bias, procrastination and deadlines in a field experiment. Games and Economic Behavior 119, 339–357. DOI 10.1016/j.geb.2019.11.010 (Arbeitspapier beim NBER)",
    url: "https://www.nber.org/papers/w19874",
  },
  {
    id: "bianchi-2021",
    short: "Bianchi 2021",
    label:
      "Bianchi, R. et al. (2021): Is Burnout a Depressive Condition? Clinical Psychological Science 9(4), 579–597. DOI 10.1177/2167702620979597",
    url: "https://academicworks.cuny.edu/gc_pubs/707/",
  },
];

/** Cited with their DOI as text: no freely readable page could be checked for them. */
export const STUDIES_WITHOUT_PAGE: readonly StudyRef[] = [
  {
    id: "sonnentag-2018",
    short: "Sonnentag 2018",
    label:
      "Sonnentag, S. (2018): The recovery paradox. Research in Organizational Behavior 38, 169–185. DOI 10.1016/j.riob.2018.11.002",
  },
  {
    id: "karabinski-2021",
    short: "Karabinski 2021",
    label:
      "Karabinski, T. et al. (2021): Interventions for improving psychological detachment from work. Journal of Occupational Health Psychology 26(3), 224–242. DOI 10.1037/ocp0000280",
  },
  {
    id: "loy-2013",
    short: "Loy 2013",
    label:
      "Loy, B. D., O’Connor, P. J. & Dishman, R. K. (2013): The effect of a single bout of exercise on energy and fatigue states. Fatigue 1(4), 223–242. DOI 10.1080/21641846.2013.843266",
  },
  {
    id: "steel-2007",
    short: "Steel 2007",
    label:
      "Steel, P. (2007): The nature of procrastination. Psychological Bulletin 133(1), 65–94. DOI 10.1037/0033-2909.133.1.65",
  },
  {
    id: "horne-1996",
    short: "Horne & Reyner 1996",
    label:
      "Horne, J. A. & Reyner, L. A. (1996): Counteracting driver sleepiness. Psychophysiology 33(3), 306–309. DOI 10.1111/j.1469-8986.1996.tb00428.x",
  },
  {
    id: "dalton-2012",
    short: "Dalton & Spiller 2012",
    label:
      "Dalton, A. N. & Spiller, S. A. (2012): Too Much of a Good Thing: The Benefits of Implementation Intentions Depend on the Number of Goals. Journal of Consumer Research 39(3), 600–614. DOI 10.1086/664500",
  },
  {
    id: "buehler-1994",
    short: "Buehler 1994",
    label:
      "Buehler, R., Griffin, D. & Ross, M. (1994): Exploring the “planning fallacy”. Journal of Personality and Social Psychology 67(3), 366–381. DOI 10.1037/0022-3514.67.3.366",
  },
  {
    id: "hyndman-2026",
    short: "Hyndman & Bisin 2026",
    label:
      "Hyndman, K. & Bisin, A. (2026): Replication of “Procrastination, Deadlines, and Performance”. Psychological Science 37(8), 557–571. DOI 10.1177/09567976261460772",
  },
];

/** `[term, definition]`, alphabetical. */
export const TERMS: readonly (readonly [string, string])[] = [
  [
    "Abschalten",
    "In der Freizeit gedanklich Abstand von der Arbeit haben (englisch: detachment).",
  ],
  [
    "Aufschieben",
    "Eine Aufgabe freiwillig verzögern, obwohl man selbst mit Nachteilen rechnet. Umplanen mit gutem Grund und neuem Termin ist etwas anderes.",
  ],
  [
    "Belastungsintoleranz",
    "Beschwerden werden nach körperlicher oder geistiger Anstrengung länger anhaltend schlechter. Das gehört ärztlich abgeklärt.",
  ],
  [
    "Effektgröße d oder g",
    "Maß dafür, wie weit zwei Gruppen auseinanderliegen. Um 0,2 gilt als klein, um 0,5 als mittel, um 0,8 als groß.",
  ],
  [
    "Erholungsparadox",
    "Bei hoher Belastung ist Erholung besonders nötig und gelingt im Schnitt besonders schlecht.",
  ],
  [
    "Erster Handgriff",
    "Eine sichtbare Handlung von wenigen Minuten, mit der eine größere Aufgabe beginnt.",
  ],
  [
    "Mehrlabor-Studie",
    "Viele Forschungsgruppen führen dasselbe vorher festgelegte Experiment durch und werten es gemeinsam aus.",
  ],
  [
    "Publikationsverzerrung",
    "Studien mit deutlichen Ergebnissen werden eher veröffentlicht. Der Durchschnitt aller veröffentlichten Studien fällt dadurch zu groß aus.",
  ],
  [
    "Puffer",
    "Zusätzlich eingeplante Zeit für das, was dazwischenkommt.",
  ],
  [
    "Reibung",
    "Alles, was eine Handlung mühsamer macht: Wege, fehlende Vorbereitung, Ablenkung.",
  ],
  [
    "Schläfrigkeit",
    "Der Drang einzuschlafen. Sie ist etwas anderes als Ermüdung nach Anstrengung.",
  ],
  [
    "Wenn-Dann-Plan",
    "Vorsatz, der einen Auslöser fest mit einer Handlung verbindet: „Wenn X eintritt, dann tue ich Y.“",
  ],
];
