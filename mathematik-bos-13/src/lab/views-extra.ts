import { fmt } from "../exercises/format";
import {
  arrow,
  circle,
  clipped,
  close,
  infoBox,
  type LabView,
  num,
  open,
  Plot,
  polygon,
  rect,
  text,
} from "./svg";
import { axes, point3, proj, segment3, type Vec } from "./views-geometry";

/** A number with at most one decimal and a decimal comma, for labels in a drawing. */
function label(value: number): string {
  const rounded = Math.round(value * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : String(rounded).replace(".", ",");
}

const add3 = (p: Vec, q: Vec): Vec => [p[0] + q[0], p[1] + q[1], p[2] + q[2]];

/** The urn with its balls, the counters of the simulation and the two bars. */
const URN: LabView = {
  render: (v, r) => {
    const red = Math.max(0, Math.round(v.red));
    const blue = Math.max(0, Math.round(v.blue));
    const total = Math.max(1, red + blue);
    const mode = Math.round(v.mode) === 1 ? "ohne Zurücklegen" : "mit Zurücklegen";
    let out = open("Urne mit roten und blauen Kugeln und den Ergebnissen der Ziehung");
    out += rect(28, 52, 184, 236, "lab-plot-bg", 'rx="18"');
    out += text(120, 42, `Urne: ${red} rot, ${blue} blau`, "lab-text", "middle");
    for (let i = 0; i < total; i++) {
      out += circle(72 + (i % 3) * 48, 92 + Math.floor(i / 3) * 44, 17, i < red ? "lab-ball-red" : "lab-ball-blue");
    }
    out += text(120, 312, mode, "lab-text-small", "middle");
    const draws = Math.max(0, Math.round(v.draws));
    const hits = Math.max(0, Math.round(v.hits));
    const misses = Math.max(0, Math.round(v.misses));
    out += text(240, 76, `Züge: ${draws}`, "lab-info-big");
    out += text(240, 100, `rot gezogen: ${hits}`, "lab-info");
    out += text(240, 120, `blau gezogen: ${misses}`, "lab-info");
    const bar = (y: number, name: string, value: number, cls: string): string => {
      const shown = Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
      const width = Math.max(2, shown * 200);
      return (
        text(240, y - 6, name, "lab-text-small") +
        rect(240, y, width, 16, cls) +
        text(240 + width + 8, y + 13, fmt(shown, 3), "lab-text-small")
      );
    };
    out += bar(162, "relative Häufigkeit rot", num(r, "relative"), "lab-bar-a");
    out += bar(206, "erwartete Quote rot", num(r, "expected"), "lab-bar-ok");
    out += text(240, 250, "gezogene Kugeln", "lab-text-small");
    for (let i = 0; i < Math.min(hits, 12); i++) out += circle(246 + i * 20, 268, 7, "lab-ball-red");
    for (let i = 0; i < Math.min(misses, 12); i++) out += circle(246 + i * 20, 290, 7, "lab-ball-blue");
    return out + close();
  },
};

/** Three vectors in the Schräbild with the parallelepiped they span. */
const BASIS: LabView = {
  render: (v, r) => {
    const p = new Plot(-5, 5, -5, 5);
    const a: Vec = [v.ax, v.ay, v.az];
    const b: Vec = [v.bx, v.by, v.bz];
    const c: Vec = [v.cx, v.cy, v.cz];
    const zero: Vec = [0, 0, 0];
    const corners: Vec[] = [zero, a, b, c, add3(a, b), add3(a, c), add3(b, c), add3(add3(a, b), c)];
    const edges: Array<[number, number]> = [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 4],
      [2, 4],
      [1, 5],
      [3, 5],
      [2, 6],
      [3, 6],
      [4, 7],
      [5, 7],
      [6, 7],
    ];
    let out = open("Drei Vektoren im Schräbild mit dem aufgespannten Spat");
    out += `<defs>${p.clip("basis-clip")}</defs>`;
    out += p.grid(1, 2, "x", "y");
    out += axes(p);
    let body = "";
    for (const [i, j] of edges) body += segment3(p, corners[i], corners[j], "lab-thin");
    out += clipped("basis-clip", body);
    const vectors: Array<[Vec, string, string]> = [
      [a, "lab-vector-a", "a→"],
      [b, "lab-vector-b", "b→"],
      [c, "lab-vector-c", "c→"],
    ];
    for (const [q3, cls, name] of vectors) {
      const from = proj(0, 0, 0);
      const to = proj(q3[0], q3[1], q3[2]);
      out += clipped("basis-clip", arrow(p.X(from.x), p.Y(from.y), p.X(to.x), p.Y(to.y), cls, 2.2));
      if (p.contains(to.x, to.y)) out += text(p.X(to.x) + 7, p.Y(to.y) - 6, name, "lab-text-label");
    }
    out += infoBox(
      500,
      30,
      [
        [`det: ${fmt(num(r, "det"), 2)}`, "lab-info-big"],
        [`Spatvolumen: ${fmt(num(r, "volume"), 2)}`, "lab-info"],
        [`unabhängig: ${typeof r.independent === "string" ? r.independent : ""}`, "lab-info"],
        [`aufgespannt: ${typeof r.span === "string" ? r.span : ""}`, "lab-info"],
      ],
      "end",
    );
    return out + close();
  },
};

/** A plane in intercept form with its axis intercepts and the trace in the xy-plane. */
const TRACES: LabView = {
  render: (v, r) => {
    const p = new Plot(-5, 5, -5, 5);
    const A: Vec = [v.a, 0, 0];
    const B: Vec = [0, v.b, 0];
    const C: Vec = [0, 0, v.c];
    let out = open("Ebene in Achsenabschnittsform mit Achsenschnittpunkten und Spurgerade");
    out += `<defs>${p.clip("traces-clip")}</defs>`;
    out += p.grid(1, 2, "x", "y");
    out += axes(p);
    const points = [A, B, C].map((q) => {
      const pr = proj(q[0], q[1], q[2]);
      return p.P(pr.x, pr.y);
    });
    out += clipped("traces-clip", polygon(points, "lab-area"));
    out += clipped("traces-clip", segment3(p, A, B, "lab-curve"));
    out += clipped("traces-clip", segment3(p, A, C, "lab-thin") + segment3(p, B, C, "lab-thin"));
    out += point3(p, A, "lab-point-a") + point3(p, B, "lab-point-b") + point3(p, C, "lab-point-ok");
    const labels: Array<[Vec, string]> = [
      [A, `A(${label(v.a)} | 0 | 0)`],
      [B, `B(0 | ${label(v.b)} | 0)`],
      [C, `C(0 | 0 | ${label(v.c)})`],
    ];
    for (const [q3, name] of labels) {
      const pr = proj(q3[0], q3[1], q3[2]);
      if (p.contains(pr.x, pr.y)) out += text(p.X(pr.x) + 8, p.Y(pr.y) - 8, name, "lab-text-label");
    }
    out += infoBox(
      500,
      30,
      [
        [`Volumen: ${fmt(num(r, "volume"), 2)}`, "lab-info-big"],
        [`Abstand: ${fmt(num(r, "distance"), 2)}`, "lab-info"],
        [`Spurgerade: ${typeof r.traceXY === "string" ? r.traceXY : ""}`, "lab-text-small"],
      ],
      "end",
    );
    return out + close();
  },
};

export const BOS13_EXTRA_VIEWS = {
  "urn-lab": URN,
  "basis-lab": BASIS,
  "traces-lab": TRACES,
} as const;
