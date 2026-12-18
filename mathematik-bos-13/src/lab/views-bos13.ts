import { fmt } from "../exercises/format";
import {
  AREA_FORMS,
  MIXED_FORMS,
  areaValue,
  improperLimit,
  improperLower,
  improperValue,
  integralIntegrand,
  inverseValue,
  lnValue,
  mixedValue,
  odeValue,
  rationalValue,
  riemannValue,
  rotationValue,
} from "./forms";
import {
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
import { BOS13_GEOMETRY_VIEWS } from "./views-geometry";
import { BOS13_EXTRA_VIEWS } from "./views-extra";

const clamp01 = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const RATIONAL: LabView = {
  render: (v, r) => {
    const p = new Plot(-4, 4, -6, 6);
    const x0 = v.x0;
    const y0 = rationalValue(v, x0);
    let out = open("Graph einer gebrochenrationalen Funktion mit Asymptoten");
    out += `<defs>${p.clip("rational-plot")}</defs>`;
    out += p.grid(1, 2);
    out += line(p.X(-v.c), p.box.y, p.X(-v.c), p.box.y + p.box.h, "lab-dashed");
    out += line(p.box.x, p.Y(v.a), p.box.x + p.box.w, p.Y(v.a), "lab-dashed");
    out += clipped("rational-plot", p.graph((x) => rationalValue(v, x), "lab-curve"));
    if (p.contains(x0, y0)) {
      out += circle(p.X(x0), p.Y(y0), 5, "lab-point");
      out += handle("P", p.X(x0), p.Y(y0), "Stelle x₀ auf dem Graphen");
    }
    out += infoBox(
      500,
      30,
      [
        [`f(x₀): ${fmt(num(r, "value"), 2)}`, "lab-info-big"],
        [`f′(x₀): ${fmt(num(r, "slope"), 2)}`, "lab-info"],
        [`Polstelle: x = ${fmt(-v.c, 2)}`, "lab-info"],
      ],
      "end",
    );
    return out + close();
  },
  handles: {
    P: {
      x: "x0",
      drag: (point) => {
        const p = new Plot(-4, 4, -6, 6);
        return { x0: p.invX(point.x) };
      },
    },
  },
};

const LN: LabView = {
  render: (v, r) => {
    const p = new Plot(-1, 5, -6, 6);
    const x0 = v.x0;
    const y0 = lnValue(v, x0);
    let out = open("Graph einer Logarithmusfunktion mit senkrechter Asymptote");
    out += `<defs>${p.clip("ln-plot")}</defs>`;
    out += p.grid(1, 2);
    out += line(p.X(0), p.box.y, p.X(0), p.box.y + p.box.h, "lab-dashed");
    out += clipped("ln-plot", p.graph((x) => (x > 0 ? lnValue(v, x) : Number.NaN), "lab-curve"));
    if (p.contains(x0, y0)) {
      out += circle(p.X(x0), p.Y(y0), 5, "lab-point");
      out += handle("P", p.X(x0), p.Y(y0), "Stelle x₀ auf dem Graphen");
    }
    out += infoBox(
      500,
      30,
      [
        [`f(x₀): ${fmt(num(r, "value"), 2)}`, "lab-info-big"],
        [`f′(x₀): ${fmt(num(r, "slope"), 2)}`, "lab-info"],
        [`Asymptote: x = 0`, "lab-info"],
      ],
      "end",
    );
    return out + close();
  },
  handles: {
    P: {
      x: "x0",
      drag: (point) => {
        const p = new Plot(-1, 5, -6, 6);
        return { x0: p.invX(point.x) };
      },
    },
  },
};

const INVERSE: LabView = {
  render: (v, r) => {
    const p = new Plot(-4, 4, -4, 4);
    const x0 = v.x0;
    const y0 = inverseValue(v, x0);
    let out = open("Graph einer Funktion und ihrer Umkehrfunktion");
    out += `<defs>${p.clip("inverse-plot")}</defs>`;
    out += p.grid(1, 1);
    out += clipped("inverse-plot", p.lineThrough(1, 0, "lab-dashed"));
    out += clipped("inverse-plot", p.lineThrough(v.a, v.b, "lab-curve"));
    out += clipped("inverse-plot", p.lineThrough(1 / v.a, -v.b / v.a, "lab-curve-2"));
    if (p.contains(x0, y0)) {
      out += circle(p.X(x0), p.Y(y0), 5, "lab-point");
      out += handle("P", p.X(x0), p.Y(y0), "Stelle x₀ auf dem Graphen von f");
    }
    if (p.contains(y0, x0)) out += circle(p.X(y0), p.Y(x0), 4, "lab-point-ok");
    out += infoBox(
      500,
      30,
      [
        [`f(x₀): ${fmt(num(r, "value"), 2)}`, "lab-info-big"],
        [`f⁻¹(x₀): ${fmt(num(r, "inverseValue"), 2)}`, "lab-info"],
        [`Steigung f⁻¹: ${fmt(num(r, "inverseSlope"), 2)}`, "lab-info"],
      ],
      "end",
    );
    return out + close();
  },
  handles: {
    P: {
      x: "x0",
      drag: (point) => {
        const p = new Plot(-4, 4, -4, 4);
        return { x0: p.invX(point.x) };
      },
    },
  },
};

const RIEMANN: LabView = {
  render: (v, r) => {
    const p = new Plot(0, 4.3, -1, 22);
    const n = Math.max(1, Math.round(v.n));
    const dx = v.right / n;
    let out = open("Ober- und Untersumme mit Rechtecken unter einer Parabel");
    out += `<defs>${p.clip("riemann-plot")}</defs>`;
    out += p.grid(1, 4);
    for (let i = 0; i < n; i++) {
      const xLeft = i * dx;
      const height = clamp01(riemannValue(v, xLeft), 0, p.ymax);
      const top = p.Y(height);
      const base = p.Y(0);
      out += clipped(
        "riemann-plot",
        rect(p.X(xLeft), top, p.X(xLeft + dx) - p.X(xLeft), base - top, i % 2 === 0 ? "lab-bar-a" : "lab-bar-b"),
      );
    }
    out += clipped("riemann-plot", p.graph((x) => riemannValue(v, x), "lab-curve"));
    out += line(p.X(v.right), p.box.y, p.X(v.right), p.box.y + p.box.h, "lab-guide");
    out += infoBox(
      500,
      26,
      [
        [`Untersumme: ${fmt(num(r, "lower"), 3)}`, "lab-info"],
        [`Obersumme: ${fmt(num(r, "upper"), 3)}`, "lab-info-big"],
        [`Exakt: ${fmt(num(r, "exact"), 3)}`, "lab-info"],
      ],
      "end",
    );
    return out + close();
  },
};

const INTEGRAL_FUNCTION: LabView = {
  render: (v, r) => {
    const p = new Plot(-2.5, 3.5, -3, 8);
    const left = v.left;
    const x0 = v.x0;
    const a = Math.min(left, x0);
    const b = Math.max(left, x0);
    const points: Array<{ x: number; y: number }> = [];
    for (let i = 0; i <= 60; i++) {
      const x = a + ((b - a) * i) / 60;
      const y = Math.max(-3, Math.min(8, integralIntegrand(v, x)));
      points.push(p.P(x, y));
    }
    const area =
      `M${p.X(a)} ${p.Y(0)} ` +
      points.map((pt) => `L${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(" ") +
      ` L${p.X(b)} ${p.Y(0)} Z`;
    let out = open("Integralfunktion als orientierter Flächeninhalt");
    out += `<defs>${p.clip("intfun-plot")}</defs>`;
    out += p.grid(1, 2);
    out += clipped("intfun-plot", `<path d="${area}" class="lab-area" />${p.graph((x) => integralIntegrand(v, x), "lab-curve")}`);
    out += line(p.X(left), p.box.y, p.X(left), p.box.y + p.box.h, "lab-guide");
    out += line(p.X(x0), p.box.y, p.X(x0), p.box.y + p.box.h, "lab-guide");
    const y0 = integralIntegrand(v, x0);
    if (p.contains(x0, y0)) {
      out += circle(p.X(x0), p.Y(y0), 5, "lab-point");
      out += handle("P", p.X(x0), p.Y(y0), "Obere Grenze x₀ verschieben");
    }
    out += infoBox(
      500,
      26,
      [
        [`F(x₀): ${fmt(num(r, "F"), 3)}`, "lab-info-big"],
        [`f(x₀): ${fmt(num(r, "f"), 3)}`, "lab-info"],
      ],
      "end",
    );
    return out + close();
  },
  handles: {
    P: {
      x: "x0",
      drag: (point) => {
        const p = new Plot(-2.5, 3.5, -3, 8);
        return { x0: p.invX(point.x) };
      },
    },
  },
};

const MIXED: LabView = {
  render: (v, r) => {
    const p = new Plot(-3, 4, -8, 8);
    const x0 = v.x0;
    const y0 = mixedValue(v, x0);
    let out = open(`Graph einer verknüpften Funktion: ${MIXED_FORMS[Math.round(v.form)]}`);
    out += `<defs>${p.clip("mixed-plot")}</defs>`;
    out += p.grid(1, 2);
    out += clipped("mixed-plot", p.graph((x) => mixedValue(v, x), "lab-curve"));
    if (p.contains(x0, y0)) {
      out += circle(p.X(x0), p.Y(y0), 5, "lab-point");
      out += handle("P", p.X(x0), p.Y(y0), "Stelle x₀ auf dem Graphen");
    }
    out += infoBox(
      500,
      28,
      [
        [`f(x₀): ${fmt(num(r, "value"), 2)}`, "lab-info-big"],
        [`f′(x₀): ${fmt(num(r, "slope"), 2)}`, "lab-info"],
        [`f″(x₀): ${fmt(num(r, "curvature"), 2)}`, "lab-info"],
      ],
      "end",
    );
    return out + close();
  },
  handles: {
    P: {
      x: "x0",
      drag: (point) => {
        const p = new Plot(-3, 4, -8, 8);
        return { x0: p.invX(point.x) };
      },
    },
  },
};

const AREA: LabView = {
  render: (v, r) => {
    const p = new Plot(0.3, 4.3, -8, 8);
    const left = v.left;
    const right = v.right;
    const points: Array<{ x: number; y: number }> = [];
    for (let i = 0; i <= 70; i++) {
      const x = left + ((right - left) * i) / 70;
      const y = clamp01(areaValue(v, x), -8, 8);
      points.push(p.P(x, y));
    }
    const area =
      `M${p.X(left)} ${p.Y(0)} ` +
      points.map((pt) => `L${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(" ") +
      ` L${p.X(right)} ${p.Y(0)} Z`;
    let out = open(`Bestimmtes Integral und Flächenbilanz: ${AREA_FORMS[Math.round(v.form)]}`);
    out += `<defs>${p.clip("area-plot")}</defs>`;
    out += p.grid(1, 2);
    out += clipped(
      "area-plot",
      `<path d="${area}" class="lab-area" />${p.graph((x) => areaValue(v, x), "lab-curve")}`,
    );
    out += line(p.X(left), p.box.y, p.X(left), p.box.y + p.box.h, "lab-guide");
    out += line(p.X(right), p.box.y, p.X(right), p.box.y + p.box.h, "lab-guide");
    out += infoBox(
      500,
      28,
      [
        [`Flächenbilanz: ${fmt(num(r, "area"), 3)}`, "lab-info-big"],
        [`f(Mitte): ${fmt(num(r, "midValue"), 3)}`, "lab-info"],
      ],
      "end",
    );
    return out + close();
  },
};

const IMPROPER: LabView = {
  render: (v, r) => {
    const p = new Plot(0, 8.3, -0.4, 3);
    const lower = improperLower(v);
    const B = v.B;
    const points: Array<{ x: number; y: number }> = [];
    for (let i = 0; i <= 60; i++) {
      const x = Math.max(0.06, lower + ((B - lower) * i) / 60);
      const y = clamp01(improperValue(v, x), -0.4, 3);
      points.push(p.P(x, y));
    }
    const area =
      `M${p.X(lower)} ${p.Y(0)} ` +
      points.map((pt) => `L${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(" ") +
      ` L${p.X(B)} ${p.Y(0)} Z`;
    let out = open("Uneigentliches Integral mit endlicher oder unendlicher Fläche");
    out += `<defs>${p.clip("improper-plot")}</defs>`;
    out += p.grid(1, 1);
    out += clipped(
      "improper-plot",
      `<path d="${area}" class="lab-area" />${p.graph((x) => (x > 0.04 ? improperValue(v, x) : Number.NaN), "lab-curve")}`,
    );
    out += line(p.X(B), p.box.y, p.X(B), p.box.y + p.box.h, "lab-guide");
    const limit = improperLimit(v);
    const limitText = typeof limit === "number" ? fmt(limit, 3) : String(limit);
    out += infoBox(
      500,
      28,
      [
        [`Bis B: ${fmt(num(r, "tail"), 3)}`, "lab-info-big"],
        [`Grenzwert: ${limitText}`, "lab-info"],
        [`endlich: ${String(r.converges)}`, "lab-info"],
      ],
      "end",
    );
    return out + close();
  },
};

const ROTATION: LabView = {
  render: (v, r) => {
    const p = new Plot(-0.4, 4.4, -4.2, 4.2);
    const b = v.b;
    let out = open("Rotationskörper einer Kurve um die x-Achse");
    out += `<defs>${p.clip("rotation-plot")}</defs>`;
    out += p.grid(1, 2);
    const upper: Array<{ x: number; y: number }> = [];
    const lower: Array<{ x: number; y: number }> = [];
    for (let i = 0; i <= 60; i++) {
      const x = (b * i) / 60;
      const y = rotationValue(v, x);
      upper.push(p.P(x, y));
      lower.push(p.P(x, -y));
    }
    const solid =
      `M${p.X(0)} ${p.Y(0)} ` +
      upper.map((pt) => `L${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(" ") +
      " " +
      [...lower].reverse().map((pt) => `L${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(" ") +
      " Z";
    out += clipped("rotation-plot", `<path d="${solid}" class="lab-area" />`);
    out += clipped("rotation-plot", p.graph((x) => (x >= 0 && x <= b ? rotationValue(v, x) : Number.NaN), "lab-curve"));
    out += clipped("rotation-plot", p.graph((x) => (x >= 0 && x <= b ? -rotationValue(v, x) : Number.NaN), "lab-dashed"));
    out += line(p.X(b), p.Y(-rotationValue(v, b)), p.X(b), p.Y(rotationValue(v, b)), "lab-guide");
    const handleY = p.Y(0);
    out += handle("B", p.X(b), handleY, "Obere Grenze b verschieben");
    out += infoBox(
      500,
      28,
      [
        [`V: ${fmt(num(r, "volume"), 3)}`, "lab-info-big"],
        [`Radius bei b: ${fmt(num(r, "radius"), 3)}`, "lab-info"],
      ],
      "end",
    );
    return out + close();
  },
  handles: {
    B: {
      x: "b",
      drag: (point) => {
        const p = new Plot(-0.4, 4.4, -4.2, 4.2);
        return { b: p.invX(point.x) };
      },
    },
  },
};

const ODE: LabView = {
  render: (v, r) => {
    const p = new Plot(-0.5, 4.5, -1, 12);
    const t = v.t;
    const y = odeValue(v, t);
    let out = open("Lösungskurve einer gewöhnlichen Differenzialgleichung y′ = k·y");
    out += `<defs>${p.clip("ode-plot")}</defs>`;
    out += p.grid(1, 3);
    out += clipped("ode-plot", p.graph((x) => odeValue(v, x), "lab-curve"));
    if (p.contains(t, y)) {
      out += circle(p.X(t), p.Y(y), 5, "lab-point");
      out += handle("P", p.X(t), p.Y(y), "Zeitpunkt t verschieben");
    }
    out += infoBox(
      500,
      28,
      [
        [`y(t): ${fmt(num(r, "value"), 3)}`, "lab-info-big"],
        [`y′(t): ${fmt(num(r, "slope"), 3)}`, "lab-info"],
        [`k: ${fmt(v.k, 2)}`, "lab-info"],
      ],
      "end",
    );
    return out + close();
  },
  handles: {
    P: {
      x: "t",
      drag: (point) => {
        const p = new Plot(-0.5, 4.5, -1, 12);
        return { t: p.invX(point.x) };
      },
    },
  },
};

const FREQUENCY: LabView = {
  render: (v, r) => {
    const k = Math.round(v.k);
    const n = Math.round(v.n);
    const rest = Math.max(0, n - k);
    const base = 280;
    const maxHeight = 190;
    const h1 = n > 0 ? (maxHeight * k) / n : 0;
    const h2 = n > 0 ? (maxHeight * rest) / n : 0;
    let out = open("Absolute und relative Häufigkeit bei n Versuchen");
    out += line(60, base + 20, 460, base + 20, "lab-axis");
    out += rect(150, base - h1, 80, Math.max(1, h1), "lab-bar-a");
    out += rect(290, base - h2, 80, Math.max(1, h2), "lab-bar-b");
    out += text(190, base + 38, `Treffer: ${k}`, "lab-text", "middle");
    out += text(330, base + 38, `Nieten: ${rest}`, "lab-text", "middle");
    out += text(260, 40, `relative Häufigkeit: ${fmt(num(r, "relative"), 3)}`, "lab-info-big", "middle");
    out += text(260, 62, `n = ${n} Versuche`, "lab-info", "middle");
    return out + close();
  },
};

const TREE: LabView = {
  render: (v, r) => {
    const pA = v.pA;
    const pBA = v.pBA;
    const pBnA = v.pBnA;
    const notA = 1 - pA;
    const notB_GivenA = 1 - pBA;
    const notB_GivenNotA = 1 - pBnA;
    let out = open("Zweistufiges Baumdiagramm mit Pfadwahrscheinlichkeiten");
    const root = { x: 50, y: 180 };
    const aNode = { x: 250, y: 90 };
    const naNode = { x: 250, y: 270 };
    const ab = { x: 470, y: 45 };
    const anb = { x: 470, y: 135 };
    const nab = { x: 470, y: 225 };
    const nanb = { x: 470, y: 315 };
    out += line(root.x, root.y, aNode.x, aNode.y, "lab-ink");
    out += line(root.x, root.y, naNode.x, naNode.y, "lab-ink");
    out += line(aNode.x, aNode.y, ab.x, ab.y, "lab-ink");
    out += line(aNode.x, aNode.y, anb.x, anb.y, "lab-ink");
    out += line(naNode.x, naNode.y, nab.x, nab.y, "lab-ink");
    out += line(naNode.x, naNode.y, nanb.x, nanb.y, "lab-ink");
    out += text(140, 120, `A: ${fmt(pA, 2)}`, "lab-text");
    out += text(140, 245, `Ā: ${fmt(notA, 2)}`, "lab-text");
    out += text(360, 55, `B|A: ${fmt(pBA, 2)}`, "lab-text-small");
    out += text(360, 140, `B̄|A: ${fmt(notB_GivenA, 2)}`, "lab-text-small");
    out += text(360, 230, `B|Ā: ${fmt(pBnA, 2)}`, "lab-text-small");
    out += text(360, 318, `B̄|Ā: ${fmt(notB_GivenNotA, 2)}`, "lab-text-small");
    out += text(475, 40, "AB", "lab-text-small");
    out += text(475, 130, "AB̄", "lab-text-small");
    out += text(475, 220, "ĀB", "lab-text-small");
    out += text(475, 310, "ĀB̄", "lab-text-small");
    out += infoBox(
      500,
      155,
      [
        [`P(A∩B): ${fmt(num(r, "pAB"), 3)}`, "lab-info"],
        [`P(B): ${fmt(num(r, "pB"), 3)}`, "lab-info"],
      ],
      "end",
    );
    return out + close();
  },
};

const CONTINGENCY: LabView = {
  render: (v, r) => {
    const n11 = Math.round(v.n11);
    const n10 = Math.round(v.n10);
    const n01 = Math.round(v.n01);
    const n00 = Math.round(v.n00);
    const total = n11 + n10 + n01 + n00;
    const rowA = n11 + n10;
    const rowNotA = n01 + n00;
    const colB = n11 + n01;
    const colNotB = n10 + n00;
    let out = open("Vierfeldertafel mit Randhäufigkeiten");
    const x0 = 60;
    const y0 = 60;
    const cellW = 120;
    const cellH = 55;
    out += text(x0 + cellW * 1.5, y0 - 12, "B", "lab-text", "middle");
    out += text(x0 + cellW * 2.5, y0 - 12, "B̄", "lab-text", "middle");
    out += text(x0 + cellW * 3.5, y0 - 12, "Summe", "lab-text", "middle");
    out += text(x0 - 14, y0 + cellH * 0.5 + 4, "A", "lab-text", "end");
    out += text(x0 - 14, y0 + cellH * 1.5 + 4, "Ā", "lab-text", "end");
    out += text(x0 - 14, y0 + cellH * 2.5 + 4, "Summe", "lab-text", "end");
    const cells = [
      [n11, n10, rowA],
      [n01, n00, rowNotA],
      [colB, colNotB, total],
    ];
    cells.forEach((row, rowIndex) => {
      row.forEach((value, colIndex) => {
        out += rect(x0 + colIndex * cellW, y0 + rowIndex * cellH, cellW, cellH, "lab-plot-bg");
        out += text(x0 + colIndex * cellW + cellW / 2, y0 + rowIndex * cellH + cellH / 2 + 5, String(value), "lab-text", "middle");
      });
    });
    out += text(260, 255, `P(A|B): ${fmt(num(r, "pA_B"), 3)}`, "lab-info-big", "middle");
    out += text(260, 280, `P(A): ${fmt(num(r, "pA"), 3)}   P(A∩B): ${fmt(num(r, "pAB"), 3)}`, "lab-info", "middle");
    out += text(260, 305, `unabhängig: ${String(r.independent)}`, "lab-info", "middle");
    return out + close();
  },
};

const COUNT: LabView = {
  render: (v, r) => {
    const values = [num(r, "perms"), num(r, "variations"), num(r, "combinations")];
    const labels = ["Permutationen n!", "Variationen V(n,k)", "Kombinationen C(n,k)"];
    const maxLog = Math.max(1, ...values.map((value) => Math.log10(Math.max(1, value + 1))));
    let out = open("Anzahl der Möglichkeiten: Permutationen, Variationen, Kombinationen");
    values.forEach((value, index) => {
      const y = 70 + index * 78;
      const width = value > 0 ? (330 * Math.log10(value + 1)) / maxLog : 2;
      out += text(30, y + 20, labels[index], "lab-text-small");
      out += rect(30, y + 28, Math.max(2, width), 22, `lab-bar-${index === 0 ? "a" : index === 1 ? "b" : "ok"}`);
      out += text(40 + Math.max(35, width), y + 45, fmt(value, 0), "lab-text");
    });
    out += text(260, 315, `n = ${Math.round(v.n)}, k = ${Math.round(v.k)}`, "lab-info", "middle");
    return out + close();
  },
};

const LINEAR_SYSTEM: LabView = {
  render: (v, r) => {
    const p = new Plot(-6, 6, -6, 6);
    let out = open("Lineares Gleichungssystem als zwei Geraden mit Schnittpunkt");
    out += `<defs>${p.clip("lgs-plot")}</defs>`;
    out += p.grid(1, 2);
    if (Math.abs(v.a) > 1e-9) {
      out += clipped("lgs-plot", p.graph((x) => (v.b - x) / v.a, "lab-curve"));
    } else {
      out += line(p.X(v.b), p.box.y, p.X(v.b), p.box.y + p.box.h, "lab-curve");
    }
    out += clipped("lgs-plot", p.graph((x) => (v.d - v.c * x) / 3, "lab-curve-2"));
    const det = 3 - v.a * v.c;
    const x = (3 * v.b - v.a * v.d) / det;
    const y = (v.d - v.c * v.b) / det;
    if (p.contains(x, y)) out += circle(p.X(x), p.Y(y), 5, "lab-point");
    out += infoBox(
      500,
      28,
      [
        [`x = ${fmt(num(r, "x"), 2)}`, "lab-info-big"],
        [`y = ${fmt(num(r, "y"), 2)}`, "lab-info"],
        [`det = ${fmt(num(r, "det"), 2)}`, "lab-info"],
      ],
      "end",
    );
    return out + close();
  },
};

export const BOS13_VIEWS = {
  ...BOS13_GEOMETRY_VIEWS,
  ...BOS13_EXTRA_VIEWS,
  "rational-graph": RATIONAL,
  "ln-graph": LN,
  "inverse-graph": INVERSE,
  "riemann-sum": RIEMANN,
  "integral-function": INTEGRAL_FUNCTION,
  "mixed-graph": MIXED,
  "area-lab": AREA,
  "improper-lab": IMPROPER,
  "rotation-lab": ROTATION,
  "ode-graph": ODE,
  "frequency-lab": FREQUENCY,
  "tree-lab": TREE,
  "contingency-table": CONTINGENCY,
  "count-lab": COUNT,
  "linear-system": LINEAR_SYSTEM,
} as const;
