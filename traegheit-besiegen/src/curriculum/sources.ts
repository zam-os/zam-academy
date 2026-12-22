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
  {
    lb: 3,
    topicCode: "etappe-3",
    title: "Scheinerholung erkennen",
    shortTitle: "Scheinerholung erkennen",
    subtitle: "Medien, Serien und Spiele, Handy und das Glas am Abend",
    icon: "phone",
  },
  {
    lb: 4,
    topicCode: "etappe-4",
    title: "Echte Erholung",
    shortTitle: "Echte Erholung",
    subtitle: "Vier Erfahrungen, Pausen, Bewegung und Natur, Menschen und Hobby",
    icon: "leaf",
  },
  {
    lb: 5,
    topicCode: "etappe-5",
    title: "Feierabend & Abend",
    shortTitle: "Feierabend & Abend",
    subtitle: "Übergang und Ruhezeit, offene Aufgaben, Zubettgehen und die Fahrt nach Hause",
    icon: "door",
  },
  {
    lb: 6,
    topicCode: "etappe-6",
    title: "Stabil bleiben & Belastung senken",
    shortTitle: "Stabil bleiben",
    subtitle: "Gewohnheiten für schlechte Tage, Wochenrhythmus, Rechte bei zu hoher Last",
    icon: "scale",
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
  {
    id: "reinecke-2014",
    short: "Reinecke 2014",
    label:
      "Reinecke, L., Hartmann, T. & Eden, A. (2014): The Guilty Couch Potato: The Role of Ego Depletion in Reducing Recovery Through Media Use. Journal of Communication 64(4), 569–589. DOI 10.1111/jcom.12107 (Meldung der Universität Mainz)",
    url: "https://press.uni-mainz.de/using-media-as-a-stress-reducer-after-a-tough-day-at-work-can-lead-to-feelings-of-guilt-and-failure/",
  },
  {
    id: "valkenburg-2022",
    short: "Valkenburg 2022",
    label:
      "Valkenburg, P. M., van Driel, I. I. & Beyens, I. (2022): The associations of active and passive social media use with well-being: A critical scoping review. New Media & Society 24(2), 530–549. DOI 10.1177/14614448211065425",
    url: "https://dare.uva.nl/id/84d4c237-0e0c-4453-9845-46de19d56ca7",
  },
  {
    id: "castelo-2025",
    short: "Castelo 2025",
    label:
      "Castelo, N. et al. (2025): Blocking mobile internet on smartphones improves sustained attention, mental health, and subjective well-being. PNAS Nexus 4(2), pgaf017. DOI 10.1093/pnasnexus/pgaf017",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11834938/",
  },
  {
    id: "schaffner-2025",
    short: "Schaffner 2025",
    label:
      "Schaffner, B. et al. (2025): An Experimental Study Of Netflix Use and the Effects of Autoplay on Watching Behaviors. Proceedings of the ACM on Human-Computer Interaction 9(2). DOI 10.1145/3710928 (Manuskript bei arXiv)",
    url: "https://arxiv.org/abs/2412.16040",
  },
  {
    id: "allcott-2022",
    short: "Allcott 2022",
    label:
      "Allcott, H., Gentzkow, M. & Song, L. (2022): Digital Addiction. American Economic Review 112(7), 2424–2463. DOI 10.1257/aer.20210867 (Arbeitspapier beim NBER)",
    url: "https://www.nber.org/papers/w28936",
  },
  {
    id: "collins-2014",
    short: "Collins & Cox 2014",
    label:
      "Collins, E. & Cox, A. L. (2014): Switch on to games: Can digital games aid post-work recovery? International Journal of Human-Computer Studies 72(8–9), 654–662. DOI 10.1016/j.ijhcs.2013.12.006 (Zusammenfassung der British Psychological Society)",
    url: "https://www.bps.org.uk/research-digest/gamers-find-it-easier-relax-and-detach-work",
  },
  {
    id: "who-gaming",
    short: "WHO, Computerspielstörung",
    label: "WHO: Gaming disorder, Fragen und Antworten (englisch)",
    url: "https://www.who.int/standards/classifications/frequently-asked-questions/gaming-disorder",
  },
  {
    id: "billieux-2015",
    short: "Billieux 2015",
    label:
      "Billieux, J. et al. (2015): Are we overpathologizing everyday life? A tenable blueprint for behavioral addiction research. Journal of Behavioral Addictions 4(3), 119–123. DOI 10.1556/2006.4.2015.009",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4627665/",
  },
  {
    id: "stothart-2015",
    short: "Stothart 2015",
    label:
      "Stothart, C., Mitchum, A. & Yehnert, C. (2015): The attentional cost of receiving a cell phone notification. Journal of Experimental Psychology: Human Perception and Performance 41(4), 893–897. DOI 10.1037/xhp0000100 (Bericht der Association for Psychological Science)",
    url: "https://www.psychologicalscience.org/news/motr/youre-distracted-even-when-you-ignore-that-text.html",
  },
  {
    id: "kushlev-2016",
    short: "Kushlev 2016",
    label:
      "Kushlev, K., Proulx, J. & Dunn, E. W. (2016): “Silence Your Phones”. Proceedings of the 2016 CHI Conference, 1011–1020. DOI 10.1145/2858036.2858359 (Meldung der University of Virginia)",
    url: "https://archive.news.virginia.edu/content/study-smartphone-alerts-increase-inattention-and-hyperactivity/",
  },
  {
    id: "gruening-2023",
    short: "Grüning 2023",
    label:
      "Grüning, D. J., Riedel, F. & Lorenz-Spreen, P. (2023): Directing smartphone use through the self-nudge app one sec. PNAS 120(8), e2213114120. DOI 10.1073/pnas.2213114120",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9974409/",
  },
  {
    id: "android-dnd",
    short: "Android-Hilfe",
    label:
      "Google, Android-Hilfe: Unterbrechungen mit „Bitte nicht stören“ und anderen Modi einschränken",
    url: "https://support.google.com/android/answer/9069335?hl=de",
  },
  {
    id: "apple-focus",
    short: "Apple Support",
    label: "Apple Support: Fokus auf dem iPhone einrichten",
    url: "https://support.apple.com/de-de/guide/iphone/iphd6288a67f/ios",
  },
  {
    id: "bbk-nina",
    short: "BBK, NINA",
    label: "Bundesamt für Bevölkerungsschutz und Katastrophenhilfe (BBK): Warn-App NINA",
    url: "https://www.bbk.bund.de/DE/Warnung-Vorsorge/Warn-App-NINA/warn-app-nina_node.html",
  },
  {
    id: "bbk-cell-broadcast",
    short: "BBK, Cell Broadcast",
    label: "Bundesamt für Bevölkerungsschutz und Katastrophenhilfe (BBK): Cell Broadcast",
    url: "https://www.bbk.bund.de/DE/Warnung-Vorsorge/Warnung-in-Deutschland/So-werden-Sie-gewarnt/Cell-Broadcast/cell-broadcast_node.html",
  },
  {
    id: "gardiner-2025",
    short: "Gardiner 2025",
    label:
      "Gardiner, C. et al. (2025): The effect of alcohol on subsequent sleep in healthy adults: A systematic review and meta-analysis. Sleep Medicine Reviews 80, 102030. DOI 10.1016/j.smrv.2024.102030 (PDF bei der Monash University)",
    url: "https://researchmgt.monash.edu/ws/portalfiles/portal/709777959/709777657-oa.pdf",
  },
  {
    id: "kdl-schlaf",
    short: "Kenn dein Limit, Schlaf",
    label: "BIÖG, Kenn dein Limit: Alkohol und Schlaf",
    url: "https://www.kenn-dein-limit.de/alkoholkonsum/folgen-von-alkohol/alkohol-und-schlaf/",
  },
  {
    id: "dhs-empfehlung",
    short: "DHS, Empfehlungen",
    label: "Deutsche Hauptstelle für Suchtfragen (DHS): Empfehlungen zum Umgang mit Alkohol",
    url: "https://www.dhs.de/suechte/alkohol/empfehlungen-zum-umgang-mit-alkohol/",
  },
  {
    id: "dge-alkohol",
    short: "DGE",
    label: "Deutsche Gesellschaft für Ernährung (DGE): Positionspapier Alkohol",
    url: "https://www.dge.de/wissenschaft/stellungnahmen-und-positionspapiere/positionen/alkohol/",
  },
  {
    id: "who-alkohol",
    short: "WHO, Alkohol",
    label: "WHO Regionalbüro Europa: No level of alcohol consumption is safe for our health (englisch)",
    url: "https://www.who.int/europe/news/item/04-01-2023-no-level-of-alcohol-consumption-is-safe-for-our-health",
  },
  {
    id: "kaner-2018",
    short: "Kaner 2018",
    label:
      "Kaner, E. F. et al. (2018): Effectiveness of brief alcohol interventions in primary care populations. Cochrane Database of Systematic Reviews 2018, CD004148. DOI 10.1002/14651858.CD004148.pub4",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6491186/",
  },
  {
    id: "sonnentag-fritz-2007",
    short: "Sonnentag & Fritz 2007",
    label:
      "Sonnentag, S. & Fritz, C. (2007): The Recovery Experience Questionnaire. Journal of Occupational Health Psychology 12(3), 204–221. DOI 10.1037/1076-8998.12.3.204",
    url: "https://kops.uni-konstanz.de/entities/publication/901f4299-e3f5-46af-99cb-a27bdd4bca71",
  },
  {
    id: "bennett-2018",
    short: "Bennett 2018",
    label:
      "Bennett, A. A., Bakker, A. B. & Field, J. G. (2018): Recovery from work-related effort: A meta-analysis. Journal of Organizational Behavior 39(3), 262–275. DOI 10.1002/job.2217",
    url: "https://repub.eur.nl/pub/105021",
  },
  {
    id: "tenbrummelhuis-2012",
    short: "ten Brummelhuis 2012",
    label:
      "ten Brummelhuis, L. L. & Bakker, A. B. (2012): Staying engaged during the week: The effect of off-job activities on next day work engagement. Journal of Occupational Health Psychology 17(4), 445–455. DOI 10.1037/a0029213",
    url: "https://repub.eur.nl/pub/40892",
  },
  {
    id: "newman-2014",
    short: "Newman 2014",
    label:
      "Newman, D. B., Tay, L. & Diener, E. (2014): Leisure and Subjective Well-Being: A Model of Psychological Mechanisms as Mediating Factors. Journal of Happiness Studies 15(3), 555–578. DOI 10.1007/s10902-013-9435-x",
    url: "https://econpapers.repec.org/article/sprjhappi/v_3a15_3ay_3a2014_3ai_3a3_3ap_3a555-578.htm",
  },
  {
    id: "kang-2019",
    short: "Kang & Kurtzberg 2019",
    label:
      "Kang, S. & Kurtzberg, T. R. (2019): Reach for your cell phone at your own risk: The cognitive costs of media choice for breaks. Journal of Behavioral Addictions 8(3), 395–403. DOI 10.1556/2006.8.2019.21",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7044622/",
  },
  {
    id: "arbzg-4",
    short: "§ 4 ArbZG",
    label: "§ 4 Arbeitszeitgesetz: Ruhepausen",
    url: "https://www.gesetze-im-internet.de/arbzg/__4.html",
  },
  {
    id: "arbzg-7",
    short: "§ 7 ArbZG",
    label: "§ 7 Arbeitszeitgesetz: Abweichende Regelungen",
    url: "https://www.gesetze-im-internet.de/arbzg/__7.html",
  },
  {
    id: "loy-2013",
    short: "Loy 2013",
    label:
      "Loy, B. D., O’Connor, P. J. & Dishman, R. K. (2013): The effect of a single bout of exercise on energy and fatigue states. Fatigue 1(4), 223–242. DOI 10.1080/21641846.2013.843266 (Meldung der University of Georgia; die Zahlen stehen in der Kurzfassung der Arbeit)",
    url: "https://news.uga.edu/uga-kinesiology-exercise-boosts-energy/",
  },
  {
    id: "who-bewegung",
    short: "WHO, Bewegung",
    label: "WHO: Physical activity (englisch)",
    url: "https://www.who.int/news-room/fact-sheets/detail/physical-activity",
  },
  {
    id: "white-2019",
    short: "White 2019",
    label:
      "White, M. P. et al. (2019): Spending at least 120 minutes a week in nature is associated with good health and wellbeing. Scientific Reports 9, 7730. DOI 10.1038/s41598-019-44097-3",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6565732/",
  },
  {
    id: "gbund-herzinfarkt",
    short: "gesund.bund.de, Herzinfarkt",
    label: "gesund.bund.de: Herzinfarkt, Ursachen, Behandlung, Rehabilitation",
    url: "https://gesund.bund.de/herzinfarkt",
  },
  {
    id: "mak-2023",
    short: "Mak 2023",
    label:
      "Mak, H. W. et al. (2023): Hobby engagement and mental wellbeing among people aged 65 years and older in 16 countries. Nature Medicine 29(9), 2233–2240. DOI 10.1038/s41591-023-02506-1",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10504079/",
  },
  {
    id: "sharif-2021",
    short: "Sharif 2021",
    label:
      "Sharif, M. A., Mogilner, C. & Hershfield, H. E. (2021): Having too little or too much time is linked to lower subjective well-being. Journal of Personality and Social Psychology 121(4), 933–947. DOI 10.1037/pspp0000391 (Zusammenfassung der UCLA Anderson Review)",
    url: "https://anderson-review.ucla.edu/too-much-free-time-blame-solitude-or-lack-of-productive-activity/",
  },
  {
    id: "thoerel-2022",
    short: "Thörel 2022",
    label:
      "Thörel, E., Pauls, N. & Göritz, A. S. (2022): The association of work-related extended availability with recuperation, well-being, life domain balance and work: A meta-analysis. Organizational Psychology Review 12(4), 387–427. DOI 10.1177/20413866221116309",
    url: "https://opus.bibliothek.uni-augsburg.de/opus4/frontdoor/index/index/docId/97604",
  },
  {
    id: "arbzg-2",
    short: "§ 2 ArbZG",
    label: "§ 2 Arbeitszeitgesetz: Begriffsbestimmungen",
    url: "https://www.gesetze-im-internet.de/arbzg/__2.html",
  },
  {
    id: "arbzg-5",
    short: "§ 5 ArbZG",
    label: "§ 5 Arbeitszeitgesetz: Ruhezeit",
    url: "https://www.gesetze-im-internet.de/arbzg/__5.html",
  },
  {
    id: "arbzg-17",
    short: "§ 17 ArbZG",
    label: "§ 17 Arbeitszeitgesetz: Aufsichtsbehörde",
    url: "https://www.gesetze-im-internet.de/arbzg/__17.html",
  },
  {
    id: "arbzg-18",
    short: "§ 18 ArbZG",
    label: "§ 18 Arbeitszeitgesetz: Nichtanwendung des Gesetzes",
    url: "https://www.gesetze-im-internet.de/arbzg/__18.html",
  },
  {
    id: "bmas-arbeitszeit",
    short: "BMAS, Arbeitszeit",
    label:
      "Bundesministerium für Arbeit und Soziales: Regelungen zur Arbeitszeit",
    url: "https://www.bmas.de/DE/Arbeit/Arbeitsrecht/Arbeitnehmerrechte/Regelungen-zur-Arbeitszeit/regelungen-zur-arbeitszeit.html",
  },
  {
    id: "komnet-fahrzeit",
    short: "KomNet NRW",
    label:
      "KomNet, Wissensdatenbank zum Arbeitsschutz des Landes Nordrhein-Westfalen, Dialog 42640: Gehört die Fahrzeit zur Ruhezeit?",
    url: "https://www.komnet.nrw.de/_sitetools/dialog/42640",
  },
  {
    id: "bag-2023",
    short: "BAG 2023",
    label:
      "Bundesarbeitsgericht, Urteil vom 23. August 2023, 5 AZR 349/22",
    url: "https://www.bundesarbeitsgericht.de/entscheidung/5-azr-349-22/",
  },
  {
    id: "smit-2016",
    short: "Smit 2016",
    label:
      "Smit, B. W. (2016): Successfully leaving work at work: The self-regulatory underpinnings of psychological detachment. Journal of Occupational and Organizational Psychology 89(3), 493–514. DOI 10.1111/joop.12137 (Zusammenfassung der British Psychological Society)",
    url: "https://www.bps.org.uk/research-digest/heres-simple-way-improve-your-worklife-boundaries",
  },
  {
    id: "syrek-2017",
    short: "Syrek 2017",
    label:
      "Syrek, C. J. et al. (2017): Zeigarnik’s sleepless nights: How unfinished tasks at the end of the week impair employee sleep on the weekend through rumination. Journal of Occupational Health Psychology 22(2), 225–238. DOI 10.1037/ocp0000031 (Bericht des Deutschen Ärzteblatts)",
    url: "https://www.aerzteblatt.de/news/gruebeln-ueber-berufliche-aufgaben-verursacht-schlafprobleme-f2b63af0-5890-491d-b3ea-b8bc1023c5e5",
  },
  {
    id: "iqwig-schlaf",
    short: "IQWiG, Schlaf",
    label:
      "IQWiG, gesundheitsinformation.de: Schlafprobleme und Schlafstörungen (Insomnie)",
    url: "https://www.gesundheitsinformation.de/schlafprobleme-und-schlafstoerungen-insomnie.html",
  },
  {
    id: "nauts-2016",
    short: "Nauts 2016",
    label:
      "Nauts, S. et al. (2016): A typology of bedtime procrastinators. European Health Psychologist 18 (Supplement), Kurzfassung eines Vortrags",
    url: "https://www.ehps.net/ehp/index.php/contents/article/view/1935",
  },
  {
    id: "schmidt-2023-lehrkraefte",
    short: "Schmidt 2023, Lehrkräfte",
    label:
      "Schmidt, L. I., Steenbock, L. M. & Sieverding, M. (2023): Improving Sleep Among Teachers: an Implementation-Intention Intervention. International Journal of Behavioral Medicine 30, 49–61. DOI 10.1007/s12529-022-10069-7",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9879815/",
  },
  {
    id: "schmidt-2023-mcii",
    short: "Schmidt 2023, Hochschule",
    label:
      "Schmidt, L. I. et al. (2023): Effects of mental contrasting on sleep and associations with stress: A randomized controlled trial. Journal of Health Psychology 28, 1057–1071. DOI 10.1177/13591053231159168",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10492430/",
  },
  {
    id: "stgb-315c",
    short: "§ 315c StGB",
    label: "§ 315c Strafgesetzbuch: Gefährdung des Straßenverkehrs",
    url: "https://www.gesetze-im-internet.de/stgb/__315c.html",
  },
  {
    id: "singh-2024",
    short: "Singh 2024",
    label:
      "Singh, B. et al. (2024): Time to Form a Habit: A Systematic Review and Meta-Analysis of Health Behaviour Habit Formation and Its Determinants. Healthcare 12(23), 2488. DOI 10.3390/healthcare12232488",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11641623/",
  },
  {
    id: "gardner-2012",
    short: "Gardner 2012",
    label:
      "Gardner, B., Lally, P. & Wardle, J. (2012): Making health habitual: the psychology of ‘habit-formation’ and general practice. British Journal of General Practice 62(605), 664–666. DOI 10.3399/bjgp12X659466",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3505409/",
  },
  {
    id: "fritz-2010",
    short: "Fritz 2010",
    label:
      "Fritz, C. et al. (2010): The weekend matters: Relationships between stress recovery and affective experiences. Journal of Organizational Behavior 31(8), 1137–1162. DOI 10.1002/job.672",
    url: "https://digitalcommons.usf.edu/psy_facpub/729/",
  },
  {
    id: "grant-2025",
    short: "Grant 2025",
    label:
      "Grant, R. S., Buchanan, B. E. & Shockley, K. M. (2025): I need a vacation: A meta-analysis of vacation and employee well-being. Journal of Applied Psychology 110(7), 887–905. DOI 10.1037/apl0001262 (Bericht der University of Georgia)",
    url: "https://news.uga.edu/vacations-are-good-for-employees/",
  },
  {
    id: "burlg-3",
    short: "§ 3 BUrlG",
    label: "§ 3 Bundesurlaubsgesetz: Dauer des Urlaubs",
    url: "https://www.gesetze-im-internet.de/burlg/__3.html",
  },
  {
    id: "dai-2014",
    short: "Dai 2014",
    label:
      "Dai, H., Milkman, K. L. & Riis, J. (2014): The Fresh Start Effect: Temporal Landmarks Motivate Aspirational Behavior. Management Science 60(10), 2563–2582. DOI 10.1287/mnsc.2014.1901 (Zusammenfassung der UCLA Anderson Review)",
    url: "https://anderson-review.ucla.edu/milestones/",
  },
  {
    id: "panagioti-2017",
    short: "Panagioti 2017",
    label:
      "Panagioti, M. et al. (2017): Controlled Interventions to Reduce Burnout in Physicians: A Systematic Review and Meta-analysis. JAMA Internal Medicine 177(2), 195–205. DOI 10.1001/jamainternmed.2016.7674 (Bericht der University of Manchester)",
    url: "https://www.manchester.ac.uk/about/news/new-research-suggests-doctors-burnout-should-be-treated-as-organisation-wide-problem/",
  },
  {
    id: "arbschg-1",
    short: "§ 1 ArbSchG",
    label: "§ 1 Arbeitsschutzgesetz: Zielsetzung und Anwendungsbereich",
    url: "https://www.gesetze-im-internet.de/arbschg/__1.html",
  },
  {
    id: "arbschg-2",
    short: "§ 2 ArbSchG",
    label: "§ 2 Arbeitsschutzgesetz: Begriffsbestimmungen",
    url: "https://www.gesetze-im-internet.de/arbschg/__2.html",
  },
  {
    id: "arbschg-5",
    short: "§ 5 ArbSchG",
    label: "§ 5 Arbeitsschutzgesetz: Beurteilung der Arbeitsbedingungen",
    url: "https://www.gesetze-im-internet.de/arbschg/__5.html",
  },
  {
    id: "arbschg-16",
    short: "§ 16 ArbSchG",
    label: "§ 16 Arbeitsschutzgesetz: Besondere Unterstützungspflichten",
    url: "https://www.gesetze-im-internet.de/arbschg/__16.html",
  },
  {
    id: "arbschg-17",
    short: "§ 17 ArbSchG",
    label: "§ 17 Arbeitsschutzgesetz: Rechte der Beschäftigten",
    url: "https://www.gesetze-im-internet.de/arbschg/__17.html",
  },
  {
    id: "arbmedvv-5a",
    short: "§ 5a ArbMedVV",
    label: "§ 5a Verordnung zur arbeitsmedizinischen Vorsorge: Wunschvorsorge",
    url: "https://www.gesetze-im-internet.de/arbmedvv/__5a.html",
  },
  {
    id: "sgb9-167",
    short: "§ 167 SGB IX",
    label: "§ 167 Neuntes Buch Sozialgesetzbuch: Prävention",
    url: "https://www.gesetze-im-internet.de/sgb_9_2018/__167.html",
  },
  {
    id: "sgb5-20",
    short: "§ 20 SGB V",
    label: "§ 20 Fünftes Buch Sozialgesetzbuch: Primäre Prävention und Gesundheitsförderung",
    url: "https://www.gesetze-im-internet.de/sgb_5/__20.html",
  },
  {
    id: "vbg-erreichbarkeit",
    short: "VBG, Erreichbarkeit",
    label:
      "VBG – Ihre gesetzliche Unfallversicherung (2019): Erweiterte Erreichbarkeit – Gut gestaltet im Betrieb (PDF, Seite 24: Maßnahmen im Team)",
    url: "https://www.vbg.de/cms/_Resources/Persistent/9/9/1/9/9919fe98f88dda8b01f1a120c6c920b5e79d1b2f/VBG-Fachwissen_Erreichbarkeit.pdf",
  },
  {
    id: "dguv-erholungszeiten",
    short: "DGUV, Erholungszeiten",
    label:
      "Deutsche Gesetzliche Unfallversicherung, Sachgebiet Psyche und Gesundheit in der Arbeitswelt: Erholungszeiten",
    url: "https://www.dguv.de/fb-gesundheitimbetrieb/sachgebiete/sg-psyche/erfahrungsschatz/arbeitszeit/erholungszeiten/index.jsp",
  },
  {
    id: "spektrum-bett",
    short: "Spektrum, Zubettgehen",
    label:
      "Spektrum der Wissenschaft: Bedtime Procrastination: Immer zu spät ins Bett",
    url: "https://www.spektrum.de/news/bedtime-procrastination-immer-zu-spaet-ins-bett/2026579",
  },
  {
    id: "cleveland-bett",
    short: "Cleveland Clinic",
    label:
      "Cleveland Clinic: Choosing Me-Time Over Sleep? Here’s What To Do About Revenge Bedtime Procrastination",
    url: "https://health.clevelandclinic.org/revenge-bedtime-procrastination",
  },
  {
    id: "gvat-erholung",
    short: "Gesundheit.gv.at, Erholung",
    label:
      "Öffentliches Gesundheitsportal Österreichs: Erholung im Alltag & Urlaub",
    url: "https://www.gesundheit.gv.at/leben/stress/urlaub.html",
  },
  {
    id: "tk-zeitmanagement",
    short: "TK, Zeitmanagement",
    label:
      "Techniker Krankenkasse: Weniger Stress durch Zeitmanagement",
    url: "https://www.tk.de/techniker/gesundheit-foerdern/stress-entspannung/balance-im-job/stress-vermeiden-zeitmanagement-in-beruf-und-studium-2007194",
  },
  {
    id: "bpr-ueberlastung",
    short: "Personalrat, Überlastungsanzeige",
    label:
      "BPR a.i.V. Trier, Personalvertretung in Rheinland-Pfalz (2022): Themenheft 6: Überlastungsanzeige (PDF, Teil C: Inhalte)",
    url: "https://www.bpr.rlp.de/Internet/global/themen.nsf/b81d6f06b181d7e7c1256e920051ac19/557E868ACEE3891BC12588B60040EE16/$FILE/2022_09_01_%C3%9Cberlastungsanzeige.pdf",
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
  {
    id: "reinecke-2016",
    short: "Reinecke & Hofmann 2016",
    label:
      "Reinecke, L. & Hofmann, W. (2016): Slacking Off or Winding Down? Human Communication Research 42(3), 441–461. DOI 10.1111/hcre.12082",
  },
  {
    id: "ebrahim-2013",
    short: "Ebrahim 2013",
    label:
      "Ebrahim, I. O. et al. (2013): Alcohol and Sleep I: Effects on Normal Sleep. Alcoholism: Clinical and Experimental Research 37(4), 539–549. DOI 10.1111/acer.12006",
  },
  {
    id: "kim-2017",
    short: "Kim 2017",
    label:
      "Kim, S., Park, Y. & Niu, Q. (2017): Micro-break activities at work to recover from daily work demands. Journal of Organizational Behavior 38(1), 28–44. DOI 10.1002/job.2109",
  },
  {
    id: "masicampo-2011",
    short: "Masicampo & Baumeister 2011",
    label:
      "Masicampo, E. J. & Baumeister, R. F. (2011): Consider it done! Plan making can eliminate the cognitive effects of unfulfilled goals. Journal of Personality and Social Psychology 101(4), 667–683. DOI 10.1037/a0024192",
  },
  {
    id: "nauts-2019",
    short: "Nauts 2019",
    label:
      "Nauts, S. et al. (2019): The Explanations People Give for Going to Bed Late: A Qualitative Study of the Varieties of Bedtime Procrastination. Behavioral Sleep Medicine 17(6), 753–762. DOI 10.1080/15402002.2018.1491850",
  },
  {
    id: "lally-2010",
    short: "Lally 2010",
    label:
      "Lally, P. et al. (2010): How are habits formed: Modelling habit formation in the real world. European Journal of Social Psychology 40(6), 998–1009. DOI 10.1002/ejsp.674",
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
    "Automatische Wiedergabe",
    "Die nächste Folge oder das nächste Video startet von selbst. In den Einstellungen lässt sich das meist abschalten.",
  ],
  [
    "Belastungsintoleranz",
    "Beschwerden werden nach körperlicher oder geistiger Anstrengung länger anhaltend schlechter. Das gehört ärztlich abgeklärt.",
  ],
  [
    "Betriebliches Eingliederungsmanagement",
    "Wer innerhalb eines Jahres länger als sechs Wochen arbeitsunfähig war, klärt mit dem Arbeitgeber, was hilft. Das geht nur mit eigener Zustimmung (§ 167 Abs. 2 SGB IX).",
  ],
  [
    "Computerspielstörung",
    "Krankheitsbild der WHO: Kontrollverlust, Vorrang des Spielens und Weitermachen trotz Schäden, mit erheblicher Beeinträchtigung, in der Regel über mindestens zwölf Monate.",
  ],
  [
    "Effektgröße d oder g",
    "Maß dafür, wie weit zwei Gruppen auseinanderliegen. Um 0,2 gilt als klein, um 0,5 als mittel, um 0,8 als groß.",
  ],
  [
    "Entspannung",
    "Körper und Gedanken kommen zur Ruhe. Eine der vier Erholungserfahrungen.",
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
    "Gefährdungsbeurteilung",
    "Prüfung des Arbeitgebers, was an der Arbeit gefährlich oder krank machend ist. Psychische Belastungen gehören dazu (§ 5 ArbSchG).",
  ],
  [
    "Grübeln",
    "Dieselben Gedanken kehren immer wieder, ohne dass ein nächster Schritt herauskommt.",
  ],
  [
    "Kleine Fassung",
    "Sehr kurze Form einer Gewohnheit für schlechte Tage. Der Auslöser bleibt derselbe.",
  ],
  [
    "Könnenserlebnis",
    "Etwas Neues oder Kniffliges gelingt. Das kann anstrengen und trotzdem erholen (englisch: mastery).",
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
    "Ruhepause",
    "Im Voraus festgelegte Unterbrechung der Arbeit nach § 4 Arbeitszeitgesetz. Sie zählt nicht zur Arbeitszeit.",
  ],
  [
    "Ruhezeit",
    "Zeit zwischen dem Ende der täglichen Arbeitszeit und dem nächsten Arbeitsbeginn, in der Regel mindestens elf Stunden (§ 5 ArbZG). Der Arbeitsweg gehört grundsätzlich dazu.",
  ],
  [
    "Schläfrigkeit",
    "Der Drang einzuschlafen. Sie ist etwas anderes als Ermüdung nach Anstrengung.",
  ],
  [
    "Schlafstörung (Insomnie)",
    "Schlechter Schlaf in mindestens drei Nächten pro Woche über mehr als einen Monat, unter dem die Lebensqualität leidet.",
  ],
  [
    "Sekundenschlaf",
    "Kurzes, ungewolltes Einnicken. Am Steuer lebensgefährlich.",
  ],
  [
    "Selbstbestimmung",
    "In der Freizeit selbst entscheiden, was man wann tut (englisch: control).",
  ],
  [
    "Traumschlaf (REM-Schlaf)",
    "Schlafphase mit lebhaften Träumen und schnellen Augenbewegungen (englisch: rapid eye movement).",
  ],
  [
    "Wenn-Dann-Plan",
    "Vorsatz, der einen Auslöser fest mit einer Handlung verbindet: „Wenn X eintritt, dann tue ich Y.“",
  ],
  [
    "Wunschvorsorge",
    "Arbeitsmedizinische Vorsorge, die der Arbeitgeber auf Wunsch der Beschäftigten in der Regel ermöglichen muss (§ 5a ArbMedVV).",
  ],
];
