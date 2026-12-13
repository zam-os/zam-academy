export type Level = 1 | 2;
/** The two Berufsoberschule tracks that take the subject Physik in Grade 12. */
export type Track = "T" | "ABU";
/** One stage for each Lernbereich of the two curricula. */
export type StageId = "kb" | "sw" | "fe" | "in" | "bw" | "dy" | "en";
export type ModelKind = string;
export type CalculationKind = string;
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
interface LessonScope {
  paragraphs: string[];
  takeaway?: string;
  formulas?: string[];
  modelMode?: "linear" | "qualitative";
  calculation?: CalculationKind;
}
export interface Lesson extends LessonScope {
  /** The same prompts and card anchors can have different explanations and lab requirements. */
  abu?: LessonScope;
  /** Stable when first published: every ZAM card cites this anchor. */
  id: string;
  /**
   * Etappe je Ausbildungsrichtung, die diese Lektion hat. Fehlt ein Eintrag,
   * kommt die Lektion in dieser Ausbildungsrichtung nicht vor.
   */
  stages: Partial<Record<Track, StageId>>;
  title: string;
  /** Lehrplan-Kennung, etwa "Ph12 LB 1 (T) · Ph12 LB 1 (ABU): Bewegung". */
  period: string;
  intro: string;
  takeaway: string;
  sourceIds: string[];
  quiz: Check;
  workshop: Workshop;
  tasks: Record<Level, WrittenTask>;
  optional?: boolean;
  model?: ModelKind;
}
export interface Stage {
  id: StageId;
  title: string;
  shortTitle: string;
}
/** One stage of the learning path with the number of its Lernbereich in one Ausbildungsrichtung. */
export interface TrackStage {
  stage: StageId;
  lb: number;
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
