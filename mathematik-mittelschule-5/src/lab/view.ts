import type { LabValues, ReadoutValues } from "../model/types";

/** A point in the units of a drawing. */
export interface Pt {
  x: number;
  y: number;
}
/**
 * What a drag handle does: the params arrow keys step (Left/Right the x
 * param, Up/Down the y param), and the values a drag to a point sets.
 */
export interface HandleSpec {
  x?: string;
  y?: string;
  drag: (p: Pt, values: LabValues) => Partial<LabValues>;
}
export interface LabView {
  render: (values: LabValues, readouts: ReadoutValues) => string;
  handles?: Record<string, HandleSpec>;
}
