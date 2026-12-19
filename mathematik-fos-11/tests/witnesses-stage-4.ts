import type { LabValues } from "../src/model/types";

/**
 * Etappe 4: per lesson and lab goal, a setting that reaches the goal (see
 * the stage file and its lab). Every goal needs one, and no goal may be
 * reached by the values the lab starts with.
 */
export const GOAL_WITNESSES_STAGE_4: Record<string, Record<string, LabValues>> = {
  "v1-schraegbild": {
    "xy-ebene": { px: 3, py: 2, pz: 0 },
    "z-achse": { px: 0, py: 0, pz: 4 },
    "fester-punkt": { px: 1, py: 2, pz: 3 },
  },
  "v2-besondere-lagen": {
    "yz-ebene": { ax: 0, ay: 3, az: 1, bx: -2, by: 3, bz: 1 },
    "spiegelung-xy": { ax: 2, ay: 3, az: 1, bx: 2, by: 3, bz: -1 },
    "z-achse": { ax: 0, ay: 0, az: 1, bx: 0, by: 0, bz: -2 },
  },
  "v3-vektoren": {
    betrag5: { ax: 3, ay: 4, bx: 1, by: 2 },
    gegenvektor: { ax: 3, ay: 1, bx: -3, by: -1 },
    "summe-04": { ax: 2, ay: 1, bx: -2, by: 3 },
  },
  "v4-ortsvektoren": {
    "verbindungsvektor-3": { ax: 1, ay: 1, az: 1, bx: 4, by: 1, bz: 1 },
    "mittelpunkt-ursprung": { ax: 2, ay: 1, az: 3, bx: -2, by: -1, bz: -3 },
    "gleiche-laenge": { ax: 0, ay: 3, az: 0, bx: 3, by: 3, bz: 0 },
  },
  "v5-linearkombination": {
    "zielvektor-4": { ax: 2, ay: 0, bx: 1, by: 1, r: 2, s: 0 },
    nullvektor: { ax: 1, ay: 0, bx: 2, by: 0, r: 2, s: -1 },
    "y-achse": { ax: 2, ay: 1, bx: 1, by: -1, r: 1, s: -2 },
  },
  "v6-kollinear-komplanar": {
    "kollinear-2": { a1: 1, a2: 0, a3: 0, b1: 2, b2: 0, b3: 0, c1: 0, c2: 0, c3: 1 },
    komplanar: { a1: 1, a2: 0, a3: 0, b1: 0, b2: 1, b3: 0, c1: 2, c2: 3, c3: 0 },
    "kollinear-ac": { a1: 1, a2: 0, a3: 0, b1: 0, b2: 1, b3: 0, c1: 3, c2: 0, c3: 0 },
  },
  "v7-lgs": {
    eindeutig: { a1: 2, b1: 1, c1: 5, a2: 1, b2: 3, c2: 7 },
    "loesung-23": { a1: 2, b1: 1, c1: 7, a2: 1, b2: 3, c2: 11 },
    unloesbar: { a1: 2, b1: 1, c1: 5, a2: 4, b2: 2, c2: 11 },
  },
  "v8-loesungsmenge": {
    leer: { t: 0.5, s: 4 },
    gerade: { t: 0.5, s: 2.5 },
    "schnitt-12": { t: 1, s: 3 },
  },
};
