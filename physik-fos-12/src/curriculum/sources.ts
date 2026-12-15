import type { Source, Stage, StageId, Track, TrackStage } from "../model/types";

export const CURRICULUM_URLS: Record<Track, string> = {
  T: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/physik/t",
  ABU: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/physik/abu",
};
export const TRACKS: Track[] = ["T", "ABU"];
export const curriculumUrl = (track: Track) => CURRICULUM_URLS[track];
export const trackLabel = (track: Track) =>
  track === "T" ? "Technik" : "Agrarwirtschaft, Bio- und Umwelttechnologie";

export const TRACK_STAGES: Record<Track, TrackStage[]> = {
  T: [
    {
      stage: "kb",
      lb: 1,
    },
    {
      stage: "sw",
      lb: 2,
    },
    {
      stage: "fe",
      lb: 3,
    },
    {
      stage: "in",
      lb: 4,
    },
  ],
  ABU: [
    {
      stage: "wa",
      lb: 1,
    },
    {
      stage: "fl",
      lb: 2,
    },
  ],
};
export const lbOf = (track: Track, stage: StageId) =>
  TRACK_STAGES[track].find((entry) => entry.stage === stage)!.lb;

export const STAGES: Stage[] = [
  {
    id: "kb",
    title: "Umläufe, Kurvenfahrt und Satellitenbahnen",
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
  {
    id: "wa",
    title: "Mischen, Gasgesetze, Kreisprozesse und Dämmung",
    shortTitle: "Wärme als Energieform",
  },
  {
    id: "fl",
    title: "Rohrströmung, Staudruck und Viskosität",
    shortTitle: "Dynamik von Flüssigkeiten und Gasen",
  },
];

export const SOURCES: Source[] = [
  {
    id: "lp-kb",
    label: "LehrplanPLUS · Physik 12 (T) · Kreisbewegung",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/physik/t#125405",
  },
  {
    id: "lp-sw",
    label: "LehrplanPLUS · Physik 12 (T) · Mechanische Schwingungen und Wellen",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/physik/t#125397",
  },
  {
    id: "lp-fe",
    label: "LehrplanPLUS · Physik 12 (T) · Klassische Felder",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/physik/t#125409",
  },
  {
    id: "lp-in",
    label: "LehrplanPLUS · Physik 12 (T) · Elektromagnetische Induktion",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/physik/t#125412",
  },
  {
    id: "lp-wa",
    label: "LehrplanPLUS · Physik 12 (ABU) · Wärme als Energieform",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/physik/abu#125639",
  },
  {
    id: "lp-fl",
    label:
      "LehrplanPLUS · Physik 12 (ABU) · Dynamik von Flüssigkeiten und Gasen",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/physik/abu#125631",
  },
];
