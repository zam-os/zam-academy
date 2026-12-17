import type { LabKind } from "../labs";

export type Level = 1 | 2;

/**
 * Ausbildungsrichtungen der Berufsoberschule mit eigenem Fachlehrplan
 * Biologie 13: Agrarwirtschaft, Bio- und Umwelttechnologie (ABU),
 * Gesundheit (GH) und Sozialwesen (S).
 */
export type Track = "ABU" | "GH" | "S";
export type TrackFilter = "alle" | Track;

export const TRACKS: Track[] = ["ABU", "GH", "S"];

export const TRACK_LABELS: Record<TrackFilter, string> = {
  alle: "Alle Zweige",
  ABU: "ABU",
  GH: "Gesundheit",
  S: "Sozialwesen",
};

export const TRACK_LONG_LABELS: Record<Track, string> = {
  ABU: "Agrarwirtschaft, Bio- und Umwelttechnologie (ABU)",
  GH: "Gesundheit (GH)",
  S: "Sozialwesen (S)",
};

export interface Source {
  id: string;
  label: string;
  url: string;
}

export interface Check {
  question: string;
  answer: string;
  wrong: [string, string];
  explanation: string;
}

/** A deliberately authored task; reconstructed material is never called an original. */
export interface Workshop {
  kind: "timeline" | "classify";
  title: string;
  instruction: string;
  material?: string;
  materialLabel?: string;
  dataTable?: {
    title: string;
    unit: string;
    rows: Array<{ label: string; value: number }>;
    note: string;
  };
  categories: string[];
  entries: Array<{ text: string; target: number; feedback: string }>;
  conclusion: string;
}

export interface WrittenTask {
  prompt: string;
  hints: [string, string];
  model: string;
  criteria: [string, string, string];
}

export interface Lesson {
  /** Public contract once published: every card links to this anchor. */
  id: string;
  /** The stage (Station) of the learning path, 1–7; see outline.json. */
  lb: number;
  /** Which BOS 13 Ausbildungsrichtungen include this lesson. */
  tracks: Track[];
  /** Explicit Lernbereich number per covered track. */
  bindings: Partial<Record<Track, number>>;
  title: string;
  /** Lehrplan label naming all covered tracks, e.g. "B13 LB 2 (ABU, GH) · B13 LB 3 (S)". */
  period: string;
  intro: string;
  paragraphs: string[];
  example: string;
  takeaway: string;
  sourceIds: string[];
  quiz: Check;
  workshop: Workshop;
  tasks: Record<Level, WrittenTask>;
  /** Ids of the drawings in src/figures that the lesson shows. */
  figures: string[];
  /** Optional interactive model embedded in the lesson. */
  lab?: LabKind;
  /** Earlier school knowledge this lesson repeats, e.g. "Wiederholung aus B12". */
  review?: string;
}

export interface Stage {
  lb: number;
  /** Lernbereich code across tracks, e.g. "B13 LB 2 (ABU, GH) · LB 3 (S)". */
  code: string;
  title: string;
  shortTitle: string;
  tracks: Track[];
  icon: string;
}
