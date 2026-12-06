import type { LabValues } from "../src/model/types";

/**
 * Etappe 6: per lesson and lab goal, a setting that reaches the goal (see
 * the stage file and its lab). Every goal needs one, and no goal may be
 * reached by the values the lab starts with.
 */
export const GOAL_WITNESSES_STAGE_6: Record<string, Record<string, LabValues>> = {
  "w1-zufallsexperiment": {
    // Zwei Ziehungen mit genug Kugeln: alle vier Farbfolgen sind möglich.
    "omega-4": { rot: 3, blau: 2, stufen: 2 },
    // Drei Ziehungen mit je drei Kugeln: alle acht Farbfolgen sind möglich.
    "omega-8": { rot: 3, blau: 3, stufen: 3 },
    // Nur eine blaue Kugel: (blau; blau) ist unmöglich, alle Ergebnisse haben Rot.
    sicher: { rot: 3, blau: 1, stufen: 2 },
  },
  "w2-ereignisse": {
    // Die Kreise berühren sich nicht: kein Feld gehört zu beiden Ereignissen.
    disjunkt: { rA: 75, rB: 65, abstand: 110 },
    // Beide Kreise zusammen überdecken genau 80 der 100 Felder.
    "vereinigung-80": { rA: 135, rB: 135, abstand: 195 },
    // A enthält 20 Felder, das Gegenereignis also 80.
    "gegenereignis-80": { rA: 90, rB: 30, abstand: 20 },
  },
  "w3-haeufigkeiten": {
    // 102 Treffer bei 200 Würfen: die relative Häufigkeit liegt bei 0,51.
    "hf-band": { wuerfe: 50, ereignis: 2, laeufe: 4, treffer: 102, wuerfe_gesamt: 200, seed: 20260102 },
    // 50 Durchläufe mit je 50 Würfen.
    "laeufe-50": { wuerfe: 50, ereignis: 2, laeufe: 50, treffer: 1262, wuerfe_gesamt: 2500, seed: 20260103 },
    // 502 Treffer bei 1000 Würfen: 0,002 Abstand zu P(A) = 0,5.
    nah: { wuerfe: 100, ereignis: 2, laeufe: 10, treffer: 502, wuerfe_gesamt: 1000, seed: 20260104 },
  },
  "w4-laplace": {
    // 4 von 10 Kugeln sind rot: P(A) = 0,4.
    "p-40": { rot: 4, blau: 6, ereignis: 1, zurueck: 0, modell: 0 },
    // 5 von 10 Kugeln sind rot, mit Zurücklegen: 1 − 0,5² = 0,75.
    "mindestens-eine-75": { rot: 5, blau: 5, ereignis: 2, zurueck: 1, modell: 0 },
    // Eine Kugel ist doppelt so wahrscheinlich: kein Laplace-Experiment.
    "kein-laplace": { rot: 4, blau: 3, ereignis: 1, zurueck: 0, modell: 1 },
  },
  "w5-baumdiagramm": {
    // 0,5 · 0,2 + 0,5 · 0,4 = 0,1 + 0,2 = 0,3 über zwei Pfade.
    "pfad-30": { p1: 0.5, p2: 0.2, q2: 0.4, ereignis: 1 },
    // 0,5 + 0,5 · 0,2 = 0,6 über drei Pfade.
    "drei-pfade": { p1: 0.5, p2: 0.2, q2: 0.2, ereignis: 1 },
    // Alle vier Pfade haben die Wahrscheinlichkeit 0,25.
    "alle-pfade": { p1: 0.5, p2: 0.5, q2: 0.5, ereignis: 1 },
  },
  "w6-vierfeldertafel": {
    // 20 % der Versuche liegen im Feld A und B, die Tafel ist vollständig.
    "pab-20": { n: 100, ab: 20, an: 30, nb: 10, nn: 40 },
    // 10 % von 300 Versuchen sind 30 Versuche im Feld A und B.
    "ha-30": { n: 300, ab: 10, an: 40, nb: 20, nn: 30 },
    // Randzeile A = 50 %, Randspalte B = 60 %, zusammen 100 %.
    randsummen: { n: 100, ab: 10, an: 40, nb: 50, nn: 0 },
  },
};
