export type Level = 1 | 2;
export type LabKind =
  | "dev-compass"
  | "sleep-sids"
  | "conflict-coregulation"
  | "play-leisure"
  | "child-safety"
  | "media-awmf"
  | "community-playdate"
  | "energy-balance";
export type IconName =
  | "leaf"
  | "drop"
  | "tag"
  | "cart"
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
  | "heart"
  | "users"
  | "sun"
  | "moon";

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

export interface SourceRef {
  readonly id: string;
  readonly label: string;
  readonly url: string;
}

export interface SafetyNote {
  readonly title: string;
  readonly body: string;
}

export interface Lesson {
  readonly id: string;
  readonly lb: 1 | 2 | 3 | 4 | 5 | 6;
  readonly title: string;
  readonly subtitle: string;
  readonly intro: string;
  readonly paragraphs: readonly string[];
  readonly takeaway: string;
  readonly safetyNote?: SafetyNote;
  readonly figureId: string;
  readonly lab?: LabKind;
  readonly quiz: Quiz;
  readonly workshop: Workshop;
  readonly tasks: Readonly<Record<Level, WritingTask>>;
  readonly sourceIds: readonly string[];
  readonly studyCitations?: readonly string[];
}
