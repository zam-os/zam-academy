import * as bw from "./bw";
import * as dy from "./dy";
import * as en from "./en";
import * as kb from "./kb";
import { LABS } from "./labs";
import type { Lesson, ModelKind } from "../model/types";
import type { ModelState, Param, Scenario } from "./shared";

export {
  G_EARTH,
  type ModelState,
  type Param,
  pseudoNoise,
  type Scenario,
} from "./shared";

/**
 * One file per Etappe. Every model kind needs parameters and comparison
 * situations here, a drawing and readouts in src/ui/<etappe>.ts and, where
 * the lesson calculates, a generator in src/exercises/<etappe>.ts. The tests
 * refuse a kind that is missing in one of them.
 */
const labParams = Object.fromEntries(
  Object.entries(LABS).map(([id, lab]) => [id, [{ key: "x", ...lab.input }]]),
);
const comparisons = Object.fromEntries(
  Object.entries(LABS).map(([id, lab]) => [
    id,
    [
      { id: "a", label: lab.cases[0], values: { x: lab.input.min } },
      { id: "b", label: lab.cases[1], values: { x: lab.input.max } },
    ],
  ]),
);
export const PARAMS = {
  ...bw.params,
  ...dy.params,
  ...en.params,
  ...kb.params,
  ...labParams,
} as Record<ModelKind, Param[]>;
export const MODEL_SCENARIOS = {
  ...bw.scenarios,
  ...dy.scenarios,
  ...en.scenarios,
  ...kb.scenarios,
  ...comparisons,
} as Record<ModelKind, Scenario[]>;

export function initialModelState(): ModelState {
  return { selected: "", values: {} };
}
export function modelValues(
  kind: ModelKind,
  state: ModelState,
): Record<string, number> {
  return { ...MODEL_SCENARIOS[kind][0].values, ...state.values };
}
export function applyScenario(
  kind: ModelKind,
  state: ModelState,
  id: string,
): ModelState {
  const scenario = MODEL_SCENARIOS[kind].find((x) => x.id === id);
  return scenario
    ? { selected: id, values: { ...scenario.values } }
    : { ...state, values: { ...state.values } };
}
export function recordExploration(
  kind: ModelKind,
  seen: string[],
  id: string,
): string[] {
  return [
    ...new Set(
      [...seen, id].filter((x) =>
        MODEL_SCENARIOS[kind].some((s) => s.id === x),
      ),
    ),
  ];
}
export const scenariosFor = (kind: ModelKind, mode?: Lesson["modelMode"]) =>
  mode === "linear"
    ? MODEL_SCENARIOS[kind].filter((s) => s.values.bahn === 0)
    : MODEL_SCENARIOS[kind];

export const modelReady = (
  kind: ModelKind,
  seen: string[],
  mode?: Lesson["modelMode"],
): boolean => scenariosFor(kind, mode).every((s) => seen.includes(s.id));
export function setModelValue(
  kind: ModelKind,
  state: ModelState,
  key: string,
  value: number,
): ModelState {
  const param = PARAMS[kind].find((p) => p.key === key);
  if (
    !param ||
    !Number.isFinite(value) ||
    value < param.min - 1e-9 ||
    value > param.max + 1e-9
  )
    return state;
  const steps = Math.round((value - param.min) / param.step);
  if (Math.abs(param.min + steps * param.step - value) > 1e-7) return state;
  return {
    selected: "",
    values: { ...modelValues(kind, state), [key]: value },
  };
}
