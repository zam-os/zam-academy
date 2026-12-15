import type { LabDefinition, LabKind } from "../model/types";
import { experimentWitness, type Experiment } from "./experiment";
import { EXPERIMENTS as EXPERIMENTS_LB1, LABS as LABS_LB1 } from "./labs-lb1";
import { EXPERIMENTS as EXPERIMENTS_LB2, LABS as LABS_LB2 } from "./labs-lb2";
import { EXPERIMENTS as EXPERIMENTS_LB3, LABS as LABS_LB3 } from "./labs-lb3";
import { EXPERIMENTS as EXPERIMENTS_LB4, LABS as LABS_LB4 } from "./labs-lb4";

/**
 * Alle einstellbaren Modelle und Modellversuche von Chemie 12. Jede
 * Lernbereichs-Datei exportiert ihre Modelle als `LABS` und ihre
 * Modellversuche als `EXPERIMENTS`; hier laufen sie zusammen.
 */
export const EXPERIMENTS: Record<string, Experiment> = {
  ...EXPERIMENTS_LB1,
  ...EXPERIMENTS_LB2,
  ...EXPERIMENTS_LB3,
  ...EXPERIMENTS_LB4,
};

const LAB_DEFINITIONS: Record<string, LabDefinition> = {
  ...LABS_LB1,
  ...LABS_LB2,
  ...LABS_LB3,
  ...LABS_LB4,
};

export function makeLab(kind: LabKind): LabDefinition {
  const lab = LAB_DEFINITIONS[kind];
  if (!lab) throw new Error(`Unbekanntes Labor ${kind}`);
  return lab;
}

/** Gültige Werte für Tests der Modellversuche. */
export function labWitness(kind: LabKind, goalIndex: number): Record<string, number> {
  return experimentWitness(EXPERIMENTS[kind]!, goalIndex);
}
