import type { LabValues } from "../src/model/types";

/**
 * Etappe 1: per lesson and lab goal, a setting that reaches the goal (see
 * the stage file and its lab). Every goal needs one, and no goal may be
 * reached by the values the lab starts with.
 */
export const GOAL_WITNESSES_STAGE_1: Record<string, Record<string, LabValues>> = {
  "f1-funktionsbegriff": {
    // Der Kreis trifft die Testgerade bei x = 1 zweimal.
    zweimal: { form: 2, xTest: 1, xMin: -6, xMax: 6 },
    // Der Halbkreis liefert an jeder Stelle genau einen Wert.
    eindeutig: { form: 3, xTest: 1, xMin: -6, xMax: 6 },
    // Bei x = 5 liegt die Testgerade außerhalb von 𝔻 = [−2; 4].
    ausserhalb: { form: 0, xTest: 5, xMin: -2, xMax: 4 },
  },
  "f2-linear": {
    // Die Gerade durch (−2 | 3) und (4 | −1).
    "durch-zwei-punkte": { xA: -2, yA: 3, xB: 4, yB: -1 },
    // Steigung −0,5, also senkrecht zu y = 2x + 1.
    senkrecht: { xA: 0, yA: 0, xB: 2, yB: -1 },
    // Die Gerade y = 0,5x − 2 schneidet die x-Achse bei 4.
    nullstelle: { xA: 0, yA: -2, xB: 4, yB: 0 },
  },
  "f3-quadratisch": {
    // Nach unten geöffnet und gestreckt.
    unten: { a: -2, xs: 0, ys: 0 },
    // Scheitelpunkt S(2 | −1).
    scheitel: { a: 1, xs: 2, ys: -1 },
    // y = 2(x − 1)² + 3 schneidet die y-Achse in (0 | 5).
    "y-achse": { a: 2, xs: 1, ys: 3 },
  },
  "f4-nullstellen": {
    // y = x² − 4x + 4 = (x − 2)² hat eine Nullstelle.
    eine: { a: 1, b: -4, c: 4 },
    // y = x² − 5x + 4 hat die Nullstellen 1 und 4.
    abstand: { a: 1, b: -5, c: 4 },
    // y = x² + 1 hat keine Nullstelle.
    keine: { a: 1, b: 0, c: 1 },
  },
  "f5-vorzeichen": {
    // y = (x − 1)² − 4 hat die Nullstellen −1 und 3.
    nullstellen: { a: 1, xs: 1, ys: -4, ungleichung: 0 },
    // Scheitelpunkt auf der x-Achse: doppelte Nullstelle.
    doppelte: { a: 1, xs: 0, ys: 0, ungleichung: 0 },
    // Nach unten geöffnet und zwei Nullstellen.
    unten: { a: -1, xs: 0, ys: 2, ungleichung: 0 },
  },
  "f6-term": {
    // Scheitel S(1 | −2) und Punkt (3 | 2): a = 1.
    scheitelpunkt: { mode: 0, xs: 1, ys: -2, x1: 3, y1: 2, m: 2 },
    // Nullstellen −1 und 3, Punkt (1 | 4): a = −1.
    nullstellen: { mode: 1, xs: -1, ys: 3, x1: 1, y1: 4, m: 2 },
    // Punkt (2 | 5) mit der Steigung 1,5: y = 1,5x + 2.
    steigung: { mode: 2, xs: 0, ys: 0, x1: 2, y1: 5, m: 1.5 },
  },
  "f7-schnitt-parameter": {
    // y = 2x − 1 berührt y = x² in (1 | 1).
    beruehrt: { a: 1, xs: 0, ys: 0, m: 2, t: -1 },
    // y = −2 schneidet y = x² nicht.
    keiner: { a: 1, xs: 0, ys: 0, m: 0, t: -2 },
    // y = 4 schneidet y = x² unter anderem in (2 | 4).
    punkt: { a: 1, xs: 0, ys: 0, m: 0, t: 4 },
  },
  "f8-sachkontext": {
    // 40 m Brücke, in der Mitte 12 m hoch.
    mitte: { spanne: 40, hoehe: 12, x: 20 },
    // 30 m Brücke, bei x = 20 m genau 4 m hoch.
    stelle: { spanne: 30, hoehe: 4.5, x: 20 },
    // Bei x = 45 m ist die 30 m lange Brücke schon zu Ende.
    ausserhalb: { spanne: 30, hoehe: 6, x: 45 },
  },
};
