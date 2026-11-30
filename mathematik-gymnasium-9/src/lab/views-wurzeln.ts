import { fmt } from "../exercises/format";
import { heronSequence, isSquare, sqrtBounds, sqrtParts } from "../curriculum/math";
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

/** Lab views for Stage 1: Quadratwurzeln. */

const SQ = { x0: 30, y0: 312, s: 24 };

const sqrtSquare: LabView = {
  render(v) {
    const side = Math.sqrt(v.a);
    const [k] = sqrtBounds(v.a);
    const px = side * SQ.s;
    let out = open("Quadrat mit Flächeninhalt a und Seitenlänge Wurzel aus a");
    out += title(`a = ${fmt(v.a, 0)} cm²  ⇒  √a ≈ ${fmt(side, 3)} cm`);
    out += rect(SQ.x0, SQ.y0 - (k + 1) * SQ.s, (k + 1) * SQ.s, (k + 1) * SQ.s, "lab-ghost");
    out += rect(SQ.x0, SQ.y0 - px, px, px, isSquare(v.a) ? "lab-fill-ok lab-side-ok" : "lab-fill-a lab-side-a");
    for (let i = 1; i <= k; i++) {
      out += line(SQ.x0 + i * SQ.s, SQ.y0, SQ.x0 + i * SQ.s, SQ.y0 - k * SQ.s, "lab-grid");
      out += line(SQ.x0, SQ.y0 - i * SQ.s, SQ.x0 + k * SQ.s, SQ.y0 - i * SQ.s, "lab-grid");
    }
    out += rect(SQ.x0, SQ.y0 - k * SQ.s, k * SQ.s, k * SQ.s, "lab-dashed");
    out += text(SQ.x0 + px / 2, SQ.y0 + 18, `√a ≈ ${fmt(side, 2)}`, "lab-text-a", "middle");
    out += handle("corner", SQ.x0 + px, SQ.y0 - px, "Ecke des Quadrats");
    out += infoBox(505, 80, [
      [`${fmt(k, 0)}² = ${fmt(k * k, 0)} ≤ ${fmt(v.a, 0)} < ${fmt((k + 1) ** 2, 0)} = ${fmt(k + 1, 0)}²`, "lab-text"],
      [`${fmt(k, 0)} ≤ √${fmt(v.a, 0)} < ${fmt(k + 1, 0)}`, "lab-text-big"],
      [isSquare(v.a) ? "Quadratzahl" : "keine Quadratzahl", isSquare(v.a) ? "lab-text-ok" : "lab-text-muted"],
    ], "end");
    return out + "</svg>";
  },
  handles: {
    corner: { x: "a", drag: (p) => ({ a: ((p.x - SQ.x0) / SQ.s) ** 2 }) },
  },
};

const absPlot = () => new Plot(-5, 5, -6, 7, { x: 24, y: 40, w: 300, h: 280 });

const absRoot: LabView = {
  render(v) {
    const plot = absPlot();
    const root = Math.abs(v.x - v.c);
    const lin = v.x - v.c;
    let out = open("Graph von Wurzel aus (x minus c) zum Quadrat und von x minus c");
    out += title(`y = √((x − c)²) mit c = ${fmt(v.c, 0)}`);
    out += plot.grid(1, 2, "x", "y");
    out += clipped(
      "abs-clip",
      plot.clip("abs-clip") +
        plot.graph((x) => x - v.c, "lab-curve-dashed") +
        plot.graph((x) => Math.abs(x - v.c), "lab-curve-ok"),
    );
    out += dashedLine(plot.X(v.x), plot.Y(0), plot.X(v.x), plot.Y(root));
    out += circle(plot.X(v.x), plot.Y(root), 5, "lab-point-ok");
    if (plot.contains(v.x, lin)) out += circle(plot.X(v.x), plot.Y(lin), 4, "lab-point-b");
    out += handle("x", plot.X(v.x), plot.Y(0), "Stelle x");
    out += infoBox(505, 80, [
      [`x = ${fmt(v.x, 1)}`, "lab-text-a"],
      [`√((x − c)²) = ${fmt(root, 1)}`, "lab-text-ok"],
      [`x − c = ${fmt(lin, 1)}`, "lab-text-b"],
      [Math.abs(root - lin) < 1e-9 ? "gleich" : "verschieden: Betrag!", Math.abs(root - lin) < 1e-9 ? "lab-text" : "lab-text-bad"],
    ], "end");
    return out + "</svg>";
  },
  handles: { x: { x: "x", drag: (p) => ({ x: absPlot().invX(p.x) }) } },
};

