export type Level = 1 | 2;
export type Track = "gA" | "eA";

/** Every interactive model in src/labs; a lesson names at most one. */
export type LabKind =
  | "hybridEinstufungLab"
  | "bundeswehrEinsatzLab"
  | "konfliktzyklusLab"
  | "qmvRatLab"
  | "trilogLab"
  | "gaspEntscheidLab"
  | "ideologieKompassLab"
  | "gewaltenteilungLab"
  | "utopiePruefstandLab"
  | "freedomStatusLab"
  | "herrschaftsDimensionenLab"
  | "regierungssystemLab"
  | "fragilitaetLab"
  | "stateBuildingLab"
  | "demokratisierungsMixLab";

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

export interface CriteriaCatalog {
  title: string;
  steps: string[];
}

export interface SourceExcerpt {
  label: string;
  quote: string;
  attribution: string;
}

export interface Lesson {
  /** Public contract once published: every card links to this anchor. */
  id: string;
  /** The stage (1–5) of the learning path; it follows the LB numbering of the eA plan. */
  lb: number;
  /** Anforderungsniveaus (gA, eA) for which this lesson is mandatory. */
  tracks: Track[];
  /** Official LehrplanPLUS reference for this lesson. */
  lehrplan: string;
  title: string;
  /** Lehrplan label, e.g. "LB 1 · Werte leben im demokratischen Staat". */
  period: string;
  intro: string;
  paragraphs: string[];
  /** Optional attributed source or legal excerpt. */
  sourceExcerpt?: SourceExcerpt;
  takeaway: string;
  sourceIds: string[];
  quiz: Check;
  workshop: Workshop;
  tasks: Record<Level, WrittenTask>;
  /** Ids of the drawings and interactive explorer diagrams in src/figures. */
  figures: string[];
  /** Optional interactive SVG model embedded in the lesson. */
  lab?: LabKind;
  /** Optional vorgegebener knapper Kriterienkatalog for methods and analyses. */
  kriterien?: CriteriaCatalog;
  /** Grundlegende Begriffe highlighted in the lesson and reference view. */
  grundwissen?: string[];
  /** Earlier knowledge revisited inside the lesson. */
  review?: string;
}

export interface Stage {
  lb: number;
  /** Lernbereich code per Anforderungsniveau, e.g. "LB 3" (gA) and "LB 4" (eA); "—" where the plan has none. */
  code: Record<Track, string>;
  hours: Record<Track, string>;
  title: string;
  shortTitle: string;
  icon: string;
}
