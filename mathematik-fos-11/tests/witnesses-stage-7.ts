import type { LabValues } from "../src/model/types";

/**
 * Etappe 7: per lesson and lab goal, a setting that reaches the goal (see
 * the stage file and its lab). Every goal needs one, and no goal may be
 * reached by the values the lab starts with.
 */
export const GOAL_WITNESSES_STAGE_7: Record<string, Record<string, LabValues>> = {
  "b1-bedingt": {
    // P_B(A) = 0,8: 40 % von 50 % in der Spalte B.
    "pba-hoch": { ab: 40, an: 10, nb: 10, nn: 40 },
    // P_B(A) = 20 : 30 = 0,667 ist kleiner als P(A) = 80 %.
    senkt: { ab: 20, an: 60, nb: 10, nn: 10 },
    // P_B(A) = 30 : 50 = 0,6 ist gleich P(A) = 60 %.
    gleich: { ab: 30, an: 30, nb: 20, nn: 20 },
  },
  "b2-drei-wahrscheinlichkeiten": {
    // P_B(A) = 18 : 20 = 0,9 und P_A(B) = 18 : 60 = 0,3.
    "pba-90": { ab: 18, an: 42, nb: 2, nn: 38 },
    // P(A ∩ B) = 20 : 100 = 0,2.
    "schnitt-20": { ab: 20, an: 30, nb: 30, nn: 20 },
    // P(A) = P(B) = 50 %, also P_B(A) = P_A(B) = 0,5.
    gleich: { ab: 25, an: 25, nb: 25, nn: 25 },
  },
  "b3-unabhaengigkeit": {
    // P(A) = 0,5 und P(B) = 0,6, also P(A) · P(B) = 0,3 = P(A ∩ B).
    unabhaengig: { ab: 30, an: 20, nb: 30, nn: 20 },
    // P(A ∩ B) = 0,4 ist größer als P(A) · P(B) = 0,36.
    positiv: { ab: 40, an: 20, nb: 20, nn: 20 },
    // P(A) = 0,6, P(B) = 0,5 und P(A ∩ B) = 0,3 = 0,6 · 0,5.
    "rand-summen": { ab: 30, an: 30, nb: 20, nn: 20 },
  },
  "b4-fehlinterpretationen": {
    // Quote A = 63 % und Quote B = 76 %: A ist in beiden Gruppen besser, insgesamt schlechter.
    paradoxon: { mixA: 90, mixB: 10, nA: 100, nB: 100 },
    // P_B(A) = 0,6 und P_A(B) = 1: die beiden Werte unterscheiden sich um 0,4.
    basisraten: { mixA: 100, mixB: 80, nA: 100, nB: 100 },
    // 189 Erfolge bei A gegenüber 7,6 Erfolgen bei B, aber Quote A = 63 % < 76 %.
    "mehr-erfolge": { mixA: 90, mixB: 10, nA: 300, nB: 10 },
  },
};