const proofSquares: LabView = {
  render(v) {
    const p2 = v.p * v.p;
    const q2 = 2 * v.q * v.q;
    const scale = 400 / 900;
    const diff = p2 - q2;
    let out = open("Vergleich von p Quadrat und zwei q Quadrat");
    out += title(`p/q = ${fmt(v.p, 0)}/${fmt(v.q, 0)} ≈ ${fmt(v.p / v.q, 4)}   (√2 ≈ 1,4142)`);
    out += rect(65, 56, p2 * scale, 34, "lab-fill-a lab-side-a");
    out += text(70, 50, `p² = ${fmt(p2, 0)}`, "lab-text-a");
    out += rect(65, 116, q2 * scale, 34, "lab-fill-b lab-side-b");
    out += text(70, 110, `2q² = ${fmt(q2, 0)}`, "lab-text-b");
    out += text(65, 178, diff === 0 ? "gleich lang" : `Unterschied p² − 2q² = ${fmt(diff, 0)} (nie 0)`, Math.abs(diff) <= 1 ? "lab-text-ok" : "lab-text", "start");
    out += rail("p", "Zähler p", v.p, 1, 30, 232);
    out += rail("q", "Nenner q", v.q, 1, 20, 300);
    return out + "</svg>";
  },
  handles: { p: railHandle("p", 1, 30), q: railHandle("q", 1, 20) },
};

const heron: LabView = {
  render(v) {
    const seq = heronSequence(v.a, v.x0, 4);
    const w = seq[v.n];
    const h = v.a / w;
    const scale = Math.min(230 / w, 190 / h);
    const root = Math.sqrt(v.a);
    let out = open("Rechteck mit den Seiten x n und a durch x n");
    out += title(`a = ${fmt(v.a, 0)}: Rechteck ${fmt(w, 4)} × ${fmt(h, 4)}`);
    out += rect(40, 250 - root * scale, root * scale, root * scale, "lab-dashed");
    out += rect(40, 250 - h * scale, w * scale, h * scale, "lab-fill-a lab-side-a");
    out += text(40 + (w * scale) / 2, 266, `xₙ = ${fmt(w, 3)}`, "lab-text-a", "middle");
    seq.forEach((x, i) => {
      out += text(505, 62 + i * 30, `x${"₀₁₂₃₄"[i]} = ${fmt(x, 6)}`, i === v.n ? "lab-text-ok" : "lab-text-muted", "end");
    });
    out += text(505, 216, `√${fmt(v.a, 0)} ≈ ${fmt(root, 6)}`, "lab-text", "end");
    out += rail("n", "Schritt n", v.n, 0, 4, 304);
    return out + "</svg>";
  },
  handles: { n: railHandle("n", 0, 4) },
};

const RP = { x0: 40, y0: 296, s: 45 };

const rootProduct: LabView = {
  render(v) {
    const wa = Math.sqrt(v.a) * RP.s;
    const hb = Math.sqrt(v.b) * RP.s;
    const prod = v.mode === 0;
    const value = prod ? Math.sqrt(v.a * v.b) : Math.sqrt(v.a / v.b);
    let out = open("Rechteck mit den Seiten Wurzel a und Wurzel b");
    out += title(prod ? `√${fmt(v.a, 0)} · √${fmt(v.b, 0)} = √${fmt(v.a * v.b, 0)}` : `√${fmt(v.a, 0)} : √${fmt(v.b, 0)} = √(${fmt(v.a, 0)} : ${fmt(v.b, 0)})`);
    out += rect(RP.x0, RP.y0 - hb, wa, hb, prod ? "lab-fill-a lab-side-a" : "lab-fill-b lab-side-b");
    out += text(RP.x0 + wa / 2, RP.y0 + 18, `√a ≈ ${fmt(Math.sqrt(v.a), 2)}`, "lab-text-a", "middle");
    out += text(RP.x0 - 6, RP.y0 - hb / 2, `√b`, "lab-text-b", "end");
    out += handle("corner", RP.x0 + wa, RP.y0 - hb, "Ecke des Rechtecks");
    const integer = Math.abs(value - Math.round(value)) < 1e-9;
    out += infoBox(505, 80, [
      [prod ? "Flächeninhalt √a · √b" : "Seitenverhältnis √a : √b", "lab-text"],
      [`= ${fmt(value, 4)}`, "lab-text-big"],
      [integer ? "natürliche Zahl" : "keine natürliche Zahl", integer ? "lab-text-ok" : "lab-text-muted"],
    ], "end");
    return out + "</svg>";
  },
  handles: {
    corner: coordinateHandle("a", "b", (p) => ({
      x: ((p.x - RP.x0) / RP.s) ** 2,
      y: ((RP.y0 - p.y) / RP.s) ** 2,
    })),
  },
};

const partialRoot: LabView = {
  render(v) {
    const { outside: k, inside: m } = sqrtParts(v.n);
    const cell = Math.min(16, 196 / k);
    let out = open("Zerlegung des Radikanden in Quadratzahl mal Rest");
    out += title(`√${fmt(v.n, 0)} = √(${fmt(k * k, 0)} · ${fmt(m, 0)}) = ${k === 1 ? "" : fmt(k, 0)}${m === 1 ? (k === 1 ? "1" : "") : `√${fmt(m, 0)}`}`);
    for (let i = 0; i < k; i++)
      for (let j = 0; j < k; j++)
        out += rect(40 + i * cell, 50 + j * cell, cell - 1.5, cell - 1.5, "lab-fill-a lab-side-a");
    out += text(40 + (k * cell) / 2, 50 + k * cell + 18, `${fmt(k, 0)} · ${fmt(k, 0)} Felder, je ${fmt(m, 0)}`, "lab-text-small", "middle");
    out += infoBox(505, 80, [
      [`größte Quadratzahl: ${fmt(k * k, 0)}`, "lab-text-a"],
      [`Rest m = ${fmt(m, 0)}`, "lab-text"],
      [`√${fmt(v.n, 0)} ≈ ${fmt(Math.sqrt(v.n), 4)}`, "lab-text-muted"],
    ], "end");
    out += rail("n", "Radikand n", v.n, 2, 200, 304);
    return out + "</svg>";
  },
  handles: { n: railHandle("n", 2, 200) },
};

