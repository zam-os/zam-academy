import type { CaseStep, Check, Lesson, Term, Workshop, WrittenTask } from "../model/types";

export function check(
  question: string,
  answer: string,
  wrong: Check["wrong"],
  explanation: string,
): Check {
  return { question, answer, wrong, explanation };
}

export function decide(question: string, answer: string, wrong: string, explanation: string): CaseStep {
  return { question, options: [answer, wrong], answer: 0, explanation };
}

export function sort(
  title: string,
  instruction: string,
  categories: string[],
  entries: Array<[text: string, target: number, feedback: string]>,
  conclusion: string,
): Workshop {
  return {
    kind: "classify",
    title,
    instruction,
    categories,
    entries: entries.map(([text, target, feedback]) => ({ text, target, feedback })),
    conclusion,
  };
}

export function term(term: string, text: string): Term {
  return { term, text };
}

export function write(
  prompt: string,
  hints: WrittenTask["hints"],
  model: string,
  criteria: WrittenTask["criteria"],
): WrittenTask {
  return { prompt, hints, model, criteria };
}

type LessonInput = Pick<
  Lesson,
  | "id"
  | "title"
  | "intro"
  | "paragraphs"
  | "takeaway"
  | "terms"
  | "visual"
  | "quiz"
  | "workshop"
  | "casework"
  | "tasks"
  | "lab"
  | "labGoals"
  | "practice"
  | "law"
> & { sourceIds?: string[] };

export function unit(unit: string, lb: number, sources: string[], lessons: LessonInput[]): Lesson[] {
  return lessons.map((lesson) => ({
    ...lesson,
    unit,
    lb,
    sourceIds: ["lehrplan", ...sources, ...(lesson.sourceIds ?? [])],
  }));
}

export function timeline(title: string, steps: Array<[string, string]>): Workshop {
  return {
    kind: "timeline",
    title,
    instruction: "Bringe die Schritte in die richtige Reihenfolge.",
    categories: [],
    entries: steps.map(([text, feedback], target) => ({ text, feedback, target })),
    conclusion: "Vergleiche deine Reihenfolge mit dem Ablauf im Fall.",
  };
}

export function file(
  title: string,
  story: string,
  steps: CaseStep[],
  verdict: string,
): Lesson["casework"] {
  return { title, story, steps, verdict };
}

export function sequence(title: string, ...steps: string[]): Lesson["visual"] {
  return { title, steps };
}

export function compare(title: string, ...steps: string[]): Lesson["visual"] {
  return { title, layout: "comparison", steps };
}
