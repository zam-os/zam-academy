import type { Rng } from "../exercises/rng";

/** Level 1 gives a hint and values; Level 2 is a transfer task in words. */
export type DifficultyLevel = 1 | 2;

export type ModuleCode =
  | "1"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "8"
  | "9"
  | "10"
  | "11"
  | "12"
  | "13"
  | "14"
  | "15"
  | "16";

export const TRACKS = {
  W: ["W", "IW", "S", "ABU", "GH"],
  T: ["T"],
} as const;

export type Path = keyof typeof TRACKS;
export type Track = (typeof TRACKS)[Path][number];

export const PATH_LABELS: Record<Path, string> = {
  W: "Profilfach W · IW, S, ABU, GH (Pflicht: Datenbanken)",
  T: "Vertiefendes Wahlpflichtfach T (Pflicht: Softwareentwicklung)",
};

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface FormulaEntry {
  /** Name of a term, rule or model. */
  name: string;
  /** The rule as HTML (<sup>, <sub>, <code>), never LaTeX. */
  html: string;
  /** What the parts mean, e.g. "PK Primärschlüssel". */
  quantities: string;
}

/** One clickable/focusable part of a lesson's 3-part SVG concept explorer. */
export interface ConceptPart {
  id: string;
  title: string;
  shortLabel: string;
  summary: string;
  example: string;
}

/** Interactive 3-part inline SVG explorer rendered directly in the lesson guide. */
export interface ConceptDiagram {
  title: string;
  caption: string;
  /** Layout motif for the 3-part SVG graphic. */
  layout: "flow" | "layers" | "cycle" | "hub" | "balance";
  parts: [ConceptPart, ConceptPart, ConceptPart];
}

export type LabValues = Record<string, number>;
export type ReadoutValues = Record<string, number | string>;

interface ParamBase {
  key: string;
  /** Shown only while this holds, e.g. the slider of one mode of several. */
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

/** A button under the drawing: run a program step, book a record, reset. */
export interface LabAction {
  id: string;
  label: string;
  /** The values after the action; may change state and visible params. */
  apply: (values: LabValues) => LabValues;
}

/** A point in SVG user units. */
export interface Pt {
  x: number;
  y: number;
}

export interface HandleSpec {
  x?: string;
  y?: string;
  drag: (p: Pt, values: LabValues) => Partial<LabValues>;
}

/** How a lab draws itself: an SVG for the current values, and its drag handles. */
export interface LabView {
  render: (values: LabValues, readouts: ReadoutValues) => string;
  handles?: Record<string, HandleSpec>;
}

export interface LabDefinition {
  /** Unique per lesson; names the lab in tests and styles. */
  kind: string;
  title: string;
  intro: string;
  params: LabParam[];
  readouts: LabReadout[];
  goals: LabGoal[];
  actions?: LabAction[];
  view: LabView;
  /**
   * Values that reach a goal, for labs whose parameter grid is too large to
   * search (tests prove each witness reaches its goal).
   */
  witnesses?: Record<string, LabValues>;
}

/** A number the learner types: a decimal value, a byte count, an amount. */
export interface NumberField {
  kind: "number";
  /** HTML before the input, e.g. "Nettobedarf =". */
  label: string;
  answer: number;
  /** Shown after the input, e.g. "Stk."; empty for pure numbers. */
  unit: string;
  /** Decimals the solution is shown with. */
  digits: number;
  /** Relative tolerance; default 1 %. */
  tolerance?: number;
  /** Absolute tolerance in the answer's unit, when rounding conventions differ. */
  absTolerance?: number;
  /** Typical wrong results and targeted feedback hints. */
  slips?: Array<{ value: number; hint: string }>;
}

/** A short code or SQL/identifier keyword the learner types. */
export interface TextField {
  kind: "text";
  label: string;
  /** Every accepted spelling; the first one is shown as the solution. */
  answers: string[];
  placeholder: string;
  caseSensitive?: boolean;
  /** Typical wrong entries and what to say about them. */
  slips?: Array<{ value: string; hint: string }>;
}

/** A choice the learner makes beside or instead of numbers. */
export interface ChoiceField {
  kind: "choice";
  label: string;
  options: string[];
  correctIndex: number;
}

export type AnswerField = NumberField | TextField | ChoiceField;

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
  make: (rng: Rng, level: DifficultyLevel, previousPrompt?: string) => ExerciseTask;
}

export interface Lesson {
  /** Public contract: ZAM cards cite it as #lesson=<id>. */
  id: string;
  stageId: string;
  stepNumber: number;
  title: string;
  subtitle: string;
  /** Canonical stage number (1..16) used for accent color data-lb. */
  module: ModuleCode;
  /** Official LB number per BOS 12 track (W/IW/S/ABU/GH vs. T). */
  lbByPath: Partial<Record<Path, ModuleCode>>;
  /** Where LehrplanPLUS places it across both BOS 12 curricula. */
  lehrplan: string;
  /** Official subject tracks served by the lesson. */
  tracks: Track[];
  whyItMatters: string;
  explanationHtml: string;
  /** Interactive 3-part inline SVG concept explorer in the guide column. */
  conceptDiagram: ConceptDiagram;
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
  /** Inline SVG icon rendered in stage header and badge rack. */
  icon: string;
  badgeTitle: string;
  /** Hours according to LehrplanPLUS, e.g. 16. */
  hours: number;
  /** Official LB number per BOS 12 track. */
  lbByPath: Partial<Record<Path, ModuleCode>>;
  /** Tracks for which this Lernbereich is compulsory (Pflicht). */
  compulsoryPaths: Path[];
  /** Default label; overridden dynamically per selected track in stagesFor(). */
  lehrplanLabel: string;
  module: ModuleCode;
  lessons: Lesson[];
}

export function servesPath(lesson: Lesson, path: Path): boolean {
  return lesson.tracks.some((track) => track === TRACKS[path][0]);
}

export function lbForPath(entry: { lbByPath: Partial<Record<Path, ModuleCode>>; module: ModuleCode }, path: Path): ModuleCode {
  return entry.lbByPath[path] ?? entry.module;
}
