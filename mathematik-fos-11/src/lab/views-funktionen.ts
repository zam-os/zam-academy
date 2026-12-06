/**
 * The lab drawings of Etappe 1 (lineare und quadratische Funktionen), one
 * per lesson, plus the pure model functions the lessons, their tasks and
 * the witnesses share. Every key of Stage1Kind needs a view.
 */
import { fmt, point, quadratic, round, vertexForm } from "../exercises/format";
import type { LabValues, Stage1Kind } from "../model/types";
import {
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
  r1,
  rect,
  text,
} from "./svg";

// ─── Gemeinsame Modellfunktionen ────────────────────────────────────────────

/** "=" wenn der Wert in der gezeigten Genauigkeit genau ist, sonst "≈". */
export function rel(value: number, digits = 2): string {
  return Math.abs(value - round(value, digits)) < 1e-9 ? "=" : "≈";
}

/** Die Nullstellen von y = ax² + bx + c, aufsteigend sortiert. */
export function quadraticRoots(a: number, b: number, c: number): number[] {
  if (a === 0) return b === 0 ? [] : [-c / b];
  const D = b * b - 4 * a * c;
  if (D < 0) return [];
  if (Math.abs(D) < 1e-12) return [-b / (2 * a)];
  const r = Math.sqrt(D);
  return [(-b - r) / (2 * a), (-b + r) / (2 * a)].sort((p, q) => p - q);
}

/** Der Scheitelpunkt von y = ax² + bx + c (a ≠ 0). */
export function vertexOf(a: number, b: number, c: number): { x: number; y: number } {
  return { x: -b / (2 * a), y: c - (b * b) / (4 * a) };
}

/** Öffnung und Form einer Parabel im Vergleich zur Normalparabel. */
export function shapeOf(a: number): string {
  if (a === 0) return "a = 0: keine Parabel, sondern eine Gerade";
  const opening = a > 0 ? "nach oben geöffnet" : "nach unten geöffnet";
  const size = Math.abs(a);
  const form =
    size > 1 ? "gestreckt (schmaler)" : size < 1 ? "gestaucht (breiter)" : "so weit wie die Normalparabel";
  return `${opening}, ${form}`;
}

/** Das Vorzeichen einer Zahl: "+", "−" oder "0". */
export function signOf(value: number): string {
  if (value > 1e-9) return "+";
  if (value < -1e-9) return "−";
  return "0";
}

/** Die Gerade durch zwei Punkte; null, wenn beide Punkte dieselbe x-Koordinate haben. */
export function lineOf(
  xA: number,
  yA: number,
  xB: number,
  yB: number,
): { m: number; t: number } | null {
  if (xA === xB) return null;
  const m = (yB - yA) / (xB - xA);
  return { m, t: yA - m * xA };
}

/** Die gemeinsamen Punkte von y = a(x − x_S)² + y_S und der Geraden y = mx + t. */
export function commonPoints(
  a: number,
  xs: number,
  ys: number,
  m: number,
  t: number,
): Array<{ x: number; y: number }> {
  const A = a;
  const B = -(2 * a * xs + m);
  const C = a * xs * xs + ys - t;
  return quadraticRoots(A, B, C).map((x) => ({ x, y: m * x + t }));
}

type Line = [string, string];

/** Die Größe, die infoBox() für ein Panel mit diesen Zeilen braucht. */
function panelSize(lines: Line[]): { w: number; h: number } {
  const shown = lines.filter(([content]) => content);
  const widthOf = ([content, cls]: Line) =>
    content.length * (cls.includes("big") ? 9.2 : cls.includes("small") ? 6.2 : 7.3);
  return { w: Math.max(0, ...shown.map(widthOf)) + 16, h: shown.length * 20 + 8 };
}

/**
 * Ein Info-Panel in der Ecke des Koordinatensystems, in der es die wenigsten
 * Kurvenpunkte verdeckt und keinen Griffpunkt.
 */
