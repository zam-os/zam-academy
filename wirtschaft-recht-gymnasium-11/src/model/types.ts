export type Level = 1 | 2;

/**
 * Wirtschaft und Recht 11 has two Fachlehrpläne: one for the WWG and one for
 * all other Ausbildungsrichtungen (HG, SG, NTG, MuG, SWG), called "andere" here.
 * The plan of the other Ausbildungsrichtungen equals WWG LB 1, 2, 3 and 6; the
 * WWG adds Kapitalmarkt (LB 4), Institutionenökonomik (LB 5) and its Profilbereich (LB 7).
 */
export type Track = "WWG" | "andere";
export const TRACKS: Track[] = ["WWG", "andere"];

/** Numeric task families and interactive models used by this course. */
export type PracticeKind =
  | "markt"
  | "pigou"
  | "steuer"
  | "kreislauf"
  | "bip"
  | "ricardo"
  | "zoll"
  | "wechselkurs"
  | "rendite"
  | "spiel";
export type LabKind =
  | "markt"
  | "externalitaet"
  | "gueter"
  | "steuer"
  | "kreislauf"
  | "wachstum"
  | "bip"
  | "achse"
  | "ricardo"
  | "zoll"
  | "wechselkurs"
  | "dreieck"
  | "lemons"
  | "spiel"
  | "portfolio";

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
  law?: LawNote[];
  takeaway: string;
  visual?: { title: string; layout?: "comparison"; steps: string[] };
  sourceIds: string[];
  quiz: Check;
  workshop: Workshop;
  casework: CaseFile;
  tasks: Record<Level, WrittenTask>;
  lab?: LabKind;
  /** The assignments of `lab` this lesson asks for; all of them when left out. */
  labGoals?: string[];
  practice?: PracticeKind;
  /** Set by the curriculum index from `places`. */
  tracks?: Track[];
  /** Set by the curriculum index, for example "WR11 LB 2 (WWG): Recht als Handlungsrahmen". */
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

/** One Lernbereich of one Fachlehrplan; `accent` picks its colour (1–8). The same content keeps the same colour in both plans. */
export interface Stage {
  track: Track;
  lb: number;
  title: string;
  subtitle: string;
  hours: number | null;
  glyph: string;
  accent: number;
}
