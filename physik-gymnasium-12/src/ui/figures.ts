import { fmt } from "../exercises/format";
import type { ModelKind } from "../model/types";
import {
  acFilterState,
  braggReflection,
  capacitorState,
  coulombForce,
  dampedOscillation,
  daqSampling,
  deflectionTrajectory,
  dielectricState,
  dipoleState,
  doubleSlitState,
  eddyDecay,
  efieldForce,
  EM_UTILITY_CRITERIA,
  EM_UTILITY_OPTIONS,
  emSpectrumBand,
  emUtilityScore,
  emWaveState,
  generatorPeak,
  gratingDiffraction,
  hallSensor,
  helmholtzAxis,
  inductionPulse,
  lcMechAnalogy,
  lcOscillator,
  lorentzOrbit,
  malusLaw,
  massSpecState,
  multiSlitIntensity,
  phasorWave,
  potentialState,
  rcDischarge,
  rcEulerCompare,
  rcRegressionData,
  relParticle,
  resonanceCurve,
  rlSwitch,
  selfInductionState,
  singleSlitIntensity,
  solenoidField,
  structureUncertainty,
  superposFields,
  wavePhasorSum,
  xraySpectrum,
} from "../models";
import { esc } from "../workshop";

/**
 * Einheitlicher Farbcode für physikalische Größen in allen Abbildungen:
 * v Geschwindigkeit / E-Feld / Spannung · f Kraft / Strom · a B-Feld / Fluss / Beschleunigung ·
 * s Weg / Radius / Ladung / Wellenlänge · t Zeit / Phase / Frequenz · e Energie / Potential / Licht ·
 * x zweite Messreihe / Einhüllende · one dritte Serie / Referenz.
 */
export type Tone =
  | "v"
  | "f"
  | "a"
  | "s"
  | "t"
  | "e"
  | "x"
  | "one"
  | "ok"
  | "bad"
  | "mute"
  | "acc"
  | "ink";

interface Figure {
  label: string;
  height: number;
  body: string;
  legend: Array<[Tone, string]>;
  motion?: string;
}

type Values = Record<string, number>;
type Point = [number, number];

const W = 480;
const TAU = 2 * Math.PI;
const clamp = (value: number, lo: number, hi: number): number =>
  Math.min(hi, Math.max(lo, value));
const n = (value: number): string => String(Math.round(value * 10) / 10);
const ratio = (value: number): string => String(Math.round(value * 1000) / 1000);
const seconds = (value: number): string => `${ratio(value)}s`;
const polar = (cx: number, cy: number, r: number, degrees: number): Point => [
  cx + r * Math.cos((degrees * Math.PI) / 180),
  cy - r * Math.sin((degrees * Math.PI) / 180),
];

const line = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  tone: Tone,
  extra = "",
): string =>
  `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" class="ln q-${tone}${extra ? ` ${extra}` : ""}"/>`;

const dot = (
  x: number,
  y: number,
  r: number,
  tone: Tone,
  extra = "",
): string =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" class="fl q-${tone}${extra ? ` ${extra}` : ""}"/>`;

const rect = (
  x: number,
  y: number,
  width: number,
  height: number,
  tone: Tone,
  extra = "",
): string =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, width))}" height="${n(Math.max(0, height))}" class="fl q-${tone}${extra ? ` ${extra}` : ""}"/>`;

const text = (
  x: number,
  y: number,
  content: string,
  tone: Tone = "ink",
  anchor: "start" | "middle" | "end" = "middle",
  extra = "",
): string =>
  `<text x="${n(x)}" y="${n(y)}" text-anchor="${anchor}" class="q-${tone}${extra ? ` ${extra}` : ""}">${esc(content)}</text>`;

const pathData = (points: Point[]): string =>
  points.map(([x, y], i) => `${i ? "L" : "M"}${n(x)} ${n(y)}`).join("");

const stroke = (points: Point[], tone: Tone, extra = ""): string =>
  `<path d="${pathData(points)}" class="ln q-${tone}${extra ? ` ${extra}` : ""}"/>`;

const area = (points: Point[], tone: Tone, extra = "soft"): string =>
  `<path d="${pathData(points)}Z" class="fl q-${tone} ${extra}"/>`;

function arrow(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  tone: Tone,
  extra = "",
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.hypot(dx, dy);
  if (!(length >= 1)) return "";
  const ux = dx / length;
  const uy = dy / length;
  const head = Math.min(11, length * 0.65);
  const half = head * 0.45;
  const bx = x2 - ux * head;
  const by = y2 - uy * head;
  const shaft = `x1="${n(x1)}" y1="${n(y1)}" x2="${n(bx)}" y2="${n(by)}"`;
  const tip = `points="${n(x2)},${n(y2)} ${n(bx - uy * half)},${n(by + ux * half)} ${n(bx + uy * half)},${n(by - ux * half)}"`;
  const rim = extra.split(" ").includes("over")
    ? `<g class="rim"><line ${shaft}/><polygon ${tip}/></g>`
    : "";
  return `${rim}<g class="q-${tone}${extra ? ` ${extra}` : ""}"><line ${shaft} class="ln thick"/><polygon ${tip} class="fl"/></g>`;
}

function ticks(lo: number, hi: number, target = 4): number[] {
  const width = hi - lo;
  if (!(width > 0)) return [lo];
  const raw = width / target;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const normal = raw / magnitude;
  const step =
    (normal < 1.5 ? 1 : normal < 3.5 ? 2 : normal < 7.5 ? 5 : 10) * magnitude;
  const out: number[] = [];
  for (
    let i = Math.ceil(lo / step - 1e-9);
    i * step <= hi + step * 1e-9 && out.length < 12;
    i++
  )
    out.push(Number((i * step).toPrecision(12)));
  return out;
}

interface FrameSpec {
  left?: number;
  right?: number;
  top: number;
  bottom: number;
  x0?: number;
  x1: number;
  y0: number;
  y1: number;
  xLabel: string;
  yLabel: string;
  xTicks?: number[];
  yTicks?: number[];
  digits?: number;
}

interface Frame {
  x: (value: number) => number;
  y: (value: number) => number;
  axes: string;
  plot: (data: string) => string;
}

function frame(spec: FrameSpec): Frame {
  const left = spec.left ?? 54;
  const right = spec.right ?? 456;
  const { top, bottom } = spec;
  const x0 = spec.x0 ?? 0;
  const width = spec.x1 - x0 || 1;
  const height = spec.y1 - spec.y0 || 1;
  const digits = spec.digits ?? 2;
  const x = (value: number) =>
    left +
    ((clamp(value, x0 - width, spec.x1 + width) - x0) / width) * (right - left);
  const y = (value: number) =>
    bottom -
    ((clamp(value, spec.y0 - height, spec.y1 + height) - spec.y0) / height) *
      (bottom - top);
  const xs = spec.xTicks ?? ticks(x0, spec.x1);
  const ys = spec.yTicks ?? ticks(spec.y0, spec.y1);
  const axes =
    ys
      .map(
        (t) =>
          `<line x1="${left}" y1="${n(y(t))}" x2="${right}" y2="${n(y(t))}" class="grid"/><text x="${left - 6}" y="${n(y(t) + 4)}" text-anchor="end" class="tick">${fmt(t, digits)}</text>`,
      )
      .join("") +
    xs
      .map(
        (t) =>
          `<line x1="${n(x(t))}" y1="${top}" x2="${n(x(t))}" y2="${bottom}" class="grid"/><text x="${n(x(t))}" y="${bottom + 15}" text-anchor="middle" class="tick">${fmt(t, digits)}</text>`,
      )
      .join("") +
    (spec.y0 < 0 && spec.y1 > 0
      ? `<line x1="${left}" y1="${n(y(0))}" x2="${right}" y2="${n(y(0))}" class="axis zero"/>`
      : "") +
    `<path d="M${left} ${top}V${bottom}H${right}" class="axis"/><text x="${left}" y="${top - 10}" class="axis-title">${esc(spec.yLabel)}</text><text x="${right}" y="${bottom + 31}" text-anchor="end" class="axis-title">${esc(spec.xLabel)}</text>`;
  const pad = 7;
  const box = `${left - pad} ${top - pad} ${right - left + 2 * pad} ${bottom - top + 2 * pad}`;
  return {
    x,
    y,
    axes,
    plot: (data) =>
      `<svg x="${left - pad}" y="${top - pad}" width="${right - left + 2 * pad}" height="${bottom - top + 2 * pad}" viewBox="${box}">${data}</svg>`,
  };
}

const sample = (
  from: number,
  to: number,
  count: number,
  f: (value: number) => number,
): Point[] =>
  Array.from({ length: count + 1 }, (_, i) => {
    const value = from + ((to - from) * i) / count;
    return [value, f(value)];
  });

const onFrame = (fr: Frame, points: Point[]): Point[] =>
  points.map(([px, py]) => [fr.x(px), fr.y(py)]);

/** Wavelength (380..750 nm) mapped to visible spectrum tone/hex for optical plots. */
export function colourName(nm: number): string {
  if (nm < 450) return "Violett / Blau";
  if (nm < 495) return "Blau";
  if (nm < 570) return "Grün";
  if (nm < 595) return "Gelb";
  if (nm < 625) return "Orange";
  return "Rot";
}

function wavelengthHex(nm: number): string {
  if (nm < 450) return "#7c3aed";
  if (nm < 495) return "#2563eb";
  if (nm < 570) return "#16a34a";
  if (nm < 595) return "#d97706";
  if (nm < 625) return "#ea580c";
  return "#dc2626";
}

function coilSymbol(cx: number, yTop: number, yBot: number, loops = 5, tone: Tone = "a"): string {
  const h = yBot - yTop;
  const dy = h / loops;
  let d = `M${n(cx - 14)} ${n(yTop)}`;
  for (let i = 0; i < loops; i++) {
    const y0 = yTop + i * dy;
    d += `C${n(cx + 18)} ${n(y0 + dy * 0.15)},${n(cx + 18)} ${n(y0 + dy * 0.85)},${n(cx - 14)} ${n(y0 + dy)}`;
  }
  return `<path d="${d}" class="ln q-${tone}"/>`;
}

function energyBar(
  x: number,
  y: number,
  w: number,
  h: number,
  frac: number,
  tone: Tone,
  title: string,
): string {
  const filled = clamp(frac, 0, 1) * w;
  return (
    rect(x, y, w, h, "mute", "soft") +
    `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="4" class="ln q-mute thin"/>` +
    rect(x, y, filled, h, tone) +
    text(x, y - 5, title, tone, "start", "tick")
  );
}

