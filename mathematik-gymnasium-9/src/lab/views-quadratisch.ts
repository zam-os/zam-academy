import { factorForm, fmt, linear, paren, point, quadratic, vertexForm } from "../exercises/format";
import {
  lineHyperbola,
  parabolaThrough,
  solveQuadratic,
  vertexFormZeros,
} from "../curriculum/math";
import {
  circle,
  clipped,
  dashedLine,
  handle,
  infoBox,
  line,
  open,
  Plot,
  rect,
  text,
  type LabView,
} from "./svg";
import { coordinateHandle, rail, railHandle, title } from "./view-helpers";

/** Lab views for Stage 2: Quadratische Funktionen (LB 2.1 and LB 2.2). */

const stdPlot = () => new Plot(-6, 6, -6, 8, { x: 20, y: 40, w: 300, h: 286 });

function zeroDots(plot: Plot, zeros: number[]): string {
  return zeros
    .filter((z) => plot.contains(z, 0))
    .map((z) => circle(plot.X(z), plot.Y(0), 5, "lab-point-ok"))
    .join("");
}

const parabolaAde: LabView = {
  render(v) {
    const plot = stdPlot();
    let out = open("Parabel mit den Parametern a, d und e");
    out += title(v.a === 0 ? "a = 0: keine Parabel" : `y = ${vertexForm(v.a, -v.d, v.e)}`);
    out += plot.grid(1, 2, "x", "y");
    out += clipped(
      "ade-clip",
      plot.clip("ade-clip") +
        plot.graph((x) => x * x, "lab-ghost") +
        plot.graph((x) => v.a * (x + v.d) ** 2 + v.e, "lab-curve"),
    );
    out += handle("s", plot.X(-v.d), plot.Y(v.e), "Scheitel S");
    out += infoBox(505, 80, [
      [`S${point(-v.d, v.e, 0)}`, "lab-text-big"],
      [`a = ${fmt(v.a, 1)}`, "lab-text-a"],
      [v.a === 0 ? "Gerade" : v.a > 0 ? "nach oben geöffnet" : "nach unten geöffnet", "lab-text"],
      [v.a === 0 ? "" : Math.abs(v.a) > 1 ? "schmaler als y = x²" : Math.abs(v.a) < 1 ? "breiter als y = x²" : "Form der Normalparabel", "lab-text-muted"],
    ], "end");
    return out + "</svg>";
  },
  handles: {
    s: coordinateHandle("d", "e", (p) => ({ x: -stdPlot().invX(p.x), y: stdPlot().invY(p.y) })),
  },
};

const parabolaZeros: LabView = {
  render(v) {
    const plot = stdPlot();
    const zeros = vertexFormZeros(v.a, v.d, v.e);
    let out = open("Parabel und ihre Nullstellen");
    out += title(`${vertexForm(v.a, -v.d, v.e)} = 0`);
    out += plot.grid(1, 2, "x", "y");
    out += clipped("pz-clip", plot.clip("pz-clip") + plot.graph((x) => v.a * (x + v.d) ** 2 + v.e, "lab-curve"));
    out += zeroDots(plot, zeros);
    out += handle("s", plot.X(-v.d), plot.Y(v.e), "Scheitel S");
    out += infoBox(505, 80, [
      [`${zeros.length} Nullstelle${zeros.length === 1 ? "" : "n"}`, "lab-text-big"],
      [zeros.length === 0 ? "L = { }" : `x = ${zeros.map((z) => fmt(z, 2)).join("; ")}`, "lab-text-ok"],
      [`(x + d)² = −e/a = ${fmt(-v.e / v.a, 2)}`, "lab-text-small"],
    ], "end");
    return out + "</svg>";
  },
  handles: {
    s: coordinateHandle("d", "e", (p) => ({ x: -stdPlot().invX(p.x), y: stdPlot().invY(p.y) })),
  },
};

const csPlot = () => new Plot(-6, 6, -12, 8, { x: 20, y: 40, w: 300, h: 286 });

