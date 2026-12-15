import type { Plan, Source, Stage, StageId, Track, TrackStage } from "../model/types";

export const TRACKS: Track[] = ["T"];
export const PLANS: Plan[] = ["alt", "neu"];
export const DEFAULT_PLAN: Plan = "alt";

export const CURRICULUM_URLS: Record<Plan, string> = {
  alt: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/physik/t",
  neu: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/physik/t_gueltig_ab_28_29",
};
export const curriculumUrl = (plan: Plan) => CURRICULUM_URLS[plan];
export const trackLabel = (_track: Track) => "Technik (T)";
export const planLabel = (plan: Plan) =>
  plan === "alt" ? "Bis 2027/28 (gültig ab 2019/20)" : "Ab 2028/29";
export const planShortLabel = (plan: Plan) =>
  plan === "alt" ? "Lehrplan bis 2027/28" : "Lehrplan ab 2028/29";
export const planValidity = (plan: Plan) =>
  plan === "alt"
    ? "gültig ab Schuljahr 2019/20 (angewendet bis 2027/28)"
    : "gültig ab Schuljahr 2028/29";

export const TRACK_STAGES: Record<Track, TrackStage[]> = {
  T: [
    { stage: "ef", lb: 1 },
    { stage: "ew", lb: 2 },
    { stage: "qa", lb: 3 },
    { stage: "kp", lb: 4 },
  ],
};
export const lbOf = (stage: StageId) =>
  TRACK_STAGES.T.find((entry) => entry.stage === stage)!.lb;

export const STAGES: Stage[] = [
  {
    id: "ef",
    title: "Geladene Teilchen in elektrischen und magnetischen Feldern",
    shortTitle: "Geladene Teilchen in Feldern",
  },
  {
    id: "ew",
    title: "Elektromagnetische Schwingungen und Wellen",
    shortTitle: "Schwingungen und Wellen",
  },
  {
    id: "qa",
    title: "Quanten- und Atomphysik",
    shortTitle: "Quanten- und Atomphysik",
  },
  {
    id: "kp",
    title: "Kernphysik",
    shortTitle: "Kernphysik",
  },
];

export const PLAN_AREAS: Record<
  Plan,
  Array<{ stage: StageId; lb: number; title: string; hours: number; anchor: string }>
> = {
  alt: [
    {
      stage: "ef",
      lb: 1,
      title: "Geladene Teilchen in elektrischen und magnetischen Feldern",
      hours: 20,
      anchor: "125484",
    },
    {
      stage: "ew",
      lb: 2,
      title: "Elektromagnetische Schwingungen und Wellen",
      hours: 40,
      anchor: "125457",
    },
    {
      stage: "qa",
      lb: 3,
      title: "Quanten- und Atomphysik",
      hours: 55,
      anchor: "125482",
    },
    {
      stage: "kp",
      lb: 4,
      title: "Kernphysik",
      hours: 25,
      anchor: "125495",
    },
  ],
  neu: [
    {
      stage: "ef",
      lb: 1,
      title: "Geladene mikroskopische Teilchen in elektrischen und magnetischen Feldern",
      hours: 20,
      anchor: "365863",
    },
    {
      stage: "ew",
      lb: 2,
      title: "Elektromagnetische Schwingungen und Wellen",
      hours: 45,
      anchor: "365866",
    },
    {
      stage: "qa",
      lb: 3,
      title: "Quanten- und Atomphysik",
      hours: 55,
      anchor: "365867",
    },
    {
      stage: "kp",
      lb: 4,
      title: "Kernphysik",
      hours: 20,
      anchor: "365868",
    },
  ],
};
export const areaFor = (plan: Plan, stage: StageId) =>
  PLAN_AREAS[plan].find((entry) => entry.stage === stage)!;

const oldUrl = CURRICULUM_URLS.alt;
const newUrl = CURRICULUM_URLS.neu;

export const SOURCES: Source[] = [
  {
    id: "lp-ef-alt",
    label:
      "LehrplanPLUS · Physik 13 (T), gültig ab 2019/20 · Geladene Teilchen in Feldern",
    url: `${oldUrl}#125484`,
    plan: "alt",
  },
  {
    id: "lp-ew-alt",
    label:
      "LehrplanPLUS · Physik 13 (T), gültig ab 2019/20 · Elektromagnetische Schwingungen und Wellen",
    url: `${oldUrl}#125457`,
    plan: "alt",
  },
  {
    id: "lp-qa-alt",
    label:
      "LehrplanPLUS · Physik 13 (T), gültig ab 2019/20 · Quanten- und Atomphysik",
    url: `${oldUrl}#125482`,
    plan: "alt",
  },
  {
    id: "lp-kp-alt",
    label:
      "LehrplanPLUS · Physik 13 (T), gültig ab 2019/20 · Kernphysik",
    url: `${oldUrl}#125495`,
    plan: "alt",
  },
  {
    id: "lp-ef",
    label:
      "LehrplanPLUS · Physik 13 (T), gültig ab 2028/29 · Geladene Teilchen in Feldern",
    url: `${newUrl}#365863`,
    plan: "neu",
  },
  {
    id: "lp-ew",
    label:
      "LehrplanPLUS · Physik 13 (T), gültig ab 2028/29 · Elektromagnetische Schwingungen und Wellen",
    url: `${newUrl}#365866`,
    plan: "neu",
  },
  {
    id: "lp-qa",
    label:
      "LehrplanPLUS · Physik 13 (T), gültig ab 2028/29 · Quanten- und Atomphysik",
    url: `${newUrl}#365867`,
    plan: "neu",
  },
  {
    id: "lp-kp",
    label: "LehrplanPLUS · Physik 13 (T), gültig ab 2028/29 · Kernphysik",
    url: `${newUrl}#365868`,
    plan: "neu",
  },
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
];
