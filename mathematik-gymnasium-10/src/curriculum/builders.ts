import { fmt, MINUS } from "../exercises/format";
import type {
  AnswerField,
  DifficultyLevel,
  ExerciseGenerator,
  ExerciseTask,
  FormulaEntry,
  LabDefinition,
  LabGoal,
  LabValues,
  QuizQuestion,
  RangeParam,
} from "../model/types";
import type { LessonDraft } from "./make";

/** Quick check with three distinct options (`options[0]` is always the right one; `quizOrder` shuffles). */
export function Q(
  question: string,
  correct: string,
  wrong1: string,
  wrong2: string,
  explanation: string,
): QuizQuestion {
  return {
    question,
    options: [correct, wrong1, wrong2],
    correctIndex: 0,
    explanation,
  };
}

/** " + 3" or " − 3" for continuing an algebraic or numeric expression. */
export function signed(k: number, digits = 2): string {
  return k < 0 ? ` ${MINUS} ${fmt(-k, digits)}` : ` + ${fmt(k, digits)}`;
}

export function formula(
  name: string,
  html: string,
  quantities: string,
): FormulaEntry {
  return { name, html, quantities };
}

export function range(
  key: string,
  label: string,
  min: number,
  max: number,
  value: number,
  step = 1,
): RangeParam {
  return {
    key,
    type: "range",
    label,
    min,
    max,
    value,
    step,
    unit: "",
    digits: step < 1 ? 2 : 0,
  };
}

type GoalSpec = [text: string, check: (values: LabValues) => boolean];
export function goals(
  first: GoalSpec,
  second: GoalSpec,
  third: GoalSpec,
): LabGoal[] {
  return [first, second, third].map(([text, check], index) => ({
    id: `ziel-${index + 1}`,
    text,
    check,
  }));
}

type MakeTask = ExerciseGenerator["make"];
export function exercises(
  first: MakeTask,
  second: MakeTask,
): ExerciseGenerator[] {
  return [
    { id: "grundidee", make: first },
    { id: "vertiefung", make: second },
  ];
}

export function practice(
  level: DifficultyLevel,
  direct: string,
  transfer: string,
  fields: AnswerField[],
  hint: string,
  substitution: string,
  result: string,
): ExerciseTask {
  return {
    prompt: level === 1 ? direct : transfer,
    given: [],
    ...(level === 1 ? { formulaHint: hint } : {}),
    feedbackHint: hint,
    fields,
    steps: [substitution, `<strong>${result}</strong>`],
  };
}

export function lesson(
  id: string,
  title: string,
  subtitle: string,
  whyItMatters: string,
  explanation: string,
  workedExample: string,
  takeaway: string,
  formulas: FormulaEntry[],
  quiz: QuizQuestion,
  lab: LabDefinition,
  generators: ExerciseGenerator[],
): LessonDraft {
  return {
    id,
    title,
    subtitle,
    whyItMatters,
    formulas,
    quiz,
    lab,
    exercises: generators,
    explanationHtml: `<p>${explanation}</p><div class="example"><strong>Beispiel</strong><p>${workedExample}</p></div><div class="merke"><strong>Merke</strong><p>${takeaway}</p></div>`,
    celebrationMessage:
      "Du hast die Laboraufträge und beide Aufgabenstufen geschafft.",
  };
}
