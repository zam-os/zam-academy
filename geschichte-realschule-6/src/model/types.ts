/**
 * The writing tasks of a lesson. Text 1 belongs to the lesson, text 2 is a
 * second, voluntary one. They were the texts of the former levels 1 and 2.
 */
export type TextNumber = 1 | 2;

export interface Source {
  id: string;
  label: string;
  url: string;
}

export interface Check {
  question: string;
  answer: string;
  wrong: [string, string];
  /** Shown when the learner picks the wrong option with the same index. */
  whyWrong: [string, string];
  explanation: string;
}

export interface WrittenTask {
  prompt: string;
  hints: [string, string];
  model: string;
  criteria: [string, string, string];
}

/**
 * A short original text in a translation written for this app. The link
 * leads to the original wording, so learners can check what was translated.
 */
export interface Excerpt {
  title: string;
  author: string;
  date: string;
  audience: string;
  text: string;
  sourceId: string;
  context: string;
}

/** The text of a lesson; its pictures and tasks are in src/studio/content. */
export interface Lesson {
  /** Public contract once published: every card links to this anchor. */
  id: string;
  lb: number;
  title: string;
  period: string;
  /**
   * The years the lesson is about, for the time strip. Negative numbers are
   * years v. Chr. (−3000 is 3000 v. Chr.); there is no year 0. A start
   * before −3000 is drawn as "Vorgeschichte" left of the scale.
   */
  span: [number, number];
  intro: string;
  /** The whole explanation, opened again beneath the later steps. */
  paragraphs: string[];
  takeaway: string;
  sourceIds: string[];
  quiz: Check;
  excerpt?: Excerpt;
  tasks: Record<TextNumber, WrittenTask>;
}

export interface Stage {
  lb: number;
  title: string;
  shortTitle: string;
  hours?: number;
}

/** One of the plan's Grundlegende Daten und Begriffe, explained where it is taught. */
export interface Term {
  lb: number;
  term: string;
  explanation: string;
  lessonId: string;
  /** For dates: the year placed on the reference time line (negative = v. Chr.). */
  year?: number;
}
