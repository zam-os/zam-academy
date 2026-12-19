import type {
  Plan,
  PlanArea,
  Source,
  Stage,
  StageId,
  Track,
} from "../model/types";

export const PLANS: Plan[] = ["alt", "neu", "abu"];
export const DEFAULT_PLAN: Plan = "alt";
export const isPlan = (value: unknown): value is Plan =>
  PLANS.includes(value as Plan);

const BASE = "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/physik";
export const CURRICULUM_URLS: Record<Plan, string> = {
  alt: `${BASE}/t`,
  neu: `${BASE}/t_gueltig_ab_28_29`,
  abu: `${BASE}/wahl-abu`,
};
export const curriculumUrl = (plan: Plan) => CURRICULUM_URLS[plan];
export const trackOf = (plan: Plan): Track => (plan === "abu" ? "ABU" : "T");

const NAMES: Record<
  Plan,
  { label: string; short: string; subject: string; validity: string }
> = {
  alt: {
    label: "Technik · Lehrplan bis 2027/28",
    short: "Technik, Lehrplan bis 2027/28",
    subject: "Physik 13 (T)",
    validity: "gültig ab Schuljahr 2019/20 (angewendet bis 2027/28)",
  },
  neu: {
    label: "Technik · Lehrplan ab 2028/29",
    short: "Technik, Lehrplan ab 2028/29",
    subject: "Physik 13 (T)",
    validity: "gültig ab Schuljahr 2028/29",
  },
  abu: {
    label: "ABU · Physik Additum",
    short: "ABU, Physik Additum",
    subject: "Physik Additum 13 (ABU)",
    validity: "gültig ab Schuljahr 2019/20",
  },
};
export const planLabel = (plan: Plan) => NAMES[plan].label;
export const planShortLabel = (plan: Plan) => NAMES[plan].short;
export const planSubject = (plan: Plan) => NAMES[plan].subject;
export const planValidity = (plan: Plan) => NAMES[plan].validity;

export const STAGES: Stage[] = [
  {
    id: "ef",
    title: "Geladene Teilchen in elektrischen und magnetischen Feldern",
    shortTitle: "Geladene Teilchen in Feldern",
  },
  {
    id: "ew",
    title: "Elektromagnetische Schwingungen und Wellen",
    shortTitle: "Elektromagnetische Wellen",
  },
  {
    id: "qa",
    title: "Quanten- und Atomphysik",
    shortTitle: "Quanten- und Atomphysik",
  },
  {
    id: "ms",
    title: "Mechanische Schwingungen",
    shortTitle: "Mechanische Schwingungen",
  },
  { id: "mw", title: "Wellen", shortTitle: "Wellen" },
  { id: "kp", title: "Kernphysik", shortTitle: "Kernphysik" },
];

const area = (
  stage: StageId,
  lb: number,
  title: string,
  hours: number,
  anchor: string,
): PlanArea => ({ stage, lb, title, hours, anchor });

/** The Lernbereiche of each Fachlehrplan with their hours and page anchors. */
export const PLAN_AREAS: Record<Plan, PlanArea[]> = {
  alt: [
    area(
      "ef",
      1,
      "Geladene Teilchen in elektrischen und magnetischen Feldern",
      20,
      "119578",
    ),
    area("ew", 2, "Elektromagnetische Schwingungen und Wellen", 40, "119583"),
    area("qa", 3, "Quanten- und Atomphysik", 55, "119585"),
    area("kp", 4, "Kernphysik", 25, "119586"),
  ],
  neu: [
    area(
      "ef",
      1,
      "Geladene mikroskopische Teilchen in elektrischen und magnetischen Feldern",
      20,
      "368047",
    ),
    area("ew", 2, "Elektromagnetische Schwingungen und Wellen", 45, "368048"),
    area("qa", 3, "Quanten- und Atomphysik", 55, "368050"),
    area("kp", 4, "Kernphysik", 20, "368051"),
  ],
  abu: [
    area("ms", 1, "Mechanische Schwingungen", 20, "119632"),
    area("mw", 2, "Wellen", 16, "119658"),
    area("kp", 3, "Kernphysik", 20, "119663"),
  ],
};
export const areaFor = (plan: Plan, stage: StageId): PlanArea | undefined =>
  PLAN_AREAS[plan].find((entry) => entry.stage === stage);

