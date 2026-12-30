import type {
  ExerciseGenerator,
  ExerciseTask,
  FormulaEntry,
  Lesson,
  QuizQuestion,
} from "../model/types";
import { transfer } from "./bonus";
import type { Rng } from "../exercises/rng";
import { makeLesson } from "./builders";
import { familyLab, type GoalSpec, type LabKind } from "./labs";

/** A required problem. The lesson pairs it with its transfer problem below. */
export interface Guided {
  id: string;
  make: (rng: Rng) => ExerciseTask;
}
export const F = (name: string, html: string, quantities: string): FormulaEntry => ({
  name,
  html,
  quantities,
});

export const Q = (
  question: string,
  correct: string,
  wrong1: string,
  wrong2: string,
  explanation: string,
): QuizQuestion => ({
  question,
  options: [correct, wrong1, wrong2],
  correctIndex: 0,
  explanation,
});

export const ex = (body: string, example: string, merke: string): string =>
  `<p>${body}</p><div class="example">${example}</div><div class="merke"><strong>Merke:</strong> ${merke}</div>`;

/** Compare the given numbers even when the question uses different wording. */
const operands = (html: string) =>
  html
    .replace(/<\/span><span>/g, "/")
    .replace(/<[^>]+>/g, " ")
    .match(/−?\d+(?:,\d+)?/g)
    ?.join("|");

export function lesson(
  stage: number,
  step: number,
  section: number | null,
  id: string,
  title: string,
  subtitle: string,
  why: string,
  html: string,
  formulas: FormulaEntry[],
  quiz: QuizQuestion,
  kind: LabKind,
  labTitle: string,
  intro: string,
  goals: GoalSpec[],
  exercises: Guided[],
): Lesson {
  const quizNumbers = operands(quiz.question);
  return makeLesson(stage, step, section, {
    id,
    title,
    subtitle,
    whyItMatters: why,
    explanationHtml: html,
    formulas,
    quiz,
    lab: familyLab(id, kind, labTitle, intro, goals),
    exercises: exercises.map(
      ({ id, make }, index): ExerciseGenerator => ({
        id,
        make: (rng, variant) => {
          if (variant !== 1) return transfer(kind, index, rng);
          let task = make(rng);
          if (!quizNumbers) return task;
          // Draw from the same seed stream, so replaying the attempt stays deterministic.
          for (let i = 0; i < 12 && operands(task.prompt) === quizNumbers; i++)
            task = make(rng);
          return task;
        },
      }),
    ),
  });
}
