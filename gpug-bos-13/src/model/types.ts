export type Level = 1 | 2;

export type StageId = "1" | "2" | "3.1" | "3.2";

export type CurriculumLb =
  | "1"
  | "2.1"
  | "2.2"
  | "2.3"
  | "2.4"
  | "2.5"
  | "2.6"
  | "2.7"
  | "3.1"
  | "3.2";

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

export interface SourceExcerpt {
  title: string;
  author: string;
  date: string;
  audience: string;
  text: string;
  sourceId: string;
  context: string;
  kind?: "summary";
}

/** A deliberately authored task; reconstructed material is never called an original. */
export interface Workshop {
  kind: "timeline" | "classify";
  title: string;
  instruction: string;
  sourceExcerpts?: SourceExcerpt[];
  materials?: string[];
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
  /** Public contract once published: every card links to this anchor. */
  id: string;
  stage: StageId;
  lb: CurriculumLb;
  optional?: true;
  badge?: string;
  title: string;
  period: string;
  intro: string;
  paragraphs: [string, string, string];
  takeaway: string;
  sourceIds: string[];
  quiz: Check;
  workshop: Workshop;
  tasks: Record<Level, WrittenTask>;
}

export interface Stage {
  id: StageId;
  title: string;
  shortTitle: string;
  hoursLabel: string;
  subtitle: string;
}