function placeInfo(
  plot: Plot,
  lines: Line[],
  avoid: Pt[],
  curves: Array<(x: number) => number>,
): string {
  const { w, h } = panelSize(lines);
  const { x: bx, y: by, w: bw, h: bh } = plot.box;
  const candidates = [
    { x: bx + 14, y: by + 22, anchor: "start" as const },
    { x: bx + bw - 14, y: by + 22, anchor: "end" as const },
    { x: bx + 14, y: by + bh - h + 11, anchor: "start" as const },
    { x: bx + bw - 14, y: by + bh - h + 11, anchor: "end" as const },
  ];
  const samples: Array<{ p: Pt; length: number }> = [];
  for (const f of curves) {
    let previous: Pt | null = null;
    for (let i = 0; i <= 200; i++) {
      const x = plot.xmin + ((plot.xmax - plot.xmin) * i) / 200;
      const y = f(x);
      if (!Number.isFinite(y) || y < plot.ymin || y > plot.ymax) {
        previous = null;
        continue;
      }
      const p = plot.P(x, y);
      samples.push({ p, length: previous ? Math.hypot(p.x - previous.x, p.y - previous.y) : 1 });
      previous = p;
    }
  }
  let best = candidates[0];
  let bestScore = Number.POSITIVE_INFINITY;
  for (const candidate of candidates) {
    const left = candidate.anchor === "start" ? candidate.x - 8 : candidate.x - w + 8;
    const top = candidate.y - 17;
    const inside = (p: Pt, pad: number) =>
      p.x >= left - pad && p.x <= left + w + pad && p.y >= top - pad && p.y <= top + h + pad;
    const covered = samples
      .filter((sample) => inside(sample.p, 2))
      .reduce((total, sample) => total + sample.length, 0);
    const score = covered + 400 * avoid.filter((p) => inside(p, 14)).length;
    if (score < bestScore) {
      bestScore = score;
      best = candidate;
    }
  }
  return infoBox(best.x, best.y, lines, best.anchor);
}

/** Der Graph einer Funktion, aber nur auf dem erlaubten Teil der Definitionsmenge. */
function restrictedGraph(
  plot: Plot,
  f: (x: number) => number,
  xMin: number,
  xMax: number,
  cls: string,
  samples = 220,
): string {
  let d = "";
  let pen = false;
  for (let i = 0; i <= samples; i++) {
    const x = plot.xmin + ((plot.xmax - plot.xmin) * i) / samples;
    if (x < xMin - 1e-9 || x > xMax + 1e-9) {
      pen = false;
      continue;
    }
    const y = f(x);
    if (!Number.isFinite(y)) {
      pen = false;
      continue;
    }
    d += `${pen ? "L" : "M"}${r1(plot.X(x))} ${r1(plot.Y(y))} `;
    pen = true;
  }
  return d ? `<path d="${d.trim()}" class="${cls}" />` : "";
}

// ─── f1: Zuordnung und Eindeutigkeit ───────────────────────────────────────

/** Die fünf Kurven, die die Testgerade treffen kann. */
export const RELATION_LABELS = ["Gerade", "Parabel", "Kreis", "Halbkreis", "Betragsfunktion"];

/** Der obere Teil der gewählten Kurve. */
export function relationUpper(form: number): (x: number) => number {
  if (form === 1) return (x) => x * x - 3;
  if (form === 3) return (x) => (9 - x * x >= 0 ? Math.sqrt(9 - x * x) : Number.NaN);
  if (form === 4) return (x) => Math.abs(x);
  return (x) => 0.5 * x;
}

/** Der untere Teil der gewählten Kurve (nur beim Kreis). */
export function relationLower(form: number): (x: number) => number {
  if (form === 2) return (x) => (9 - x * x >= 0 ? -Math.sqrt(9 - x * x) : Number.NaN);
  return () => Number.NaN;
}

/** Die Funktionswerte der gewählten Kurve an der Stelle x. */
export function relationValues(form: number, x: number): number[] {
  if (form === 0) return [0.5 * x];
  if (form === 1) return [x * x - 3];
  if (form === 4) return [Math.abs(x)];
  const r = 9 - x * x;
  if (r < 0) return [];
  if (form === 3) return [Math.sqrt(r)];
  return r < 1e-12 ? [0] : [Math.sqrt(r), -Math.sqrt(r)];
}

/** Wie viele Punkte trifft die senkrechte Testgerade die Kurve? */
export function relationHits(form: number, x: number, xMin: number, xMax: number): number {
  if (x < xMin - 1e-9 || x > xMax + 1e-9) return 0;
  return relationValues(form, x).length;
}

/** Die Werte der Zuordnung an der Stelle x, aber nur, wenn x zu 𝔻 gehört. */
export function relationHitsAndValues(
  form: number,
  x: number,
  xMin: number,
  xMax: number,
): number[] {
  if (x < xMin - 1e-9 || x > xMax + 1e-9) return [];
  return relationValues(form, x);
}

