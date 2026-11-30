import { fmt, frac, MINUS, point, quadratic, sqrtHtml, sum } from "../exercises/format";
import { fenceArea, gaussRows, throwStats } from "../lab/views-quadratisch";
import type { ExerciseGenerator, LabDefinition } from "../model/types";
import { Q, task } from "./builders";
import { choiceField, numberField } from "./helpers";
import { choice, range } from "./lab-params";
import type { LessonDraft } from "./make";
import { lineHyperbola, solveLinearSystem, solveQuadratic } from "./math";

const R = sqrtHtml;
const eq3 = (r: number[]) =>
  `${sum([
    [r[0], "x"],
    [r[1], "y"],
    [r[2], "z"],
  ])} = ${fmt(r[3], 0)}`;
const sameSet = (xs: number[], ys: number[]) =>
  xs.length === ys.length && xs.every((x, i) => Math.abs(x - ys[i]) < 1e-9);

// ─── Labore LB 2.2 ──────────────────────────────────────────────────────────

const gaussSolution = (v: Record<string, number>) => {
  const [, II, III] = gaussRows(v);
  if (II[0] !== 0 || III[0] !== 0 || III[1] !== 0 || III[2] === 0) return "noch keine Stufenform";
  const z = III[3] / III[2];
  const y = (II[3] - II[2] * z) / II[1];
  const x = 6 - y - z;
  return `x = ${fmt(x, 2)}, y = ${fmt(y, 2)}, z = ${fmt(z, 2)}`;
};

export const labGauss: LabDefinition = {
  kind: "gauss-steps",
  title: "Labor: Schritt für Schritt zur Stufenform",
  intro:
    "Das System I: x + y + z = 6, II: 2x + 3y + z = 11, III: 3x + y + 2z = 11 soll in Stufenform. Ziehe die Faktoren: Zuerst verschwindet x aus II und III, dann y aus der neuen dritten Zeile.",
  params: [
    range("k1", "Faktor k₁ für II − k₁ · I", -3, 3, 0, 1),
    range("k2", "Faktor k₂ für III − k₂ · I", -3, 3, 0, 1),
    range("k3", "Faktor k₃ für III′ − k₃ · II′", -3, 3, 0, 1),
  ],
  readouts: [
    { key: "sol", label: "Lösung", emphasis: true, compute: gaussSolution },
    { key: "x2", label: "x-Koeffizient in II′", digits: 0, compute: (v) => gaussRows(v)[1][0] },
  ],
  goals: [
    { id: "zwei", text: "Eliminiere x aus Gleichung II.", check: (v) => v.k1 === 2 },
    { id: "drei", text: "Eliminiere x aus Gleichung III.", check: (v) => v.k2 === 3 },
    { id: "stufe", text: "Erreiche die Stufenform: In der letzten Zeile steht nur noch z.", check: (v) => gaussSolution(v) !== "noch keine Stufenform" },
  ],
};

const p3 = (v: Record<string, number>) => ({
  a: (v.y1 - 2 * v.y2 + v.y3) / 8,
  b: (v.y3 - v.y1) / 4,
  c: v.y2,
});

export const labParabolaThreePoints: LabDefinition = {
  kind: "parabola-three-points",
  title: "Labor: Drei Punkte legen eine Parabel fest",
  intro:
    "Die drei Punkte liegen bei x = −2, x = 0 und x = 2. Ziehe sie nach oben oder unten. Das Labor löst jedes Mal das Gleichungssystem für a, b und c.",
  params: [
    range("y1", "y-Wert bei x = −2", -4, 6, 2, 1),
    range("y2", "y-Wert bei x = 0", -4, 6, 0, 1),
    range("y3", "y-Wert bei x = 2", -4, 6, 1, 1),
  ],
  readouts: [
    { key: "term", label: "Funktionsterm", emphasis: true, compute: (v) => `y = ${quadratic(p3(v).a, p3(v).b, p3(v).c, 3)}` },
    { key: "a", label: "a", digits: 3, compute: (v) => p3(v).a },
  ],
  goals: [
    { id: "untenachse", text: "Lege die Punkte so, dass die Parabel nach unten geöffnet ist und ihr Scheitel auf der y-Achse liegt.", check: (v) => p3(v).a < 0 && p3(v).b === 0 },
    { id: "gerade", text: "Lege die drei Punkte auf eine Gerade: Dann ist a = 0.", check: (v) => p3(v).a === 0 },
    { id: "ziel", text: "Erzeuge die Parabel y = x² − 1.", check: (v) => v.y1 === 3 && v.y2 === -1 && v.y3 === 3 },
  ],
};

export const labLineHyperbola: LabDefinition = {
  kind: "line-hyperbola",
  title: "Labor: Gerade und Hyperbel",
  intro:
    "Die Schnittstellen von g: y = mx + t und h: y = k/x lösen die Bruchgleichung mx + t = k/x. Ziehe die beiden Punkte der Geraden und beobachte, wann es zwei, einen oder keinen Schnittpunkt gibt.",
  params: [
    range("m", "Steigung m", -2, 2, 1, 0.5),
    range("t", "Achsenabschnitt t", -4, 4, 0, 1),
    choice("k", "Hyperbel k", 4, [-6, -4, -2, 2, 4, 6].map((k) => ({ value: k, label: `y = ${fmt(k, 0)}/x` }))),
  ],
  readouts: [
    { key: "n", label: "Anzahl Schnittpunkte", digits: 0, emphasis: true, compute: (v) => lineHyperbola(v.m, v.t, v.k).length },
    { key: "xs", label: "Schnittstellen", compute: (v) => lineHyperbola(v.m, v.t, v.k).map((x) => fmt(x, 2)).join("; ") || "keine" },
  ],
  goals: [
    { id: "beruehrt", text: "Erzeuge mit einer schrägen Geraden genau einen Schnittpunkt: Die Gerade berührt die Hyperbel.", check: (v) => v.m !== 0 && lineHyperbola(v.m, v.t, v.k).length === 1 },
    { id: "minus3zwei", text: "Erzeuge bei k = 6 die Schnittstellen x = −3 und x = 2.", check: (v) => v.k === 6 && sameSet(lineHyperbola(v.m, v.t, v.k), [-3, 2]) },
    { id: "keiner", text: "Finde eine schräge Gerade, die die Hyperbel nicht schneidet.", check: (v) => v.m !== 0 && lineHyperbola(v.m, v.t, v.k).length === 0 },
  ],
};

