import type { LabValues } from "../model/types";
import { fmt } from "../exercises/format";
import {
  arrow,
  circle,
  clipped,
  close,
  handle,
  infoBox,
  type LabView,
  line,
  num,
  open,
  Plot,
  rect,
  text,
} from "./svg";
import { BOS13_VIEWS } from "./views-bos13";

const plot = () => new Plot(-4, 4, -8, 8);

function graphView(
  label: string,
  fn: (values: LabValues, x: number) => number,
): LabView {
  return {
    render: (values, readouts) => {
      const p = plot();
      let out = open(label);
      out += `<defs>${p.clip("generic-graph")}</defs>`;
      out += p.grid(1, 2);
      out += clipped("generic-graph", p.graph((x) => fn(values, x), "lab-curve"));
      const x0 = values.x0 ?? values.left ?? 0;
      const y0 = fn(values, x0);
      if (p.contains(x0, y0)) {
        out += circle(p.X(x0), p.Y(y0), 5, "lab-point");
        out += handle("P", p.X(x0), p.Y(y0), "Punkt P auf dem Graphen");
      }
      const slope = readouts.fp ?? readouts.slope;
      out += infoBox(
        485,
        30,
        [
          [
            `Wert: ${fmt(Number(num(readouts, "f") || num(readouts, "value") || 0), 2)}`,
            "lab-info",
          ],
          [
            typeof slope === "number"
              ? `Änderung: ${fmt(slope, 2)}`
              : "",
            "lab-info",
          ],
        ],
        "end",
      );
      return out + close();
    },
    handles: {
      P: {
        x: "x0",
        drag: (point) => {
          const p = plot();
          return { x0: p.invX(point.x) };
        },
      },
    },
  };
}

const POLYNOMIAL = graphView(
  "Graph einer ganzrationalen Funktion mit Ableitungswerten",
  (v, x) => v.a * x ** 3 + v.b * x ** 2 + v.c * x,
);

