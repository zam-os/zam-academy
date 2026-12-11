import { cc, cases, explain, type LessonInput } from "./helpers";
import { explorer, trial, type Trial } from "../lab/explorer";
import { chain, type Diagram } from "../lab/diagrams";
import { modelDrawing } from "../lab/models";
import type { LabDefinition } from "../model/types";

export type Topic = Omit<LessonInput, "lehrplan">;

type Exercise = [prompt: string, answer: string, wrong1: string, wrong2: string, explanation: string, hint: string];
type Experiment = [goal: string, control: [string, string, string], outcome: [string, string, string]];

export function topic(input: {
  id: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  example: string;
  rule: string;
  terms: [string, string][];
  quiz: Topic["quiz"];
  guided: [Exercise, Exercise];
  transfer: [Exercise, Exercise];
} & ({ lab: LabDefinition } | { diagram: Diagram; experiments: [Experiment, Experiment, Experiment] })): Topic {
  const convert = ([prompt, answer, wrong1, wrong2, explanation, hint]: Exercise) =>
    cc(prompt, answer, [wrong1, wrong2], explanation, hint);
  const guided = input.guided.map(convert);
  const transfer = input.transfer.map(convert);
  const lab = "lab" in input ? input.lab : topicLab(input.id, input.title, input.diagram, input.experiments);
  return {
    id: `inf12-${input.id}`,
    title: input.title,
    subtitle: input.subtitle,
    why: input.subtitle,
    html: explain(input.paragraphs, input.example, input.rule),
    rule: input.rule,
    terms: input.terms.map(([name, definition]) => [name, definition, ""]),
    quiz: input.quiz,
    lab,
    exercises: [
      cases("trace", [guided[0]], [transfer[0]]),
      cases("justify", [guided[1]], [transfer[1]]),
    ],
  };
}


function topicLab(
  id: string, title: string, diagram: Diagram, experiments: [Experiment, Experiment, Experiment],
): LabDefinition {
  const experiment = ([goal, controls, outcomes]: Experiment, index: number): Trial => {
    const entry = trial(goal, controls, "", "", outcomes, 2);
    return {
      ...entry,
      scene(value) {
        return {
          drawing: modelDrawing(id, index, value) ?? chain(diagram, controls[value]),
          summary: outcomes[value],
          input: ["Auftrag", goal],
          process: ["Einstellung", controls[value]],
          output: ["Beobachtung", outcomes[value]],
        };
      },
    };
  };
  return explorer(id, title, "Einstellung", [
    experiment(experiments[0], 0), experiment(experiments[1], 1), experiment(experiments[2], 2),
  ]);
}