export const labFence: LabDefinition = {
  kind: "fence-optimum",
  title: "Labor: Das größte Gehege",
  intro:
    "Mit einem Zaun fester Länge soll ein rechteckiges Gehege möglichst groß werden. Ziehe den Punkt auf dem Graphen der Flächenfunktion A(x) und vergleiche freistehend und an einer Wand.",
  params: [
    choice("mode", "Lage", 0, [
      { value: 0, label: "freistehend (vier Seiten)" },
      { value: 1, label: "an einer Wand (drei Seiten)" },
    ]),
    range("L", "Zaunlänge", 20, 60, 40, 4, "m"),
    range("x", "Breite x", 1, 29, 4, 1, "m"),
  ],
  readouts: [
    { key: "A", label: "Flächeninhalt", unit: "m²", digits: 1, emphasis: true, compute: (v) => fenceArea(v).area },
    { key: "other", label: "andere Seite", unit: "m", digits: 1, compute: (v) => fenceArea(v).other },
  ],
  goals: [
    { id: "frei40", text: "Finde bei 40 m Zaun das größte freistehende Gehege.", check: (v) => v.mode === 0 && v.L === 40 && v.x === 10 },
    { id: "wand40", text: "Finde bei 40 m Zaun an einer Wand die Breite x mit dem größten Gehege.", check: (v) => v.mode === 1 && v.L === 40 && v.x === 10 },
    { id: "a96", text: "Erreiche freistehend einen Flächeninhalt von genau 96 m².", check: (v) => v.mode === 0 && fenceArea(v).area === 96 },
  ],
};

export const labThrow: LabDefinition = {
  kind: "throw-model",
  title: "Labor: Die Wurfparabel",
  intro:
    "Ein Ball fliegt auf der Bahn h(x) = ax² + bx + h₀. Ziehe den Abwurfpunkt nach oben oder unten, verändere a und b und lies Scheitel und Wurfweite ab.",
  params: [
    choice("a", "Faktor a", -0.1, [
      { value: -0.05, label: "a = −0,05" },
      { value: -0.1, label: "a = −0,1" },
      { value: -0.2, label: "a = −0,2" },
    ]),
    range("b", "Faktor b", 0.5, 2, 1.5, 0.25),
    range("h0", "Abwurfhöhe h₀", 0, 3, 1, 0.5, "m"),
  ],
  readouts: [
    { key: "top", label: "größte Höhe", unit: "m", digits: 2, emphasis: true, compute: (v) => throwStats(v).top },
    { key: "range", label: "Wurfweite", unit: "m", digits: 2, compute: (v) => throwStats(v).range },
  ],
  goals: [
    { id: "zwanzig", text: "Erreiche eine Wurfweite von mehr als 20 m.", check: (v) => throwStats(v).range > 20 },
    { id: "fuenf", text: "Bringe den höchsten Punkt auf genau 5 m Höhe.", check: (v) => Math.abs(throwStats(v).top - 5) < 1e-6 },
    { id: "zehn", text: "Lass den Ball vom Boden starten (h₀ = 0) und nach genau 10 m landen.", check: (v) => v.h0 === 0 && Math.abs(throwStats(v).range - 10) < 1e-6 },
  ],
};

// ─── Aufgaben LB 2.2 ────────────────────────────────────────────────────────

const MATRICES = [
  [[1, 1, 1], [2, -1, 1], [1, 2, -1]],
  [[1, 2, -1], [2, 1, 1], [3, -1, 2]],
  [[2, 1, 1], [1, -1, 2], [1, 3, -1]],
  [[1, -1, 2], [3, 1, -1], [2, 2, 1]],
];

const exLgsSolve: ExerciseGenerator = {
  id: "qa-lgs-loesen",
  make(rng, level) {
    const x = rng.int(-3, 4);
    const y = rng.int(-3, 4);
    const z = rng.int(-3, 4);
    if (level === 1) {
      const a = rng.int(-2, 2);
      const b = rng.int(-2, 2);
      const c = rng.int(-3, 3);
      const rows = [
        [1, a, b, x + a * y + b * z],
        [0, 1, c, y + c * z],
        [0, 0, 1, z],
      ];
      return task(
        1,
        `Löse das Gleichungssystem in Stufenform:<br>I: ${eq3(rows[0])}<br>II: ${eq3(rows[1])}<br>III: ${eq3(rows[2])}`,
        "",
        [numberField("x =", x, "", 0), numberField("y =", y, "", 0), numberField("z =", z, "", 0)],
        "Von unten nach oben einsetzen: z aus III, dann y aus II, dann x aus I.",
        `z = ${fmt(z, 0)}; in II: y = ${fmt(rows[1][3], 0)}${c === 0 ? "" : ` ${c > 0 ? MINUS : "+"} ${Math.abs(c)} · ${z < 0 ? `(${fmt(z, 0)})` : fmt(z, 0)}`} = ${fmt(y, 0)}.`,
        `In I eingesetzt: <strong>x = ${fmt(x, 0)}</strong>, <strong>y = ${fmt(y, 0)}</strong>, <strong>z = ${fmt(z, 0)}</strong>.`,
        { x, y, z },
      );
    }
    const M = rng.pick(MATRICES);
    const rows = M.map((r) => [...r, r[0] * x + r[1] * y + r[2] * z]);
    return task(
      2,
      "",
      `Löse das lineare Gleichungssystem systematisch mit dem Additionsverfahren:<br>I: ${eq3(rows[0])}<br>II: ${eq3(rows[1])}<br>III: ${eq3(rows[2])}`,
      [numberField("x =", x, "", 0), numberField("y =", y, "", 0), numberField("z =", z, "", 0)],
      "",
      "Eliminiere mit zwei Gleichungspaaren dieselbe Variable, löse das entstehende System mit zwei Unbekannten und setze rückwärts ein.",
      `Probe in allen drei Gleichungen: <strong>x = ${fmt(x, 0)}</strong>, <strong>y = ${fmt(y, 0)}</strong>, <strong>z = ${fmt(z, 0)}</strong>.`,
      { x, y, z },
      { feedbackHint: "Setze deine Lösung zur Probe in alle drei Gleichungen ein; stimmt eine nicht, liegt der Fehler meist in einem Vorzeichen." },
    );
  },
};

