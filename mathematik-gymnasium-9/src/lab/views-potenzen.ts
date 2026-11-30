import { fmt } from "../exercises/format";
import { power, powerEquation } from "../curriculum/math";
import { asFraction, expText, lawExponent, rootSign, sup } from "../curriculum/stage-5-potenzen";
import {
  circle,
  clipped,
  dashedLine,
  handle,
  infoBox,
  line,
  open,
  Plot,
  rect,
  text,
  type LabView,
} from "./svg";
import { rail, railHandle, title } from "./view-helpers";

/** Lab views for Stage 5: Potenzfunktionen und Erweiterung des Potenzbegriffs. */

const pgPlot = () => new Plot(-2.2, 2.2, -4, 4, { x: 20, y: 40, w: 300, h: 286 });

const powerGraphs: LabView = {
  render(v) {
    const plot = pgPlot();
    const f = (x: number) => v.a * power(x, v.n);
    const fx = f(v.x);
    let out = open("Graph einer Potenzfunktion");
    out += title(`f(x) = ${v.a === 1 ? "" : v.a === -1 ? "−" : `${fmt(v.a, 1)} · `}x${sup(v.n)}`);
    out += plot.grid(0.5, 1, "x", "y");
    out += clipped("pg-clip", plot.clip("pg-clip") + plot.graph((x) => x * x, "lab-ghost") + plot.graph(f, "lab-curve"));
    if (plot.contains(-v.x, f(-v.x))) out += circle(plot.X(-v.x), plot.Y(f(-v.x)), 4, "lab-point-b");
    out += dashedLine(plot.X(v.x), plot.Y(0), plot.X(v.x), plot.Y(Math.max(-4, Math.min(4, fx))));
    out += handle("p", plot.X(v.x), plot.contains(v.x, fx) ? plot.Y(fx) : plot.Y(0), "Prüfpunkt");
    out += infoBox(505, 80, [
      [`f(${fmt(v.x, 2)}) = ${fmt(fx, 3)}`, "lab-text-a"],
      [`f(${fmt(-v.x, 2)}) = ${fmt(f(-v.x), 3)}`, "lab-text-b"],
      [v.n % 2 === 0 ? "achsensymmetrisch" : "punktsymmetrisch", "lab-text-big"],
      [v.n % 2 === 0 ? "zur y-Achse" : "zum Ursprung", "lab-text-small"],
    ], "end");
    return out + "</svg>";
  },
  handles: { p: { x: "x", drag: (p) => ({ x: pgPlot().invX(p.x) }) } },
};

const peqPlot = () => new Plot(-3, 3, -10, 10, { x: 20, y: 40, w: 300, h: 286 });

const powerEquationView: LabView = {
  render(v) {
    const plot = peqPlot();
    const sols = powerEquation(v.n, v.c);
    let out = open("Gleichung x hoch n gleich c als Schnitt zweier Graphen");
    out += title(`x${sup(v.n)} = ${fmt(v.c, 0)}`);
    out += plot.grid(1, 2, "x", "y");
    out += clipped("peq-clip", plot.clip("peq-clip") + plot.graph((x) => power(x, v.n), "lab-curve") + plot.lineThrough(0, v.c, "lab-curve-2"));
    for (const s of sols) if (plot.contains(s, v.c)) out += circle(plot.X(s), plot.Y(v.c), 5, "lab-point-ok");
    out += handle("c", plot.X(-2.5), plot.Y(v.c), "Höhe c der Geraden");
    out += infoBox(505, 80, [
      [`${sols.length} Lösung${sols.length === 1 ? "" : "en"}`, "lab-text-big"],
      [sols.length ? `x = ${sols.map((s) => fmt(s, 3)).join("; ")}` : "L = { }", "lab-text-ok"],
      [v.n % 2 === 0 ? "n gerade" : "n ungerade", "lab-text-small"],
    ], "end");
    return out + "</svg>";
  },
  handles: { c: { y: "c", drag: (p) => ({ c: peqPlot().invY(p.y) }) } },
};

