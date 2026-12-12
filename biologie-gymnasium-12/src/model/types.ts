import type { LabKind } from "../labs";

export type Level = 1 | 2;

/**
 * Anforderungsniveau of the Qualifikationsphase: grundlegend (gA) or
 * erhöht (eA). Both Fachlehrpläne share the four Lernbereiche; eA adds
 * Kompetenzerwartungen and content within them.
 */
export type Track = "gA" | "eA";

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
  /** The stage (Station) of the learning path, 1–4; see outline.json. */
  lb: number;
  /** Section of the Lernbereich, e.g. "2.1"; LB 1, 4 and the stage itself use "1" and "4". */
  section: string;
  /** Anforderungsniveaus whose Fachlehrplan the lesson serves. */
  tracks: Track[];
  title: string;
  /** Lehrplan label, e.g. "B12 LB 2.1 · Speicherung und Realisierung genetischer Information". */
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
  /** Earlier school knowledge this lesson repeats, e.g. "Wiederholung aus B9". */
  review?: string;
}

export interface Stage {
  lb: number;
  /** Lernbereich code, e.g. "B12 LB 2". */
  code: string;
  title: string;
  shortTitle: string;
  icon: string;
}