const COUNTS = [
  [[2, 3, 1], [1, 2, 3], [3, 1, 2]],
  [[1, 2, 2], [2, 1, 3], [3, 2, 1]],
];
const PRICES = [
  [10, 6, 4],
  [12, 8, 5],
  [9, 7, 3],
  [14, 10, 6],
];

const exLgsModel: ExerciseGenerator = {
  id: "qa-lgs-aufstellen",
  make(rng, level) {
    if (level === 1) {
      const x = rng.int(2, 15);
      const d = rng.int(2, 9);
      const S = 4 * x + d;
      return task(
        1,
        `Die Summe dreier Zahlen x, y und z ist ${S}. Die Zahl y ist um ${d} größer als x, und z ist doppelt so groß wie x. Stelle ein Gleichungssystem auf und bestimme die drei Zahlen.`,
        "",
        [numberField("x =", x, "", 0), numberField("y =", x + d, "", 0), numberField("z =", 2 * x, "", 0)],
        `I: x + y + z = ${S}, II: y = x + ${d}, III: z = 2x. Setze II und III in I ein.`,
        `x + (x + ${d}) + 2x = ${S} ⇒ 4x = ${S - d} ⇒ x = ${x}.`,
        `<strong>x = ${x}</strong>, <strong>y = ${x + d}</strong>, <strong>z = ${2 * x}</strong>.`,
        { x, d },
      );
    }
    const C = rng.pick(COUNTS);
    const [pa, py, pk] = rng.pick(PRICES);
    const totals = C.map((r) => r[0] * pa + r[1] * py + r[2] * pk);
    const sol = solveLinearSystem(C, totals)!;
    return task(
      2,
      "",
      `Ein Kletterpark verkauft Karten für Erwachsene, Jugendliche und Kinder. Gruppe A (${C[0][0]} Erwachsene, ${C[0][1]} Jugendliche, ${C[0][2]} Kinder) zahlt ${totals[0]} €, Gruppe B (${C[1][0]}, ${C[1][1]}, ${C[1][2]}) zahlt ${totals[1]} €, Gruppe C (${C[2][0]}, ${C[2][1]}, ${C[2][2]}) zahlt ${totals[2]} €. Stelle ein Gleichungssystem auf und bestimme die drei Preise.`,
      [numberField("Erwachsene", sol[0], "€", 0), numberField("Jugendliche", sol[1], "€", 0), numberField("Kinder", sol[2], "€", 0)],
      "",
      `Mit e, j, k für die Preise: I: ${C[0][0]}e + ${C[0][1]}j + ${C[0][2]}k = ${totals[0]}, II: ${C[1][0]}e + ${C[1][1]}j + ${C[1][2]}k = ${totals[1]}, III: ${C[2][0]}e + ${C[2][1]}j + ${C[2][2]}k = ${totals[2]}.`,
      `Lösung: <strong>${pa} €</strong> für Erwachsene, <strong>${py} €</strong> für Jugendliche, <strong>${pk} €</strong> für Kinder.`,
      { pa, py, pk },
    );
  },
};

const exParabolaPoints: ExerciseGenerator = {
  id: "qa-parabel-punkte",
  make(rng, level) {
    const a = rng.pick([-2, -1, 1, 2, 3]);
    const b = rng.int(-4, 4);
    const c = rng.int(-5, 5);
    const f = (x: number) => a * x * x + b * x + c;
    const xs = level === 1 ? [0, 1, -1] : rng.pick([[1, 2, 3], [-1, 1, 2], [-2, 1, 3]]);
    const pts = xs.map((x) => point(x, f(x), 0)).join(", ");
    return task(
      level,
      `Die Parabel y = ax² + bx + c geht durch die Punkte ${pts}. Bestimme a, b und c.`,
      `Bestimme die Gleichung der Parabel y = ax² + bx + c, die durch ${pts} verläuft. Stelle dazu ein lineares Gleichungssystem für a, b und c auf.`,
      [numberField("a =", a, "", 0), numberField("b =", b, "", 0), numberField("c =", c, "", 0)],
      `Der Punkt mit x = 0 liefert c direkt. Addiere und subtrahiere dann die beiden anderen Gleichungen.`,
      `Einsetzen: ${xs.map((x) => `${fmt(f(x), 0)} = a · ${fmt(x * x, 0)} + b · ${x < 0 ? `(${fmt(x, 0)})` : fmt(x, 0)} + c`).join("; ")}.`,
      `Lösung des Systems: <strong>y = ${quadratic(a, b, c)}</strong> (a = ${fmt(a, 0)}, b = ${fmt(b, 0)}, c = ${fmt(c, 0)}).`,
      { a, b, c },
    );
  },
};

