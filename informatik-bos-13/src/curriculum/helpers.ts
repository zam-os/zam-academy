import type {
  ChoiceField,
  DifficultyLevel,
  NumberField,
  ExerciseGenerator,
  ExerciseTask,
  LabDefinition,
  Lesson,
  ModuleCode,
} from "../model/types";
import { esc } from "../exercises/format";
import type { Rng } from "../exercises/rng";

export function choiceField(
  rng: Rng,
  label: string,
  answer: string,
  others: string[],
): ChoiceField {
  const options = rng.shuffle([...new Set([answer, ...others])]);
  return { kind: "choice", label, options, correctIndex: options.indexOf(answer) };
}

export interface ChoiceCase {
  prompt: string;
  answer: string;
  others: string[];
  why: string;
  hint: string;
}

/** A choice case in one line: prompt, answer, two plausible wrong answers, why, hint. */
export function cc(
  prompt: string,
  answer: string,
  others: [string, string],
  why: string,
  hint: string,
): ChoiceCase {
  return { prompt, answer, others, why, hint };
}

/**
 * Level 1 draws a guided case and shows its hint as the scaffold; Level 2
 * draws a transfer case, so the level changes the task, not only the wording.
 */
export function cases(id: string, guided: ChoiceCase[], transfer: ChoiceCase[]): ExerciseGenerator {
  return {
    id,
    make(rng, level, previousPrompt): ExerciseTask {
      const pool = level === 1 ? guided : transfer;
      const prompt = (item: ChoiceCase) => esc(
        level === 1 ? `${item.prompt} Wähle die passende Antwort.` : item.prompt,
      );
      const alternatives = pool.filter((item) => prompt(item) !== previousPrompt);
      const item = rng.pick(alternatives.length ? alternatives : pool);
      return {
        prompt: prompt(item),
        given: [],
        formulaHint: esc(item.hint),
        fields: [choiceField(rng, "Deine Entscheidung", item.answer, item.others)],
        steps: [esc(item.hint), esc(item.why), `<strong>${esc(item.answer)}</strong>`],
      };
    },
  };
}

export interface LessonInput {
  id: string;
  lehrplan: string;
  title: string;
  subtitle: string;
  why: string;
  /** Explanation with a worked `<div class="example">` and the `<div class="merke">` rule. */
  html: string;
  /** The key rule for the Fachbegriffe view, as HTML. */
  rule: string;
  /** Key terms for the Fachbegriffe view: name, HTML, what the parts mean. */
  terms: Array<[string, string, string]>;
  /** Question, right answer, two plausible wrong answers, explanation of the right one. */
  quiz: [string, string, string, string, string];
  lab: LabDefinition;
  exercises: ExerciseGenerator[];
}

export function lesson(
  stageId: string,
  module: ModuleCode,
  stepNumber: number,
  tracks: string[],
  input: LessonInput,
): Lesson {
  return {
    id: input.id,
    stageId,
    stepNumber,
    tracks,
    title: input.title,
    subtitle: input.subtitle,
    module,
    lehrplan: input.lehrplan,
    whyItMatters: input.why,
    explanationHtml: input.html,
    formulas: [
      { name: "Merksatz", html: input.rule, quantities: "" },
      ...input.terms.map(([name, html, quantities]) => ({ name, html, quantities })),
    ],
    quiz: {
      question: input.quiz[0],
      options: [input.quiz[1], input.quiz[2], input.quiz[3]],
      correctIndex: 0,
      explanation: input.quiz[4],
    },
    lab: input.lab,
    exercises: input.exercises,
    requiredCorrect: input.exercises.length,
    celebrationMessage: `Du kannst „${input.title}“ jetzt an Beispielen erklären und anwenden.`,
  };
}

/** Explanation paragraphs, a worked example and the key rule in the HTML shell's form. */
export function explain(paragraphs: string[], example: string, rule: string): string {
  return (
    paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("") +
    `<div class="example"><strong>Beispiel</strong>${example}</div>` +
    `<div class="merke"><strong>Merke</strong><p>${rule}</p></div>`
  );
}

/** A number field with tolerance and typical wrong results. */
export function numberField(
  label: string,
  answer: number,
  unit = "",
  digits = 0,
  slips: Array<{ value: number; hint: string }> = [],
  absTolerance?: number,
): NumberField {
  return { kind: "number", label, answer, unit, digits, slips: slips.filter((slip) => Math.abs(slip.value - answer) > 1e-9), ...(absTolerance === undefined ? {} : { absTolerance }) };
}

/**
 * A calculation task generator. Level 1 shows the values and a hint;
 * Level 2 asks for the same model in a new situation.
 */
export function numeric(
  id: string,
  make: (rng: Rng, level: DifficultyLevel) => ExerciseTask,
): ExerciseGenerator {
  return { id, make: (rng, level) => make(rng, level) };
}