const rationalExponent: LabView = {
  render(v) {
    const value = v.a ** (v.m / v.n);
    const [p, q] = asFraction(v.m / v.n);
    let out = open("Potenz mit Bruchexponent und Wurzel");
    out += title(`${v.a}${expText(v.m, v.n)} mit m = ${fmt(v.m, 0)} und n = ${fmt(v.n, 0)}`);
    out += rect(30, 46, 460, 120, "lab-panel", 'rx="10"');
    out += text(50, 80, `${v.a} hoch ${fmt(v.m, 0)}/${fmt(v.n, 0)}${p !== v.m ? ` = ${v.a} hoch ${fmt(p, 0)}/${q}` : ""}`, "lab-text");
    out += text(50, 110, v.n === 1 ? `= ${v.a}${sup(v.m)}` : `= ${v.m < 0 ? "1 : " : ""}${rootSign(v.n)}(${v.a}${sup(Math.abs(v.m))}) = ${v.m < 0 ? "1 : " : ""}(${rootSign(v.n)}${v.a})${sup(Math.abs(v.m))}`, "lab-text-a");
    out += text(50, 146, `= ${fmt(value, 4)}`, "lab-text-big");
    out += rail("m", "Zähler m", v.m, -3, 3, 236);
    out += rail("n", "Nenner n", v.n, 1, 4, 300);
    return out + "</svg>";
  },
  handles: { m: railHandle("m", -3, 3), n: railHandle("n", 1, 4) },
};

const expAxis = { x0: 50, x1: 470, min: -2, max: 4, y: 130 };
const ex = (e: number) => expAxis.x0 + ((e - expAxis.min) / (expAxis.max - expAxis.min)) * (expAxis.x1 - expAxis.x0);

const powerLaws: LabView = {
  render(v) {
    const e = lawExponent(v);
    const [p, q] = asFraction(e);
    let out = open("Exponenten auf dem Zahlenstrahl");
    out += title(`Ergebnis: x${expText(p, q)} = ${fmt(v.x ** e, 4)} für x = ${fmt(v.x, 0)}`);
    out += line(expAxis.x0, expAxis.y, expAxis.x1, expAxis.y, "lab-axis");
    for (let t = expAxis.min; t <= expAxis.max; t++) {
      out += line(ex(t), expAxis.y - 5, ex(t), expAxis.y + 5, "lab-axis");
      out += text(ex(t), expAxis.y + 22, fmt(t, 0), "lab-text-tick", "middle");
    }
    const r = [-1, -0.5, -1 / 3, 0.25, 1 / 3, 0.5, 2 / 3, 1, 1.5, 2][v.r];
    const s = [-1, -0.5, -1 / 3, 0.25, 1 / 3, 0.5, 2 / 3, 1, 1.5, 2][v.s];
    out += circle(ex(r), expAxis.y, 6, "lab-point-a");
    out += text(ex(r), expAxis.y - 14, "r", "lab-text-a", "middle");
    out += circle(ex(s), expAxis.y - 34, 6, "lab-point-b");
    out += text(ex(s), expAxis.y - 48, "s", "lab-text-b", "middle");
    if (e >= expAxis.min && e <= expAxis.max) out += circle(ex(e), expAxis.y + 40, 7, "lab-point-ok");
    out += text(Math.max(60, Math.min(460, ex(e))), expAxis.y + 64, `${["r + s", "r − s", "r · s"][v.op]} = ${fmt(e, 3)}`, "lab-text-ok", "middle");
    out += rail("x", "Wert von x", v.x, 1, 64, 290);
    return out + "</svg>";
  },
  handles: { x: railHandle("x", 1, 64) },
};

export const VIEWS_POTENZEN: Record<string, LabView> = {
  "power-graphs": powerGraphs,
  "power-equation": powerEquationView,
  "rational-exponent": rationalExponent,
  "power-laws": powerLaws,
};