function mappingRender(values: LabValues): string {
  const form = values.form;
  const xMin = values.xMin;
  const xMax = values.xMax;
  const xTest = values.xTest;
  const plot = new Plot(-6, 6, -4, 4);
  const upper = relationUpper(form);
  const lower = relationLower(form);
  const ys = relationHitsAndValues(form, xTest, xMin, xMax);
  let out = open("Eine Testgerade läuft über eine Kurve und zeigt, wie viele Werte die Zuordnung liefert");
  out += plot.clip("clip-map") + plot.grid(1, 2);
  const left = plot.X(Math.max(xMin, plot.xmin));
  const right = plot.X(Math.min(xMax, plot.xmax));
  out += clipped(
    "clip-map",
    rect(left, plot.box.y, Math.max(0, right - left), plot.box.h, "lab-fill-only"),
  );
  out += clipped(
    "clip-map",
    restrictedGraph(plot, upper, xMin, xMax, "lab-curve") +
      restrictedGraph(plot, lower, xMin, xMax, "lab-curve-2"),
  );
  // Die Testgerade bei x = xTest.
  out += clipped(
    "clip-map",
    line(plot.X(xTest), plot.box.y, plot.X(xTest), plot.box.y + plot.box.h, "lab-side-b"),
  );
  ys.forEach((y, index) => {
    if (!plot.contains(xTest, y)) return;
    const p = plot.P(xTest, y);
    out += circle(p.x, p.y, 6, index === 0 ? "lab-point-a" : "lab-point-b");
  });
  out += text(plot.X(xTest) + 6, plot.box.y + 16, `x = ${fmt(xTest, 1)}`, "lab-text lab-text-b");
  const lines: Line[] = [
    [RELATION_LABELS[form] ?? "Kurve", "lab-text lab-text-big"],
    [
      ys.length === 1
        ? `genau ein Wert: f(${fmt(xTest, 1)}) = ${fmt(ys[0], 2)}`
        : ys.length === 0
          ? "kein Funktionswert an dieser Stelle"
          : `zwei Werte: ${fmt(ys[0], 2)} und ${fmt(ys[1], 2)}`,
      ys.length === 1 ? "lab-text lab-text-ok" : "lab-text lab-text-bad",
    ],
    [`𝔻 = [${fmt(xMin, 1)}; ${fmt(xMax, 1)}]`, "lab-text lab-text-muted"],
  ];
  out += placeInfo(plot, lines, [], [upper, lower]);
  out += close();
  return out;
}

// ─── f2: Lineare Funktionen ─────────────────────────────────────────────────

function lineParamsRender(values: LabValues): string {
  const xA = values.xA;
  const yA = values.yA;
  const xB = values.xB;
  const yB = values.yB;
  const plot = new Plot(-6, 6, -6, 6);
  const straight = lineOf(xA, yA, xB, yB);
  let out = open("Eine Gerade mit zwei ziehbaren Punkten: Steigung, Achsenabschnitt und Nullstelle");
  out += plot.clip("clip-line") + plot.grid(1, 2);
  if (straight) {
    const f = (x: number) => straight.m * x + straight.t;
    out += clipped("clip-line", plot.graph(f, "lab-curve"));
    // Das Steigungsdreieck von A nach B.
    const C = plot.P(xB, yA);
    const A = plot.P(xA, yA);
    const B = plot.P(xB, yB);
    out += line(A.x, A.y, C.x, C.y, "lab-side-a") + line(C.x, C.y, B.x, B.y, "lab-side-b");
    out += text((A.x + C.x) / 2, A.y + 16, `|Δx| = ${fmt(Math.abs(xB - xA), 1)}`, "lab-text-small", "middle");
    out += text(C.x + 10, (C.y + B.y) / 2, `|Δy| = ${fmt(Math.abs(yB - yA), 1)}`, "lab-text-small");
    const zero = straight.m === 0 ? null : -straight.t / straight.m;
    if (zero !== null && plot.contains(zero, 0)) {
      const z = plot.P(zero, 0);
      out += circle(z.x, z.y, 5, "lab-point-ok");
      out += text(z.x + 8, z.y - 8, "Nullstelle", "lab-text-small");
    }
  } else {
    out += clipped(
      "clip-line",
      line(plot.X(xA), plot.box.y, plot.X(xA), plot.box.y + plot.box.h, "lab-curve-2"),
    );
    out += text(plot.X(xA) + 8, plot.box.y + 40, "senkrecht: keine Gerade y = mx + t", "lab-text lab-text-bad");
  }
  const A = plot.P(xA, yA);
  const B = plot.P(xB, yB);
  const lines: Line[] = straight
    ? [
        [`y = ${fmt(straight.m, 2)}x ${straight.t >= 0 ? "+" : "−"} ${fmt(Math.abs(straight.t), 2)}`, "lab-text lab-text-big"],
        [`Steigung m = ${fmt(straight.m, 2)}`, "lab-text lab-text-ok"],
        [
          straight.m === 0
            ? "keine Nullstelle (m = 0)"
            : `Nullstelle x₀ = ${fmt(-straight.t / straight.m, 2)}`,
          "lab-text lab-text-muted",
        ],
      ]
    : [
        ["keine Gerade", "lab-text lab-text-bad"],
        ["beide Punkte haben dieselbe x-Koordinate", "lab-text lab-text-muted"],
      ];
  out += placeInfo(plot, lines, [A, B], straight ? [(x) => straight.m * x + straight.t] : []);
  out += handle("A", A.x, A.y, "Punkt A") + handle("B", B.x, B.y, "Punkt B");
  out += close();
  return out;
}

