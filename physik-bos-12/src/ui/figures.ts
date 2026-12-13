import type { ModelKind } from "../model/types";
import * as bw from "./bw";
import * as dy from "./dy";
import * as en from "./en";
import { labFigure } from "./lab";
import {
  dot,
  type Figure,
  frame,
  frameFigure,
  line,
  onFrame,
  type Point,
  stroke,
  type Values,
  W,
} from "./figure-kit";
import * as kb from "./kb";
import { fmt } from "../exercises/format";
import { esc } from "../workshop";

/** One drawing per model kind; every Etappe contributes its own file. */
const FIGURES = {
  ...bw.figures,
  ...dy.figures,
  ...en.figures,
  ...kb.figures,
} as Record<ModelKind, (v: Values) => Figure>;

/** Whether the scene of a model can be set in motion. */
export const hasMotion = (kind: ModelKind, v: Values): boolean =>
  (FIGURES[kind]?.(v) ?? labFigure(kind, v)).motion !== undefined;

/**
 * The drawing of a model for the current slider values, with its legend.
 * Motion never starts on its own: the learner starts and stops it.
 */
export function renderFigure(
  kind: ModelKind,
  v: Values,
  playing = false,
): string {
  return frameFigure(FIGURES[kind]?.(v) ?? labFigure(kind, v), playing);
}

/** Fixed drawings of lessons without a model lab, by lesson id. */
const ILLUSTRATIONS: Record<string, () => Figure> = {
  ...bw.illustrations,
  ...dy.illustrations,
  ...en.illustrations,
  ...kb.illustrations,
};

/** The fixed drawing of a lesson without a model lab, or nothing. */
export function renderIllustration(lessonId: string): string {
  const illustration = ILLUSTRATIONS[lessonId];
  return illustration ? frameFigure(illustration(), false) : "";
}
export const ILLUSTRATED_LESSONS = Object.keys(ILLUSTRATIONS);

/** A plain line diagram in the colour code, for models that add a second view. */
export function renderGraph(
  points: Point[],
  xLabel: string,
  yLabel: string,
  marker?: Point,
): string {
  const xs = points.map((p) => p[0]),
    ys = points.map((p) => p[1]),
    low = Math.min(0, ...ys),
    high = Math.max(0, ...ys),
    fr = frame({
      top: 38,
      bottom: 214,
      x1: Math.max(0, ...xs) || 1,
      y0: low,
      y1: high === low ? low + 1 : high * 1.08,
      xLabel,
      yLabel,
    });
  return `<figure class="model-figure"><svg class="physics-figure" viewBox="0 0 ${W} 252" role="img" aria-label="${esc(yLabel)} in Abhängigkeit von ${esc(xLabel)}${marker ? `; markiert ist der Punkt bei ${fmt(marker[0])} mit dem Wert ${fmt(marker[1])}` : ""}">${fr.axes}${fr.plot(stroke(onFrame(fr, points), "acc") + (marker ? line(fr.x(marker[0]), fr.y(low), fr.x(marker[0]), fr.y(marker[1]), "e", "dash thin") + dot(fr.x(marker[0]), fr.y(marker[1]), 6, "e", "ring") : ""))}</svg></figure>`;
}
