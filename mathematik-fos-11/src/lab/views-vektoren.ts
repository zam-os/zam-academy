import { fmt, round } from "../exercises/format";
import type { LabValues } from "../model/types";
import {
  arrow,
  circle,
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
 * The lab drawings of Etappe 4, one per lesson, plus the pure model
 * functions the lessons and their tasks share: the vector notation of the
 * school, the Schräblich of the space and a small Gauss solver.
 */

// ─── Modellfunktionen ───────────────────────────────────────────────────────

/** A vector of the space with the coordinates the school uses. */
export interface Vec {
  x: number;
  y: number;
  z: number;
}

export function vec(x: number, y: number, z: number): Vec {
  return { x, y, z };
}

/** A vector as the school writes it: "(3 | −1 | 2)". */
export function vecText(v: Vec, digits = 0): string {
  return `(${fmt(v.x, digits)} | ${fmt(v.y, digits)} | ${fmt(v.z, digits)})`;
}

/** The length |a→| of a vector. */
export function norm(v: Vec): number {
  return Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
}

/** The sum of two vectors. */
export function addv(a: Vec, b: Vec): Vec {
  return vec(a.x + b.x, a.y + b.y, a.z + b.z);
}

/** The difference a − b of two vectors. */
export function subv(a: Vec, b: Vec): Vec {
  return vec(a.x - b.x, a.y - b.y, a.z - b.z);
}

/** The product r·a of a number and a vector. */
export function scalev(a: Vec, r: number): Vec {
  return vec(r * a.x, r * a.y, r * a.z);
}

/** True when the vector is the null vector. */
export function isZero(v: Vec): boolean {
  return Math.abs(v.x) < 1e-9 && Math.abs(v.y) < 1e-9 && Math.abs(v.z) < 1e-9;
}

const EPS = 1e-9;

/** True when two vectors are collinear (one is a multiple of the other). */
export function isCollinear(a: Vec, b: Vec): boolean {
  if (isZero(a) || isZero(b)) return false;
  return (
    Math.abs(a.y * b.z - a.z * b.y) < EPS &&
    Math.abs(a.z * b.x - a.x * b.z) < EPS &&
    Math.abs(a.x * b.y - a.y * b.x) < EPS
  );
}

/** The determinant of the matrix with the three vectors as rows. */
export function determinant(a: Vec, b: Vec, c: Vec): number {
  return (
    a.x * (b.y * c.z - b.z * c.y) -
    a.y * (b.x * c.z - b.z * c.x) +
    a.z * (b.x * c.y - b.y * c.x)
  );
}

// ─── Das Schräglich ─────────────────────────────────────────────────────────

/** The oblique picture (Schräglich) the three-dimensional labs draw in. */
export interface Scene {
  origin: Pt;
  scale: number;
}

/** The half length of the y-axis: cos(45°) halved, as the Schräglich demands. */
export const DEPTH = Math.SQRT1_2 / 2;

/**
 * The x-axis runs to the right, the y-axis back at 45° and shortened, the
 * z-axis upright. This is the Schräglich the neighbouring Etappe 5 draws in,
 * so both stages show the same space.
 */
export const SCENE: Scene = { origin: { x: 150, y: 240 }, scale: 20 };

/** The point of the space that stands at `screen`. */
export function project(p: Vec, scene: Scene = SCENE): Pt {
  return {
    x: scene.origin.x + scene.scale * (p.x + DEPTH * p.y),
    y: scene.origin.y - scene.scale * (p.z + DEPTH * p.y),
  };
}

/** The x- and y-coordinates whose picture is `screen`, when the height is z0. */
export function unprojectXY(screen: Pt, z0: number, scene: Scene = SCENE): { x: number; y: number } {
  const y = ((scene.origin.y - screen.y) / scene.scale - z0) / DEPTH;
  const x = (screen.x - scene.origin.x) / scene.scale - DEPTH * y;
  return { x, y };
}

/** The three axes of the Schräglich with their labels. */
export function sceneAxes(scene: Scene, length = 6): string {
  const o = scene.origin;
  const x = project(vec(length, 0, 0), scene);
  const y = project(vec(0, length, 0), scene);
  const z = project(vec(0, 0, length), scene);
  let out = arrow(o.x, o.y, y.x, y.y, "lab-axis", 1.4);
  out += arrow(o.x, o.y, x.x, x.y, "lab-axis", 1.4);
  out += arrow(o.x, o.y, z.x, z.y, "lab-axis", 1.4);
  out += text(y.x - 10, y.y + 12, "y", "lab-text-axis", "end");
  out += text(x.x + 6, x.y + 4, "x", "lab-text-axis");
  out += text(z.x - 8, z.y - 4, "z", "lab-text-axis");
  out += text(o.x - 7, o.y + 13, "O", "lab-text-axis", "end");
  return out;
}

/** The grid of the xy-plane in the Schräglich. */
export function sceneGrid(scene: Scene, maxX: number, maxY: number, step = 1): string {
  let out = "";
  for (let x = 0; x <= maxX + 1e-9; x += step) {
    out += line3(vec(x, 0, 0), vec(x, maxY, 0), scene, "lab-grid");
  }
  for (let y = 0; y <= maxY + 1e-9; y += step) {
    out += line3(vec(0, y, 0), vec(maxX, y, 0), scene, "lab-grid");
  }
  return out;
}

/** A vector as an arrow in the Schräglich. */
export function arrow3(from: Vec, to: Vec, scene: Scene, cls: string): string {
  const p = project(from, scene);
  const q = project(to, scene);
  return arrow(p.x, p.y, q.x, q.y, cls, 2.5);
}

/** A segment of the Schräglich as a thin line. */
export function line3(from: Vec, to: Vec, scene: Scene, cls: string): string {
  const p = project(from, scene);
  const q = project(to, scene);
  return line(p.x, p.y, q.x, q.y, cls);
}

/** A polygon of the space in the Schräglich. */
export function poly3(points: Vec[], scene: Scene, cls: string): string {
  return polygon(points.map((point) => project(point, scene)), cls);
}

/** A point of the space as a filled dot in the Schräglich. */
export function dot3(point: Vec, scene: Scene, cls = "lab-point-a"): string {
  const p = project(point, scene);
  return circle(p.x, p.y, 5, cls);
}

/** A label at a point of the space. */
export function label3(point: Vec, scene: Scene, content: string, cls = "lab-text"): string {
  const p = project(point, scene);
  return text(p.x + 8, p.y - 7, content, cls);
}

/** The special position of a point in the space. */
export function describeLage(p: Vec): string {
  const zero = (value: number) => Math.abs(value) < EPS;
  if (zero(p.x) && zero(p.y) && zero(p.z)) return "im Ursprung";
  if (zero(p.y) && zero(p.z)) return "auf der x-Achse";
  if (zero(p.x) && zero(p.z)) return "auf der y-Achse";
  if (zero(p.x) && zero(p.y)) return "auf der z-Achse";
  if (zero(p.z)) return "in der xy-Ebene";
  if (zero(p.y)) return "in der xz-Ebene";
  if (zero(p.x)) return "in der yz-Ebene";
  return "im Innern des Raums";
}

/** The symmetric position of two points to each other. */
export function describeSymmetry(a: Vec, b: Vec): string {
  const same = (u: number, w: number) => Math.abs(u - w) < EPS;
  const opposite = (u: number, w: number) => Math.abs(u + w) < EPS;
  if (opposite(a.x, b.x) && opposite(a.y, b.y) && opposite(a.z, b.z)) {
    return "symmetrisch zum Ursprung";
  }
  if (same(a.x, b.x) && same(a.y, b.y) && opposite(a.z, b.z)) {
    return "symmetrisch an der xy-Ebene";
  }
  if (same(a.x, b.x) && opposite(a.y, b.y) && same(a.z, b.z)) {
    return "symmetrisch an der xz-Ebene";
  }
  if (opposite(a.x, b.x) && same(a.y, b.y) && same(a.z, b.z)) {
    return "symmetrisch an der yz-Ebene";
  }
  return "keine besondere symmetrische Lage";
}

// ─── Lineare Gleichungssysteme ─────────────────────────────────────────────

/** The three cases a linear system can have. */
export type SolutionKind = "einzeln" | "unendlich" | "keine";

export interface SystemResult {
  kind: SolutionKind;
  /** The unique solution, empty otherwise. */
  x: number[];
  /** The echelon form of the augmented matrix: one row per equation. */
  stufenform: number[][];
}

/**
 * Solves a linear system by forward elimination with pivoting: the result
 * says whether the system has one, infinitely many or no solution.
 */
export function solveSystem(matrix: number[][], rhs: number[]): SystemResult {
  const n = matrix.length;
  const rows = matrix.map((row, index) => [...row, rhs[index]]);
  let rank = 0;
  for (let col = 0; col < n && rank < n; col++) {
    let pivot = rank;
    for (let r = rank + 1; r < n; r++) {
      if (Math.abs(rows[r][col]) > Math.abs(rows[pivot][col])) pivot = r;
    }
    if (Math.abs(rows[pivot][col]) < EPS) continue;
    const swap = rows[rank];
    rows[rank] = rows[pivot];
    rows[pivot] = swap;
    for (let r = rank + 1; r < n; r++) {
      const factor = rows[r][col] / rows[rank][col];
      if (!Number.isFinite(factor)) continue;
      for (let c = col; c <= n; c++) {
        rows[r][c] = round(rows[r][c] - factor * rows[rank][c], 8);
        if (Math.abs(rows[r][c]) < 1e-8) rows[r][c] = 0;
      }
    }
    rank++;
  }
  for (const row of rows) {
    const withoutX = row.slice(0, n).every((value) => Math.abs(value) < EPS);
    if (withoutX && Math.abs(row[n]) > EPS) return { kind: "keine", x: [], stufenform: rows };
  }
  if (rank < n) return { kind: "unendlich", x: [], stufenform: rows };
  const x = new Array<number>(n).fill(0);
  for (let r = n - 1; r >= 0; r--) {
    let sum = rows[r][n];
    for (let c = r + 1; c < n; c++) sum -= rows[r][c] * x[c];
    x[r] = round(sum / rows[r][r], 8);
  }
  return { kind: "einzeln", x, stufenform: rows };
}

/** The row operation that removes the first column of row 2. */
export function gaussSchritt(a1: number, a2: number): string {
  if (Math.abs(a1) < EPS) {
    return Math.abs(a2) < EPS ? "keine Zeilenoperation nötig" : "Zeile 1 und Zeile 2 tauschen";
  }
  return `Zeile 2 ← Zeile 2 − ${fmt(a2 / a1, 2)} · Zeile 1`;
}

/** One row of a linear system as "2x + 1y = 5". */
export function rowText(a: number, b: number, c: number): string {
  const first = a < 0 ? `− ${fmt(Math.abs(a))}x` : `${fmt(a)}x`;
  const second = b < 0 ? `− ${fmt(Math.abs(b))}y` : `+ ${fmt(b)}y`;
  return `${first} ${second} = ${fmt(c)}`;
}

/** The solution set of a system as the school writes it. */
export function solutionSetText(result: SystemResult, digits = 2): string {
  if (result.kind === "keine") return "L = { }";
  if (result.kind === "unendlich") return "L = unendlich viele Lösungen";
  const values = result.x.map((value) => fmt(value, digits));
  return `L = {(${values.join(" | ")})}`;
}

/** The geometric meaning of the solution of a system of two lines. */
export function geometryText(result: SystemResult): string {
  if (result.kind === "keine") return "die Geraden sind parallel und verschieden";
  if (result.kind === "unendlich") return "die Geraden fallen zusammen";
  return `die Geraden schneiden sich in einem Punkt`;
}

// ─── 4.1 Punkte und Polygone im Schräglich ─────────────────────────────────

function spacePointsView(v: LabValues): string {
  const scene = SCENE;
  const p = vec(v.px, v.py, v.pz);
  const foot = vec(v.px, v.py, 0);
  const onY = vec(0, v.py, 0);
  const onX = vec(v.px, 0, 0);
  const quad = [vec(0, 0, 0), vec(3, 0, 0), vec(3, 3, 2), vec(0, 3, 2)];
  let out = open("Ein Punkt und ein Vieleck im dreidimensionalen Koordinatensystem als Schräglich");
  out += '<clipPath id="clip-space"><rect x="8" y="8" width="504" height="324" /></clipPath>';
  out += '<g clip-path="url(#clip-space)">';
  out += poly3([vec(0, 0, 0), vec(5, 0, 0), vec(5, 6, 0), vec(0, 6, 0)], scene, "lab-fill-a");
  // The back wall of the room: the xz-plane at the far end of the y-axis.
  out += poly3([vec(0, 6, 0), vec(5, 6, 0), vec(5, 6, 4), vec(0, 6, 4)], scene, "lab-fill-only");
  out += sceneGrid(scene, 5, 6);
  out += poly3(quad, scene, "lab-shape");
  // The axes stay readable: drawn over the faces, under the outlines and labels.
  out += sceneAxes(scene, 6);
  out += line3(quad[0], quad[1], scene, "lab-side-b");
  out += line3(quad[1], quad[2], scene, "lab-side-b");
  out += line3(quad[2], quad[3], scene, "lab-side-b");
  out += label3(quad[0], scene, "A", "lab-text lab-text-b");
  out += label3(quad[2], scene, "C", "lab-text lab-text-b");
  // The way to read the coordinates: down to the xy-plane, then to the axes.
  out += line3(p, foot, scene, "lab-dashed");
  out += line3(foot, onY, scene, "lab-dashed");
  out += line3(foot, onX, scene, "lab-dashed");
  out += dot3(foot, scene, "lab-dot-small");
  out += dot3(p, scene, "lab-point-a");
  out += text(project(p, scene).x + 9, project(p, scene).y - 8, "P", "lab-text lab-text-a");
  out += "</g>";
  out += infoBox(
    506,
    40,
    [
      [`P${vecText(p, 1)}`, "lab-text lab-text-big"],
      [`Lage: ${describeLage(p)}`, "lab-text lab-text-c"],
      [`Fußpunkt: ${vecText(foot, 1)}`, "lab-text lab-text-muted"],
    ],
    "end",
  );
  const at = project(p, scene);
  out += handle("P", at.x, at.y, "Punkt P: x- und y-Koordinate ändern");
  out += close();
  return out;
}

// ─── 4.2 und 4.3 Besondere Lagen und Spiegelungen ───────────────────────────

function pointLocusView(v: LabValues): string {
  const scene = SCENE;
  const a = vec(v.ax, v.ay, v.az);
  const b = vec(v.bx, v.by, v.bz);
  let out = open("Zwei Punkte im Schräglich mit ihrer besonderen Lage und ihrer Symmetrie zueinander");
  out += '<clipPath id="clip-locus"><rect x="8" y="8" width="504" height="324" /></clipPath>';
  out += '<g clip-path="url(#clip-locus)">';
  out += poly3([vec(0, 0, 0), vec(5, 0, 0), vec(5, 6, 0), vec(0, 6, 0)], scene, "lab-fill-a");
  out += sceneGrid(scene, 5, 6);
  out += sceneAxes(scene, 6);
  out += line3(a, b, scene, "lab-dashed");
  out += dot3(a, scene, "lab-point-a");
  out += dot3(b, scene, "lab-point-b");
  out += text(project(a, scene).x + 9, project(a, scene).y - 8, "A", "lab-text lab-text-a");
  out += text(project(b, scene).x + 9, project(b, scene).y - 8, "B", "lab-text lab-text-b");
  out += "</g>";
  out += infoBox(
    506,
    40,
    [
      [`A${vecText(a, 1)}`, "lab-text lab-text-big"],
      [`B${vecText(b, 1)}`, "lab-text lab-text-big"],
      [`A: ${describeLage(a)}`, "lab-text lab-text-a"],
      [`B: ${describeLage(b)}`, "lab-text lab-text-b"],
      [`A und B: ${describeSymmetry(a, b)}`, "lab-text lab-text-c"],
    ],
    "end",
  );
  const atA = project(a, scene);
  const atB = project(b, scene);
  out += handle("A", atA.x, atA.y, "Punkt A: x- und y-Koordinate ändern");
  out += handle("B", atB.x, atB.y, "Punkt B: x- und y-Koordinate ändern");
  out += close();
  return out;
}

// ─── 4.4 Vektoren ───────────────────────────────────────────────────────────

/** The plane of the vector labs: equal scale on both axes, so lengths are true. */
const vecPlot = (): Plot => new Plot(-6, 6, -6, 6, { x: 24, y: 16, w: 300, h: 300 });

function vectorArrowView(v: LabValues): string {
  const plot = vecPlot();
  const a = vec(v.ax, v.ay, 0);
  const b = vec(v.bx, v.by, 0);
  const sum = addv(a, b);
  const diff = subv(a, b);
  const O = plot.P(0, 0);
  const A = plot.P(a.x, a.y);
  const B = plot.P(b.x, b.y);
  let out = open("Zwei Vektoren mit ihren Beträgen, dem Gegenvektor und der Summe");
  out += plot.clip("clip-vec");
  let figure = plot.grid(1, 2);
  // The arrow chain of the sum: the tip of a→ is the shaft of b→.
  figure += arrow(A.x, A.y, plot.P(sum.x, sum.y).x, plot.P(sum.x, sum.y).y, "lab-side-c", 2.2);
  figure += arrow(O.x, O.y, A.x, A.y, "lab-side-a", 3);
  figure += arrow(O.x, O.y, B.x, B.y, "lab-side-b", 3);
  figure += arrow(O.x, O.y, plot.P(sum.x, sum.y).x, plot.P(sum.x, sum.y).y, "lab-curve", 2.4);
  figure += circle(A.x, A.y, 4, "lab-point-a");
  figure += circle(B.x, B.y, 4, "lab-point-b");
  figure += text(A.x + 7, A.y - 8, "a→", "lab-text lab-text-a");
  figure += text(B.x + 7, B.y - 8, "b→", "lab-text lab-text-b");
  out += clipped("clip-vec", figure);
  out += infoBox(
    506,
    40,
    [
      [`a→ = ${vecText(a, 1)}`, "lab-text lab-text-big"],
      [`|a→| = ${fmt(norm(a), 2)}`, "lab-text lab-text-a"],
      [`b→ = ${vecText(b, 1)}`, "lab-text lab-text-big"],
      [`|b→| = ${fmt(norm(b), 2)}`, "lab-text lab-text-b"],
      [`a→ + b→ = ${vecText(sum, 1)}`, "lab-text lab-text-c"],
      [`a→ − b→ = ${vecText(diff, 1)}`, "lab-text lab-text-muted"],
    ],
    "end",
  );
  out += handle("a", A.x, A.y, "Spitze von a→");
  out += handle("b", B.x, B.y, "Spitze von b→");
  out += close();
  return out;
}

// ─── 4.5 Ortsvektoren ───────────────────────────────────────────────────────

function vectorChainView(v: LabValues): string {
  const scene = SCENE;
  const a = vec(v.ax, v.ay, v.az);
  const b = vec(v.bx, v.by, v.bz);
  const ab = subv(b, a);
  const mitte = scalev(addv(a, b), 0.5);
  const O = vec(0, 0, 0);
  let out = open("Zwei Punkte mit ihren Ortsvektoren und dem Verbindungsvektor dazwischen");
  out += '<clipPath id="clip-chain"><rect x="8" y="8" width="504" height="324" /></clipPath>';
  out += '<g clip-path="url(#clip-chain)">';
  out += poly3([vec(0, 0, 0), vec(5, 0, 0), vec(5, 6, 0), vec(0, 6, 0)], scene, "lab-fill-a");
  out += sceneGrid(scene, 5, 6);
  out += sceneAxes(scene, 6);
  out += arrow3(O, a, scene, "lab-side-a");
  out += arrow3(O, b, scene, "lab-side-b");
  out += line3(a, b, scene, "lab-side-c");
  out += arrow3(a, b, scene, "lab-side-c");
  out += dot3(a, scene, "lab-point-a");
  out += dot3(b, scene, "lab-point-b");
  out += dot3(mitte, scene, "lab-point-ok");
  out += text(project(a, scene).x + 9, project(a, scene).y - 8, "A", "lab-text lab-text-a");
  out += text(project(b, scene).x + 9, project(b, scene).y - 8, "B", "lab-text lab-text-b");
  out += text(project(mitte, scene).x + 7, project(mitte, scene).y + 14, "M", "lab-text lab-text-ok");
  out += "</g>";
  out += infoBox(
    506,
    40,
    [
      [`OA→ = ${vecText(a, 1)}`, "lab-text lab-text-a"],
      [`OB→ = ${vecText(b, 1)}`, "lab-text lab-text-b"],
      [`AB→ = ${vecText(ab, 1)}`, "lab-text lab-text-big"],
      [`M = ${vecText(mitte, 1)}`, "lab-text lab-text-ok"],
    ],
    "end",
  );
  const atA = project(a, scene);
  const atB = project(b, scene);
  out += handle("A", atA.x, atA.y, "Punkt A: x- und y-Koordinate ändern");
  out += handle("B", atB.x, atB.y, "Punkt B: x- und y-Koordinate ändern");
  out += close();
  return out;
}

// ─── 4.6 und 4.7 Linearkombinationen ───────────────────────────────────────

function linearCombinationView(v: LabValues): string {
  const plot = vecPlot();
  const a = vec(v.ax, v.ay, 0);
  const b = vec(v.bx, v.by, 0);
  const ra = scalev(a, v.r);
  const sb = scalev(b, v.s);
  const c = addv(ra, sb);
  const O = plot.P(0, 0);
  const A = plot.P(a.x, a.y);
  const B = plot.P(b.x, b.y);
  const C = plot.P(c.x, c.y);
  let out = open("Zwei Vektoren mit den Faktoren r und s und dem daraus entstehenden Vektor");
  out += plot.clip("clip-lc");
  let figure = plot.grid(1, 2);
  // The parallelogram the two scaled vectors span.
  figure += polygon(
    [O, plot.P(ra.x, ra.y), plot.P(ra.x + sb.x, ra.y + sb.y), plot.P(sb.x, sb.y)],
    "lab-fill-c",
  );
  figure += arrow(O.x, O.y, A.x, A.y, "lab-side-a", 3);
  figure += arrow(O.x, O.y, B.x, B.y, "lab-side-b", 3);
  figure += arrow(O.x, O.y, C.x, C.y, "lab-side-c", 3);
  figure += circle(A.x, A.y, 4, "lab-point-a");
  figure += circle(B.x, B.y, 4, "lab-point-b");
  figure += text(A.x + 7, A.y - 8, "a→", "lab-text lab-text-a");
  figure += text(B.x + 7, B.y - 8, "b→", "lab-text lab-text-b");
  out += clipped("clip-lc", figure);
  out += infoBox(
    506,
    40,
    [
      [`a→ = ${vecText(a, 1)}`, "lab-text lab-text-a"],
      [`b→ = ${vecText(b, 1)}`, "lab-text lab-text-b"],
      [`r = ${fmt(v.r, 1)}, s = ${fmt(v.s, 1)}`, "lab-text lab-text-muted"],
      [`r·a→ + s·b→ = ${vecText(c, 1)}`, "lab-text lab-text-big"],
    ],
    "end",
  );
  out += handle("a", A.x, A.y, "Spitze von a→");
  out += handle("b", B.x, B.y, "Spitze von b→");
  out += close();
  return out;
}

// ─── 4.8 Kollinear und komplanar ───────────────────────────────────────────

function collinearCoplanarView(v: LabValues): string {
  const scene = SCENE;
  const a = vec(v.a1, v.a2, v.a3);
  const b = vec(v.b1, v.b2, v.b3);
  const c = vec(v.c1, v.c2, v.c3);
  const det = determinant(a, b, c);
  const kollinear = isCollinear(a, b);
  const komplanar = Math.abs(det) < EPS;
  const O = vec(0, 0, 0);
  let out = open("Drei Vektoren im Schräglich und ihre gegenseitige Lage");
  out += '<clipPath id="clip-coplanar"><rect x="8" y="8" width="504" height="324" /></clipPath>';
  out += '<g clip-path="url(#clip-coplanar)">';
  out += poly3([vec(0, 0, 0), vec(5, 0, 0), vec(5, 6, 0), vec(0, 6, 0)], scene, "lab-fill-a");
  out += sceneGrid(scene, 5, 6);
  out += sceneAxes(scene, 6);
  out += arrow3(O, a, scene, "lab-side-a");
  out += arrow3(O, b, scene, "lab-side-b");
  out += arrow3(O, c, scene, "lab-side-c");
  out += label3(a, scene, "a→", "lab-text lab-text-a");
  out += label3(b, scene, "b→", "lab-text lab-text-b");
  out += label3(c, scene, "c→", "lab-text lab-text-c");
  out += "</g>";
  out += infoBox(
    506,
    40,
    [
      [`a→ = ${vecText(a)}`, "lab-text lab-text-a"],
      [`b→ = ${vecText(b)}`, "lab-text lab-text-b"],
      [`c→ = ${vecText(c)}`, "lab-text lab-text-c"],
      [`a→ und b→ kollinear: ${kollinear ? "ja" : "nein"}`, "lab-text lab-text-big"],
      [`alle drei komplanar: ${komplanar ? "ja" : "nein"}`, "lab-text lab-text-big"],
      [`Determinante = ${fmt(det)}`, "lab-text lab-text-muted"],
    ],
    "end",
  );
  const atA = project(a, scene);
  const atB = project(b, scene);
  const atC = project(c, scene);
  out += handle("a", atA.x, atA.y, "Spitze von a→");
  out += handle("b", atB.x, atB.y, "Spitze von b→");
  out += handle("c", atC.x, atC.y, "Spitze von c→");
  out += close();
  return out;
}

// ─── 4.9 Gauß-Verfahren ─────────────────────────────────────────────────────

function gaussView(v: LabValues): string {
  const result = solveSystem(
    [
      [v.a1, v.b1],
      [v.a2, v.b2],
    ],
    [v.c1, v.c2],
  );
  const rows = result.stufenform;
  let out = open("Ein Gleichungssystem mit zwei Unbekannten, seine Zeilenoperation und die Stufenform");
  out += text(28, 40, "Gleichungssystem", "lab-text lab-text-big");
  out += text(40, 74, rowText(v.a1, v.b1, v.c1), "lab-text lab-text-a");
  out += text(40, 102, rowText(v.a2, v.b2, v.c2), "lab-text lab-text-b");
  out += text(28, 146, "Zeilenoperation", "lab-text lab-text-big");
  out += text(40, 178, gaussSchritt(v.a1, v.a2), "lab-text lab-text-muted");
  out += text(28, 222, "Stufenform", "lab-text lab-text-big");
  out += text(40, 254, rowText(rows[0][0], rows[0][1], rows[0][2]), "lab-text");
  out += text(40, 282, rowText(rows[1][0], rows[1][1], rows[1][2]), "lab-text");
  out += infoBox(
    506,
    40,
    [
      [solutionSetText(result, 2), "lab-text lab-text-big"],
      [
        result.kind === "einzeln"
          ? "genau eine Lösung"
          : result.kind === "unendlich"
            ? "unendlich viele Lösungen"
            : "keine Lösung",
        "lab-text lab-text-c",
      ],
      [
        result.kind === "einzeln"
          ? `x = ${fmt(result.x[0], 2)}, y = ${fmt(result.x[1], 2)}`
          : result.kind === "unendlich"
            ? "0x + 0y = 0 in der Stufenform"
            : "0x + 0y = c mit c ≠ 0",
        "lab-text lab-text-muted",
      ],
    ],
    "end",
  );
  out += close();
  return out;
}

// ─── 4.9 und 4.10 Lösungsmenge und Sachkontext ──────────────────────────────

/** The first equation of the lab: x + 2y = 5. */
export const CASE_C1 = 5;
/** The coefficient of x in the second equation: t. */
export const CASE_T = 1;
/** The right-hand side of the second equation: s. */
export const CASE_S = 4;

function lgsCasesView(v: LabValues): string {
  const plot = vecPlot();
  const result = solveSystem(
    [
      [1, 2],
      [v.t, 1],
    ],
    [CASE_C1, v.s],
  );
  let out = open("Zwei Geraden und ihre Lösungsmenge: Schnittpunkt, gleiche Gerade oder Parallelen");
  out += plot.clip("clip-case");
  let figure = plot.grid(1, 2);
  const first = plot.lineThrough(-0.5, CASE_C1 / 2, "lab-curve");
  const second = plot.lineThrough(-v.t, v.s, result.kind === "unendlich" ? "lab-curve" : "lab-curve-2");
  figure += first + second;
  if (result.kind === "einzeln") {
    const S = plot.P(result.x[0], result.x[1]);
    figure += circle(S.x, S.y, 5, "lab-point-ok");
    figure += text(S.x + 8, S.y - 8, `S(${fmt(result.x[0], 1)} | ${fmt(result.x[1], 1)})`, "lab-text lab-text-ok");
  }
  out += clipped("clip-case", figure);
  out += infoBox(
    506,
    40,
    [
      ["x + 2y = 5", "lab-text lab-text-a"],
      [`${fmt(v.t, 1)}x + y = ${fmt(v.s, 1)}`, "lab-text lab-text-b"],
      [solutionSetText(result, 2), "lab-text lab-text-big"],
      [geometryText(result), "lab-text lab-text-c"],
    ],
    "end",
  );
  out += close();
  return out;
}

export const VEKTOREN_VIEWS: Record<Stage4KindName, LabView> = {
  "space-points": {
    render: spacePointsView,
    handles: {
      P: {
        x: "px",
        y: "py",
        drag: (p, v) => {
          const xy = unprojectXY(p, v.pz);
          return { px: xy.x, py: xy.y };
        },
      },
    },
  },
  "point-locus": {
    render: pointLocusView,
    handles: {
      A: {
        x: "ax",
        y: "ay",
        drag: (p, v) => {
          const xy = unprojectXY(p, v.az);
          return { ax: xy.x, ay: xy.y };
        },
      },
      B: {
        x: "bx",
        y: "by",
        drag: (p, v) => {
          const xy = unprojectXY(p, v.bz);
          return { bx: xy.x, by: xy.y };
        },
      },
    },
  },
  "vector-arrow": {
    render: vectorArrowView,
    handles: {
      a: {
        x: "ax",
        y: "ay",
        drag: (p) => {
          const plot = vecPlot();
          return { ax: plot.invX(p.x), ay: plot.invY(p.y) };
        },
      },
      b: {
        x: "bx",
        y: "by",
        drag: (p) => {
          const plot = vecPlot();
          return { bx: plot.invX(p.x), by: plot.invY(p.y) };
        },
      },
    },
  },
  "vector-chain": {
    render: vectorChainView,
    handles: {
      A: {
        x: "ax",
        y: "ay",
        drag: (p, v) => {
          const xy = unprojectXY(p, v.az);
          return { ax: xy.x, ay: xy.y };
        },
      },
      B: {
        x: "bx",
        y: "by",
        drag: (p, v) => {
          const xy = unprojectXY(p, v.bz);
          return { bx: xy.x, by: xy.y };
        },
      },
    },
  },
  "linear-combination": {
    render: linearCombinationView,
    handles: {
      a: {
        x: "ax",
        y: "ay",
        drag: (p) => {
          const plot = vecPlot();
          return { ax: plot.invX(p.x), ay: plot.invY(p.y) };
        },
      },
      b: {
        x: "bx",
        y: "by",
        drag: (p) => {
          const plot = vecPlot();
          return { bx: plot.invX(p.x), by: plot.invY(p.y) };
        },
      },
    },
  },
  "collinear-coplanar": {
    render: collinearCoplanarView,
    handles: {
      a: {
        x: "a1",
        y: "a2",
        drag: (p, v) => {
          const xy = unprojectXY(p, v.a3);
          return { a1: xy.x, a2: xy.y };
        },
      },
      b: {
        x: "b1",
        y: "b2",
        drag: (p, v) => {
          const xy = unprojectXY(p, v.b3);
          return { b1: xy.x, b2: xy.y };
        },
      },
      c: {
        x: "c1",
        y: "c2",
        drag: (p, v) => {
          const xy = unprojectXY(p, v.c3);
          return { c1: xy.x, c2: xy.y };
        },
      },
    },
  },
  gauss: { render: gaussView },
  "lgs-cases": { render: lgsCasesView },
};

/** The lab kinds of Etappe 4, written out so the record above stays readable. */
export type Stage4KindName =
  | "space-points"
  | "point-locus"
  | "vector-arrow"
  | "vector-chain"
  | "linear-combination"
  | "collinear-coplanar"
  | "gauss"
  | "lgs-cases";