// ─── f3: Quadratische Funktionen ───────────────────────────────────────────

function parabolaFormsRender(values: LabValues): string {
  const a = values.a;
  const xs = values.xs;
  const ys = values.ys;
  const plot = new Plot(-6, 6, -6, 6);
  const f = (x: number) => a * (x - xs) ** 2 + ys;
  let out = open("Eine Parabel mit ziehbarem Scheitelpunkt und Formpunkt, die Normalparabel zum Vergleich");
  out += plot.clip("clip-quad") + plot.grid(1, 2);
  const axis = line(plot.X(xs), plot.box.y, plot.X(xs), plot.box.y + plot.box.h, "lab-dashed");
  out += clipped(
    "clip-quad",
    axis + plot.graph((x) => x * x, "lab-ghost") + plot.graph(f, a === 0 ? "lab-curve-2" : "lab-curve"),
  );
  const S = plot.P(xs, ys);
  const R = plot.P(xs + 1, ys);
  const A = plot.P(xs + 1, ys + a);
  out += line(S.x, S.y, R.x, R.y, "lab-thin") + line(R.x, R.y, A.x, A.y, "lab-side-b");
  out += text((S.x + R.x) / 2, S.y + 15, "1", "lab-text-small", "middle");
  out += text(A.x + 14, A.y + (a >= 0 ? -6 : 14), `a = ${fmt(a, 2)}`, "lab-text lab-text-b");
  out += text(S.x - 10, S.y + (a >= 0 ? 20 : -12), `S${point(xs, ys)}`, "lab-text lab-text-a", "end");
  const c = a * xs * xs + ys;
  if (a !== 0 && plot.contains(0, c)) {
    const C = plot.P(0, c);
    out += circle(C.x, C.y, 5, "lab-point-a");
    out += text(C.x + (xs < 0 ? 9 : -9), C.y - 7, `(0 | ${fmt(c, 2)})`, "lab-text-small", xs < 0 ? "start" : "end");
  }
  const lines: Line[] =
    a === 0
      ? [
          ["a = 0: keine Parabel", "lab-text lab-text-bad"],
          [`y = ${fmt(ys, 2)} ist eine Gerade`, "lab-text lab-text-muted"],
        ]
      : [
          [`y = ${vertexForm(a, xs, ys)}`, "lab-text lab-text-big"],
          [`= ${quadratic(a, -2 * a * xs, c)}`, "lab-text lab-text-muted"],
          [shapeOf(a), "lab-text lab-text-muted"],
        ];
  out += placeInfo(plot, lines, [S, A], [f, (x) => x * x]);
  out += handle("S", S.x, S.y, "Scheitelpunkt S");
  out += handle("P", A.x, A.y, "Formpunkt: 1 nach rechts, a nach oben", "lab-handle lab-handle-b");
  out += close();
  return out;
}

// ─── f4: Nullstellen ────────────────────────────────────────────────────────

