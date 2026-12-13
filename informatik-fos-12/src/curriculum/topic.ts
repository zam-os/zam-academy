import { cc, cases, explain, type LessonInput } from "./helpers";
import { explorer, type Trial } from "../lab/explorer";
import type { ExerciseGenerator, LabDefinition } from "../model/types";

export type Topic = Omit<LessonInput, "lehrplan">;

/** A choice task: prompt, right answer, two plausible wrong answers, explanation, hint. */
export type Exercise = [prompt: string, answer: string, wrong1: string, wrong2: string, explanation: string, hint: string];

/**
 * A workshop station: its goal, three settings, what follows from each, the
 * index of the setting that reaches the goal, and a drawing per setting (an
 * SVG fragment in a 520 × 250 box).
 */
export interface Station {
  goal: string;
  options: [string, string, string];
  outcomes: [string, string, string];
  success: 0 | 1 | 2;
  draw: (choice: number) => string;
}

/**
 * One lesson in the compact form: explanation, example, rule, terms, a quick
 * check, a workshop (three stations or a lab of its own) and tasks.
 * `guided` and `transfer` hold at least two cases per task; Level 1 draws
 * guided cases, Level 2 transfer cases. `numeric` adds generated calculation
 * tasks.
 */
export function topic(input: {
  id: string;
  title: string;
  subtitle: string;
  why: string;
  paragraphs: string[];
  example: string;
  rule: string;
  terms: [string, string][];
  quiz: Topic["quiz"];
  guided: Exercise[];
  transfer: Exercise[];
  numeric?: ExerciseGenerator[];
  workshop: string;
  intro?: string;
} & ({ lab: LabDefinition } | { stations: [Station, Station, Station] })): Topic {
  const convert = ([prompt, answer, wrong1, wrong2, explanation, hint]: Exercise) =>
    cc(prompt, answer, [wrong1, wrong2], explanation, hint);
  const guided = input.guided.map(convert);
  const transfer = input.transfer.map(convert);
  const id = `fi12-${input.id}`;
  const lab = "lab" in input ? input.lab : stationLab(id, input.workshop, input.stations, input.intro);
  return {
    id,
    title: input.title,
    subtitle: input.subtitle,
    why: input.why,
    html: explain(input.paragraphs, input.example, input.rule),
    rule: input.rule,
    terms: input.terms.map(([name, definition]) => [name, definition, ""]),
    quiz: input.quiz,
    lab,
    exercises: [
      cases("verstehen", guided.filter((_, i) => i % 2 === 0), transfer.filter((_, i) => i % 2 === 0)),
      cases("anwenden", guided.filter((_, i) => i % 2 === 1), transfer.filter((_, i) => i % 2 === 1)),
      ...(input.numeric ?? []),
    ],
  };
}

function stationLab(id: string, title: string, stations: [Station, Station, Station], intro?: string): LabDefinition {
  const trial = (station: Station): Trial => ({
    goal: station.goal,
    options: station.options,
    start: station.success === 0 ? 1 : 0,
    success: station.success,
    shuffleOptions: false,
    scene: (value) => ({
      input: ["Auftrag", station.goal],
      process: ["Einstellung", station.options[value]],
      output: ["Ergebnis", station.outcomes[value]],
      summary: station.outcomes[value],
      drawing: station.draw(value),
    }),
  });
  return explorer(id, title, "Einstellung", [trial(stations[0]), trial(stations[1]), trial(stations[2])], intro);
}
