import { fmt } from "../exercises/format";
import { TRI1, treeSight, triangleSides } from "../curriculum/stage-4-aehnlichkeit";
import { cosD, deg, similarBySides, sinD, tanD } from "../curriculum/math";
import {
  angleMark,
  circle,
  clipped,
  handle,
  infoBox,
  line,
  open,
  polygon,
  rect,
  text,
  type LabView,
  type Pt,
} from "./svg";
import { title } from "./view-helpers";

/** Lab views for Stage 4: Ähnlichkeit und Strahlensatz. */

const SR = { x0: 230, y0: 300, s: 26 };

const similarRectangles: LabView = {
  render(v) {
    let out = open("Zwei Rechtecke vergleichen");
    out += title(`3 cm × 2 cm und ${fmt(v.w, 1)} cm × ${fmt(v.h, 1)} cm`);
    out += rect(30, SR.y0 - 2 * SR.s, 3 * SR.s, 2 * SR.s, "lab-fill-a lab-side-a");
    out += text(30 + 1.5 * SR.s, SR.y0 + 18, "3 cm × 2 cm", "lab-text-a", "middle");
    const same = Math.abs(v.w / v.h - 1.5) < 1e-9;
    const turned = Math.abs(v.h / v.w - 1.5) < 1e-9;
    out += rect(SR.x0, SR.y0 - v.h * SR.s, v.w * SR.s, v.h * SR.s, same || turned ? "lab-fill-ok lab-side-ok" : "lab-fill-b lab-side-b");
    out += handle("corner", SR.x0 + v.w * SR.s, SR.y0 - v.h * SR.s, "Ecke des Rechtecks");
    out += infoBox(20, 70, [
      [`Breite : 3 = ${fmt(v.w / 3, 3)}`, "lab-text"],
      [`Höhe : 2 = ${fmt(v.h / 2, 3)}`, "lab-text"],
      [same ? `ähnlich, k = ${fmt(v.w / 3, 2)}` : turned ? `ähnlich (gedreht), k = ${fmt(v.h / 3, 2)}` : "nicht ähnlich", same || turned ? "lab-text-ok" : "lab-text-bad"],
    ]);
    return out + "</svg>";
  },
  handles: {
    corner: {
      x: "w",
      y: "h",
      drag: (p) => ({ w: (p.x - SR.x0) / SR.s, h: (SR.y0 - p.y) / SR.s }),
    },
  },
};

function apex(A: Pt, c: number, alpha: number, beta: number, s: number): Pt | null {
  const sides = triangleSides(c, alpha, beta);
  if (!sides) return null;
  const b = sides[1];
  return { x: A.x + b * s * cosD(alpha), y: A.y - b * s * sinD(alpha) };
}

const T2 = { x: 250, y: 300 };

function triangle(A: Pt, c: number, alpha: number, beta: number, s: number, cls: string): string {
  const C = apex(A, c, alpha, beta, s);
  if (!C) return text(A.x, A.y - 40, "Winkelsumme ≥ 180°: kein Dreieck", "lab-text-bad");
  const B = { x: A.x + c * s, y: A.y };
  return (
    polygon([A, B, C], cls) +
    angleMark(A, B, C, 18) +
    angleMark(B, C, A, 18) +
    text(A.x - 4, A.y + 16, `${fmt(alpha, 0)}°`, "lab-text-small", "middle") +
    text(B.x + 4, B.y + 16, `${fmt(beta, 0)}°`, "lab-text-small", "middle") +
    text(C.x, C.y - 8, `${fmt(180 - alpha - beta, 0)}°`, "lab-text-small", "middle")
  );
}

const T2SCALE = 25;

const similarTriangles: LabView = {
  render(v) {
    let out = open("Zwei Dreiecke auf Ähnlichkeit prüfen");
    out += title("Stimmen zwei Winkel überein?");
    out += triangle({ x: 30, y: 300 }, TRI1.c, TRI1.alpha, TRI1.beta, 25, "lab-fill-a lab-side-a");
    const C = apex(T2, v.c, v.alpha, v.beta, T2SCALE);
    out += triangle(T2, v.c, v.alpha, v.beta, T2SCALE, "lab-fill-b lab-side-b");
    if (C && C.y > 20) out += handle("apex", C.x, C.y, "Spitze des rechten Dreiecks");
    const sides = triangleSides(v.c, v.alpha, v.beta);
    const s1 = triangleSides(TRI1.c, TRI1.alpha, TRI1.beta)!;
    const same = sides !== null && similarBySides(s1, sides);
    out += infoBox(20, 70, [
      ["links: 40°, 60°, 80°", "lab-text-a"],
      [sides ? `rechts: ${fmt(v.alpha, 0)}°, ${fmt(v.beta, 0)}°, ${fmt(180 - v.alpha - v.beta, 0)}°` : "rechts: kein Dreieck", "lab-text-b"],
      [same ? `ähnlich, k = ${fmt(Math.max(...sides!) / Math.max(...s1), 2)}` : "nicht ähnlich", same ? "lab-text-ok" : "lab-text-bad"],
    ]);
    return out + "</svg>";
  },
  handles: {
    apex: {
      x: "alpha",
      y: "beta",
      drag: (p, v) => {
        const B = { x: T2.x + v.c * T2SCALE, y: T2.y };
        const alpha = deg(Math.atan2(T2.y - p.y, p.x - T2.x));
        const beta = 180 - deg(Math.atan2(B.y - p.y, p.x - B.x));
        return { alpha, beta };
      },
    },
  },
};

