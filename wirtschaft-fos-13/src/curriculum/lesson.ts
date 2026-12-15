import type { DiagramPart, LabKind, Lesson, LessonDiagram, Plan, PracticeKind, StageId, WrittenTask } from "../model/types";

type Part = [label: string, short: string, metric: string, detail: string];
type Task = [
  prompt: string,
  hint1: string,
  hint2: string,
  model: string,
  criterion1: string,
  criterion2: string,
  criterion3: string,
];
/** Compact authoring form of a lesson; `lesson()` turns it into the record the app renders. */
export interface LessonSource {
  id: string;
  stage: StageId;
  plans?: Plan[];
  title: string;
  intro: string;
  text: string[];
  example: string;
  takeaway: string;
  sources: string[];
  quiz: [question: string, answer: string, wrong1: string, wrong2: string, explanation: string];
  sort: {
    instruction: string;
    categories: string[];
    cases: Array<[text: string, target: number, feedback: string]>;
  };
  tasks: [Task, Task];
  diagram: Omit<LessonDiagram, "parts"> & { parts: [Part, Part, Part] };
  lab?: LabKind;
  practice?: PracticeKind;
}

const part = ([label, short, metric, detail]: Part): DiagramPart => ({ label, short, metric, detail });
const task = ([prompt, h1, h2, model, c1, c2, c3]: Task): WrittenTask => ({
  prompt,
  hints: [h1, h2],
  model,
  criteria: [c1, c2, c3],
});

export const lesson = (s: LessonSource): Lesson => ({
  id: s.id,
  stage: s.stage,
  plans: s.plans ?? ["alt", "neu"],
  title: s.title,
  intro: s.intro,
  paragraphs: s.text,
  example: s.example,
  takeaway: s.takeaway,
  sourceIds: s.sources,
  quiz: { question: s.quiz[0], answer: s.quiz[1], wrong: [s.quiz[2], s.quiz[3]], explanation: s.quiz[4] },
  workshop: {
    instruction: s.sort.instruction,
    categories: s.sort.categories,
    entries: s.sort.cases.map(([text, target, feedback]) => ({ text, target, feedback })),
  },
  tasks: { 1: task(s.tasks[0]), 2: task(s.tasks[1]) },
  diagram: {
    ...s.diagram,
    parts: [part(s.diagram.parts[0]), part(s.diagram.parts[1]), part(s.diagram.parts[2])],
  },
  ...(s.lab ? { lab: s.lab } : {}),
  ...(s.practice ? { practice: s.practice } : {}),
});
