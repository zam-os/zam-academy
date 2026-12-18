import { fmt } from "../exercises/format";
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
  polygon,
  text,
} from "./svg";

/** Isometric projection of a point (x, y, z) into the plot plane. */
export const proj = (x: number, y: number, z: number) => ({
  x: x + 0.5 * y,
  y: z - 0.3 * y,
});

export type Vec = [number, number, number];

const dot3 = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross3 = (a: Vec, b: Vec): Vec => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const norm3 = (a: Vec) => Math.hypot(a[0], a[1], a[2]);
const scale3 = (a: Vec, s: number): Vec => [a[0] * s, a[1] * s, a[2] * s];
const add3 = (a: Vec, b: Vec): Vec => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub3 = (a: Vec, b: Vec): Vec => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];

function orthonormalBasis(n: Vec): [Vec, Vec] {
  const abs = n.map(Math.abs);
  let helper: Vec = [1, 0, 0];
  if (abs[0] <= abs[1] && abs[0] <= abs[2]) helper = [1, 0, 0];
  else if (abs[1] <= abs[2]) helper = [0, 1, 0];
  else helper = [0, 0, 1];
  const u0 = cross3(n, helper);
  const un = norm3(u0) || 1;
  const u = scale3(u0, 1 / un);
  const v0 = cross3(n, u);
  const vn = norm3(v0) || 1;
  const v = scale3(v0, 1 / vn);
  return [u, v];
}

export function axes(p: Plot, label = true): string {
  const o = p.P(0, 0);
  const axis = (x: number, y: number, z: number, name: string) => {
    const pt = proj(x, y, z);
    return (
      arrow(o.x, o.y, p.X(pt.x), p.Y(pt.y), "lab-axis", 1.2) +
      (label ? text(p.X(pt.x) + 5, p.Y(pt.y) - 4, name, "lab-text-axis") : "")
    );
  };
  return axis(4.3, 0, 0, "x") + axis(0, 4.3, 0, "y") + axis(0, 0, 4.3, "z");
}

function planeDrawing(
  p: Plot,
  clipId: string,
  normal: Vec,
  point: Vec,
  scale: number,
  fill = "lab-area",
): string {
  const len = norm3(normal);
  if (len < 1e-9) return "";
  const [u, v] = orthonormalBasis(normal);
  const corner = (s: number, t: number) =>
    add3(point, add3(scale3(u, s * scale), scale3(v, t * scale)));
  const corners: Vec[] = [corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)];
  const points = corners.map((pt) => {
    const q = proj(pt[0], pt[1], pt[2]);
    return p.P(q.x, q.y);
  });
  let out = polygon(points, fill);
  for (const s of [-0.5, 0, 0.5]) {
    for (const axis of ["u", "v"] as const) {
      const a = axis === "u" ? corner(s, -1) : corner(-1, s);
      const b = axis === "u" ? corner(s, 1) : corner(1, s);
      const qa = proj(a[0], a[1], a[2]);
      const qb = proj(b[0], b[1], b[2]);
      out += line(p.X(qa.x), p.Y(qa.y), p.X(qb.x), p.Y(qb.y), "lab-grid");
    }
  }
  return clipped(clipId, out);
}

export function segment3(p: Plot, a: Vec, b: Vec, cls: string): string {
  const qa = proj(a[0], a[1], a[2]);
  const qb = proj(b[0], b[1], b[2]);
  return line(p.X(qa.x), p.Y(qa.y), p.X(qb.x), p.Y(qb.y), cls);
}

export function point3(p: Plot, a: Vec, cls: string): string {
  const q = proj(a[0], a[1], a[2]);
  if (!p.contains(q.x, q.y)) return "";
  return circle(p.X(q.x), p.Y(q.y), 5, cls);
}

const PLANE_LAB: LabView = {
  render: (v, r) => {
    const p = new Plot(-5, 5, -5, 5);
    const normal: Vec = [v.n1, v.n2, v.n3];
    const len = norm3(normal);
    const nlen2 = normal[0] ** 2 + normal[1] ** 2 + normal[2] ** 2;
    const p0: Vec = nlen2 > 0 ? scale3(normal, v.d / nlen2) : [0, 0, 0];
    let out = open("Ebene im Schrägbild mit Normalenvektor und Abstand zum Ursprung");
    out += `<defs>${p.clip("plane-lab-clip")}</defs>`;
    out += p.grid(1, 2, "x", "y");
    out += axes(p);
    if (len > 1e-9) {
      out += planeDrawing(p, "plane-lab-clip", normal, p0, 2.2);
      const nq = add3(p0, scale3(normal, 1 / len));
      const q0 = proj(p0[0], p0[1], p0[2]);
      const q1 = proj(nq[0], nq[1], nq[2]);
      out += clipped("plane-lab-clip", arrow(p.X(q0.x), p.Y(q0.y), p.X(q1.x), p.Y(q1.y), "lab-vector-a", 2));
      out += point3(p, p0, "lab-point-ok");
    } else {
      out += text(260, 170, "Normalenvektor ist der Nullvektor", "lab-text", "middle");
    }
    out += infoBox(
      500,
      30,
      [
        [`|n→|: ${fmt(num(r, "norm"), 2)}`, "lab-info-big"],
        [`Abstand: ${fmt(num(r, "distanceOrigin"), 2)}`, "lab-info"],
        [`E: ${fmt(v.n1, 0)}x + ${fmt(v.n2, 0)}y + ${fmt(v.n3, 0)}z = ${fmt(v.d, 0)}`, "lab-info"],
      ],
      "end",
    );
    return out + close();
  },
};

