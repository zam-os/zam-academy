import { exponential } from "../curriculum/stage-1-wachstum";
import { cosine, sine, wave } from "../curriculum/stage-3-sinus";
import { factored, mixed } from "../curriculum/stage-4-polynome";
import { fmt } from "../exercises/format";
import {
  arrow,
  arcPath,
  circle,
  clipped,
  dashedLine,
  handle,
  line,
  open,
  path,
  Plot,
  rect,
  text,
  type LabView,
} from "./svg";
import { rail, railHandle, title } from "./view-helpers";

const frame = { x: 43, y: 50, w: 434, h: 248 };
const powerPlot = new Plot(-3, 5, -12, 12, frame);
const anglePlot = new Plot(-180, 540, -6.5, 6.5, frame);
const baseWavePlot = new Plot(-180, 540, -1.5, 1.5, frame);
const factorPlot = new Plot(-4, 4, -16, 16, frame);
const symPlot = new Plot(-3, 3, -20, 20, frame);

function graphAxes(
  plot: Plot,
  xStep: number,
  yStep: number,
  xLabel: string,
): string {
  const { x: left, y: top, w, h } = plot.box;
  let out = rect(left, top, w, h, "lab-plot-bg");
  const x0 = plot.X(0),
    y0 = plot.Y(0);
  for (let x = plot.xmin; x <= plot.xmax; x += xStep) {
    const sx = plot.X(x);
    out += line(sx, plot.box.y, sx, plot.box.y + plot.box.h, "lab-grid");
    if (x !== 0) out += text(sx, y0 + 16, fmt(x), "lab-text-tick", "middle");
  }
  for (
    let y = Math.ceil(plot.ymin / yStep) * yStep;
    y <= plot.ymax;
    y += yStep
  ) {
    const sy = plot.Y(y);
    out += line(left, sy, left + w, sy, "lab-grid");
    if (y !== 0) out += text(x0 - 6, sy - 3, fmt(y), "lab-text-tick", "end");
  }
  return (
    out +
    arrow(left, y0, left + w + 4, y0, "lab-axis", 1.4) +
    arrow(x0, top + h, x0, top - 4, "lab-axis", 1.4) +
    text(left + w - 4, y0 - 8, xLabel, "lab-text-axis", "end") +
    text(x0 + 8, top + 12, "y", "lab-text-axis")
  );
}

const growth: LabView = {
  handles: { x: { x: "x", drag: (p) => ({ x: powerPlot.invX(p.x) }) } },
  render({ a, b, x }) {
    const fn = (t: number) => exponential(b, a, t);
    const y = fn(x);
    const limit = Math.max(12, 12 * Math.ceil(Math.abs(y) / 9));
    const plot = new Plot(powerPlot.xmin, powerPlot.xmax, -limit, limit, frame);
    return (
      open("Graphen eines exponentiellen und eines linearen Modells") +
      title("Gleicher Start, verschiedene Entwicklung") +
      graphAxes(plot, 1, limit / 4, "Zeit x") +
      plot.clip("growth-clip") +
      clipped(
        "growth-clip",
        plot.graph(fn) + plot.lineThrough(b * (a - 1), b, "lab-curve-dashed"),
      ) +
      circle(plot.X(0), plot.Y(b), 4, "lab-point-a") +
      dashedLine(plot.X(x), plot.Y(0), plot.X(x), plot.Y(y)) +
      handle("x", plot.X(x), plot.Y(y), "Zeitpunkt auf dem Graphen") +
      text(85, 325, "Blau: exponentiell", "lab-text-a") +
      text(280, 325, "Gestrichelt: linear", "lab-text-b") +
      "</svg>"
    );
  },
};

const unitCircle: LabView = {
  handles: { angle: railHandle("angle", -180, 540) },
  render({ angle }) {
    const cx = 180,
      cy = 146,
      radius = 94;
    const x = cx + radius * cosine(angle),
      y = cy - radius * sine(angle);
    const remainder = angle % 360;
    const completeTurn =
      Math.abs(angle) >= 360 ? circle(cx, cy, 27, "lab-dashed") : "";
    const arc =
      remainder === 0
        ? ""
        : path(arcPath(cx, cy, 33, 0, remainder), "lab-angle");
    return (
      open("Einheitskreis mit Winkelschenkel und senkrechten Projektionen") +
      title("Koordinaten des Kreispunkts") +
      circle(cx, cy, radius, "lab-ghost") +
      line(60, cy, 300, cy, "lab-axis") +
      line(cx, 258, cx, 35, "lab-axis") +
      text(302, cy + 6, "x", "lab-text-axis") +
      text(cx + 9, 45, "y", "lab-text-axis") +
      line(cx, cy, x, cy, "lab-side-b") +
      line(x, cy, x, y, "lab-side-a") +
      line(cx, cy, x, y, "lab-side-c") +
      circle(x, y, 4, "lab-point-a") +
      completeTurn +
      arc +
      text(322, 106, `cos = ${fmt(cosine(angle), 3)}`, "lab-text-b") +
      text(322, 141, `sin = ${fmt(sine(angle), 3)}`, "lab-text-a") +
      text(322, 178, `Winkel: ${fmt(angle)}°`, "lab-text-small") +
      rail("angle", "Winkel in Grad", angle, -180, 540) +
      "</svg>"
    );
  },
};

