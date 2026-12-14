import type { Source, Stage, StageId, Track, TrackStage } from "../model/types";

export const CURRICULUM_URLS: Record<Track, string> = {
  T: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/physik/t_gueltig_ab_28_29",
};
export const TRACKS: Track[] = ["T"];
export const curriculumUrl = (track: Track) => CURRICULUM_URLS[track];
export const trackLabel = (_track: Track) => "Technik (T)";

export const TRACK_STAGES: Record<Track, TrackStage[]> = {
  T: [
    { stage: "ef", lb: 1 },
    { stage: "ew", lb: 2 },
    { stage: "qa", lb: 3 },
    { stage: "kp", lb: 4 },
  ],
};
export const lbOf = (track: Track, stage: StageId) =>
  TRACK_STAGES[track].find((entry) => entry.stage === stage)!.lb;

export const STAGES: Stage[] = [
  {
    id: "ef",
    title: "Geladene mikroskopische Teilchen in elektrischen und magnetischen Feldern",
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

const curriculum = CURRICULUM_URLS.T;

export const SOURCES: Source[] = [
  {
    id: "lp-ef",
    label:
      "LehrplanPLUS · Physik 13 (T) · Geladene mikroskopische Teilchen in Feldern",
    url: `${curriculum}#365863`,
  },
  {
    id: "lp-ew",
    label: "LehrplanPLUS · Physik 13 (T) · Elektromagnetische Schwingungen und Wellen",
    url: `${curriculum}#365866`,
  },
  {
    id: "lp-qa",
    label: "LehrplanPLUS · Physik 13 (T) · Quanten- und Atomphysik",
    url: `${curriculum}#365867`,
  },
  {
    id: "lp-kp",
    label: "LehrplanPLUS · Physik 13 (T) · Kernphysik",
    url: `${curriculum}#365868`,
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
    label: "Wikipedia · Paarbildung",
    url: "https://de.wikipedia.org/wiki/Paarbildung",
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
    id: "wiki-kernkraft",
    label: "Wikipedia · Kernkraft",
    url: "https://de.wikipedia.org/wiki/Kernkraft",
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