function rayGeometry(v: Record<string, number>) {
  const x = v.mode === 0;
  const Z = x ? { x: 40, y: 290 } : { x: 260, y: 170 };
  const s = x ? 25 : 15;
  const t = tanD(v.phi);
  const A = { x: Z.x + v.za * s, y: Z.y };
  const B = { x: A.x, y: Z.y - v.za * t * s };
  const sign = x ? 1 : -1;
  const A2 = { x: Z.x + sign * v.za2 * s, y: Z.y };
  const B2 = { x: A2.x, y: Z.y - sign * v.za2 * t * s };
  return { Z, s, A, B, A2, B2 };
}

const rayTheorem: LabView = {
  render(v) {
    const { Z, A, B, A2, B2 } = rayGeometry(v);
    let out = open("Strahlensatzfigur");
    out += title(`ZA′ : ZA = ${fmt(v.za2, 1)} : ${fmt(v.za, 1)} = ${fmt(v.za2 / v.za, 3)} = A′B′ : AB`);
    const far = v.mode === 0 ? 1.12 : 1.15;
    const end = (P: Pt) => ({ x: Z.x + (P.x - Z.x) * far, y: Z.y + (P.y - Z.y) * far });
    const r1 = [A, A2].reduce((m, P) => (Math.abs(P.x - Z.x) > Math.abs(m.x - Z.x) ? P : m));
    const r2 = [B, B2].reduce((m, P) => (Math.abs(P.x - Z.x) > Math.abs(m.x - Z.x) ? P : m));
    if (v.mode === 0) {
      out += line(Z.x, Z.y, end(r1).x, end(r1).y, "lab-axis");
      out += line(Z.x, Z.y, end(r2).x, end(r2).y, "lab-axis");
    } else {
      out += line(end(A2).x, end(A2).y, end(A).x, end(A).y, "lab-axis");
      out += line(end(B2).x, end(B2).y, end(B).x, end(B).y, "lab-axis");
    }
    out += line(A.x, A.y, B.x, B.y, "lab-side-a");
    out += line(A2.x, A2.y, B2.x, B2.y, "lab-side-b");
    out += circle(Z.x, Z.y, 4, "lab-point");
    out += text(Z.x - 6, Z.y + 16, "Z", "lab-text", "end");
    out += text(B.x + 6, B.y, "B", "lab-text-a");
    out += text(B2.x + 6, v.mode === 0 ? B2.y : B2.y + 12, "B′", "lab-text-b");
    out += text(A.x, A.y + 18, "A", "lab-text-a", "middle");
    out += text(A2.x, v.mode === 0 ? A2.y + 18 : A2.y - 10, "A′", "lab-text-b", "middle");
    out += handle("a", A.x, A.y, "Punkt A");
    out += handle("a2", A2.x, A2.y, "Punkt A′", "lab-handle lab-handle-b");
    out += infoBox(505, 60, [
      [`AB = ${fmt(v.za * tanD(v.phi), 2)}`, "lab-text-a"],
      [`A′B′ = ${fmt(v.za2 * tanD(v.phi), 2)}`, "lab-text-b"],
    ], "end");
    return out + "</svg>";
  },
  handles: {
    a: { x: "za", drag: (p, v) => ({ za: (p.x - rayGeometry(v).Z.x) / rayGeometry(v).s }) },
    a2: {
      x: "za2",
      drag: (p, v) => {
        const g = rayGeometry(v);
        return { za2: (v.mode === 0 ? p.x - g.Z.x : g.Z.x - p.x) / g.s };
      },
    },
  },
};

const TH = { tree: 480, ground: 292, s: 20 };