function waveView(compare: boolean): LabView {
  const plot = compare ? baseWavePlot : anglePlot;
  return {
    handles: {
      angle: { x: "angle", drag: (p) => ({ angle: plot.invX(p.x) }) },
    },
    render({ angle, a, b, c, d }) {
      const fn = compare ? sine : (x: number) => wave(x, a, b, c, d);
      const other = compare
        ? plot.graph(cosine, "lab-curve-dashed")
        : plot.lineThrough(0, d, "lab-curve-dashed");
      return (
        open(
          compare
            ? "Sinusgraph und Kosinusgraph im Vergleich"
            : "Sinusgraph und Mittellinie",
        ) +
        title(
          compare ? "Sinus und Kosinus" : "Eine Welle und ihre Mittellage",
        ) +
        graphAxes(plot, 90, 1, "Winkel (°)") +
        plot.clip("wave-clip") +
        clipped("wave-clip", other + plot.graph(fn)) +
        dashedLine(plot.X(angle), plot.Y(0), plot.X(angle), plot.Y(fn(angle))) +
        (compare
          ? circle(plot.X(angle), plot.Y(cosine(angle)), 4, "lab-point-b")
          : "") +
        handle("angle", plot.X(angle), plot.Y(fn(angle)), "Messpunkt") +
        text(90, 325, "Blau: Sinus", "lab-text-a") +
        text(
          270,
          325,
          compare ? "Gestrichelt: Kosinus" : "Gestrichelt: Mittellinie",
          "lab-text-b",
        ) +
        "</svg>"
      );
    },
  };
}

const factor: LabView = {
  handles: {
    r: { x: "r", drag: (p) => ({ r: factorPlot.invX(p.x) }) },
    s: { x: "s", drag: (p) => ({ s: factorPlot.invX(p.x) }) },
  },
  render({ a, r, s, m, n }) {
    const plot = factorPlot;
    return (
      open(
        "Polynomgraph mit verschiebbaren Nullstellen und ihren Vielfachheiten",
      ) +
      title(`Grad ${m + n} · Nullstellen und Vielfachheiten`) +
      graphAxes(plot, 1, 4, "x") +
      plot.clip("factor-clip") +
      clipped(
        "factor-clip",
        plot.graph((x) => factored(x, a, r, s, m, n)),
      ) +
      dashedLine(plot.X(r), plot.Y(0), plot.X(r), 315) +
      dashedLine(plot.X(s), plot.Y(0), plot.X(s), 284) +
      handle("r", plot.X(r), 315, "Erste Nullstelle r") +
      handle("s", plot.X(s), 284, "Zweite Nullstelle s") +
      text(85, 27, `r: ${fmt(r)}`, "lab-text-a") +
      text(423, 27, `s: ${fmt(s)}`, "lab-text-b") +
      "</svg>"
    );
  },
};

const symmetry: LabView = {
  handles: { x: { x: "x", drag: (p) => ({ x: symPlot.invX(p.x) }) } },
  render({ x, q, l, d }) {
    const f = (t: number) => mixed(t, q, l, d);
    const limit = Math.max(
      20,
      20 * Math.ceil(Math.max(Math.abs(f(x)), Math.abs(f(-x))) / 16),
    );
    const plot = new Plot(symPlot.xmin, symPlot.xmax, -limit, limit, frame);
    const y = (t: number) => plot.Y(f(t));
    return (
      open("Polynomgraph im Vergleich zum Spiegelbild an der y-Achse") +
      title("Werte an gegenüberliegenden Stellen") +
      graphAxes(plot, 1, limit / 4, "x") +
      plot.clip("sym-clip") +
      clipped(
        "sym-clip",
        plot.graph((t) => f(-t), "lab-curve-dashed") + plot.graph(f),
      ) +
      dashedLine(plot.X(-x), plot.Y(0), plot.X(-x), y(-x)) +
      circle(plot.X(-x), y(-x), 5, "lab-point-b") +
      dashedLine(plot.X(x), plot.Y(0), plot.X(x), y(x)) +
      handle("x", plot.X(x), y(x), "Vergleichsstelle x") +
      text(82, 325, "Orangefarbener Punkt: f(−x)", "lab-text-b") +
      text(310, 325, "Griff: f(x)", "lab-text-a") +
      "</svg>"
    );
  },
};

export const FUNCTION_VIEWS: Record<string, LabView> = {
  growth,
  circle: unitCircle,
  "sine-cosine": waveView(true),
  wave: waveView(false),
  factor,
  symmetry,
};
