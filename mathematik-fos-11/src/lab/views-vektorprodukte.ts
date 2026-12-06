import { fmt } from "../exercises/format";
import type { LabValues } from "../model/types";
import {
  angleMark,
  arrow,
  clipped,
  close,
  handle,
  infoBox,
  type LabView,
  line,
  open,
  Plot,
  type Pt,
  polygon,
  text,
} from "./svg";

/**
 * The lab drawings of Etappe 5, one per lesson, plus the pure model
 * functions the lessons and their tasks share.
 */

// ─── Modellfunktionen ───────────────────────────────────────────────────────

/** A vector in space with the coordinates the school uses. */
export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export function v3(x: number, y: number, z: number): Vec3 {
  return { x, y, z };
}

/** The scalar product a→ · b→. */
export function dot3(a: Vec3, b: Vec3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

/** The cross product a→ × b→: the vector perpendicular to both. */
export function cross3(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

/** The scalar triple product (a→ × b→) · c→. */
export function triple3(a: Vec3, b: Vec3, c: Vec3): number {
  return dot3(cross3(a, b), c);
}

/** The length |a→|. */
export function norm3(a: Vec3): number {
  return Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z);
}

/** The angle between two vectors in degrees; null for the null vector. */
export function angle3(a: Vec3, b: Vec3): number | null {
  const na = norm3(a);
  const nb = norm3(b);
  if (na === 0 || nb === 0) return null;
  const cos = Math.min(1, Math.max(-1, dot3(a, b) / (na * nb)));
  return (Math.acos(cos) * 180) / Math.PI;
}

/** A vector as the school writes it: "(3 | −1 | 2)". */
export function vecText(a: Vec3, digits = 2): string {
  return `(${fmt(a.x, digits)} | ${fmt(a.y, digits)} | ${fmt(a.z, digits)})`;
}

/** The area of the parallelogram spanned by two vectors. */
export function parallelogramArea(a: Vec3, b: Vec3): number {
  return norm3(cross3(a, b));
}

/** The area of the triangle spanned by two vectors (half the parallelogram). */
export function triangleArea(a: Vec3, b: Vec3): number {
  return norm3(cross3(a, b)) / 2;
}

// ─── Das Schrägbild ─────────────────────────────────────────────────────────

/** The oblique picture (Schrägbild) the three-dimensional labs draw in. */
export interface Scene {
  origin: Pt;
  scale: number;
}

/** x to the right, y at 45° to the upper right and shortened, z upright. */
export const SCENE: Scene = { origin: { x: 250, y: 190 }, scale: 15 };

/** The point of the space that stands at `screen`. */
export function project(p: Vec3, scene: Scene): Pt {
  return {
    x: scene.origin.x + scene.scale * (p.x + 0.5 * p.y),
    y: scene.origin.y - scene.scale * (p.z + 0.5 * p.y),
  };
}

/** The xy-coordinates whose picture is `screen`, when the height is z0. */
export function unprojectXY(screen: Pt, scene: Scene, z0: number): { x: number; y: number } {
  const y = (-(screen.y - scene.origin.y) / scene.scale - z0) / 0.5;
  const x = (screen.x - scene.origin.x) / scene.scale - 0.5 * y;
  return { x, y };
}

/** The three axes of the Schrägbild. */
function axes3d(scene: Scene, len: number): string {
  const o = scene.origin;
  const x = project(v3(len, 0, 0), scene);
  const y = project(v3(0, len, 0), scene);
  const z = project(v3(0, 0, len), scene);
  let out = arrow(o.x, o.y, x.x, x.y, "lab-axis", 1.4);
  out += arrow(o.x, o.y, y.x, y.y, "lab-axis", 1.4);
  out += arrow(o.x, o.y, z.x, z.y, "lab-axis", 1.4);
  out += text(x.x + 3, x.y + 14, "x", "lab-text-axis");
  out += text(y.x + 8, y.y - 4, "y", "lab-text-axis");
  out += text(z.x - 9, z.y - 5, "z", "lab-text-axis");
  return out;
}

/** A vector as an arrow in the Schrägbild. */
function arrow3(from: Vec3, to: Vec3, scene: Scene, cls: string): string {
  const p = project(from, scene);
  const q = project(to, scene);
  return arrow(p.x, p.y, q.x, q.y, cls, 2.5);
}

/** A segment of the Schrägbild as a thin line. */
function line3(from: Vec3, to: Vec3, scene: Scene, cls: string): string {
  const p = project(from, scene);
  const q = project(to, scene);
  return line(p.x, p.y, q.x, q.y, cls);
}

/** The sum of two vectors. */
function add3(a: Vec3, b: Vec3): Vec3 {
  return v3(a.x + b.x, a.y + b.y, a.z + b.z);
}

/** A label at the middle of the segment from a to b, pushed out a little. */
function label3(a: Vec3, b: Vec3, scene: Scene, content: string, cls = "lab-text"): string {
  const p = project(a, scene);
  const q = project(b, scene);
  return text((p.x + q.x) / 2 + 6, (p.y + q.y) / 2 - 4, content, cls);
}

/** A label at the tip of a vector. */
function tipLabel(p: Vec3, scene: Scene, content: string, cls = "lab-text"): string {
  const s = project(p, scene);
  return text(s.x + 7, s.y - 6, content, cls);
}

/** A panel with the values the learner reads off. */
function panel(x: number, y: number, lines: Array<[string, string]>): string {
  return infoBox(x, y, lines, "start");
}

// ─── 5.1 Skalarprodukt ──────────────────────────────────────────────────────

/** The plane of the first lab: equal scale on both axes, so angles are true. */
const dotPlot = (): Plot => new Plot(-7, 7, -7, 7, { x: 180, y: 16, w: 252, h: 252 });

function dotProductView(v: LabValues): string {
  const plot = dotPlot();
  const a = v3(v.ax, v.ay, 0);
  const b = v3(v.bx, v.by, 0);
  const d = dot3(a, b);
  const na = norm3(a);
  const nb = norm3(b);
  const alpha = angle3(a, b);
  const O = plot.P(0, 0);
  const A = plot.P(v.ax, v.ay);
  const B = plot.P(v.bx, v.by);
  let out = open("Zwei Vektoren in der Ebene mit Skalarprodukt, Beträgen und Winkel");
  out += plot.clip("clip-dot");
  let figure = plot.grid(1, 2);
  if (na > 0 && nb > 0) {
    const right = Math.abs(d) < 1e-9;
    out += angleMark(O, A, B, 26, right ? "lab-angle-ok" : "lab-angle", right);
    if (alpha !== null) {
      const angA = (Math.atan2(v.ay, v.ax) * 180) / Math.PI;
      const angB = (Math.atan2(v.by, v.bx) * 180) / Math.PI;
      let diff = angB - angA;
      while (diff > 180) diff -= 360;
      while (diff < -180) diff += 360;
      const mid = ((angA + diff / 2) * Math.PI) / 180;
      figure += text(O.x + 42 * Math.cos(mid), O.y - 42 * Math.sin(mid), `${fmt(alpha, 1)}°`, "lab-text lab-text-small", "middle");
    }
  }
  figure += arrow(O.x, O.y, A.x, A.y, "lab-side-a", 3);
  figure += arrow(O.x, O.y, B.x, B.y, "lab-side-b", 3);
  figure += text(A.x + 7, A.y - 7, "a→", "lab-text lab-text-a");
  figure += text(B.x + 7, B.y - 7, "b→", "lab-text lab-text-b");
  figure += text(A.x + 7, A.y + 8, `(${fmt(v.ax, 1)} | ${fmt(v.ay, 1)})`, "lab-text-small");
  figure += text(B.x + 7, B.y + 8, `(${fmt(v.bx, 1)} | ${fmt(v.by, 1)})`, "lab-text-small");
  out += clipped("clip-dot", figure);
  out += panel(
    20,
    44,
    [
      [`a→ · b→ = ${fmt(d, 2)}`, "lab-text lab-text-big"],
      [`|a→| = ${fmt(na, 2)}`, "lab-text"],
      [`|b→| = ${fmt(nb, 2)}`, "lab-text"],
      [alpha === null ? "α: nicht definiert" : `α = ${fmt(alpha, 1)}°`, "lab-text lab-text-c"],
    ],
  );
  out += handle("a", A.x, A.y, "Spitze von a→");
  out += handle("b", B.x, B.y, "Spitze von b→");
  out += close();
  return out;
}

// ─── 5.2 Vektor mit Parameter ───────────────────────────────────────────────

/** The moving vector of the second lab: a→_t = (t + 1 | 2t − 3). */
export function paramVector(t: number): Vec3 {
  return v3(t + 1, 2 * t - 3, 0);
}

/** The fixed vector b→ = (1 | 2) of the second lab. */
export const PARAM_B = v3(1, 2, 0);

/** The fixed vector c→ = (1 | −1) of the second lab. */
export const PARAM_C = v3(1, -1, 0);

const paramPlot = (): Plot => new Plot(-4, 6, -11, 5, { x: 250, y: 20, w: 180, h: 288 });

function dotParameterView(v: LabValues): string {
  const plot = paramPlot();
  const a = paramVector(v.t);
  const b = PARAM_B;
  const c = PARAM_C;
  const d = dot3(a, b);
  const na = norm3(a);
  const alpha = angle3(a, b);
  const gamma = angle3(a, c);
  const O = plot.P(0, 0);
  const A = plot.P(a.x, a.y);
  const B = plot.P(b.x, b.y);
  const C = plot.P(c.x, c.y);
  let out = open("Ein Vektor mit Parameter t, ein festes b→ und ein festes c→");
  out += plot.clip("clip-param");
  let figure = plot.grid(1, 2);
  if (na > 0) {
    const rightB = Math.abs(d) < 1e-9;
    const rightC = Math.abs(dot3(a, c)) < 1e-9;
    figure += angleMark(O, A, B, 24, rightB ? "lab-angle-ok" : "lab-angle", rightB);
    figure += angleMark(O, A, C, 34, rightC ? "lab-angle-ok" : "lab-angle", rightC);
  }
  figure += arrow(O.x, O.y, A.x, A.y, "lab-side-a", 3);
  figure += arrow(O.x, O.y, B.x, B.y, "lab-side-b", 3);
  figure += arrow(O.x, O.y, C.x, C.y, "lab-side-c", 3);
  figure += text(A.x + 7, A.y - 7, "a→_t", "lab-text lab-text-a");
  figure += text(B.x + 7, B.y - 7, "b→", "lab-text lab-text-b");
  figure += text(C.x + 7, C.y + 10, "c→", "lab-text lab-text-c");
  out += clipped("clip-param", figure);
  out += panel(
    20,
    44,
    [
      [`a→_t · b→ = ${fmt(d, 2)}`, "lab-text lab-text-big"],
      [`|a→_t| = ${fmt(na, 2)}`, "lab-text"],
      [alpha === null ? "α: nicht definiert" : `α = ${fmt(alpha, 1)}°`, "lab-text"],
      [gamma === null ? "β: nicht definiert" : `β = ${fmt(gamma, 1)}°`, "lab-text lab-text-c"],
    ],
  );
  out += handle("a", A.x, A.y, "Spitze von a→_t: den Parameter t ändern");
  out += close();
  return out;
}

// ─── 5.3 Kreuzprodukt ───────────────────────────────────────────────────────

function crossProductView(v: LabValues): string {
  const scene = SCENE;
  const a = v3(v.a1, v.a2, v.a3);
  const b = v3(v.b1, v.b2, v.b3);
  const c = cross3(a, b);
  const alpha = angle3(a, b);
  const nc = norm3(c);
  let out = open("Zwei Vektoren und ihr Kreuzprodukt im Schrägbild");
  out += `<clipPath id="clip-cross"><rect x="16" y="10" width="488" height="320" /></clipPath>`;
  out += `<g clip-path="url(#clip-cross)">`;
  // The parallelogram the two vectors span.
  const ab = add3(a, b);
  out += polygon(
    [project(v3(0, 0, 0), scene), project(a, scene), project(ab, scene), project(b, scene)],
    "lab-shape",
  );
  // The axes stay readable: drawn over the faces, under the edges and labels.
  out += axes3d(scene, 7);
  out += line3(v3(0, 0, 0), ab, scene, "lab-thin");
  out += arrow3(v3(0, 0, 0), a, scene, "lab-side-a");
  out += arrow3(v3(0, 0, 0), b, scene, "lab-side-b");
  out += arrow3(v3(0, 0, 0), c, scene, "lab-side-c");
  out += tipLabel(a, scene, "a→", "lab-text lab-text-a");
  out += tipLabel(b, scene, "b→", "lab-text lab-text-b");
  out += tipLabel(c, scene, "a→ × b→", "lab-text lab-text-c");
  out += "</g>";
  out += panel(
    20,
    44,
    [
      [`a→ × b→ = ${vecText(c, 2)}`, "lab-text lab-text-big"],
      [`|a→ × b→| = ${fmt(nc, 2)}`, "lab-text"],
      [alpha === null ? "α: nicht definiert" : `α = ${fmt(alpha, 1)}°`, "lab-text"],
      [nc < 1e-9 ? "a→ und b→ sind kollinear" : "a→ × b→ steht senkrecht auf a→ und b→", "lab-text lab-text-c"],
    ],
  );
  const A = project(a, scene);
  const B = project(b, scene);
  out += handle("a", A.x, A.y, "Spitze von a→");
  out += handle("b", B.x, B.y, "Spitze von b→");
  out += close();
  return out;
}

// ─── 5.4 Flächeninhalte ─────────────────────────────────────────────────────

/** The corner the parallelogram of the fourth lab starts at. */
const PARA_ORIGIN = v3(-5, -5, 0);

/** The fixed side of the parallelogram: u→ = (2 | 0 | 0). */
export const PARA_U = v3(2, 0, 0);

/** The second side of the parallelogram: w→ = (0 | s | 0). */
export function paraW(s: number): Vec3 {
  return v3(0, s, 0);
}

/** The triangle of the fourth lab: A = 0, B = (b1 | b2 | 0), C = (0 | 0 | t). */
export function areaTriangle(b1: number, b2: number, t: number): Vec3[] {
  return [v3(0, 0, 0), v3(b1, b2, 0), v3(0, 0, t)];
}

function crossAreaView(v: LabValues): string {
  const scene = SCENE;
  const B = v3(v.b1, v.b2, 0);
  const C = v3(0, 0, v.t);
  const u = PARA_U;
  const w = paraW(v.s);
  const tri = areaTriangle(v.b1, v.b2, v.t);
  const areaTri = triangleArea(B, C);
  const areaPara = parallelogramArea(u, w);
  let out = open("Dreieck und Parallelogramm im Schrägbild mit ihren Flächeninhalten");
  out += `<clipPath id="clip-area"><rect x="16" y="10" width="488" height="320" /></clipPath>`;
  out += `<g clip-path="url(#clip-area)">`;
  // The parallelogram, translated so that it does not hide the triangle.
  const p0 = PARA_ORIGIN;
  const p1 = add3(p0, u);
  const p2 = add3(p1, w);
  const p3 = add3(p0, w);
  out += polygon([project(p0, scene), project(p1, scene), project(p2, scene), project(p3, scene)], "lab-fill-b");
  // The triangle.
  out += polygon(tri.map((p) => project(p, scene)), "lab-fill-a");
  // The axes stay readable: drawn over the faces, under the edges and labels.
  out += axes3d(scene, 7);
  out += line3(p0, p1, scene, "lab-side-b");
  out += line3(p0, p3, scene, "lab-side-b");
  out += arrow3(p0, p1, scene, "lab-side-b");
  out += arrow3(p0, p3, scene, "lab-side-b");
  out += arrow3(v3(0, 0, 0), B, scene, "lab-side-a");
  out += arrow3(v3(0, 0, 0), C, scene, "lab-side-a");
  out += line3(B, C, scene, "lab-side-a");
  out += tipLabel(B, scene, "B", "lab-text lab-text-a");
  out += tipLabel(C, scene, "C", "lab-text lab-text-a");
  out += label3(p0, p1, scene, "u→", "lab-text lab-text-b");
  out += "</g>";
  out += panel(
    20,
    44,
    [
      [`Dreieck: A = ${fmt(areaTri, 2)}`, "lab-text lab-text-big"],
      [`Parallelogramm: A = ${fmt(areaPara, 2)}`, "lab-text lab-text-big"],
      [`AB × AC = ${vecText(cross3(B, C), 2)}`, "lab-text-small"],
      [`|AB × AC| = ${fmt(norm3(cross3(B, C)), 2)}`, "lab-text-small"],
    ],
  );
  const PB = project(B, scene);
  const PC = project(C, scene);
  out += handle("b", PB.x, PB.y, "Spitze B des Dreiecks");
  out += handle("c", PC.x, PC.y, "Spitze C des Dreiecks: den Parameter t ändern");
  out += close();
  return out;
}

// ─── 5.5 Spatprodukt ────────────────────────────────────────────────────────

function scalarTripleView(v: LabValues): string {
  const scene = SCENE;
  const a = v3(v.a1, v.a2, v.a3);
  const b = v3(v.b1, v.b2, v.b3);
  const c = v3(v.c1, v.c2, v.c3);
  const n = cross3(a, b);
  const spat = dot3(n, c);
  let out = open("Drei Vektoren und der von ihnen aufgespannte Spat im Schrägbild");
  out += `<clipPath id="clip-spat"><rect x="16" y="10" width="488" height="320" /></clipPath>`;
  out += `<g clip-path="url(#clip-spat)">`;
  // The parallelepiped: eight corners, twelve edges.
  const corners = [
    v3(0, 0, 0),
    a,
    b,
    c,
    add3(a, b),
    add3(a, c),
    add3(b, c),
    add3(a, add3(b, c)),
  ];
  const edges: Array<[number, number]> = [
    [0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [2, 4], [2, 6], [3, 5], [3, 6], [4, 7], [5, 7], [6, 7],
  ];
  for (const [i, j] of edges) out += line3(corners[i], corners[j], scene, "lab-dashed");
  // The tetrahedron OABC.
  out += polygon([project(corners[0], scene), project(a, scene), project(b, scene), project(c, scene)], "lab-fill-a");
  // The axes stay readable: drawn over the faces, under the edges and labels.
  out += axes3d(scene, 7);
  out += arrow3(v3(0, 0, 0), a, scene, "lab-side-a");
  out += arrow3(v3(0, 0, 0), b, scene, "lab-side-b");
  out += arrow3(v3(0, 0, 0), c, scene, "lab-side-c");
  out += tipLabel(a, scene, "a→", "lab-text lab-text-a");
  out += tipLabel(b, scene, "b→", "lab-text lab-text-b");
  out += tipLabel(c, scene, "c→", "lab-text lab-text-c");
  out += "</g>";
  out += panel(
    20,
    44,
    [
      [`(a→ × b→) · c→ = ${fmt(spat, 2)}`, "lab-text lab-text-big"],
      [`Volumen des Spats: ${fmt(Math.abs(spat), 2)}`, "lab-text"],
      [`Volumen des Tetraeders: ${fmt(Math.abs(spat) / 6, 2)}`, "lab-text"],
      [Math.abs(spat) < 1e-9 ? "a→, b→ und c→ sind komplanar" : "a→, b→ und c→ spannen einen Spat auf", "lab-text lab-text-c"],
    ],
  );
  const PA = project(a, scene);
  const PB = project(b, scene);
  const PC = project(c, scene);
  out += handle("a", PA.x, PA.y, "Spitze von a→");
  out += handle("b", PB.x, PB.y, "Spitze von b→");
  out += handle("c", PC.x, PC.y, "Spitze von c→");
  out += close();
  return out;
}

export const VEKTORPRODUKTE_VIEWS: Record<
  "dot-product" | "dot-parameter" | "cross-product" | "cross-area" | "scalar-triple",
  LabView
> = {
  "dot-product": {
    render: dotProductView,
    handles: {
      a: {
        x: "ax",
        y: "ay",
        drag: (p) => {
          const plot = dotPlot();
          return { ax: plot.invX(p.x), ay: plot.invY(p.y) };
        },
      },
      b: {
        x: "bx",
        y: "by",
        drag: (p) => {
          const plot = dotPlot();
          return { bx: plot.invX(p.x), by: plot.invY(p.y) };
        },
      },
    },
  },
  "dot-parameter": {
    render: dotParameterView,
    handles: {
      a: {
        x: "t",
        y: "t",
        drag: (p) => {
          const plot = paramPlot();
          const x = plot.invX(p.x);
          const y = plot.invY(p.y);
          return { t: (x + y + 2) / 3 };
        },
      },
    },
  },
  "cross-product": {
    render: crossProductView,
    handles: {
      a: {
        x: "a1",
        y: "a2",
        drag: (p, v) => {
          const xy = unprojectXY(p, SCENE, v.a3);
          return { a1: xy.x, a2: xy.y };
        },
      },
      b: {
        x: "b1",
        y: "b2",
        drag: (p, v) => {
          const xy = unprojectXY(p, SCENE, v.b3);
          return { b1: xy.x, b2: xy.y };
        },
      },
    },
  },
  "cross-area": {
    render: crossAreaView,
    handles: {
      b: {
        x: "b1",
        y: "b2",
        drag: (p) => {
          const xy = unprojectXY(p, SCENE, 0);
          return { b1: xy.x, b2: xy.y };
        },
      },
      c: {
        y: "t",
        drag: (p) => ({ t: -(p.y - SCENE.origin.y) / SCENE.scale }),
      },
    },
  },
  "scalar-triple": {
    render: scalarTripleView,
    handles: {
      a: {
        x: "a1",
        y: "a2",
        drag: (p, v) => {
          const xy = unprojectXY(p, SCENE, v.a3);
          return { a1: xy.x, a2: xy.y };
        },
      },
      b: {
        x: "b1",
        y: "b2",
        drag: (p, v) => {
          const xy = unprojectXY(p, SCENE, v.b3);
          return { b1: xy.x, b2: xy.y };
        },
      },
      c: {
        x: "c1",
        y: "c2",
        drag: (p, v) => {
          const xy = unprojectXY(p, SCENE, v.c3);
          return { c1: xy.x, c2: xy.y };
        },
      },
    },
  },
};
