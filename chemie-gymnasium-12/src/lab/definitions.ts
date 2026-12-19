import type { LabDefinition, LabKind } from "../model/types";
import { LABS_LB1_4 } from "./labs-lb1-4";
import { LABS_LB5_8 } from "./labs-lb5-8";
import { registerLabView } from "./visuals";

const ALL_LABS: Record<LabKind, LabDefinition> = {
  ...LABS_LB1_4,
  ...LABS_LB5_8,
};

for (const [kind, def] of Object.entries(ALL_LABS)) {
  if (def.view) registerLabView(kind, def.view);
}

export function makeLab(kind: LabKind): LabDefinition {
  const found = ALL_LABS[kind];
  if (!found) {
    throw new Error(`Unknown lab kind: ${kind}`);
  }
  return found;
}
