import { R } from "../data/rechtsstand";
import type { SourceRef, Stage, StudyRef } from "../model/types";

export const EDITORIAL_DATE = "2026-12-23";

/** Lernbereiche 5 and 6 of the concept follow in a later stage of the package. */
export const STAGES: readonly Stage[] = [
  {
    lb: 1,
    topicCode: "etappe-1",
    title: "Veränderungen und Notfälle erkennen",
    shortTitle: "Erkennen",
    subtitle: "Plötzlich oder schleichend, beobachten, abklären, Hören und Sehen",
    icon: "eye",
  },
  {
    lb: 2,
    topicCode: "etappe-2",
    title: "Auf Augenhöhe reden",
    shortTitle: "Reden",
    subtitle: "Selbstbestimmung achten, Hilfe anbieten, Demenz, Autofahren",
    icon: "talk",
  },
  {
    lb: 3,
    topicCode: "etappe-3",
    title: "Vorsorge und Ordnung",
    shortTitle: "Vorsorge",
    subtitle: "Vollmacht, Patientenverfügung, Notfallmappe, Schutz vor Telefonbetrug",
    icon: "folder",
  },
  {
    lb: 4,
    topicCode: "etappe-4",
    title: "Das Pflegesystem nutzen",
    shortTitle: "Pflegesystem",
    subtitle: "Pflegegrad, Leistungen, Beruf und Pflege, Krankenhaus",
    icon: "blocks",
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
    contact: R.notruf,
    availability: "24/7",
    is24_7: true,
    purpose: "Lebensgefahr: plötzlich verwirrt oder teilnahmslos, einseitige Schwäche, Bewusstlosigkeit, akute Suizidgefahr",
    url: "https://gesund.bund.de/notfallnummern",
  },
  {
    name: "Polizei",
    contact: R.polizei,
    availability: "24/7",
    is24_7: true,
    purpose: "Bedrohung und Gewalt, verdächtige Anrufe, Geld oder Wertsachen an Betrüger übergeben",
    url: "https://www.polizei-beratung.de/themen-und-tipps/betrug/schockanrufe/",
  },
  {
    name: "Ärztlicher Bereitschaftsdienst",
    contact: R.bereitschaft,
    availability: "24/7",
    is24_7: true,
    purpose: "Dringende Beschwerden außerhalb der Sprechzeiten, die nicht lebensbedrohlich sind",
    url: "https://www.116117.de/de/index.php",
  },
  {
    name: "TelefonSeelsorge",
    contact: `${R.seelsorge1}, ${R.seelsorge2} oder ${R.seelsorge3}`,
    availability: "24/7",
    is24_7: true,
    purpose: "Zum Reden bei Sorgen, Überlastung und Suizidgedanken. Kostenlos und anonym.",
    url: "https://www.telefonseelsorge.de/",
  },
  {
    name: "Sperr-Notruf",
    contact: R.sperrnotruf,
    availability: "24/7",
    is24_7: true,
    purpose: "Bankkarten und Onlinebanking sperren, zum Beispiel nach einem Betrugsanruf",
    url: "https://www.sperr-notruf.de/",
  },
  {
    name: "Pflegetelefon",
    contact: R.pflegetelefon,
    availability: R.pflegetelefonZeiten,
    is24_7: false,
    purpose: "Vertrauliche Beratung für Angehörige, auch wenn es zu Hause zu viel wird",
    url: "https://www.bmbfsfj.bund.de/bmbfsfj/themen/aeltere-menschen/hilfe-und-pflege/servicetelefon-pflege-und-informationsportal-wege-zur-pflege",
  },
  {
    name: "Giftnotruf",
    contact: "Nummer deiner Region in der Liste",
    availability: "Zeiten in der Liste",
    is24_7: false,
    purpose: "Ein Medikament verwechselt, doppelt oder in zu großer Menge genommen",
    url: "https://www.bvl.bund.de/DE/Arbeitsbereiche/01_Lebensmittel/03_Verbraucher/09_InfektionenIntoxikationen/02_Giftnotrufzentralen/lm_LMVergiftung_giftnotrufzentralen_node.html",
  },
];

/**
 * Pages whose real title was read on EDITORIAL_DATE. PMC and PubMed answer scripts with a bot check, which was not
 * bypassed: the titles of these studies were read through the NCBI interface (see docs/alternde-eltern-quellen.md).
 */
