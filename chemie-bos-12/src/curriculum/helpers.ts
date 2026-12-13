import type {
  ChoiceField,
  ExerciseGenerator,
  ExerciseTask,
  LabDefinition,
  Lesson,
  LessonDiagram,
  NumberField,
  Track,
} from "../model/types";
import { TRACKS, TRACK_LABELS } from "../model/types";
import { toleranceOf } from "../exercises/checker";
import { MINUS } from "../exercises/format";
import type { Rng } from "../exercises/rng";

/** An integer with the real minus sign, without thousands separator: "−25", "196". */
export function signed(value: number): string {
  return String(value).replace("-", MINUS);
}

export function numberField(label: string, answer: number, unit = "", digits = 0): NumberField {
  return { kind: "number", label, answer, unit, digits };
}

/**
 * Adds targeted hints for typical wrong results. A slip that lands within 5 %
 * of the answer or collides with an earlier slip for this task is dropped.
 */
export function withSlips(field: NumberField, ...slips: Array<[number, string]>): NumberField {
  const kept: Array<{ value: number; hint: string }> = [];
  for (const [value, hint] of slips) {
    if (
      Math.abs(value - field.answer) <=
      Math.max(0.05 * Math.abs(field.answer), 10 ** -field.digits / 2)
    ) {
      continue;
    }
    const collides = kept.some(
      (earlier) =>
        Math.abs(value - earlier.value) <=
        Math.max(
          toleranceOf({ ...field, answer: earlier.value }),
          toleranceOf({ ...field, answer: value }),
        ),
    );
    if (!collides) kept.push({ value, hint });
  }
  return kept.length ? { ...field, slips: kept } : field;
}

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
    make(rng, level): ExerciseTask {
      const item = rng.pick(level === 1 ? guided : transfer);
      return {
        prompt: level === 1 ? `${item.prompt} Wähle die fachlich passende Aussage.` : item.prompt,
        given: [],
        formulaHint: item.hint,
        fields: [choiceField(rng, "Deine Entscheidung", item.answer, item.others)],
        steps: [item.hint, item.why, `<strong>${item.answer}</strong>`],
      };
    },
  };
}

interface LessonInput {
  id: string;
  title: string;
  subtitle: string;
  bindings: Partial<Record<Track, number>>;
  why: string;
  html: string;
  diagram: LessonDiagram;
  rule: string;
  /** Key terms or formulas for the Formelsammlung: name, HTML, what the letters mean. */
  terms?: Array<[string, string, string]>;
  lehrplan?: string;
  /** [question, correctOption, wrong1, wrong2, explanation] */
  quiz: [string, string, string, string, string];
  lab: LabDefinition;
  exercises: ExerciseGenerator[];
}

/** Titles of the Lernbereiche per Ausbildungsrichtung (LehrplanPLUS, Chemie 12 BOS). */
export const LB_TITLES: Record<Track, Record<number, string>> = {
  T: {
    1: "Wie Chemiker denken und arbeiten",
    2: "Aufbau des Periodensystems",
    3: "Salze und Ionenbindung",
    4: "Molekulare Stoffe und Elektronenpaarbindung",
    5: "Säure-Base-Reaktionen",
    6: "Funktionelle Gruppen und Reaktionsmechanismen der organischen Chemie",
  },
  ABU: {
    1: "Wie Chemiker denken und arbeiten",
    2: "Aufbau des Periodensystems",
    3: "Salze und Ionenbindung",
    4: "Molekulare Stoffe und Elektronenpaarbindung",
    5: "Säure-Base-Reaktionen",
    6: "Funktionelle Gruppen und Reaktionsmechanismen der organischen Chemie",
    7: "Reaktionsgeschwindigkeit und chemisches Gleichgewicht",
  },
  GH: {
    1: "Wie Chemiker denken und arbeiten",
    2: "Aufbau des Periodensystems",
    3: "Salze und Ionenbindung",
    4: "Molekulare Stoffe und Elektronenpaarbindung",
    5: "Säure-Base-Reaktionen",
    6: "Grundlagen der organischen Chemie",
  },
};

/**
 * "C12 LB 5 (T, ABU, GH): Säure-Base-Reaktionen" when the Lernbereiche
 * share a title, otherwise each part names its own title.
 */
export function lehrplanLabel(bindings: Partial<Record<Track, number>>): string {
  const tracks = TRACKS.filter((track) => bindings[track] !== undefined);
  const groups: Array<{ lb: number; tracks: Track[]; title: string }> = [];
  for (const track of tracks) {
    const lb = bindings[track]!;
    const title = LB_TITLES[track][lb];
    const group = groups.find((g) => g.lb === lb && g.title === title);
    if (group) group.tracks.push(track);
    else groups.push({ lb, tracks: [track], title });
  }
  const part = (g: (typeof groups)[number]) => `LB ${g.lb} (${g.tracks.map((t) => TRACK_LABELS[t]).join(", ")})`;
  const sameTitle = groups.every((g) => g.title === groups[0].title);
  return sameTitle
    ? `C12 ${groups.map(part).join(" · ")}: ${groups[0].title}`
    : `C12 ${groups.map((g) => `${part(g)}: ${g.title}`).join(" · ")}`;
}

export function lesson(stageId: string, stepNumber: number, input: LessonInput): Lesson {
  const tracks = TRACKS.filter((track) => input.bindings[track] !== undefined);
  const defaultLehrplan = lehrplanLabel(input.bindings);
  return {
    id: input.id,
    stageId,
    stepNumber,
    title: input.title,
    subtitle: input.subtitle,
    tracks,
    bindings: input.bindings,
    lehrplan: input.lehrplan ?? defaultLehrplan,
    whyItMatters: input.why,
    explanationHtml: input.html,
    diagram: input.diagram,
    formulas: [
      { name: "Merksatz / Modell", html: input.rule, quantities: "" },
      ...(input.terms ?? []).map(([name, html, quantities]) => ({ name, html, quantities })),
    ],
    quiz: {
      question: input.quiz[0],
      options: [input.quiz[1], input.quiz[2], input.quiz[3]],
      correctIndex: 0,
      explanation: input.quiz[4],
    },
    lab: input.lab,
    exercises: input.exercises,
    requiredCorrect: 3,
    celebrationMessage: `Du kannst ${input.title} jetzt an Beispielen erklären.`,
  };
}