function rootsRender(values: LabValues): string {
  const a = values.a;
  const b = values.b;
  const c = values.c;
  const plot = new Plot(-5, 5, -8, 8);
  const f = (x: number) => a * x * x + b * x + c;
  const roots = quadraticRoots(a, b, c);
  let out = open("Eine Parabel mit ihren Nullstellen und der Diskriminante");
  out += plot.clip("clip-roots") + plot.grid(1, 2);
  out += clipped("clip-roots", plot.graph(f, "lab-curve"));
  roots.forEach((x, index) => {
    if (!plot.contains(x, 0)) return;
    const p = plot.P(x, 0);
    out += circle(p.x, p.y, 6, "lab-point-ok");
    out += text(p.x, p.y - 12, index === 0 ? "x₁" : "x₂", "lab-text lab-text-ok", "middle");
  });
  if (plot.contains(0, c)) {
    const C = plot.P(0, c);
    out += circle(C.x, C.y, 5, "lab-point-a");
    out += text(C.x + 9, C.y + 4, `(0 | ${fmt(c, 2)})`, "lab-text-small");
  }
  const D = b * b - 4 * a * c;
  const lines: Line[] = [
    [`D = ${fmt(D, 2)}`, "lab-text lab-text-big"],
    [
      a === 0
        ? "a = 0: lineare Funktion"
        : D > 0
          ? "zwei Nullstellen"
          : D === 0
            ? "eine Nullstelle (doppelte)"
            : "keine Nullstelle",
      "lab-text lab-text-muted",
    ],
    [
      roots.length ? roots.map((x) => `x = ${fmt(x, 2)}`).join(", ") : "L = { }",
      "lab-text lab-text-ok",
    ],
  ];
  out += placeInfo(plot, lines, [], [f]);
  out += handle("c", plot.X(0), plot.Y(c), "Konstante c: y-Achsenabschnitt");
  out += close();
  return out;
}

// ─── f5: Vorzeichenverhalten ────────────────────────────────────────────────

function signChartRender(values: LabValues): string {
  const a = values.a;
  const xs = values.xs;
  const ys = values.ys;
  const ungleichung = values.ungleichung;
  const plot = new Plot(-6, 6, -4, 4, { x: 20, y: 14, w: 480, h: 236 });
  const f = (x: number) => a * (x - xs) ** 2 + ys;
  const roots = quadraticRoots(a, -2 * a * xs, a * xs * xs + ys);
  let out = open("Die Vorzeichentabelle einer Parabel mit ihren Nullstellen");
  out += plot.clip("clip-sign") + plot.grid(1, 2);
  out += clipped("clip-sign", plot.graph(f, "lab-curve"));
  roots.forEach((x, index) => {
    if (!plot.contains(x, 0)) return;
    const p = plot.P(x, 0);
    out += circle(p.x, p.y, 6, "lab-point-ok");
    out += text(p.x, p.y - 12, index === 0 ? "x₁" : "x₂", "lab-text lab-text-ok", "middle");
  });
  const S = plot.P(xs, ys);
  out += circle(S.x, S.y, 4, "lab-point-a");
  // Die Vorzeichentabelle unter dem Koordinatensystem.
  const intervals: string[] = [];
  const signs: string[] = [];
  if (roots.length === 2) {
    intervals.push("x &lt; x₁", "x₁", "x₁ &lt; x &lt; x₂", "x₂", "x &gt; x₂");
    signs.push(
      signOf(-Math.sign(a)),
      "0",
      signOf(Math.sign(a)),
      "0",
      signOf(-Math.sign(a)),
    );
  } else if (roots.length === 1) {
    intervals.push("x &lt; x₀", "x₀", "x &gt; x₀");
    signs.push(signOf(-Math.sign(a)), "0", signOf(Math.sign(a)));
  } else {
    intervals.push("ganzes 𝔻");
    signs.push(signOf(Math.sign(a)));
  }
  const top = plot.box.y + plot.box.h + 22;
  const colW = 480 / intervals.length;
  intervals.forEach((label, index) => {
    const left = 20 + index * colW;
    out += rect(left, top, colW, 44, "lab-cell");
    out += text(left + colW / 2, top + 17, label, "lab-text-small", "middle");
    out += text(left + colW / 2, top + 37, signs[index], `lab-text lab-text-${signs[index] === "+" ? "ok" : signs[index] === "0" ? "muted" : "bad"}`, "middle");
  });
  const lines: Line[] = [
    [`Ungleichung: ${["f(x) &gt; 0", "f(x) ≥ 0", "f(x) &lt; 0", "f(x) ≤ 0"][ungleichung] ?? "f(x) > 0"}`, "lab-text lab-text-big"],
    [roots.length ? roots.map((x) => `x = ${fmt(x, 2)}`).join(", ") : "keine Nullstelle", "lab-text lab-text-muted"],
    [loesungsmenge(a, xs, ys, ungleichung), "lab-text lab-text-ok"],
  ];
  out += placeInfo(plot, lines, [S], [f]);
  out += close();
  return out;
}

