export type Level = 1 | 2;
/** The two profilbildenden Wirtschaftsfächer of the Ausbildungsrichtung W (BOS 12). */
export type Subject = "bwl" | "vwl";
export type PracticeKind =
  /* BWL 2–4 (Beschaffung, Bilanz/GuV, Vollkostenrechnung) */
  | "bezug"
  | "bestellmenge"
  | "lieferantnutzwert"
  | "lager"
  | "bilanz"
  | "guv"
  | "kalkkosten"
  | "kostenarten"
  | "bab"
  | "maschine"
  | "abweichung"
  | "ker"
  | "kalkulation"
  /* BWL 3 & 5–6 (HGB-Bewertung, Teilkostenrechnung, Investition & Finanzierung) */
  | "anschaffung"
  | "bewertung"
  | "ergebnisverwendung"
  | "kostenaufloesung"
  | "breakeven"
  | "zusatzauftrag"
  | "makeorbuy"
  | "nutzwert"
  | "mehrstufigdb"
  | "investition"
  | "kritischemenge"
  | "finanzierung"
  /* VWL 1–3 (Ökonomisches Denken, vollkommener & unvollkommener Markt) */
  | "opportunitaet"
  | "nachfrage"
  | "angebot"
  | "gleichgewicht"
  | "rente"
  | "eingriff"
  /* VWL 4–7 (Wachstum, Verteilung, Geldpolitik, Außenwirtschaft) */
  | "bip"
  | "verteilung"
  | "umverteilung"
  | "geldschoepfung"
  | "inflation"
  | "kostenvorteile"
  | "wechselkurs";
export type LabKind =
  /* BWL 2–4 */
  | "abc"
  | "bezug"
  | "bestellmenge"
  | "lieferantnutzwert"
  | "guv"
  | "bab"
  | "maschine"
  | "kalkulation"
  /* BWL 3 & 5–7 */
  | "anschaffung"
  | "bewertung"
  | "ergebnisverwendung"
  | "kostenfunktion"
  | "breakeven"
  | "preisuntergrenze"
  | "makeorbuy"
  | "nutzwert"
  | "mehrstufigdb"
  | "investition"
  | "investvergleich"
  | "annuitaet"
  | "portfolio"
  | "verhaltensgitter"
  /* VWL 2–3 */
  | "nachfrage"
  | "markt"
  | "polypol"
  | "preisgrenze"
  /* VWL 4–7 */
  | "bip"
  | "lorenz"
  | "geldschoepfung"
  | "inflation"
  | "devisenmarkt";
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
/** Rechenaufgaben ohne Buchungssätze: der BWL-Plan 2027/28 prüft Analyse, Bewertung und Planung. */
export interface Exercise {
  prompt: string;
  hint: string;
  fields: NumericField[];
  solution: string;
}
