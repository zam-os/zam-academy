import type { LabValues } from "../src/model/types";
import { GOAL_WITNESSES_STAGE_1 } from "./witnesses-stage-1";
import { GOAL_WITNESSES_STAGE_2 } from "./witnesses-stage-2";
import { GOAL_WITNESSES_STAGE_3 } from "./witnesses-stage-3";
import { GOAL_WITNESSES_STAGE_4 } from "./witnesses-stage-4";
import { GOAL_WITNESSES_STAGE_5 } from "./witnesses-stage-5";
import { GOAL_WITNESSES_STAGE_6 } from "./witnesses-stage-6";
import { GOAL_WITNESSES_STAGE_7 } from "./witnesses-stage-7";
import { GOAL_WITNESSES_STAGE_8 } from "./witnesses-stage-8";

/**
 * ZAM cards (zam-academy:mathematik-fos-11) cite these ids. Renaming a
 * lesson breaks every card that cites it: change the cell in the same step.
 */
export const LESSON_IDS = [
  "f1-funktionsbegriff",
  "f2-linear",
  "f3-quadratisch",
  "f4-nullstellen",
  "f5-vorzeichen",
  "f6-term",
  "f7-schnitt-parameter",
  "f8-sachkontext",
  "g1-ganzrational",
  "g2-nullstellen",
  "g3-formen",
  "g4-schnitt",
  "g5-symmetrie",
  "g6-globalverlauf",
  "g7-ungleichungen",
  "g8-sachkontext",
  "g9-parameter",
  "d1-differenzenquotient",
  "d2-differenzialquotient",
  "d3-ableitungsfunktion",
  "d4-ableitungsregeln",
  "d5-tangente",
  "d6-monotonie-extrempunkte",
  "d7-kruemmung-wendepunkte",
  "d8-kurvendiskussion",
  "d9-parameter",
  "v1-schraegbild",
  "v2-besondere-lagen",
  "v3-vektoren",
  "v4-ortsvektoren",
  "v5-linearkombination",
  "v6-kollinear-komplanar",
  "v7-lgs",
  "v8-loesungsmenge",
  "p1-skalarprodukt",
  "p2-orthogonal-parameter",
  "p3-kreuzprodukt",
  "p4-flaechen",
  "p5-spatprodukt",
  "w1-zufallsexperiment",
  "w2-ereignisse",
  "w3-haeufigkeiten",
  "w4-laplace",
  "w5-baumdiagramm",
  "w6-vierfeldertafel",
  "b1-bedingt",
  "b2-drei-wahrscheinlichkeiten",
  "b3-unabhaengigkeit",
  "b4-fehlinterpretationen",
  "k1-zaehlprinzip",
  "k2-variation-kombination",
  "k3-kombinatorik-wahrscheinlichkeit",
];

/** Per lesson and lab goal, a setting that reaches the goal (see the stage files). */
export const GOAL_WITNESSES: Record<string, Record<string, LabValues>> = {
  ...GOAL_WITNESSES_STAGE_1,
  ...GOAL_WITNESSES_STAGE_2,
  ...GOAL_WITNESSES_STAGE_3,
  ...GOAL_WITNESSES_STAGE_4,
  ...GOAL_WITNESSES_STAGE_5,
  ...GOAL_WITNESSES_STAGE_6,
  ...GOAL_WITNESSES_STAGE_7,
  ...GOAL_WITNESSES_STAGE_8,
};
