import type { Rng } from "../exercises/rng";

/** Level 1 gives formula and values; Level 2 is a transfer task in words. */
export type DifficultyLevel = 1 | 2;

/**
 * Ausbildungsrichtung of the Bavarian Gymnasium. Chemie 8 is taught only in
 * the naturwissenschaftlich-technologisches Gymnasium (NTG); the other
 * Ausbildungsrichtungen start Chemie in Jahrgangsstufe 9.
 */
export type Track = "NTG";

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
  /** What the letters mean, e.g. "m Masse, V Volumen". */
  quantities: string;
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

/** A button under the drawing: run a model experiment, step a catalyst cycle, reset. */
export interface LabAction {
  id: string;
  label: string;
  /** The values after the action; may change state and visible params. */
  apply: (values: LabValues) => LabValues;
}

export type LabKind =
  | "ghs"
  | "erkenntnisweg"
  | "modellgrenzen"
  | "quellencheck"
  | "kenngroessen"
  | "siedekurve"
  | "teilchenmodell"
  | "gemischarten"
  | "trennwerkstatt"
  | "nachweise"
  | "linde"
  | "gehalt"
  | "indikator"
  | "reaktionsmerkmale"
  | "energiediagramm"
  | "katalyse"
  | "umgruppierung"
  | "massenerhaltung"
  | "stoffsystematik"
  | "elementklassen"
  | "bindungsbilanz"
  | "volumengesetz"
  | "gaswaegung"
  | "massenspektrometer"
  | "nomenklatur"
  | "gleichungswaage"
  | "molmasse"
  | "quantitaetsgroessen"
  | "stoffumsatz"
  | "alkanverbrennung"
  | "energietraeger"
  | "kalorimeter"
  | "leitfaehigkeit"
  | "elektronengas"
  | "teilchenverbaende"
  | "salzformel"
  | "salzeigenschaften"
  | "ionennachweis"
  | "rutherford";

export interface LabDefinition {
  kind: LabKind;
  title: string;
  intro: string;
  params: LabParam[];
  readouts: LabReadout[];
  goals: LabGoal[];
  actions?: LabAction[];
}

/** A number the learner types: a density, a volume, a molar mass or a particle count. */
export interface NumberField {
  kind: "number";
  /** HTML before the input, e.g. "ρ =" or "M =". */
  label: string;
  answer: number;
  /** Shown after the input, e.g. "g/cm³"; empty for pure numbers. */
  unit: string;
  /** Decimals the solution is shown with. */
  digits: number;
  /** Relative tolerance; default 1 %. */
  tolerance?: number;
  /** Absolute tolerance in the answer's unit, when rounding conventions differ. */
  absTolerance?: number;
  /**
   * Typical wrong results and what to say about them, e.g. volume divided
   * by mass instead of mass divided by volume.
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
  /** Where LehrplanPLUS places it, e.g. "C8 LB 2 (NTG)" or "C8 LB 2 (NTG) · Profil". */
  lehrplan: string;
  /** Explicit Lernbereich per track. */
  bindings: Partial<Record<Track, number>>;
  whyItMatters: string;
  explanationHtml: string;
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
  accent: string;
  badgeTitle: string;
  /** The Lernbereich(e) this stage covers. */
  lehrplanLabel: string;
  lessons: Lesson[];
}

export const TRACK_LABELS: Record<Track, string> = {
  NTG: "NTG",
};

export const TRACK_LONG_LABELS: Record<Track, string> = {
  NTG: "naturwissenschaftlich-technologische Gymnasium (NTG)",
};
