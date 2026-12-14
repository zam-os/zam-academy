export type Level = 1 | 2;

/** Every interactive model in src/labs; a lesson names at most one. */
export type LabKind =
  | "achse"
  | "karte"
  | "parteiverbot"
  | "gesetz"
  | "opposition"
  | "kompass"
  | "zweitstimme"
  | "armut"
  | "sicherheitsrat"
  | "transition";

/** How the lesson's diagram is drawn (src/figures/index.ts). */
export type DiagramKind = "cards" | "chain" | "layers" | "cycle" | "spectrum";

export interface DiagramPart {
  head: string;
  /** Short lines for the drawing, separated by "\n". */
  body: string;
  detail: string;
}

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
  /** The stage (1–5) of the learning path = Lernbereich of the Fachlehrplan. */
  lb: number;
  /**
   * Set for lessons of a Wahlthema or Wahlmodul of the Fachlehrplan (LB 3
   * optional topics, LB 4 modules, LB 5 topics of which at least one is
   * taught); unset for compulsory lessons, which alone count as core progress.
   */
  choice?: string;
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
  diagram: DiagramPart[];
  diagramKind: DiagramKind;
  /** Axis labels for a spectrum diagram, or the centre text of a cycle. */
  diagramAxis?: [string, string];
  diagramCentre?: string;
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
  /** Lernbereich code of the Fachlehrplan, e.g. "LB 2". */
  code: string;
  /** Hours as the plan states them; LB 1 has none of its own. */
  hours: string;
  /** How the plan lets schools choose inside this Lernbereich, if at all. */
  choiceNote?: string;
  title: string;
  shortTitle: string;
  icon: string;
}
