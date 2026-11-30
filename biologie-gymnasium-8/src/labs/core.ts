/**
 * The frame every interactive model shares. A lab is pure data plus pure
 * functions: `init` gives the start state, `applyControl` applies one control,
 * `goals` says which exploration goals are reached and `draw` returns the
 * diagram markup. The DOM code in index.ts only wires controls to the model, so tests
 * can drive every lab without a browser.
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
      /** Shown after the label, e.g. "20 cm". */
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
  /** One sentence above the model: what to try. */
  prompt: string;
  init: () => LabState;
  controls: (state: LabState) => LabControl[];
  goals: (state: LabState) => LabGoal[];
  draw: (state: LabState) => string;
  /** Short text result under the drawing (values, observation). */
  readout: (state: LabState) => string;
}

export function applyControl(state: LabState, key: string, value: LabValue): void {
  state[key] = value;
}

/** German number format with decimal comma and the real minus sign. */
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

interface Scene {
  key: string;
  label: string;
  description: string;
  draw: () => string;
  goal?: string;
}

/** A discrete model for comparing states, with the initial state visible but no goal pre-checked. */
export function sceneLab(title: string, prompt: string, label: string, scenes: Scene[]): LabDef {
  const current = (state: LabState) =>
    scenes.find((scene) => scene.key === state.scene) ?? scenes[0];
  return {
    title,
    prompt,
    init: () => ({ scene: scenes[0].key }),
    controls: () => [
      choice(
        "scene",
        label,
        scenes.map((scene) => [scene.key, scene.label]),
      ),
    ],
    goals: (state) =>
      scenes.flatMap((scene) =>
        scene.goal ? [{ text: scene.goal, met: scene.key === state.scene }] : [],
      ),
    draw: (state) => current(state).draw(),
    readout: (state) => current(state).description,
  };
}