const RS = { x0: 30, y0: 300, s: 30 };

const rootSum: LabView = {
  render(v) {
    const ra = Math.sqrt(v.a) * RS.s;
    const rb = Math.sqrt(v.b) * RS.s;
    const side = ra + rb;
    let out = open("Quadrat mit der Seite Wurzel a plus Wurzel b");
    out += title(`(√${fmt(v.a, 0)} + √${fmt(v.b, 0)})² = ${fmt(v.a, 0)} + ${fmt(v.b, 0)} + 2√${fmt(v.a * v.b, 0)}`);
    out += rect(RS.x0, RS.y0 - ra, ra, ra, "lab-fill-a lab-side-a");
    out += rect(RS.x0 + ra, RS.y0 - side, rb, rb, "lab-fill-b lab-side-b");
    out += rect(RS.x0 + ra, RS.y0 - ra, rb, ra, "lab-fill-c lab-side-c");
    out += rect(RS.x0, RS.y0 - side, ra, rb, "lab-fill-c lab-side-c");
    out += text(RS.x0 + ra / 2, RS.y0 - ra / 2 + 4, `${fmt(v.a, 0)}`, "lab-text-a", "middle");
    out += text(RS.x0 + ra + rb / 2, RS.y0 - side + rb / 2 + 4, `${fmt(v.b, 0)}`, "lab-text-b", "middle");
    out += handle("ha", RS.x0 + ra, RS.y0, "Teilpunkt √a");
    out += handle("hb", RS.x0 + side, RS.y0 - side, "Ecke √a + √b");
    const mixed = 2 * Math.sqrt(v.a * v.b);
    out += infoBox(505, 80, [
      [`Quadrate: ${fmt(v.a, 0)} + ${fmt(v.b, 0)}`, "lab-text"],
      [`zwei Rechtecke: 2√${fmt(v.a * v.b, 0)} ≈ ${fmt(mixed, 3)}`, "lab-text-c"],
      [`Summe ≈ ${fmt(v.a + v.b + mixed, 3)}`, "lab-text-big"],
    ], "end");
    return out + "</svg>";
  },
  handles: {
    ha: { x: "a", drag: (p) => ({ a: ((p.x - RS.x0) / RS.s) ** 2 }) },
    hb: {
      x: "b",
      drag: (p, v) => ({ b: Math.max(0, (p.x - RS.x0) / RS.s - Math.sqrt(v.a)) ** 2 }),
    },
  },
};

const rationalize: LabView = {
  render(v) {
    const value = v.a / Math.sqrt(v.b);
    const plot = new Plot(0, 12, 0, 1, { x: 40, y: 150, w: 440, h: 40 });
    let out = open("Bruch mit Wurzel im Nenner erweitern");
    out += title(`${fmt(v.a, 0)}/√${fmt(v.b, 0)} = ${fmt(v.a, 0)} · √${fmt(v.b, 0)} / ${fmt(v.b, 0)}`);
    out += rect(40, 46, 440, 70, "lab-panel", 'rx="10"');
    out += text(60, 74, `mit √${fmt(v.b, 0)} erweitern: Nenner √${fmt(v.b, 0)} · √${fmt(v.b, 0)} = ${fmt(v.b, 0)}`, "lab-text");
    out += text(60, 100, `vereinfacht: ${fmt(v.a / v.b, 3)} · √${fmt(v.b, 0)} ≈ ${fmt(value, 4)}`, "lab-text-ok");
    out += line(plot.X(0), 180, plot.X(12), 180, "lab-axis");
    for (let t = 0; t <= 12; t += 2) out += text(plot.X(t), 198, fmt(t, 0), "lab-text-tick", "middle");
    out += circle(plot.X(value), 180, 6, "lab-point-ok");
    out += rail("a", "Zähler a", v.a, 1, 12, 246);
    out += rail("b", "Radikand b", v.b, 2, 12, 304);
    return out + "</svg>";
  },
  handles: { a: railHandle("a", 1, 12), b: railHandle("b", 2, 12) },
};

export const VIEWS_WURZELN: Record<string, LabView> = {
  "sqrt-square": sqrtSquare,
  "abs-root": absRoot,
  "proof-squares": proofSquares,
  "heron-iteration": heron,
  "root-product": rootProduct,
  "partial-root": partialRoot,
  "root-sum": rootSum,
  rationalize,
};
