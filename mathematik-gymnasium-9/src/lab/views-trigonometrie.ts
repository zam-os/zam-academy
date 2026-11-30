import { fmt } from "../exercises/format";
import { atanD, cosD, cosineSide, deg, sinD, tanD } from "../curriculum/math";
import { sightHeight, sineValid } from "../curriculum/stage-7-trigonometrie";
import {
  angleMark,
  arcPath,
  circle,
  clipped,
  dashedLine,
  handle,
  infoBox,
  line,
  open,
  path,
  polar,
  polygon,
  rect,
  sideLabel,
  text,
  type LabView,
  type Pt,
} from "./svg";
import { title } from "./view-helpers";

/** Lab views for Stage 7: Trigonometrie (LB 7.1 and LB 7.2). */

const RA = { x0: 40, y0: 300, s: 26 };

const ratioAngle: LabView = {
  render(v) {
    const A = { x: RA.x0, y: RA.y0 };
    const C = { x: RA.x0 + v.b * RA.s, y: RA.y0 };
    const B = { x: C.x, y: RA.y0 - v.a * RA.s };
    const alpha = atanD(v.a / v.b);
    let out = open("Rechtwinkliges Dreieck mit Winkel alpha");
    out += title(`Gegenkathete : Ankathete = ${fmt(v.a, 0)} : ${fmt(v.b, 0)} = ${fmt(v.a / v.b, 3)}  ⇒  α ≈ ${fmt(alpha, 2)}°`);
    out += polygon([A, C, B], "lab-fill-a lab-side-a");
    out += angleMark(A, C, B, 30, "lab-angle-ok");
    out += angleMark(C, A, B, 14, "lab-angle", true);
    out += sideLabel(A, C, "Ankathete", 16, "lab-text-small");
    out += text(C.x + 8, (C.y + B.y) / 2 + 4, "Gegenkathete", "lab-text-small", "start");
    out += text(A.x + 36, A.y - 8, "α", "lab-text-ok");
    out += handle("C", C.x, C.y, "Ecke C (Ankathete)");
    out += handle("B", B.x, B.y, "Ecke B (Gegenkathete)", "lab-handle lab-handle-b");
    return out + "</svg>";
  },
  handles: {
    C: { x: "b", drag: (p) => ({ b: (p.x - RA.x0) / RA.s }) },
    B: { y: "a", drag: (p) => ({ a: (RA.y0 - p.y) / RA.s }) },
  },
};

const SCT = { x0: 40, y0: 300, s: 26 };

const sinCosTan: LabView = {
  render(v) {
    const A = { x: SCT.x0, y: SCT.y0 };
    const B = { x: A.x + v.c * SCT.s * cosD(v.alpha), y: A.y - v.c * SCT.s * sinD(v.alpha) };
    const C = { x: B.x, y: A.y };
    let out = open("Sinus, Kosinus und Tangens im rechtwinkligen Dreieck");
    out += title(`α = ${fmt(v.alpha, 0)}°, Hypotenuse ${fmt(v.c, 0)} cm`);
    out += polygon([A, C, B], "lab-fill-a lab-side-a");
    out += line(A.x, A.y, B.x, B.y, "lab-side-ok");
    out += line(C.x, C.y, B.x, B.y, "lab-side-b");
    out += angleMark(A, C, B, 30, "lab-angle-ok");
    out += angleMark(C, B, A, 14, "lab-angle", true);
    out += text((A.x + B.x) / 2 - 10, (A.y + B.y) / 2 - 8, `H = ${fmt(v.c, 1)}`, "lab-text-ok", "end");
    out += text(C.x + 8, (C.y + B.y) / 2 + 4, `GK ≈ ${fmt(v.c * sinD(v.alpha), 2)}`, "lab-text-b", "start");
    out += sideLabel(A, C, `AK ≈ ${fmt(v.c * cosD(v.alpha), 2)}`, 16, "lab-text-a");
    out += handle("B", B.x, B.y, "Ecke B");
    out += infoBox(505, 70, [
      [`sin α ≈ ${fmt(sinD(v.alpha), 4)}`, "lab-text-b"],
      [`cos α ≈ ${fmt(cosD(v.alpha), 4)}`, "lab-text-a"],
      [`tan α ≈ ${fmt(tanD(v.alpha), 4)}`, "lab-text"],
    ], "end");
    return out + "</svg>";
  },
  handles: {
    B: {
      x: "alpha",
      y: "c",
      drag: (p) => ({
        alpha: deg(Math.atan2(SCT.y0 - p.y, p.x - SCT.x0)),
        c: Math.hypot(p.x - SCT.x0, SCT.y0 - p.y) / SCT.s,
      }),
    },
  },
};

