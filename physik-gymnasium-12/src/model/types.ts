export type Level = 1 | 2;

/**
 * Anforderungsniveau am bayerischen Gymnasium in der Qualifikationsphase (12).
 * gA: grundlegendes Anforderungsniveau (Lernbereiche 1 bis 3),
 * eA: erhöhtes Anforderungsniveau (vertiefte Inhalte in LB 1–3 sowie LB 4).
 */
export type Track = "gA" | "eA";

export type ModelKind =
  | "efield"
  | "superpos"
  | "coulomb"
  | "capacitor"
  | "dielectric"
  | "rc"
  | "rcdgl"
  | "potential"
  | "relparticle"
  | "deflection"
  | "solenoid"
  | "lorentz"
  | "massspec"
  | "hall"
  | "induction"
  | "generator"
  | "selfind"
  | "rldgl"
  | "eddybrake"
  | "lc"
  | "lcanalogy"
  | "damped"
  | "resonance"
  | "phasor"
  | "acfilter"
  | "dipole"
  | "maxwell"
  | "polarization"
  | "emwave"
  | "doubleslit"
  | "wavephasor"
  | "grating"
  | "multislit"
  | "singleslit"
  | "bragg"
  | "xray"
  | "spectrum"
  | "emutility"
  | "rcregress"
  | "helmholtz"
  | "daq"
  | "structure";

export type CalculationKind =
  | "efield"
  | "coulomb"
  | "capacitor"
  | "dielectric"
  | "rc"
  | "rcdgl"
  | "potential"
  | "relparticle"
  | "deflection"
  | "solenoid"
  | "lorentz"
  | "massspec"
  | "hall"
  | "induction"
  | "generator"
  | "selfind"
  | "rldgl"
  | "lc"
  | "lcanalogy"
  | "damped"
  | "resonance"
  | "phasor"
  | "acfilter"
  | "dipole"
  | "polarization"
  | "emwave"
  | "doubleslit"
  | "wavephasor"
  | "grating"
  | "multislit"
  | "singleslit"
  | "bragg"
  | "xray"
  | "spectrum"
  | "rcregress"
  | "helmholtz"
  | "daq"
  | "structure";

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
  /** Lernbereich 1 bis 4; die Etappe im Lernpfad. */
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
