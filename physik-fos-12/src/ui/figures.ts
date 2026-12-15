import { labFigure } from "./lab";
import { frameFigure, type Values } from "./figure-kit";

/** The accessible diagram for the current model settings. */
export function renderFigure(
  kind: string,
  values: Values,
  playing = false,
): string {
  return frameFigure(labFigure(kind, values), playing);
}
