import { createRng, seedFrom } from "../exercises/rng";
import type { LabDefinition, LabValues } from "../model/types";
import { arrow, open, rect, text } from "./svg";

export interface Scene {
  input: [string, ...string[]];
  process: [string, ...string[]];
  output: [string, ...string[]];
  summary: string;
  drawing?: string;
}

export type Trial = {
  goal: string;
  options: string[];
  start: number;
  success: number;
  shuffleOptions?: boolean;
  scene: (value: number, values: LabValues) => Scene;
};

/**
 * A workshop with three stations. Each station sets one task; the learner
 * picks one of three settings and sees what follows from it in a drawing.
 * A station's goal is reached when its correct setting is chosen.
 */
export function explorer(
  kind: string, title: string, control: string, trials: [Trial, Trial, Trial],
  intro = "Wähle einen Auftrag, verändere die Einstellung und vergleiche, was daraus folgt.",
): LabDefinition {
  const keys = ["first", "second", "third"];
  const options = trials.map((entry, index) => {
    const choices = entry.options.map((label, value) => ({ label, value }));
    return entry.shuffleOptions
      ? createRng(seedFrom(`${kind}:${keys[index]}`)).shuffle(choices)
      : choices;
  });
  const view = (values: LabValues) => trials[values.trial].scene(values[keys[values.trial]], values);
  return {
    kind, title,
    intro,
    params: [
      { type: "choice", key: "trial", label: "Auftrag", value: 0, options: trials.map((trial, value) => ({ value, label: trial.goal })) },
      ...trials.map((trial, index) => ({
        type: "choice" as const, key: keys[index], label: control, value: trial.start,
        options: options[index],
        showIf: (values: LabValues) => values.trial === index,
      })),
    ],
    readouts: [{ key: "result", label: "Beobachtung", emphasis: true, compute: (values) => view(values).summary }],
    goals: trials.map((trial, index) => ({
      id: keys[index], text: trial.goal, check: (values) => values[keys[index]] === trial.success,
    })),
    witnesses: Object.fromEntries(trials.map((trial, trialIndex) => [
      keys[trialIndex],
      { trial: trialIndex, ...Object.fromEntries(trials.map((entry, index) => [
        keys[index], trialIndex === index ? trial.success : entry.start,
      ])) },
    ])),
    view: {
      render(values) {
        const { input, process, output, summary, drawing } = view(values);
        const cards = [input, process, output];
        const node = ([title, ...lines]: Scene["input"], index: number) => {
          const y = 20 + index * 102;
          const tones = ["lab-fill-a", "lab-fill-c", "lab-fill-ok"];
          return rect(18, y, 484, 82, tones[index], 'rx="10"') +
            text(32, y + 22, title, "lab-text-small") +
            (drawing ? [] : lines.flatMap(wrapSvgText))
              .map((line, row) => text(32, y + 43 + row * 15, line, "lab-text-small")).join("");
        };
        const label = `${cards.flat().join(". ")}. ${summary}`;
        if (drawing) return open(label, 250) + drawing + "</svg>";
        return open(label) + arrow(260, 103, 260, 120, "lab-axis")
          + arrow(260, 205, 260, 222, "lab-axis") + cards.map(node).join("") + "</svg>";
      },
    },
  };
}

/** A local simulation with a small set of explicit, independently explained outcomes. */
export function trial(
  goal: string, options: string[], input: string, process: string, outcomes: string[], success: number,
): Trial {
  return {
    goal, options, start: 0, success, shuffleOptions: true,
    scene: (value) => ({
      input: ["Eingabe", input],
      process: ["Modell", process, options[value]],
      output: ["Ergebnis", outcomes[value]],
      summary: outcomes[value],
    }),
  };
}

/** Split long readouts before placing them inside the fixed-width drawing. */
function wrapSvgText(line: string): string[] {
  const words = line.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if (current.length + word.length > 58 && current) {
      lines.push(current);
      current = word;
    } else {
      current = current ? `${current} ${word}` : word;
    }
  }
  return [...lines, current];
}
