export type Level = 1 | 2;
/** Both subjects of the Ausbildungsrichtung W (FOS 13). */
export type Subject = "bwl" | "vwl";
/**
 * Two BWL curricula run side by side: "alt" is Betriebswirtschaftslehre/Rechnungswesen 13
 * (gültig ab 2019/20, for the years up to 2027/28), "neu" is BWL 13 (gültig ab 2028/29).
 * VWL 13 has one curriculum, so its lessons belong to both plans.
 */
export type Plan = "alt" | "neu";
export type StageId =
  | "ja" | "mk" | "pr" | "co" | "pe"
  | "wp" | "am" | "sp" | "wb" | "um" | "ep";
/** A lab model and the generated tasks of the same lesson share one key. */
export type ModelKind =
  /* BWL */
  | "struktur" | "bilanz" | "liquiditaet" | "rentabilitaet" | "leverage" | "leasing" | "factoring"
  | "kapitalwert" | "risiko" | "kapazitaet" | "portfolio" | "produktivitaet" | "verbrauch"
  | "einfluss" | "zeitlich" | "quantitativ" | "mutativ" | "anpassung" | "bsc" | "zielkosten"
  | "zielkostenindex" | "plankosten" | "fuehrung"
  /* VWL */
  | "fiskal" | "schulden" | "quote" | "arbeitsmarkt" | "lohnstueck" | "sektoren" | "foerderung"
  | "marktmacht" | "emission" | "hdi" | "handel";
export type LabKind = ModelKind;
export type PracticeKind = Exclude<ModelKind, "fuehrung" | "arbeitsmarkt">;
export interface Check {
  question: string;
  answer: string;
  wrong: [string, string];
  explanation: string;
}
export interface Workshop {
  instruction: string;
  categories: string[];
  entries: Array<{ text: string; target: number; feedback: string }>;
}
export interface WrittenTask {
  prompt: string;
  hints: [string, string];
  model: string;
  criteria: [string, string, string];
}
export interface DiagramPart {
  label: string;
  short: string;
  metric: string;
  detail: string;
}
export type ChartShape =
  | "cross" | "process" | "wave" | "kink" | "steps" | "ucurve" | "decline" | "market" | "growth" | "gap";
export interface LessonDiagram {
  title: string;
  layout: "bars" | "chart" | "cards" | "flow" | "cycle" | "grid";
  shape?: ChartShape;
  /** Numeric weights (0–100) of the three bars. */
  weights?: [number, number, number];
  xAxis?: string;
  yAxis?: string;
  parts: [DiagramPart, DiagramPart, DiagramPart];
}
export interface Lesson {
  id: string;
  stage: StageId;
  /** The plans this lesson belongs to. */
  plans: Plan[];
  title: string;
  intro: string;
  paragraphs: string[];
  example: string;
  takeaway: string;
  sourceIds: string[];
  quiz: Check;
  workshop: Workshop;
  tasks: Record<Level, WrittenTask>;
  diagram: LessonDiagram;
  practice?: PracticeKind;
  lab?: LabKind;
}
export interface NumericField {
  label: string;
  answer: number;
  unit: string;
  /** Decimal places the answer is checked with; two by default. */
  places?: number;
}
export interface Exercise {
  prompt: string;
  hint: string;
  fields: NumericField[];
  solution: string;
}