/** The id of the curriculum source a lesson names for a plan. */
const planSource = (plan: Plan, { stage, title, anchor }: PlanArea): Source => ({
  id:
    plan === "alt"
      ? `lp-${stage}-alt`
      : plan === "abu" && stage === "kp"
        ? "lp-kp-abu"
        : `lp-${stage}`,
  label: `LehrplanPLUS · ${planSubject(plan)}, gültig ab ${plan === "neu" ? "2028/29" : "2019/20"} · ${title}`,
  url: `${CURRICULUM_URLS[plan]}#${anchor}`,
  plan,
});

export const SOURCES: Source[] = [
  ...PLANS.flatMap((plan) =>
    PLAN_AREAS[plan].map((entry) => planSource(plan, entry)),
  ),
  {
    id: "wiki-lorentz",
    label: "Wikipedia · Lorentzkraft",
    url: "https://de.wikipedia.org/wiki/Lorentzkraft",
  },
  {
    id: "wiki-massenspektrometer",
    label: "Wikipedia · Massenspektrometrie",
    url: "https://de.wikipedia.org/wiki/Massenspektrometer",
  },
  {
    id: "wiki-geschwindigkeitsfilter",
    label: "Wikipedia · Geschwindigkeitsfilter",
    url: "https://de.wikipedia.org/wiki/Geschwindigkeitsfilter",
  },
  {
    id: "wiki-beschleuniger",
    label: "Wikipedia · Teilchenbeschleuniger",
    url: "https://de.wikipedia.org/wiki/Teilchenbeschleuniger",
  },
  {
    id: "wiki-schwingkreis",
    label: "Wikipedia · Schwingkreis",
    url: "https://de.wikipedia.org/wiki/Schwingkreis",
  },
  {
    id: "wiki-dipolantenne",
    label: "Wikipedia · Dipolantenne",
    url: "https://de.wikipedia.org/wiki/Dipolantenne",
  },
  {
    id: "wiki-doppelspalt",
    label: "Wikipedia · Doppelspaltexperiment",
    url: "https://de.wikipedia.org/wiki/Doppelspalt",
  },
  {
    id: "wiki-gitter",
    label: "Wikipedia · Optisches Gitter",
    url: "https://de.wikipedia.org/wiki/Optisches_Gitter",
  },
  {
    id: "wiki-quantenobjekt",
    label: "Wikipedia · Quantenobjekt",
    url: "https://de.wikipedia.org/wiki/Quantenobjekt",
  },
  {
    id: "wiki-quantenradierer",
    label: "Wikipedia · Quantenradierer",
    url: "https://de.wikipedia.org/wiki/Quantenradierer",
  },
  {
    id: "wiki-bragg",
    label: "Wikipedia · Bragg-Gleichung",
    url: "https://de.wikipedia.org/wiki/Bragg-Reflexion",
  },
  {
    id: "wiki-photoeffekt",
    label: "Wikipedia · Photoelektrischer Effekt",
    url: "https://de.wikipedia.org/wiki/Photoeffekt",
  },
  {
    id: "wiki-compton",
    label: "Wikipedia · Compton-Effekt",
    url: "https://de.wikipedia.org/wiki/Compton-Effekt",
  },
  {
    id: "wiki-paarbildung",
    label: "Wikipedia · Paarbildung (Physik)",
    url: "https://de.wikipedia.org/wiki/Paarbildung_(Physik)",
  },
  {
    id: "wiki-franck-hertz",
    label: "Wikipedia · Franck-Hertz-Versuch",
    url: "https://de.wikipedia.org/wiki/Franck-Hertz-Versuch",
  },
  {
    id: "wiki-wasserstoffspektrum",
    label: "Wikipedia · Rydberg-Formel",
    url: "https://de.wikipedia.org/wiki/Rydberg-Formel",
  },
  {
    id: "wiki-wasserstoffatom",
    label: "Wikipedia · Wasserstoffatom",
    url: "https://de.wikipedia.org/wiki/Wasserstoffatom",
  },
  {
    id: "wiki-potenzialtopf",
    label: "Wikipedia · Potentialtopf",
    url: "https://de.wikipedia.org/wiki/Potenzialtopf",
  },
  {
    id: "wiki-schroedinger",
    label: "Wikipedia · Schrödinger-Gleichung",
    url: "https://de.wikipedia.org/wiki/Schr%C3%B6dinger-Gleichung",
  },
  {
    id: "wiki-roentgenstrahlung",
    label: "Wikipedia · Röntgenstrahlung",
    url: "https://de.wikipedia.org/wiki/R%C3%B6ntgenstrahlung",
  },
  {
    id: "wiki-roentgenroehre",
    label: "Wikipedia · Röntgenröhre",
    url: "https://de.wikipedia.org/wiki/R%C3%B6ntgenr%C3%B6hre",
  },
  {
    id: "wiki-moseley",
    label: "Wikipedia · Moseleysches Gesetz",
    url: "https://de.wikipedia.org/wiki/Moseley-Gesetz",
  },
  {
    id: "wiki-bremsstrahlung",
    label: "Wikipedia · Bremsstrahlung",
    url: "https://de.wikipedia.org/wiki/Bremsstrahlung",
  },
  {
    id: "wiki-millikan",
    label: "Wikipedia · Millikan-Versuch",
    url: "https://de.wikipedia.org/wiki/Millikan-Versuch",
  },
  {
    id: "wiki-cern",
    label: "Wikipedia · CERN",
    url: "https://de.wikipedia.org/wiki/CERN",
  },
  {
    id: "wiki-rueckkopplung",
    label: "Wikipedia · Rückkopplung",
    url: "https://de.wikipedia.org/wiki/R%C3%BCckkopplung",
  },
  {
    id: "wiki-meissner",
    label: "Wikipedia · Meißner-Schaltung",
    url: "https://de.wikipedia.org/wiki/Mei%C3%9Fner-Schaltung",
  },
  {
    id: "wiki-gegeninduktion",
    label: "Wikipedia · Gegeninduktion",
    url: "https://de.wikipedia.org/wiki/Gegeninduktion",
  },
  {
    id: "wiki-resonanztransformator",
    label: "Wikipedia · Resonanztransformator",
    url: "https://de.wikipedia.org/wiki/Resonanztransformator",
  },
  {
    id: "wiki-nichtionisierend",
    label: "Wikipedia · Nichtionisierende Strahlung",
    url: "https://de.wikipedia.org/wiki/Nichtionisierende_Strahlung",
  },
  {
    id: "wiki-compact-disc",
    label: "Wikipedia · Compact Disc",
    url: "https://de.wikipedia.org/wiki/Compact_Disc",
  },
  {
    id: "wiki-rutherford",
    label: "Wikipedia · Rutherford-Streuung",
    url: "https://de.wikipedia.org/wiki/Rutherford-Streuung",
  },
  {
    id: "wiki-quantenpunkt",
    label: "Wikipedia · Quantenpunkt",
    url: "https://de.wikipedia.org/wiki/Quantenpunkt",
  },
  {
    id: "wiki-strahlenschutz",
    label: "Wikipedia · Strahlenschutz",
    url: "https://de.wikipedia.org/wiki/Strahlenschutz",
  },
  {
    id: "wiki-strahlendosis",
    label: "Wikipedia · Strahlendosis",
    url: "https://de.wikipedia.org/wiki/Strahlendosis",
  },
  {
    id: "wiki-aequivalentdosis",
    label: "Wikipedia · Äquivalentdosis",
    url: "https://de.wikipedia.org/wiki/%C3%84quivalentdosis",
  },
  {
    id: "wiki-zaehlrohr",
    label: "Wikipedia · Zählrohr",
    url: "https://de.wikipedia.org/wiki/Z%C3%A4hlrohr",
  },
  {
    id: "wiki-ionisationskammer",
    label: "Wikipedia · Ionisationskammer",
    url: "https://de.wikipedia.org/wiki/Ionisationskammer",
  },
  {
    id: "wiki-pet",
    label: "Wikipedia · Positronen-Emissions-Tomographie",
    url: "https://de.wikipedia.org/wiki/Positronen-Emissions-Tomographie",
  },
  {
    id: "wiki-kernkraft",
    label: "Wikipedia · Starke Wechselwirkung",
    url: "https://de.wikipedia.org/wiki/Starke_Wechselwirkung",
  },
  {
    id: "wiki-kernspaltung",
    label: "Wikipedia · Kernspaltung",
    url: "https://de.wikipedia.org/wiki/Kernspaltung",
  },
  {
    id: "wiki-kernfusion",
    label: "Wikipedia · Kernfusion",
    url: "https://de.wikipedia.org/wiki/Kernfusion",
  },
  {
    id: "wiki-radioaktivitaet",
    label: "Wikipedia · Radioaktivität",
    url: "https://de.wikipedia.org/wiki/Radioaktiver_Zerfall",
  },
  {
    id: "wiki-tunneleffekt",
    label: "Wikipedia · Tunneleffekt",
    url: "https://de.wikipedia.org/wiki/Tunneleffekt",
  },
  {
    id: "wiki-kernreaktion",
    label: "Wikipedia · Kernreaktion",
    url: "https://de.wikipedia.org/wiki/Kernreaktion",
  },
  {
    id: "wiki-halbwertszeit",
    label: "Wikipedia · Halbwertszeit",
    url: "https://de.wikipedia.org/wiki/Halbwertszeit",
  },
  {
    id: "wiki-abschirmung",
    label: "Wikipedia · Abschirmung (Strahlung)",
    url: "https://de.wikipedia.org/wiki/Abschirmung_(Strahlung)",
  },
  {
    id: "wiki-schwingung",
    label: "Wikipedia · Schwingung",
    url: "https://de.wikipedia.org/wiki/Schwingung",
  },
  {
    id: "wiki-zeiger",
    label: "Wikipedia · Zeigermodell",
    url: "https://de.wikipedia.org/wiki/Zeigermodell",
  },
  {
    id: "wiki-federpendel",
    label: "Wikipedia · Federpendel",
    url: "https://de.wikipedia.org/wiki/Federpendel",
  },
  {
    id: "wiki-fadenpendel",
    label: "Wikipedia · Mathematisches Pendel",
    url: "https://de.wikipedia.org/wiki/Mathematisches_Pendel",
  },
  {
    id: "wiki-stossdaempfer",
    label: "Wikipedia · Stoßdämpfer",
    url: "https://de.wikipedia.org/wiki/Sto%C3%9Fd%C3%A4mpfer",
  },
  {
    id: "wiki-welle",
    label: "Wikipedia · Welle",
    url: "https://de.wikipedia.org/wiki/Welle",
  },
  {
    id: "wiki-huygens",
    label: "Wikipedia · Huygenssches Prinzip",
    url: "https://de.wikipedia.org/wiki/Huygenssches_Prinzip",
  },
  {
    id: "wiki-beugung",
    label: "Wikipedia · Beugung (Physik)",
    url: "https://de.wikipedia.org/wiki/Beugung_(Physik)",
  },
  {
    id: "wiki-interferenz",
    label: "Wikipedia · Interferenz (Physik)",
    url: "https://de.wikipedia.org/wiki/Interferenz_(Physik)",
  },
  {
    id: "wiki-laser",
    label: "Wikipedia · Laser",
    url: "https://de.wikipedia.org/wiki/Laser",
  },
  {
    id: "wiki-kernreaktor",
    label: "Wikipedia · Kernreaktor",
    url: "https://de.wikipedia.org/wiki/Kernreaktor",
  },
  {
    id: "wiki-zerfallsreihe",
    label: "Wikipedia · Zerfallsreihe",
    url: "https://de.wikipedia.org/wiki/Zerfallsreihe",
  },
  {
    id: "wiki-nebelkammer",
    label: "Wikipedia · Nebelkammer",
    url: "https://de.wikipedia.org/wiki/Nebelkammer",
  },
  {
    id: "wiki-abstandsgesetz",
    label: "Wikipedia · Abstandsgesetz",
    url: "https://de.wikipedia.org/wiki/Abstandsgesetz",
  },
  {
    id: "bge-endlager",
    label: "BGE · Endlagersuche für hochradioaktive Abfälle",
    url: "https://www.bge.de/de/endlagersuche/",
  },
  {
    id: "bfs-pilze",
    label: "BfS · Radioaktive Belastung von Pilzen und Wildbret",
    url: "https://www.bfs.de/DE/themen/ion/umwelt/lebensmittel/pilze-wildbret/pilze-wildbret.html",
  },
];
