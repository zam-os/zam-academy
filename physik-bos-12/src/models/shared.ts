import type { ModelKind } from "../model/types";
/** Fallbeschleunigung an der Erdoberfläche in m/s². */
export const G_EARTH = 9.81;
export interface ModelState {
  selected: string;
  values: Record<string, number>;
}
export interface Param {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  unit: string;
  /** Names of the settings when the values stand for a choice instead of a number. */
  options?: string[];
}
export interface Scenario {
  id: string;
  label: string;
  values: Record<string, number>;
}
/** What one stage file contributes to the shared registries. */
export type Params = Partial<Record<ModelKind, Param[]>>;
export type Scenarios = Partial<Record<ModelKind, Scenario[]>>;
export function p(
  key: string,
  label: string,
  min: number,
  max: number,
  step: number,
  unit: string,
  options?: string[],
): Param {
  return { key, label, min, max, step, unit, ...(options ? { options } : {}) };
}
export function s(
  id: string,
  label: string,
  values: Record<string, number>,
): Scenario {
  return { id, label, values };
}
/** Deterministic noise in [−1; 1] for reproducible "measurements". */
export function pseudoNoise(index: number, seed = 7): number {
  let state = (Math.imul(index + 1, 2654435761) ^ Math.imul(seed, 40503)) >>> 0;
  state =
    (Math.imul(state ^ (state >>> 15), 2246822519) ^
      Math.imul(state ^ (state >>> 13), 3266489917)) >>>
    0;
  return (state / 4294967295) * 2 - 1;
}
