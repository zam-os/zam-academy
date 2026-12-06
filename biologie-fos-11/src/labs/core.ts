/**
 * Shared frame for interactive SVG labs: pure state + pure draw/readout/goals
 * so every lab can be driven both in the DOM and deterministically in Vitest.
 */

export type LabValue = number | string;
export type LabState = Record<string, LabValue>;

export interface LabGoal {
  text: string;
  met: boolean;
}

export type LabControl =
  | {
      type: "range";
      key: string;
      label: string;
      min: number;
      max: number;
      step: number;
      format: (value: number) => string;
    }
  | {
      type: "choice";
      key: string;
      label: string;
      options: Array<{ value: string; label: string }>;
    };

export interface LabDef {
  title: string;
  prompt: string;
  init: () => LabState;
  controls: (state: LabState) => LabControl[];
  goals: (state: LabState) => LabGoal[];
  draw: (state: LabState) => string;
  readout: (state: LabState) => string;
}

export function applyControl(state: LabState, key: string, value: LabValue): void {
  state[key] = value;
}

/** German number format with decimal comma and real minus sign (U+2212). */
export const fmtDe = (value: number, digits = 0): string => {
  const rounded = Number(value.toFixed(digits));
  const safe = Object.is(rounded, -0) ? 0 : rounded;
  return new Intl.NumberFormat("de-DE", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
    .format(safe)
    .replace(/-/g, "−");
};

export function choice(
  key: string,
  label: string,
  options: Array<[value: string, label: string]>,
): LabControl {
  return {
    type: "choice",
    key,
    label,
    options: options.map(([value, label]) => ({ value, label })),
  };
}

export function range(
  key: string,
  label: string,
  min: number,
  max: number,
  step: number,
  format: (value: number) => string,
): LabControl {
  return { type: "range", key, label, min, max, step, format };
}