const FIGURES: Record<ModelKind, (v: Values) => Figure> = {
  efield: (v) => {
    const r = efieldForce(v.q, v.E);
    const arrowLen = 28 + (v.E / 100) * 65;
    let scene = "";
    if (v.mode === 0) {
      scene += rect(56, 36, 12, 168, "f") + rect(412, 36, 12, 168, "v");
      scene += text(62, 26, "+", "f", "middle", "strong") + text(418, 26, "−", "v", "middle", "strong");
      for (const y of [56, 88, 120, 152, 184]) {
        scene += arrow(76, y, 402, y, "v");
      }
      scene += dot(220, 120, 9, "s", "body") + text(220, 105, `q = +${fmt(v.q, 0)} µC`, "s", "middle", "tick");
      scene += arrow(229, 120, 229 + arrowLen, 120, "f", "over");
    } else if (v.mode === 1) {
      const cx = 190;
      const cy = 122;
      for (const deg of [0, 36, 72, 108, 144, 180, 216, 252, 288, 324]) {
        const [x1, y1] = polar(cx, cy, 22, deg);
        const [x2, y2] = polar(cx, cy, 92, deg);
        scene += arrow(x1, y1, x2, y2, "v");
      }
      scene += dot(cx, cy, 14, "f", "body") + text(cx, cy + 5, "+", "ink", "middle", "strong");
      scene += dot(310, cy, 8, "s", "body") + arrow(318, cy, 318 + arrowLen * 0.85, cy, "f", "over");
      scene += text(310, cy - 14, `q = +${fmt(v.q, 0)} µC`, "s", "middle", "tick");
    } else {
      const pX = 140;
      const mX = 340;
      const cy = 122;
      scene += arrow(pX + 16, cy, mX - 16, cy, "v");
      for (const dy of [-28, 28, -56, 56]) {
        scene += `<path d="M${pX + 12} ${cy + dy * 0.25}Q240 ${cy + dy * 1.4} ${mX - 12} ${cy + dy * 0.25}" class="ln q-v"/>`;
        scene += arrow(234, cy + dy * 0.82, 246, cy + dy * 0.82, "v");
      }
      scene += dot(pX, cy, 14, "f", "body") + text(pX, cy + 5, "+", "ink", "middle", "strong");
      scene += dot(mX, cy, 14, "v", "body") + text(mX, cy + 5, "−", "ink", "middle", "strong");
      scene += dot(240, cy, 7, "s", "body") + arrow(247, cy, 247 + arrowLen * 0.7, cy, "f", "over");
    }
    scene += text(240, 232, `F_el = q · E = ${fmt(r.mN, 1)} mN`, "f", "middle");
    return {
      label: `Elektrisches Feld (${v.mode === 0 ? "Plattenkondensator" : v.mode === 1 ? "Punktladung" : "Dipol"}) mit Probeladung ${fmt(v.q, 0)} Mikrocoulomb bei Feldstärke ${fmt(v.E, 0)} Kilovolt pro Meter; Kraft ${fmt(r.mN, 1)} Millinewton.`,
      height: 248,
      body: scene,
      legend: [
        ["v", "elektrische Feldlinien E"],
        ["s", "Probeladung q"],
        ["f", "elektrische Kraft F_el"],
      ],
    };
  },

  superpos: (v) => {
    const res = superposFields(v.e1, v.e2, v.angle);
    const ox = 160;
    const oy = 178;
    const scale = 2.4;
    const x1 = ox + v.e1 * scale;
    const y1 = oy;
    const rad = (v.angle * Math.PI) / 180;
    const x2 = ox + v.e2 * Math.cos(rad) * scale;
    const y2 = oy - v.e2 * Math.sin(rad) * scale;
    const xr = ox + res.ex * scale;
    const yr = oy - res.ey * scale;
    let body =
      dot(ox, oy, 5, "ink") +
      arrow(ox, oy, x1, y1, "v") +
      arrow(ox, oy, x2, y2, "x") +
      line(x1, y1, xr, yr, "mute", "dash thin") +
      line(x2, y2, xr, yr, "mute", "dash thin");
    if (res.eRes > 1e-6) {
      body += arrow(ox, oy, xr, yr, "f", "over");
      body += text(xr + 8, yr - 6, `E_res = ${fmt(res.eRes, 1)} kV/m`, "f", res.ex >= 0 ? "start" : "end", "tick");
    } else {
      body += text(ox, oy - 18, "E_res = 0 (Felder heben sich auf)", "f", "middle", "tick");
    }
    body +=
      text((ox + x1) / 2, oy + 20, `E₁ = ${fmt(v.e1, 0)} kV/m`, "v", "middle", "tick") +
      text(x2, y2 - 10, `E₂ = ${fmt(v.e2, 0)} kV/m`, "x", v.angle > 90 ? "end" : "start", "tick");
    return {
      label: `Vektoraddition zweier elektrischer Feldstärken ${fmt(v.e1, 0)} und ${fmt(v.e2, 0)} Kilovolt pro Meter unter dem Winkel ${fmt(v.angle, 0)} Grad; resultierende Feldstärke ${fmt(res.eRes, 1)} Kilovolt pro Meter.`,
      height: 236,
      body,
      legend: [
        ["v", "Teilfeld E₁"],
        ["x", "Teilfeld E₂"],
        ["f", "Resultierendes Feld E_res"],
      ],
    };
  },

  coulomb: (v) => {
    const cur = coulombForce(v.q1, v.q2, v.r);
    const fr = frame({
      top: 76,
      bottom: 222,
      x0: 10,
      x1: 50,
      y0: 0,
      y1: 25,
      xLabel: "Abstand r in cm",
      yLabel: "Kraft F in N",
      digits: 1,
    });
    const pts = sample(10, 50, 40, (rCm) => coulombForce(v.q1, v.q2, rCm).F);
    const px = 90;
    const distPx = 60 + ((v.r - 10) / 40) * 190;
    const q2x = px + distPx;
    const fLen = clamp(24 + cur.F * 5, 24, 70);
    const attract = v.sign === 1;
    const scene =
      dot(px, 34, 11, "s", "body") +
      text(px, 38, "+", "ink", "middle") +
      dot(q2x, 34, 11, attract ? "v" : "s", "body") +
      text(q2x, 38, attract ? "−" : "+", "ink", "middle") +
      line(px + 12, 34, q2x - 12, 34, "mute", "dash thin") +
      arrow(px, 34, attract ? px + fLen : px - fLen, 34, "f", "over") +
      arrow(q2x, 34, attract ? q2x - fLen : q2x + fLen, 34, "f", "over") +
      fr.axes +
      fr.plot(
        stroke(onFrame(fr, pts), "acc") +
          line(fr.x(v.r), fr.y(0), fr.x(v.r), fr.y(cur.F), "e", "dash thin") +
          dot(fr.x(v.r), fr.y(cur.F), 6, "e", "ring"),
      );
    return {
      label: `Coulomb-Gesetz für ${fmt(v.q1, 0)} und ${fmt(v.q2, 0)} Mikrocoulomb im Abstand ${fmt(v.r, 0)} Zentimeter: Kraft ${fmt(cur.F, 2)} Newton mit 1/r²-Abfall.`,
      height: 262,
      body: scene,
      legend: [
        ["f", attract ? "Anziehende Coulomb-Kraft" : "Abstoßende Coulomb-Kraft"],
        ["acc", "Kraftverlauf F(r) proportional zu 1/r²"],
        ["e", "Aktueller Abstand r"],
      ],
    };
  },

  capacitor: (v) => {
    const st = capacitorState(v.mode, v.A, v.d, v.u0);
    const maxW = capacitorState(1, 500, 10, 500).W;
    const cx = 140;
    const gap = 22 + v.d * 10;
    const xL = cx - gap / 2 - 10;
    const xR = cx + gap / 2;
    let body =
      rect(xL, 42, 10, 130, "f") +
      rect(xR, 42, 10, 130, "v") +
      text(xL + 5, 32, `+Q = ${fmt(st.Q * 1e9, 2)} nC`, "f", "middle", "tick") +
      text(xR + 5, 188, `U = ${fmt(st.U, 0)} V`, "v", "middle", "tick");
    for (const y of [62, 107, 152]) {
      body += arrow(xL + 13, y, xR - 3, y, "v");
    }
    if (v.mode === 0) {
      body +=
        line(24, 107, xL, 107, "mute") +
        line(xR + 10, 107, 250, 107, "mute") +
        text(140, 212, "An Spannungsquelle (U fest)", "mute", "middle", "tick");
    } else {
      body += text(140, 212, "Von Quelle getrennt (Q fest)", "ok", "middle", "tick");
    }
    const cMax = capacitorState(0, 500, 1, 500).C;
    body +=
      energyBar(272, 58, 182, 20, st.C / cMax, "s", `Kapazität C = ${fmt(st.C * 1e12, 1)} pF`) +
      energyBar(272, 110, 182, 20, st.W / (maxW * 0.25), "e", `Feldenergie W = ${fmt(st.W * 1e6, 2)} µJ`) +
      energyBar(272, 162, 182, 20, st.E / 2.5e6, "v", `Feldstärke E = ${fmt(st.E / 1e3, 1)} kV/m`);
    return {
      label: `Plattenkondensator ${v.mode === 0 ? "an Spannungsquelle" : "getrennt"} mit Fläche ${fmt(v.A, 0)} Quadratzentimeter und Abstand ${fmt(v.d, 0)} Millimeter: Kapazität ${fmt(st.C * 1e12, 1)} Picofarad, Energie ${fmt(st.W * 1e6, 2)} Mikrojoule.`,
      height: 230,
      body,
      legend: [
        ["v", "Elektrisches Feld E und Spannung U"],
        ["s", "Kapazität C"],
        ["e", "Gespeicherte Feldenergie W_el"],
      ],
    };
  },

  dielectric: (v) => {
    const st = dielectricState(v.mode, v.A, v.d, v.er, v.u0);
    const gap = 36 + v.d * 10;
    const cx = 135;
    const xL = cx - gap / 2 - 8;
    const xR = cx + gap / 2;
    let body = rect(xL, 38, 8, 140, "f") + rect(xR, 38, 8, 140, "v");
    if (v.er > 1) {
      body += rect(xL + 12, 46, gap - 16, 124, "s", "soft-strong");
      for (const y of [74, 108, 142]) {
        body +=
          dot(cx - 10, y, 5, "v", "body") +
          dot(cx + 10, y, 5, "f", "body") +
          text(cx - 10, y + 4, "−", "ink", "middle", "tick") +
          text(cx + 10, y + 4, "+", "ink", "middle", "tick");
      }
      body += text(cx, 194, `Polarisation (ε_r = ${fmt(v.er, 1)})`, "s", "middle", "tick");
    } else {
      for (const y of [74, 108, 142]) body += arrow(xL + 12, y, xR - 4, y, "v");
      body += text(cx, 194, "Vakuum / Luft (ε_r = 1)", "mute", "middle", "tick");
    }
    const cMax = dielectricState(0, 400, 1, 6, 400).C;
    const wMax = dielectricState(0, 400, 1, 6, 400).W;
    body +=
      energyBar(268, 56, 184, 18, st.C / cMax, "s", `Kapazität C = ${fmt(st.C * 1e12, 0)} pF`) +
      energyBar(268, 104, 184, 18, st.U / 400, "v", `Spannung U = ${fmt(st.U, 1)} V`) +
      energyBar(268, 152, 184, 18, st.W / (wMax * 0.35), "e", `Energie W_el = ${fmt(st.W * 1e6, 2)} µJ`);
    return {
      label: `Kondensator mit Dielektrikum ε_r = ${fmt(v.er, 1)}: Kapazität ${fmt(st.C * 1e12, 0)} Picofarad, Spannung ${fmt(st.U, 1)} Volt, Energie ${fmt(st.W * 1e6, 2)} Mikrojoule.`,
      height: 214,
      body,
      legend: [
        ["s", "Dielektrikum und Kapazität C"],
        ["v", "Elektrisches Feld und Spannung U"],
        ["e", "Gespeicherte Feldenergie W_el"],
      ],
    };
  },

  rc: (v) => {
    const res = rcDischarge(v.mode, v.R, v.C, v.u0, 5);
    const iMaxPlot = Math.max(0.15, res.i0 * 1000 * 1.1);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 5,
      y0: 0,
      y1: iMaxPlot,
      xLabel: "Zeit t in s",
      yLabel: "Stromstärke I in mA",
      digits: 2,
    });
    const pts: Point[] = res.points.map((pt) => [pt.t, pt.i * 1000]);
    const poly: Point[] = [[0, 0], ...pts, [5, 0]];
    const tauX = clamp(res.tau, 0, 5);
    const body =
      fr.axes +
      fr.plot(
        area(onFrame(fr, poly), "s", "soft-strong") +
          stroke(onFrame(fr, pts), "f") +
          line(fr.x(tauX), fr.y(0), fr.x(tauX), fr.y(res.i0 * Math.exp(-1) * 1000), "e", "dash") +
          dot(fr.x(tauX), fr.y(res.i0 * Math.exp(-1) * 1000), 5, "e", "ring"),
      ) +
      text(452, 54, `τ = R·C = ${fmt(res.tau, 2)} s`, "e", "end", "tick") +
      text(452, 72, `Fläche ≈ ${fmt(res.qNum * 1e3, 3)} mC`, "s", "end", "tick");
    return {
      label: `RC-${v.mode === 0 ? "Entladung" : "Aufladung"} mit R = ${fmt(v.R, 0)} Kiloohm und C = ${fmt(v.C, 0)} Mikrofarad: Zeitkonstante ${fmt(res.tau, 2)} Sekunden, Startstrom ${fmt(res.i0 * 1000, 2)} Milliampere.`,
      height: 244,
      body,
      legend: [
        ["f", "Stromstärke I(t)"],
        ["s", "Fläche unter I(t): geflossene Ladung Q"],
        ["e", "Zeitkonstante τ = R · C (36,8 %)"],
      ],
    };
  },

  rcdgl: (v) => {
    const res = rcEulerCompare(v.R, v.C, v.u0, v.dt, 5);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 5,
      y0: 0,
      y1: v.u0 * 1.1,
      xLabel: "Zeit t in s",
      yLabel: "Kondensatorspannung U in V",
      digits: 1,
    });
    const body =
      fr.axes +
      fr.plot(
        stroke(onFrame(fr, res.exact), "acc") +
          stroke(onFrame(fr, res.euler), "x", "dash") +
          line(fr.x(0), fr.y(v.u0), fr.x(Math.min(5, res.tau)), fr.y(0), "e", "dash thin") +
          dot(fr.x(Math.min(5, res.tau)), fr.y(res.uAtTau), 5, "e", "ring"),
      ) +
      text(452, 54, `τ = ${fmt(res.tau, 2)} s`, "e", "end", "tick");
    return {
      label: `Differentialgleichung der Kondensatorentladung: Vergleich der exakten Exponentialfunktion mit der Euler-Näherung im Zeitschritt ${fmt(v.dt, 1)} Sekunden.`,
      height: 244,
      body,
      legend: [
        ["acc", "Exakte Lösung U(t) = U₀·e^(−t/τ)"],
        ["x", "Kleine-Schritte-Näherung (Euler)"],
        ["e", "Anfangstangente schneidet bei t = τ"],
      ],
    };
  },

  potential: (v) => {
    const st = potentialState(v.U, v.d, v.pos, v.q);
    const xL = 70;
    const xR = 390;
    const xPos = xL + ((xR - xL) * v.pos) / 100;
    let body = rect(xL - 8, 42, 8, 130, "v") + rect(xR, 42, 8, 130, "f");
    for (const frac of [0.2, 0.4, 0.6, 0.8]) {
      const lx = xL + (xR - xL) * frac;
      body += line(lx, 44, lx, 170, "e", "dash thin") + text(lx, 36, `${fmt(frac * v.U, 0)} V`, "e", "middle", "tick");
    }
    body += arrow(xL + 4, 150, xR - 4, 150, "v");
    body += dot(xPos, 104, 9, "s", "body") + text(xPos, 88, `φ = ${fmt(st.phi, 0)} V`, "s", "middle", "tick");
    body += text(xL, 190, "Minusplatte (0 V)", "v", "middle", "tick") + text(xR, 190, `Plusplatte (${fmt(v.U, 0)} V)`, "f", "middle", "tick");
    return {
      label: `Äquipotentiallinien im Plattenkondensator bei Spannung ${fmt(v.U, 0)} Volt und Abstand ${fmt(v.d, 0)} Zentimeter: Potential an der Probeladung ${fmt(st.phi, 0)} Volt.`,
      height: 210,
      body,
      legend: [
        ["e", "Äquipotentiallinien gleichen Potentials φ"],
        ["v", "Elektrisches Feld E"],
        ["s", "Probeladung q"],
      ],
    };
  },

  relparticle: (v) => {
    const cur = relParticle(v.particle, v.U);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 500,
      y0: 0,
      y1: 1.5,
      xLabel: "Beschleunigungsspannung U_B in kV",
      yLabel: "Geschwindigkeit v / c",
      digits: 2,
    });
    const ptsRel = sample(0, 500, 60, (u) => relParticle(v.particle, u).vRel / 2.99792458e8);
    const ptsClass = sample(0, 500, 60, (u) => relParticle(v.particle, u).vClass / 2.99792458e8);
    const body =
      fr.axes +
      fr.plot(
        line(fr.x(0), fr.y(1), fr.x(500), fr.y(1), "bad", "dash") +
          stroke(onFrame(fr, ptsClass), "x", "dash") +
          stroke(onFrame(fr, ptsRel), "ok") +
          dot(fr.x(v.U), fr.y(cur.beta), 6, "e", "ring"),
      ) +
      text(452, 54, `v = ${fmt(cur.beta, 3)} c · γ = ${fmt(cur.gamma, 3)}`, "ok", "end", "tick");
    return {
      label: `Relativistische vs. klassische Geschwindigkeit für ein ${v.particle === 0 ? "Elektron" : "Proton"} bei ${fmt(v.U, 0)} Kilovolt: v = ${fmt(cur.beta, 3)} c.`,
      height: 244,
      body,
      legend: [
        ["ok", "Relativistisch: v < c (Energie-Impuls-Beziehung)"],
        ["x", "Klassische Näherung √(2qU/m)"],
        ["bad", "Lichtgeschwindigkeit c als Grenzgeschwindigkeit"],
      ],
    };
  },

  deflection: (v) => {
    const res = deflectionTrajectory(v.Ub, v.Uy, v.d, v.l);
    const xStart = 96;
    const xEnd = xStart + v.l * 18;
    const cy = 128;
    const halfH = v.d * 10;
    const yTop = cy - halfH;
    const yBot = cy + halfH;
    const pxPerM = 2000;
    const yEndPx = cy - clamp(res.yEnd * pxPerM, -halfH, halfH);
    const pts: Point[] = [];
    for (let k = 0; k <= 30; k++) {
      const frac = k / 30;
      const x = xStart + frac * (xEnd - xStart);
      const y = cy - clamp(res.yEnd * frac * frac * pxPerM, -halfH, halfH);
      pts.push([x, y]);
    }
    const screenX = 420;
    const slope = -Math.tan((res.angleDeg * Math.PI) / 180);
    const yScreen = res.hitsPlate ? yTop : clamp(yEndPx + slope * (screenX - xEnd), 28, 224);
    let body =
      rect(xStart, yTop - 8, xEnd - xStart, 8, "f") +
      rect(xStart, yBot, xEnd - xStart, 8, "v") +
      line(34, cy, xStart, cy, "s") +
      stroke(pts, "s", "thick") +
      line(screenX, 26, screenX, 226, "mute", "thick");
    if (!res.hitsPlate) {
      body += line(xEnd, yEndPx, screenX, yScreen, "s", "thick") + dot(screenX, yScreen, 6, "e", "body");
    } else {
      body += text(240, 218, "Elektron prallt auf die obere Platte!", "bad", "middle", "tick");
    }
    body += text(xStart, yTop - 16, `+U_y = ${fmt(v.Uy, 0)} V`, "f", "start", "tick");
    return {
      label: `Elektronenablenkröhre bei U_B = ${fmt(v.Ub, 1)} Kilovolt und U_y = ${fmt(v.Uy, 0)} Volt: Parabelbahn im Feld mit Austrittshöhe ${fmt(res.yEnd * 100, 2)} Zentimeter.`,
      height: 244,
      body,
      legend: [
        ["s", "Elektronenbahn (Parabel im Querfeld)"],
        ["f", "Positive Ablenkplatte (+U_y)"],
        ["v", "Negative Platte (0 V)"],
      ],
    };
  },

  solenoid: (v) => {
    const res = solenoidField(v.N, v.l, v.I, v.core);
    const width = 90 + v.l * 4.2;
    const x0 = 240 - width / 2;
    const x1 = 240 + width / 2;
    const cy = 112;
    let body = "";
    if (v.core === 1) {
      body += rect(x0 + 6, cy - 28, width - 12, 56, "mute", "soft-strong");
    }
    const turns = Math.max(5, Math.round(v.N / 100) + 4);
    for (let i = 0; i < turns; i++) {
      const tx = x0 + ((i + 0.5) / turns) * width;
      body += `<ellipse cx="${n(tx)}" cy="${cy}" rx="7" ry="42" class="ln q-f"/>`;
    }
    for (const dy of [-20, 0, 20]) {
      body += arrow(x0 - 28, cy + dy, x1 + 28, cy + dy, "a");
    }
    body += text(240, 198, `B = ${fmt(res.mT, 2)} mT (μ_r = ${res.mur})`, "a", "middle", "strong");
    return {
      label: `Langgestreckte Spule mit ${fmt(v.N, 0)} Windungen auf ${fmt(v.l, 0)} Zentimeter bei ${fmt(v.I, 1)} Ampere: magnetische Flussdichte ${fmt(res.mT, 2)} Millitesla.`,
      height: 222,
      body,
      legend: [
        ["f", "Stromdurchflossene Spulenwindungen"],
        ["a", "Homogenes Magnetfeld B im Innern"],
      ],
    };
  },

  lorentz: (v) => {
    const orb = lorentzOrbit(v.Ub, v.B);
    const rCm = orb.r * 100;
    const rPx = clamp(24 + rCm * 5.2, 26, 98);
    const cx = 240;
    const cy = v.dir === 0 ? 150 - rPx : 150 + rPx;
    const bSymbol = v.dir === 0 ? "×" : "·";
    let grid = "";
    for (const gx of [80, 160, 240, 320, 400]) {
      for (const gy of [52, 108, 164, 220]) {
        grid += text(gx, gy, bSymbol, "a", "middle", "tick");
      }
    }
    const bx = cx;
    const by = 150;
    const fx = cx;
    const fArrowY = v.dir === 0 ? by - 42 : by + 42;
    const body =
      grid +
      `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(rPx)}" class="ln q-s dash"/>` +
      `<g class="spin" style="--turn:${seconds(2.8)};transform-origin:${n(cx)}px ${n(cy)}px">` +
      dot(bx, by, 8, "s", "body") +
      arrow(bx, by, bx + 48, by, "v", "over") +
      arrow(bx, by, fx, fArrowY, "f", "over") +
      `</g>` +
      text(452, 34, `r = ${fmt(rCm, 2)} cm`, "s", "end", "tick");
    return {
      label: `Kreisbahn eines Elektrons im Fadenstrahlrohr bei ${fmt(v.Ub, 0)} Volt und ${fmt(v.B, 2)} Millitesla: Bahnradius ${fmt(rCm, 2)} Zentimeter.`,
      height: 256,
      body,
      legend: [
        ["s", "Elektronen-Kreisbahn r"],
        ["v", "Bahngeschwindigkeit v"],
        ["f", "Lorentzkraft F_L (Zentripetalkraft)"],
        ["a", "Homogenes Magnetfeld B"],
      ],
      motion: "Zeigt den Umlauf des Elektrons bei konstanter Geschwindigkeit und radialer Lorentzkraft.",
    };
  },

  massspec: (v) => {
    const res = massSpecState(v.E, v.B1, v.B2, v.A);
    const rPx = clamp(24 + (res.r * 100) * 1.4, 24, 96);
    const r2Px = clamp(24 + (res.rNext * 100) * 1.4, 26, 106);
    const filterX = 64;
    const enterX = 220;
    const enterY = 148;
    const body =
      rect(filterX, 114, enterX - filterX, 68, "a", "soft") +
      line(filterX, 114, enterX, 114, "v", "thick") +
      line(filterX, 182, enterX, 182, "f", "thick") +
      arrow(filterX - 18, enterY, enterX, enterY, "v") +
      `<path d="M${enterX} ${enterY}A${n(rPx)} ${n(rPx)} 0 0 1 ${enterX + 2 * rPx} ${enterY}" class="ln q-s thick"/>` +
      `<path d="M${enterX} ${enterY}A${n(r2Px)} ${n(r2Px)} 0 0 1 ${enterX + 2 * r2Px} ${enterY}" class="ln q-x dash"/>` +
      line(enterX, enterY, 456, enterY, "mute", "thick") +
      dot(enterX + 2 * rPx, enterY, 6, "s", "body") +
      dot(enterX + 2 * r2Px, enterY, 5, "x", "body") +
      text(142, 102, `Wien-Filter: v₀ = ${fmt(res.v0 / 1000, 1)} km/s`, "v", "middle", "tick") +
      text(340, 212, `A = ${fmt(v.A, 0)} u (r = ${fmt(res.r * 100, 1)} cm) vs. A+2`, "s", "middle", "tick");
    return {
      label: `Massenspektrometer mit Wien-Filter und Ablenkfeld: Ion A = ${fmt(v.A, 0)} fliegt mit Radius ${fmt(res.r * 100, 1)} Zentimeter, getrennt vom Isotop A+2.`,
      height: 232,
      body,
      legend: [
        ["v", "Wien-Filter (E ⊥ B₁)"],
        ["s", "Bahn des Ions mit Massenzahl A"],
        ["x", "Schwereres Isotop (A + 2)"],
        ["a", "Magnetfeld B"],
      ],
    };
  },

  hall: (v) => {
    const res = hallSensor(v.mat, v.I, v.B, v.d);
    const body =
      rect(110, 68, 260, 100, "s", "soft-strong") +
      `<rect x="110" y="68" width="260" height="100" class="ln q-s"/>` +
      arrow(62, 118, 128, 118, "f") +
      arrow(352, 118, 418, 118, "f") +
      text(85, 105, `I = ${fmt(v.I, 1)} A`, "f", "middle", "tick") +
      arrow(240, 42, 240, 74, "a") +
      text(240, 34, `B = ${fmt(v.B, 1)} T`, "a", "middle", "tick") +
      text(240, 86, "−  −  −  (Elektronenüberschuss)", "v", "middle", "tick") +
      text(240, 158, "+  +  +  (Elektronenmangel)", "f", "middle", "tick") +
      text(240, 198, `U_H = ${v.mat === 0 ? `${fmt(res.mV, 2)} mV` : `${fmt(res.uH * 1e6, 3)} µV`}`, "e", "middle", "strong");
    return {
      label: `Hall-Plättchen (${v.mat === 0 ? "Halbleiter" : "Kupfer"}) bei Strom ${fmt(v.I, 1)} Ampere und Flussdichte ${fmt(v.B, 1)} Tesla: Hall-Spannung ${v.mat === 0 ? `${fmt(res.mV, 2)} Millivolt` : `${fmt(res.uH * 1e6, 3)} Mikrovolt`}.`,
      height: 218,
      body,
      legend: [
        ["f", "Strom I und positive Ladungsseite"],
        ["a", "Magnetfeld B senkrecht zum Plättchen"],
        ["e", "Messbare Hall-Spannung U_H"],
      ],
    };
  },

  induction: (v) => {
    const res = inductionPulse(v.N, v.A, v.dB, v.dt);
    const frTop = frame({
      top: 28,
      bottom: 112,
      x0: 0,
      x1: 1.4,
      y0: 0,
      y1: 220,
      xLabel: "",
      yLabel: "B(t) in mT",
      digits: 0,
    });
    const frBot = frame({
      top: 146,
      bottom: 236,
      x0: 0,
      x1: 1.4,
      y0: -12,
      y1: 2,
      xLabel: "Zeit t in s",
      yLabel: "U_ind in V",
      digits: 1,
    });
    const t0 = 0.2;
    const t1 = t0 + v.dt;
    const bPts: Point[] = [
      [0, 0],
      [t0, 0],
      [t1, v.dB],
      [1.4, v.dB],
    ];
    const uVal = -clamp(res.uInd, 0, 11.5);
    const uPts: Point[] = [
      [0, 0],
      [t0, 0],
      [t0, uVal],
      [t1, uVal],
      [t1, 0],
      [1.4, 0],
    ];
    const body =
      frTop.axes +
      frTop.plot(stroke(onFrame(frTop, bPts), "a")) +
      frBot.axes +
      frBot.plot(
        area(onFrame(frBot, uPts), "e", "soft-strong") +
          stroke(onFrame(frBot, uPts), "v"),
      ) +
      text(452, 162, `|U_ind| = ${fmt(res.uInd, 2)} V`, "v", "end", "tick");
    return {
      label: `Induktionsgesetz: Steigender Magnetfluss über ${fmt(v.dt, 1)} Sekunden induziert eine konstante Spannung von −${fmt(res.uInd, 2)} Volt.`,
      height: 274,
      body,
      legend: [
        ["a", "Magnetische Flussdichte B(t)"],
        ["v", "Induktionsspannung U_ind(t) ∝ −dΦ/dt"],
        ["e", "Spannungsstoß ∫U_ind dt = −N·ΔΦ"],
      ],
    };
  },

  generator: (v) => {
    const res = generatorPeak(v.N, v.A, v.B, v.f);
    const fr = frame({
      left: 170,
      right: 458,
      top: 36,
      bottom: 196,
      x0: 0,
      x1: 1,
      y0: -1.1,
      y1: 1.1,
      xLabel: "Zeit t in s",
      yLabel: "Normierte Größe",
      digits: 1,
    });
    const phiPts = sample(0, 1, 80, (t) => Math.cos(TAU * v.f * t));
    const uPts = sample(0, 1, 80, (t) => Math.sin(TAU * v.f * t));
    const cx = 80;
    const cy = 116;
    const body =
      rect(20, 50, 22, 132, "a", "soft-strong") +
      rect(118, 50, 22, 132, "f", "soft-strong") +
      text(31, 120, "N", "a", "middle", "strong") +
      text(129, 120, "S", "f", "middle", "strong") +
      `<g class="spin" style="--turn:${seconds(1 / v.f)};transform-origin:${cx}px ${cy}px">` +
      `<rect x="${cx - 26}" y="${cy - 20}" width="52" height="40" class="ln q-v"/>` +
      dot(cx, cy, 4, "ink") +
      `</g>` +
      fr.axes +
      fr.plot(
        stroke(onFrame(fr, phiPts), "a", "dash") +
          stroke(onFrame(fr, uPts), "v"),
      ) +
      text(452, 24, `Û = ${fmt(res.uMax, 2)} V · U_eff = ${fmt(res.uEff, 2)} V`, "v", "end", "tick");
    return {
      label: `Wechselstromgenerator bei Drehfrequenz ${fmt(v.f, 0)} Hertz: Scheitelspannung ${fmt(res.uMax, 2)} Volt, Effektivwert ${fmt(res.uEff, 2)} Volt.`,
      height: 236,
      body,
      legend: [
        ["a", "Magnetischer Fluss Φ(t)"],
        ["v", "Induzierte Wechselspannung U_ind(t)"],
        ["f", "Magnetpol S"],
      ],
      motion: "Dreht die Generatorspule im homogenen Magnetfeld.",
    };
  },

  selfind: (v) => {
    const res = selfInductionState(v.L, v.I, v.dt);
    const body =
      coilSymbol(120, 44, 156, 5, "a") +
      arrow(70, 54, 70, 146, "f") +
      text(58, 100, `I = ${fmt(v.I, 1)} A`, "f", "end", "tick") +
      text(120, 182, `L = ${fmt(v.L, 0)} mH`, "a", "middle", "tick") +
      energyBar(230, 56, 220, 20, clamp(res.uInd / 200, 0, 1), "v", `Selbstinduktion |U_ind| = ${fmt(res.uInd, 1)} V`) +
      energyBar(230, 114, 220, 20, clamp(res.wMag / 2.25, 0, 1), "e", `Magnetische Energie W_mag = ${fmt(res.wMag * 1e3, 1)} mJ`);
    return {
      label: `Selbstinduktion einer Spule mit L = ${fmt(v.L, 0)} Millihenry beim Abschalten von ${fmt(v.I, 1)} Ampere in ${fmt(v.dt, 0)} Millisekunden: Induktionsspannung ${fmt(res.uInd, 1)} Volt.`,
      height: 204,
      body,
      legend: [
        ["a", "Spule mit Induktivität L"],
        ["v", "Selbstinduktionsspannung |U_ind|"],
        ["e", "Magnetische Feldenergie W_mag"],
      ],
    };
  },

  rldgl: (v) => {
    const res = rlSwitch(v.mode, v.u0, v.R, v.L);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 0.5,
      y0: 0,
      y1: Math.max(0.2, res.iMax * 1.15),
      xLabel: "Zeit t in s",
      yLabel: "Stromstärke I in A",
      digits: 2,
    });
    const pts: Point[] = res.points.map((pt) => [pt.t, pt.i]);
    const tauMark = clamp(res.tau, 0, 0.5);
    const iTau =
      v.mode === 0
        ? res.iMax * (1 - Math.exp(-1))
        : res.iMax * Math.exp(-1);
    const body =
      fr.axes +
      fr.plot(
        line(fr.x(0), fr.y(res.iMax), fr.x(0.5), fr.y(res.iMax), "mute", "dash thin") +
          stroke(onFrame(fr, pts), "f") +
          line(fr.x(tauMark), fr.y(0), fr.x(tauMark), fr.y(iTau), "e", "dash") +
          dot(fr.x(tauMark), fr.y(iTau), 5, "e", "ring"),
      ) +
      text(452, 54, `τ = L/R = ${fmt(res.tau * 1000, 1)} ms`, "e", "end", "tick");
    return {
      label: `RL-${v.mode === 0 ? "Einschaltvorgang" : "Ausschaltvorgang"} mit Zeitkonstante ${fmt(res.tau * 1000, 1)} Millisekunden und Endstromstärke ${fmt(res.iMax, 2)} Ampere.`,
      height: 244,
      body,
      legend: [
        ["f", "Stromstärke I(t)"],
        ["e", "Zeitkonstante τ = L / R"],
      ],
    };
  },

  eddybrake: (v) => {
    const res = eddyDecay(v.B, v.v0, v.mat);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 3,
      y0: 0,
      y1: 5.5,
      xLabel: "Zeit t in s",
      yLabel: "Geschwindigkeit v in m/s",
      digits: 1,
    });
    const body =
      fr.axes +
      fr.plot(
        stroke(onFrame(fr, res.points), v.mat === 2 ? "mute" : "v") +
          dot(fr.x(1), fr.y(res.vAt1s), 5, "f", "ring"),
      ) +
      text(452, 54, `v(1 s) = ${fmt(res.vAt1s, 2)} m/s`, "f", "end", "tick");
    return {
      label: `Wirbelstrombremse bei B = ${fmt(v.B, 1)} Tesla und Startgeschwindigkeit ${fmt(v.v0, 1)} Meter pro Sekunde: Geschwindigkeit nach 1 Sekunde beträgt ${fmt(res.vAt1s, 2)} Meter pro Sekunde.`,
      height: 244,
      body,
      legend: [
        [v.mat === 2 ? "mute" : "v", "Geschwindigkeitsverlauf v(t)"],
        ["f", "Abgebremster Wert bei t = 1 s"],
      ],
    };
  },

  lc: (v) => {
    const res = lcOscillator(v.L, v.C, v.u0, v.phase);
    const wElFrac = res.wEl / res.wTotal;
    const wMagFrac = res.wMag / res.wTotal;
    const body =
      rect(62, 52, 10, 88, "v") +
      rect(86, 52, 10, 88, "v") +
      text(79, 36, "C", "v", "middle", "strong") +
      coilSymbol(180, 56, 136, 4, "a") +
      text(180, 36, "L", "a", "middle", "strong") +
      line(79, 52, 79, 44, "mute") +
      line(79, 44, 166, 44, "mute") +
      line(166, 44, 166, 56, "mute") +
      line(79, 140, 79, 152, "mute") +
      line(79, 152, 166, 152, "mute") +
      line(166, 152, 166, 136, "mute") +
      `<g class="flip" style="transform-origin:122px 96px">${arrow(102, 44, 144, 44, "f")}</g>` +
      energyBar(234, 58, 216, 22, wElFrac, "v", `Elektrische Energie W_el (${fmt(wElFrac * 100, 0)} %)`) +
      energyBar(234, 118, 216, 22, wMagFrac, "a", `Magnetische Energie W_mag (${fmt(wMagFrac * 100, 0)} %)`) +
      text(240, 190, `T = ${fmt(res.T * 1000, 2)} ms · f₀ = ${fmt(res.f0, 1)} Hz`, "e", "middle", "strong");
    return {
      label: `Elektromagnetischer Schwingkreis mit T = ${fmt(res.T * 1000, 2)} Millisekunden: Energieanteil im Kondensator ${fmt(wElFrac * 100, 0)} Prozent, in der Spule ${fmt(wMagFrac * 100, 0)} Prozent.`,
      height: 212,
      body,
      legend: [
        ["v", "Elektrische Energie im Kondensator"],
        ["a", "Magnetische Energie in der Spule"],
        ["f", "Schwingkreisstrom I(t)"],
      ],
      motion: "Zeigt das wechselnde Vorzeichen des Schwingkreisstroms.",
    };
  },

  lcanalogy: (v) => {
    const res = lcMechAnalogy(v.inertia, v.restore, v.amp);
    const fr = frame({
      top: 38,
      bottom: 198,
      x0: 0,
      x1: 2,
      y0: -5.5,
      y1: 5.5,
      xLabel: "Zeit t in s",
      yLabel: "Auslenkung x bzw. Ladung Q",
      digits: 1,
    });
    const pts = sample(0, 2, 100, (t) => v.amp * Math.cos((TAU / res.T) * t));
    const vPts = sample(0, 2, 100, (t) => -v.amp * Math.sin((TAU / res.T) * t));
    const body =
      fr.axes +
      fr.plot(
        stroke(onFrame(fr, pts), "s") +
          stroke(onFrame(fr, vPts), "f", "dash"),
      ) +
      `<g class="osc" style="--amp:10px;--half:${seconds(res.T / 2)}">${dot(454, 118, 7, "s", "body")}</g>` +
      text(452, 24, `T = ${fmt(res.T, 2)} s · f₀ = ${fmt(res.f0, 2)} Hz`, "s", "end", "tick");
    return {
      label: `Analogie mechanische und elektromagnetische Schwingung mit Periodendauer ${fmt(res.T, 2)} Sekunden: gleiche Differentialgleichung für Ort und Ladung.`,
      height: 238,
      body,
      legend: [
        ["s", "Auslenkung x(t) ↔ Ladung Q(t)"],
        ["f", "Geschwindigkeit v(t) ↔ Stromstärke I(t)"],
      ],
      motion: "Lässt den Punkt im Takt der gemeinsamen Periodendauer schwingen.",
    };
  },

  damped: (v) => {
    const res = dampedOscillation(v.f0, v.delta, v.A0);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 3,
      y0: -5.5,
      y1: 5.5,
      xLabel: "Zeit t in s",
      yLabel: "Auslenkung in cm",
      digits: 1,
    });
    const yPts: Point[] = res.points.map((pt) => [pt.t, pt.y]);
    const envTop: Point[] = res.points.map((pt) => [pt.t, pt.env]);
    const envBot: Point[] = res.points.map((pt) => [pt.t, -pt.env]);
    const body =
      fr.axes +
      fr.plot(
        stroke(onFrame(fr, envTop), "x", "dash") +
          stroke(onFrame(fr, envBot), "x", "dash") +
          stroke(onFrame(fr, yPts), "acc"),
      ) +
      text(452, 24, `Amplitude bei 2 s: ${fmt(res.ampAt2s, 2)} cm`, "x", "end", "tick");
    return {
      label: `Gedämpfte Schwingung bei Eigenfrequenz ${fmt(v.f0, 1)} Hertz und Abklingkonstante ${fmt(v.delta, 2)} pro Sekunde: exponentielle Einhüllende.`,
      height: 244,
      body,
      legend: [
        ["acc", "Gedämpfte Schwingung y(t)"],
        ["x", "Exponentielle Einhüllende ±A₀·e^(−δt)"],
      ],
    };
  },

  resonance: (v) => {
    const res = resonanceCurve(v.f0, v.f, v.damp);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 10,
      y0: 0,
      y1: 4.5,
      xLabel: "Erregerfrequenz f in Hz",
      yLabel: "Relative Amplitude A / A_stat",
      digits: 1,
    });
    const pts = sample(0.2, 10, 90, (freq) => res.ampAt(freq));
    const body =
      fr.axes +
      fr.plot(
        line(fr.x(v.f0), fr.y(0), fr.x(v.f0), fr.y(4.5), "mute", "dash thin") +
          stroke(onFrame(fr, pts), "acc") +
          dot(fr.x(v.f), fr.y(res.amp), 6, "e", "ring"),
      ) +
      text(452, 54, `A = ${fmt(res.amp, 2)}× · φ = ${fmt(res.phaseDeg, 0)}°`, "e", "end", "tick");
    return {
      label: `Resonanzkurve bei Eigenfrequenz ${fmt(v.f0, 1)} Hertz: bei Erregerfrequenz ${fmt(v.f, 1)} Hertz beträgt die Verstärkung ${fmt(res.amp, 2)} und die Phasenverschiebung ${fmt(res.phaseDeg, 0)} Grad.`,
      height: 244,
      body,
      legend: [
        ["acc", "Resonanzkurve A(f)"],
        ["e", "Aktueller Arbeitspunkt (f, A)"],
        ["mute", "Eigenfrequenz f₀"],
      ],
    };
  },

  phasor: (v) => {
    const res = phasorWave(v.u0, v.f, v.phi, v.t);
    const cx = 92;
    const cy = 122;
    const r = 18 + v.u0 * 2.4;
    const degU = (res.angleU * 180) / Math.PI;
    const degI = (res.angleI * 180) / Math.PI;
    const [ux, uy] = polar(cx, cy, r, degU);
    const [ix, iy] = polar(cx, cy, r * 0.72, degI);
    const fr = frame({
      left: 190,
      right: 458,
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 500,
      y0: -22,
      y1: 22,
      xLabel: "Zeit t in ms",
      yLabel: "Momentanwert",
      digits: 0,
    });
    const uCurve = sample(0, 500, 70, (ms) => phasorWave(v.u0, v.f, v.phi, ms).u);
    const iCurve = sample(0, 500, 70, (ms) => phasorWave(v.u0, v.f, v.phi, ms).i);
    const body =
      `<circle cx="${cx}" cy="${cy}" r="${n(r)}" class="ln q-mute dash thin"/>` +
      `<g class="spin" style="--turn:${seconds(1 / v.f)};transform-origin:${cx}px ${cy}px">` +
      arrow(cx, cy, ux, uy, "v") +
      arrow(cx, cy, ix, iy, "f") +
      `</g>` +
      fr.axes +
      fr.plot(
        stroke(onFrame(fr, uCurve), "v") +
          stroke(onFrame(fr, iCurve), "f", "dash") +
          dot(fr.x(v.t), fr.y(res.u), 5, "v") +
          dot(fr.x(v.t), fr.y(res.i), 5, "f"),
      );
    return {
      label: `Zeigerdiagramm und Liniendiagramm bei Frequenz ${fmt(v.f, 0)} Hertz und Phasenverschiebung ${fmt(v.phi, 0)} Grad.`,
      height: 244,
      body,
      legend: [
        ["v", "Spannungszeiger u(t)"],
        ["f", "Stromzeiger i(t) (skaliert)"],
      ],
      motion: "Dreht das Zeigerpaar im Gegenuhrzeigersinn.",
    };
  },

  acfilter: (v) => {
    const res = acFilterState(v.circuit, v.R, v.C, v.L, v.f);
    const ox = 72;
    const oy = 166;
    const maxLen = 115;
    const scale = maxLen / Math.max(res.Z, 1);
    const rLen = v.R * scale;
    const xLen = res.reactance * scale;
    const xEnd = ox + rLen;
    const yEnd = v.circuit === 2 ? oy - xLen : oy + xLen;
    const fr = frame({
      left: 242,
      right: 458,
      top: 38,
      bottom: 196,
      x0: 50,
      x1: 500,
      y0: 0,
      y1: 1.05,
      xLabel: "Frequenz f in Hz",
      yLabel: "U_aus / U_ein",
      digits: 1,
    });
    const pts = sample(50, 500, 60, (freq) => acFilterState(v.circuit, v.R, v.C, v.L, freq).ratio);
    const body =
      arrow(ox, oy, xEnd, oy, "s") +
      arrow(xEnd, oy, xEnd, clamp(yEnd, 44, 210), "v") +
      arrow(ox, oy, xEnd, clamp(yEnd, 44, 210), "e", "over") +
      text(ox + rLen / 2, oy + 16, "R", "s", "middle", "tick") +
      text(xEnd + 8, (oy + clamp(yEnd, 44, 210)) / 2, res.reactanceLabel, "v", "start", "tick") +
      fr.axes +
      fr.plot(
        stroke(onFrame(fr, pts), "acc") +
          dot(fr.x(v.f), fr.y(res.ratio), 5, "e", "ring"),
      );
    return {
      label: `Wechselstrom-Filter mit Scheinwiderstand ${fmt(res.Z, 1)} Ohm, Grenzfrequenz ${fmt(res.fg, 0)} Hertz und Übertragungsfaktor ${fmt(res.ratio, 2)}.`,
      height: 236,
      body,
      legend: [
        ["s", "Ohmscher Anteil R"],
        ["v", `Blindwiderstand ${res.reactanceLabel}`],
        ["e", "Scheinwiderstand Z und Arbeitspunkt"],
      ],
    };
  },

  dipole: (v) => {
    const st = dipoleState(v.f, v.phase);
    const cx = 120;
    const cy = 114;
    const charge = st.qRel;
    const body =
      line(cx, cy - 72, cx, cy + 72, "mute", "thick") +
      dot(cx, cy - 72, 8, charge >= 0 ? "f" : "v", "body") +
      dot(cx, cy + 72, 8, charge >= 0 ? "v" : "f", "body") +
      `<path d="M${cx + 6} ${cy - 62}C${cx + 80} ${cy - 44},${cx + 80} ${cy + 44},${cx + 6} ${cy + 62}" class="ln q-v"/>` +
      `<path d="M${cx - 6} ${cy - 62}C${cx - 80} ${cy - 44},${cx - 80} ${cy + 44},${cx - 6} ${cy + 62}" class="ln q-v"/>` +
      `<ellipse cx="${cx}" cy="${cy}" rx="42" ry="14" class="ln q-a dash"/>` +
      text(330, 74, `Wellenlänge λ = ${fmt(st.lambda, 2)} m`, "v", "middle", "strong") +
      text(330, 102, `Dipollänge λ/2 = ${fmt(st.dipoleLen, 2)} m`, "s", "middle", "tick") +
      text(330, 130, `Ladung Q ~ ${fmt(st.qRel, 2)} · Strom I ~ ${fmt(st.iRel, 2)}`, "f", "middle", "tick") +
      `<g class="osc" style="--amp:6px;--half:0.9s">${arrow(280, 168, 410, 168, "a")}</g>`;
    return {
      label: `Hertzscher Dipol bei Frequenz ${fmt(v.f, 0)} Megahertz (Wellenlänge ${fmt(st.lambda, 2)} Meter): Nahfeld aus elektrischem und magnetischem Wechselfeld.`,
      height: 212,
      body,
      legend: [
        ["v", "Elektrisches Dipolfeld"],
        ["a", "Magnetische Feldlinien um den Strom"],
        ["f", "Strom- bzw. Polungsanzeige"],
      ],
      motion: "Schwingung der Felder im Nahbereich.",
    };
  },

  maxwell: (v) => {
    const r = 24 + v.rate * 5;
    let body = "";
    const drawLoop = (cx: number, cy: number, tone: Tone, lbl: string) =>
      `<ellipse cx="${cx}" cy="${cy}" rx="${n(r)}" ry="${n(r * 0.55)}" class="ln q-${tone} thick"/>` +
      arrow(cx + r - 3, cy - 4, cx + r, cy + 5, tone) +
      text(cx, cy + r * 0.55 + 18, lbl, tone, "middle", "tick");
    if (v.step === 0) {
      body = arrow(140, 162, 140, 62, "v") + text(140, 48, "Änderung ∂E/∂t", "v", "middle", "tick") +
        drawLoop(140, 112, "a", "Erzeugter B-Wirbel") +
        text(330, 112, "Durchflutungsgesetz (Maxwell)", "ink", "middle", "tick");
    } else if (v.step === 1) {
      body = arrow(140, 162, 140, 62, "a") + text(140, 48, "Änderung ∂B/∂t", "a", "middle", "tick") +
        drawLoop(140, 112, "v", "Erzeugter E-Wirbel") +
        text(330, 112, "Induktionsgesetz (Faraday)", "ink", "middle", "tick");
    } else {
      body =
        drawLoop(110, 112, "v", "E-Wirbel") +
        drawLoop(210, 112, "a", "B-Wirbel") +
        drawLoop(310, 112, "v", "E-Wirbel") +
        arrow(70, 182, 410, 182, "e") +
        text(240, 198, "Ausbreitung mit Lichtgeschwindigkeit c", "e", "middle", "tick");
    }
    return {
      label: `Maxwell-Gleichungen: Verknüpfung von sich änderndem elektrischem und magnetischem Feld zur sich selbst ausbreitenden Welle.`,
      height: 214,
      body,
      legend: [
        ["v", "Elektrisches Wirbelfeld E"],
        ["a", "Magnetisches Wirbelfeld B"],
      ],
    };
  },

  polarization: (v) => {
    const res = malusLaw(v.mode, v.alpha, v.i0);
    const barFrac = res.iOut / 100;
    const ang = (v.alpha * Math.PI) / 180;
    const dx = Math.sin(ang) * 28;
    const dy = Math.cos(ang) * 28;
    const body =
      `<g class="osc" style="--amp:10px;--half:0.8s">${line(42, 112, 148, 112, "v", "thick")}</g>` +
      arrow(42, 112, 148, 112, "v") +
      text(95, 76, v.mode === 0 ? "Polarisiert (0°)" : "Unpolarisiert", "v", "middle", "tick") +
      `<ellipse cx="215" cy="112" rx="18" ry="44" class="ln q-s"/>` +
      line(215 - dx, 112 - dy, 215 + dx, 112 + dy, "s", "thick") +
      text(215, 174, `Filter α = ${fmt(v.alpha, 0)}°`, "s", "middle", "tick") +
      energyBar(272, 98, 180, 24, barFrac, "e", `Durchgelassen: I = ${fmt(res.iOut, 1)} W/m²`);
    return {
      label: `Polarisation: ${v.mode === 0 ? "Gesetz von Malus bei Winkel " + fmt(v.alpha, 0) + " Grad" : "Unpolarisiertes Licht durch ersten Polfilter"} ergibt Intensität ${fmt(res.iOut, 1)} Watt pro Quadratmeter.`,
      height: 204,
      body,
      legend: [
        ["v", "Einfallende Transversalwelle"],
        ["s", "Durchlassrichtung des Polfilters"],
        ["e", "Durchgelassene Intensität I"],
      ],
      motion: "Hebt die Querschwingung der Transversalwelle hervor.",
    };
  },

  emwave: (v) => {
    const st = emWaveState(v.E0, v.lambda, v.t);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 8,
      y0: -11,
      y1: 11,
      xLabel: "Ausbreitungsrichtung x in m",
      yLabel: "Feldstärke E in V/m",
      digits: 1,
    });
    const phaseShift = st.omega * (v.t * 1e-9);
    const ePts = sample(0, 8, 100, (x) => v.E0 * Math.sin(phaseShift - st.k * x));
    const bPts = sample(0, 8, 100, (x) => 0.65 * v.E0 * Math.sin(phaseShift - st.k * x));
    const body =
      fr.axes +
      fr.plot(
        `<g class="osc" style="--amp:4px;--half:0.8s">${stroke(onFrame(fr, ePts), "v")}</g>` +
          stroke(onFrame(fr, bPts), "a", "dash"),
      ) +
      text(452, 24, `B₀ = ${fmt(st.b0 * 1e9, 2)} nT · f = ${fmt(st.f / 1e6, 1)} MHz`, "a", "end", "tick");
    return {
      label: `Ebene elektromagnetische Welle mit Amplitude ${fmt(v.E0, 0)} Volt pro Meter und Wellenlänge ${fmt(v.lambda, 1)} Meter zum Zeitpunkt ${fmt(v.t, 0)} Nanosekunden.`,
      height: 244,
      body,
      legend: [
        ["v", "Elektrisches Feld E(x, t)"],
        ["a", "Magnetisches Feld B(x, t) ⊥ E (skaliert)"],
      ],
      motion: "Pulsiert die E-Feldschwingung der Welle.",
    };
  },

  doubleslit: (v) => {
    const res = doubleSlitState(v.lambda, v.b, v.a, v.k);
    const hex = wavelengthHex(v.lambda);
    const gap = 14 + v.b * 40;
    const screenX = 408;
    const sPx = res.sMm !== null ? clamp(res.sMm * 1.4, 4, 82) : 82;
    const body =
      rect(112, 28, 6, 82 - gap / 2, "mute") +
      rect(112, 110 - gap / 2 + 8, 6, gap - 16, "mute") +
      rect(112, 110 + gap / 2, 6, 82 - gap / 2, "mute") +
      `<line x1="115" y1="${n(110 - gap / 2 + 4)}" x2="${screenX}" y2="${n(110 - sPx)}" stroke="${hex}" stroke-width="2.4"/>` +
      `<line x1="115" y1="${n(110 + gap / 2 - 4)}" x2="${screenX}" y2="${n(110 - sPx)}" stroke="${hex}" stroke-width="2.4" stroke-dasharray="5 4"/>` +
      line(screenX, 24, screenX, 196, "ink", "thick") +
      dot(screenX, 110, 5, "s") +
      dot(screenX, 110 - sPx, 6, "e", "body") +
      dot(screenX, 110 + sPx, 6, "e", "body") +
      text(
        260,
        214,
        res.sMm !== null
          ? `Maximum ${v.k}. Ordnung: s = ${fmt(res.sMm, 2)} mm (α = ${fmt(res.angleDeg!, 2)}°)`
          : "Ordnung liegt jenseits von 90° (kein Maximum)",
        "e",
        "middle",
        "tick",
      );
    return {
      label: `Doppelspalt mit Spaltabstand ${fmt(v.b, 1)} Millimeter, Schirmabstand ${fmt(v.a, 0)} Meter und Wellenlänge ${fmt(v.lambda, 0)} Nanometer.`,
      height: 230,
      body,
      legend: [
        ["s", "Zentrales Maximum (0. Ordnung)"],
        ["e", `Interferenzmaximum ${v.k}. Ordnung`],
      ],
    };
  },

  wavephasor: (v) => {
    const res = wavePhasorSum(v.ds, v.a1, v.a2);
    const ox = 110;
    const oy = 148;
    const scale = 18;
    const x1 = ox + v.a1 * scale;
    const y1 = oy;
    const rad = (res.dphiDeg * Math.PI) / 180;
    const x2 = x1 + v.a2 * Math.cos(rad) * scale;
    const y2 = y1 - v.a2 * Math.sin(rad) * scale;
    let body =
      arrow(ox, oy, x1, y1, "v") +
      arrow(x1, y1, x2, y2, "x");
    if (res.aRes > 1e-4) {
      body += arrow(ox, oy, x2, y2, "e", "over");
    } else {
      body += dot(ox, oy, 5, "e");
    }
    body +=
      energyBar(272, 74, 180, 22, res.iNorm, "e", `Relative Intensität I / I_max = ${fmt(res.iNorm, 3)}`) +
      text(272, 134, `A_res = ${fmt(res.aRes, 2)} · Δφ = ${fmt(res.dphiDeg, 0)}°`, "ink", "start", "tick");
    return {
      label: `Zeigeraddition bei Gangunterschied ${fmt(v.ds, 3)} Wellenlängen: resultierende Amplitude ${fmt(res.aRes, 2)}, relative Intensität ${fmt(res.iNorm, 3)}.`,
      height: 204,
      body,
      legend: [
        ["v", "Zeiger 1 (Amplitude A₁)"],
        ["x", "Zeiger 2 (Amplitude A₂, gedreht um Δφ)"],
        ["e", "Resultierender Zeiger und Intensität"],
      ],
    };
  },

  grating: (v) => {
    const res = gratingDiffraction(v.lambda, v.g, v.k);
    const hex = wavelengthHex(v.lambda);
    const anglePx = res.alphaDeg !== null ? clamp(res.alphaDeg * 1.4, 2, 78) : 78;
    let body = line(100, 42, 100, 178, "s", "thick");
    for (let y = 50; y <= 170; y += 15) {
      body += line(94, y, 106, y, "s", "thin");
    }
    body += `<line x1="28" y1="110" x2="412" y2="110" stroke="${hex}" stroke-width="2.5"/>`;
    if (res.exists && res.alphaDeg !== null) {
      body +=
        `<line x1="100" y1="110" x2="412" y2="${n(110 - anglePx)}" stroke="${hex}" stroke-width="2.5" stroke-dasharray="6 4"/>` +
        `<line x1="100" y1="110" x2="412" y2="${n(110 + anglePx)}" stroke="${hex}" stroke-width="2.5" stroke-dasharray="6 4"/>` +
        dot(412, 110 - anglePx, 6, "e", "body") +
        dot(412, 110 + anglePx, 6, "e", "body") +
        text(256, 204, `Beugungswinkel α_${v.k} = ${fmt(res.alphaDeg, 2)}° (sin α = ${fmt(res.sinA, 3)})`, "e", "middle", "tick");
    } else {
      body += text(256, 204, `sin α = ${fmt(res.sinA, 3)} > 1: Ordnung existiert nicht`, "bad", "middle", "tick");
    }
    body += line(412, 24, 412, 196, "ink", "thick");
    return {
      label: `Optisches Gitter mit Konstante ${fmt(v.g, 1)} Mikrometer für Wellenlänge ${fmt(v.lambda, 0)} Nanometer (${colourName(v.lambda)}) in ${v.k}. Ordnung.`,
      height: 222,
      body,
      legend: [
        ["s", "Optisches Gitter (g)"],
        [res.exists ? "e" : "bad", res.exists ? `Maximum ${v.k}. Ordnung` : "Ordnung nicht beobachtbar"],
      ],
    };
  },

  multislit: (v) => {
    const cur = multiSlitIntensity(v.N, v.dphi);
    const fr = frame({
      left: 206,
      right: 458,
      top: 38,
      bottom: 196,
      x0: 0,
      x1: 360,
      y0: 0,
      y1: 1.05,
      xLabel: "Phasendifferenz Δφ in °",
      yLabel: "I / I_max",
      digits: 2,
    });
    const pts = sample(0, 360, 140, (deg) => multiSlitIntensity(v.N, deg).iRel);
    // Draw phasor polygon on left (centered around ox=40..160)
    const cx = 102;
    const cy = 122;
    const seg = Math.min(18, 86 / v.N);
    let px = cx - 25;
    let py = cy + 25;
    let poly = "";
    const rad = (v.dphi * Math.PI) / 180;
    for (let j = 0; j < v.N; j++) {
      const nx = px + seg * Math.cos(j * rad);
      const ny = py - seg * Math.sin(j * rad);
      poly += line(clamp(px, 14, 192), clamp(py, 30, 210), clamp(nx, 14, 192), clamp(ny, 30, 210), "v");
      px = nx;
      py = ny;
    }
    if (cur.amp > 0.05) {
      poly += arrow(cx - 25, cy + 25, clamp(px, 14, 192), clamp(py, 30, 210), "e", "over");
    }
    const body =
      poly +
      fr.axes +
      fr.plot(
        stroke(onFrame(fr, pts), "acc") +
          dot(fr.x(v.dphi), fr.y(cur.iRel), 5, "e", "ring"),
      ) +
      text(102, 24, `${v.N} Spalte · I/I_max = ${fmt(cur.iRel, 3)}`, "e", "middle", "tick");
    return {
      label: `Mehrfachspalt mit ${fmt(v.N, 0)} Spalten bei Phasendifferenz ${fmt(v.dphi, 0)} Grad: relative Intensität ${fmt(cur.iRel, 3)} und Zeigerkette.`,
      height: 236,
      body,
      legend: [
        ["v", "Zeigerkette der N Teilwellen"],
        ["acc", "Intensitätsverteilung I(Δφ)"],
        ["e", "Resultierender Zeiger und Wert"],
      ],
    };
  },

  singleslit: (v) => {
    const cur = singleSlitIntensity(v.b, v.lambda, v.alpha);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 8,
      y0: 0,
      y1: 1.05,
      xLabel: "Beugungswinkel α in °",
      yLabel: "Relative Intensität I / I₀",
      digits: 2,
    });
    const pts = sample(0, 8, 120, (a) => singleSlitIntensity(v.b, v.lambda, a).iRel);
    const body =
      fr.axes +
      fr.plot(
        stroke(onFrame(fr, pts), "v") +
          dot(fr.x(v.alpha), fr.y(cur.iRel), 6, "e", "ring"),
      ) +
      text(
        452,
        54,
        cur.firstMinDeg !== null
          ? `1. Minimum bei ${fmt(cur.firstMinDeg, 2)}°`
          : "Kein Minimum unter 90°",
        "e",
        "end",
        "tick",
      );
    return {
      label: `Beugung am Einfachspalt der Breite ${fmt(v.b, 0)} Mikrometer für Wellenlänge ${fmt(v.lambda, 0)} Nanometer: relative Intensität bei ${fmt(v.alpha, 1)} Grad beträgt ${fmt(cur.iRel, 3)}.`,
      height: 244,
      body,
      legend: [
        ["v", "Beugungsprofil (sin x / x)²"],
        ["e", "Aktueller Beobachtungswinkel α"],
      ],
    };
  },

  bragg: (v) => {
    const res = braggReflection(v.d, v.lambda, v.k);
    const spacing = 22 + (v.d - 150) * 0.14;
    const y1 = 84;
    const y2 = y1 + spacing;
    let body =
      line(70, y1, 410, y1, "s", "dash thin") +
      line(70, y2, 410, y2, "s", "dash thin");
    for (let x = 110; x <= 370; x += 65) {
      body += dot(x, y1, 5, "s", "body") + dot(x, y2, 5, "s", "body");
    }
    const theta = res.thetaDeg ?? 35;
    const rad = (theta * Math.PI) / 180;
    const dx = Math.cos(rad) * 75;
    const dy = Math.sin(rad) * 75;
    body +=
      arrow(240 - dx, y1 - dy, 240, y1, res.exists ? "v" : "bad") +
      arrow(240, y1, 240 + dx, y1 - dy, res.exists ? "v" : "bad") +
      arrow(240 - dx, y2 - dy, 240, y2, res.exists ? "e" : "bad") +
      arrow(240, y2, 240 + dx, y2 - dy, res.exists ? "e" : "bad") +
      text(
        240,
        204,
        res.exists && res.thetaDeg !== null
          ? `Glanzwinkel ϑ_${v.k} = ${fmt(res.thetaDeg, 2)}° (2·d·sin ϑ = ${v.k}·λ)`
          : `sin ϑ = ${fmt(res.sinTheta, 2)} > 1: kein Reflex möglich`,
        res.exists ? "e" : "bad",
        "middle",
        "tick",
      );
    return {
      label: `Bragg-Reflexion an Netzebenen mit Abstand ${fmt(v.d, 0)} Pikometer bei Wellenlänge ${fmt(v.lambda, 0)} Pikometer: ${res.exists && res.thetaDeg !== null ? `Glanzwinkel ${fmt(res.thetaDeg, 2)} Grad` : "kein Reflex"}.`,
      height: 222,
      body,
      legend: [
        ["s", "Kristall-Netzebenen (Abstand d)"],
        ["v", "Strahl 1 (obere Netzebene)"],
        ["e", "Strahl 2 (Gangunterschied 2·d·sin ϑ)"],
        ["bad", "Kein Reflex (sin ϑ > 1)"],
      ],
    };
  },

  xray: (v) => {
    const res = xraySpectrum(v.U, v.target);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 160,
      y0: 0,
      y1: 1.2,
      xLabel: "Wellenlänge λ in pm",
      yLabel: "Relative Intensität",
      digits: 0,
    });
    const lMin = res.lambdaMinPm;
    const pts = sample(0, 160, 160, (lam) => {
      if (lam <= lMin) return 0;
      const base = clamp(1.9 * ((lam - lMin) / (lam * lam)) * lMin * 1.6, 0, 0.72);
      const peak =
        res.hasKLine && Math.abs(lam - res.kAlphaPm) < 4
          ? 0.45 * Math.exp(-((lam - res.kAlphaPm) ** 2) / 2.2)
          : 0;
      return clamp(base + peak, 0, 1.15);
    });
    const body =
      fr.axes +
      fr.plot(
        line(fr.x(lMin), fr.y(0), fr.x(lMin), fr.y(1.1), "e", "dash") +
          stroke(onFrame(fr, pts), "v"),
      ) +
      text(452, 54, `λ_min = ${fmt(lMin, 1)} pm`, "e", "end", "tick");
    return {
      label: `Röntgenbremsspektrum bei Röhrenspannung ${fmt(v.U, 0)} Kilovolt: kurzwellige Grenze bei ${fmt(lMin, 1)} Pikometer.`,
      height: 244,
      body,
      legend: [
        ["v", "Kontinuierliches Bremsspektrum (+ K-Linien ab Grenzspannung)"],
        ["e", "Kurzwellige Grenze λ_min = h·c / (e·U_B)"],
      ],
    };
  },

  spectrum: (v) => {
    const res = emSpectrumBand(v.logF);
    const bands = [
      { label: "Radio", lo: 4, hi: 9, tone: "s" as Tone },
      { label: "Mikro", lo: 9, hi: 11.5, tone: "a" as Tone },
      { label: "IR", lo: 11.5, hi: 14.58, tone: "f" as Tone },
      { label: "Licht", lo: 14.58, hi: 14.9, tone: "ok" as Tone },
      { label: "UV", lo: 14.9, hi: 16.5, tone: "v" as Tone },
      { label: "Röntgen", lo: 16.5, hi: 19, tone: "x" as Tone },
      { label: "Gamma", lo: 19, hi: 20, tone: "e" as Tone },
    ];
    const x0 = 36;
    const width = 408;
    const toX = (lf: number) => x0 + ((lf - 4) / 16) * width;
    let body = "";
    for (const b of bands) {
      const bx = toX(b.lo);
      const bw = toX(b.hi) - bx;
      body += rect(bx, 74, bw, 36, b.tone, "soft-strong");
      if (bw > 24) body += text(bx + bw / 2, 130, b.label, b.tone, "middle", "tick");
    }
    const curX = toX(v.logF);
    body +=
      line(curX, 52, curX, 118, "ink", "thick") +
      dot(curX, 52, 6, "e", "body") +
      text(240, 32, `${res.band} · f = 10^(${fmt(v.logF, 1)}) Hz`, "e", "middle", "strong") +
      text(240, 168, `Messverfahren: ${res.method}`, "ink", "middle", "tick");
    return {
      label: `Elektromagnetisches Spektrum bei Frequenz 10 hoch ${fmt(v.logF, 1)} Hertz (${res.band}), Wellenlänge ${res.lambda.toExponential(2)} Meter.`,
      height: 192,
      body,
      legend: [
        ["e", "Aktueller Bereich im Spektrum"],
        ["v", "Übersicht der Frequenzdekaden"],
      ],
    };
  },

  emutility: (v) => {
    const weights = [v.w1, v.w2, v.w3];
    const wSum = v.w1 + v.w2 + v.w3;
    const scores = EM_UTILITY_OPTIONS.map((o) => emUtilityScore(weights, o.scores));
    const maxScore = Math.max(...scores);
    let body = "";
    EM_UTILITY_OPTIONS.forEach((opt, i) => {
      const y = 46 + i * 52;
      const best = wSum > 0 && Math.abs(scores[i] - maxScore) < 1e-9;
      body += energyBar(
        34,
        y,
        412,
        20,
        scores[i] / 5,
        best ? "ok" : i === 1 ? "x" : "v",
        `${opt.name}: ${fmt(scores[i], 2)} / 5`,
      );
    });
    body += text(
      240,
      204,
      `Gewichte: ${EM_UTILITY_CRITERIA.map((c, i) => `${c.split(" ")[0]} ${weights[i]}`).join(" · ")}`,
      "mute",
      "middle",
      "tick",
    );
    return {
      label: `Nutzwertanalyse zum Mobilfunk-Umgang mit den Gewichten ${weights.join(", ")}: Ergebnisse ${scores.map((s) => fmt(s, 2)).join(", ")}.`,
      height: 222,
      body,
      legend: [
        ["ok", "Höchster gewichteter Nutzwert (bei Gewichten > 0)"],
        ["v", "Handlungsoption (Vergleichsskala)"],
        ["x", "Telefonat am Ohr bei schwachem Netz"],
        ["mute", "Gewichtungssumme und Balkenrahmen"],
      ],
    };
  },

  rcregress: (v) => {
    const res = rcRegressionData(v.R, v.C, v.noise);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 2.6,
      y0: -3.5,
      y1: 0.2,
      xLabel: "Zeit t in s",
      yLabel: "ln(U / U₀)",
      digits: 1,
    });
    const fitLine: Point[] = [
      [0, 0],
      [2.5, res.slope * 2.5],
    ];
    const trueLine: Point[] = [
      [0, 0],
      [2.5, (-1 / res.tauTrue) * 2.5],
    ];
    let dots = "";
    for (const row of res.rows) {
      dots += dot(fr.x(row.t), fr.y(row.lnRatio), 5, "s", "body");
    }
    const body =
      fr.axes +
      fr.plot(
        stroke(onFrame(fr, trueLine), "mute", "dash thin") +
          stroke(onFrame(fr, fitLine), "e") +
          dots,
      ) +
      text(452, 54, `τ_fit = ${fmt(res.tauFit, 3)} s (Abw. ${fmt(res.relErrPct, 1)} %)`, "e", "end", "tick");
    return {
      label: `Linearisierte Regression ln(U/U₀) über t bei R = ${fmt(v.R, 0)} Kiloohm und C = ${fmt(v.C, 0)} Mikrofarad: ermittelte Zeitkonstante ${fmt(res.tauFit, 3)} Sekunden.`,
      height: 244,
      body,
      legend: [
        ["s", "Nachgebildete Messpunkte ln(U/U₀)"],
        ["e", "Ausgleichsgerade (Steigung −1/τ)"],
        ["mute", "Theoretische Gerade −1/(R·C)"],
      ],
    };
  },

  helmholtz: (v) => {
    const res = helmholtzAxis(v.R, v.I, v.sep);
    const maxB = Math.max(...res.profile.map((pt) => pt[1]), 0.5);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: -1.5,
      x1: 1.5,
      y0: 0,
      y1: maxB * 1.15,
      xLabel: "Position x / R entlang der Achse",
      yLabel: "Flussdichte B in mT",
      digits: 2,
    });
    const body =
      fr.axes +
      fr.plot(
        line(fr.x(-0.5 * v.sep), fr.y(0), fr.x(-0.5 * v.sep), fr.y(maxB * 1.1), "f", "dash thin") +
          line(fr.x(0.5 * v.sep), fr.y(0), fr.x(0.5 * v.sep), fr.y(maxB * 1.1), "f", "dash thin") +
          stroke(onFrame(fr, res.profile), "a") +
          dot(fr.x(0), fr.y(res.bCenter * 1e3), 5, "ok", "ring"),
      ) +
      text(452, 54, `B(0) = ${fmt(res.bCenter * 1e3, 3)} mT · Abw. bei 0,25 R: ${fmt(res.devPct, 2)} %`, "a", "end", "tick");
    return {
      label: `Magnetfeldverlauf zweier Spulen im Abstand ${fmt(v.sep, 2)} R: Zentralfeld ${fmt(res.bCenter * 1e3, 3)} Millitesla mit Abweichung ${fmt(res.devPct, 2)} Prozent bei x = 0,25 R.`,
      height: 244,
      body,
      legend: [
        ["a", "Überlagertes Magnetfeld B(x)"],
        ["f", "Spulenpositionen ±d/2"],
        ["ok", "Zentrumswert B(0)"],
      ],
    };
  },

  daq: (v) => {
    const res = daqSampling(v.fSig, v.fSample, v.bits);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 1,
      y0: -5.6,
      y1: 5.6,
      xLabel: "Zeit t in s",
      yLabel: "Spannung U in V",
      digits: 1,
    });
    const analogPts = sample(0, 1, 140, (t) => 5 * Math.sin(TAU * v.fSig * t));
    const quantPts: Point[] = res.samples.map((s) => [s.t, s.quant]);
    let dots = "";
    for (const [tx, ty] of quantPts) {
      dots += dot(fr.x(tx), fr.y(ty), 3.6, res.nyquistOk ? "ok" : "bad");
    }
    const body =
      fr.axes +
      fr.plot(
        stroke(onFrame(fr, analogPts), "v", "thin") +
          stroke(onFrame(fr, quantPts), res.nyquistOk ? "s" : "bad") +
          dots,
      ) +
      text(
        452,
        24,
        res.nyquistOk
          ? `Nyquist erfüllt (${res.levels} Stufen · ΔU = ${fmt(res.lsb, 2)} V)`
          : `Unterabtastung! f_abtast ≤ 2·f_sig (${fmt(res.fNyquist, 0)} Hz)`,
        res.nyquistOk ? "ok" : "bad",
        "end",
        "tick",
      );
    return {
      label: `Digitale Messwerterfassung eines ${fmt(v.fSig, 0)}-Hertz-Signals bei ${fmt(v.fSample, 0)} Hertz Abtastrate und ${fmt(v.bits, 0)} Bit Auflösung: ${res.nyquistOk ? "korrekt abgetastet" : "Aliasing"}.`,
      height: 244,
      body,
      legend: [
        ["v", "Kontinuierliches Originalsignal"],
        [res.nyquistOk ? "s" : "bad", res.nyquistOk ? "Digitalisierte Messpunkte" : "Verfälschte Abtastung (Aliasing)"],
      ],
    };
  },

  structure: (v) => {
    const res = structureUncertainty(v.lambda, v.a, v.d, v.dx);
    const barMax = 50;
    const body =
      energyBar(54, 48, 370, 20, clamp((res.relS * 100) / barMax, 0, 1), "bad", `Anteil Ablesefehler Δs/s = ${fmt(res.relS * 100, 2)} %`) +
      energyBar(54, 98, 370, 20, clamp((res.relA * 100) / barMax, 0, 1), "s", `Anteil Abstandsfehler Δa/a = ${fmt(res.relA * 100, 2)} %`) +
      energyBar(54, 148, 370, 20, clamp((res.relL * 100) / barMax, 0, 1), "v", `Anteil Wellenlängenfehler Δλ/λ = ${fmt(res.relL * 100, 2)} %`) +
      text(
        240,
        200,
        `d = (${fmt(v.d, 0)} ± ${fmt(res.dUncertUm, 1)}) µm · Streifenabstand s = ${fmt(res.sMm, 2)} mm`,
        "e",
        "middle",
        "strong",
      );
    return {
      label: `Fehlerfortpflanzung bei Strukturgrößenbestimmung d = ${fmt(v.d, 0)} Mikrometer: Gesamtunsicherheit ±${fmt(res.dUncertUm, 1)} Mikrometer (${fmt(res.relTotal * 100, 2)} Prozent).`,
      height: 222,
      body,
      legend: [
        ["bad", "Unsicherheit aus Streifenabstand Δs/s"],
        ["s", "Unsicherheit aus Schirmabstand Δa/a"],
        ["v", "Unsicherheit aus Wellenlänge Δλ/λ"],
      ],
    };
  },
};

