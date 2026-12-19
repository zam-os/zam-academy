export type Level = 1 | 2;
/**
 * Ausbildungsrichtung der Fachoberschule, die in Jahrgangsstufe 11 Physik hat:
 * Technik (T) und Agrarwirtschaft, Bio- und Umwelttechnologie (ABU). Die
 * beiden Fachlehrpläne haben eigene Lernbereiche; gemeinsame Lektionen
 * nennen beide.
 */
export type Track = "T" | "ABU";
/**
 * Etappe des Lernpfads. Die Nummer des Lernbereichs hängt von der
 * Ausbildungsrichtung ab (siehe TRACK_STAGES in curriculum/sources.ts), die
 * Etappe selbst nicht.
 */
export type StageId = "bw" | "dy" | "en" | "kb" | "ex";
export type ModelKind =
  | "strobo"
  | "gleichfoermig"
  | "beschleunigt"
  | "diagramm"
  | "sprint"
  | "begegnung"
  | "fall"
  | "wurf"
  | "proportional"
  | "aufzug"
  | "kraefteplan"
  | "reibung"
  | "ebene"
  | "stoss"
  | "stoss2d"
  | "knautsch"
  | "energieformen"
  | "arbeit"
  | "xf"
  | "energiebilanz"
  | "looping"
  | "leistung"
  | "wirkungsgrad"
  | "circular"
  | "centripetal"
  | "centriexp"
  | "curve"
  | "drehzahl"
  | "ausgleich"
  | "messgeraet"
  | "unsicherheit"
  | "regression"
  | "videoanalyse";
export type CalculationKind =
  | "strobo"
  | "gleichfoermig"
  | "beschleunigt"
  | "diagramm"
  | "sprint"
  | "begegnung"
  | "fall"
  | "wurf"
  | "proportional"
  | "aufzug"
  | "kraefteplan"
  | "reibung"
  | "ebene"
  | "stoss"
  | "knautsch"
  | "energieformen"
  | "arbeit"
  | "xf"
  | "energiebilanz"
  | "looping"
  | "leistung"
  | "wirkungsgrad"
  | "circular"
  | "centripetal"
  | "centriexp"
  | "curve"
  | "drehzahl"
  | "ausgleich"
  | "messgeraet"
  | "unsicherheit"
  | "regression"
  | "videoanalyse";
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
  /**
   * Etappe je Ausbildungsrichtung, die diese Lektion hat. Fehlt ein Eintrag,
   * kommt die Lektion in dieser Ausbildungsrichtung nicht vor.
   */
  stages: Partial<Record<Track, StageId>>;
  title: string;
  /** Lehrplan-Kennung, etwa "Ph11 LB 1 (T) · Ph11 LB 1 (ABU): Bewegung". */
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