const LINE_PLANE_LAB: LabView = {
  render: (v, r) => {
    const p = new Plot(-5, 5, -5, 5);
    const u: Vec = [v.a, v.b, v.c];
    const n: Vec = [v.n1, v.n2, v.n3];
    const un = norm3(u);
    const nn = norm3(n);
    let out = open("Gerade und Ebene im Schrägbild mit Schnittwinkel");
    out += `<defs>${p.clip("line-plane-clip")}</defs>`;
    out += p.grid(1, 2, "x", "y");
    out += axes(p);
    if (nn > 1e-9) {
      out += planeDrawing(p, "line-plane-clip", n, [0, 0, 0], 2.2);
      const q0 = proj(0, 0, 0);
      const nq = scale3(n, 1.2 / nn);
      const qn = proj(nq[0], nq[1], nq[2]);
      out += clipped("line-plane-clip", arrow(p.X(q0.x), p.Y(q0.y), p.X(qn.x), p.Y(qn.y), "lab-vector-b", 2));
    }
    if (un > 1e-9) {
      const start = scale3(u, -3.2 / un);
      const end = scale3(u, 3.2 / un);
      out += clipped("line-plane-clip", segment3(p, start, end, "lab-curve"));
      if (nn > 1e-9 && Math.abs(dot3(u, n)) > 1e-9) {
        const footParam = dot3(u, n); // intersection of line t*u with plane n·x=0 is t=0
        if (Math.abs(footParam) > 1e-9) out += point3(p, [0, 0, 0], "lab-point");
      }
    }
    out += infoBox(
      500,
      30,
      [
        [String(r.relation), "lab-info-big"],
        [`Winkel: ${fmt(num(r, "angle"), 1)}°`, "lab-info"],
        [`u→ · n→: ${fmt(num(r, "dot"), 1)}`, "lab-info"],
      ],
      "end",
    );
    return out + close();
  },
};

const POINT_PLANE_LAB: LabView = {
  render: (v, r) => {
    const p = new Plot(-5, 5, -5, 5);
    const n: Vec = [v.n1, v.n2, v.n3];
    const pt: Vec = [v.p1, v.p2, v.p3];
    const nn = norm3(n);
    const dotPN = dot3(n, pt);
    const foot: Vec = nn > 0 ? sub3(pt, scale3(n, dotPN / (nn * nn))) : pt;
    const mirror: Vec = nn > 0 ? sub3(pt, scale3(n, (2 * dotPN) / (nn * nn))) : pt;
    let out = open("Punkt, Lotfußpunkt und Spiegelpunkt an einer Ebene");
    out += `<defs>${p.clip("point-plane-clip")}</defs>`;
    out += p.grid(1, 2, "x", "y");
    out += axes(p);
    out += planeDrawing(p, "point-plane-clip", n, [0, 0, 0], 2.2);
    out += clipped("point-plane-clip", segment3(p, pt, mirror, "lab-dashed"));
    out += point3(p, pt, "lab-point");
    out += point3(p, foot, "lab-point-ok");
    out += point3(p, mirror, "lab-point-bad");
    const labels = [
      [pt, "P"],
      [foot, "F"],
      [mirror, "S"],
    ] as Array<[Vec, string]>;
    for (const [q3, label] of labels) {
      const q = proj(q3[0], q3[1], q3[2]);
      if (p.contains(q.x, q.y)) out += text(p.X(q.x) + 8, p.Y(q.y) - 7, label, "lab-text-label");
    }
    out += infoBox(
      500,
      30,
      [
        [`Abstand: ${fmt(num(r, "distance"), 2)}`, "lab-info-big"],
        [`F: (${fmt(foot[0], 2)} | ${fmt(foot[1], 2)} | ${fmt(foot[2], 2)})`, "lab-info"],
        [`S: (${fmt(mirror[0], 2)} | ${fmt(mirror[1], 2)} | ${fmt(mirror[2], 2)})`, "lab-info"],
      ],
      "end",
    );
    return out + close();
  },
};

export const BOS13_GEOMETRY_VIEWS = {
  "plane-lab": PLANE_LAB,
  "line-plane-lab": LINE_PLANE_LAB,
  "point-plane-lab": POINT_PLANE_LAB,
} as const;
