import type { ChoiceParam, LabGoal, LabReadout, RangeParam, StateParam } from "../model/types";

/** Small builders for lab definitions, shared by every lab file. */

export const choice = (key: string, label: string, labels: readonly string[], value = 0): ChoiceParam => ({
  type: "choice",
  key,
  label,
  options: labels.map((entry, index) => ({ value: index, label: entry })),
  value,
});

export const range = (
  key: string,
  label: string,
  min: number,
  max: number,
  value: number,
  step = 1,
  unit = "",
): RangeParam => ({
  type: "range",
  key,
  label,
  min,
  max,
  value,
  step,
  unit,
  digits: step < 1 ? (step < 0.1 ? 2 : 1) : 0,
});

export const state = (key: string, value = 0, resetOnChange = true): StateParam => ({
  type: "state",
  key,
  value,
  resetOnChange,
});

export const read = (
  key: string,
  label: string,
  compute: LabReadout["compute"],
  unit = "",
  digits = 2,
): LabReadout => ({ key, label, compute, unit, digits, emphasis: true });

export const goal = (id: string, text: string, check: LabGoal["check"]): LabGoal => ({ id, text, check });

export const near = (a: number, b: number, eps = 1e-6) => Math.abs(a - b) < eps;