const INTEGRAL: LabView = {
  render: (v, r) => {
    const p = new Plot(-4, 5, -8, 12);
    const f = (x: number) => v.a * x ** 2 + v.b * x + v.c;
    const left = Math.max(p.xmin, v.left);
    const right = Math.min(p.xmax, v.right);
    const points: Array<{ x: number; y: number }> = [];
    for (let i = 0; i <= 80; i++) {
      const x = left + ((right - left) * i) / 80;
      points.push(p.P(x, f(x)));
    }
    const area =
      `M${p.X(left)} ${p.Y(0)} ` +
      points.map((point) => `L${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" ") +
      ` L${p.X(right)} ${p.Y(0)} Z`;
    let out = open("Integral und Flächenbilanz eines quadratischen Integranden");
    out += `<defs>${p.clip("integral-plot")}</defs>`;
    out += p.grid(1, 2);
    out += clipped("integral-plot", `<path d="${area}" class="lab-area" />${p.graph(f, "lab-curve")}`);
    out += line(p.X(left), p.box.y, p.X(left), p.box.y + p.box.h, "lab-guide");
    out += line(p.X(right), p.box.y, p.X(right), p.box.y + p.box.h, "lab-guide");
    out += infoBox(
      485,
      30,
      [
        [`Bilanz: ${fmt(num(r, "integral"), 2)}`, "lab-info-big"],
        [`Mittelwert: ${fmt(num(r, "mean"), 2)}`, "lab-info"],
      ],
      "end",
    );
    return out + close();
  },
};

const EXPONENTIAL = graphView(
  "Natürliche Exponentialfunktion mit Funktions- und Änderungswert",
  (v, x) => v.a * Math.exp(v.c * x) + v.y0,
);

const COMPOSITE = graphView(
  "Produkt aus linearem und exponentiellem Funktionsterm",
  (v, x) => (v.a * x + v.b) * Math.exp(v.c * x),
);

const GEOMETRY: LabView = {
  render: (v, r) => {
    const p = new Plot(-6, 6, -6, 6);
    const project = (x: number, y: number, z: number) => ({
      x: x + 0.42 * z,
      y: y + 0.28 * z,
    });
    const pa = project(v.x, v.y, v.z);
    const pb = project(v.u, v.v, v.w);
    const a = p.P(pa.x, pa.y);
    const b = p.P(pb.x, pb.y);
    let out = open("Vektoren im Schrägbild");
    out += p.grid(1, 2);
    out += arrow(p.X(0), p.Y(0), a.x, a.y, "lab-vector-a");
    out += arrow(p.X(0), p.Y(0), b.x, b.y, "lab-vector-b");
    out += text(a.x + 7, a.y - 6, "a", "lab-text-label");
    out += text(b.x + 7, b.y - 6, "b", "lab-text-label");
    if (typeof r.sumNorm === "number") {
      const ps = project(v.x + v.u, v.y + v.v, v.z + v.w);
      const s = p.P(ps.x, ps.y);
      out += arrow(p.X(0), p.Y(0), s.x, s.y, "lab-vector-c");
      if (p.contains(ps.x, ps.y)) out += text(s.x + 7, s.y - 6, "a + b", "lab-text-label");
    }
    out += handle("a", a.x, a.y, "Richtungsvektor a in der xy-Projektion verändern");
    out += handle("b", b.x, b.y, "Richtungsvektor b in der xy-Projektion verändern", "lab-handle lab-handle-b");
    out += infoBox(
      485,
      30,
      [
        [`|a|: ${fmt(num(r, "norm"), 2)}`, "lab-info-big"],
        [`a · b: ${fmt(num(r, "dot"), 2)}`, "lab-info"],
        [`parallel: ${String(r.parallel)}`, "lab-info"],
        ...(typeof r.sumNorm === "number"
          ? [
              [`|a + b|: ${fmt(num(r, "sumNorm"), 2)}`, "lab-info"] as [string, string],
              [`|a − b|: ${fmt(num(r, "diffNorm"), 2)}`, "lab-info"] as [string, string],
            ]
          : []),
      ],
      "end",
    );
    return out + close();
  },
  handles: {
    a: {
      x: "x",
      y: "y",
      drag: (point, values) => {
        const p = new Plot(-6, 6, -6, 6);
        const projected = { x: p.invX(point.x), y: p.invY(point.y) };
        return {
          x: projected.x - 0.42 * values.z,
          y: projected.y - 0.28 * values.z,
        };
      },
    },
    b: {
      x: "u",
      y: "v",
      drag: (point, values) => {
        const p = new Plot(-6, 6, -6, 6);
        const projected = { x: p.invX(point.x), y: p.invY(point.y) };
        return {
          u: projected.x - 0.42 * values.w,
          v: projected.y - 0.28 * values.w,
        };
      },
    },
  },
};

function probabilityOf(n: number, k: number, p: number): number {
  if (k < 0 || k > n) return 0;
  let coefficient = 1;
  for (let i = 1; i <= Math.min(k, n - k); i++) {
    coefficient = (coefficient * (n - i + 1)) / i;
  }
  return coefficient * p ** k * (1 - p) ** (n - k);
}

function distributionView(label: string, rejection = false): LabView {
  return {
    render: (v, r) => {
      const width = 460;
      const x0 = 30;
      const base = 300;
      const n = Math.max(1, Math.round(v.n));
      const p = v.p ?? v.p0;
      const probabilities = Array.from({ length: n + 1 }, (_, k) =>
        probabilityOf(n, k, p),
      );
      const max = Math.max(...probabilities, 0.01);
      const barWidth = width / (n + 1);
      let out = open(label);
      out += line(x0, 35, x0, base, "lab-axis");
      out += line(x0, base, x0 + width, base, "lab-axis");
      probabilities.forEach((probability, k) => {
        const height = (230 * probability) / max;
        const selected =
          rejection
            ? k >= Math.round(v.cutoff)
            : k === Math.round(v.k);
        out += rect(
          x0 + k * barWidth + 2,
          base - height,
          Math.max(2, barWidth - 4),
          height,
          selected ? "lab-bar-emphasis" : "lab-bar",
        );
        if (n <= 12 || k % 2 === 0) {
          out += text(
            x0 + (k + 0.5) * barWidth,
            base + 17,
            String(k),
            "lab-text-tick",
            "middle",
          );
        }
      });
      const readout =
        rejection
          ? `α = ${fmt(num(r, "alpha"), 4)}`
          : `P(X = k) = ${fmt(num(r, "exact"), 4)}`;
      out += text(260, 26, readout, "lab-info-big", "middle");
      if (!rejection) {
        out += text(
          260,
          43,
          `μ = ${fmt(num(r, "expected"), 2)}; σ = ${fmt(num(r, "sigma"), 2)}`,
          "lab-info",
          "middle",
        );
      }
      return out + close();
    },
  };
}

const BERNOULLI = distributionView("Binomialverteilung einer Bernoulli-Kette");
const DISTRIBUTION = distributionView(
  "Wahrscheinlichkeitsverteilung einer binomialverteilten Zufallsgröße",
);
const HYPOTHESIS = distributionView(
  "Ablehnungsbereich eines einseitigen Hypothesentests",
  true,
);

export const GENERIC_VIEWS = {
  ...BOS13_VIEWS,
  "polynomial-graph": POLYNOMIAL,
  "integral-plot": INTEGRAL,
  "exponential-graph": EXPONENTIAL,
  "composite-graph": COMPOSITE,
  "space-vectors": GEOMETRY,
  "bernoulli-distribution": BERNOULLI,
  "random-variable-distribution": DISTRIBUTION,
  "hypothesis-test": HYPOTHESIS,
} as const;

export type GenericKind = keyof typeof GENERIC_VIEWS;
