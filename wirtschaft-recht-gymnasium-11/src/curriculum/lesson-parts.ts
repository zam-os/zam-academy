import type { CaseStep, Check, Lesson, Term, Track, Workshop, WrittenTask } from "../model/types";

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

type LessonInput = Omit<Lesson, "places" | "sourceIds" | "tracks" | "lehrplan"> & {
  sourceIds?: string[];
};

/** The source id of each track's Fachlehrplan; every lesson lists the plans it belongs to first. */
export const PLAN_SOURCE: Record<Track, string> = { WWG: "lp-wwg", andere: "lp-andere" };

/**
 * Places lessons in one or both Fachlehrpläne, for example `{ andere: "2" }`
 * or `{ WWG: "3", andere: "1" }` for a lesson both plans teach.
 */
export function place(places: Lesson["places"], lessons: LessonInput[], sources: string[] = []): Lesson[] {
  const plans = (Object.keys(places) as Track[]).map((track) => PLAN_SOURCE[track]);
  return lessons.map((lesson) => ({
    ...lesson,
    places,
    sourceIds: [...new Set([...plans, ...sources, ...(lesson.sourceIds ?? [])])],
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
