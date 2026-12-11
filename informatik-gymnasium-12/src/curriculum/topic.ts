import { cc, cases, explain, type LessonInput } from "./helpers";
import { explorer, trial, type Trial } from "../lab/explorer";
import { chain, type Diagram } from "../lab/diagrams";
import { modelDrawing, registerDrawing, registerTrace } from "../lab/models";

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
  diagram: Diagram;
  experiments: [Experiment, Experiment, Experiment];
  guided: [Exercise, Exercise];
  transfer: [Exercise, Exercise];
}): Topic {
  const convert = ([prompt, answer, wrong1, wrong2, explanation, hint]: Exercise) =>
    cc(prompt, answer, [wrong1, wrong2], explanation, hint);
  const guided = input.guided.map(convert);
  const transfer = input.transfer.map(convert);
  const register = input.id === "register" ? registerTrace(3, 1) : undefined;
  const experiment = ([goal, controls, outcomes]: Experiment, index: number): Trial => {
    const entry = trial(goal, controls, input.subtitle, "Änderung", outcomes, 2);
    return {
      ...entry,
      scene(value, values) {
        const scene = entry.scene(value, values);
        const frame = register && index === 1 ? register[values.cycle - 1] : undefined;
        const status = frame ? `Befehl ${frame.instruction}, Akkumulator ${frame.accumulator}, Status Z ${+frame.zero}, nächste Adresse ${frame.next}.` : "";
        const drawing = register && frame ? registerDrawing(register, values.cycle - 1)
          : modelDrawing(input.id, index, value) ?? chain(input.diagram, controls[value]);
        return {
          ...scene,
          drawing,
          summary: [scene.summary, status].filter(Boolean).join(" "),
          input: ["Auftrag", goal],
          process: ["Einstellung", controls[value]],
          output: ["Beobachtung", outcomes[value]],
        };
      },
    };
  };
  const lab = explorer(input.id, input.title, "Einstellung", [
    experiment(input.experiments[0], 0), experiment(input.experiments[1], 1),
    experiment(input.experiments[2], 2),
  ]);
  if (register) {
    lab.params.push({
      type: "range", key: "cycle", label: "Schritt im Countdown (Speicherwerte 3 und 1)",
      min: 1, max: register.length, step: 1, value: 1, unit: "",
      showIf: (values) => values.trial === 1,
    });
    for (const witness of Object.values(lab.witnesses ?? {})) witness.cycle = 1;
  }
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
