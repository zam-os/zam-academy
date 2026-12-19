import type { LabValues } from "../src/model/types";

/**
 * Etappe 8: per lesson and lab goal, a setting that reaches the goal (see
 * the stage file and its lab). Every goal needs one, and no goal may be
 * reached by the values the lab starts with.
 */
export const GOAL_WITNESSES_STAGE_8: Record<string, Record<string, LabValues>> = {
  "k1-zaehlprinzip": {
    "genau-24": { modus: 0, a: 2, b: 3, c: 4, n: 4, k: 2, zurueck: 0 },
    "permutation-5": { modus: 1, a: 3, b: 3, c: 2, n: 5, k: 5, zurueck: 0 },
    "dritte-stufe-halb": { modus: 0, a: 3, b: 4, c: 2, n: 4, k: 2, zurueck: 0 },
  },
  "k2-variation-kombination": {
    "kombination-6-2": { n: 6, k: 2, zurueck: 0, reihenfolge: 1 },
    "variation-mit-3-4": { n: 3, k: 4, zurueck: 1, reihenfolge: 0 },
    "permutation-4": { n: 4, k: 4, zurueck: 0, reihenfolge: 0 },
  },
  "k3-kombinatorik-wahrscheinlichkeit": {
    "p-ein-sechstel": { n: 4, rot: 2, zuege: 2, treffer: 2 },
    "p-eins": { n: 4, rot: 4, zuege: 2, treffer: 2 },
    "p-null": { n: 4, rot: 1, zuege: 2, treffer: 2 },
  },
};
