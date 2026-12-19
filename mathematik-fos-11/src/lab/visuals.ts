import type { LabKind } from "../model/types";
import type { LabView } from "./svg";
import { FUNKTIONEN_VIEWS } from "./views-funktionen";
import { GANZRATIONAL_VIEWS } from "./views-ganzrational";
import { DIFFERENZIAL_VIEWS } from "./views-differenzial";
import { VEKTOREN_VIEWS } from "./views-vektoren";
import { VEKTORPRODUKTE_VIEWS } from "./views-vektorprodukte";
import { WAHRSCHEINLICHKEIT_VIEWS } from "./views-wahrscheinlichkeit";
import { BEDINGT_VIEWS } from "./views-bedingt";
import { KOMBINATORIK_VIEWS } from "./views-kombinatorik";

/**
 * Every lab draws itself as inline SVG from its values and readouts, and
 * names the points the learner can drag. One file per stage.
 */
const VIEWS: Record<LabKind, LabView> = {
  ...FUNKTIONEN_VIEWS,
  ...GANZRATIONAL_VIEWS,
  ...DIFFERENZIAL_VIEWS,
  ...VEKTOREN_VIEWS,
  ...VEKTORPRODUKTE_VIEWS,
  ...WAHRSCHEINLICHKEIT_VIEWS,
  ...BEDINGT_VIEWS,
  ...KOMBINATORIK_VIEWS,
};

export function labView(kind: LabKind): LabView {
  return VIEWS[kind];
}