/** Die Lösungsmenge einer Ungleichung mit der Ungleichung als Nummer 0 bis 3. */
export function loesungsmenge(a: number, xs: number, ys: number, ungleichung: number): string {
  const roots = quadraticRoots(a, -2 * a * xs, a * xs * xs + ys);
  const strict = ungleichung === 0 || ungleichung === 2;
  const wantPositive = ungleichung === 0 || ungleichung === 1;
  const inside = wantPositive ? Math.sign(a) : -Math.sign(a);
  const parts: string[] = [];
  if (roots.length === 2) {
    const [x1, x2] = roots;
    if (inside > 0) {
      parts.push(strict ? `${fmt(x1, 2)} < x < ${fmt(x2, 2)}` : `${fmt(x1, 2)} ≤ x ≤ ${fmt(x2, 2)}`);
    } else {
      parts.push(strict ? `x < ${fmt(x1, 2)}` : `x ≤ ${fmt(x1, 2)}`);
      parts.push(strict ? `x > ${fmt(x2, 2)}` : `x ≥ ${fmt(x2, 2)}`);
    }
  } else if (roots.length === 1) {
    const [x0] = roots;
    if (inside > 0) {
      parts.push(strict ? `x ≠ ${fmt(x0, 2)}` : "alle x");
    } else {
      parts.push(strict ? `x < ${fmt(x0, 2)} oder x > ${fmt(x0, 2)}` : "alle x");
    }
  } else {
    parts.push(inside > 0 ? "alle x" : "kein x");
  }
  return `L = ${parts.join(" oder ")}`;
}

// ─── f6: Funktionsterm aufstellen ───────────────────────────────────────────

/** Die drei Möglichkeiten, einen Term aus Angaben zu gewinnen. */
export const TERM_MODES = ["Scheitel und Punkt", "zwei Nullstellen und Punkt", "Punkt und Steigung"];

export interface TermFit {
  a: number;
  b: number;
  c: number;
  vertex: { x: number; y: number };
  roots: number[];
}

/** Der Term, der zu den Angaben im Labor gehört; null, wenn die Angaben nicht reichen. */
export function fitTerm(values: LabValues): TermFit | null {
  const mode = values.mode;
  const xs = values.xs;
  const ys = values.ys;
  const x1 = values.x1;
  const y1 = values.y1;
  const m = values.m;
  if (mode === 0) {
    if (x1 === xs) return null;
    const a = (y1 - ys) / (x1 - xs) ** 2;
    return {
      a,
      b: -2 * a * xs,
      c: a * xs * xs + ys,
      vertex: { x: xs, y: ys },
      roots: quadraticRoots(a, -2 * a * xs, a * xs * xs + ys),
    };
  }
  if (mode === 1) {
    if (x1 === xs || x1 === ys) return null;
    const a = y1 / ((x1 - xs) * (x1 - ys));
    return {
      a,
      b: -a * (xs + ys),
      c: a * xs * ys,
      vertex: vertexOf(a, -a * (xs + ys), a * xs * ys),
      roots: [xs, ys].sort((p, q) => p - q),
    };
  }
  const b = m;
  const c = y1 - m * x1;
  return {
    a: 0,
    b,
    c,
    vertex: { x: m === 0 ? 0 : -c / m, y: 0 },
    roots: m === 0 ? [] : [-c / m],
  };
}

function termFitRender(values: LabValues): string {
  const mode = values.mode;
  const plot = new Plot(-6, 6, -6, 6);
  const fit = fitTerm(values);
  let out = open("Der Funktionsterm, der zu den Angaben im Labor gehört");
  out += plot.clip("clip-fit") + plot.grid(1, 2);
  const f = (x: number) => (fit ? fit.a * x * x + fit.b * x + fit.c : Number.NaN);
  if (fit) out += clipped("clip-fit", plot.graph(f, "lab-curve"));
  // Die gegebenen Punkte und der Scheitelpunkt.
  const P = plot.P(values.x1, values.y1);
  out += circle(P.x, P.y, 5, "lab-point-a");
  out += text(P.x + 9, P.y + 4, `P(${fmt(values.x1, 1)} | ${fmt(values.y1, 1)})`, "lab-text-small");
  if (mode === 0 && fit) {
    const S = plot.P(values.xs, values.ys);
    out += circle(S.x, S.y, 5, "lab-point-b");
    out += text(S.x - 9, S.y - 8, "S", "lab-text lab-text-b", "end");
  }
  if (mode === 1 && fit) {
    for (const x of fit.roots) {
      if (!plot.contains(x, 0)) continue;
      const R = plot.P(x, 0);
      out += circle(R.x, R.y, 5, "lab-point-ok");
    }
  }
  const lines: Line[] = fit
    ? [
        [`y = ${quadratic(fit.a, fit.b, fit.c)}`, "lab-text lab-text-big"],
        [
          mode === 2
            ? `Steigung m = ${fmt(fit.b, 2)}, t = ${fmt(fit.c, 2)}`
            : `y = ${vertexForm(fit.a, fit.vertex.x, fit.vertex.y)}`,
          "lab-text lab-text-muted",
        ],
        [TERM_MODES[mode] ?? "Angaben", "lab-text lab-text-muted"],
      ]
    : [
        ["Die Angaben reichen nicht", "lab-text lab-text-bad"],
        ["Punkt und Scheitel (oder Nullstelle) liegen übereinander", "lab-text lab-text-muted"],
      ];
  out += placeInfo(plot, lines, [P], fit ? [f] : []);
  out += handle("P", P.x, P.y, "Punkt P");
  if (mode === 0) {
    const S = plot.P(values.xs, values.ys);
    out += handle("S", S.x, S.y, "Scheitelpunkt S");
  }
  out += close();
  return out;
}

