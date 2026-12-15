import type { LabKind } from "../model/types";
import type { LabView } from "./svg";
import { GENERIC_VIEWS } from "./views-generic";

/**
 * Every lab draws itself as inline SVG from its values and readouts, and
 * names the points the learner can drag. One file per stage.
 */
const VIEWS: Record<LabKind, LabView> = {
  ...GENERIC_VIEWS,
};

export function labView(kind: LabKind): LabView {
  return VIEWS[kind];
}
