export type Level = 1 | 2;

/** The two qualification-stage curricula. */
export type Track = "gA" | "eA";
export const TRACKS: Track[] = ["gA", "eA"];

export type PracticeKind =
  | "verzugszinsen"
  | "minderung"
  | "tagessatz"
  | "inflation"
  | "realzins"
  | "leistungsbilanz"
  | "wechselkurs"
  | "zoll";
export type LabKind =
  | "leistungsstoerung"
  | "verzug"
  | "gewaehrleistung"
  | "beweislast"
  | "widerruf"
  | "straftat"
  | "geldstrafe"
  | "warenkorb"
  | "realzins"
  | "transmission"
  | "lagebild"
  | "zahlungsbilanz"
  | "devisenmarkt"
  | "zoll"
  | "zollspiel";

export interface Check {
  question: string;
  answer: string;
  wrong: [string, string];
  explanation: string;
}

/** Sorting entries into categories, or putting steps into their order. */
export interface Workshop {
  kind: "timeline" | "classify";
  title: string;
  instruction: string;
  categories: string[];
  entries: Array<{ text: string; target: number; feedback: string }>;
  conclusion: string;
}

export interface CaseStep {
  question: string;
  /** Two to four options; `answer` is the index of the right one. */
  options: string[];
  answer: number;
  explanation: string;
}

/** A short story that is solved in steps, each step checked on its own. */
export interface CaseFile {
  title: string;
  story: string;
  steps: CaseStep[];
  verdict: string;
}

export interface WrittenTask {
  prompt: string;
  hints: [string, string];
  model: string;
  criteria: [string, string, string];
}

export interface Term {
  term: string;
  text: string;
}

/** A paraphrase of a rule, never a quotation; `url` opens the statute itself. */
export interface LawNote {
  ref: string;
  text: string;
  url?: string;
}

/** Content that is only taught in the advanced track of a shared lesson. */
export interface AdvancedSection {
  title: string;
  paragraphs: string[];
  terms: Term[];
}

export interface Lesson {
  /** Public contract: ZAM cards cite it as #lesson=<id>. */
  id: string;
  /**
   * Where the lesson sits in each Fachlehrplan, as the plan's own unit number
   * ("3", "7.2"). A lesson shared by both plans names both units.
   */
  places: Partial<Record<Track, string>>;
  title: string;
  intro: string;
  paragraphs: string[];
  terms: Term[];
  advanced?: AdvancedSection;
  law?: LawNote[];
  takeaway: string;
  visual?: { title: string; layout?: "comparison"; steps: string[] };
  sourceIds: string[];
  quiz: Check;
  workshop: Workshop;
  casework: CaseFile;
  tasks: Record<Level, WrittenTask>;
  lab?: LabKind;
  practice?: PracticeKind;
  /** Set by the curriculum index from `places`. */
  tracks?: Track[];
  /** Set by the curriculum index, for example "WR13 LB 2.1 (gA): Geld und Preisniveau". */
  lehrplan?: string;
}

export interface NumericField {
  label: string;
  answer: number;
  unit: string;
}

export interface ExerciseTable {
  head: string[];
  rows: Array<Array<string | number>>;
}

export interface Exercise {
  prompt: string;
  table?: ExerciseTable;
  hint: string;
  fields: NumericField[];
  solution: string;
}

/**
 * One stage of a learning path: a Lernbereich or, where a Lernbereich holds two
 * different fields of law or economics, one of its sections (`units`).
 * `accent` picks its colour (1–8); the same content keeps the same colour in both plans.
 */
export interface Stage {
  track: Track;
  lb: number;
  /** The plan's unit numbers this stage gathers, for example ["1.1", "1.2"]. */
  units: string[];
  title: string;
  subtitle: string;
  hours: number | null;
  glyph: string;
  accent: number;
}