const completingSquare: LabView = {
  render(v) {
    const plot = csPlot();
    const h = -v.b / 2;
    const k = v.c - (v.b / 2) ** 2;
    let out = open("Quadratische Ergänzung am Graphen");
    out += title(`y = ${quadratic(1, v.b, v.c)}`);
    out += plot.grid(1, 2, "x", "y");
    out += clipped("cs-clip", plot.clip("cs-clip") + plot.graph((x) => x * x + v.b * x + v.c, "lab-curve"));
    out += dashedLine(plot.X(h), plot.Y(-12), plot.X(h), plot.Y(8), "lab-asymptote");
    out += handle("s", plot.X(h), plot.Y(k), "Scheitel S");
    out += infoBox(505, 70, [
      [`x² ${v.b < 0 ? "−" : "+"} ${fmt(Math.abs(v.b), 0)}x + ${fmt((v.b / 2) ** 2, 0)} − ${fmt((v.b / 2) ** 2, 0)} ${v.c < 0 ? "−" : "+"} ${fmt(Math.abs(v.c), 0)}`, "lab-text-small"],
      [`= ${vertexForm(1, h, k)}`, "lab-text"],
      [`S${point(h, k, 0)}`, "lab-text-big"],
    ], "end");
    return out + "</svg>";
  },
  handles: {
    s: coordinateHandle("b", "c", (p) => {
      const plot = csPlot();
      const b = Math.round(-plot.invX(p.x)) * 2;
      return { x: b, y: plot.invY(p.y) + (b / 2) ** 2 };
    }),
  },
};

const parabolaProperties: LabView = {
  render(v) {
    const plot = stdPlot();
    const f = (x: number) => v.a * (x - v.xs) ** 2 + v.ys;
    const fx = f(v.x);
    let out = open("Eigenschaften einer Parabel");
    out += title(`f(x) = ${vertexForm(v.a, v.xs, v.ys)}`);
    out += plot.grid(1, 2, "x", "y");
    out += clipped("pp-clip", plot.clip("pp-clip") + plot.graph(f, "lab-curve"));
    out += dashedLine(plot.X(v.x), plot.Y(0), plot.X(v.x), plot.Y(Math.max(-6, Math.min(8, fx))));
    out += handle("s", plot.X(v.xs), plot.Y(v.ys), "Scheitel S");
    if (plot.contains(v.x, fx)) out += handle("p", plot.X(v.x), plot.Y(fx), "Prüfpunkt", "lab-handle lab-handle-b");
    else out += handle("p", plot.X(v.x), plot.Y(0), "Prüfstelle", "lab-handle lab-handle-b");
    out += infoBox(505, 80, [
      [`f(${fmt(v.x, 1)}) = ${fmt(fx, 2)}`, fx < 0 ? "lab-text-bad" : "lab-text-ok"],
      [fx > 0 ? "positiv" : fx < 0 ? "negativ" : "Nullstelle", "lab-text"],
      [v.a > 0 ? `W = [${fmt(v.ys, 0)}; ∞[` : `W = ]−∞; ${fmt(v.ys, 0)}]`, "lab-text-big"],
      [`Sy(0 | ${fmt(f(0), 2)})`, "lab-text-small"],
    ], "end");
    return out + "</svg>";
  },
  handles: {
    s: coordinateHandle("xs", "ys", (p) => ({ x: stdPlot().invX(p.x), y: stdPlot().invY(p.y) })),
    p: { x: "x", drag: (p) => ({ x: stdPlot().invX(p.x) }) },
  },
};