export const SOURCES: readonly SourceRef[] = [
  {
    id: "delir-leitlinie",
    short: "Patientenleitlinie Delir",
    label:
      "S3-Patientenleitlinie: Delir im höheren Lebensalter (AWMF-Leitlinie, Januar 2026, PDF)",
    url: "https://evkb.de/fileadmin/evkb-content/help/dokumente/2026-01-s3-patientenleitlinie-delir-im-hoeheren-lebensalter.pdf",
  },
  {
    id: "gb-notfallnummern",
    short: "gesund.bund.de: Notfallnummern",
    label:
      "gesund.bund.de: Nummern für den Notfall",
    url: "https://gesund.bund.de/notfallnummern",
  },
  {
    id: "gb-schlaganfall",
    short: "gesund.bund.de: Schlaganfall",
    label:
      "gesund.bund.de: Schlaganfall: Symptome und Behandlung",
    url: "https://gesund.bund.de/schlaganfall",
  },
  {
    id: "gb-tia",
    short: "gesund.bund.de: TIA",
    label:
      "gesund.bund.de: Transitorische ischämische Attacke (TIA)",
    url: "https://gesund.bund.de/transitorische-ischaemische-attacke-tia",
  },
  {
    id: "drk-bewusstlos",
    short: "DRK: Bewusstlosigkeit",
    label:
      "Deutsches Rotes Kreuz: Bewusstlosigkeit überprüfen",
    url: "https://www.drk.de/hilfe-in-deutschland/erste-hilfe/bewusstlosigkeit/",
  },
  {
    id: "iqwig-kopf",
    short: "IQWiG: Gehirnerschütterung",
    label:
      "Gesundheitsinformation.de (IQWiG): Gehirnerschütterung",
    url: "https://www.gesundheitsinformation.de/gehirnerschuetterung.html",
  },
  {
    id: "hirnstiftung-kopf",
    short: "Hirnstiftung: Stoß auf den Kopf",
    label:
      "Deutsche Hirnstiftung: Gehirnerschütterung: Kinder und ältere Menschen im Auge behalten",
    url: "https://hirnstiftung.org/gehirnerschuetterung-kinder-und-aeltere-menschen-im-auge-behalten/",
  },
  {
    id: "patientenservice",
    short: "116117.de: Patientenservice",
    label:
      "116117.de: Der Patientenservice (ärztlicher Bereitschaftsdienst)",
    url: "https://www.116117.de/de/index.php",
  },
  {
    id: "burton-2021",
    short: "Burton 2021",
    label:
      "Burton, J. K. et al. (2021): Non-pharmacological interventions for preventing delirium in hospitalised non-ICU patients. Cochrane Database of Systematic Reviews 2021(11), CD013307. DOI 10.1002/14651858.CD013307.pub3",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8623130/",
  },
  {
    id: "bmg-diagnose",
    short: "BMG: Demenz, die Diagnose",
    label:
      "Bundesministerium für Gesundheit: Demenz. Die Diagnose",
    url: "https://www.bundesgesundheitsministerium.de/themen/pflege/online-ratgeber-demenz/die-diagnose",
  },
  {
    id: "gb-psyche-alter",
    short: "gesund.bund.de: Psyche im Alter",
    label:
      "gesund.bund.de: Geistig fit bleiben im Alter",
    url: "https://gesund.bund.de/psychische-gesundheit-im-alter",
  },
  {
    id: "gb-arztbesuch",
    short: "gesund.bund.de: Arztbesuch",
    label:
      "gesund.bund.de: Gut vorbereitet für den Arztbesuch",
    url: "https://gesund.bund.de/arztbesuch-vorbereiten",
  },
  {
    id: "stgb-203",
    short: "§ 203 StGB",
    label:
      "§ 203 StGB: Verletzung von Privatgeheimnissen",
    url: "https://www.gesetze-im-internet.de/stgb/__203.html",
  },
  {
    id: "iqwig-alzheimer",
    short: "IQWiG: Alzheimer-Demenz",
    label:
      "Gesundheitsinformation.de (IQWiG): Alzheimer-Demenz",
    url: "https://www.gesundheitsinformation.de/alzheimer-demenz.html",
  },
  {
    id: "kusoro-2025",
    short: "Kusoro 2025",
    label:
      "Kusoro, O. et al. (2025): Time to Diagnosis in Dementia: A Systematic Review With Meta-Analysis. International Journal of Geriatric Psychiatry 40(7), e70129. DOI 10.1002/gps.70129",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12300619/",
  },
  {
    id: "quinn-2021",
    short: "Quinn 2021",
    label:
      "Quinn, T. J. et al. (2021): Informant Questionnaire on Cognitive Decline in the Elderly (IQCODE) for the detection of dementia within community dwelling populations. Cochrane Database of Systematic Reviews 2021(7), CD010079. DOI 10.1002/14651858.CD010079.pub3",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8407460/",
  },
  {
    id: "iqwig-depression",
    short: "IQWiG: Depression",
    label:
      "Gesundheitsinformation.de (IQWiG): Depression",
    url: "https://www.gesundheitsinformation.de/depression.html",
  },
  {
    id: "dh-suizid",
    short: "Depressionshilfe: Suizidalität",
    label:
      "Stiftung Deutsche Depressionshilfe: Suizidalität erkennen & Hilfe finden",
    url: "https://www.deutsche-depressionshilfe.de/wissen/suizidalitaet",
  },
  {
    id: "telefonseelsorge",
    short: "TelefonSeelsorge",
    label:
      "TelefonSeelsorge Deutschland: Sorgen kann man teilen",
    url: "https://www.telefonseelsorge.de/",
  },
  {
    id: "msd-gewicht",
    short: "MSD Manual: Gewichtsverlust",
    label:
      "MSD Manual, Ausgabe für Patienten: Unfreiwilliger Gewichtsverlust",
    url: "https://www.msdmanuals.com/de/heim/spezialthemen/unspezifische-symptome/unfreiwilliger-gewichtsverlust",
  },
  {
    id: "iqwig-schwerhoerig",
    short: "IQWiG: Schwerhörigkeit",
    label:
      "Gesundheitsinformation.de (IQWiG): Schwerhörigkeit und Gehörlosigkeit bei Erwachsenen",
    url: "https://www.gesundheitsinformation.de/schwerhoerigkeit-und-gehoerlosigkeit-bei-erwachsenen.html",
  },
  {
    id: "gb-schwerhoerig",
    short: "gesund.bund.de: Schwerhörigkeit",
    label:
      "gesund.bund.de: Schwerhörigkeit, Gehörlosigkeit Erwachsene",
    url: "https://gesund.bund.de/schwerhoerigkeit-gehoerlosigkeit-erwachsene",
  },
  {
    id: "iqwig-hoer-tipps",
    short: "IQWiG: Tipps bei Schwerhörigkeit",
    label:
      "Gesundheitsinformation.de (IQWiG): Tipps für schwerhörige oder gehörlose Erwachsene",
    url: "https://www.gesundheitsinformation.de/tipps-fuer-schwerhoerige-oder-gehoerlose-erwachsene.html",
  },
  {
    id: "gb-hoersturz",
    short: "gesund.bund.de: Hörsturz",
    label:
      "gesund.bund.de: Hörsturz: Symptome, Ursachen, Behandlung",
    url: "https://gesund.bund.de/hoersturz",
  },
  {
    id: "ferguson-2026",
    short: "Ferguson 2026",
    label:
      "Ferguson, M. A. et al. (2026): Hearing aids for mild to moderate hearing loss in adults. Cochrane Database of Systematic Reviews 2026(8), CD012023. DOI 10.1002/14651858.CD012023.pub3",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13509011/",
  },
  {
    id: "simpson-2019",
    short: "Simpson 2019",
    label:
      "Simpson, A. N. et al. (2019): Time From Hearing Aid Candidacy to Hearing Aid Adoption: A Longitudinal Cohort Study. Ear and Hearing 40(3), 468–476. DOI 10.1097/AUD.0000000000000641",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6363915/",
  },
  {
    id: "lin-2023",
    short: "Lin 2023",
    label:
      "Lin, F. R. et al. (2023): Hearing intervention versus health education control to reduce cognitive decline in older adults with hearing loss in the USA (ACHIEVE): a multicentre, randomised controlled trial. The Lancet 402(10404), 786–797. DOI 10.1016/S0140-6736(23)01406-X",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10529382/",
  },
  {
    id: "gb-sehen",
    short: "gesund.bund.de: Sehen im Alter",
    label:
      "gesund.bund.de: Sehen im Alter: Veränderungen, Risiken und Informationen",
    url: "https://gesund.bund.de/sehen-im-alter",
  },
  {
    id: "iqwig-katarakt",
    short: "IQWiG: Grauer Star",
    label:
      "Gesundheitsinformation.de (IQWiG): Grauer Star (Katarakt)",
    url: "https://www.gesundheitsinformation.de/grauer-star-katarakt.html",
  },
  {
    id: "nakou-2025",
    short: "Nakou 2025",
    label:
      "Nakou, A. et al. (2025): Loneliness, social isolation, and living alone: a comprehensive systematic review, meta-analysis, and meta-regression of mortality risks in older adults. Aging Clinical and Experimental Research 37(1), 29. DOI 10.1007/s40520-024-02925-1",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11750934/",
  },
  {
    id: "bgb-630d",
    short: "§ 630d BGB",
    label:
      "§ 630d BGB: Einwilligung",
    url: "https://www.gesetze-im-internet.de/bgb/__630d.html",
  },
  {
    id: "bgb-1358",
    short: "§ 1358 BGB",
    label:
      "§ 1358 BGB: Gegenseitige Vertretung von Ehegatten in Angelegenheiten der Gesundheitssorge",
    url: "https://www.gesetze-im-internet.de/bgb/__1358.html",
  },
  {
    id: "bgb-1814",
    short: "§ 1814 BGB",
    label:
      "§ 1814 BGB: Voraussetzungen",
    url: "https://www.gesetze-im-internet.de/bgb/__1814.html",
  },
  {
    id: "bgb-1816",
    short: "§ 1816 BGB",
    label:
      "§ 1816 BGB: Eignung und Auswahl des Betreuers; Berücksichtigung der Wünsche des Volljährigen",
    url: "https://www.gesetze-im-internet.de/bgb/__1816.html",
  },
  {
    id: "bgb-1820",
    short: "§ 1820 BGB",
    label:
      "§ 1820 BGB: Vorsorgevollmacht und Kontrollbetreuung",
    url: "https://www.gesetze-im-internet.de/bgb/__1820.html",
  },
  {
    id: "bgb-1821",
    short: "§ 1821 BGB",
    label:
      "§ 1821 BGB: Pflichten des Betreuers; Wünsche des Betreuten",
    url: "https://www.gesetze-im-internet.de/bgb/__1821.html",
  },
  {
    id: "bgb-1827",
    short: "§ 1827 BGB",
    label:
      "§ 1827 BGB: Patientenverfügung; Behandlungswünsche oder mutmaßlicher Wille des Betreuten",
    url: "https://www.gesetze-im-internet.de/bgb/__1827.html",
  },
  {
    id: "bgb-1828",
    short: "§ 1828 BGB",
    label:
      "§ 1828 BGB: Gespräch zur Feststellung des Patientenwillens",
    url: "https://www.gesetze-im-internet.de/bgb/__1828.html",
  },
  {
    id: "bgb-1829",
    short: "§ 1829 BGB",
    label:
      "§ 1829 BGB: Genehmigung des Betreuungsgerichts bei ärztlichen Maßnahmen",
    url: "https://www.gesetze-im-internet.de/bgb/__1829.html",
  },
  {
    id: "bgb-1831",
    short: "§ 1831 BGB",
    label:
      "§ 1831 BGB: Freiheitsentziehende Unterbringung und freiheitsentziehende Maßnahmen",
    url: "https://www.gesetze-im-internet.de/bgb/__1831.html",
  },
  {
    id: "bgb-1922",
    short: "§ 1922 BGB",
    label:
      "§ 1922 BGB: Gesamtrechtsnachfolge",
    url: "https://www.gesetze-im-internet.de/bgb/__1922.html",
  },
  {
    id: "lpartg-21",
    short: "§ 21 LPartG",
    label:
      "§ 21 LPartG: Anwendung eherechtlicher Regelungen auf Lebenspartnerschaften",
    url: "https://www.gesetze-im-internet.de/lpartg/__21.html",
  },
  {
    id: "btog-7",
    short: "§ 7 BtOG",
    label:
      "§ 7 BtOG: Öffentliche Beglaubigung; Verordnungsermächtigung",
    url: "https://www.gesetze-im-internet.de/btog/__7.html",
  },
  {
    id: "gbo-29",
    short: "§ 29 GBO",
    label:
      "§ 29 GBO (Grundbuchordnung)",
    url: "https://www.gesetze-im-internet.de/gbo/__29.html",
  },
  {
    id: "bgb-492",
    short: "§ 492 BGB",
    label:
      "§ 492 BGB: Form, Vertragsinhalt und Vertragsschluss",
    url: "https://www.gesetze-im-internet.de/bgb/__492.html",
  },
  {
    id: "sgb5-31a",
    short: "§ 31a SGB V",
    label:
      "§ 31a SGB V: Medikationsplan",
    url: "https://www.gesetze-im-internet.de/sgb_5/__31a.html",
  },
  {
    id: "bmjv-notvertretung",
    short: "BMJV: Notvertretung",
    label:
      "Bundesministerium der Justiz und für Verbraucherschutz: Ehegattennotvertretung",
    url: "https://www.bmjv.de/DE/themen/vorsorge_betreuungsrecht/ehegattennotvertretung/ehegattennotvertretung_node.html",
  },
  {
    id: "vz-vollmacht",
    short: "Verbraucherzentrale: Vorsorgevollmacht",
    label:
      "Verbraucherzentrale: Vorsorgevollmacht: Warum sie so wichtig ist",
    url: "https://www.verbraucherzentrale.de/wissen/gesundheit-pflege/aerztinnen-und-kliniken/vorsorgevollmacht-warum-sie-so-wichtig-ist-46972",
  },
  {
    id: "polizei-vollmacht",
    short: "Polizei: Vollmachten",
    label:
      "Polizeiliche Kriminalprävention: Vollmachten: So schützt man sich vor Betrug",
    url: "https://www.polizei-beratung.de/medienangebot/detail/29803-vollmachtsmissbrauch-v1/",
  },
  {
    id: "iqwig-verfuegung",
    short: "IQWiG: Patientenverfügung",
    label:
      "Gesundheitsinformation.de (IQWiG): Was ist eine Patientenverfügung?",
    url: "https://www.gesundheitsinformation.de/was-ist-eine-patientenverfuegung.html",
  },
  {
    id: "gb-verfuegung",
    short: "gesund.bund.de: Patientenverfügung",
    label:
      "gesund.bund.de: Patientenverfügung",
    url: "https://gesund.bund.de/wege-im-gesundheitswesen/erwachsenenleben/alter/patientenverfuegung-und-co/patientenverfuegung",
  },
  {
    id: "bmjv-verfuegung",
    short: "BMJV: Patientenverfügung",
    label:
      "Bundesministerium der Justiz und für Verbraucherschutz: Broschüre Patientenverfügung mit Textbausteinen",
    url: "https://www.bmjv.de/SharedDocs/Publikationen/DE/Broschueren/Patientenverfuegung.html",
  },
  {
    id: "bryant-2013",
    short: "Bryant 2013",
    label:
      "Bryant, J. et al. (2013): The accuracy of surrogate decision makers: informed consent in hypothetical acute stroke scenarios. BMC Emergency Medicine 13, 18. DOI 10.1186/1471-227X-13-18",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4225766/",
  },
  {
    id: "detering-2010",
    short: "Detering 2010",
    label:
      "Detering, K. M. et al. (2010): The impact of advance care planning on end of life care in elderly patients: randomised controlled trial. BMJ 340, c1345. DOI 10.1136/bmj.c1345",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2844949/",
  },
  {
    id: "goetze-2025",
    short: "Götze 2025",
    label:
      "Götze, K. et al. (2025): Care Consistency With Care Preferences in Nursing Homes: A Cluster-Randomized Study of the Effects of an Advance Care Planning Program (BEVOR). Deutsches Ärzteblatt International 122(14), 379–386. DOI 10.3238/arztebl.m2025.0077",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12571391/",
  },
  {
    id: "gb-krankenhaus",
    short: "gesund.bund.de: Klinikaufenthalt",
    label:
      "gesund.bund.de: Im Krankenhaus: Aufenthalt vorbereiten",
    url: "https://gesund.bund.de/wege-im-gesundheitswesen/erwachsenenleben/alter/im-krankenhaus/aufenthalt-vorbereiten",
  },
  {
    id: "gb-notfalldaten",
    short: "gesund.bund.de: Notfalldatensatz",
    label:
      "gesund.bund.de: Notfalldatensatz (NFD): Wichtige Informationen im entscheidenden Moment",
    url: "https://gesund.bund.de/notfalldatensatz-nfd",
  },
  {
    id: "kbv-medikationsplan",
    short: "KBV: Medikationsplan",
    label:
      "Kassenärztliche Bundesvereinigung: Medikationsplan",
    url: "https://www.kbv.de/praxis/verordnungen/arzneimittel/medikationsplan",
  },
  {
    id: "gb-epa",
    short: "gesund.bund.de: Patientenakte",
    label:
      "gesund.bund.de: Die elektronische Patientenakte",
    url: "https://gesund.bund.de/die-elektronische-patientenakte",
  },
  {
    id: "zvr-irrtuemer",
    short: "Vorsorgeregister: Irrtümer",
    label:
      "Zentrales Vorsorgeregister: Häufige Irrtümer",
    url: "https://www.vorsorgeregister.de/privatpersonen/haeufige-irrtuemer",
  },
  {
    id: "zvr-privat",
    short: "Vorsorgeregister: Privatpersonen",
    label:
      "Zentrales Vorsorgeregister: Privatpersonen",
    url: "https://www.vorsorgeregister.de/privatpersonen",
  },
  {
    id: "vz-digital",
    short: "Verbraucherzentrale: Digitale Vorsorge",
    label:
      "Verbraucherzentrale: Digitale Vorsorge, digitaler Nachlass: Was passiert mit meinen Daten?",
    url: "https://www.verbraucherzentrale.de/wissen/digitale-welt/datenschutz/digitale-vorsorge-digitaler-nachlass-was-passiert-mit-meinen-daten-12002",
  },
  {
    id: "polizei-schockanrufe",
    short: "Polizei: Schockanrufe",
    label:
      "Polizeiliche Kriminalprävention: Schockanruf: So schützen Sie sich vor Telefonbetrug",
    url: "https://www.polizei-beratung.de/themen-und-tipps/betrug/schockanrufe/",
  },
  {
    id: "polizei-enkeltrick",
    short: "Polizei: Enkeltrick",
    label:
      "Polizeiliche Kriminalprävention: Enkeltrick",
    url: "https://www.polizei-beratung.de/themen-und-tipps/betrug/enkeltrick/",
  },
  {
    id: "polizei-falsche",
    short: "Polizei: Falsche Polizisten",
    label:
      "Polizeiliche Kriminalprävention: Falscher Polizist",
    url: "https://www.polizei-beratung.de/themen-und-tipps/betrug/betrug-durch-falsche-polizisten/",
  },
  {
    id: "polizei-phishing",
    short: "Polizei: Phishing",
    label:
      "Polizeiliche Kriminalprävention: Beim Phishing greifen Betrüger sensible Daten ab",
    url: "https://www.polizei-beratung.de/themen-und-tipps/gefahren-im-internet/phishing/",
  },
  {
    id: "scheibe-2014",
    short: "Scheibe 2014",
    label:
      "Scheibe, S. et al. (2014): Forewarning reduces fraud susceptibility in vulnerable consumers. Basic and Applied Social Psychology 36(3), 272–279. DOI 10.1080/01973533.2014.903844",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4199235/",
  },
  {
    id: "burnes-2017",
    short: "Burnes 2017",
    label:
      "Burnes, D. et al. (2017): Prevalence of Financial Fraud and Scams Among Older Adults in the United States: A Systematic Review and Meta-Analysis. American Journal of Public Health 107(8), e13–e21. DOI 10.2105/AJPH.2017.303821",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5508139/",
  },
  {
    id: "sperr-notruf",
    short: "Sperr-Notruf",
    label:
      "Sperr-Notruf: Startseite",
    url: "https://www.sperr-notruf.de/",
  },
  {
    id: "pflegetelefon",
    short: "BMBFSFJ: Pflegetelefon",
    label:
      "Bundesfamilienministerium: Pflegetelefon",
    url: "https://www.bmbfsfj.bund.de/bmbfsfj/themen/aeltere-menschen/hilfe-und-pflege/servicetelefon-pflege-und-informationsportal-wege-zur-pflege",
  },
  {
    id: "zqp-krise",
    short: "ZQP: Gewalt in der Pflege",
    label:
      "Stiftung ZQP: Gewalt in der Pflege (mit Übersicht der Krisentelefone)",
    url: "https://www.zqp.de/schwerpunkt/gewalt-pflege/",
  },
  {
    id: "bvl-giftnotruf",
    short: "BVL: Giftnotrufzentralen",
    label:
      "Bundesamt für Verbraucherschutz und Lebensmittelsicherheit: Liste der Giftnotrufzentralen",
    url: "https://www.bvl.bund.de/DE/Arbeitsbereiche/01_Lebensmittel/03_Verbraucher/09_InfektionenIntoxikationen/02_Giftnotrufzentralen/lm_LMVergiftung_giftnotrufzentralen_node.html",
  },
  {
    id: "gb-hitze",
    short: "gesund.bund.de: Hitze",
    label:
      "gesund.bund.de: Hitze: Ältere und Pflegebedürftige",
    url: "https://gesund.bund.de/hitze-pflegebeduerftigkeit",
  },
  {
    id: "drk-hitzschlag",
    short: "DRK: Hitzschlag",
    label:
      "Deutsches Rotes Kreuz: Hitzschlag - was tun?",
    url: "https://www.drk.de/hilfe-in-deutschland/erste-hilfe/hitzschlag/",
  },
  {
    id: "dalzg-autofahren",
    short: "DAlzG: Autofahren",
    label:
      "Deutsche Alzheimer Gesellschaft: Informationsblatt 19, Autofahren und Demenz (PDF)",
    url: "https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt19_autofahren_dalzg.pdf",
  },
  // Stage 2: LB 2 and LB 4.
  {
    id: "sgb11-14",
    short: "§ 14 SGB XI",
    label:
      "§ 14 SGB XI: Begriff der Pflegebedürftigkeit",
    url: "https://www.gesetze-im-internet.de/sgb_11/__14.html",
  },
  {
    id: "sgb11-15",
    short: "§ 15 SGB XI",
    label:
      "§ 15 SGB XI: Ermittlung des Grades der Pflegebedürftigkeit, Begutachtungsinstrument",
    url: "https://www.gesetze-im-internet.de/sgb_11/__15.html",
  },
  {
    id: "sgb11-anlage2",
    short: "Anlage 2 SGB XI",
    label:
      "Anlage 2 SGB XI: Bewertungssystematik (Summe der Punkte und gewichtete Punkte)",
    url: "https://www.gesetze-im-internet.de/sgb_11/anlage_2.html",
  },
  {
    id: "sgb11-18a",
    short: "§ 18a SGB XI",
    label:
      "§ 18a SGB XI: Begutachtungsverfahren",
    url: "https://www.gesetze-im-internet.de/sgb_11/__18a.html",
  },
  {
    id: "sgb11-18c",
    short: "§ 18c SGB XI",
    label:
      "§ 18c SGB XI: Entscheidung über den Antrag, Fristen",
    url: "https://www.gesetze-im-internet.de/sgb_11/__18c.html",
  },
  {
    id: "sgb11-19",
    short: "§ 19 SGB XI",
    label:
      "§ 19 SGB XI: Begriff der Pflegeperson",
    url: "https://www.gesetze-im-internet.de/sgb_11/__19.html",
  },
  {
    id: "sgb11-33",
    short: "§ 33 SGB XI",
    label:
      "§ 33 SGB XI: Leistungsvoraussetzungen",
    url: "https://www.gesetze-im-internet.de/sgb_11/__33.html",
  },
  {
    id: "sgb11-7a",
    short: "§ 7a SGB XI",
    label:
      "§ 7a SGB XI: Pflegeberatung",
    url: "https://www.gesetze-im-internet.de/sgb_11/__7a.html",
  },
  {
    id: "sgb11-36",
    short: "§ 36 SGB XI",
    label:
      "§ 36 SGB XI: Pflegesachleistung",
    url: "https://www.gesetze-im-internet.de/sgb_11/__36.html",
  },
  {
    id: "sgb11-37",
    short: "§ 37 SGB XI",
    label:
      "§ 37 SGB XI: Pflegegeld für selbst beschaffte Pflegehilfen",
    url: "https://www.gesetze-im-internet.de/sgb_11/__37.html",
  },
  {
    id: "sgb11-38",
    short: "§ 38 SGB XI",
    label:
      "§ 38 SGB XI: Kombination von Geldleistung und Sachleistung",
    url: "https://www.gesetze-im-internet.de/sgb_11/__38.html",
  },
  {
    id: "sgb11-39",
    short: "§ 39 SGB XI",
    label:
      "§ 39 SGB XI: Häusliche Pflege bei Verhinderung der Pflegeperson",
    url: "https://www.gesetze-im-internet.de/sgb_11/__39.html",
  },
  {
    id: "sgb11-41",
    short: "§ 41 SGB XI",
    label:
      "§ 41 SGB XI: Tagespflege und Nachtpflege",
    url: "https://www.gesetze-im-internet.de/sgb_11/__41.html",
  },
  {
    id: "sgb11-42a",
    short: "§ 42a SGB XI",
    label:
      "§ 42a SGB XI: Gemeinsamer Jahresbetrag",
    url: "https://www.gesetze-im-internet.de/sgb_11/__42a.html",
  },
  {
    id: "sgb11-44",
    short: "§ 44 SGB XI",
    label:
      "§ 44 SGB XI: Leistungen zur sozialen Sicherung der Pflegepersonen",
    url: "https://www.gesetze-im-internet.de/sgb_11/__44.html",
  },
  {
    id: "sgb11-44a",
    short: "§ 44a SGB XI",
    label:
      "§ 44a SGB XI: Zusätzliche Leistungen bei Pflegezeit und kurzzeitiger Arbeitsverhinderung",
    url: "https://www.gesetze-im-internet.de/sgb_11/__44a.html",
  },
  {
    id: "sgb11-45",
    short: "§ 45 SGB XI",
    label:
      "§ 45 SGB XI: Pflegekurse für Angehörige und ehrenamtliche Pflegepersonen",
    url: "https://www.gesetze-im-internet.de/sgb_11/__45.html",
  },
  {
    id: "sgb11-45b",
    short: "§ 45b SGB XI",
    label:
      "§ 45b SGB XI: Entlastungsbetrag",
    url: "https://www.gesetze-im-internet.de/sgb_11/__45b.html",
  },
  {
    id: "sgb7-2",
    short: "§ 2 SGB VII",
    label:
      "§ 2 SGB VII: Versicherung kraft Gesetzes (gesetzliche Unfallversicherung)",
    url: "https://www.gesetze-im-internet.de/sgb_7/__2.html",
  },
  {
    id: "sgg-84",
    short: "§ 84 SGG",
    label:
      "§ 84 SGG: Frist und Form des Widerspruchs",
    url: "https://www.gesetze-im-internet.de/sgg/__84.html",
  },
  {
    id: "pflegezg-2",
    short: "§ 2 PflegeZG",
    label:
      "§ 2 PflegeZG: Kurzzeitige Arbeitsverhinderung",
    url: "https://www.gesetze-im-internet.de/pflegezg/__2.html",
  },
  {
    id: "pflegezg-3",
    short: "§ 3 PflegeZG",
    label:
      "§ 3 PflegeZG: Pflegezeit und sonstige Freistellungen",
    url: "https://www.gesetze-im-internet.de/pflegezg/__3.html",
  },
  {
    id: "pflegezg-4",
    short: "§ 4 PflegeZG",
    label:
      "§ 4 PflegeZG: Dauer der Inanspruchnahme",
    url: "https://www.gesetze-im-internet.de/pflegezg/__4.html",
  },
  {
    id: "pflegezg-5",
    short: "§ 5 PflegeZG",
    label:
      "§ 5 PflegeZG: Kündigungsschutz",
    url: "https://www.gesetze-im-internet.de/pflegezg/__5.html",
  },
  {
    id: "pflegezg-7",
    short: "§ 7 PflegeZG",
    label:
      "§ 7 PflegeZG: Begriffsbestimmungen",
    url: "https://www.gesetze-im-internet.de/pflegezg/__7.html",
  },
  {
    id: "fpfzg-2",
    short: "§ 2 FPfZG",
    label:
      "§ 2 FPfZG: Familienpflegezeit",
    url: "https://www.gesetze-im-internet.de/fpfzg/__2.html",
  },
  {
    id: "fpfzg-2a",
    short: "§ 2a FPfZG",
    label:
      "§ 2a FPfZG: Inanspruchnahme der Familienpflegezeit",
    url: "https://www.gesetze-im-internet.de/fpfzg/__2a.html",
  },
  {
    id: "fpfzg-3",
    short: "§ 3 FPfZG",
    label:
      "§ 3 FPfZG: Förderung der pflegebedingten Freistellung (Darlehen)",
    url: "https://www.gesetze-im-internet.de/fpfzg/__3.html",
  },
  {
    id: "sgb5-39",
    short: "§ 39 SGB V",
    label:
      "§ 39 SGB V: Krankenhausbehandlung (Absatz 1a: Entlassmanagement)",
    url: "https://www.gesetze-im-internet.de/sgb_5/__39.html",
  },
  {
    id: "sgb5-39e",
    short: "§ 39e SGB V",
    label:
      "§ 39e SGB V: Übergangspflege im Krankenhaus oder in einer sektorenübergreifenden Versorgungseinrichtung",
    url: "https://www.gesetze-im-internet.de/sgb_5/__39e.html",
  },
  {
    id: "fev-11",
    short: "§ 11 FeV",
    label:
      "§ 11 FeV: Eignung",
    url: "https://www.gesetze-im-internet.de/fev_2010/__11.html",
  },
  {
    id: "fev-46",
    short: "§ 46 FeV",
    label:
      "§ 46 FeV: Entziehung, Beschränkung, Auflagen",
    url: "https://www.gesetze-im-internet.de/fev_2010/__46.html",
  },
  {
    id: "fev-anlage4",
    short: "Anlage 4 FeV",
    label:
      "Anlage 4 FeV: Eignung und bedingte Eignung bei Erkrankungen",
    url: "https://www.gesetze-im-internet.de/fev_2010/anlage_4.html",
  },
  {
    id: "pflege-charta",
    short: "Pflege-Charta",
    label:
      "Stiftung ZQP: Pflege-Charta, grundlegende Rechte pflegebedürftiger Menschen in 8 Artikeln (PDF)",
    url: "https://www.zqp.de/wp-content/uploads/zqp-pflegecharta-artikel.pdf",
  },
  {
    id: "dalzg-selbstbestimmung",
    short: "DAlzG: Selbstbestimmung",
    label:
      "Deutsche Alzheimer Gesellschaft: Empfehlungen zur Selbstbestimmung bei Demenz (PDF)",
    url: "https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/empfehlungen/empfehlungen_selbstbestimmung.pdf",
  },
  {
    id: "dalzg-gefaehrdung",
    short: "DAlzG: Gefährdung",
    label:
      "Deutsche Alzheimer Gesellschaft: Empfehlungen zum Umgang mit Gefährdung bei Demenz (PDF)",
    url: "https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/empfehlungen/empfehlungen_gefaehrdung.pdf",
  },
  {
    id: "dalzg-reden",
    short: "DAlzG: Kommunikation",
    label:
      "Deutsche Alzheimer Gesellschaft: Umgang und Kommunikation bei Demenz",
    url: "https://www.deutsche-alzheimer.de/mit-demenz-leben/umgang-und-kommunikation",
  },
  {
    id: "pwnrw-reden",
    short: "Pflegewegweiser NRW",
    label:
      "Pflegewegweiser NRW: Mit den Eltern über Pflege sprechen",
    url: "https://www.pflegewegweiser-nrw.de/mit-den-eltern-ueber-pflege-sprechen",
  },
  {
    id: "heid-2016",
    short: "Heid 2016",
    label:
      "Heid, A. R. et al. (2016): “My Parent is so Stubborn!”—Perceptions of Aging Parents’ Persistence, Insistence, and Resistance. The Journals of Gerontology Series B 71(4), 602–612. DOI 10.1093/geronb/gbu177",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4903030/",
  },
  {
    id: "heid-2017",
    short: "Heid 2017",
    label:
      "Heid, A. R. et al. (2017): Adult Children’s Responses to Parent “Stubbornness”. The Gerontologist 57(3), 429–440. DOI 10.1093/geront/gnv691",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5881762/",
  },
  {
    id: "williams-2009",
    short: "Williams 2009",
    label:
      "Williams, K. N. et al. (2009): Elderspeak communication: impact on dementia care. American Journal of Alzheimer’s Disease & Other Dementias 24(1), 11–20. DOI 10.1177/1533317508318472",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2823803/",
  },
  {
    id: "williams-2017",
    short: "Williams 2017",
    label:
      "Williams, K. N. et al. (2017): A Communication Intervention to Reduce Resistiveness in Dementia Care: A Cluster Randomized Controlled Trial. The Gerontologist 57(4), 707–718. DOI 10.1093/geront/gnw047",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5881770/",
  },
  {
    id: "chihuri-2016",
    short: "Chihuri 2016",
    label:
      "Chihuri, S. et al. (2016): Driving Cessation and Health Outcomes in Older Adults. Journal of the American Geriatrics Society 64(2), 332–341. DOI 10.1111/jgs.13931",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5021147/",
  },
  {
    id: "dickerson-2024",
    short: "Dickerson 2024",
    label:
      "Dickerson, A. E. et al. (2024): A Systematic Review of Effective Interventions and Strategies to Support the Transition of Older Adults From Driving to Driving Retirement/Cessation. Innovation in Aging 8(6), igae054. DOI 10.1093/geroni/igae054",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11212369/",
  },
  {
    id: "pnog-727",
    short: "BR-Drucksache 727/26",
    label:
      "Bundesrat, Drucksache 727/26: Gesetzesbeschluss zum Pflegeneuordnungsgesetz vom 11. Dezember 2026 (PDF)",
    url: "https://www.bundesrat.de/SharedDocs/drucksachen/2026/0701-0800/727-26.pdf?__blob=publicationFile&v=1",
  },
  {
    id: "gb-begutachtung",
    short: "gesund.bund.de: Pflegebegutachtung",
    label:
      "gesund.bund.de: Pflegebegutachtung: Worauf muss ich achten?",
    url: "https://gesund.bund.de/pflegebegutachtung",
  },
  {
    id: "gb-widerspruch",
    short: "gesund.bund.de: Widerspruch",
    label:
      "gesund.bund.de: Widerspruch gegen Bescheide der Pflegekasse",
    url: "https://gesund.bund.de/vorgehen-gegen-bescheid-der-pflegekasse",
  },
  {
    id: "md-begutachtung",
    short: "Medizinischer Dienst",
    label:
      "Medizinischer Dienst: Pflegebegutachtung",
    url: "https://www.medizinischerdienst.de/versicherte/pflegebegutachtung/",
  },
  {
    id: "bmg-leistungen",
    short: "BMG: Leistungen",
    label:
      "Bundesministerium für Gesundheit: Leistungen der Pflegeversicherung im Überblick",
    url: "https://www.bundesgesundheitsministerium.de/themen/pflege/online-ratgeber-pflege/leistungen-der-pflegeversicherung/leistungen-im-ueberblick",
  },
  {
    id: "bmg-pflegeperson",
    short: "BMG: Absicherung",
    label:
      "Bundesministerium für Gesundheit: Soziale Absicherung für Pflegepersonen",
    url: "https://www.bundesgesundheitsministerium.de/themen/pflege/online-ratgeber-pflege/leistungen-der-pflegeversicherung/leistungen-im-ueberblick/soziale-absicherung-fuer-pflegepersonen",
  },
  {
    id: "gb-verhinderung",
    short: "gesund.bund.de: Verhinderungspflege",
    label:
      "gesund.bund.de: Verhinderungspflege",
    url: "https://gesund.bund.de/verhinderungspflege",
  },
  {
    id: "gkv-beratung",
    short: "GKV: Pflegeberatung",
    label:
      "GKV-Spitzenverband: Pflegeberatung nach § 7a SGB XI",
    url: "https://www.gkv-spitzenverband.de/pflegeversicherung/pflegeberatung-37141.html",
  },
  {
    id: "zqp-beratung",
    short: "ZQP: Beratungsstellen",
    label:
      "Stiftung ZQP: Datenbank Beratung zur Pflege",
    url: "https://www.zqp.de/beratung-pflege/",
  },
  {
    id: "wzp-freistellung",
    short: "Wege zur Pflege: Freistellung",
    label:
      "Wege zur Pflege (Bundesfamilienministerium): Berufliche Freistellungen und Darlehen",
    url: "https://www.wege-zur-pflege.de/wege-zur-pflege/pflegende-angehoerige/berufliche-freistellung-und-darlehen",
  },
  {
    id: "schmitz-2017",
    short: "Schmitz 2017",
    label:
      "Schmitz, H. & Westphal, M. (2017): Informal care and long-term labor market outcomes. Journal of Health Economics 56, 1–18. DOI 10.1016/j.jhealeco.2017.09.002 (Zusammenfassung bei RePEc)",
    url: "https://ideas.repec.org/a/eee/jhecon/v56y2017icp1-18.html",
  },
  {
    id: "kolodziej-2018",
    short: "Kolodziej 2018",
    label:
      "Kolodziej, I. W. K. et al. (2018): New Evidence on Employment Effects of Informal Care Provision in Europe. Health Services Research 53(4), 2027–2046. DOI 10.1111/1475-6773.12840",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6051969/",
  },
  {
    id: "loyd-2020",
    short: "Loyd 2020",
    label:
      "Loyd, C. et al. (2020): Prevalence of Hospital-Associated Disability in Older Adults: A Meta-analysis. Journal of the American Medical Directors Association 21(4), 455–461.e5. DOI 10.1016/j.jamda.2019.09.015",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7469431/",
  },
  {
    id: "goncalves-2022",
    short: "Gonçalves-Bradley 2022",
    label:
      "Gonçalves-Bradley, D. C. et al. (2022): Discharge planning from hospital. Cochrane Database of Systematic Reviews 2022(2), CD000313. DOI 10.1002/14651858.CD000313.pub6",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8867723/",
  },
  {
    id: "gb-entlassung",
    short: "gesund.bund.de: Entlassung",
    label:
      "gesund.bund.de: Entlassung",
    url: "https://gesund.bund.de/wege-im-gesundheitswesen/erwachsenenleben/alter/im-krankenhaus/entlassung",
  },
];

