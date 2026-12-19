import type { LabView } from "./svg";
import { CHANCE_VIEWS } from "./views-chance";
import { FUNCTION_VIEWS } from "./views-functions";
import { SOLID_VIEWS } from "./views-solids";

const VIEWS = { ...FUNCTION_VIEWS, ...CHANCE_VIEWS, ...SOLID_VIEWS };
export const LAB_KINDS = Object.keys(VIEWS);

export function labView(kind: string): LabView {
  const view = VIEWS[kind];
  if (!view) throw new Error(`Missing lab view for kind "${kind}"`);
  return view;
}
