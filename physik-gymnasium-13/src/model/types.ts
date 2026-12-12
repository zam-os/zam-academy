export type Level = 1 | 2;

/**
 * Anforderungsniveau am bayerischen Gymnasium in der Qualifikationsphase (13).
 * gA: grundlegendes Anforderungsniveau (Lernbereiche 1 bis 4),
 * eA: erhöhtes Anforderungsniveau (vertiefte Lernbereiche 1 bis 4 sowie LB 5).
 */
export type Track = "gA" | "eA";

/** One model lab per lesson; the names say what the lab shows. */
export type ModelKind =
  | "ebeam"
  | "dbfit"
  | "qslit"
  | "photonslit"
  | "photonmomentum"
  | "bremsspektrum"
  | "mzi"
  | "photoeffect"
  | "psi"
  | "whichpath"
  | "measurement"
  | "entangled"
  | "wavepacket"
  | "eraser"
  | "decoherence"
  | "qkd"
  | "well"
  | "shooting"
  | "finitewell"
  | "orbital"
  | "hspec"
  | "hlike"
  | "levels"
  | "pauli"
  | "franckhertz"
  | "probe"
  | "quarks"
  | "research"
  | "xrd"
  | "binding"
  | "qvalue"
  | "recoil"
  | "nucleuswell"
  | "barrier"
  | "spectra"
  | "chart"
  | "conservation"
  | "gm"
  | "decay"
  | "decayeuler"
  | "c14"
  | "dose"
  | "chain"
  | "malus"
  | "optlink"
  | "ehunc"
  | "gegenfeld"
  | "calibration"
  | "absorber"
  | "everyday";

/**
 * Every lesson with tasks to compute has its own generator. The shared
 * electron-diffraction lesson has none: the gA plan treats the tube qualitatively.
 */
export type CalculationKind = Exclude<
  ModelKind,
  "ebeam" | "quarks" | "research" | "conservation"
>;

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

export interface Workshop {
  kind: "timeline" | "classify";
  title: string;
  instruction: string;
  material?: string;
  materialLabel?: string;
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
  /** Stable when first published: every ZAM card cites this anchor. */
  id: string;
  /** Lernbereich 1 bis 5; die Etappe im Lernpfad. */
  lb: number;
  title: string;
  period: string;
  intro: string;
  tracks: Track[];
  paragraphs: string[];
  takeaway: string;
  /** Formeln und Fachbegriffe für die Formelsammlung. */
  formulas?: string[];
  sourceIds: string[];
  quiz: Check;
  workshop: Workshop;
  tasks: Record<Level, WrittenTask>;
  optional?: boolean;
  model?: ModelKind;
  calculation?: CalculationKind;
}

export interface Stage {
  lb: number;
  title: string;
  shortTitle: string;
  icon: string;
}

export interface ExerciseTask {
  prompt: string;
  formulaHint?: string;
  answer: number;
  unit: string;
  digits: number;
  tolerance?: number;
  absTolerance?: number;
  solutionHtml: string;
}