const discriminant: LabView = {
  render(v) {
    const plot = new Plot(-6, 6, -8, 8, { x: 20, y: 40, w: 300, h: 286 });
    const zeros = solveQuadratic(v.a, v.b, v.c);
    const D = v.b * v.b - 4 * v.a * v.c;
    let out = open("Parabel und Diskriminante");
    out += title(`${quadratic(v.a, v.b, v.c)} = 0`);
    out += plot.grid(1, 2, "x", "y");
    out += clipped("disc-clip", plot.clip("disc-clip") + plot.graph((x) => v.a * x * x + v.b * x + v.c, "lab-curve"));
    out += zeroDots(plot, zeros);
    out += handle("c", plot.X(0), plot.Y(v.c), "y-Achsenabschnitt c");
    out += infoBox(505, 80, [
      [`D = ${fmt(v.b * v.b, 0)} − 4 · ${paren(v.a, 1)} · ${paren(v.c, 0)}`, "lab-text-small"],
      [`D = ${fmt(D, 2)}`, "lab-text-big"],
      [D > 0 ? "zwei Lösungen" : D === 0 ? "genau eine Lösung" : "keine Lösung", D < 0 ? "lab-text-bad" : "lab-text-ok"],
    ], "end");
    return out + "</svg>";
  },
  handles: {
    c: { y: "c", drag: (p) => ({ c: new Plot(-6, 6, -8, 8, { x: 20, y: 40, w: 300, h: 286 }).invY(p.y) }) },
  },
};

const smPlot = () => new Plot(-5, 5, -4, 10, { x: 20, y: 40, w: 300, h: 286 });

const solutionMethods: LabView = {
  render(v) {
    const plot = smPlot();
    const sq = v.mode === 0;
    const sols = sq ? (v.k < 0 ? [] : v.k === 0 ? [0] : [-Math.sqrt(v.k), Math.sqrt(v.k)]) : v.m === 0 ? [0] : [0, v.m];
    let out = open("Parabel y gleich x Quadrat und eine Gerade");
    out += title(sq ? `x² = ${fmt(v.k, 0)}` : `x² = ${fmt(v.m, 0)} · x  ⇔  x · (x ${v.m < 0 ? "+" : "−"} ${fmt(Math.abs(v.m), 0)}) = 0`);
    out += plot.grid(1, 2, "x", "y");
    out += clipped(
      "sm-clip",
      plot.clip("sm-clip") + plot.graph((x) => x * x, "lab-curve") + (sq ? plot.lineThrough(0, v.k, "lab-curve-2") : plot.lineThrough(v.m, 0, "lab-curve-2")),
    );
    for (const s of sols) if (plot.contains(s, s * s)) out += circle(plot.X(s), plot.Y(s * s), 5, "lab-point-ok");
    if (sq) out += handle("k", plot.X(0), plot.Y(v.k), "Höhe k der Geraden");
    else out += handle("m", plot.X(1), plot.Y(v.m), "Steigung m der Geraden");
    out += infoBox(505, 80, [
      [`${sols.length} Lösung${sols.length === 1 ? "" : "en"}`, "lab-text-big"],
      [sols.length === 0 ? "L = { }" : `x = ${sols.map((s) => fmt(s, 2)).join("; ")}`, "lab-text-ok"],
      [sq ? "Wurzelziehen: x = ±√k" : "Ausklammern: x = 0 oder x = m", "lab-text-small"],
    ], "end");
    return out + "</svg>";
  },
  handles: {
    k: { y: "k", drag: (p) => ({ k: smPlot().invY(p.y) }) },
    m: { y: "m", drag: (p) => ({ m: smPlot().invY(p.y) }) },
  },
};

const tfPlot = () => new Plot(-5, 5, -10, 10, { x: 20, y: 40, w: 300, h: 286 });

const threeForms: LabView = {
  render(v) {
    const plot = tfPlot();
    const f = (x: number) => v.a * (x - v.x1) * (x - v.x2);
    const xs = (v.x1 + v.x2) / 2;
    const ys = f(xs);
    let out = open("Eine Parabel in drei Darstellungsformen");
    out += title(`y = ${factorForm(v.a, v.x1, v.x2)}`);
    out += plot.grid(1, 2, "x", "y");
    out += clipped("tf-clip", plot.clip("tf-clip") + plot.graph(f, "lab-curve"));
    if (plot.contains(xs, ys)) out += circle(plot.X(xs), plot.Y(ys), 5, "lab-point-b");
    if (plot.contains(0, f(0))) out += circle(plot.X(0), plot.Y(f(0)), 5, "lab-point-a");
    out += handle("x1", plot.X(v.x1), plot.Y(0), "Nullstelle x₁");
    out += handle("x2", plot.X(v.x2), plot.Y(0), "Nullstelle x₂");
    out += infoBox(505, 70, [
      ["Nullstellenform:", "lab-text-small"],
      [`x₁ = ${fmt(v.x1, 0)}, x₂ = ${fmt(v.x2, 0)}`, "lab-text-ok"],
      ["Scheitelpunktform:", "lab-text-small"],
      [`y = ${vertexForm(v.a, xs, ys)}`, "lab-text-b"],
      ["allgemeine Form:", "lab-text-small"],
      [`y = ${quadratic(v.a, -v.a * (v.x1 + v.x2), v.a * v.x1 * v.x2)}`, "lab-text-a"],
    ], "end");
    return out + "</svg>";
  },
  handles: {
    x1: { x: "x1", drag: (p) => ({ x1: tfPlot().invX(p.x) }) },
    x2: { x: "x2", drag: (p) => ({ x2: tfPlot().invX(p.x) }) },
  },
};

