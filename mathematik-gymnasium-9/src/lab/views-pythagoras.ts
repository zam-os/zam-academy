import { fmt, paren } from "../exercises/format";
import { converseAngle } from "../curriculum/stage-6-pythagoras";
import { cosD, hypotenuse, sinD } from "../curriculum/math";
import {
  angleMark,
  circle,
  handle,
  infoBox,
  line,
  open,
  Plot,
  polygon,
  rect,
  sideLabel,
  text,
  type LabView,
  type Pt,
} from "./svg";
import { coordinateHandle, rail, railHandle, title } from "./view-helpers";

/** Lab views for Stage 6: Satz des Pythagoras. */

const PR = { x0: 40, y0: 300, s: 22 };

const proof: LabView = {
  render(v) {
    const a = v.a * PR.s;
    const b = v.b * PR.s;
    const n = a + b;
    const x0 = PR.x0;
    const y0 = PR.y0;
    const P = (x: number, y: number): Pt => ({ x: x0 + x, y: y0 - y });
    let out = open("Ergänzungsbeweis des Satzes des Pythagoras");
    out += title(`(a + b)² = 4 · ½ab + c²:  ${fmt((v.a + v.b) ** 2, 2)} = ${fmt(2 * v.a * v.b, 2)} + ${fmt(v.a ** 2 + v.b ** 2, 2)}`);
    out += rect(x0, y0 - n, n, n, "lab-cell");
    out += polygon([P(0, 0), P(a, 0), P(0, b)], "lab-fill-a lab-side-a");
    out += polygon([P(a, 0), P(n, 0), P(n, a)], "lab-fill-a lab-side-a");
    out += polygon([P(n, a), P(n, n), P(b, n)], "lab-fill-a lab-side-a");
    out += polygon([P(b, n), P(0, n), P(0, b)], "lab-fill-a lab-side-a");
    out += polygon([P(a, 0), P(n, a), P(b, n), P(0, b)], "lab-fill-ok lab-side-ok");
    out += text(x0 + n / 2, y0 - n / 2 + 5, "c²", "lab-text-big", "middle");
    out += text(x0 + a / 2, y0 + 16, "a", "lab-text-small", "middle");
    out += text(x0 + a + b / 2, y0 + 16, "b", "lab-text-small", "middle");
    out += handle("ha", x0 + a, y0, "Teilpunkt a");
    out += handle("hb", x0 + n, y0, "Ecke a + b", "lab-handle lab-handle-b");
    out += infoBox(505, 70, [
      [`großes Quadrat: ${fmt((v.a + v.b) ** 2, 2)}`, "lab-text"],
      [`vier Dreiecke: ${fmt(2 * v.a * v.b, 2)}`, "lab-text-a"],
      [`inneres Quadrat: ${fmt(v.a ** 2 + v.b ** 2, 2)}`, "lab-text-ok"],
      [`= ${fmt(v.a ** 2, 2)} + ${fmt(v.b ** 2, 2)} = a² + b²`, "lab-text-small"],
    ], "end");
    return out + "</svg>";
  },
  handles: {
    ha: { x: "a", drag: (p) => ({ a: (p.x - PR.x0) / PR.s }) },
    hb: { x: "b", drag: (p, v) => ({ b: (p.x - PR.x0) / PR.s - v.a }) },
  },
};

const converse: LabView = {
  render(v) {
    const gamma = converseAngle(v);
    let out = open("Dreieck aus drei Seiten mit Winkel gamma");
    out += title(`a² + b² = ${fmt(v.a ** 2 + v.b ** 2, 0)},  c² = ${fmt(v.c ** 2, 0)}`);
    if (gamma === null) {
      out += text(260, 110, "Diese Seiten bilden kein Dreieck.", "lab-text-bad", "middle");
    } else {
      const s = Math.min(13, 150 / Math.max(v.a, v.b));
      const C = { x: 150, y: 175 };
      const B = { x: C.x + v.a * s, y: C.y };
      const A = { x: C.x + v.b * s * cosD(gamma), y: C.y - v.b * s * sinD(gamma) };
      const right = Math.abs(gamma - 90) < 1e-9;
      out += polygon([A, B, C], right ? "lab-fill-ok lab-side-ok" : "lab-fill-a lab-side-a");
      out += angleMark(C, B, A, 16, right ? "lab-angle-ok" : "lab-angle", right);
      out += sideLabel(C, B, "a", 14);
      out += sideLabel(A, C, "b", 14);
      out += sideLabel(B, A, "c", 14);
      out += text(C.x - 8, C.y + 4, "C", "lab-text", "end");
      out += infoBox(505, 80, [
        [`γ = ${fmt(gamma, 1)}°`, "lab-text-big"],
        [right ? "rechtwinklig" : gamma < 90 ? "γ spitz" : "γ stumpf", right ? "lab-text-ok" : "lab-text"],
      ], "end");
    }
    out += rail("a", "Seite a", v.a, 1, 13, 210);
    out += rail("b", "Seite b", v.b, 1, 13, 257);
    out += rail("c", "Seite c", v.c, 1, 13, 304);
    return out + "</svg>";
  },
  handles: { a: railHandle("a", 1, 13), b: railHandle("b", 1, 13), c: railHandle("c", 1, 13) },
};

