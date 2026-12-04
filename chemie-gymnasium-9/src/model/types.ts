import type { Rng } from "../exercises/rng";

/** Level 1 gives formula and values; Level 2 is a transfer task in words. */
export type DifficultyLevel = 1 | 2;

/**
 * Ausbildungsrichtung of the Bavarian Gymnasium for Chemistry 9:
 * - "NTG": Naturwissenschaftlich-technologisches Gymnasium (C9 LB 1–5)
 * - "CH": HG, SG, MuG, WWG, SWG (C9 LB 1 Berufsfelder, LB 5 Atombau & gekürztes PSE, LB 6 Elektronenübergänge;
 *   für LB 2–4 wird auf Chemie 8 NTG verwiesen)
 */
export type Track = "NTG" | "CH";

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface FormulaEntry {
  /** Name of a rule, relationship or model. */
  name: string;
  /** The formula as HTML (<sup>, <sub>), never LaTeX. */
  html: string;
  /** What the letters mean, e.g. "Z Protonenzahl, A Nukleonenzahl". */
  quantities: string;
}

export interface DiagramPart {
  label: string;
  badge: string;
  detail: string;
  /** Inline SVG markup in a 150×84 tile coordinate space using theme CSS classes. */
  svg: string;
}

export interface LessonDiagram {
  title: string;
  ariaLabel: string;
  parts: [DiagramPart, DiagramPart, DiagramPart];
}

export type LabValues = Record<string, number>;
export type ReadoutValues = Record<string, number | string>;

interface ParamBase {
  key: string;
  /** Shown only while this holds, e.g. the slider of one experiment of several. */
  showIf?: (values: LabValues) => boolean;
}

export interface RangeParam extends ParamBase {
  type: "range";
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  value: number;
  /** Decimals shown next to the slider. */
  digits?: number;
}

export interface ChoiceParam extends ParamBase {
  type: "choice";
  label: string;
  options: Array<{ value: number; label: string }>;
  value: number;
}

/**
 * State the lab keeps that no control shows: the counters of a simulation and
 * the observation state of an experiment. Only actions change it.
 */
export interface StateParam extends ParamBase {
  type: "state";
  value: number;
  /** Back to `value` whenever the learner changes a slider or a choice, so counts never mix two set-ups. */
  resetOnChange?: boolean;
}

export type LabParam = RangeParam | ChoiceParam | StateParam;

export interface LabReadout {
  key: string;
  label: string;
  unit?: string;
  digits?: number;
  /** Highlighted as the quantity the lesson is about. */
  emphasis?: boolean;
  compute: (values: LabValues) => number | string;
}

export interface LabGoal {
  id: string;
  text: string;
  check: (values: LabValues, readouts: ReadoutValues) => boolean;
}

/** A button under the drawing: run a model experiment, step a cycle, reset. */
export interface LabAction {
  id: string;
  label: string;
  /** The values after the action; may change state and visible params. */
  apply: (values: LabValues) => LabValues;
}

export type LabKind =
  | "ghs-recherche"
  | "fehlerquellen"
  | "formel-uebersetzer"
  | "berufe-quellen"
  | "energiestufen"
  | "linienspektrum"
  | "pse-gekuerzt"
  | "isotope-modellvergleich"
  | "edelgasregel-ionenladung"
  | "elektrolyse"
  | "salzbildung-energie"
  | "donator-akzeptor"
  | "metall-tauchversuch"
  | "redoxreihe"
  | "batterie-labor"
  | "akku-zyklus"
  | "orbital-valenzstrich"
  | "mo-wasserstoff"
  | "lewis-labor"
  | "mesomerie-formal"
  | "epa-geometrie"
  | "darstellungs-wechsler"
  | "isomere-baukasten"
  | "ez-isomerie"
  | "mehrfachbindung-nachweis"
  | "bindungspolaritaet"
  | "molekuelpolaritaet-dipol"
  | "funktionsgruppen-scanner"
  | "iupac-baukasten"
  | "gruppen-nachweis"
  | "wechselwirkungen-modell"
  | "eigenschaften-vergleich"
  | "erdoel-fraktionen"
  | "wasser-loeslichkeit"
  | "loesungskalorimeter";

export interface LabDefinition {
  kind: LabKind;
  title: string;
  intro: string;
  params: LabParam[];
  readouts: LabReadout[];
  goals: LabGoal[];
  actions?: LabAction[];
}

/** A number the learner types: an atomic mass, formal charge, ΔEN or ΔT. */
export interface NumberField {
  kind: "number";
  /** HTML before the input, e.g. "ΔEN =" or "FL =". */
  label: string;
  answer: number;
  /** Shown after the input, e.g. "u" or "K"; empty for pure numbers. */
  unit: string;
  /** Decimals the solution is shown with. */
  digits: number;
  /** Relative tolerance; default 1 %. */
  tolerance?: number;
  /** Absolute tolerance in the answer's unit, when rounding conventions differ. */
  absTolerance?: number;
  /**
   * Typical wrong results and what to say about them.
   */
  slips?: Array<{ value: number; hint: string }>;
}

/** A choice the learner makes beside or instead of numbers. */
export interface ChoiceField {
  kind: "choice";
  label: string;
  options: string[];
  correctIndex: number;
}

export type AnswerField = NumberField | ChoiceField;

export interface ExerciseTask {
  /** The task text as HTML. */
  prompt: string;
  /** Given values, one per line, as HTML. */
  given: string[];
  /** Shown in Level 1 only, as HTML. */
  formulaHint?: string;
  fields: AnswerField[];
  /** Indices of number fields that may be filled in any order. */
  anyOrder?: number[];
  /**
   * The worked solution as HTML steps. "Tipp" shows them one by one; the
   * last one holds the result in <strong>.
   */
  steps: string[];
  /** The values the generator drew, so tests can check the scenario. */
  meta?: Record<string, number>;
}

export interface ExerciseGenerator {
  id: string;
  make: (rng: Rng, level: DifficultyLevel) => ExerciseTask;
}

export interface Lesson {
  /** Public contract: ZAM cards cite it as #lesson=<id>. */
  id: string;
  stageId: string;
  stepNumber: number;
  title: string;
  subtitle: string;
  tracks: Track[];
  /** Where LehrplanPLUS places it, e.g. "C9 LB 2 (NTG) · C9 LB 5 (HG–SWG)". */
  lehrplan: string;
  /** Explicit Lernbereich per track. */
  bindings: Partial<Record<Track, number>>;
  whyItMatters: string;
  explanationHtml: string;
  diagram: LessonDiagram;
  formulas: FormulaEntry[];
  quiz: QuizQuestion;
  lab: LabDefinition;
  exercises: ExerciseGenerator[];
  /** Correct exercises per level that complete the lesson. */
  requiredCorrect: number;
  celebrationMessage: string;
}

export interface Stage {
  id: string;
  stageNumber: number;
  title: string;
  subtitle: string;
  icon: string;
  /** Clean inline SVG badge (32×32) rendered in both light and dark themes. */
  iconSvg: string;
  accent: string;
  badgeTitle: string;
  /** The Lernbereich(e) this stage covers. */
  lehrplanLabel: string;
  lessons: Lesson[];
}

export const TRACK_LABELS: Record<Track, string> = {
  NTG: "NTG",
  CH: "HG/SG/MuG/WWG/SWG",
};

export const TRACK_LONG_LABELS: Record<Track, string> = {
  NTG: "NTG (LB 1–5, mit Profilbereich)",
  CH: "HG, SG, MuG, WWG, SWG (LB 1, 5, 6)",
};