function frameFigure(figure: Figure, playing: boolean): string {
  const moving = playing && figure.motion !== undefined;
  const legend = figure.legend.filter(([tone]) =>
    new RegExp(`q-${tone}(?![a-z])`).test(figure.body),
  );
  return `<figure class="model-figure${moving ? " playing" : ""}"><svg class="physics-figure" viewBox="0 0 ${W} ${figure.height}" role="img" aria-label="${esc(figure.label)}">${figure.body}</svg>${figure.motion ? `<div class="motion-bar"><button type="button" class="button secondary motion-toggle" data-motion aria-pressed="${moving}">${moving ? "■ Bewegung anhalten" : "▶ Bewegung zeigen"}</button><span class="small">${esc(figure.motion)}</span></div>` : ""}<ul class="figure-legend">${legend.map(([tone, label]) => `<li class="q-${tone}"><span class="swatch" aria-hidden="true"></span>${esc(label)}</li>`).join("")}</ul></figure>`;
}

export const hasMotion = (kind: ModelKind, v: Values): boolean =>
  FIGURES[kind](v).motion !== undefined;

export function renderFigure(
  kind: ModelKind,
  v: Values,
  playing = false,
): string {
  return frameFigure(FIGURES[kind](v), playing);
}

export function renderIllustration(_lessonId: string): string {
  return "";
}

