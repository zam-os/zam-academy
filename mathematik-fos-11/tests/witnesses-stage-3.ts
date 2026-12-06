import type { LabValues } from "../src/model/types";

/**
 * Etappe 3: per lesson and lab goal, a setting that reaches the goal (see
 * the stage file and its lab). Every goal needs one, and no goal may be
 * reached by the values the lab starts with.
 */
export const GOAL_WITNESSES_STAGE_3: Record<string, Record<string, LabValues>> = {
  "d1-differenzenquotient": {
    "steigung-4": { x0: 0, x1: 2, x2: 1 },
    "zwei-h": { x0: 0, x1: 2, x2: -2 },
    "punkt-1-1": { x0: -1, x1: 1, x2: 2 },
  },
  "d2-differenzialquotient": {
    "klein-h": { x0: 1, h: 0.05 },
    tiefpunkt: { x0: 0, h: 1 },
    "grenzwert-4": { x0: 2, h: 1 },
  },
  "d3-ableitungsfunktion": {
    waagerecht: { x0: 1 },
    fallend: { x0: 0 },
    steil: { x0: 3 },
  },
  "d4-ableitungsregeln": {
    "sechs-x-minus-4": { c3: 0, c2: 3, c1: -4, c0: 0, x0: 1 },
    "wert-acht": { c3: 0, c2: 3, c1: -4, c0: 0, x0: 2 },
    "wert-null": { c3: 0, c2: 1, c1: -6, c0: 0, x0: 3 },
  },
  "d5-tangente": {
    "steigung-drei": { x0: 1.5 },
    parallel: { x0: -1 },
    waagerecht: { x0: 0 },
  },
  "d6-monotonie-extrempunkte": {
    "tiefpunkt-1": { a: 1, b: 0, c: -3, d: 0 },
    "zwei-extrema": { a: 1, b: -3, c: 0, d: 0 },
    fallend: { a: -1, b: 0, c: -4, d: 0 },
  },
  "d7-kruemmung-wendepunkte": {
    wendepunkt: { fkt: 0, x0: 0 },
    linkskurve: { fkt: 0, x0: -1 },
    "kein-wendepunkt": { fkt: 1, x0: 1 },
  },
  "d8-kurvendiskussion": {
    "hoch-und-tief": { a: 0, b: 1, c: 0, d: -3, e: 0 },
    "dreifache-nullstelle": { a: 0, b: 1, c: -3, d: 3, e: -1 },
    "zwei-wendepunkte": { a: 1, b: 0, c: -2, d: 0, e: 0 },
  },
  "d9-parameter": {
    "extrempunkt-2": { a: 12, x0: 1 },
    "tangente-2": { a: 1, x0: 1 },
    "wendepunkt-3": { a: 3, x0: 1 },
  },
};