// ─── LB 2.2 ─────────────────────────────────────────────────────────────────

/** The fixed system of the Gauß lab: I x + y + z = 6, II 2x + 3y + z = 11, III 3x + y + 2z = 11. */
export const GAUSS_ROWS = [
  [1, 1, 1, 6],
  [2, 3, 1, 11],
  [3, 1, 2, 11],
];

export function gaussRows(v: Record<string, number>): number[][] {
  const [I, II, III] = GAUSS_ROWS;
  const II2 = II.map((x, i) => x - v.k1 * I[i]);
  const III2 = III.map((x, i) => x - v.k2 * I[i]);
  const III3 = III2.map((x, i) => x - v.k3 * II2[i]);
  return [I, II2, III3];
}

function rowText(r: number[]): string {
  const parts: string[] = [];
  ["x", "y", "z"].forEach((name, i) => {
    const c = r[i];
    if (c === 0) return;
    const abs = Math.abs(c) === 1 ? "" : fmt(Math.abs(c), 1);
    parts.push(`${parts.length === 0 ? (c < 0 ? "−" : "") : c < 0 ? " − " : " + "}${abs}${name}`);
  });
  return `${parts.join("") || "0"} = ${fmt(r[3], 1)}`;
}

const gauss: LabView = {
  render(v) {
    const rows = gaussRows(v);
    let out = open("Gleichungssystem mit drei Unbekannten in Stufenform bringen");
    out += title("Additionsverfahren: Stufenform herstellen");
    const minus = (k: number, row: string) => (k < 0 ? ` + ${fmt(-k, 0)} · ${row}` : ` − ${fmt(k, 0)} · ${row}`);
    const labels = ["I", `II${minus(v.k1, "I")}`, `III${minus(v.k2, "I")}${minus(v.k3, "II′")}`];
    rows.forEach((r, i) => {
      const ok = i === 0 || (i === 1 ? r[0] === 0 : r[0] === 0 && r[1] === 0);
      out += rect(30, 44 + i * 44, 460, 36, ok ? "lab-fill-ok lab-cell" : "lab-cell", 'rx="8"');
      out += text(44, 67 + i * 44, labels[i], "lab-text-small");
      out += text(476, 67 + i * 44, rowText(r), ok ? "lab-text-ok" : "lab-text", "end");
    });
    out += rail("k1", "Faktor k₁ (für II)", v.k1, -3, 3, 200);
    out += rail("k2", "Faktor k₂ (für III)", v.k2, -3, 3, 252);
    out += rail("k3", "Faktor k₃ (für III′)", v.k3, -3, 3, 304);
    return out + "</svg>";
  },
  handles: { k1: railHandle("k1", -3, 3), k2: railHandle("k2", -3, 3), k3: railHandle("k3", -3, 3) },
};

const P3X = [-2, 0, 2];
const p3Plot = () => new Plot(-4, 4, -5, 7, { x: 20, y: 40, w: 300, h: 286 });

