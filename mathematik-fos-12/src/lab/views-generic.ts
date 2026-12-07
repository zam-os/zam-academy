import type { LabValues } from "../model/types";
import {
  arrow,
  circle,
  clipped,
  close,
  infoBox,
  type LabView,
  line,
  num,
  open,
  Plot,
  rect,
  text,
} from "./svg";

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
      }
      const slope = readouts.fp ?? readouts.slope;
      out += infoBox(
        485,
        30,
        [
          [
            `Wert: ${Number(num(readouts, "f") || num(readouts, "value") || 0).toLocaleString("de-DE", { maximumFractionDigits: 2 })}`,
            "lab-info",
          ],
          [
            typeof slope === "number"
              ? `Änderung: ${slope.toLocaleString("de-DE", { maximumFractionDigits: 2 })}`
              : "",
            "lab-info",
          ],
        ],
        "end",
      );
      return out + close();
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
        [`Bilanz: ${num(r, "integral").toLocaleString("de-DE", { maximumFractionDigits: 2 })}`, "lab-info-big"],
        [`Mittelwert: ${num(r, "mean").toLocaleString("de-DE", { maximumFractionDigits: 2 })}`, "lab-info"],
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
    const a = p.P(v.x, v.y);
    const b = p.P(v.u, v.w);
    let out = open("Richtungsvektoren im Schrägbild einer Ebene");
    out += p.grid(1, 2);
    out += arrow(p.X(0), p.Y(0), a.x, a.y, "lab-vector-a");
    out += arrow(p.X(0), p.Y(0), b.x, b.y, "lab-vector-b");
    out += text(a.x + 7, a.y - 6, "a⃗", "lab-text-label");
    out += text(b.x + 7, b.y - 6, "b⃗", "lab-text-label");
    out += infoBox(
      485,
      30,
      [
        [`|a⃗|: ${num(r, "norm").toLocaleString("de-DE", { maximumFractionDigits: 2 })}`, "lab-info-big"],
        [`a⃗ · b⃗: ${num(r, "dot").toLocaleString("de-DE", { maximumFractionDigits: 2 })}`, "lab-info"],
        [`parallel: ${String(r.parallel)}`, "lab-info"],
      ],
      "end",
    );
    return out + close();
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
          ? `α = ${num(r, "alpha").toLocaleString("de-DE", { maximumFractionDigits: 4 })}`
          : `P(X = k) = ${num(r, "exact").toLocaleString("de-DE", { maximumFractionDigits: 4 })}`;
      out += text(260, 26, readout, "lab-info-big", "middle");
      if (!rejection) {
        out += text(
          260,
          43,
          `μ = ${num(r, "expected").toLocaleString("de-DE", { maximumFractionDigits: 2 })}; σ = ${num(r, "sigma").toLocaleString("de-DE", { maximumFractionDigits: 2 })}`,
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
  mapping: POLYNOMIAL,
  "poly-degree": INTEGRAL,
  secant: EXPONENTIAL,
  "space-points": COMPOSITE,
  "dot-product": GEOMETRY,
  "sample-space": BERNOULLI,
  conditional: DISTRIBUTION,
  counting: HYPOTHESIS,
} as const;

export type GenericKind = keyof typeof GENERIC_VIEWS;
