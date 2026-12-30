import { reduce } from "../fraction-models";
import type {
  ExerciseTask,
  LabDefinition,
  Lesson,
  NumberField,
  Stage,
} from "../model/types";
import { transfer } from "./bonus";
import type { Rng } from "../exercises/rng";
import { numberField } from "./helpers";

/** The common Mittelschule curriculum; numbered sections belong to their learning area. */
const TOPICS = [
  "",
  "Bruchzahlen",
  "Rationale Zahlen",
  "Geometrische Figuren, Körper und Lagebeziehungen",
  "Flächeninhalt – Oberflächeninhalt von Quadern",
  "Rauminhalt – Quader",
  "Daten",
  "Gleichungen und Formeln",
];
const SECTIONS: Record<string, string> = {
  "1.1": "Erweiterung des Zahlbereichs auf Bruchzahlen",
  "1.2": "Rechnen mit Bruchzahlen",
  "2.1": "Erweiterung des Zahlbereichs auf rationale Zahlen",
  "2.2": "Grundrechenarten im Bereich der rationalen Zahlen",
};

export const range = (
  key: string,
  label: string,
  min: number,
  max: number,
  value: number,
  step = 1,
  unit = "",
) => ({
  type: "range" as const,
  key,
  label,
  min,
  max,
  value,
  step,
  unit,
  digits: step < 1 ? 2 : 0,
});
export const choice = (key: string, label: string, labels: string[], value = 0) => ({
  type: "choice" as const,
  key,
  label,
  value,
  options: labels.map((label, value) => ({ value, label })),
});
export const output = (
  key: string,
  label: string,
  compute: (v: Record<string, number>) => number | string,
  unit = "",
  digits = 2,
) => ({ key, label, compute, unit, digits });

/** A lesson of Lernbereich `stage`; `section` names the part of Lernbereich 1. */
export function makeLesson(
  stage: number,
  step: number,
  section: number | null,
  content: Omit<
    Lesson,
    | "stageId"
    | "stepNumber"
    | "lehrplan"
    | "requiredCorrect"
    | "celebrationMessage"
    | "exercises"
  > & { exercises: { id: string; guided: (rng: Rng) => ExerciseTask }[] },
): Lesson {
  return {
    ...content,
    exercises: content.exercises.map(({ id, guided }, index) => ({
      id,
      make: (rng, level) =>
        level === 1 ? guided(rng) : transfer(content.lab.kind, index, rng),
    })),
    stageId: `stage-${stage}`,
    stepNumber: step,
    lehrplan: section
      ? `M6 LB ${stage}.${section}: ${SECTIONS[`${stage}.${section}`]}`
      : `M6 LB ${stage}: ${TOPICS[stage]}`,
    requiredCorrect: 3,
    celebrationMessage: "Du hast die Werkstatt und alle Aufgaben mit Tipp geschafft.",
  };
}

export function makeStage(
  number: number,
  subtitle: string,
  accent: string,
  icon: string,
  lessons: Lesson[],
): Stage {
  return {
    id: `stage-${number}`,
    stageNumber: number,
    title: TOPICS[number],
    subtitle,
    accent,
    icon,
    badgeTitle: TOPICS[number],
    lehrplanLabel: `M6 LB ${number}: ${TOPICS[number]}`,
    lessons: lessons.map((lesson, index) => ({
      ...lesson,
      stageId: `stage-${number}`,
      stepNumber: index + 1,
      title: lesson.title.replace(/^\d+\.\d+ /, `${number}.${index + 1} `),
    })),
  };
}

export function lab(
  kind: LabDefinition["kind"],
  title: string,
  intro: string,
  params: LabDefinition["params"],
  readouts: LabDefinition["readouts"],
  goals: LabDefinition["goals"],
): LabDefinition {
  return { kind, title: `Labor: ${title}`, intro, params, readouts, goals };
}

/** Shared task envelope; each generator supplies its own model and reasoning. */
export function task(
  prompt: string,
  fields: ExerciseTask["fields"],
  hint: string,
  reasoning: string,
  result: string,
  meta: ExerciseTask["meta"] = {},
): ExerciseTask {
  return {
    prompt,
    given: [],
    fields,
    feedbackHint: hint,
    formulaHint: hint,
    steps: [reasoning, `<strong>${result}</strong>`],
    meta,
  };
}

/**
 * Numerator and denominator as two whole-number fields, so a task can insist
 * on the fully reduced form. An unreduced result gets its own hint.
 */
export function fractionFields(n: number, d: number, prefix = ""): NumberField[] {
  const [z, m] = reduce(n, d);
  // A whole number needs no denominator of 1.
  if (m === 1) return [numberField(`${prefix}Ergebnis =`, z, "", 0)];
  const hint = "Der Wert stimmt vielleicht schon, aber kürze noch vollständig.";
  return [
    numberField(`${prefix}Zähler =`, z, "", 0, {
      slips: Math.abs(n) !== Math.abs(z) ? [{ value: n, hint }] : [],
    }),
    numberField(`${prefix}Nenner =`, m, "", 0, {
      slips: Math.abs(d) !== m ? [{ value: Math.abs(d), hint }] : [],
    }),
  ];
}