const parabolaThreePoints: LabView = {
  render(v) {
    const plot = p3Plot();
    const ys = [v.y1, v.y2, v.y3];
    const par = parabolaThrough(P3X.map((x, i) => [x, ys[i]] as [number, number]))!;
    let out = open("Parabel durch drei Punkte");
    out += title(`y = ${quadratic(par.a, par.b, par.c, 3)}`);
    out += plot.grid(1, 2, "x", "y");
    out += clipped("p3-clip", plot.clip("p3-clip") + plot.graph((x) => par.a * x * x + par.b * x + par.c, "lab-curve"));
    P3X.forEach((x, i) => {
      out += handle(`y${i + 1}`, plot.X(x), plot.Y(ys[i]), `Punkt P${i + 1}`);
    });
    out += infoBox(505, 80, [
      [`a = ${fmt(par.a, 3)}`, "lab-text-a"],
      [`b = ${fmt(par.b, 3)}`, "lab-text-b"],
      [`c = ${fmt(par.c, 3)}`, "lab-text-c"],
      [Math.abs(par.a) < 1e-9 ? "a = 0: Gerade" : par.a > 0 ? "nach oben geöffnet" : "nach unten geöffnet", "lab-text-small"],
    ], "end");
    return out + "</svg>";
  },
  handles: Object.fromEntries(
    [1, 2, 3].map((i) => [`y${i}`, { y: `y${i}`, drag: (p: { x: number; y: number }) => ({ [`y${i}`]: p3Plot().invY(p.y) }) }]),
  ),
};

const lhPlot = () => new Plot(-6, 6, -6, 6, { x: 20, y: 40, w: 300, h: 286 });

const lineHyperbolaView: LabView = {
  render(v) {
    const plot = lhPlot();
    const xs = lineHyperbola(v.m, v.t, v.k);
    let out = open("Gerade und Hyperbel schneiden");
    out += title(`g: y = ${linear(v.m, v.t)},   h: y = ${fmt(v.k, 0)}/x`);
    out += plot.grid(1, 2, "x", "y");
    out += clipped(
      "lh-clip",
      plot.clip("lh-clip") + plot.graph((x) => (Math.abs(x) < 1e-6 ? Number.NaN : v.k / x), "lab-curve-c", 480) + plot.lineThrough(v.m, v.t, "lab-curve"),
    );
    for (const x of xs) if (plot.contains(x, v.k / x)) out += circle(plot.X(x), plot.Y(v.k / x), 5, "lab-point-ok");
    out += handle("t", plot.X(0), plot.Y(v.t), "Achsenabschnitt t");
    const y2 = 2 * v.m + v.t;
    if (plot.contains(2, y2)) out += handle("m", plot.X(2), plot.Y(y2), "Steigungspunkt bei x = 2", "lab-handle lab-handle-b");
    out += infoBox(505, 80, [
      [`${xs.length} Schnittpunkt${xs.length === 1 ? "" : "e"}`, "lab-text-big"],
      ...xs.map((x): [string, string] => [`S${point(x, v.k / x, 2)}`, "lab-text-ok"]),
    ], "end");
    return out + "</svg>";
  },
  handles: {
    t: { y: "t", drag: (p) => ({ t: lhPlot().invY(p.y) }) },
    m: { y: "m", drag: (p, v) => ({ m: (lhPlot().invY(p.y) - v.t) / 2 }) },
  },
};

export function fenceArea(v: Record<string, number>): { other: number; area: number } {
  const other = Math.max(0, v.mode === 0 ? v.L / 2 - v.x : v.L - 2 * v.x);
  return { other, area: v.x * other };
}

const fencePlot = () => new Plot(0, 30, 0, 460, { x: 270, y: 50, w: 230, h: 220 });

