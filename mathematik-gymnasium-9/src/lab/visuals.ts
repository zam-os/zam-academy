import type { LabView } from "./svg";
import { VIEWS_AEHNLICHKEIT } from "./views-aehnlichkeit";
import { VIEWS_EREIGNISSE } from "./views-ereignisse";
import { VIEWS_POTENZEN } from "./views-potenzen";
import { VIEWS_PYTHAGORAS } from "./views-pythagoras";
import { VIEWS_TRIGONOMETRIE } from "./views-trigonometrie";
import { VIEWS_QUADRATISCH } from "./views-quadratisch";
import { VIEWS_WURZELN } from "./views-wurzeln";

const VIEWS: Record<string, LabView> = {
  ...VIEWS_WURZELN,
  ...VIEWS_QUADRATISCH,
  ...VIEWS_EREIGNISSE,
  ...VIEWS_AEHNLICHKEIT,
  ...VIEWS_POTENZEN,
  ...VIEWS_PYTHAGORAS,
  ...VIEWS_TRIGONOMETRIE,
};

export const LAB_KINDS = Object.keys(VIEWS);

export function labView(kind: string): LabView {
  const view = VIEWS[kind];
  if (!view) {
    throw new Error(`Missing lab view for kind "${kind}"`);
  }
  return view;
}