const exParabolaContext: ExerciseGenerator = {
  id: "qa-parabel-sachkontext",
  make(rng, level) {
    if (level === 1) {
      const a = rng.pick([-2, -1, -0.5, 0.5, 1, 2]);
      const c = rng.int(-4, 5);
      const p = rng.int(1, 4);
      const q = a * p * p + c;
      return task(
        1,
        `Eine Parabel hat ihren Scheitel auf der y-Achse und geht durch (0 | ${fmt(c, 0)}) und (${p} | ${fmt(q, 1)}). Bestimme a und c in y = ax² + c.`,
        "",
        [numberField("a =", a, "", 2, { slips: [{ value: (q - c) / p, hint: "Bei x = p steht p² im Term, nicht p." }] }), numberField("c =", c, "", 0)],
        "Ohne x-Glied ist b = 0. Der Punkt auf der y-Achse liefert c, der zweite Punkt a.",
        `c = ${fmt(c, 0)}; ${fmt(q, 1)} = a · ${p * p} ${c >= 0 ? "+" : MINUS} ${Math.abs(c)}.`,
        `<strong>a = ${fmt(a, 2)}</strong>, <strong>c = ${fmt(c, 0)}</strong>.`,
        { a, c, p },
      );
    }
    const w = rng.pick([20, 30, 40, 50, 60]);
    const h = rng.pick([5, 6, 8, 10]);
    const e = rng.pick([2, 4, 5]);
    const a = -h / (w / 2) ** 2;
    const y = a * (w / 2 - e) ** 2 + h;
    return task(
      2,
      "",
      `Ein parabelförmiger Brückenbogen ist am Boden ${w} m breit und in der Mitte ${h} m hoch. Lege den Ursprung in die Mitte am Boden: y = ax² + ${h}. Bestimme a und die Höhe des Bogens ${e} m vom Rand entfernt.`,
      [numberField("a =", a, "", 4), numberField("Höhe", y, "m", 2)],
      "",
      `Die Nullstellen liegen bei ±${w / 2}: 0 = a · ${(w / 2) ** 2} + ${h} ⇒ a = ${fmt(a, 4)}.`,
      `${e} m vom Rand ist x = ${w / 2 - e}: y = ${fmt(a, 4)} · ${(w / 2 - e) ** 2} + ${h} ≈ <strong>${fmt(y, 2)} m</strong> (a = <strong>${fmt(a, 4)}</strong>).`,
      { w, h, e },
    );
  },
};

const nonZeroPair = (rng: { int: (a: number, b: number) => number }) => {
  const pool = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6];
  const r1 = pool[rng.int(0, pool.length - 1)];
  let r2 = pool[rng.int(0, pool.length - 1)];
  if (r2 === r1) r2 = r1 === 6 ? -2 : r1 + 1 === 0 ? 1 : r1 + 1;
  return [Math.min(r1, r2), Math.max(r1, r2)];
};

const exFractionEquation: ExerciseGenerator = {
  id: "qa-bruchgleichung",
  make(rng, level) {
    if (level === 1) {
      const [r1, r2] = nonZeroPair(rng);
      const q = r1 * r2;
      const s = r1 + r2;
      return task(
        1,
        `Löse die Bruchgleichung x ${q >= 0 ? "+" : MINUS} ${frac(Math.abs(q), "x")} = ${fmt(s, 0)} mit D = ℝ \\ {0}.`,
        "",
        [numberField("x₁ =", r1, "", 0), numberField("x₂ =", r2, "", 0)],
        "Multipliziere beide Seiten mit x (x ≠ 0) und löse die quadratische Gleichung.",
        `x² ${q >= 0 ? "+" : MINUS} ${Math.abs(q)} = ${fmt(s, 0)}x ⇒ ${quadratic(1, -s, q)} = 0.`,
        `<strong>x₁ = ${fmt(r1, 0)}</strong>, <strong>x₂ = ${fmt(r2, 0)}</strong>; beide liegen in D.`,
        { r1, r2 },
        { anyOrder: [0, 1] },
      );
    }
    const p = rng.int(2, 6);
    return task(
      2,
      "",
      `Löse ${frac("x²", `x ${MINUS} ${p}`)} = ${frac(p * p, `x ${MINUS} ${p}`)}. Achte auf die Definitionsmenge.`,
      [
        numberField("Lösung x =", -p, "", 0, { slips: [{ value: p, hint: `x = ${p} macht den Nenner 0 und gehört nicht zur Definitionsmenge.` }] }),
        choiceField(`Warum ist x = ${p} keine Lösung?`, [`Für x = ${p} ist der Nenner 0; ${p} liegt nicht in D = ℝ \\ {${p}}.`, `Weil ${p}² nicht gleich ${p * p} ist.`, "Weil nur negative Lösungen erlaubt sind."], 0),
      ],
      "",
      `D = ℝ \\ {${p}}. Mit (x ${MINUS} ${p}) multipliziert: x² = ${p * p} ⇒ x = ${MINUS}${p} oder x = ${p}.`,
      `${p} ist eine Scheinlösung; <strong>L = {${MINUS}${p}}</strong>.`,
      { p },
    );
  },
};

const exLineHyperbola: ExerciseGenerator = {
  id: "qa-gerade-hyperbel",
  make(rng, level) {
    if (level === 1) {
      const [r1, r2] = nonZeroPair(rng);
      const t = -(r1 + r2);
      const k = -r1 * r2;
      return task(
        1,
        `Berechne die x-Koordinaten der Schnittpunkte der Geraden g: y = x ${t >= 0 ? "+" : MINUS} ${Math.abs(t)} mit der Hyperbel h: y = ${frac(fmt(k, 0), "x")}.`,
        "",
        [numberField("x₁ =", r1, "", 0), numberField("x₂ =", r2, "", 0)],
        "Gleichsetzen, mit x multiplizieren und die quadratische Gleichung lösen.",
        `x ${t >= 0 ? "+" : MINUS} ${Math.abs(t)} = ${frac(fmt(k, 0), "x")} ⇒ ${quadratic(1, t, -k)} = 0.`,
        `<strong>x₁ = ${fmt(r1, 0)}</strong>, <strong>x₂ = ${fmt(r2, 0)}</strong>.`,
        { r1, r2 },
        { anyOrder: [0, 1] },
      );
    }
    const m = rng.pick([0.5, 1, 2]);
    const r1 = rng.int(1, 5);
    const r2 = -rng.int(1, 5);
    const t = -m * (r1 + r2);
    const k = -m * r1 * r2;
    const y = k / r1;
    return task(
      2,
      "",
      `Die Gerade g: y = ${fmt(m, 1)}x ${t >= 0 ? "+" : MINUS} ${fmt(Math.abs(t), 1)} schneidet die Hyperbel h: y = ${frac(fmt(k, 1), "x")} zweimal. Berechne die Koordinaten des Schnittpunkts im ersten Quadranten.`,
      [numberField("x =", r1, "", 2), numberField("y =", y, "", 2)],
      "",
      `${fmt(m, 1)}x ${t >= 0 ? "+" : MINUS} ${fmt(Math.abs(t), 1)} = ${frac(fmt(k, 1), "x")} ⇒ ${quadratic(m, t, -k, 1)} = 0 ⇒ x = ${fmt(r1, 0)} oder x = ${fmt(r2, 0)}.`,
      `Im ersten Quadranten: <strong>S${point(r1, y, 2)}</strong>.`,
      { m, r1, r2 },
    );
  },
};