const treeHeight: LabView = {
  render(v) {
    const stickX = TH.tree - v.d2 * TH.s;
    const eyeX = stickX - v.d1 * TH.s;
    const y = treeSight(v);
    let out = open("Baumhöhe mit einem Peilstab bestimmen");
    out += title(`Peilhöhe am Baum: ${fmt(v.s, 1)} · ${fmt(v.d1 + v.d2, 1)} : ${fmt(v.d1, 1)} = ${fmt(y, 2)} m`);
    out += line(10, TH.ground, 510, TH.ground, "lab-axis");
    out += rect(TH.tree - 4, TH.ground - 9 * TH.s, 8, 9 * TH.s, "lab-bar-ghost");
    out += circle(TH.tree, TH.ground - 9 * TH.s - 14, 22, "lab-fill-ok lab-side-ok");
    out += line(stickX, TH.ground, stickX, TH.ground - v.s * TH.s, "lab-side-a");
    const clip = `<clipPath id="tree-clip"><rect x="0" y="36" width="520" height="${TH.ground - 36}" /></clipPath>`;
    out += clip + clipped("tree-clip", line(eyeX, TH.ground, TH.tree, TH.ground - y * TH.s, Math.abs(y - 9) < 1e-9 ? "lab-side-ok" : "lab-dashed"));
    if (y <= 12) out += circle(TH.tree, TH.ground - y * TH.s, 5, Math.abs(y - 9) < 1e-9 ? "lab-point-ok" : "lab-point-bad");
    out += text(stickX, TH.ground + 18, `${fmt(v.d1, 1)} m | ${fmt(v.d2, 0)} m`, "lab-text-tick", "middle");
    out += handle("eye", eyeX, TH.ground, "Standort des Auges");
    out += handle("stick", stickX, TH.ground - v.s * TH.s, "Spitze des Stabs", "lab-handle lab-handle-b");
    out += infoBox(20, 70, [[`Baum: 9 m, Peillinie trifft bei ${fmt(y, 2)} m`, Math.abs(y - 9) < 1e-9 ? "lab-text-ok" : "lab-text"]]);
    return out + "</svg>";
  },
  handles: {
    eye: { x: "d1", drag: (p, v) => ({ d1: (TH.tree - v.d2 * TH.s - p.x) / TH.s }) },
    stick: { y: "s", drag: (p) => ({ s: (TH.ground - p.y) / TH.s }) },
  },
};

const SC = { x0: 30, y0: 290, unit: 40 };

const scaleCube: LabView = {
  render(v) {
    const side = v.k * SC.unit;
    let out = open("Quadrat und Würfel mit dem Faktor k");
    out += title(`k = ${fmt(v.k, 1)}: Fläche · ${fmt(v.k ** 2, 2)}, Volumen · ${fmt(v.k ** 3, 3)}`);
    out += rect(SC.x0, SC.y0 - SC.unit, SC.unit, SC.unit, "lab-ghost");
    out += rect(SC.x0, SC.y0 - side, side, side, "lab-fill-a lab-side-a");
    out += handle("corner", SC.x0 + side, SC.y0 - side, "Ecke des Quadrats");
    const cx = 300;
    const d = side * 0.45;
    const front: Pt[] = [
      { x: cx, y: SC.y0 },
      { x: cx + side, y: SC.y0 },
      { x: cx + side, y: SC.y0 - side },
      { x: cx, y: SC.y0 - side },
    ];
    out += polygon([front[3], front[2], { x: front[2].x + d, y: front[2].y - d }, { x: front[3].x + d, y: front[3].y - d }], "lab-fill-c lab-side-c");
    out += polygon([front[1], { x: front[1].x + d, y: front[1].y - d }, { x: front[2].x + d, y: front[2].y - d }, front[2]], "lab-fill-c lab-side-c");
    out += polygon(front, "lab-fill-b lab-side-b");
    out += infoBox(505, 60, [
      [`Länge · ${fmt(v.k, 1)}`, "lab-text"],
      [`Fläche · ${fmt(v.k ** 2, 2)}`, "lab-text-a"],
      [`Volumen · ${fmt(v.k ** 3, 3)}`, "lab-text-b"],
    ], "end");
    return out + "</svg>";
  },
  handles: { corner: { x: "k", drag: (p) => ({ k: (p.x - SC.x0) / SC.unit }) } },
};

export const VIEWS_AEHNLICHKEIT: Record<string, LabView> = {
  "similar-rectangles": similarRectangles,
  "similar-triangles": similarTriangles,
  "ray-theorem": rayTheorem,
  "tree-height": treeHeight,
  "scale-cube": scaleCube,
};
