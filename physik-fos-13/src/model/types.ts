export type Level = 1 | 2;
/** Physik 13 der Fachoberschule wird nur in der Ausbildungsrichtung Technik unterrichtet. */
export type Track = "T";
/** Zwei Lehrpläne: alt = gültig ab 2019/20 (bis 2027/28), neu = gültig ab 2028/29. */
export type Plan = "alt" | "neu";
/** One stage for each Lernbereich of the Fachlehrplan Physik 13 (T), gültig ab 2028/29. */
export type StageId = "ef" | "ew" | "qa" | "kp";
export type ModelKind = string;
export type CalculationKind = string;
export interface Source {
  id: string;
  label: string;
  url: string;
  /** Lehrplanquellen gehören zu genau einem Plan; Fachquellen gelten für beide. */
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
  /** Etappe der Ausbildungsrichtung, der die Lektion angehört. */
  stages: Partial<Record<Track, StageId>>;
  /** Fehlt der Eintrag, gehört die Lektion zu beiden Lehrplänen. */
  plans?: Plan[];
  title: string;
  /** Lehrplan-Kennung, etwa "Ph13 LB 1 (T) · Geladene Teilchen in Feldern". */
  period: string;
  intro: string;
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
  id: StageId;
  title: string;
  shortTitle: string;
}
/** One stage of the learning path with the number of its Lernbereich in the Fachlehrplan. */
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
