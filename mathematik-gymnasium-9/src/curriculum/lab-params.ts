import type { LabParam } from "../model/types";

/** A slider; `digits` follows the step unless given. */
export const range = (
  key: string,
  label: string,
  min: number,
  max: number,
  value: number,
  step = 1,
  unit = "",
  digits = step < 1 ? (step < 0.1 ? 2 : 1) : 0,
): LabParam => ({
  type: "range",
  key,
  label,
  min,
  max,
  value,
  step,
  unit,
  digits,
});

export const choice = (
  key: string,
  label: string,
  value: number,
  options: Array<{ value: number; label: string }>,
): LabParam => ({
  type: "choice",
  key,
  label,
  value,
  options,
});

export const stateParam = (
  key: string,
  value: number,
  resetOnChange = true,
): LabParam => ({
  type: "state",
  key,
  value,
  resetOnChange,
});