export const ILLUSTRATED_LESSONS: string[] = [];

export function renderGraph(
  points: Point[],
  xLabel: string,
  yLabel: string,
  marker?: Point,
): string {
  const xs = points.map((pt) => pt[0]);
  const ys = points.map((pt) => pt[1]);
  const low = Math.min(0, ...ys);
  const high = Math.max(0, ...ys);
  const fr = frame({
    top: 38,
    bottom: 214,
    x1: Math.max(0, ...xs) || 1,
    y0: low,
    y1: high === low ? low + 1 : high * 1.08,
    xLabel,
    yLabel,
  });
  return `<figure class="model-figure"><svg class="physics-figure" viewBox="0 0 ${W} 252" role="img" aria-label="${esc(yLabel)} in Abhängigkeit von ${esc(xLabel)}${marker ? `; markiert ist der Punkt bei ${fmt(marker[0])} mit dem Wert ${fmt(marker[1])}` : ""}">${fr.axes}${fr.plot(stroke(onFrame(fr, points), "acc") + (marker ? line(fr.x(marker[0]), fr.y(low), fr.x(marker[0]), fr.y(marker[1]), "e", "dash thin") + dot(fr.x(marker[0]), fr.y(marker[1]), 6, "e", "ring") : ""))}</svg></figure>`;
}
