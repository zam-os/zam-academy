import { fmt } from "../exercises/format";
import { LABS } from "../models/labs";
import {
  type Figure,
  dot,
  frame,
  line,
  onFrame,
  sample,
  stroke,
  type Tone,
  type Values,
} from "./figure-kit";
import { kv } from "./output";
import { SCENES } from "./scenes";

/** Curves keep these tones to themselves; the drawings use the others. */
const tones: Tone[] = ["acc", "x", "one"];

export function renderReadouts(kind: string, values: Values): string {
  const lab = LABS[kind];
  return kv(lab.readouts(values.x), "Aus dem Modell");
}

/** The plot of a lab at one setting, with a fixed vertical scale for comparable curves. */
function diagram(kind: string, x: number): Figure {
  const lab = LABS[kind];
  const plot = lab.plot!(x);
  const curves = plot.series.map(({ at }) =>
    sample(plot.from, plot.to, 160, at),
  );
  const comparable = [lab.input.min, lab.input.max]
    .map(lab.plot!)
    .filter(
      (other) =>
        plot.horizontal === other.horizontal &&
        plot.vertical === other.vertical,
    );
  const ys = [
    curves,
    ...comparable.map((other) =>
      other.series.map(({ at }) => sample(other.from, other.to, 160, at)),
    ),
  ]
    .flat(2)
    .map(([, y]) => y)
    .filter((y) => Number.isFinite(y));
  const lo = Math.min(0, ...ys);
  const hi = Math.max(0, ...ys);
  const padding = (hi - lo || 1) * 0.06;
  const fr = frame({
    left: 62,
    top: 37,
    bottom: 191,
    x0: plot.from,
    x1: plot.to,
    y0: lo < 0 ? lo - padding : 0,
    y1: hi + padding,
    xLabel: plot.horizontal,
    yLabel: plot.vertical,
  });
  const marked = plot.cursor;
  const trace = curves
    .map((points, index) =>
      stroke(
        onFrame(fr, points),
        tones[index],
        index === 1 ? "dash" : "",
      ),
    )
    .join("");
  const cursor =
    marked === undefined
      ? ""
      : line(fr.x(marked), 37, fr.x(marked), 191, "mute", "dash thin") +
        plot.series
          .map(({ at }, i) => {
            const value = at(marked);
            return Number.isFinite(value)
              ? dot(fr.x(marked), fr.y(value), 4.5, tones[i])
              : "";
          })
          .join("");
  const description = lab
    .readouts(x)
    .map(
      ([label, value]) =>
        `${label}: ${typeof value === "number" ? fmt(value, 3) : value}`,
    )
    .join(". ");
  return {
    height: 233,
    body: fr.axes + fr.plot(trace + cursor),
    label: `${plot.vertical}, aufgetragen über ${plot.horizontal}. ${description}`,
    legend: plot.series.map(({ label }, i) => [tones[i], label]),
  };
}

/** The drawing of the model, with its diagram below where the lab has one. */
export function labFigure(kind: string, values: Values): Figure {
  const scene = SCENES[kind](values.x);
  if (!LABS[kind].plot) return scene;
  const plot = diagram(kind, values.x);
  return {
    ...scene,
    height: scene.height + plot.height + 8,
    label: `${scene.label} ${plot.label}`,
    body: `${scene.body}<g transform="translate(0 ${scene.height + 8})">${plot.body}</g>`,
    legend: [...scene.legend, ...plot.legend],
  };
}
