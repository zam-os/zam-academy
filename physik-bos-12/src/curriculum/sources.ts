import type { Source, Stage, StageId, Track, TrackStage } from "../model/types";

export const CURRICULUM_URLS: Record<Track, string> = {
  T: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/physik/t",
  ABU: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/physik/abu",
};
export const TRACKS: Track[] = ["T", "ABU"];
export const curriculumUrl = (track: Track) => CURRICULUM_URLS[track];
export const trackLabel = (track: Track) =>
  track === "T" ? "Technik" : "Agrarwirtschaft, Bio- und Umwelttechnologie";

export const TRACK_STAGES: Record<Track, TrackStage[]> = {
  T: [
    {
      stage: "bw",
      lb: 1,
    },
    {
      stage: "dy",
      lb: 2,
    },
    {
      stage: "en",
      lb: 3,
    },
    {
      stage: "kb",
      lb: 4,
    },
    {
      stage: "sw",
      lb: 5,
    },
    {
      stage: "fe",
      lb: 6,
    },
    {
      stage: "in",
      lb: 7,
    },
  ],
  ABU: [
    {
      stage: "bw",
      lb: 1,
    },
    {
      stage: "dy",
      lb: 2,
    },
    {
      stage: "kb",
      lb: 3,
    },
    {
      stage: "en",
      lb: 4,
    },
  ],
};
export const lbOf = (track: Track, stage: StageId) =>
  TRACK_STAGES[track].find((entry) => entry.stage === stage)!.lb;

export const STAGES: Stage[] = [
  {
    id: "bw",
    title: "Vom Stroboskopbild zum Bewegungsdiagramm",
    shortTitle: "Bewegungen beschreiben",
  },
  {
    id: "dy",
    title: "Vom Kräfteplan zur Vorhersage",
    shortTitle: "Dynamik und Newton’sche Gesetze",
  },
  {
    id: "en",
    title: "Energieformen erkennen und Arbeit bilanzieren",
    shortTitle: "Energie und Arbeit",
  },
  {
    id: "kb",
    title: "Umläufe, Radialkraft und Kurvenfahrt",
    shortTitle: "Kreisbewegung",
  },
  {
    id: "sw",
    title: "Vom Federpendel zur stehenden Welle",
    shortTitle: "Mechanische Schwingungen und Wellen",
  },
  {
    id: "fe",
    title: "Elektrische Felder, Leiterkräfte und Kondensatoren",
    shortTitle: "Klassische Felder",
  },
  {
    id: "in",
    title: "Magnetischer Fluss, Generator und Spule",
    shortTitle: "Elektromagnetische Induktion",
  },
];

export const SOURCES: Source[] = [
  {
    id: "lp-t-bw",
    label: "LehrplanPLUS · Physik 12 (T) · Beschreibung von Bewegungen",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/physik/t#119482",
  },
  {
    id: "lp-t-dy",
    label: "LehrplanPLUS · Physik 12 (T) · Dynamik, Newton'sche Gesetze",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/physik/t#119485",
  },
  {
    id: "lp-t-en",
    label: "LehrplanPLUS · Physik 12 (T) · Energie und Arbeit",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/physik/t#119488",
  },
  {
    id: "lp-t-kb",
    label: "LehrplanPLUS · Physik 12 (T) · Kreisbewegung",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/physik/t#119500",
  },
  {
    id: "lp-t-sw",
    label: "LehrplanPLUS · Physik 12 (T) · Mechanische Schwingungen und Wellen",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/physik/t#119489",
  },
  {
    id: "lp-t-fe",
    label: "LehrplanPLUS · Physik 12 (T) · Klassische Felder",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/physik/t#119502",
  },
  {
    id: "lp-t-in",
    label: "LehrplanPLUS · Physik 12 (T) · Elektromagnetische Induktion",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/physik/t#119487",
  },
  {
    id: "lp-abu-bw",
    label: "LehrplanPLUS · Physik 12 (ABU) · Geradlinige Bewegung",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/physik/abu#119615",
  },
  {
    id: "lp-abu-dy",
    label: "LehrplanPLUS · Physik 12 (ABU) · Dynamik, Newton'sche Gesetze",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/physik/abu#119597",
  },
  {
    id: "lp-abu-kb",
    label: "LehrplanPLUS · Physik 12 (ABU) · Kreisbewegung",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/physik/abu#119618",
  },
  {
    id: "lp-abu-en",
    label: "LehrplanPLUS · Physik 12 (ABU) · Energie, Arbeit und Leistung",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/physik/abu#119610",
  },
];