/** Studies without a freely readable page that a script or reader could open; every claim also cites a linked source. */
export const STUDIES_WITHOUT_PAGE: readonly StudyRef[] = [
  {
    id: "shalowitz-2006",
    short: "Shalowitz 2006",
    label:
      "Shalowitz, D. I. et al. (2006): The accuracy of surrogate decision makers: a systematic review. Archives of Internal Medicine 166(5), 493–497. DOI 10.1001/archinte.166.5.493. Zusammenfassung bei PubMed unter der Nummer 16534034",
  },
];

/** Terms of the reference view, in alphabetical order. */
export const TERMS: readonly (readonly [string, string])[] = [
  [
    "Beglaubigung",
    "Eine Behörde oder ein Notariat bestätigt, dass die Unterschrift von dieser Person stammt. Der Inhalt wird dabei nicht geprüft.",
  ],
  [
    "Beobachteter Zusammenhang",
    "Zwei Dinge treten gemeinsam auf. Ob das eine das andere verursacht, bleibt dabei offen.",
  ],
  [
    "Betreuung",
    "Ein Gericht bestellt eine Person, die für eine volljährige Person handelt, soweit das nötig ist. Sie richtet sich grundsätzlich nach deren Wünschen.",
  ],
  [
    "Betreuungsverfügung",
    "Schriftlicher Wunsch, wen das Gericht zur Betreuung bestellen soll und wen nicht.",
  ],
  [
    "Delir",
    "Plötzliche Störung des Gehirns durch eine körperliche Ursache. Die Person ist verwirrt, unruhig oder auffallend still. Ein Delir ist ein Notfall.",
  ],
  [
    "Demenz",
    "Oberbegriff für Krankheiten, bei denen Gedächtnis und Denken über Monate und Jahre nachlassen, bis der Alltag nicht mehr allein gelingt.",
  ],
  [
    "Elektronische Patientenakte",
    "Digitale Akte der Krankenkasse für Befunde, Arztbriefe und Medikamente. Die Nutzung ist freiwillig.",
  ],
  [
    "Entlassmanagement",
    "Vorbereitung der Zeit nach dem Krankenhaus: Hilfe zu Hause, Medikamente, Hilfsmittel und weitere Behandlung. Die Klinik muss sie leisten.",
  ],
  [
    "Entlastungsbetrag",
    "Zweckgebundener Betrag der Pflegekasse, zum Beispiel für anerkannte Hilfen im Alltag. Bezahlt wird gegen Belege.",
  ],
  [
    "Fahrverhaltensprobe",
    "Fahrt auf der Straße mit einer fachkundigen Person, die beurteilt, wie sicher jemand fährt.",
  ],
  [
    "Familienpflegezeit",
    "Längere Zeit in Teilzeit, um nahe Angehörige zu Hause zu pflegen. Der Arbeitsplatz bleibt in dieser Zeit geschützt.",
  ],
  [
    "Freiheitsentziehende Maßnahme",
    "Gurt, Bettgitter, verschlossene Tür oder dämpfendes Medikament, das jemanden gegen seinen Willen am Fortgehen hindert.",
  ],
  [
    "Gedächtnisambulanz",
    "Spezialsprechstunde, oft an einer Klinik, die Gedächtnisstörungen genau untersucht. Sie heißt auch Gedächtnissprechstunde.",
  ],
  [
    "Kurzzeitpflege",
    "Pflege in einer Einrichtung für eine begrenzte Zeit, zum Beispiel nach dem Krankenhaus oder im Urlaub der Pflegeperson.",
  ],
  [
    "Medikationsplan",
    "Blatt oder Datei mit allen Medikamenten, der Dosis, der Einnahmezeit und dem Grund. Auch Mittel ohne Rezept gehören hinein.",
  ],
  [
    "Medizinischer Dienst",
    "Fachkräfte, die im Auftrag der Pflegekasse feststellen, wobei jemand Hilfe braucht. Danach entscheidet die Pflegekasse.",
  ],
  [
    "Mutmaßlicher Wille",
    "Das, was eine Person in dieser Lage gewollt hätte. Er stützt sich auf frühere Äußerungen und Überzeugungen.",
  ],
  [
    "Notfalldatensatz",
    "Angaben zu Krankheiten, Medikamenten und Kontakten auf der Gesundheitskarte, die Fachkräfte im Notfall lesen können. Er ist freiwillig.",
  ],
  [
    "Notvertretung unter Eheleuten",
    "Befristetes Recht von Eheleuten und eingetragenen Lebenspartnern, einander in Gesundheitsfragen zu vertreten. Kinder haben es nicht.",
  ],
  [
    "Patientenverfügung",
    "Schriftliche Festlegung, welche Behandlung jemand in welcher Lage möchte oder ablehnt, falls die Person nicht mehr selbst einwilligen kann.",
  ],
  [
    "Pflegegeld",
    "Geld der Pflegekasse für Menschen, deren Pflege zu Hause von Angehörigen oder Freunden übernommen wird.",
  ],
  [
    "Pflegegrad",
    "Stufe von 1 bis 5. Sie zeigt, wie viel Hilfe durch andere jemand im Alltag braucht, und entscheidet über die Leistungen.",
  ],
  [
    "Pflegezeit",
    "Begrenzte Zeit, in der Beschäftigte ganz oder teilweise aussteigen, um nahe Angehörige zu Hause zu pflegen.",
  ],
  [
    "Schockanruf",
    "Betrugsanruf, der mit einer erfundenen Notlage Angst macht und dann Geld oder Wertsachen fordert.",
  ],
  [
    "Sozialdienst im Krankenhaus",
    "Team der Klinik, das bei Pflegegrad, Hilfsmitteln, Reha und der Zeit nach der Entlassung berät.",
  ],
  [
    "Tagespflege",
    "Betreuung in einer Einrichtung am Tag. Abends ist die Person wieder zu Hause.",
  ],
  [
    "TIA",
    "Vorübergehende Durchblutungsstörung im Gehirn. Die Zeichen gleichen einem Schlaganfall und verschwinden wieder. Auch dann ist es ein Notfall.",
  ],
  [
    "Übergangspflege",
    "Pflege in der Klinik nach der Behandlung, wenn sich die Versorgung danach nicht rechtzeitig organisieren lässt. Sie ist zeitlich begrenzt.",
  ],
  [
    "Verhinderungspflege",
    "Ersatz für die Pflegeperson zu Hause, wenn sie krank ist, Urlaub macht oder etwas anderes vorhat. Sie heißt auch Ersatzpflege.",
  ],
  [
    "Vorsorgevollmacht",
    "Eine Person bestimmt selbst, wer für sie handeln darf und in welchen Bereichen.",
  ],
  [
    "Widerspruch",
    "Schriftlicher Einwand gegen einen Bescheid, zum Beispiel gegen den Pflegegrad. Er hat eine Frist, die im Bescheid steht.",
  ],
  [
    "Zentrales Vorsorgeregister",
    "Verzeichnis der Bundesnotarkammer. Gerichte sowie Ärztinnen und Ärzte sehen dort, ob es eine Vorsorgeurkunde gibt. Das Original liegt nicht dort.",
  ],
];