const TI = { x0: 60, y0: 300, r: 230 };

const identities: LabView = {
  render(v) {
    const P = polar(TI.x0, TI.y0, TI.r, v.alpha);
    const foot = { x: P.x, y: TI.y0 };
    const s = sinD(v.alpha);
    const c = cosD(v.alpha);
    let out = open("Einheitsdreieck im Viertelkreis");
    out += title(`(sin ${fmt(v.alpha, 0)}°)² + (cos ${fmt(v.alpha, 0)}°)² = ${fmt(s * s, 3)} + ${fmt(c * c, 3)} = 1`);
    out += path(arcPath(TI.x0, TI.y0, TI.r, 0, 90), "lab-ghost");
    out += line(TI.x0, TI.y0, TI.x0 + TI.r + 10, TI.y0, "lab-axis");
    out += line(TI.x0, TI.y0, TI.x0, TI.y0 - TI.r - 10, "lab-axis");
    out += polygon([{ x: TI.x0, y: TI.y0 }, foot, P], "lab-fill-a lab-side-a");
    out += line(foot.x, foot.y, P.x, P.y, "lab-side-b");
    out += line(TI.x0, TI.y0, foot.x, foot.y, "lab-side-c");
    out += angleMark({ x: TI.x0, y: TI.y0 }, foot, P, 30, "lab-angle-ok");
    out += angleMark(P, { x: TI.x0, y: TI.y0 }, foot, 22, "lab-angle");
    out += text(foot.x + 6, (foot.y + P.y) / 2, `sin α ≈ ${fmt(s, 3)}`, "lab-text-b");
    out += text((TI.x0 + foot.x) / 2, TI.y0 + 18, `cos α ≈ ${fmt(c, 3)}`, "lab-text-c", "middle");
    out += handle("P", P.x, P.y, "Punkt auf dem Viertelkreis");
    out += rect(330, 46, 170, 20, "lab-cell");
    out += rect(330, 46, 170 * s * s, 20, "lab-bar-b");
    out += rect(330 + 170 * s * s, 46, 170 * c * c, 20, "lab-bar-c");
    out += infoBox(505, 96, [
      [`tan α ≈ ${fmt(s / c, 3)}`, "lab-text-big"],
      [`90° − α = ${fmt(90 - v.alpha, 0)}°`, "lab-text"],
      [`cos ${fmt(90 - v.alpha, 0)}° = sin ${fmt(v.alpha, 0)}°`, "lab-text-small"],
    ], "end");
    return out + "</svg>";
  },
  handles: {
    P: { x: "alpha", drag: (p) => ({ alpha: deg(Math.atan2(TI.y0 - p.y, p.x - TI.x0)) }) },
  },
};

const EL = { ground: 290, tower: 470, s: 4 };
const elPos = (v: Record<string, number>) => ({ eyeX: EL.tower - v.d * EL.s });

const elevation: LabView = {
  render(v) {
    const { eyeX } = elPos(v);
    const h = sightHeight(v);
    const hit = Math.abs(h - 35) < 0.5;
    const towerTop = EL.ground - 35 * 6;
    const yOf = (m: number) => EL.ground - m * 6;
    let out = open("Höhenwinkel zur Turmspitze");
    out += title(`h = ${fmt(v.e, 1)} m + ${fmt(v.d, 1)} m · tan ${fmt(v.alpha, 1)}° ≈ ${fmt(h, 2)} m`);
    out += line(10, EL.ground, 510, EL.ground, "lab-axis");
    out += rect(EL.tower - 6, towerTop, 12, EL.ground - towerTop, "lab-bar-ghost");
    out += dashedLine(eyeX, yOf(v.e), EL.tower, yOf(v.e));
    const clip = `<clipPath id="el-clip"><rect x="0" y="36" width="520" height="${EL.ground - 36}" /></clipPath>`;
    out += clip + clipped("el-clip", line(eyeX, yOf(v.e), EL.tower, yOf(h), hit ? "lab-side-ok" : "lab-side-a"));
    out += line(eyeX, EL.ground, eyeX, yOf(v.e), "lab-side-b");
    const aim = { x: eyeX + 60 * cosD(v.alpha), y: yOf(v.e) - 60 * sinD(v.alpha) };
    out += path(arcPath(eyeX, yOf(v.e), 28, 0, v.alpha), "lab-angle-ok");
    out += text(eyeX + 34, yOf(v.e) - 6, `${fmt(v.alpha, 1)}°`, "lab-text-small");
    out += handle("eye", eyeX, EL.ground, "Standort");
    out += handle("aim", aim.x, aim.y, "Peilrichtung", "lab-handle lab-handle-b");
    out += infoBox(20, 70, [[hit ? "Turmspitze getroffen" : `Abweichung ${fmt(h - 35, 2)} m`, hit ? "lab-text-ok" : "lab-text"]]);
    return out + "</svg>";
  },
  handles: {
    eye: { x: "d", drag: (p) => ({ d: (EL.tower - p.x) / EL.s }) },
    aim: {
      y: "alpha",
      drag: (p, v) => {
        const { eyeX } = elPos(v);
        const y0 = EL.ground - v.e * 6;
        return { alpha: deg(Math.atan2(y0 - p.y, p.x - eyeX)) };
      },
    },
  },
};