const exFence: ExerciseGenerator = {
  id: "qa-extremwert-zaun",
  make(rng, level) {
    if (level === 1) {
      const U = rng.int(4, 20) * 4;
      return task(
        1,
        `Ein rechteckiges Beet soll mit ${U} m Zaun ringsum eingefasst werden. Bei welcher Seitenlänge ist der Flächeninhalt am größten, und wie groß ist er?`,
        "",
        [numberField("Seitenlänge x =", U / 4, "m", 1), numberField("größter Flächeninhalt", (U * U) / 16, "m²", 1)],
        `A(x) = x · (${U / 2} − x) = −x² + ${U / 2}x. Bestimme den Scheitel.`,
        `A(x) = −(x − ${fmt(U / 4, 1)})² + ${fmt((U * U) / 16, 1)}: Scheitel bei x = ${fmt(U / 4, 1)}.`,
        `Quadrat mit <strong>${fmt(U / 4, 1)} m</strong> Seitenlänge, <strong>${fmt((U * U) / 16, 1)} m²</strong>.`,
        { U },
      );
    }
    const L = rng.int(5, 20) * 4;
    return task(
      2,
      "",
      `Ein Bauer zäunt mit ${L} m Zaun eine rechteckige Weide an einer langen Mauer ein; an der Mauer braucht er keinen Zaun. Wie breit (senkrecht zur Mauer) muss die Weide sein, damit sie möglichst groß wird? Wie groß ist sie dann?`,
      [
        numberField("Breite x =", L / 4, "m", 1, { slips: [{ value: L / 6, hint: "Die Weide hat nur drei Zaunseiten: zwei Breiten und eine Länge L − 2x." }] }),
        numberField("größte Fläche", (L * L) / 8, "m²", 1),
      ],
      "",
      `A(x) = x · (${L} − 2x) = −2x² + ${L}x; Scheitel bei x = ${fmt(L / 4, 1)}.`,
      `Breite <strong>${fmt(L / 4, 1)} m</strong>, Länge ${fmt(L / 2, 1)} m, Fläche <strong>${fmt((L * L) / 8, 1)} m²</strong>.`,
      { L },
    );
  },
};

const REVENUE = [
  [8, 0.5, 300, 30],
  [10, 1, 200, 50],
  [12, 1, 160, 40],
  [6, 0.5, 400, 50],
  [9, 0.5, 240, 20],
];

const exRevenue: ExerciseGenerator = {
  id: "qa-extremwert-produkt",
  make(rng, level) {
    if (level === 1) {
      const s = rng.int(5, 20) * 2;
      return task(
        1,
        `Zwei Zahlen haben die Summe ${s}. Für welche erste Zahl wird ihr Produkt am größten? Wie groß ist das Produkt dann?`,
        "",
        [numberField("erste Zahl x =", s / 2, "", 0), numberField("größtes Produkt", (s * s) / 4, "", 0)],
        `P(x) = x · (${s} − x) = −x² + ${s}x. Der Scheitel liefert das Maximum.`,
        `P(x) = −(x − ${s / 2})² + ${(s * s) / 4}.`,
        `Bei <strong>x = ${s / 2}</strong> ist das Produkt mit <strong>${fmt((s * s) / 4, 0)}</strong> am größten.`,
        { s },
      );
    }
    const [p0, dp, q0, dq] = rng.pick(REVENUE);
    const n = (p0 * dq - dp * q0) / (2 * dp * dq);
    const price = p0 - dp * n;
    const E = price * (q0 + dq * n);
    return task(
      2,
      "",
      `Ein Kino verkauft bei einem Preis von ${fmt(p0, 2)} € pro Abend ${q0} Karten. Jede Preissenkung um ${fmt(dp, 2)} € bringt ${dq} Karten mehr. Bei welchem Preis ist der Erlös am größten, und wie hoch ist er?`,
      [numberField("Preis", price, "€", 2), numberField("größter Erlös", E, "€", 0)],
      "",
      `Mit n Preissenkungen: E(n) = (${fmt(p0, 2)} − ${fmt(dp, 2)}n) · (${q0} + ${dq}n); der Scheitel liegt bei n = ${fmt(n, 0)}.`,
      `Preis <strong>${fmt(price, 2)} €</strong>, Erlös <strong>${fmt(E, 0)} €</strong>.`,
      { p0, dp, q0, dq },
    );
  },
};