const fence: LabView = {
  render(v) {
    const plot = fencePlot();
    const { other, area } = fenceArea(v);
    const s = 200 / Math.max(30, v.L);
    let out = open("Rechteckiges Gehege mit festem Zaun");
    out += title(`${v.mode === 0 ? "freistehend" : "an einer Wand"}: ${fmt(v.L, 0)} m Zaun`);
    const w = v.x * s;
    const h = other * s;
    if (v.mode === 1) out += line(20, 70, 250, 70, "lab-axis");
    out += rect(30, 76, h, w, "lab-fill-ok lab-side-ok");
    out += text(30 + h / 2, 76 + w + 16, `${fmt(other, 1)} m`, "lab-text-small", "middle");
    out += text(26, 76 + w / 2, `${fmt(v.x, 0)} m`, "lab-text-small", "end");
    out += rect(plot.box.x, plot.box.y, plot.box.w, plot.box.h, "lab-plot-bg");
    for (let x = 0; x <= 30; x += 5) {
      out += line(plot.X(x), plot.Y(0), plot.X(x), plot.Y(460), "lab-grid");
      if (x > 0) out += text(plot.X(x), plot.Y(0) + 14, fmt(x, 0), "lab-text-tick", "middle");
    }
    for (let a = 0; a <= 400; a += 100) {
      out += line(plot.X(0), plot.Y(a), plot.X(30), plot.Y(a), "lab-grid");
      if (a > 0) out += text(plot.X(0) - 4, plot.Y(a) + 4, fmt(a, 0), "lab-text-tick", "end");
    }
    out += line(plot.X(0), plot.Y(0), plot.X(30), plot.Y(0), "lab-axis");
    out += line(plot.X(0), plot.Y(0), plot.X(0), plot.Y(460), "lab-axis");
    out += text(plot.X(30), plot.Y(0) - 6, "x in m", "lab-text-axis", "end");
    out += text(plot.X(0) + 6, plot.Y(460) + 10, "A in m²", "lab-text-axis");
    const f = (x: number) => x * Math.max(0, v.mode === 0 ? v.L / 2 - x : v.L - 2 * x);
    out += clipped("fence-clip", plot.clip("fence-clip") + plot.graph(f, "lab-curve"));
    out += handle("x", plot.X(v.x), plot.Y(Math.min(460, area)), "Breite x");
    out += text(500, 300, `A = ${fmt(area, 1)} m²`, "lab-text-big", "end");
    return out + "</svg>";
  },
  handles: { x: { x: "x", drag: (p) => ({ x: fencePlot().invX(p.x) }) } },
};

export function throwStats(v: Record<string, number>) {
  const xs = -v.b / (2 * v.a);
  const top = v.h0 + v.a * xs * xs + v.b * xs;
  const zeros = solveQuadratic(v.a, v.b, v.h0);
  const range = Math.max(...zeros, 0);
  return { xs, top, range };
}

const throwPlot = () => new Plot(0, 45, 0, 24, { x: 30, y: 40, w: 470, h: 250 });

const throwModel: LabView = {
  render(v) {
    const plot = throwPlot();
    const { xs, top, range } = throwStats(v);
    let out = open("Wurfparabel");
    out += title(`h(x) = ${quadratic(v.a, v.b, v.h0, 3)}`);
    out += plot.grid(5, 10, "x in m", "h in m");
    out += clipped("throw-clip", plot.clip("throw-clip") + plot.graph((x) => (x >= 0 && x <= range ? v.a * x * x + v.b * x + v.h0 : Number.NaN), "lab-curve"));
    out += circle(plot.X(xs), plot.Y(top), 5, "lab-point-b");
    out += circle(plot.X(range), plot.Y(0), 5, "lab-point-ok");
    out += handle("h0", plot.X(0), plot.Y(v.h0), "Abwurfhöhe");
    out += infoBox(500, 312, [[`höchster Punkt ${fmt(top, 2)} m bei x = ${fmt(xs, 1)} m · Weite ${fmt(range, 2)} m`, "lab-text"]], "end");
    return out + "</svg>";
  },
  handles: { h0: { y: "h0", drag: (p) => ({ h0: throwPlot().invY(p.y) }) } },
};

export const VIEWS_QUADRATISCH: Record<string, LabView> = {
  "parabola-ade": parabolaAde,
  "parabola-zeros": parabolaZeros,
  "completing-square": completingSquare,
  "parabola-properties": parabolaProperties,
  discriminant,
  "solution-methods": solutionMethods,
  "three-forms": threeForms,
  "gauss-steps": gauss,
  "parabola-three-points": parabolaThreePoints,
  "line-hyperbola": lineHyperbolaView,
  "fence-optimum": fence,
  "throw-model": throwModel,
};
