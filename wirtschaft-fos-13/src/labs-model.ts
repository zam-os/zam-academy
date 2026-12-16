export type LabValues = Record<string, number>;
export interface LabControl {
  id: string;
  label: string;
  start: number;
  min: number;
  max: number;
  step: number;
  unit: string;
}
export interface LabGoal {
  id: string;
  label: string;
}
export interface LabEvaluation {
  svg: string;
  rows: Array<[string, string]>;
  note: string;
  reached: string[];
}
export interface Lab {
  title: string;
  description: string;
  controls: LabControl[];
  goals: [LabGoal, LabGoal, LabGoal];
  evaluate: (n: (id: string) => number) => LabEvaluation;
}
export const control = (
  id: string,
  label: string,
  start: number,
  min: number,
  max: number,
  step: number,
  unit = "",
): LabControl => ({ id, label, start, min, max, step, unit });
export const goals = (
  a: [string, string],
  b: [string, string],
  c: [string, string],
): [LabGoal, LabGoal, LabGoal] => [
  { id: a[0], label: a[1] },
  { id: b[0], label: b[1] },
  { id: c[0], label: c[1] },
];
/** Goal ids whose condition holds. */
export const hit = (conditions: Record<string, boolean>): string[] =>
  Object.keys(conditions).filter((k) => conditions[k]);
/** `steps + 1` evenly spaced sample points of a function. */
export const sample = (from: number, to: number, f: (x: number) => number, steps = 40): Array<[number, number]> =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const x = from + ((to - from) * i) / steps;
    return [x, f(x)];
  });