const exThrow: ExerciseGenerator = {
  id: "qa-wurf",
  make(rng, level) {
    const a = rng.pick([-0.05, -0.1, -0.2, -0.25, -0.5]);
    const xs = rng.int(2, 8) * (a === -0.5 ? 0.5 : 1);
    const b = -2 * a * xs;
    const c = rng.pick([1, 1.5, 2]);
    const top = c - (b * b) / (4 * a);
    if (level === 1) {
      return task(
        1,
        `Eine Kugel fliegt auf der Bahn h(x) = ${quadratic(a, b, c, 2)} (x und h in m). In welcher Entfernung erreicht sie ihre größte Höhe, und wie hoch ist diese?`,
        "",
        [numberField("Entfernung x =", xs, "m", 1), numberField("größte Höhe", top, "m", 2)],
        "x-Koordinate des Scheitels: x = −b/(2a); Höhe: h(x) einsetzen.",
        `x = −${fmt(b, 2)} : (2 · (${fmt(a, 2)})) = ${fmt(xs, 1)}.`,
        `h(${fmt(xs, 1)}) = <strong>${fmt(top, 2)} m</strong> bei <strong>x = ${fmt(xs, 1)} m</strong>.`,
        { a, xs, c },
      );
    }
    const zeros = solveQuadratic(a, b, c);
    const far = Math.max(...zeros);
    return task(
      2,
      "",
      `Beim Kugelstoßen beschreibt h(x) = ${quadratic(a, b, c, 2)} die Flugbahn (x und h in m). Wie weit fliegt die Kugel? Begründe, warum nur eine Lösung der Gleichung h(x) = 0 passt.`,
      [
        numberField("Weite ≈", far, "m", 2),
        choiceField("Begründung", ["Die negative Lösung läge hinter der Abwurfstelle und hat im Sachzusammenhang keine Bedeutung.", "Beide Lösungen müssen addiert werden.", "Die Kugel landet zweimal."], 0),
      ],
      "",
      `h(x) = 0 ⇒ x ≈ ${fmt(Math.min(...zeros), 2)} oder x ≈ ${fmt(far, 2)}.`,
      `Die Kugel fliegt etwa <strong>${fmt(far, 2)} m</strong>; die negative Lösung entfällt.`,
      { a, xs, c },
    );
  },
};

const BASKET = [
  [1.8, 3, 4.05, 5, 0],
  [1.85, 3.5, 4.3, 6, 0],
  [2, 4, 4, 7, 1],
  [2, 4, 3.6, 6, 2],
  [1.8, 3, 4.05, 5.5, 1],
];

const exModel: ExerciseGenerator = {
  id: "qa-modell-aufstellen",
  make(rng, level) {
    if (level === 1) {
      const p = rng.int(2, 5);
      const q = rng.int(2, 5);
      const a = -q / (p * p);
      return task(
        1,
        `Ein Wasserstrahl startet im Ursprung und erreicht seinen höchsten Punkt bei (${p} | ${q}) (Angaben in m). Stelle y = a · (x − ${p})² + ${q} auf: Bestimme a. Wie weit vom Start trifft der Strahl auf den Boden?`,
        "",
        [numberField("a =", a, "", 3), numberField("Weite", 2 * p, "m", 1)],
        "Setze den Startpunkt (0 | 0) ein. Wegen der Symmetrie landet der Strahl doppelt so weit vom Start wie der Scheitel.",
        `0 = a · ${p * p} + ${q} ⇒ a = ${MINUS}${q}/${p * p} ≈ ${fmt(a, 3)}.`,
        `<strong>a ≈ ${fmt(a, 3)}</strong>, Weite <strong>${2 * p} m</strong>.`,
        { p, q },
      );
    }
    const [h0, p, q, xk, verdict] = rng.pick(BASKET);
    const a = (h0 - q) / (p * p);
    const hk = a * (xk - p) ** 2 + q;
    const options = ["Ja, der Ball trifft den Korb.", "Nein, der Ball fliegt zu tief.", "Nein, der Ball fliegt zu hoch."];
    return task(
      2,
      "",
      `Ein Basketball verlässt die Hand bei (0 | ${fmt(h0, 2)}) und erreicht seinen höchsten Punkt bei (${fmt(p, 1)} | ${fmt(q, 2)}) (in m). Der Korbring liegt bei (${fmt(xk, 1)} | 3,05). Bestimme a in h(x) = a · (x − ${fmt(p, 1)})² + ${fmt(q, 2)} und entscheide, ob der Wurf trifft (Abweichung höchstens 5 cm).`,
      [
        numberField("a =", a, "", 4),
        numberField(`h(${fmt(xk, 1)}) =`, hk, "m", 2),
        choiceField("Ergebnis", [options[verdict], ...options.filter((_, i) => i !== verdict)], 0),
      ],
      "",
      `${fmt(h0, 2)} = a · ${fmt(p * p, 2)} + ${fmt(q, 2)} ⇒ a = ${fmt(a, 4)}.`,
      `h(${fmt(xk, 1)}) = ${fmt(a, 4)} · ${fmt((xk - p) ** 2, 2)} + ${fmt(q, 2)} ≈ <strong>${fmt(hk, 2)} m</strong>: <strong>${options[verdict]}</strong>`,
      { h0, p, q, xk },
    );
  },
};

// ─── Lektionen LB 2.2 ───────────────────────────────────────────────────────

