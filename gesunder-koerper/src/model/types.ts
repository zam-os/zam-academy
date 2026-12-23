export type Level = 1 | 2;
export type LabKind =
  | "sleep-model"
  | "sleep-guide"
  | "warning-guide"
  | "week-budget"
  | "strength-planner"
  | "lever-bench"
  | "load-planner"
  | "screening-compass";
export type IconName =
  | "compass"
  | "check"
  | "circle"
  | "pen"
  | "info"
  | "shield"
  | "spark"
  | "lab"
  | "book"
  | "layers"
  | "alert"
  | "moon"
  | "walk"
  | "strength"
  | "spine"
  | "sun"
  | "heart";

export interface Stage {
  readonly lb: 1 | 2 | 3 | 4 | 5 | 6;
  readonly topicCode: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly subtitle: string;
  readonly icon: IconName;
}

export interface Quiz {
  readonly question: string;
  readonly answer: string;
  readonly wrong: readonly [string, string];
  readonly explanation: string;
}

export interface WorkshopEntry {
  readonly text: string;
  readonly target: number;
  readonly feedback: string;
}

export interface Workshop {
  readonly kind: "classify" | "timeline";
  readonly title: string;
  readonly instruction: string;
  readonly categories?: readonly string[];
  readonly entries: readonly WorkshopEntry[];
}

export interface WritingTask {
  readonly prompt: string;
  readonly hints: readonly [string, string, string];
  readonly model: string;
  readonly criteria: readonly [string, string, string];
}

/** A source whose page was opened and whose real title was read. Studies carry their DOI in the label. */
export interface SourceRef {
  readonly id: string;
  /** Short name shown next to a claim, e.g. "Paluch 2022". */
  readonly short: string;
  readonly label: string;
  readonly url: string;
}

/** A study without a freely readable page that could be checked: cited with its DOI as text, never linked. */
export interface StudyRef {
  readonly id: string;
  readonly short: string;
  readonly label: string;
}

/** The answers to "Wie sicher ist das?": the three of the concept (section 5.3) and "law" for statutes and rulings. */
export type EvidenceKind = "experiment" | "association" | "recommendation" | "law";

/** One core claim of a paragraph, with its kind of evidence and at least one linked source. */
export interface Claim {
  readonly statement: string;
  readonly kind: EvidenceKind;
  readonly refs: readonly string[];
}

export interface Paragraph {
  readonly text: string;
  readonly claims: readonly [Claim, ...Claim[]];
}

export interface SafetyNote {
  readonly title: string;
  readonly body: string;
  readonly refs: readonly string[];
}

export interface Lesson {
  readonly id: string;
  readonly lb: 1 | 2 | 3 | 4 | 5 | 6;
  readonly title: string;
  readonly subtitle: string;
  readonly intro: string;
  readonly paragraphs: readonly Paragraph[];
  readonly takeaway: string;
  readonly safetyNotes?: readonly SafetyNote[];
  /** The safety notes come before the explanation, because the most urgent action comes first. */
  readonly safetyFirst?: boolean;
  readonly figureId: string;
  readonly lab?: LabKind;
  readonly quiz: Quiz;
  readonly workshop: Workshop;
  readonly tasks: Readonly<Record<Level, WritingTask>>;
}