const TRI = { x0: 50, y0: 300, s: 22 };

const rightTriangle: LabView = {
  render(v) {
    const C = { x: TRI.x0, y: TRI.y0 };
    const B = { x: TRI.x0 + v.a * TRI.s, y: TRI.y0 };
    const A = { x: TRI.x0, y: TRI.y0 - v.b * TRI.s };
    const c = hypotenuse(v.a, v.b);
    let out = open("Rechtwinkliges Dreieck mit Katheten a und b");
    out += title(`c = √(${fmt(v.a, 1)}² + ${fmt(v.b, 1)}²) = ${fmt(c, 3)} cm`);
    out += polygon([A, B, C], "lab-fill-a lab-side-a");
    out += line(A.x, A.y, B.x, B.y, "lab-side-ok");
    out += angleMark(C, B, A, 16, "lab-angle", true);
    out += sideLabel(C, B, `a = ${fmt(v.a, 1)}`, 16);
    out += sideLabel(A, C, `b = ${fmt(v.b, 1)}`, 16);
    out += text((A.x + B.x) / 2 + 10, (A.y + B.y) / 2 - 6, `c ≈ ${fmt(c, 2)}`, "lab-text-ok", "start");
    out += handle("B", B.x, B.y, "Ecke B");
    out += handle("A", A.x, A.y, "Ecke A", "lab-handle lab-handle-b");
    out += infoBox(505, 80, [
      [`a² + b² = ${fmt(v.a ** 2 + v.b ** 2, 2)}`, "lab-text"],
      [`c ≈ ${fmt(c, 3)} cm`, "lab-text-big"],
    ], "end");
    return out + "</svg>";
  },
  handles: {
    B: { x: "a", drag: (p) => ({ a: (p.x - TRI.x0) / TRI.s }) },
    A: { y: "b", drag: (p) => ({ b: (TRI.y0 - p.y) / TRI.s }) },
  },
};

const dPlot = () => new Plot(-6, 6, -6, 6, { x: 20, y: 40, w: 290, h: 286 });

const distance: LabView = {
  render(v) {
    const plot = dPlot();
    const d = hypotenuse(v.qx - v.px, v.qy - v.py);
    let out = open("Abstand zweier Punkte im Koordinatensystem");
    out += title(`d = √(${paren(v.qx - v.px, 0)}² + ${paren(v.qy - v.py, 0)}²) = ${fmt(d, 3)}`);
    out += plot.grid(1, 2, "x", "y");
    out += line(plot.X(v.px), plot.Y(v.py), plot.X(v.qx), plot.Y(v.py), "lab-side-a");
    out += line(plot.X(v.qx), plot.Y(v.py), plot.X(v.qx), plot.Y(v.qy), "lab-side-b");
    out += line(plot.X(v.px), plot.Y(v.py), plot.X(v.qx), plot.Y(v.qy), "lab-side-ok");
    out += circle(plot.X(v.qx), plot.Y(v.py), 3, "lab-dot-small");
    out += handle("P", plot.X(v.px), plot.Y(v.py), "Punkt P");
    out += handle("Q", plot.X(v.qx), plot.Y(v.qy), "Punkt Q", "lab-handle lab-handle-b");
    out += infoBox(505, 80, [
      [`Δx = ${fmt(v.qx - v.px, 0)}`, "lab-text-a"],
      [`Δy = ${fmt(v.qy - v.py, 0)}`, "lab-text-b"],
      [`d ≈ ${fmt(d, 3)}`, "lab-text-big"],
    ], "end");
    return out + "</svg>";
  },
  handles: {
    P: coordinateHandle("px", "py", (p) => ({ x: dPlot().invX(p.x), y: dPlot().invY(p.y) })),
    Q: coordinateHandle("qx", "qy", (p) => ({ x: dPlot().invX(p.x), y: dPlot().invY(p.y) })),
  },
};

export const VIEWS_PYTHAGORAS: Record<string, LabView> = {
  "pythagoras-proof": proof,
  "converse-check": converse,
  "pythagoras-triangle": rightTriangle,
  "distance-points": distance,
};