// ─── f7: Schnittpunkte und Parameter ────────────────────────────────────────

function intersectionsRender(values: LabValues): string {
  const a = values.a;
  const xs = values.xs;
  const ys = values.ys;
  const m = values.m;
  const t = values.t;
  const plot = new Plot(-6, 6, -8, 8);
  const parabola = (x: number) => a * (x - xs) ** 2 + ys;
  const straight = (x: number) => m * x + t;
  const points = commonPoints(a, xs, ys, m, t);
  let out = open("Eine Parabel und eine Gerade mit ihren gemeinsamen Punkten");
  out += plot.clip("clip-int") + plot.grid(1, 2);
  out += clipped(
    "clip-int",
    plot.graph(parabola, "lab-curve") + plot.graph(straight, "lab-curve-2"),
  );
  points.forEach((p, index) => {
    if (!plot.contains(p.x, p.y)) return;
    const q = plot.P(p.x, p.y);
    out += circle(q.x, q.y, 6, "lab-point-ok");
    out += text(q.x + 9, q.y - 8, index === 0 ? "P₁" : "P₂", "lab-text-small");
  });
  const lage = lagebeziehung(points.length);
  const lines: Line[] = [
    [`y = ${quadratic(a, -2 * a * xs, a * xs * xs + ys)}`, "lab-text lab-text-big"],
    [`y = ${fmt(m, 2)}x ${t >= 0 ? "+" : "−"} ${fmt(Math.abs(t), 2)}`, "lab-text lab-text-b"],
    [lage, "lab-text lab-text-muted"],
    [
      points.length
        ? points.map((p) => `(${fmt(p.x, 2)} | ${fmt(p.y, 2)})`).join(", ")
        : "kein gemeinsamer Punkt",
      "lab-text lab-text-ok",
    ],
  ];
  out += placeInfo(plot, lines, [], [parabola, straight]);
  out += handle("t", plot.X(0), plot.Y(t), "y-Achsenabschnitt t der Geraden");
  out += handle("S", plot.X(xs), plot.Y(ys), "Scheitelpunkt S der Parabel");
  out += close();
  return out;
}

/** Die Lagebeziehung zweier Graphen nach der Zahl der gemeinsamen Punkte. */
export function lagebeziehung(anzahl: number): string {
  if (anzahl === 0) return "kein gemeinsamer Punkt";
  if (anzahl === 1) return "ein gemeinsamer Punkt (berühren sich)";
  return "zwei gemeinsame Punkte (schneiden sich)";
}

// ─── f8: Sachkontext ────────────────────────────────────────────────────────

/** Die Höhe des Brückenbogens an der Stelle x (nur innerhalb der Spannweite). */
export function bogenhoehe(spanne: number, hoehe: number, x: number): number | null {
  if (x < 0 || x > spanne) return null;
  return (hoehe * 4 * x * (spanne - x)) / (spanne * spanne);
}