const UC = { cx: 170, cy: 175, r: 120 };

const unitCircle: LabView = {
  render(v) {
    const P = polar(UC.cx, UC.cy, UC.r, v.alpha);
    const s = sinD(v.alpha);
    const c = cosD(v.alpha);
    let out = open("Einheitskreis mit Punkt P");
    out += title(`P(cos ${fmt(v.alpha, 0)}° | sin ${fmt(v.alpha, 0)}°) = (${fmt(c, 3)} | ${fmt(s, 3)})`);
    out += circle(UC.cx, UC.cy, UC.r, "lab-ghost");
    out += line(UC.cx - UC.r - 20, UC.cy, UC.cx + UC.r + 20, UC.cy, "lab-axis");
    out += line(UC.cx, UC.cy + UC.r + 20, UC.cx, UC.cy - UC.r - 20, "lab-axis");
    ["I", "II", "III", "IV"].forEach((q, i) => {
      const Q = polar(UC.cx, UC.cy, UC.r * 0.75, 45 + 90 * i);
      out += text(Q.x, Q.y, q, "lab-text-muted", "middle");
    });
    out += path(arcPath(UC.cx, UC.cy, 26, 0, v.alpha), "lab-angle-ok");
    out += line(UC.cx, UC.cy, P.x, P.y, "lab-side-ok");
    out += line(P.x, P.y, P.x, UC.cy, "lab-side-b");
    out += line(UC.cx, UC.cy, P.x, UC.cy, "lab-side-a");
    const twin = polar(UC.cx, UC.cy, UC.r, 180 - v.alpha);
    out += circle(twin.x, twin.y, 5, "lab-point-b");
    out += handle("P", P.x, P.y, "Punkt P auf dem Einheitskreis");
    out += infoBox(505, 80, [
      [`sin α = ${fmt(s, 3)} (${s > 1e-9 ? "+" : s < -1e-9 ? "−" : "0"})`, "lab-text-b"],
      [`cos α = ${fmt(c, 3)} (${c > 1e-9 ? "+" : c < -1e-9 ? "−" : "0"})`, "lab-text-a"],
      [`gleicher Sinus: ${fmt(((180 - v.alpha) % 360 + 360) % 360, 0)}°`, "lab-text-small"],
      [`Taschenrechner bei cos⁻¹: ${fmt(Math.acos(c) * (180 / Math.PI), 0)}°`, "lab-text-small"],
    ], "end");
    return out + "</svg>";
  },
  handles: {
    P: {
      x: "alpha",
      drag: (p) => ({ alpha: ((deg(Math.atan2(UC.cy - p.y, p.x - UC.cx)) % 360) + 360) % 360 }),
    },
  },
};

const SL = { x0: 120, y0: 290, s: 26 };

function sineApex(v: Record<string, number>): Pt | null {
  if (!sineValid(v)) return null;
  const gamma = 180 - v.alpha - v.beta;
  const b = (v.c * sinD(v.beta)) / sinD(gamma);
  return { x: SL.x0 + b * SL.s * cosD(v.alpha), y: SL.y0 - b * SL.s * sinD(v.alpha) };
}

