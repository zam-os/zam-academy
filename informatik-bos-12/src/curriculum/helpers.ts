import type {
  ChoiceField,
  ConceptDiagram,
  ExerciseGenerator,
  ExerciseTask,
  LabDefinition,
  Lesson,
  ModuleCode,
  NumberField,
  Path,
  TextField,
  Track,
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

export function numberField(
  label: string,
  answer: number,
  unit = "",
  digits = 0,
  opts?: Partial<Pick<NumberField, "tolerance" | "absTolerance" | "slips">>,
): NumberField {
  return { kind: "number", label, answer, unit, digits, ...opts };
}

export function textField(
  label: string,
  answers: string[],
  placeholder = "Antwort",
  opts?: Partial<Pick<TextField, "caseSensitive" | "slips">>,
): TextField {
  return { kind: "text", label, answers, placeholder, ...opts };
}

export interface ChoiceCase {
  prompt: string;
  answer: string;
  others: [string, string];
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
      const prompt = (item: ChoiceCase) =>
        esc(level === 1 ? `${item.prompt} Wähle die passende Lösung.` : item.prompt);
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

/** Builds clean HTML explanation paragraphs, worked example, and key rule. */
export function explain(paragraphs: string[], exampleHtml: string, ruleHtml: string): string {
  return (
    paragraphs.map((p) => `<p>${p}</p>`).join("\n") +
    `\n<div class="example"><strong>Beispiel:</strong> ${exampleHtml}</div>` +
    `\n<div class="merke"><strong>Merke:</strong> ${ruleHtml}</div>`
  );
}

export interface LessonInput {
  id: string;
  tracks: Track[];
  lbByPath: Partial<Record<Path, ModuleCode>>;
  lehrplan: string;
  title: string;
  subtitle: string;
  why: string;
  html: string;
  conceptDiagram: ConceptDiagram;
  rule: string;
  terms: Array<[string, string, string]>;
  quiz: [string, string, string, string, string];
  lab: LabDefinition;
  exercises: ExerciseGenerator[];
}

export function buildLesson(
  stageId: string,
  module: ModuleCode,
  stepNumber: number,
  input: LessonInput,
): Lesson {
  return {
    id: input.id,
    stageId,
    stepNumber,
    title: input.title,
    subtitle: input.subtitle,
    module,
    lbByPath: input.lbByPath,
    lehrplan: input.lehrplan,
    tracks: input.tracks,
    whyItMatters: input.why,
    explanationHtml: input.html,
    conceptDiagram: input.conceptDiagram,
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
    celebrationMessage: `Du kannst „${input.title}“ jetzt sicher an Beispielen anwenden und bewerten.`,
  };
}