function contextModelRender(values: LabValues): string {
  const spanne = values.spanne;
  const hoehe = values.hoehe;
  const x = values.x;
  const plot = new Plot(0, 60, 0, 18, { x: 20, y: 14, w: 480, h: 250 });
  const f = (y: number) => bogenhoehe(spanne, hoehe, y);
  let out = open("Ein Brückenbogen: Spannweite, Bogenhöhe und die Höhe an der gewählten Stelle");
  out += plot.clip("clip-ctx") + plot.grid(10, 20, "x in m", "y in m");
  out += clipped("clip-ctx", restrictedGraph(plot, (v) => f(v) ?? Number.NaN, 0, spanne, "lab-curve"));
  out += line(plot.X(0), plot.Y(0), plot.X(60), plot.Y(0), "lab-side-b");
  const S = plot.P(spanne / 2, hoehe);
  out += circle(S.x, S.y, 5, "lab-point-ok");
  out += text(S.x, S.y - 12, "Scheitel", "lab-text-small", "middle");
  if (x >= 0 && x <= 60) {
    out += line(plot.X(x), plot.Y(0), plot.X(x), plot.Y(18), "lab-dashed");
  }
  const wert = bogenhoehe(spanne, hoehe, x);
  if (wert !== null) {
    const P = plot.P(x, wert);
    out += circle(P.x, P.y, 6, "lab-point-a");
    out += text(P.x + 10, P.y - 8, `${fmt(wert, 2)} m`, "lab-text lab-text-a");
  }
  const lines: Line[] = [
    [`Brücke: ${fmt(spanne, 0)} m lang`, "lab-text lab-text-big"],
    [`höchste Stelle: ${fmt(hoehe, 2)} m bei x = ${fmt(spanne / 2, 1)} m`, "lab-text lab-text-muted"],
    [
      wert === null
        ? `x = ${fmt(x, 0)} m: außerhalb der Brücke`
        : `x = ${fmt(x, 0)} m: Höhe ${fmt(wert, 2)} m`,
      wert === null ? "lab-text lab-text-bad" : "lab-text lab-text-ok",
    ],
  ];
  out += placeInfo(plot, lines, [S], [(v) => f(v) ?? Number.NaN]);
  out += handle("x", plot.X(x), plot.Y(0) + plot.box.h, "Stelle x auf der Brücke");
  out += close();
  return out;
}

// ─── Die Ansichten des Lernbereichs ─────────────────────────────────────────

export const FUNKTIONEN_VIEWS: Record<Stage1Kind, LabView> = {
  mapping: {
    render: mappingRender,
  },
  "line-params": {
    render: lineParamsRender,
    handles: {
      A: {
        x: "xA",
        y: "yA",
        drag: (p) => {
          const plot = new Plot(-6, 6, -6, 6);
          return { xA: plot.invX(p.x), yA: plot.invY(p.y) };
        },
      },
      B: {
        x: "xB",
        y: "yB",
        drag: (p) => {
          const plot = new Plot(-6, 6, -6, 6);
          return { xB: plot.invX(p.x), yB: plot.invY(p.y) };
        },
      },
    },
  },
  "parabola-forms": {
    render: parabolaFormsRender,
    handles: {
      S: {
        x: "xs",
        y: "ys",
        drag: (p) => {
          const plot = new Plot(-6, 6, -6, 6);
          return { xs: plot.invX(p.x), ys: plot.invY(p.y) };
        },
      },
      P: {
        y: "a",
        drag: (p, v) => {
          const plot = new Plot(-6, 6, -6, 6);
          return { a: plot.invY(p.y) - v.ys };
        },
      },
    },
  },
  roots: {
    render: rootsRender,
    handles: {
      c: {
        y: "c",
        drag: (p) => {
          const plot = new Plot(-5, 5, -8, 8);
          return { c: plot.invY(p.y) };
        },
      },
    },
  },
  "sign-chart": {
    render: signChartRender,
  },
  "term-fit": {
    render: termFitRender,
    handles: {
      P: {
        x: "x1",
        y: "y1",
        drag: (p) => {
          const plot = new Plot(-6, 6, -6, 6);
          return { x1: plot.invX(p.x), y1: plot.invY(p.y) };
        },
      },
      S: {
        x: "xs",
        y: "ys",
        drag: (p) => {
          const plot = new Plot(-6, 6, -6, 6);
          return { xs: plot.invX(p.x), ys: plot.invY(p.y) };
        },
      },
    },
  },
  intersections: {
    render: intersectionsRender,
    handles: {
      t: {
        y: "t",
        drag: (p) => {
          const plot = new Plot(-6, 6, -8, 8);
          return { t: plot.invY(p.y) };
        },
      },
      S: {
        x: "xs",
        y: "ys",
        drag: (p) => {
          const plot = new Plot(-6, 6, -8, 8);
          return { xs: plot.invX(p.x), ys: plot.invY(p.y) };
        },
      },
    },
  },
  "context-model": {
    render: contextModelRender,
    handles: {
      x: {
        x: "x",
        drag: (p) => {
          const plot = new Plot(0, 60, 0, 18, { x: 20, y: 14, w: 480, h: 250 });
          return { x: plot.invX(p.x) };
        },
      },
    },
  },
};