const sineLaw: LabView = {
  render(v) {
    const A = { x: SL.x0, y: SL.y0 };
    const B = { x: SL.x0 + v.c * SL.s, y: SL.y0 };
    const C = sineApex(v);
    let out = open("Dreieck zum Sinussatz mit Höhe");
    if (!C) {
      out += title("α + β ist zu groß: kein Dreieck");
      out += line(A.x, A.y, B.x, B.y, "lab-side-a");
      return out + "</svg>";
    }
    const gamma = 180 - v.alpha - v.beta;
    const q = v.c / sinD(gamma);
    out += title(`a : sin α = b : sin β = c : sin γ ≈ ${fmt(q, 3)}`);
    out += polygon([A, B, C], "lab-fill-a lab-side-a");
    out += dashedLine(C.x, C.y, C.x, SL.y0);
    if (C.x < A.x || C.x > B.x) out += dashedLine(Math.min(A.x, C.x), SL.y0, Math.max(B.x, C.x), SL.y0);
    out += angleMark(A, B, C, 20);
    out += angleMark(B, C, A, 20);
    out += angleMark(C, A, B, 20);
    out += sideLabel(B, C, `a ≈ ${fmt(q * sinD(v.alpha), 2)}`, 16);
    out += sideLabel(C, A, `b ≈ ${fmt(q * sinD(v.beta), 2)}`, 16);
    out += sideLabel(A, B, `c = ${fmt(v.c, 0)}`, 16);
    out += text(C.x + 6, (C.y + SL.y0) / 2, "h", "lab-text-small");
    if (C.y > 30) out += handle("C", C.x, C.y, "Ecke C");
    out += infoBox(505, 70, [
      [`α = ${fmt(v.alpha, 0)}°, β = ${fmt(v.beta, 0)}°, γ = ${fmt(gamma, 0)}°`, "lab-text-small"],
      [`Höhe h = b · sin α = a · sin β ≈ ${fmt(q * sinD(v.beta) * sinD(v.alpha), 2)}`, "lab-text-small"],
    ], "end");
    return out + "</svg>";
  },
  handles: {
    C: {
      x: "alpha",
      y: "beta",
      drag: (p, v) => {
        const Bx = SL.x0 + v.c * SL.s;
        return {
          alpha: deg(Math.atan2(SL.y0 - p.y, p.x - SL.x0)),
          beta: 180 - deg(Math.atan2(SL.y0 - p.y, p.x - Bx)),
        };
      },
    },
  },
};

const CL = { x0: 230, y0: 280, s: 20 };

const cosineLaw: LabView = {
  render(v) {
    const A = { x: CL.x0, y: CL.y0 };
    const B = { x: CL.x0 + v.c * CL.s, y: CL.y0 };
    const C = { x: CL.x0 + v.b * CL.s * cosD(v.alpha), y: CL.y0 - v.b * CL.s * sinD(v.alpha) };
    const a = cosineSide(v.b, v.c, v.alpha);
    const raw = -2 * v.b * v.c * cosD(v.alpha);
    const corr = Math.abs(raw) < 1e-9 ? 0 : raw;
    let out = open("Dreieck zum Kosinussatz");
    out += title(`a² = ${fmt(v.b * v.b, 0)} + ${fmt(v.c * v.c, 0)} ${corr >= 0 ? "+" : "−"} ${fmt(Math.abs(corr), 2)} = ${fmt(a * a, 2)}`);
    out += polygon([A, B, C], Math.abs(v.alpha - 90) < 1e-9 ? "lab-fill-ok lab-side-ok" : "lab-fill-a lab-side-a");
    out += line(B.x, B.y, C.x, C.y, "lab-side-b");
    out += angleMark(A, B, C, 22, "lab-angle-ok", Math.abs(v.alpha - 90) < 1e-9);
    out += sideLabel(A, B, `c = ${fmt(v.c, 0)}`, 16);
    out += sideLabel(C, A, `b = ${fmt(v.b, 0)}`, 16);
    out += sideLabel(B, C, `a ≈ ${fmt(a, 2)}`, 16, "lab-text-b");
    out += handle("B", B.x, B.y, "Ecke B");
    out += handle("C", C.x, C.y, "Ecke C", "lab-handle lab-handle-b");
    out += infoBox(20, 70, [
      [`α = ${fmt(v.alpha, 0)}°`, "lab-text-ok"],
      [`Korrekturterm ${corr === 0 ? "0" : `${corr > 0 ? "+" : "−"}${fmt(Math.abs(corr), 2)}`}`, corr > 1e-9 ? "lab-text-bad" : "lab-text"],
      [Math.abs(v.alpha - 90) < 1e-9 ? "Pythagoras: a² = b² + c²" : "", "lab-text-small"],
    ]);
    return out + "</svg>";
  },
  handles: {
    B: { x: "c", drag: (p) => ({ c: (p.x - CL.x0) / CL.s }) },
    C: {
      x: "alpha",
      y: "b",
      drag: (p) => ({
        alpha: deg(Math.atan2(CL.y0 - p.y, p.x - CL.x0)),
        b: Math.hypot(p.x - CL.x0, CL.y0 - p.y) / CL.s,
      }),
    },
  },
};

export const VIEWS_TRIGONOMETRIE: Record<string, LabView> = {
  "ratio-angle": ratioAngle,
  "sin-cos-tan": sinCosTan,
  "trig-identities": identities,
  "elevation-angle": elevation,
  "unit-circle": unitCircle,
  "sine-law": sineLaw,
  "cosine-law": cosineLaw,
};
