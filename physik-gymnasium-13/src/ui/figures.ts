import { fmt } from "../exercises/format";
import type { ModelKind } from "../model/types";
import {
  ABSORBER_MATERIALS,
  ABSORBERS,
  absorberData,
  alphaBarrier,
  ANODES,
  BINDING_TABLE,
  bb84,
  betaShape,
  bremsSpectrum,
  C14_HALF,
  c14Age,
  calibrationState,
  chainReaction,
  chartStep,
  conservationCheck,
  COULOMB_MEV_FM,
  dbFit,
  decayEuler,
  decaySimulation,
  decoherenceState,
  doseState,
  E_CHARGE,
  ebeamRing,
  ehUncertainty,
  entangledPairs,
  eraserState,
  EVERYDAY_SAMPLES,
  everydayRate,
  excitation,
  finiteWell,
  franckHertzCurrent,
  franckHertzState,
  gegenfeldData,
  gmState,
  H_PLANCK,
  hadron,
  hydrogenLevel,
  hydrogenLike,
  hydrogenLine,
  kramers,
  LEVEL_ATOMS,
  malusState,
  mziState,
  nucleusWell,
  optLink,
  orbitalDensity,
  orbitalState,
  packetShape,
  pauliFilling,
  PHOTO_MATERIALS,
  photoEffect,
  photonMomentum,
  polarMeasurement,
  probeLambda,
  probeState,
  PROBES,
  pseudoUniform,
  QUARKS,
  QVALUE_PROCESSES,
  qValue,
  recoilState,
  RESEARCH_OPTIONS,
  researchScore,
  shootingSolve,
  slitExperiment,
  specLambda,
  SPECTRA,
  spectrumState,
  superposition,
  U238_SERIES,
  visibilityFromD,
  wavePacket,
  wellEnergyEv,
  wellState,
  xrdRings,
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
const clamp = (value: number, lo: number, hi: number): number =>
  Math.min(hi, Math.max(lo, value));
const n = (value: number): string => String(Math.round(value * 10) / 10);
const ratio = (value: number): string => String(Math.round(value * 1000) / 1000);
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


/** Zehnerpotenz-Schreibweise wie im Physikheft: 6,63 · 10⁻³⁴. */
const SUP: Record<string, string> = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
export function fmtSci(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return "–";
  if (value === 0) return "0";
  const exp = Math.floor(Math.log10(Math.abs(value)));
  if (exp >= -2 && exp <= 3) return fmt(value, digits + 1);
  const mant = value / 10 ** exp;
  return `${fmt(mant, digits)} · 10${String(exp).split("").map((c) => SUP[c]).join("")}`;
}

/** Drittelzahlen als Bruch: −1/3, 2/3, 1. */
export function fmtFrac(value: number): string {
  const thirds = Math.round(value * 3);
  if (thirds % 3 === 0) return fmt(thirds / 3, 0);
  return `${thirds < 0 ? "−" : ""}${Math.abs(thirds)}/3`;
}

function slitFigure(
  res: { hits: number[]; counts: number[]; visibility: number },
  what: string,
  which: boolean,
  label: string,
): Figure {
  let body = rect(20, 30, 200, 170, "mute", "soft") + text(120, 22, `Schirm: ${res.hits.length} ${what}`, "ink", "middle", "tick");
  res.hits.slice(0, 700).forEach((x, i) => {
    body += dot(120 + x * 95, 36 + ((i * 37) % 160), 1.6, which ? "x" : "e");
  });
  const max = Math.max(1, ...res.counts);
  res.counts.forEach((c, i) => {
    const h = (c / max) * 150;
    body += rect(250 + i * 7, 200 - h, 6, h, which ? "a" : "v");
  });
  body += text(355, 22, "Häufigkeit je Schirmabschnitt", "ink", "middle", "tick");
  return {
    label,
    height: 214,
    body,
    legend: [
      ["e", "Einzelne Nachweise (beide Wege möglich)"],
      ["x", "Einzelne Nachweise mit Wegmessung"],
      ["v", "Häufigkeitsverteilung (beide Wege offen)"],
      ["a", "Häufigkeitsverteilung mit Wegmessung"],
    ],
  };
}

const FIGURES: Record<ModelKind, (v: Values) => Figure> = {
  ebeam: (v) => {
    const r = ebeamRing(v.U, v.ring);
    const other = ebeamRing(v.U, 1 - v.ring);
    const cx = 330;
    const cy = 118;
    const scale = 4.2;
    let body =
      rect(24, 100, 70, 36, "mute", "soft") +
      text(59, 92, "Kathode", "mute", "middle", "tick") +
      line(94, 118, 196, 118, "v", "dash thin") +
      rect(196, 96, 8, 44, "s") +
      text(200, 88, "Graphit", "s", "middle", "tick") +
      `<circle cx="${cx}" cy="${cy}" r="96" class="fl q-mute soft"/>` +
      dot(cx, cy, 5, "e");
    body += `<circle cx="${cx}" cy="${cy}" r="${n(clamp(r.rMm * scale, 4, 94))}" class="ln q-e thick"/>`;
    body += `<circle cx="${cx}" cy="${cy}" r="${n(clamp(other.rMm * scale, 4, 94))}" class="ln q-x thin"/>`;
    body +=
      line(204, 118, cx + r.rMm * scale * 0.96, cy - r.rMm * scale * 0.28, "e", "thin") +
      text(cx, 232, `r = ${fmt(r.rMm, 1)} mm · λ = ${fmt(r.lambdaPm, 1)} pm`, "e", "middle", "tick") +
      text(59, 150, `U_B = ${fmt(v.U, 1)} kV`, "v", "middle", "tick");
    return {
      label: `Elektronenbeugungsröhre bei ${fmt(v.U, 1)} Kilovolt: Der ausgewertete Ring hat den Radius ${fmt(r.rMm, 1)} Millimeter, die Wellenlänge beträgt ${fmt(r.lambdaPm, 1)} Pikometer.`,
      height: 244,
      body,
      legend: [
        ["v", "Elektronenstrahl"],
        ["s", "Graphitfolie (Netzebenen)"],
        ["e", "Ausgewerteter Beugungsring"],
        ["x", "Zweiter Ring (anderer Netzebenenabstand)"],
      ],
    };
  },

  dbfit: (v) => {
    const res = dbFit(v.noise, v.dr, v.ring);
    const xs = res.rows.map((r) => r.invP / 1e22);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: Math.max(...xs) * 1.1,
      y0: 0,
      y1: Math.max(...res.rows.map((r) => r.lambdaPm)) * 1.15,
      xLabel: "1/p in 10²² (N·s)⁻¹",
      yLabel: "λ in pm",
      digits: 1,
    });
    const fit = onFrame(fr, [
      [0, 0],
      [Math.max(...xs) * 1.1, res.h * Math.max(...xs) * 1.1 * 1e22 * 1e12],
    ]);
    const body =
      fr.axes +
      fr.plot(
        stroke(fit, "v") +
          res.rows.map((r) => dot(fr.x(r.invP / 1e22), fr.y(r.lambdaPm), 5, "e", "ring")).join(""),
      ) +
      text(452, 54, `h ≈ ${fmt(res.h * 1e34, 3)} · 10⁻³⁴ J·s`, "v", "end", "tick");
    return {
      label: `Ursprungsgerade durch fünf Messpunkte der Wellenlänge gegen den Kehrwert des Impulses; die Steigung ergibt h gleich ${fmt(res.h * 1e34, 3)} mal zehn hoch minus 34 Joulesekunden.`,
      height: 244,
      body,
      legend: [
        ["e", "Messpunkte λ gegen 1/p"],
        ["v", "Ursprungsgerade, Steigung h"],
      ],
    };
  },

  qslit: (v) => {
    const res = slitExperiment(v.n, v.mode);
    return slitFigure(res, "Elektronen", v.mode === 2, `Doppelspaltexperiment mit ${fmt(res.hits.length, 0)} einzeln nachgewiesenen Elektronen${v.mode === 0 ? " bei offenen Spalten" : v.mode === 1 ? " bei nur einem offenen Spalt" : " mit Wegmessung"}; ${res.hits.length >= 1000 ? `Sichtbarkeit des Musters ${fmt(res.visibility, 2)}` : "für eine Sichtbarkeit noch zu wenige Nachweise"}.`);
  },

  photonslit: (v) => {
    const res = slitExperiment(v.n, v.mode === 1 ? 2 : 0, v.particle ? 11 : 3);
    return slitFigure(res, v.particle ? "Photonen" : "Elektronen", v.mode === 1, `Doppelspalt mit ${fmt(res.hits.length, 0)} einzeln nachgewiesenen ${v.particle ? "Photonen" : "Elektronen"}${v.mode === 1 ? " und Wegmessung" : ""}; ${res.hits.length >= 1000 ? `Sichtbarkeit ${fmt(res.visibility, 2)}` : "für eine Sichtbarkeit noch zu wenige Nachweise"}.`);
  },

  photonmomentum: (v) => {
    const lam = 10 ** v.lambda;
    const r = photonMomentum(lam);
    const logs = [-12, -10, -8, -6];
    const fr = frame({
      top: 40,
      bottom: 196,
      x0: -12,
      x1: -6,
      y0: -28,
      y1: -20,
      xLabel: "lg(λ / m)",
      yLabel: "lg(p / N·s)",
      xTicks: logs,
      yTicks: [-28, -26, -24, -22, -20],
      digits: 0,
    });
    const pts = sample(-12, -6, 60, (x) => Math.log10(H_PLANCK / 10 ** x));
    const body =
      fr.axes +
      fr.plot(stroke(onFrame(fr, pts), "f") + dot(fr.x(v.lambda), fr.y(Math.log10(r.p)), 7, "e", "ring")) +
      text(452, 56, `p = ${fmtSci(r.p)} N·s`, "f", "end", "tick") +
      text(452, 74, `E = ${fmtSci(r.eEv)} eV`, "e", "end", "tick");
    return {
      label: `Impuls eines Photons gegen seine Wellenlänge in doppelt logarithmischer Darstellung; bei ${fmtSci(lam)} Metern beträgt der Impuls ${fmtSci(r.p)} Newtonsekunden.`,
      height: 236,
      body,
      legend: [
        ["f", "Photonenimpuls p = h / λ"],
        ["e", "Gewählte Wellenlänge"],
      ],
    };
  },

  bremsspektrum: (v) => {
    const res = bremsSpectrum(v.U, v.anode);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 200,
      y0: 0,
      y1: 1.3,
      xLabel: "Wellenlänge λ in pm",
      yLabel: "Relative Intensität",
      digits: 1,
    });
    const pts = sample(0, 200, 200, (lam) => {
      let y = kramers(lam, res.lambdaMinPm) * 0.9;
      if (res.lines) {
        y += 0.9 * Math.exp(-((lam - res.kAlpha) ** 2) / 3) + 0.4 * Math.exp(-((lam - res.kBeta) ** 2) / 3);
      }
      return clamp(y, 0, 1.25);
    });
    const body =
      fr.axes +
      fr.plot(
        area(onFrame(fr, [[0, 0], ...pts, [200, 0]]), "v") +
          stroke(onFrame(fr, pts), "v") +
          line(fr.x(res.lambdaMinPm), fr.y(0), fr.x(res.lambdaMinPm), fr.y(1.2), "e", "dash") +
          (res.lines ? dot(fr.x(res.kAlpha), fr.y(0.9 + kramers(res.kAlpha, res.lambdaMinPm) * 0.9 > 1.25 ? 1.25 : 0.9 + kramers(res.kAlpha, res.lambdaMinPm) * 0.9), 5, "x", "ring") : ""),
      ) +
      text(fr.x(res.lambdaMinPm) + 6, 54, `λ_min = ${fmt(res.lambdaMinPm, 1)} pm`, "e", "start", "tick");
    return {
      label: `Röntgenspektrum einer ${ANODES[v.anode].name}anode bei ${fmt(v.U, 0)} Kilovolt: Das Bremsspektrum beginnt bei der Grenzwellenlänge ${fmt(res.lambdaMinPm, 1)} Pikometer${res.lines ? ", die charakteristischen Linien sind zu sehen" : ""}.`,
      height: 244,
      body,
      legend: [
        ["v", "Bremsspektrum"],
        ["e", "Grenzwellenlänge λ_min"],
        ["x", "Charakteristische K_α-Linie"],
      ],
    };
  },

  mzi: (v) => {
    const res = mziState(v.phi, v.block, v.n);
    const bs = (x: number, y: number) => `<line x1="${x - 16}" y1="${y + 16}" x2="${x + 16}" y2="${y - 16}" class="ln q-one thick"/>`;
    const mirror = (x: number, y: number) => `<line x1="${x - 16}" y1="${y + 16}" x2="${x + 16}" y2="${y - 16}" class="ln q-mute thick"/>`;
    let body =
      line(20, 170, 90, 170, "e") +
      bs(90, 170) +
      line(90, 170, 290, 170, "e", v.block ? "dash" : "") +
      line(90, 170, 90, 50, "e") +
      mirror(90, 50) +
      mirror(290, 170) +
      line(90, 50, 290, 50, "e") +
      line(290, 170, 290, 50, "e", v.block ? "dash" : "") +
      bs(290, 50) +
      line(290, 50, 400, 50, "e", "thin") +
      line(290, 50, 290, 20, "e", "thin") +
      text(52, 196, "Einzelphotonen", "e", "middle", "tick") +
      text(190, 42, "Weg A", "s", "middle", "tick") +
      text(190, 190, `Weg B · φ = ${fmt(v.phi, 0)}°`, "t", "middle", "tick");
    if (v.block) body += rect(222, 158, 14, 24, "bad") + text(229, 150, "blockiert", "bad", "middle", "tick");
    const maxC = Math.max(1, res.n);
    body +=
      rect(404, 40, 30, 20, "v") +
      text(419, 76, "D1", "v", "middle", "tick") +
      rect(330, 100, 22, 100 * (res.c1 / maxC), "v") +
      rect(360, 100, 22, 100 * (res.c2 / maxC), "x") +
      text(341, 94, `${res.c1}`, "v", "middle", "tick") +
      text(371, 94, `${res.c2}`, "x", "middle", "tick") +
      rect(280, 8, 20, 12, "x") +
      text(318, 18, "D2", "x", "start", "tick");
    return {
      label: `Mach-Zehnder-Interferometer mit ${res.n} einzelnen Photonen bei einem Phasenunterschied von ${fmt(v.phi, 0)} Grad${v.block ? " und blockiertem Weg B" : ""}: Detektor 1 zählt ${res.c1}, Detektor 2 zählt ${res.c2} Photonen.`,
      height: 212,
      body,
      legend: [
        ["e", "Lichtweg der Photonen"],
        ["one", "Strahlteiler"],
        ["v", "Zählungen an Detektor D1"],
        ["x", "Zählungen an Detektor D2"],
        ["bad", "Blockierter Weg"],
      ],
    };
  },

  photoeffect: (v) => {
    const res = photoEffect(v.f, v.mat, v.I);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 12,
      y0: -4.5,
      y1: 3,
      xLabel: "f in 10¹⁴ Hz",
      yLabel: "E_kin,max in eV",
      digits: 0,
    });
    const lineFor = (w: number): Point[] => [
      [0, -w],
      [12, (H_PLANCK * 12e14) / E_CHARGE - w],
    ];
    const body =
      fr.axes +
      fr.plot(
        PHOTO_MATERIALS.map((m, i) => stroke(onFrame(fr, lineFor(m.w)), i === v.mat ? "v" : "mute", i === v.mat ? "" : "thin dash")).join("") +
          line(fr.x(res.fG / 1e14), fr.y(0), fr.x(res.fG / 1e14), fr.y(-0.4), "t", "thick") +
          dot(fr.x(v.f), fr.y(res.photonEv - res.w), 7, res.emits ? "ok" : "bad", "ring"),
      ) +
      text(452, 54, res.emits ? `E_kin = ${fmt(res.ekin, 2)} eV` : "Keine Elektronen", res.emits ? "ok" : "bad", "end", "tick") +
      text(fr.x(res.fG / 1e14), fr.y(0) + 22, `f_G = ${fmt(res.fG / 1e14, 2)}`, "t", "middle", "tick");
    return {
      label: `Einstein-Gerade für ${PHOTO_MATERIALS[v.mat].name}: Bei ${fmt(v.f, 1)} mal zehn hoch 14 Hertz ${res.emits ? `treten Elektronen mit bis zu ${fmt(res.ekin, 2)} Elektronenvolt aus` : "werden keine Elektronen ausgelöst"}; die Grenzfrequenz beträgt ${fmt(res.fG / 1e14, 2)} mal zehn hoch 14 Hertz.`,
      height: 244,
      body,
      legend: [
        ["v", "Einstein-Gerade E_kin = h·f − W_A"],
        ["mute", "Andere Kathodenmaterialien"],
        ["t", "Grenzfrequenz f_G"],
        ["ok", "Elektronen treten aus"],
        ["bad", "Keine Elektronen"],
      ],
    };
  },

  psi: (v) => {
    const res = superposition(v.ratio, v.dphi);
    const cx = 120;
    const cy = 120;
    const sc = 46;
    const a2 = (v.dphi * Math.PI) / 180;
    const x1 = cx + sc;
    const x2 = x1 + sc * v.ratio * Math.cos(a2);
    const y2 = cy - sc * v.ratio * Math.sin(a2);
    let body =
      arrow(cx, cy, x1, cy, "v") +
      (v.ratio > 0 ? arrow(x1, cy, x2, y2, "x") : "") +
      arrow(cx, cy, x2, y2, "e", "over") +
      text(cx + 20, cy + 22, "ψ₁", "v", "middle", "tick") +
      text(cx, 40, "Zeigeraddition ψ = ψ₁ + ψ₂", "ink", "start", "tick");
    const bar = (x: number, val: number, tone: Tone, label: string) =>
      rect(x, 200 - val * 36, 46, val * 36, tone) + text(x + 23, 218, label, tone, "middle", "tick");
    body += bar(290, res.classical, "mute", "|ψ₁|² + |ψ₂|²") + bar(380, res.quantum, "e", "|ψ₁ + ψ₂|²");
    return {
      label: `Zeigeraddition zweier Wellenfunktionsanteile mit Amplitudenverhältnis ${fmt(v.ratio, 2)} und Phasenunterschied ${fmt(v.dphi, 0)} Grad: Betragsquadrat der Summe ${fmt(res.quantum, 2)}, Summe der Betragsquadrate ${fmt(res.classical, 2)}.`,
      height: 232,
      body,
      legend: [
        ["v", "Anteil ψ₁"],
        ["x", "Anteil ψ₂"],
        ["e", "Summe ψ und |ψ|²"],
        ["mute", "Summe ohne Interferenz"],
      ],
    };
  },

  whichpath: (v) => {
    const V = visibilityFromD(v.D);
    const fr = frame({
      top: 38,
      bottom: 196,
      x0: -1,
      x1: 1,
      y0: 0,
      y1: 2.1,
      xLabel: "Ort x auf dem Schirm",
      yLabel: "Nachweisdichte",
      digits: 1,
    });
    const pts = sample(-1, 1, 160, (x) => (1 + V * Math.cos(6 * Math.PI * x)) * Math.exp(-x * x * 1.4));
    const body =
      fr.axes +
      fr.plot(stroke(onFrame(fr, sample(-1, 1, 80, (x) => Math.exp(-x * x * 1.4))), "mute", "dash thin") + stroke(onFrame(fr, pts), "e")) +
      energyBar(300, 206, 150, 10, v.D, "x", `Weginformation D = ${fmt(v.D, 1)}`) +
      energyBar(60, 206, 150, 10, V, "e", `Sichtbarkeit V = ${fmt(V, 2)}`);
    return {
      label: `Nachweisdichte auf dem Schirm bei Weginformation ${fmt(v.D, 1)}: Die Sichtbarkeit der Interferenzstreifen beträgt ${fmt(V, 2)}.`,
      height: 236,
      body,
      legend: [
        ["e", "Nachweisdichte und Sichtbarkeit V"],
        ["x", "Weginformation D"],
        ["mute", "Ohne Interferenz"],
      ],
    };
  },

  measurement: (v) => {
    const res = polarMeasurement(v.alpha, v.beta, v.n);
    const show = res.outcomes.slice(0, 40);
    let body =
      `<g class="flip" style="transform-origin:60px 110px">${arrow(60, 110, 60 + 40 * Math.sin((v.alpha * Math.PI) / 180), 110 - 40 * Math.cos((v.alpha * Math.PI) / 180), "t")}</g>` +
      text(60, 182, `α = ${fmt(v.alpha, 0)}°`, "t", "middle", "tick") +
      rect(150, 60, 12, 100, "s", "soft-strong") +
      line(156, 110, 156 + 38 * Math.sin((v.beta * Math.PI) / 180), 110 - 38 * Math.cos((v.beta * Math.PI) / 180), "s", "thick") +
      text(156, 182, `Filter β = ${fmt(v.beta, 0)}°`, "s", "middle", "tick");
    show.forEach((ok, i) => {
      const x = 220 + (i % 10) * 24;
      const y = 60 + Math.floor(i / 10) * 30;
      body += dot(x, y, 8, ok ? "ok" : "bad");
    });
    body += text(340, 196, `${res.passed} von ${res.n} durchgelassen`, "ink", "middle", "tick");
    return {
      label: `Messung an ${res.n} einzeln präparierten Photonen mit Polarisation ${fmt(v.alpha, 0)} Grad hinter einem Filter unter ${fmt(v.beta, 0)} Grad: ${res.passed} Photonen werden durchgelassen, die Wahrscheinlichkeit beträgt ${fmt(res.prob, 2)}.`,
      height: 212,
      body,
      legend: [
        ["t", "Präparierte Polarisation"],
        ["s", "Durchlassrichtung des Filters"],
        ["ok", "Photon durchgelassen"],
        ["bad", "Photon absorbiert"],
      ],
      motion: "Zeigt die Schwingungsrichtung des elektrischen Felds der präparierten Photonen.",
    };
  },

  entangled: (v) => {
    const res = entangledPairs(v.a, v.b, v.n);
    const dial = (cx: number, ang: number, tone: Tone, name: string) =>
      `<circle cx="${cx}" cy="96" r="38" class="ln q-mute thin"/>` +
      line(cx - 34 * Math.sin((ang * Math.PI) / 180), 96 + 34 * Math.cos((ang * Math.PI) / 180), cx + 34 * Math.sin((ang * Math.PI) / 180), 96 - 34 * Math.cos((ang * Math.PI) / 180), tone, "thick") +
      text(cx, 156, `${name}: ${fmt(ang, 0)}°`, tone, "middle", "tick");
    const body =
      dial(70, v.a, "v", "Alice") +
      dial(410, v.b, "x", "Bob") +
      dot(240, 96, 9, "e") +
      arrow(228, 96, 116, 96, "e") +
      arrow(252, 96, 364, 96, "e") +
      text(240, 70, "Quelle verschränkter Paare", "e", "middle", "tick") +
      energyBar(140, 190, 200, 12, res.matches / res.n, "ok", `Gleiche Ergebnisse: ${res.matches} von ${res.n}`);
    return {
      label: `Verschränkte Photonenpaare mit Filterstellungen ${fmt(v.a, 0)} und ${fmt(v.b, 0)} Grad: In ${res.matches} von ${res.n} Paaren stimmen die Ergebnisse überein, erwartet ist der Anteil ${fmt(res.same, 2)}.`,
      height: 222,
      body,
      legend: [
        ["v", "Filter bei Alice"],
        ["x", "Filter bei Bob"],
        ["e", "Photonenpaar"],
        ["ok", "Übereinstimmende Ergebnisse"],
      ],
    };
  },

  wavepacket: (v) => {
    const res = wavePacket(v.dk, v.waves);
    const fr = frame({
      top: 36,
      bottom: 196,
      x0: -4,
      x1: 4,
      y0: -1.1,
      y1: 1.1,
      xLabel: "Ort x in nm",
      yLabel: "Re ψ",
      digits: 0,
    });
    const pts = sample(-4, 4, 400, (x) => packetShape(v.dk, v.waves, x));
    const env = Number.isFinite(res.dx) ? sample(-4, 4, 100, (x) => Math.exp(-(x * x * 1e-18) / (4 * res.dx * res.dx))) : [];
    const body =
      fr.axes +
      fr.plot(stroke(onFrame(fr, pts), "v") + (env.length ? stroke(onFrame(fr, env), "x", "dash thin") : "")) +
      text(452, 52, Number.isFinite(res.dx) ? `Δx ≈ ${fmt(res.dx * 1e9, 2)} nm` : "Δx unbegrenzt", "x", "end", "tick");
    return {
      label: `Wellenpaket aus ${fmt(v.waves, 0)} Teilwellen mit Impulsbreite ${fmt(v.dk, 1)} mal zehn hoch minus 25 Newtonsekunden: ${Number.isFinite(res.dx) ? `Ortsbreite etwa ${fmt(res.dx * 1e9, 2)} Nanometer` : "eine einzelne Welle ist im ganzen Raum ausgedehnt"}.`,
      height: 232,
      body,
      legend: [
        ["v", "Überlagerte Welle (Realteil)"],
        ["x", "Einhüllende des Pakets"],
      ],
    };
  },

  eraser: (v) => {
    const res = eraserState(v.mark, v.theta, v.phi);
    const fr = frame({
      top: 38,
      bottom: 196,
      x0: 0,
      x1: 360,
      y0: 0,
      y1: 1.05,
      xLabel: "Phasenunterschied φ in °",
      yLabel: "P(D1)",
      xTicks: [0, 90, 180, 270, 360],
      digits: 2,
    });
    const curve = sample(0, 360, 120, (ph) => eraserState(v.mark, v.theta, ph).p1);
    const body =
      fr.axes +
      fr.plot(stroke(onFrame(fr, curve), "e") + dot(fr.x(v.phi), fr.y(res.p1), 6, "v", "ring")) +
      text(452, 54, `Sichtbarkeit V = ${fmt(res.visibility, 2)}`, "e", "end", "tick");
    return {
      label: `Wahrscheinlichkeit am Detektor D1 in Abhängigkeit vom Phasenunterschied${v.mark ? ` bei markierten Wegen und Radierer unter ${fmt(v.theta, 0)} Grad` : " ohne Wegmarkierung"}: Sichtbarkeit ${fmt(res.visibility, 2)}.`,
      height: 236,
      body,
      legend: [
        ["e", "P(D1) in Abhängigkeit von φ"],
        ["v", "Eingestellter Phasenunterschied"],
      ],
    };
  },

  decoherence: (v) => {
    const res = decoherenceState(v.obj, v.rate);
    const fr = frame({
      top: 38,
      bottom: 196,
      x0: -1,
      x1: 1,
      y0: 0,
      y1: 2.1,
      xLabel: "Ort x auf dem Schirm",
      yLabel: "Nachweisdichte",
      digits: 1,
    });
    const pts = sample(-1, 1, 160, (x) => (1 + res.visibility * Math.cos(6 * Math.PI * x)) * Math.exp(-x * x * 1.4));
    const body =
      fr.axes +
      fr.plot(stroke(onFrame(fr, pts), "e")) +
      text(452, 52, `λ = ${fmtSci(res.lambda)} m`, "s", "end", "tick") +
      text(452, 70, `V = ${fmt(res.visibility, 3)}`, "e", "end", "tick");
    return {
      label: `Interferenzmuster für ${res.name} nach einer Millisekunde Flugzeit mit ${fmtSci(res.collisions)} Stößen: Die Sichtbarkeit beträgt ${fmt(res.visibility, 3)}, die De-Broglie-Wellenlänge ${fmtSci(res.lambda)} Meter.`,
      height: 236,
      body,
      legend: [
        ["e", "Nachweisdichte mit Sichtbarkeit V"],
        ["s", "De-Broglie-Wellenlänge"],
      ],
    };
  },

  qkd: (v) => {
    const res = bb84(v.eve, v.n);
    let body = text(20, 34, "Gesiebte Schlüsselbits (Ausschnitt)", "ink", "start", "tick");
    for (let i = 0; i < 48; i++) {
      const err = pseudoUniform(i, 81 + v.eve) < res.qber;
      body += rect(20 + (i % 16) * 27, 50 + Math.floor(i / 16) * 34, 22, 26, err ? "bad" : "ok", err ? "" : "soft-strong");
    }
    body += energyBar(20, 178, 440, 14, res.qber / 0.25, "bad", `Fehlerrate ${fmt(res.qber * 100, 1)} % (höchstens 25 %)`);
    return {
      label: `Quantenschlüsselverteilung mit ${fmt(v.eve, 0)} Prozent abgehörten Photonen: Die erwartete Fehlerrate im gesiebten Schlüssel beträgt ${fmt(res.qber * 100, 1)} Prozent.`,
      height: 206,
      body,
      legend: [
        ["ok", "Übereinstimmendes Bit"],
        ["bad", "Fehler durch den Lauscher"],
      ],
    };
  },

  well: (v) => {
    const res = wellState(v.L, v.n);
    const left = 90;
    const right = 330;
    const bottom = 210;
    const top = 30;
    const eMax = wellEnergyEv(5, v.L) * 1.08;
    const yE = (e: number) => bottom - (e / eMax) * (bottom - top);
    let body =
      line(left, top, left, bottom, "ink", "thick") +
      line(right, top, right, bottom, "ink", "thick") +
      line(left, bottom, right, bottom, "ink", "thick");
    for (let k = 1; k <= 5; k++) {
      const y = yE(wellEnergyEv(k, v.L));
      body += line(left, y, right, y, k === v.n ? "e" : "mute", k === v.n ? "" : "dash thin") + text(right + 8, y + 4, `n = ${k}`, k === v.n ? "e" : "mute", "start", "tick");
    }
    const y0 = yE(res.en);
    const amp = 22;
    const psi = sample(0, 1, 120, (x) => Math.sin(v.n * Math.PI * x)).map(([x, y]) => [left + x * (right - left), y0 - amp * y] as Point);
    const dens = sample(0, 1, 120, (x) => Math.sin(v.n * Math.PI * x) ** 2).map(([x, y]) => [left + x * (right - left), y0 - amp * y] as Point);
    body += stroke(psi, "v") + stroke(dens, "x", "thin") + text(left, 22, `L = ${fmt(v.L, 1)} nm · E_${v.n} = ${fmt(res.en, 3)} eV`, "e", "start", "tick");
    return {
      label: `Unendlich hoher Potentialtopf der Breite ${fmt(v.L, 1)} Nanometer: Zustand n gleich ${v.n} mit Energie ${fmt(res.en, 3)} Elektronenvolt und ${res.nodes} Knoten der Wellenfunktion.`,
      height: 230,
      body,
      legend: [
        ["e", "Energieniveau des gewählten Zustands"],
        ["mute", "Weitere Energieniveaus"],
        ["v", "Wellenfunktion ψ_n"],
        ["x", "Aufenthaltswahrscheinlichkeitsdichte |ψ_n|²"],
      ],
    };
  },

  shooting: (v) => {
    const res = shootingSolve(v.e);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 1,
      y0: -1.1,
      y1: 1.1,
      xLabel: "x / L",
      yLabel: "ψ(x), normiert",
      digits: 1,
    });
    const body =
      fr.axes +
      fr.plot(line(fr.x(0), fr.y(-1.1), fr.x(0), fr.y(1.1), "mute", "thick") + line(fr.x(1), fr.y(-1.1), fr.x(1), fr.y(1.1), "mute", "thick") + stroke(onFrame(fr, res.points), res.ok ? "ok" : "v") + dot(fr.x(1), fr.y(res.end), 7, res.ok ? "ok" : "bad", "ring")) +
      text(452, 54, res.ok ? "ψ(L) = 0: Eigenwert gefunden" : `ψ(L) = ${fmt(res.end, 2)} ≠ 0`, res.ok ? "ok" : "bad", "end", "tick");
    return {
      label: `Numerische Lösung der stationären Schrödinger-Gleichung im Topf für die Probeenergie ${fmt(v.e, 2)} E eins: Am rechten Rand gilt psi gleich ${fmt(res.end, 2)}${res.ok ? ", die Randbedingung ist erfüllt" : ", die Randbedingung ist verletzt"}.`,
      height: 244,
      body,
      legend: [
        ["v", "Lösung ohne erfüllte Randbedingung"],
        ["ok", "Lösung mit ψ(L) = 0 (Eigenzustand)"],
        ["bad", "Randwert ψ(L) ≠ 0"],
        ["mute", "Unendlich hohe Wände bei x = 0 und x = L"],
      ],
    };
  },

  finitewell: (v) => {
    const res = finiteWell(v.V0, v.L, v.b);
    const left = 150;
    const right = 330;
    const top = 40;
    const bottom = 200;
    const yE = (e: number) => bottom - (e / v.V0) * (bottom - top) * 0.9;
    const wallPx = v.b * 200;
    let body =
      line(30, yE(v.V0), left, yE(v.V0), "ink", "thick") +
      line(left, yE(v.V0), left, bottom, "ink", "thick") +
      line(left, bottom, right, bottom, "ink", "thick") +
      line(right, bottom, right, yE(v.V0), "ink", "thick") +
      line(right, yE(v.V0), right + wallPx, yE(v.V0), "ink", "thick") +
      line(right + wallPx, yE(v.V0), right + wallPx, bottom, "ink", "thin dash") +
      rect(right, yE(v.V0), wallPx, bottom - yE(v.V0), "mute", "soft") +
      text(30, yE(v.V0) - 8, `V₀ = ${fmt(v.V0, 0)} eV`, "ink", "start", "tick");
    res.energies.forEach((e, i) => {
      body += line(left - 30, yE(e), right + 30, yE(e), i === 0 ? "e" : "mute", i === 0 ? "" : "dash thin");
    });
    const e1 = yE(res.e1);
    const k = 1;
    const pts: Point[] = sample(left - 60, right + 60, 160, (x) => {
      const mid = (left + right) / 2;
      const half = (right - left) / 2;
      const u = (x - mid) / half;
      if (Math.abs(u) <= 1) return Math.cos((u * Math.PI) / 2.3);
      const dec = Math.exp(-(Math.abs(x - mid) - half) / Math.max(2, (res.deltaPm / 1000) * 200));
      return Math.cos(Math.PI / 2.3) * dec * k;
    }).map(([x, y]) => [x, e1 - 26 * y] as Point);
    body += stroke(pts, "v") + text(452, 30, `${res.count} gebundene Zustände`, "e", "end", "tick") + text(452, 48, `T ≈ ${fmtSci(res.tunnel)}`, "x", "end", "tick") + rect(right, e1 - 4, wallPx, 8, "x", "soft-strong");
    return {
      label: `Potentialtopf mit endlich hohen Wänden, Tiefe ${fmt(v.V0, 0)} Elektronenvolt und Breite ${fmt(v.L, 1)} Nanometer: ${res.count} gebundene Zustände, die Wellenfunktion dringt etwa ${fmt(res.deltaPm, 0)} Pikometer in die Wand ein.`,
      height: 222,
      body,
      legend: [
        ["e", "Grundzustand E₁"],
        ["mute", "Weitere gebundene Zustände"],
        ["v", "Wellenfunktion des Grundzustands"],
        ["x", "Tunneln durch eine Wand der Breite b"],
      ],
    };
  },

  orbital: (v) => {
    const st = orbitalState(v.n, v.l, v.m);
    let body = "";
    if (!st.valid) {
      body =
        rect(40, 40, 400, 150, "bad", "soft") +
        text(240, 110, "Keine erlaubte Kombination:", "bad", "middle", "strong") +
        text(240, 136, "es gilt l ≤ n − 1 und |m| ≤ l", "bad", "middle", "tick");
    } else {
      const size = 150;
      const cells = 36;
      const cell = size / cells;
      const ext = st.extent;
      let max = 0;
      const vals: number[] = [];
      for (let i = 0; i < cells; i++)
        for (let j = 0; j < cells; j++) {
          const x = ((j + 0.5) / cells - 0.5) * 2 * ext;
          const z = (0.5 - (i + 0.5) / cells) * 2 * ext;
          const d = orbitalDensity(v.n, v.l, v.m, x, z);
          vals.push(d);
          max = Math.max(max, d);
        }
      vals.forEach((d, idx) => {
        const i = Math.floor(idx / cells);
        const j = idx % cells;
        const o = max > 0 ? Math.sqrt(d / max) : 0;
        if (o > 0.04) body += `<rect x="${n(165 + j * cell)}" y="${n(30 + i * cell)}" width="${n(cell + 0.3)}" height="${n(cell + 0.3)}" class="fl q-v" fill-opacity="${ratio(o)}"/>`;
      });
      body += dot(240, 105, 3, "f") + text(240, 202, `${st.name}-Orbital · Schnitt durch die Ebene mit der z-Achse`, "v", "middle", "tick") + text(150, 40, "z", "mute", "end", "tick");
    }
    return {
      label: st.valid
        ? `Aufenthaltswahrscheinlichkeit im ${st.name}-Orbital des Wasserstoffatoms mit m gleich ${v.m}: ${st.radialNodes} kugelförmige und ${st.angularNodes} winkelabhängige Knotenflächen.`
        : `Die Quantenzahlen n gleich ${v.n}, l gleich ${v.l} und m gleich ${v.m} sind nicht erlaubt, weil l höchstens n minus eins und der Betrag von m höchstens l sein darf.`,
      height: 214,
      body,
      legend: [
        ["v", "Aufenthaltswahrscheinlichkeitsdichte (dunkler = größer)"],
        ["f", "Atomkern"],
        ["bad", "Unerlaubte Quantenzahlen"],
      ],
    };
  },

  hspec: (v) => {
    const res = hydrogenLine(v.upper, v.lower);
    let body = "";
    for (let k = 1; k <= 7; k++) {
      const y = 200 - ((hydrogenLevel(k) + 13.6) / 13.6) * 170;
      body += line(40, y, 200, y, k === v.upper || k === v.lower ? "e" : "mute", k === v.upper || k === v.lower ? "" : "thin") + (k <= 4 ? text(30, y + 4, `${k}`, "mute", "end", "tick") : "");
    }
    if (res.valid) {
      const y1 = 200 - ((hydrogenLevel(v.upper) + 13.6) / 13.6) * 170;
      const y2 = 200 - ((hydrogenLevel(v.lower) + 13.6) / 13.6) * 170;
      body += arrow(120, y1, 120, y2, "x");
    }
    // Spektrum 90 nm … 2000 nm logarithmisch
    const xs = (lam: number) => 230 + ((Math.log10(lam) - Math.log10(90)) / (Math.log10(2000) - Math.log10(90))) * 230;
    body += rect(230, 90, 230, 40, "mute", "soft") + text(230, 148, "90 nm", "mute", "start", "tick") + text(460, 148, "2000 nm", "mute", "end", "tick");
    body += rect(xs(380), 90, xs(750) - xs(380), 40, "e", "soft");
    for (let u = v.lower + 1; u <= 7; u++) {
      const l = hydrogenLine(u, v.lower);
      body += line(xs(l.lambdaNm), 90, xs(l.lambdaNm), 130, u === v.upper ? "x" : "s", u === v.upper ? "thick" : "thin");
    }
    body += text(345, 74, res.valid ? `${res.series}-Serie: λ = ${fmt(res.lambdaNm, 1)} nm` : "n₂ muss größer als n₁ sein", res.valid ? "x" : "bad", "middle", "tick");
    return {
      label: res.valid
        ? `Übergang im Wasserstoffatom von n gleich ${v.upper} nach n gleich ${v.lower} in der ${res.series}-Serie: Photonenenergie ${fmt(res.dE, 2)} Elektronenvolt, Wellenlänge ${fmt(res.lambdaNm, 1)} Nanometer.`
        : `Kein Emissionsübergang: Das obere Niveau ${v.upper} muss über dem unteren Niveau ${v.lower} liegen.`,
      height: 214,
      body,
      legend: [
        ["e", "Beteiligte Energieniveaus und sichtbarer Bereich"],
        ["x", "Gewählter Übergang und seine Linie"],
        ["s", "Weitere Linien derselben Serie"],
        ["mute", "Übrige Niveaus"],
        ["bad", "Kein Übergang möglich"],
      ],
    };
  },

  hlike: (v) => {
    const res = hydrogenLike(v.Z, v.mode);
    const fr = frame({
      top: 38,
      bottom: 196,
      x0: 0,
      x1: 42,
      y0: 0,
      y1: 4.5,
      xLabel: "Kernladungszahl Z",
      yLabel: "lg(ΔE / eV)",
      digits: 0,
    });
    const curve = (mode: number): Point[] => sample(1, 42, 82, (z) => Math.log10(Math.max(1e-3, hydrogenLike(Math.round(z), mode).dE)));
    const body =
      fr.axes +
      fr.plot(stroke(onFrame(fr, curve(0)), "v", v.mode === 0 ? "" : "thin dash") + stroke(onFrame(fr, curve(1)), "a", v.mode === 1 ? "" : "thin dash") + dot(fr.x(v.Z), fr.y(Math.log10(Math.max(1e-3, res.dE))), 7, "e", "ring")) +
      text(452, 54, res.dE > 0 ? `ΔE = ${fmt(res.dE, 1)} eV · λ = ${fmt(res.lambdaNm, 3)} nm` : "Für Z = 1 keine K_α-Linie", "e", "end", "tick");
    return {
      label: `Energie des Übergangs von n gleich 2 nach n gleich 1 ${v.mode === 0 ? "eines wasserstoffähnlichen Ions" : "als K-alpha-Linie nach Moseley"} für Z gleich ${v.Z}: ${res.dE > 0 ? `${fmt(res.dE, 1)} Elektronenvolt` : "keine Linie"}.`,
      height: 236,
      body,
      legend: [
        ["v", "Wasserstoffähnlich: ΔE ∼ Z²"],
        ["a", "Moseley: ΔE ∼ (Z − 1)²"],
        ["e", "Gewählte Kernladungszahl"],
      ],
    };
  },

  levels: (v) => {
    const atom = LEVEL_ATOMS[v.atom];
    const res = excitation(v.atom, v.E, v.how);
    const top = 30;
    const bottom = 200;
    const yE = (e: number) => bottom - (e / 14) * (bottom - top);
    let body = line(60, yE(atom.ionisation), 260, yE(atom.ionisation), "bad", "dash") + text(270, yE(atom.ionisation) + 4, `Ionisierung ${fmt(atom.ionisation, 1)} eV`, "bad", "start", "tick");
    atom.levels.forEach((e) => {
      body += line(60, yE(e), 260, yE(e), res.level !== null && Math.abs(e - res.level) < 1e-9 ? "e" : "ink", "thin") + text(270, yE(e) + 4, `${fmt(e, 2)} eV`, "mute", "start", "tick");
    });
    body += arrow(110, yE(0), 110, yE(Math.min(13.8, v.E)), v.how === 0 ? "t" : "v");
    if (res.level !== null && res.excited) body += dot(200, yE(Math.min(res.level, 13.8)), 7, "ok");
    body += text(420, 60, res.excited ? (v.how === 0 ? "Photon absorbiert" : "Atom angeregt") : v.how === 0 ? "Photon passiert" : "Elastischer Stoß", res.excited ? "ok" : "bad", "middle", "tick");
    if (v.how === 1 && res.excited) body += text(420, 80, `Restenergie ${fmt(res.rest, 2)} eV`, "v", "middle", "tick");
    return {
      label: `Energieniveauschema von ${atom.name} und ${v.how === 0 ? "ein Photon" : "ein Elektron"} mit ${fmt(v.E, 1)} Elektronenvolt: ${res.excited ? "das Atom wird angeregt" : "das Atom wird nicht angeregt"}.`,
      height: 214,
      body,
      legend: [
        ["ink", "Energieniveaus der Atomhülle"],
        ["t", "Energie des Photons"],
        ["v", "Energie des stoßenden Elektrons"],
        ["e", "Erreichtes Niveau"],
        ["ok", "Anregung"],
        ["bad", "Ionisierungsgrenze oder keine Anregung"],
      ],
    };
  },

  pauli: (v) => {
    const res = pauliFilling(v.Z);
    let body = "";
    const rows: Array<[number, number]> = [
      [0, 196],
      [1, 140],
      [2, 140],
      [3, 74],
      [4, 74],
    ];
    rows.forEach(([idx, y]) => {
      const sh = res.shells[idx];
      const boxes = sh.cap / 2;
      const x0 = idx === 2 || idx === 4 ? 230 : 90;
      body += text(x0 - 12, y + 18, sh.name, "mute", "end", "tick");
      for (let b = 0; b < boxes; b++) {
        const x = x0 + b * 46;
        body += `<rect x="${x}" y="${y}" width="40" height="28" rx="4" class="ln q-mute thin"/>`;
        const filled = sh.count;
        const up = b < Math.min(boxes, filled);
        const down = filled > boxes ? b < filled - boxes : false;
        if (up) body += arrow(x + 13, y + 24, x + 13, y + 4, "v");
        if (down) body += arrow(x + 27, y + 4, x + 27, y + 24, "x");
      }
    });
    body += text(452, 40, `${res.symbol}: ${res.config}`, "e", "end", "strong");
    return {
      label: `Besetzung der Einelektronen-Niveaus nach dem Pauli-Prinzip für ${res.symbol} mit ${v.Z} Elektronen: Konfiguration ${res.config}.`,
      height: 236,
      body,
      legend: [
        ["v", "Elektron mit Spin ↑"],
        ["x", "Elektron mit Spin ↓"],
        ["mute", "Zustand (Orbital) mit Platz für zwei Elektronen"],
        ["e", "Elektronenkonfiguration"],
      ],
    };
  },

  franckhertz: (v) => {
    const res = franckHertzState(v.U, v.UG);
    const max = franckHertzCurrent(30, v.UG) * 1.1;
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 30,
      y0: 0,
      y1: Math.max(1, max),
      xLabel: "Beschleunigungsspannung U_B in V",
      yLabel: "Anodenstrom I (willk. Einh.)",
      digits: 0,
    });
    const pts = sample(0, 30, 300, (u) => franckHertzCurrent(u, v.UG));
    let marks = "";
    for (let k = 1; k * 4.9 <= 30; k++) marks += line(fr.x(k * 4.9), fr.y(0), fr.x(k * 4.9), fr.y(max * 0.95), "mute", "dash thin");
    const body =
      fr.axes +
      fr.plot(marks + stroke(onFrame(fr, pts), "f") + dot(fr.x(v.U), fr.y(res.current), 7, "e", "ring")) +
      text(452, 54, `${res.collisions} unelastische Stöße möglich`, "e", "end", "tick");
    return {
      label: `Franck-Hertz-Kurve mit Quecksilber: Bei ${fmt(v.U, 1)} Volt kann ein Elektron bis zu ${res.collisions} unelastische Stöße mit je 4,9 Elektronenvolt ausführen; die Strommaxima folgen im Abstand von 4,9 Volt.`,
      height: 244,
      body,
      legend: [
        ["f", "Anodenstrom I(U_B)"],
        ["mute", "Vielfache von 4,9 V"],
        ["e", "Eingestellte Spannung"],
      ],
    };
  },

  probe: (v) => {
    const res = probeState(v.probe, v.logE);
    const fr = frame({
      top: 38,
      bottom: 196,
      x0: 0,
      x1: 10,
      y0: -17,
      y1: -5,
      xLabel: "lg(E_kin / eV)",
      yLabel: "lg(λ / m)",
      yTicks: [-16, -14, -12, -10, -8, -6],
      digits: 0,
    });
    const tones: Tone[] = ["e", "v", "f", "a"];
    let curves = "";
    PROBES.forEach((_, i) => {
      curves += stroke(onFrame(fr, sample(0, 10, 100, (x) => Math.log10(probeLambda(i, 10 ** x)))), tones[i], i === v.probe ? "" : "thin dash");
    });
    const bands = [
      [-10, "Atom"],
      [-14, "Kern"],
      [-15, "Proton"],
    ] as const;
    const body =
      fr.axes +
      fr.plot(
        bands.map(([y]) => line(fr.x(0), fr.y(y), fr.x(10), fr.y(y), "mute", "dash thin")).join("") +
          curves +
          dot(fr.x(v.logE), fr.y(Math.log10(res.lambda)), 7, tones[v.probe], "ring"),
      ) +
      bands.map(([y, name]) => text(452, fr.y(y) - 4, name, "mute", "end", "tick")).join("") +
      text(60, 30, `λ = ${fmtSci(res.lambda)} m`, tones[v.probe], "start", "tick");
    return {
      label: `Wellenlänge einer Sonde (${PROBES[v.probe].name}) mit kinetischer Energie zehn hoch ${v.logE} Elektronenvolt: ${fmtSci(res.lambda)} Meter, geeignet für ${res.target}.`,
      height: 236,
      body,
      legend: [
        ["e", "Photon"],
        ["v", "Elektron"],
        ["f", "Proton"],
        ["a", "α-Teilchen"],
        ["mute", "Größe von Atom, Kern und Proton"],
      ],
    };
  },

  quarks: (v) => {
    const res = hadron(v.q1, v.q2, v.q3);
    const tones: Tone[] = ["f", "s", "v"];
    let body = `<circle cx="160" cy="110" r="86" class="fl q-mute soft"/>`;
    [v.q1, v.q2, v.q3].forEach((qi, i) => {
      const q = QUARKS[qi];
      if (q.sym === "leer") return;
      const [x, y] = polar(160, 110, 44, 90 + i * 120);
      body += dot(x, y, 22, tones[i], "soft-strong") + `<circle cx="${n(x)}" cy="${n(y)}" r="22" class="ln q-${tones[i]} thin"/>` + text(x, y + 6, q.sym, "ink", "middle", "strong");
    });
    body +=
      text(300, 70, res.kind, res.kind.startsWith("kein") ? "bad" : "ok", "start", "strong") +
      text(300, 98, res.name || "ohne eigenen Namen", "e", "start", "tick") +
      text(300, 126, `Ladung: ${fmtFrac(res.charge)} e`, "ink", "start", "tick") +
      text(300, 150, `Baryonenzahl: ${fmtFrac(res.baryon)}`, "ink", "start", "tick");
    return {
      label: `Kombination aus ${[v.q1, v.q2, v.q3].map((i) => QUARKS[i].sym).filter((sym) => sym !== "leer").join(" ")}: ${res.kind}${res.name ? ` (${res.name})` : ""} mit Ladung ${fmtFrac(res.charge)} Elementarladungen und Baryonenzahl ${fmtFrac(res.baryon)}.`,
      height: 214,
      body,
      legend: [
        ["f", "Farbladung rot"],
        ["s", "Farbladung grün"],
        ["v", "Farbladung blau"],
        ["ok", "Beobachtbares Hadron"],
        ["bad", "Keine erlaubte Kombination"],
      ],
    };
  },

  research: (v) => {
    const weights = [v.w1, v.w2, v.w3, v.w4];
    const scores = RESEARCH_OPTIONS.map((o) => researchScore(weights, o.scores));
    const best = scores.indexOf(Math.max(...scores));
    let body = "";
    const tones: Tone[] = ["v", "s", "a"];
    RESEARCH_OPTIONS.forEach((o, i) => {
      const y = 40 + i * 56;
      body += text(20, y, o.name, tones[i], "start", "tick") + rect(20, y + 8, scores[i] * 84, 22, tones[i], i === best ? "" : "soft-strong") + text(30 + scores[i] * 84, y + 25, fmt(scores[i], 2), tones[i], "start", "tick");
    });
    return {
      label: `Nutzwertanalyse mit den Gewichten ${weights.join(", ")}: Die höchste Bewertung erhält „${RESEARCH_OPTIONS[best].name}“ mit ${fmt(scores[best], 2)} von fünf Punkten.`,
      height: 214,
      body,
      legend: [
        ["v", RESEARCH_OPTIONS[0].name],
        ["s", RESEARCH_OPTIONS[1].name],
        ["a", RESEARCH_OPTIONS[2].name],
      ],
    };
  },

  xrd: (v) => {
    const rings = xrdRings(v.tube, v.a);
    let body = `<rect x="20" y="20" width="440" height="180" rx="8" class="fl q-mute soft"/>` + dot(240, 110, 6, "v");
    const tones: Tone[] = ["e", "s", "t", "x"];
    rings.forEach((r, i) => {
      if (r.twoTheta === null) return;
      const rad = clamp(r.twoTheta * 2.2, 6, 220);
      body += `<path d="M${n(240 - rad)} 110A${n(rad)} ${n(rad)} 0 0 1 ${n(240 + rad)} 110" class="ln q-${tones[i]}"/><path d="M${n(240 - rad)} 110A${n(rad)} ${n(rad)} 0 0 0 ${n(240 + rad)} 110" class="ln q-${tones[i]}"/>`;
    });
    body += text(240, 214, rings.map((r) => `${r.hkl}: ${r.twoTheta === null ? "kein Reflex" : `${fmt(r.twoTheta, 1)}°`}`).join(" · "), "ink", "middle", "tick");
    return {
      label: `Debye-Scherrer-Aufnahme eines kubischen Gitters mit a gleich ${fmt(v.a, 0)} Pikometer bei ${v.tube ? "Molybdän" : "Kupfer"}-K-alpha-Strahlung: Ablenkwinkel ${rings.map((r) => (r.twoTheta === null ? "kein Reflex" : `${fmt(r.twoTheta, 1)} Grad`)).join(", ")}.`,
      height: 226,
      body,
      legend: [
        ["v", "Primärstrahl"],
        ["e", "Reflex (100)"],
        ["s", "Reflex (110)"],
        ["t", "Reflex (111)"],
        ["x", "Reflex (200)"],
      ],
    };
  },

  binding: (v) => {
    const cur = BINDING_TABLE[v.i];
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 240,
      y0: 0,
      y1: 9.5,
      xLabel: "Nukleonenzahl A",
      yLabel: "E_B / A in MeV",
      digits: 0,
    });
    const pts = BINDING_TABLE.map((b) => [b.A, b.ba] as Point);
    const body =
      fr.axes +
      fr.plot(
        area(onFrame(fr, [[0, 0], [0, 9.4], [56, 9.4], [56, 0]]), "s") +
          area(onFrame(fr, [[100, 0], [100, 9.4], [240, 9.4], [240, 0]]), "f") +
          stroke(onFrame(fr, pts), "v") +
          pts.map(([x, y]) => dot(fr.x(x), fr.y(y), 3.5, "v")).join("") +
          dot(fr.x(cur.A), fr.y(cur.ba), 8, "e", "ring"),
      ) +
      text(fr.x(28), 56, "Fusion", "s", "middle", "tick") +
      text(fr.x(170), 56, "Spaltung", "f", "middle", "tick") +
      text(452, 196, `${cur.name}: ${fmt(cur.ba, 3)} MeV`, "e", "end", "tick");
    return {
      label: `Mittlere Bindungsenergie je Nukleon gegen die Nukleonenzahl; markiert ist ${cur.name} mit ${fmt(cur.ba, 3)} Megaelektronenvolt. Das Maximum liegt bei Eisen und Nickel.`,
      height: 244,
      body,
      legend: [
        ["v", "Tabellenwerte E_B / A"],
        ["e", "Gewähltes Nuklid"],
        ["s", "Energiegewinn durch Fusion"],
        ["f", "Energiegewinn durch Spaltung"],
      ],
    };
  },

  qvalue: (v) => {
    const res = qValue(v.proc);
    const pr = QVALUE_PROCESSES[v.proc];
    const scale = 150 / res.before;
    const hBefore = res.before * scale;
    const hAfter = res.after * scale;
    const exag = Math.max(8, (res.dm / res.before) * 4000);
    const body =
      rect(80, 200 - hBefore, 90, hBefore, "v", "soft-strong") +
      rect(290, 200 - hBefore + exag, 90, hAfter - (hBefore - exag) + (hBefore - hAfter), "x", "soft-strong") +
      rect(290, 200 - hBefore, 90, exag, "e") +
      text(125, 214, "Vorher", "v", "middle", "tick") +
      text(335, 214, "Nachher", "x", "middle", "tick") +
      text(335, 200 - hBefore - 8, `Δm = ${fmt(res.dm, 6)} u`, "e", "middle", "tick") +
      text(240, 26, `Q = ${fmt(res.q, 3)} MeV`, "e", "middle", "strong") +
      text(240, 44, pr.name, "ink", "middle", "tick");
    return {
      label: `Massenbilanz für ${pr.name}: Die Massen nach dem Vorgang sind um ${fmt(res.dm, 6)} atomare Masseneinheiten kleiner, frei wird die Energie Q gleich ${fmt(res.q, 3)} Megaelektronenvolt. Der Massendefekt ist stark vergrößert gezeichnet.`,
      height: 226,
      body,
      legend: [
        ["v", "Masse vor dem Vorgang"],
        ["x", "Masse nach dem Vorgang"],
        ["e", "Massendefekt Δm (vergrößert) ⇒ Q = Δm·c²"],
      ],
    };
  },

  recoil: (v) => {
    const res = recoilState(v.mode, v.E, v.Eout, v.A);
    let body = "";
    if (v.mode === 0) {
      const pa = Math.sqrt(2 * 4 * res.eAlpha);
      const len = 30 + pa * 18;
      body +=
        dot(240, 110, 26, "s", "soft-strong") +
        text(240, 116, `A = ${v.A - 4}`, "s", "middle", "tick") +
        dot(300, 110, 9, "f") +
        arrow(312, 110, 312 + len, 110, "f") +
        arrow(212, 110, 212 - len, 110, "s") +
        text(400, 90, `E_α = ${fmt(res.eAlpha, 3)} MeV`, "f", "middle", "tick") +
        text(90, 90, `E_Kern = ${fmt(res.eRecoil * 1000, 1)} keV`, "s", "middle", "tick") +
        text(240, 190, "Gleich große, entgegengesetzte Impulse", "ink", "middle", "tick");
    } else {
      body +=
        dot(240, 110, 22, "s", "soft-strong") +
        text(240, 116, `A = ${v.A}`, "s", "middle", "tick") +
        arrow(60, 96, 210, 96, "v") +
        arrow(210, 124, 60, 124, "x") +
        arrow(266, 110, 266 + 30 + Math.sqrt(res.eRecoil) * 30, 110, "s") +
        text(130, 84, `E = ${fmt(v.E, 1)} MeV`, "v", "middle", "tick") +
        text(130, 146, `E′ = ${fmt(v.Eout, 1)} MeV`, "x", "middle", "tick") +
        text(380, 90, `E_Rückstoß = ${fmt(res.eRecoil, 3)} MeV`, "s", "middle", "tick") +
        text(240, 190, res.possible ? `Anregungsenergie E* = ${fmt(res.excitation, 3)} MeV` : "Energiesatz verletzt: E* < 0", res.possible ? "e" : "bad", "middle", "tick");
    }
    return {
      label: v.mode === 0
        ? `Alpha-Zerfall mit Q gleich ${fmt(v.E, 1)} Megaelektronenvolt: Das Alphateilchen erhält ${fmt(res.eAlpha, 3)} Megaelektronenvolt, der Tochterkern ${fmt(res.eRecoil * 1000, 1)} Kiloelektronenvolt.`
        : `Rückstreuung eines Nukleons mit ${fmt(v.E, 1)} Megaelektronenvolt an einem Kern mit A gleich ${v.A}: Rückstoßenergie ${fmt(res.eRecoil, 3)}, Anregungsenergie ${fmt(res.excitation, 3)} Megaelektronenvolt.`,
      height: 214,
      body,
      legend: [
        ["f", "α-Teilchen und sein Impuls"],
        ["s", "Kern und sein Rückstoß"],
        ["v", "Einlaufendes Nukleon"],
        ["x", "Rückgestreutes Nukleon"],
        ["e", "Anregungsenergie des Kerns"],
        ["bad", "Unmögliche Kombination"],
      ],
    };
  },

  nucleuswell: (v) => {
    const res = nucleusWell(v.Z, v.N);
    const floor = 210;
    const levelGap = 9;
    const shift = Math.min(60, res.coulomb * 6);
    let body =
      text(130, 22, `Neutronen (N = ${v.N})`, "v", "middle", "tick") +
      text(350, 22, `Protonen (Z = ${v.Z})`, "f", "middle", "tick") +
      `<path d="M60 40V${floor}H200V40" class="ln q-ink"/>` +
      `<path d="M280 ${40 + shift}V${floor - shift / 3}H420V${40 + shift}" class="ln q-ink"/>`;
    for (let k = 0; k < 18; k++) {
      const yn = floor - 6 - k * levelGap;
      const yp = floor - shift / 3 - 6 - k * levelGap;
      if (yn > 40) {
        body += line(66, yn, 194, yn, "mute", "thin");
        const filled = Math.min(2, Math.max(0, v.N - 2 * k));
        for (let j = 0; j < filled; j++) body += dot(118 + j * 24, yn - 3, 3.5, "v");
      }
      if (yp > 40 + shift) {
        body += line(286, yp, 414, yp, "mute", "thin");
        const filled = Math.min(2, Math.max(0, v.Z - 2 * k));
        for (let j = 0; j < filled; j++) body += dot(338 + j * 24, yp - 3, 3.5, "f");
      }
    }
    body += text(240, 236, `Modellprognose: ${res.verdict === "stabil" ? "stabil" : `${res.verdict}-Zerfall`}`, res.verdict === "stabil" ? "ok" : "e", "middle", "tick");
    return {
      label: `Potentialtopfmodell des Kerns mit ${v.Z} Protonen und ${v.N} Neutronen: Die Töpfe werden nach dem Pauli-Prinzip mit je zwei Nukleonen pro Niveau gefüllt, das Modell sagt ${res.verdict === "stabil" ? "einen stabilen Kern" : `einen ${res.verdict}-Zerfall`} voraus.`,
      height: 248,
      body,
      legend: [
        ["v", "Neutronen"],
        ["f", "Protonen"],
        ["mute", "Energieniveaus"],
        ["ok", "Stabiler Kern"],
        ["e", "Instabiler Kern"],
      ],
    };
  },

  barrier: (v) => {
    const res = alphaBarrier(v.Z, v.E);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 80,
      y0: -10,
      y1: 32,
      xLabel: "Abstand r in fm",
      yLabel: "Energie in MeV",
      digits: 0,
    });
    const pot = sample(0, 80, 240, (r) => (r < res.R ? -8 : (COULOMB_MEV_FM * 2 * v.Z) / r));
    const tunnel: Point[] = [
      [res.R, v.E],
      ...sample(res.R, Math.min(80, res.rT), 60, (r) => (COULOMB_MEV_FM * 2 * v.Z) / r),
      [Math.min(80, res.rT), v.E],
    ];
    const body =
      fr.axes +
      fr.plot(
        area(onFrame(fr, tunnel), "x", "soft-strong") +
          stroke(onFrame(fr, pot), "ink") +
          line(fr.x(0), fr.y(v.E), fr.x(80), fr.y(v.E), "f", "dash") +
          dot(fr.x(res.R * 0.5), fr.y(v.E), 6, "f"),
      ) +
      text(452, 54, `E_C ≈ ${fmt(res.eC, 1)} MeV · Breite ≈ ${fmt(res.width, 0)} fm`, "x", "end", "tick");
    return {
      label: `Coulomb-Barriere für ein Alphateilchen am Tochterkern mit Z gleich ${v.Z}: Höhe etwa ${fmt(res.eC, 1)} Megaelektronenvolt, bei E alpha gleich ${fmt(v.E, 1)} Megaelektronenvolt muss es etwa ${fmt(res.width, 0)} Femtometer durchtunneln.`,
      height: 244,
      body,
      legend: [
        ["ink", "Potential: Kernkraft innen, Coulomb-Abstoßung außen"],
        ["f", "Energie des α-Teilchens"],
        ["x", "Klassisch verbotener Bereich (Tunneln)"],
      ],
    };
  },

  spectra: (v) => {
    const sp = SPECTRA[v.type];
    const st = spectrumState(v.type, v.E);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: sp.max,
      y0: 0,
      y1: 1.15,
      xLabel: "Energie E in MeV",
      yLabel: "Relative Häufigkeit",
      digits: 1,
    });
    let data = "";
    if (v.type === 1) {
      const peak = Math.max(...sample(0, sp.q, 80, (e) => betaShape(e, sp.q)).map(([, y]) => y));
      const pts = sample(0, sp.q, 120, (e) => betaShape(e, sp.q) / peak);
      data += area(onFrame(fr, [[0, 0], ...pts, [sp.q, 0]]), "v") + stroke(onFrame(fr, pts), "v") + line(fr.x(sp.q), fr.y(0), fr.x(sp.q), fr.y(1.05), "e", "dash");
    } else {
      sp.lines.forEach((l) => {
        data += line(fr.x(l.e), fr.y(0), fr.x(l.e), fr.y(l.share), "v", "thick");
      });
    }
    data += line(fr.x(clamp(v.E, 0, sp.max)), fr.y(0), fr.x(clamp(v.E, 0, sp.max)), fr.y(1.1), st.inRange ? "ok" : "mute", "thin");
    const body =
      fr.axes +
      fr.plot(data) +
      text(452, 54, v.type === 1 ? (st.inRange ? `E_ν̄ = ${fmt(st.neutrino, 3)} MeV` : "außerhalb des Spektrums") : st.line ? `Linie bei ${fmt(st.line, 3)} MeV` : "keine Linie", st.inRange ? "ok" : "mute", "end", "tick");
    return {
      label: `${v.type === 1 ? "Kontinuierliches" : "Diskretes"} Energiespektrum der Strahlung ${sp.name}; abgelesen bei ${fmt(v.E, 2)} Megaelektronenvolt.`,
      height: 244,
      body,
      legend: [
        ["v", v.type === 1 ? "Kontinuierliches β-Spektrum" : "Diskrete Linien"],
        ["e", "Maximalenergie (Q-Wert)"],
        ["ok", "Ableselinie im Spektrum"],
        ["mute", "Ableselinie außerhalb"],
      ],
    };
  },

  chart: (v) => {
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 122,
      x1: 148,
      y0: 80,
      y1: 94,
      xLabel: "Neutronenzahl N",
      yLabel: "Protonenzahl Z",
      digits: 0,
    });
    const pts = U238_SERIES.map((x) => [x.A - x.Z, x.Z] as Point);
    let data = "";
    for (let i = 1; i < pts.length; i++) {
      const tone: Tone = U238_SERIES[i - 1].decay === "α" ? "a" : "v";
      data += arrow(fr.x(pts[i - 1][0]), fr.y(pts[i - 1][1]), fr.x(pts[i][0]), fr.y(pts[i][1]), i <= v.step ? tone : "mute", i <= v.step ? "" : "thin");
    }
    data += dot(fr.x(pts[v.step][0]), fr.y(pts[v.step][1]), 8, "e", "ring");
    const cur = chartStep(v.step);
    const body = fr.axes + fr.plot(data) + text(452, 220, `${cur.name} · ${cur.decay} · T½ = ${cur.half}`, "e", "end", "tick");
    return {
      label: `Uran-Radium-Zerfallsreihe in der Nuklidkarte; gewählt ist ${cur.name} mit Z gleich ${cur.Z} und N gleich ${cur.N}. Bis hierher ${cur.alphas} Alpha- und ${cur.betas} Beta-minus-Zerfälle.`,
      height: 236,
      body,
      legend: [
        ["a", "α-Zerfall (Z − 2, N − 2)"],
        ["v", "β⁻-Zerfall (Z + 1, N − 1)"],
        ["mute", "Weiterer Verlauf der Reihe"],
        ["e", "Gewähltes Nuklid"],
      ],
    };
  },

  conservation: (v) => {
    const c = conservationCheck(v.r);
    const rows: Array<[string, boolean, string]> = [
      ["Ladung", c.charge, `${c.before.Q} → ${c.after.Q}`],
      ["Baryonenzahl", c.baryon, `${c.before.B} → ${c.after.B}`],
      ["Leptonenzahl", c.lepton, `${c.before.L} → ${c.after.L}`],
      ["Energie (Ruhemassen)", c.energy, `${fmt(c.before.m, 1)} → ${fmt(c.after.m, 1)} MeV`],
    ];
    let body = text(240, 30, c.text, "ink", "middle", "strong");
    rows.forEach(([name, ok, val], i) => {
      const y = 60 + i * 34;
      body += rect(40, y, 400, 26, ok ? "ok" : "bad", "soft") + text(52, y + 18, `${ok ? "✓" : "✗"} ${name}`, ok ? "ok" : "bad", "start", "tick") + text(428, y + 18, val.replace(/-/g, "−"), ok ? "ok" : "bad", "end", "tick");
    });
    body += text(240, 206, c.allowed ? "Alle Erhaltungssätze erfüllt" : "Reaktion nicht möglich", c.allowed ? "ok" : "bad", "middle", "tick");
    return {
      label: `Prüfung der Reaktion ${c.text}: ${c.allowed ? "alle Erhaltungssätze sind erfüllt" : "mindestens ein Erhaltungssatz ist verletzt"}.`,
      height: 220,
      body,
      legend: [
        ["ink", "Geprüfte Reaktion"],
        ["ok", "Erhaltungsgröße bleibt gleich"],
        ["bad", "Erhaltungssatz verletzt"],
      ],
    };
  },

  gm: (v) => {
    const res = gmState(v.U, v.n);
    const fr = frame({
      top: 38,
      bottom: 196,
      x0: 200,
      x1: 700,
      y0: 0,
      y1: 1.2,
      xLabel: "Zählrohrspannung U in V",
      yLabel: "Zählrate (relativ)",
      digits: 1,
    });
    const curve = sample(200, 650, 120, (u) => (u < 300 ? 0 : u < 425 ? (u - 300) / 125 : 1 + (u - 425) * 0.0003));
    const body =
      fr.axes +
      fr.plot(
        area(onFrame(fr, [[425, 0], [425, 1.2], [600, 1.2], [600, 0]]), "s") +
          area(onFrame(fr, [[600, 0], [600, 1.2], [700, 1.2], [700, 0]]), "bad") +
          stroke(onFrame(fr, curve), "v") +
          line(fr.x(v.U), fr.y(0), fr.x(v.U), fr.y(1.15), "e", "dash"),
      ) +
      text(fr.x(512), 54, "Plateau", "s", "middle", "tick") +
      text(452, 216, res.discharge ? "Dauerentladung: keine Zählung" : `gemessen: ${fmt(res.measured, 0)} 1/s`, res.discharge ? "bad" : "e", "end", "tick");
    return {
      label: `Zählrohrcharakteristik: Bei ${fmt(v.U, 0)} Volt arbeitet das Zählrohr im Bereich ${res.regime}${res.discharge ? "" : `; gemessen werden ${fmt(res.measured, 0)} Impulse pro Sekunde`}.`,
      height: 226,
      body,
      legend: [
        ["v", "Zählrate in Abhängigkeit von U"],
        ["s", "Plateau (Auslösebereich)"],
        ["bad", "Dauerentladung"],
        ["e", "Eingestellte Spannung"],
      ],
    };
  },

  decay: (v) => {
    const res = decaySimulation(v.n0, v.T, v.t);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 180,
      y0: 0,
      y1: res.n0 * 1.05,
      xLabel: "Zeit t in s",
      yLabel: "Anzahl N",
      digits: 0,
    });
    const theory = sample(0, 180, 90, (t) => res.n0 * Math.exp(-res.lambda * t));
    const body =
      fr.axes +
      fr.plot(
        stroke(onFrame(fr, theory), "v") +
          res.rows.map((r) => dot(fr.x(r.t), fr.y(r.sim), 4, "x")).join("") +
          line(fr.x(v.t), fr.y(0), fr.x(v.t), fr.y(res.n0), "e", "dash thin"),
      ) +
      text(452, 54, `N(t) = ${fmt(res.theory, 1)} · simuliert ${fmt(res.sim, 0)}`, "e", "end", "tick");
    return {
      label: `Zerfall von ${fmt(res.n0, 0)} Kernen mit Halbwertszeit ${v.T} Sekunden: Nach ${v.t} Sekunden erwartet das Zerfallsgesetz ${fmt(res.theory, 1)} Kerne, die simulierte Messung zeigt ${fmt(res.sim, 0)}.`,
      height: 244,
      body,
      legend: [
        ["v", "Zerfallsgesetz N(t) = N₀ · e^(−λt)"],
        ["x", "Simulierte Messwerte mit Streuung"],
        ["e", "Beobachtungszeitpunkt"],
      ],
    };
  },

  decayeuler: (v) => {
    const res = decayEuler(v.lambda, v.dt);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: res.tEnd || 1,
      y0: 0,
      y1: 1.05,
      xLabel: "Zeit t in s",
      yLabel: "N / N₀",
      digits: 1,
    });
    const exact = sample(0, res.tEnd || 1, 100, (t) => Math.exp(-v.lambda * t));
    const euler = res.points.map(([t, nE]) => [t, Math.max(0, nE)] as Point);
    const body =
      fr.axes +
      fr.plot(
        stroke(onFrame(fr, exact), "v") +
          stroke(onFrame(fr, euler), "a", "dash") +
          euler.map(([t, y]) => dot(fr.x(t), fr.y(y), 3, "a")).join("") +
          line(fr.x(res.tau), fr.y(0), fr.x(res.tau), fr.y(Math.exp(-1)), "e", "dash thin") +
          dot(fr.x(res.tau), fr.y(Math.exp(-1)), 6, "e", "ring"),
      ) +
      text(452, 54, `τ = ${fmt(res.tau, 2)} s · Abweichung ${fmt(res.errorPct, 1)} %`, "e", "end", "tick");
    return {
      label: `Euler-Verfahren mit Schrittweite ${fmt(v.dt, 1)} Sekunden für den Zerfall mit lambda gleich ${fmt(v.lambda, 2)} pro Sekunde: Nach drei mittleren Lebensdauern weicht die Näherung um ${fmt(res.errorPct, 1)} Prozent ab.`,
      height: 244,
      body,
      legend: [
        ["v", "Exakte Lösung N₀ · e^(−λt)"],
        ["a", "Euler-Näherung"],
        ["e", "Mittlere Lebensdauer τ (N = N₀/e)"],
      ],
    };
  },

  c14: (v) => {
    const res = c14Age(v.ratio);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 25000,
      y0: 0,
      y1: 105,
      xLabel: "Alter in Jahren",
      yLabel: "A / A₀ in %",
      digits: 0,
    });
    const pts = sample(0, 25000, 120, (t) => 100 * 2 ** (-t / C14_HALF));
    const body =
      fr.axes +
      fr.plot(
        stroke(onFrame(fr, pts), "v") +
          line(fr.x(0), fr.y(v.ratio), fr.x(Math.min(25000, res.age)), fr.y(v.ratio), "e", "dash thin") +
          line(fr.x(Math.min(25000, res.age)), fr.y(v.ratio), fr.x(Math.min(25000, res.age)), fr.y(0), "e", "dash thin") +
          dot(fr.x(Math.min(25000, res.age)), fr.y(v.ratio), 6, "e", "ring"),
      ) +
      text(452, 54, `Alter ≈ ${fmt(res.age, 0)} a`, "e", "end", "tick");
    return {
      label: `C-14-Altersbestimmung: Bei ${fmt(v.ratio, 0)} Prozent der ursprünglichen Aktivität beträgt das Alter etwa ${fmt(res.age, 0)} Jahre.`,
      height: 244,
      body,
      legend: [
        ["v", "Abklingkurve mit T½ = 5730 a"],
        ["e", "Ablesung des Alters"],
      ],
    };
  },

  dose: (v) => {
    const res = doseState(v.A, v.r, v.t, v.hvl);
    const sx = 50;
    const px = 50 + v.r * 120;
    let body =
      dot(sx, 110, 12, "e") +
      text(sx, 148, `${fmt(v.A, 0)} MBq`, "e", "middle", "tick") +
      `<circle cx="${n(px)}" cy="96" r="12" class="fl q-v"/>` +
      rect(px - 10, 108, 20, 46, "v") +
      text(px, 172, `r = ${fmt(v.r, 1)} m`, "v", "middle", "tick");
    for (let k = 0; k < v.hvl; k++) body += rect(sx + 30 + k * 14, 70, 10, 80, "mute");
    for (let k = 0; k < 6; k++) body += arrow(sx + 14, 110, sx + 14 + (px - sx - 40) * (0.5 + 0.1 * k), 110 - 30 + k * 12, "x", "thin");
    body += text(452, 40, `Ḣ = ${fmt(res.rateUsv, 2)} µSv/h`, "f", "end", "tick") + text(452, 60, `H = ${fmt(res.doseUsv, 2)} µSv in ${fmt(v.t, 1)} h`, "f", "end", "tick");
    return {
      label: `Punktförmige Gammaquelle mit ${fmt(v.A, 0)} Megabecquerel in ${fmt(v.r, 1)} Meter Abstand${v.hvl ? ` hinter ${v.hvl} Halbwertsdicken Blei` : ""}: Dosisleistung ${fmt(res.rateUsv, 2)} Mikrosievert pro Stunde, Dosis ${fmt(res.doseUsv, 2)} Mikrosievert.`,
      height: 196,
      body,
      legend: [
        ["e", "Strahlenquelle"],
        ["x", "Gammastrahlung"],
        ["mute", "Abschirmung (je eine Halbwertsdicke)"],
        ["v", "Person"],
        ["f", "Dosisleistung und Dosis"],
      ],
    };
  },

  chain: (v) => {
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 50,
      y0: 0,
      y1: 4,
      xLabel: "Generation g",
      yLabel: "lg(Neutronenzahl)",
      digits: 0,
    });
    const tone: Tone = Math.abs(v.k - 1) < 1e-9 ? "ok" : v.k < 1 ? "v" : "bad";
    const pts = sample(0, 50, 50, (g) => clamp(Math.log10(chainReaction(v.k, g).n), 0, 4));
    const res = chainReaction(v.k, v.g);
    const body =
      fr.axes +
      fr.plot(stroke(onFrame(fr, pts), tone) + dot(fr.x(v.g), fr.y(clamp(Math.log10(res.n), 0, 4)), 7, "e", "ring")) +
      text(452, 54, `k = ${fmt(v.k, 2)}: ${res.state}`, tone, "end", "tick");
    return {
      label: `Kettenreaktion mit Vermehrungsfaktor ${fmt(v.k, 2)}: Nach ${v.g} Generationen sind aus 1000 Neutronen ${fmt(res.n, 0)} geworden, die Anordnung ist ${res.state}.`,
      height: 244,
      body,
      legend: [
        ["v", "Unterkritisch: Kette erlischt"],
        ["ok", "Kritisch: konstante Leistung"],
        ["bad", "Überkritisch: Leistung steigt"],
        ["e", "Gewählte Generation"],
      ],
    };
  },

  malus: (v) => {
    const cur = malusState(v.alpha, v.noise);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 180,
      y0: 0,
      y1: 110,
      xLabel: "Winkel α in °",
      yLabel: "I in % von I₀",
      xTicks: [0, 45, 90, 135, 180],
      digits: 0,
    });
    const theory = sample(0, 180, 90, (a) => 100 * Math.cos((a * Math.PI) / 180) ** 2);
    const meas = Array.from({ length: 13 }, (_, i) => [i * 15, malusState(i * 15, v.noise).measured] as Point);
    const body =
      fr.axes +
      fr.plot(stroke(onFrame(fr, theory), "v") + meas.map(([x, y]) => dot(fr.x(x), fr.y(y), 3.5, "x")).join("") + dot(fr.x(v.alpha), fr.y(cur.measured), 7, "e", "ring")) +
      text(452, 54, `I = ${fmt(cur.measured, 1)} %`, "e", "end", "tick");
    return {
      label: `Intensität hinter zwei Polarisationsfiltern in Abhängigkeit vom Winkel: Bei ${fmt(v.alpha, 0)} Grad ${v.noise ? "gemessen" : "berechnet"} ${fmt(cur.measured, 1)} Prozent der Intensität hinter dem ersten Filter.`,
      height: 244,
      body,
      legend: [
        ["v", "Gesetz von Malus I = I₀ · cos²α"],
        ["x", "Messwerte"],
        ["e", "Eingestellter Winkel"],
      ],
    };
  },

  optlink: (v) => {
    const res = optLink(v.bias, v.amp, v.ch);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 2,
      y0: 0,
      y1: 60,
      xLabel: "Zeit t in ms",
      yLabel: "LED-Strom I in mA",
      digits: 1,
    });
    const sig = (t: number, f: number, b: number) => Math.max(0, b + v.amp * Math.sin(2 * Math.PI * f * t));
    const one = sample(0, 2, 200, (t) => sig(t, 1, v.bias));
    const two = sample(0, 2, 200, (t) => Math.max(0, v.bias + v.amp * Math.sin(2 * Math.PI * 2.5 * t)));
    const body =
      fr.axes +
      fr.plot(
        line(fr.x(0), fr.y(v.bias), fr.x(2), fr.y(v.bias), "mute", "dash thin") +
          stroke(onFrame(fr, one), "f") +
          (v.ch ? stroke(onFrame(fr, two), "s") : ""),
      ) +
      text(452, 54, res.clipped ? "Signal abgeschnitten (verzerrt)" : `Modulationsgrad ${fmt(res.depth * 100, 0)} %`, res.clipped ? "bad" : "ok", "end", "tick");
    return {
      label: `LED-Strom bei Arbeitspunkt ${fmt(v.bias, 0)} Milliampere und Signalamplitude ${fmt(v.amp, 0)} Milliampere${v.ch ? " mit zwei Kanälen" : ""}: ${res.clipped ? "das Signal wird abgeschnitten" : "das Signal wird unverzerrt übertragen"}.`,
      height: 244,
      body,
      legend: [
        ["f", "Signal der roten LED"],
        ["s", "Signal der grünen LED (zweiter Kanal)"],
        ["mute", "Arbeitspunkt I₀"],
        ["ok", "Unverzerrte Übertragung"],
        ["bad", "Verzerrung"],
      ],
    };
  },

  ehunc: (v) => {
    const res = ehUncertainty(v.U, v.dr, v.du);
    const parts: Array<[Tone, string, number]> = [
      ["s", "Δr / r", res.relR],
      ["v", "½ · ΔU / U", res.relU],
      ["t", "ΔL / L", res.relL],
    ];
    let body = text(20, 30, "Beiträge zur relativen Unsicherheit von h", "ink", "start", "tick");
    let x = 20;
    parts.forEach(([tone, name, val], i) => {
      const w = Math.min(440, val * 2200);
      body += rect(x, 50, w, 30, tone) + text(20, 110 + i * 22, `${name} = ${fmt(val * 100, 2)} %`, tone, "start", "tick");
      x += w;
    });
    body += text(452, 196, `h = (${fmt(res.h * 1e34, 2)} ± ${fmt(res.dh * 1e34, 2)}) · 10⁻³⁴ J·s`, "e", "end", "tick");
    return {
      label: `Messunsicherheit bei der Bestimmung von h mit der Elektronenbeugungsröhre bei ${fmt(v.U, 1)} Kilovolt: Ergebnis ${fmt(res.h * 1e34, 2)} plus minus ${fmt(res.dh * 1e34, 2)} mal zehn hoch minus 34 Joulesekunden.`,
      height: 210,
      body,
      legend: [
        ["s", "Beitrag des Ringradius"],
        ["v", "Beitrag der Spannung"],
        ["t", "Beitrag des Schirmabstands"],
        ["e", "Ergebnis mit Unsicherheit"],
      ],
    };
  },

  gegenfeld: (v) => {
    const res = gegenfeldData(v.noise, v.offset, v.mat);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 4,
      x1: 9,
      y0: -0.5,
      y1: 2,
      xLabel: "f in 10¹⁴ Hz",
      yLabel: "U_G in V",
      digits: 1,
    });
    const fit: Point[] = [
      [4, res.slope * 4e14 + res.intercept],
      [9, res.slope * 9e14 + res.intercept],
    ];
    const body =
      fr.axes +
      fr.plot(stroke(onFrame(fr, fit), "v") + res.rows.map((r) => dot(fr.x(r.f / 1e14), fr.y(r.u), 5, "e", "ring")).join("")) +
      text(452, 54, `h = e · Steigung ≈ ${fmt(res.h * 1e34, 3)} · 10⁻³⁴ J·s`, "v", "end", "tick");
    return {
      label: `Gegenfeldmethode mit ${res.rows.length} Quecksilberlinien: Die Regressionsgerade hat die Steigung ${fmt(res.slope * 1e15, 3)} Volt pro 10 hoch 15 Hertz, daraus h gleich ${fmt(res.h * 1e34, 3)} mal zehn hoch minus 34 Joulesekunden.`,
      height: 244,
      body,
      legend: [
        ["e", "Messwerte U_G(f)"],
        ["v", "Regressionsgerade"],
      ],
    };
  },

  calibration: (v) => {
    const res = calibrationState(v.x, v.cal);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 60,
      x1: 140,
      y0: 350,
      y1: 750,
      xLabel: "Lage x auf dem Schirm in mm",
      yLabel: "λ in nm",
      digits: 0,
    });
    const truth = sample(60, 140, 100, (x) => specLambda(x, res.lines));
    const fit: Point[] = [
      [60, res.fitted + res.slope * (60 - v.x)],
      [140, res.fitted + res.slope * (140 - v.x)],
    ];
    const body =
      fr.axes +
      fr.plot(
        stroke(onFrame(fr, truth), "mute", "thin") +
          stroke(onFrame(fr, fit), "v") +
          res.pts.map(([x, l]) => dot(fr.x(x), fr.y(l), 5, "s")).join("") +
          dot(fr.x(v.x), fr.y(res.fitted), 7, res.inside ? "ok" : "bad", "ring"),
      ) +
      text(452, 54, `λ ≈ ${fmt(res.fitted, 1)} nm (Abweichung ${fmt(res.dev, 1)} nm)`, res.inside ? "ok" : "bad", "end", "tick");
    return {
      label: `Kalibrierung eines Gitterspektrometers mit ${res.pts.length} Quecksilberlinien: Für die Linie bei ${fmt(v.x, 0)} Millimetern liefert die lineare Kalibrierung ${fmt(res.fitted, 1)} Nanometer, ${res.inside ? "eine Interpolation" : "eine Extrapolation"} mit ${fmt(res.dev, 1)} Nanometer Abweichung.`,
      height: 244,
      body,
      legend: [
        ["s", "Kalibrierlinien"],
        ["v", "Lineare Kalibrierkurve"],
        ["mute", "Exakter Zusammenhang (Gittergleichung)"],
        ["ok", "Unbekannte Linie (Interpolation)"],
        ["bad", "Unbekannte Linie (Extrapolation)"],
      ],
    };
  },

  absorber: (v) => {
    const res = absorberData(v.mat, v.d, v.bg);
    const fr = frame({
      top: 38,
      bottom: 204,
      x0: 0,
      x1: 5,
      y0: 0,
      y1: 680,
      xLabel: "Absorberdicke d in cm",
      yLabel: "Zählrate in 1/min",
      digits: 0,
    });
    const gross = sample(0, 5, 100, (d) => absorberData(v.mat, d, v.bg).gross);
    const net = sample(0, 5, 100, (d) => absorberData(v.mat, d, v.bg).net);
    const body =
      fr.axes +
      fr.plot(
        line(fr.x(0), fr.y(v.bg), fr.x(5), fr.y(v.bg), "mute", "dash thin") +
          stroke(onFrame(fr, gross), "x") +
          stroke(onFrame(fr, net), "v") +
          dot(fr.x(v.d), fr.y(res.gross), 6, "e", "ring"),
      ) +
      text(452, 54, `d½ = ${fmt(res.half, 2)} cm`, "v", "end", "tick");
    return {
      label: `Absorption von Gammastrahlung in ${ABSORBER_MATERIALS[v.mat].name}: Bei ${fmt(v.d, 1)} Zentimetern zählt das Zählrohr ${fmt(res.gross, 0)} Impulse pro Minute einschließlich Nulleffekt; die Halbwertsdicke beträgt ${fmt(res.half, 2)} Zentimeter.`,
      height: 244,
      body,
      legend: [
        ["x", "Gemessene Zählrate (mit Nulleffekt)"],
        ["v", "Netto-Zählrate N₀ · e^(−μd)"],
        ["mute", "Nulleffekt"],
        ["e", "Eingestellte Dicke"],
      ],
    };
  },

  everyday: (v) => {
    const res = everydayRate(v.sample, v.abs);
    const s = EVERYDAY_SAMPLES[v.sample];
    const a = ABSORBERS[v.abs];
    const parts: Array<[Tone, string, number]> = [
      ["mute", "Nulleffekt", res.background],
      ["f", "α-Anteil", s.alpha * a.alpha],
      ["v", "β-Anteil", s.beta * a.beta],
      ["e", "γ-Anteil", s.gamma * a.gamma],
    ];
    let body = text(20, 30, `${s.name} · ${a.name}`, "ink", "start", "tick");
    let x = 20;
    parts.forEach(([tone, name, val], i) => {
      const w = val * 3.4;
      if (w > 0.5) body += rect(x, 50, w, 34, tone);
      body += text(20, 116 + i * 22, `${name}: ${fmt(val, 0)} 1/min`, tone, "start", "tick");
      x += w;
    });
    body += text(452, 196, `Zählrate gesamt: ${fmt(res.gross, 0)} 1/min`, "ink", "end", "tick");
    return {
      label: `Zählrate für ${s.name} mit ${a.name}: insgesamt ${fmt(res.gross, 0)} Impulse pro Minute, davon ${fmt(res.background, 0)} Nulleffekt.`,
      height: 210,
      body,
      legend: [
        ["mute", "Nulleffekt"],
        ["f", "α-Strahlung"],
        ["v", "β-Strahlung"],
        ["e", "γ-Strahlung"],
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