export const STAGE_2B_DRAFTS: LessonDraft[] = [
  {
    id: "qa-1-lgs-drei",
    section: "2.2",
    title: "Gleichungssysteme mit drei Unbekannten",
    subtitle: "Systematisch zur Stufenform: ein Algorithmus mit festen Schritten",
    whyItMatters: "Drei Unbekannte brauchen drei Gleichungen. Mit einem festen Verfahren löst du jedes solche System, und genauso rechnen Computer.",
    explanationHtml: `<p>Ein lineares Gleichungssystem mit drei Unbekannten x, y, z löst du <strong>systematisch</strong> mit dem Additionsverfahren:</p>
<ol><li>Mit Gleichung I eliminierst du x aus II und aus III (Vielfache von I abziehen).</li><li>Mit der neuen Gleichung II′ eliminierst du y aus III′. Jetzt steht das System in <strong>Stufenform</strong>: III″ enthält nur noch z.</li><li>Rückwärts einsetzen: z, dann y, dann x.</li></ol>
<p>Die Schritte sind immer dieselben, unabhängig von den Zahlen: Das Verfahren ist ein <strong>Algorithmus</strong>.</p>
<div class="example"><strong>Beispiel:</strong> I: x + y + z = 6, II: 2x − y + z = 3, III: x + 2y − z = 2.<br>I + III: 2x + 3y = 8; II + III: 3x + y = 5.<br>Aus 3x + y = 5 folgt y = 5 − 3x; eingesetzt: 2x + 15 − 9x = 8 ⇒ x = 1.<br>Dann y = 2 und aus I: z = 3. Probe in II: 2 − 2 + 3 = 3 ✓.</div>
<div class="merke"><strong>Merke:</strong> Zwei Gleichungspaare, dieselbe Variable eliminieren, dann rückwärts einsetzen. Zum Schluss die Probe in allen drei Gleichungen.</div>`,
    formulas: [
      { name: "Stufenform", html: "I: ax + by + cz = d<br>II′: ey + fz = g<br>III″: hz = i", quantities: "von unten nach oben lösen" },
    ],
    quiz: Q(
      "Was ist das Ziel des ersten Schritts beim Lösen eines Systems mit drei Unbekannten?",
      "Aus zwei Gleichungspaaren dieselbe Variable eliminieren",
      "Alle drei Gleichungen addieren",
      "Eine der Variablen frei wählen",
      "Wird aus zwei Paaren dieselbe Variable eliminiert, bleibt ein System mit zwei Unbekannten, das du schon lösen kannst.",
    ),
    lab: labGauss,
    exercises: [exLgsSolve, exLgsModel],
    celebrationMessage: "Du löst Gleichungssysteme mit drei Unbekannten systematisch.",
  },
  {
    id: "qa-2-parabel-drei-punkte",
    section: "2.2",
    title: "Parabel durch drei Punkte",
    subtitle: "Die Koeffizienten a, b und c aus einem Gleichungssystem",
    whyItMatters: "Messpunkte einer Flugbahn oder eines Bogens liefern so die passende Funktionsgleichung.",
    explanationHtml: `<p>Eine Parabel y = ax² + bx + c ist durch <strong>drei Punkte</strong> mit verschiedenen x-Werten festgelegt. Jeder Punkt liefert, eingesetzt, eine lineare Gleichung für a, b und c.</p>
<p>Liegt ein Punkt auf der y-Achse, kennst du c sofort. Liegen zwei Punkte symmetrisch, zum Beispiel bei x = 1 und x = −1, liefert Addieren und Subtrahieren schnell a und b.</p>
<div class="example"><strong>Beispiel:</strong> Punkte (0 | 3), (1 | 0) und (3 | 0).<br>(0 | 3): c = 3.<br>(1 | 0): a + b + 3 = 0.<br>(3 | 0): 9a + 3b + 3 = 0.<br>Aus der zweiten Gleichung b = −a − 3, eingesetzt: 9a − 3a − 9 + 3 = 0 ⇒ a = 1, b = −4.<br>Ergebnis: y = x² − 4x + 3. Probe: f(3) = 9 − 12 + 3 = 0 ✓.</div>
<div class="merke"><strong>Merke:</strong> Drei Punkte einsetzen, drei Gleichungen für a, b, c lösen. Ein Punkt auf der y-Achse liefert c direkt.</div>`,
    formulas: [
      { name: "Punktprobe", html: "P(x₀ | y₀) auf der Parabel ⇔ y₀ = a · x₀² + b · x₀ + c", quantities: "eine Gleichung je Punkt" },
    ],
    quiz: Q(
      "Die Parabel y = ax² + bx + c geht durch P(0 | 5). Was folgt daraus?",
      "c = 5",
      "a = 5",
      "a + b + c = 5",
      "Für x = 0 fallen ax² und bx weg: 5 = c.",
    ),
    lab: labParabolaThreePoints,
    exercises: [exParabolaPoints, exParabolaContext],
    celebrationMessage: "Du bestimmst Parabelgleichungen aus drei Punkten.",
  },
  {
    id: "qa-3-bruchgleichungen",
    section: "2.2",
    title: "Bruchgleichungen und Schnittpunkte mit Hyperbeln",
    subtitle: "Bruchgleichungen auf quadratische Gleichungen zurückführen",
    whyItMatters: "Wo sich eine Gerade und eine Hyperbel schneiden, beantwortet zum Beispiel, wann zwei Tarife gleich teuer sind. Dafür löst du eine Bruchgleichung.",
    explanationHtml: `<p>Eine Bruchgleichung wie x + ${frac(6, "x")} = 5 multiplizierst du mit dem Hauptnenner. Zuvor legst du die <strong>Definitionsmenge</strong> fest, hier D = ℝ \\ {0}. Es entsteht eine quadratische Gleichung.</p>
<p>Am Ende prüfst du, ob die Lösungen in D liegen. Eine Lösung, die einen Nenner 0 macht, ist eine <strong>Scheinlösung</strong> und gehört nicht zur Lösungsmenge.</p>
<div class="example"><strong>Beispiel 1:</strong> x + ${frac(6, "x")} = 5 | · x ⇒ x² + 6 = 5x ⇒ x² − 5x + 6 = 0 ⇒ x₁ = 2, x₂ = 3. Beide liegen in D.<br><strong>Beispiel 2:</strong> Schnittpunkte von g: y = x + 1 und h: y = ${frac(6, "x")}.<br>x + 1 = ${frac(6, "x")} ⇒ x² + x − 6 = 0 ⇒ x = −3 oder x = 2.<br>Schnittpunkte (−3 | −2) und (2 | 3).</div>
<div class="merke"><strong>Merke:</strong> Erst D bestimmen, dann mit dem Hauptnenner multiplizieren, quadratische Gleichung lösen und die Lösungen mit D vergleichen.</div>`,
    formulas: [
      { name: "Gerade und Hyperbel", html: `mx + t = ${frac("k", "x")} ⇔ mx² + tx − k = 0`, quantities: "x ≠ 0" },
    ],
    quiz: Q(
      "Welcher Schritt führt x + 4/x = 5 auf eine quadratische Gleichung?",
      "Beide Seiten mit x multiplizieren (x ≠ 0)",
      "Auf beiden Seiten 4 subtrahieren",
      "Beide Seiten quadrieren",
      "Mit x multipliziert entsteht x² + 4 = 5x, also x² − 5x + 4 = 0 mit den Lösungen 1 und 4.",
    ),
    lab: labLineHyperbola,
    exercises: [exFractionEquation, exLineHyperbola],
    celebrationMessage: "Du löst Bruchgleichungen und berechnest Schnittpunkte mit Hyperbeln.",
  },
  {
    id: "qa-4-extremwert",
    section: "2.2",
    title: "Extremwertprobleme",
    subtitle: "Mit dem Scheitel das Beste herausholen",
    whyItMatters: "Optimierungsprobleme gibt es in der Wirtschaft, in der Statistik, in der Klimaforschung und im Versicherungswesen. Quadratische Funktionen lösen die einfachsten davon exakt.",
    explanationHtml: `<p>Bei einem <strong>Extremwertproblem</strong> soll eine Größe möglichst groß oder klein werden. Führt die Rechnung auf eine quadratische Funktion, liefert ihr Scheitel das Optimum.</p>
<ol><li><strong>Zielgröße</strong> benennen (zum Beispiel Flächeninhalt A).</li><li><strong>Nebenbedingung</strong> aufschreiben (zum Beispiel feste Zaunlänge) und eine Variable eliminieren.</li><li>Zielfunktion als quadratische Funktion aufstellen, sinnvolle Werte für x angeben.</li><li>Scheitel bestimmen und das Ergebnis im Sachzusammenhang <strong>prüfen</strong> und deuten.</li></ol>
<div class="example"><strong>Beispiel:</strong> Mit 40 m Zaun soll ein rechteckiges Gehege möglichst groß werden.<br>Seiten x und y mit 2x + 2y = 40, also y = 20 − x.<br>A(x) = x · (20 − x) = −x² + 20x = −(x − 10)² + 100 für 0 &lt; x &lt; 20.<br>Scheitel S(10 | 100): ein Quadrat mit 10 m Seitenlänge und 100 m² Fläche.</div>
<div class="merke"><strong>Merke:</strong> Zielgröße, Nebenbedingung, Zielfunktion, Scheitel, Kontrolle im Sachzusammenhang. Schreibe die Schritte nachvollziehbar auf.</div>`,
    formulas: [
      { name: "Gehege bei Umfang U", html: `A(x) = x · (${frac("U", 2)} − x)`, quantities: "größte Fläche bei x = U/4 (Quadrat)" },
    ],
    quiz: Q(
      "Ein Rechteck hat den Umfang 24 cm. Bei welchen Seitenlängen ist sein Flächeninhalt am größten?",
      "6 cm × 6 cm",
      "8 cm × 4 cm",
      "12 cm × 12 cm",
      "A(x) = x · (12 − x) hat den Scheitel bei x = 6: Das Quadrat mit 36 cm² ist am größten; 8 × 4 ergibt nur 32 cm², und 12 × 12 hätte den Umfang 48 cm.",
    ),
    lab: labFence,
    exercises: [exFence, exRevenue],
    celebrationMessage: "Du löst Extremwertprobleme mit quadratischen Funktionen.",
  },
  {
    id: "qa-5-modellieren",
    section: "2.2",
    title: "Modellieren mit quadratischen Funktionen",
    subtitle: "Wurfbahnen, Wasserstrahlen und Bögen beschreiben und Ergebnisse prüfen",
    whyItMatters: "Flugbahnen, Brückenbögen und Brunnenstrahlen sind näherungsweise Parabeln. Mit dem Modell berechnest du Höhen und Weiten, bevor jemand wirft oder baut.",
    explanationHtml: `<p>Beim <strong>Modellieren</strong> übersetzt du eine Situation in eine Funktion, rechnest im Modell und prüfst das Ergebnis in der Wirklichkeit.</p>
<ul><li><strong>Abwurfhöhe:</strong> h(0).</li><li><strong>Größte Höhe:</strong> Scheitel der Parabel.</li><li><strong>Weite:</strong> positive Nullstelle; eine negative Lösung hat im Sachzusammenhang keine Bedeutung.</li><li><strong>Aufstellen:</strong> Scheitel und ein weiterer Punkt oder drei Punkte bestimmen die Parabel.</li></ul>
<div class="example"><strong>Beispiel:</strong> h(x) = −0,1x² + x + 1,2 (in m).<br>Abwurfhöhe h(0) = 1,2 m.<br>Scheitel bei x = −1 : (2 · (−0,1)) = 5: h(5) = −2,5 + 5 + 1,2 = 3,7 m.<br>Weite: −0,1x² + x + 1,2 = 0 ⇔ x² − 10x − 12 = 0 ⇒ x = 5 ± ${R("37")}; sinnvoll ist nur x ≈ 11,08 m.</div>
<div class="merke"><strong>Merke:</strong> Jedes Rechenergebnis im Sachzusammenhang prüfen: Passt die Größenordnung? Ergibt das Vorzeichen Sinn?</div>`,
    formulas: [
      { name: "Wurfparabel", html: "h(x) = ax² + bx + h₀", quantities: "a &lt; 0, h₀ Abwurfhöhe" },
    ],
    quiz: Q(
      "Eine Wurfbahn h(x) = −0,2x² + 2x + 1 hat die Nullstellen x ≈ −0,48 und x ≈ 10,48. Wie weit fliegt der Ball?",
      "etwa 10,48 m",
      "etwa −0,48 m",
      "etwa 10,96 m (beide zusammen)",
      "Nur die positive Nullstelle liegt vor der Abwurfstelle; die negative Lösung hat im Sachzusammenhang keine Bedeutung.",
    ),
    lab: labThrow,
    exercises: [exThrow, exModel],
    celebrationMessage: "Du modellierst Bahnen und Bögen mit quadratischen Funktionen und prüfst deine Ergebnisse.",
  },
];

