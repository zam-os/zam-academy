import type { LabValues } from "../src/model/types";

/**
 * Etappe 2: per lesson and lab goal, a setting that reaches the goal (see
 * the stage file and its lab). Every goal needs one, and no goal may be
 * reached by the values the lab starts with.
 */
export const GOAL_WITNESSES_STAGE_2: Record<string, Record<string, LabValues>> = {
  "g1-ganzrational": {
    grad3: { a4: 0, a3: -2, a2: 1, a1: 0, a0: 2 },
    verschwunden: { a4: 1, a3: 0, a2: -3, a1: 0, a0: 2 },
    beruehren: { a4: 0, a3: 0, a2: 1, a1: -4, a0: 4 },
  },
  "g2-nullstellen": {
    doppelt: { r1: -1, r2: 3, m1: 2, m2: 1, a: 1, dom: 0 },
    dreifach: { r1: -2, r2: 1, m1: 1, m2: 3, a: -1, dom: 0 },
    ausserhalb: { r1: -1, r2: 2, m1: 1, m2: 2, a: 1, dom: 2 },
  },
  "g3-formen": {
    nullstellen: { r1: -2, r2: 4, px: 1, py: 3, vief: 1 },
    grad3: { r1: -2, r2: 4, px: 1, py: 3, vief: 2 },
    achse: { r1: -2, r2: 2, px: 1, py: 3, vief: 1 },
  },
  "g4-schnitt": {
    beruehren: { p: 0, q: 1.5, r: 0.5 },
    drei: { p: 0, q: 3, r: 1 },
    yachse: { p: 1, q: 3, r: 1 },
  },
  "g5-symmetrie": {
    achse: { c4: 1, c3: 0, c2: -2, c1: 0, c0: 3 },
    punkt: { c4: 0, c3: 1, c2: 0, c1: -2, c0: 0 },
    weder: { c4: 0, c3: 1, c2: 0, c1: 0, c0: 1 },
  },
  "g6-globalverlauf": {
    "unten-oben": { grad: 3, sign: 1, a: 2 },
    "oben-unten": { grad: 1, sign: -1, a: 1 },
    grad4: { grad: 4, sign: -1, a: 2 },
  },
  "g7-ungleichungen": {
    drei: { r1: -3, r2: -1, r3: 1, r4: 3, a: 1, rel: 0 },
    eins: { r1: -2, r2: -2, r3: 1, r4: 3, a: 1, rel: 2 },
    leer: { r1: 0, r2: 0, r3: 0, r4: 0, a: -1, rel: 0 },
  },
  "g8-sachkontext": {
    spitze: { c: 1, T: 8.25, S: 10 },
    rueckkehr: { c: 1, T: 3, S: 6 },
    hoehe: { c: 1, T: 8.25, S: 10 },
  },
  "g9-parameter": {
    beruehren: { a: 2, b: 1 },
    extremen: { a: 2, b: 0.5 },
    nullstelle2: { a: 2.5, b: 1 },
  },
};
