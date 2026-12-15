export type Track = "ABU" | "GH" | "S";

export type Level = 1 | 2;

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
  /** The thematic colour group of the overview. */
  lb: number;
  title: string;
  /** Official learning area for each track that teaches this lesson. */
  tracks: Partial<Record<Track, string>>;
  intro: string;
  paragraphs: string[];
  example: string;
  takeaway: string;
  sourceIds: string[];
  quiz: Check;
  workshop: Workshop;
  tasks: Record<Level, WrittenTask>;
  model: LessonModel;
  /** Earlier school knowledge this lesson repeats, e.g. "Wiederholung aus NT5". */
  review?: string;
}

export interface Stage {
  lb: number;
  title: string;
  icon: string;
}

export type ModelState = { label: string; readout: string; cross?: { rows: string[]; columns: string[] } } & (
  | { nodes: string[]; bars?: never }
  | { bars: Array<{ label: string; value: number }>; nodes?: never }
);

export interface LessonModel {
  title: string;
  prompt: string;
  illustration?:
    | "chloroplast" | "lake" | "chromosomes" | "replication"
    | "tree" | "micrograph" | "membrane" | "cellCycle"
    | "carbonCycle" | "virusForms" | "recognition" | "molecules";
  states: ModelState[];
}
