export type Level = 1 | 2;
/** Technik (T) has Physik as Profilfach, ABU the elective "Physik Additum 13". */
export type Track = "T" | "ABU";
/**
 * The three Fachlehrpläne Physik 13 of the Berufsoberschule, one learning path each:
 * alt = Technik, gültig ab 2019/20 (bis 2027/28), neu = Technik, gültig ab 2028/29,
 * abu = Physik Additum 13 (ABU), gültig ab 2019/20.
 */
export type Plan = "alt" | "neu" | "abu";
/** One stage for each topic; its Lernbereich number depends on the Fachlehrplan. */
export type StageId = "ef" | "ew" | "qa" | "ms" | "mw" | "kp";
export type ModelKind = string;
export type CalculationKind = string;
export interface Source {
  id: string;
  label: string;
  url: string;
  /** Lehrplanquellen gehören zu genau einem Plan; Fachquellen gelten für alle. */
  plan?: Plan;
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
  stage: StageId;
  /** Every Fachlehrplan the lesson belongs to; its Lehrplan label follows from it. */
  plans: Plan[];
  title: string;
  intro: string;
  paragraphs: string[];
  takeaway: string;
  /** Formeln und Fachbegriffe für die Formelsammlung. */
  formulas?: string[];
  sourceIds: string[];
  quiz: Check;
  workshop: Workshop;
  tasks: Record<Level, WrittenTask>;
  model?: ModelKind;
  calculation?: CalculationKind;
}
export interface Stage {
  id: StageId;
  title: string;
  shortTitle: string;
}
/** One Lernbereich of a Fachlehrplan and the stage that covers it. */
export interface PlanArea {
  stage: StageId;
  lb: number;
  title: string;
  hours: number;
  anchor: string;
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
