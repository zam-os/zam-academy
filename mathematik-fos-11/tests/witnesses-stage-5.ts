import type { LabValues } from "../src/model/types";

/**
 * Etappe 5: per lesson and lab goal, a setting that reaches the goal (see
 * the stage file and its lab). Every goal needs one, and no goal may be
 * reached by the values the lab starts with.
 */
export const GOAL_WITNESSES_STAGE_5: Record<string, Record<string, LabValues>> = {
  "p1-skalarprodukt": {
    orthogonal: { ax: 1, ay: 1, bx: 1, by: -1 },
    winkel45: { ax: 4, ay: 0, bx: 2, by: 2 },
    skalarprodukt12: { ax: 2, ay: 1, bx: 4, by: 4 },
  },
  "p2-orthogonal-parameter": {
    orthogonal: { t: 1 },
    betrag5: { t: 3 },
    winkel90: { t: 4 },
  },
  "p3-kreuzprodukt": {
    betrag12: { a1: 0, a2: 0, a3: 4, b1: 3, b2: 0, b3: 0 },
    kollinear: { a1: 2, a2: 1, a3: 1, b1: 4, b2: 2, b3: 2 },
    zrichtung: { a1: 2, a2: 0, a3: 0, b1: 0, b2: 3, b3: 0 },
  },
  "p4-flaechen": {
    dreieck6: { b1: 0, b2: 3, t: 4, s: 3 },
    parallelogramm12: { b1: 0, b2: 3, t: 2, s: 6 },
    parameter9: { b1: 0, b2: 3, t: 6, s: 3 },
  },
  "p5-spatprodukt": {
    volumen24: { a1: 4, a2: 0, a3: 0, b1: 0, b2: 6, b3: 0, c1: 0, c2: 0, c3: 1 },
    komplanar: { a1: 3, a2: 1, a3: 0, b1: 0, b2: 2, b3: 1, c1: 3, c2: 0, c3: -0.5 },
    tetraeder8: { a1: 4, a2: 0, a3: 0, b1: 0, b2: 6, b3: 0, c1: 0, c2: 0, c3: 2 },
  },
};
