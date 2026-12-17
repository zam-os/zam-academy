import { LABS } from "./labs";
import type { ModelKind } from "../model/types";
import type { ModelState } from "./shared";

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
export const PARAMS = Object.fromEntries(
  Object.entries(LABS).map(([id, lab]) => [id, [{ key: "x", ...lab.input }]]),
);
export const MODEL_SCENARIOS = Object.fromEntries(
  Object.entries(LABS).map(([id, lab]) => {
    const [first, second] = lab.caseValues ?? [lab.input.min, lab.input.max];
    return [id, [
      { id: "a", label: lab.cases[0], values: { x: first } },
      { id: "b", label: lab.cases[1], values: { x: second } },
    ]];
  }),
);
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
export const modelReady = (kind: ModelKind, seen: string[]): boolean =>
  MODEL_SCENARIOS[kind].every((s) => seen.includes(s.id));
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
