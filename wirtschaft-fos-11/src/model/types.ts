export type Level = 1 | 2;
/** The two profilbildenden Wirtschaftsfächer of the Ausbildungsrichtung W. */
export type Subject = "bwl" | "vwl";
export type PracticeKind =
  | "bezug"
  | "bestellmenge"
  | "nutzwert"
  | "lager"
  | "bilanz"
  | "bilanzart"
  | "erfolg"
  | "guv"
  | "ek"
  | "ust"
  | "kalkkosten"
  | "kostenarten"
  | "bab"
  | "maschine"
  | "abweichung"
  | "ker"
  | "kalkulation"
  | "opportunitaet"
  | "nachfrage"
  | "angebot"
  | "gleichgewicht"
  | "rente"
  | "eingriff";
export type LabKind =
  | "abc"
  | "bezug"
  | "bestellmenge"
  | "nutzwert"
  | "bilanz"
  | "guv"
  | "bab"
  | "maschine"
  | "kalkulation"
  | "nachfrage"
  | "markt"
  | "polypol"
  | "preisgrenze";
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
  id: string;
  subject: Subject;
  lb: number;
  title: string;
  intro: string;
  paragraphs: string[];
  takeaway: string;
  sourceIds: string[];
  quiz: Check;
  workshop: Workshop;
  tasks: Record<Level, WrittenTask>;
  optional?: boolean;
  practice?: PracticeKind;
  lab?: LabKind;
}
export interface NumericField {
  label: string;
  answer: number;
  unit: string;
}
/** Rechenaufgaben ohne Buchungssätze: der BWL-Plan 2026/27 verlangt Analyse, nicht Verbuchung. */
export interface Exercise {
  prompt: string;
  hint: string;
  fields: NumericField[];
  solution: string;
}
