import type { LabDefinition, LabValues } from "../model/types";
import { arrow, open, rect, text } from "./svg";

type Axis = [name: string, ...labels: string[]];
type Goal = [task: string, ...values: number[]];
export type Frame = [summary: string, drawing: string];

export function lab(
  title: string,
  axes: Axis[],
  goals: [Goal, Goal, Goal],
  run: (...indexes: number[]) => Frame,
): LabDefinition {
  const keys = axes.map((_, i) => "p" + i);
  const scene = (v: LabValues) => run(...keys.map((k) => v[k]));
  return {
    title,
    kind: title,
    intro:
      "Ändere die Einstellungen. Vergleiche deine Vorhersage mit der Beobachtung und löse die drei Aufträge.",
    params: axes.map(([label, ...labels], i) => ({
      type: "choice",
      key: keys[i],
      label,
      value: 0,
      options: labels.map((label, value) => ({ label, value })),
    })),
    goals: goals.map(([text, ...settings], i) => ({
      id: "g" + i,
      text,
      check: (v) => keys.every((key, j) => v[key] === settings[j]),
    })),
    witnesses: Object.fromEntries(
      goals.map(([, ...settings], i) => [
        "g" + i,
        Object.fromEntries(keys.map((key, j) => [key, settings[j]])),
      ]),
    ),
    readouts: [{ key: "result", label: "Beobachtung", emphasis: true, compute: (v) => scene(v)[0] }],
    view: {
      render(v) {
        const [summary, drawing] = scene(v);
        return open(summary, 212) + drawing + "</svg>";
      },
    },
  };
}

export const label = (x: number, y: number, value: string) => text(x, y, value, "lab-text", "middle");
export const fmt = (n: number) => Number(n.toFixed(3)).toLocaleString("de-DE").replace("-", "−");

export function strip(values: string[], y: number, active = -1) {
  const width = 480 / values.length;
  return values
    .map(
      (value, i) =>
        rect(22 + i * width, y, width - 4, 38, i === active ? "lab-fill-ok" : "lab-fill-a", 'rx="6"') +
        label(20 + (i + 0.5) * width, y + 24, value),
    )
    .join("");
}

export function flow(heading: string, steps: string[], result: string, active = 2) {
  return (
    label(260, 34, heading) +
    steps
      .map((step, i) => {
        const x = 12 + i * 174;
        return (
          rect(
            x,
            77,
            145,
            54,
            i === active ? "lab-fill-ok" : i === 1 ? "lab-fill-c" : "lab-fill-a",
            'rx="13"',
          ) +
          label(x + 72, 109, step) +
          (i < 2 ? arrow(x + 4 + 145, 104, x + 169, 104, "lab-axis") : "")
        );
      })
      .join("") +
    label(260, 175, result)
  );
}
