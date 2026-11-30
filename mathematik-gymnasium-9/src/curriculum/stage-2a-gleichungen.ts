import {
  factorForm,
  fmt,
  frac,
  MINUS,
  paren,
  point,
  quadratic,
  sqrtHtml,
  vertexForm,
} from "../exercises/format";
import type { ExerciseGenerator, LabDefinition } from "../model/types";
import { Q, task } from "./builders";
import { choiceField, intField, numberField } from "./helpers";
import { choice, range } from "./lab-params";
import type { LessonDraft } from "./make";
import { discriminant, solveQuadratic, vertexFormZeros } from "./math";

const R = sqrtHtml;
/** a·(x + d)² + e in the curriculum's parameter form. */
const pform = (a: number, d: number, e: number) => vertexForm(a, -d, e);
const zerosText = (zs: number[]) =>
  zs.length === 0 ? "keine" : zs.map((z) => fmt(z, 2)).join(" und ");
const A_CHOICES = [
  { value: -2, label: "a = −2" },
  { value: -1, label: "a = −1" },
  { value: -0.5, label: "a = −0,5" },
  { value: 0.5, label: "a = 0,5" },
  { value: 1, label: "a = 1" },
  { value: 2, label: "a = 2" },
];
const sameSet = (xs: number[], ys: number[]) =>
  xs.length === ys.length && xs.every((x, i) => Math.abs(x - ys[i]) < 1e-9);

// ─── Labore LB 2.1 ──────────────────────────────────────────────────────────

export const labParabolaAde: LabDefinition = {
  kind: "parabola-ade",
  title: "Labor: Die Parameter a, d und e",
  intro:
    "Ziehe den Scheitel oder nutze die Regler. Beobachte: a bestimmt Öffnung und Form, d verschiebt nach links oder rechts, e nach oben oder unten. Die graue Kurve ist die Normalparabel.",
  params: [
    range("a", "Faktor a", -3, 3, 1, 0.5),
    range("d", "Parameter d", -4, 4, 0, 1),
    range("e", "Parameter e", -4, 4, 0, 1),
  ],
  readouts: [
    { key: "s", label: "Scheitel", emphasis: true, compute: (v) => `S${point(-v.d, v.e, 1)}` },
    { key: "form", label: "Form", compute: (v) => (v.a === 0 ? "keine Parabel (a = 0)" : `${v.a > 0 ? "nach oben" : "nach unten"} geöffnet, ${Math.abs(v.a) > 1 ? "schmaler" : Math.abs(v.a) < 1 ? "breiter" : "so weit wie die Normalparabel"}`) },
  ],
  goals: [
    { id: "scheitel", text: "Verschiebe den Scheitel nach S(2 | −3).", check: (v) => v.d === -2 && v.e === -3 },
    { id: "untenschmal", text: "Erzeuge eine nach unten geöffnete Parabel, die schmaler ist als die Normalparabel.", check: (v) => v.a < -1 },
    { id: "yachse", text: "Lege den Scheitel einer breiteren Parabel auf die y-Achse oberhalb der x-Achse.", check: (v) => v.d === 0 && v.e > 0 && v.a !== 0 && Math.abs(v.a) < 1 },
  ],
};

export const labParabolaZeros: LabDefinition = {
  kind: "parabola-zeros",
  title: "Labor: Nullstellen aus der Scheitelform",
  intro:
    "Ziehe den Scheitel. Liegt er unterhalb der x-Achse und ist die Parabel nach oben geöffnet, gibt es zwei Nullstellen; liegt er auf der x-Achse, genau eine.",
  params: [
    choice("a", "Faktor a", 1, A_CHOICES),
    range("d", "Parameter d", -4, 4, 0, 1),
    range("e", "Parameter e", -4, 4, 1, 1),
  ],
  readouts: [
    { key: "count", label: "Anzahl Nullstellen", digits: 0, emphasis: true, compute: (v) => vertexFormZeros(v.a, v.d, v.e).length },
    { key: "zeros", label: "Nullstellen", compute: (v) => zerosText(vertexFormZeros(v.a, v.d, v.e)) },
  ],
  goals: [
    { id: "doppelt3", text: "Stelle eine Parabel mit genau einer Nullstelle bei x = 3 ein.", check: (v) => v.d === -3 && v.e === 0 },
    { id: "untenzwei", text: "Erzeuge zwei Nullstellen mit einer nach unten geöffneten Parabel.", check: (v) => v.a < 0 && vertexFormZeros(v.a, v.d, v.e).length === 2 },
    { id: "minus1drei", text: "Erzeuge die Nullstellen −1 und 3.", check: (v) => sameSet(vertexFormZeros(v.a, v.d, v.e), [-1, 3]) },
  ],
};

export const labCompletingSquare: LabDefinition = {
  kind: "completing-square",
  title: "Labor: Quadratische Ergänzung",
  intro:
    "Die Parabel y = x² + bx + c hat ihren Scheitel bei x = −b/2. Ziehe den Scheitel und lies die quadratische Ergänzung (b/2)² und die Scheitelform ab.",
  params: [
    range("b", "Koeffizient b", -8, 8, 2, 2),
    range("c", "Konstante c", -6, 6, -3, 1),
  ],
  readouts: [
    { key: "erg", label: "Ergänzung (b/2)²", digits: 0, compute: (v) => (v.b / 2) ** 2 },
    { key: "form", label: "Scheitelform", emphasis: true, compute: (v) => `y = ${vertexForm(1, -v.b / 2, v.c - (v.b / 2) ** 2)}` },
  ],
  goals: [
    { id: "sechs", text: "Stelle y = x² − 6x + 5 ein und lies den Scheitel ab.", check: (v) => v.b === -6 && v.c === 5 },
    { id: "achse", text: "Lege den Scheitel mit b ≠ 0 genau auf die x-Achse.", check: (v) => v.b !== 0 && v.c === (v.b / 2) ** 2 },
    { id: "minuszwei", text: "Erzeuge den Scheitel S(−2 | 1).", check: (v) => v.b === 4 && v.c === 5 },
  ],
};

const propF = (v: Record<string, number>, x: number) => v.a * (x - v.xs) ** 2 + v.ys;

export const labParabolaProperties: LabDefinition = {
  kind: "parabola-properties",
  title: "Labor: Eigenschaften ablesen",
  intro:
    "Ziehe den Scheitel und den Prüfpunkt auf der Parabel. Das Labor zeigt Wertemenge, Monotonie und das Vorzeichen des Funktionswerts an der Prüfstelle.",
  params: [
    choice("a", "Faktor a", 1, A_CHOICES),
    range("xs", "Scheitel xₛ", -3, 3, 0, 1),
    range("ys", "Scheitel yₛ", -4, 4, 1, 1),
    range("x", "Prüfstelle x", -5, 5, 2, 0.5),
  ],
  readouts: [
    { key: "fx", label: "f(x)", digits: 2, emphasis: true, compute: (v) => propF(v, v.x) },
    { key: "w", label: "Wertemenge", compute: (v) => (v.a > 0 ? `[${fmt(v.ys, 0)}; ∞[` : `]−∞; ${fmt(v.ys, 0)}]`) },
    { key: "mono", label: "an der Prüfstelle", compute: (v) => (v.x === v.xs ? "Scheitelstelle" : (v.x > v.xs) === v.a > 0 ? "steigend" : "fallend") },
  ],
  goals: [
    { id: "negativ", text: "Finde bei einer nach oben geöffneten Parabel eine Stelle mit negativem Funktionswert.", check: (v) => v.a > 0 && propF(v, v.x) < 0 },
    { id: "wertemenge", text: "Stelle eine Parabel mit der Wertemenge W = ]−∞; 2] ein.", check: (v) => v.a < 0 && v.ys === 2 },
    { id: "yachse3", text: "Setze den Prüfpunkt auf den Schnittpunkt mit der y-Achse, während dieser bei (0 | 3) liegt.", check: (v) => v.x === 0 && Math.abs(propF(v, 0) - 3) < 1e-9 },
  ],
};

export const labDiscriminant: LabDefinition = {
  kind: "discriminant",
  title: "Labor: Diskriminante und Lösungen",
  intro:
    "Für ax² + bx + c = 0 entscheidet D = b² − 4ac über die Anzahl der Lösungen. Ziehe den Schnittpunkt mit der y-Achse und verändere a und b.",
  params: [
    choice("a", "Faktor a", 1, A_CHOICES),
    range("b", "Koeffizient b", -6, 6, 0, 1),
    range("c", "Konstante c", -6, 6, -4, 1),
  ],
  readouts: [
    { key: "D", label: "Diskriminante D", digits: 2, emphasis: true, compute: (v) => discriminant(v.a, v.b, v.c) },
    { key: "sol", label: "Lösungen", compute: (v) => zerosText(solveQuadratic(v.a, v.b, v.c)) },
  ],
  goals: [
    { id: "dnull", text: "Erzeuge D = 0 mit b ≠ 0.", check: (v) => v.b !== 0 && Math.abs(discriminant(v.a, v.b, v.c)) < 1e-9 },
    { id: "keine", text: "Erzeuge eine Gleichung ohne Lösung, bei der c negativ ist.", check: (v) => v.c < 0 && discriminant(v.a, v.b, v.c) < 0 },
    { id: "einsdrei", text: "Stelle eine Gleichung mit den Lösungen 1 und 3 ein.", check: (v) => sameSet(solveQuadratic(v.a, v.b, v.c), [1, 3]) },
  ],
};

const methodSolutions = (v: Record<string, number>): number[] => {
  if (v.mode === 0) return v.k < 0 ? [] : v.k === 0 ? [0] : [-Math.sqrt(v.k), Math.sqrt(v.k)];
  return v.m === 0 ? [0] : [Math.min(0, v.m), Math.max(0, v.m)];
};

export const labSolutionMethods: LabDefinition = {
  kind: "solution-methods",
  title: "Labor: Lösungen in der Skizze",
  intro:
    "Eine Gleichung x² = k löst du durch Wurzelziehen, x² = m · x durch Ausklammern. In der Skizze sind die Lösungen die x-Werte der Schnittpunkte von Parabel und Gerade.",
  params: [
    choice("mode", "Gleichung", 0, [
      { value: 0, label: "x² = k (Wurzelziehen)" },
      { value: 1, label: "x² = m · x (Ausklammern)" },
    ]),
    range("k", "rechte Seite k", -4, 9, 4, 1),
    range("m", "Faktor m", -4, 4, 1, 1),
  ],
  readouts: [
    { key: "n", label: "Anzahl Lösungen", digits: 0, emphasis: true, compute: (v) => methodSolutions(v).length },
    { key: "sol", label: "Lösungen", compute: (v) => zerosText(methodSolutions(v)) },
  ],
  goals: [
    { id: "eine", text: "x² = k: Erzeuge genau eine Lösung.", check: (v) => v.mode === 0 && v.k === 0 },
    { id: "plusminus3", text: "x² = k: Wähle k so, dass die Lösungen −3 und 3 sind.", check: (v) => v.mode === 0 && v.k === 9 },
    { id: "nullminus2", text: "x² = m · x: Erzeuge die Lösungen 0 und −2.", check: (v) => v.mode === 1 && v.m === -2 },
  ],
};

const formsOf = (v: Record<string, number>) => {
  const b = -v.a * (v.x1 + v.x2);
  const c = v.a * v.x1 * v.x2;
  const xs = (v.x1 + v.x2) / 2;
  return { b, c, xs, ys: v.a * (xs - v.x1) * (xs - v.x2) };
};

export const labThreeForms: LabDefinition = {
  kind: "three-forms",
  title: "Labor: Drei Darstellungsformen",
  intro:
    "Ziehe die beiden Nullstellen. Das Labor zeigt dieselbe Funktion in Nullstellenform, Scheitelpunktform und allgemeiner Form. Jede Form verrät etwas anderes auf einen Blick.",
  params: [
    choice("a", "Faktor a", 1, A_CHOICES),
    range("x1", "Nullstelle x₁", -4, 4, 1, 1),
    range("x2", "Nullstelle x₂", -4, 4, 3, 1),
  ],
  readouts: [
    { key: "general", label: "allgemeine Form", emphasis: true, compute: (v) => `y = ${quadratic(v.a, formsOf(v).b, formsOf(v).c)}` },
    { key: "vertex", label: "Scheitelpunktform", compute: (v) => `y = ${vertexForm(v.a, formsOf(v).xs, formsOf(v).ys)}` },
    { key: "c", label: "y-Achsenabschnitt", digits: 2, compute: (v) => formsOf(v).c },
  ],
  goals: [
    { id: "symmetrisch", text: "Lege zwei verschiedene Nullstellen so, dass der Scheitel auf der y-Achse liegt.", check: (v) => v.x1 !== v.x2 && v.x1 === -v.x2 },
    { id: "cminus6", text: "Erzeuge den y-Achsenabschnitt c = −6.", check: (v) => Math.abs(formsOf(v).c + 6) < 1e-9 },
    { id: "zielterm", text: "Stelle die Funktion f(x) = −x² + 2x + 3 ein.", check: (v) => v.a === -1 && Math.min(v.x1, v.x2) === -1 && Math.max(v.x1, v.x2) === 3 },
  ],
};

// ─── Aufgaben LB 2.1 ────────────────────────────────────────────────────────

const exVertexRead: ExerciseGenerator = {
  id: "qf-scheitel-ablesen",
  make(rng, level) {
    const a = rng.pick([-3, -2, -1, -0.5, 0.5, 2, 3]);
    const d = rng.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
    const e = rng.int(-6, 6);
    if (level === 1) {
      return task(
        1,
        `Gib die Koordinaten des Scheitels der Parabel y = ${pform(a, d, e)} an.`,
        "",
        [
          numberField("x<sub>S</sub> =", -d, "", 0, { slips: [{ value: d, hint: "Bei (x + d)² liegt der Scheitel bei x = −d: Das Vorzeichen dreht sich um." }] }),
          numberField("y<sub>S</sub> =", e, "", 0),
        ],
        "y = a · (x + d)² + e hat den Scheitel S(−d | e).",
        `Hier ist ${d > 0 ? `(x + ${d})` : `(x ${MINUS} ${-d})`}², also x<sub>S</sub> = ${fmt(-d, 0)}; der Summand am Ende ist e = ${fmt(e, 0)}.`,
        `S<strong>${point(-d, e, 0)}</strong>.`,
        { a, d, e },
      );
    }
    const right = -d;
    return task(
      2,
      "",
      `Die Normalparabel wird mit dem Faktor ${fmt(a, 1)} gestreckt bzw. gespiegelt, dann um ${fmt(Math.abs(right), 0)} nach ${right > 0 ? "rechts" : "links"} und um ${fmt(Math.abs(e), 0)} nach ${e >= 0 ? "oben" : "unten"} verschoben. Bestimme d und e in y = a · (x + d)² + e.`,
      [
        numberField("d =", d, "", 0, { slips: [{ value: -d, hint: "Eine Verschiebung nach rechts um p bedeutet (x − p)², also d = −p." }] }),
        numberField("e =", e, "", 0),
      ],
      "",
      `Verschiebung um ${fmt(right, 0)} in x-Richtung: (x ${right > 0 ? MINUS : "+"} ${fmt(Math.abs(right), 0)})², also d = ${fmt(d, 0)}.`,
      `<strong>d = ${fmt(d, 0)}</strong>, <strong>e = ${fmt(e, 0)}</strong>; Gleichung y = ${pform(a, d, e)}.`,
      { a, d, e },
    );
  },
};

const exParameterMeaning: ExerciseGenerator = {
  id: "qf-parameter-deuten",
  make(rng, level) {
    if (level === 1) {
      const cases: Array<[string, string, string, string]> = [
        ["Der Faktor a wird von 1 auf −2 geändert.", "Die Parabel ist danach nach unten geöffnet und schmaler.", "Die Parabel wird nach unten verschoben.", "Die Parabel wird breiter und bleibt nach oben geöffnet."],
        ["Der Parameter d wird von 0 auf 3 erhöht.", "Die Parabel wird um 3 nach links verschoben.", "Die Parabel wird um 3 nach rechts verschoben.", "Die Parabel wird um 3 nach oben verschoben."],
        ["Der Parameter e wird von 0 auf −4 geändert.", "Die Parabel wird um 4 nach unten verschoben.", "Die Parabel wird um 4 nach links verschoben.", "Die Parabel wird nach unten geöffnet."],
        ["Der Faktor a wird von 2 auf 0,5 geändert.", "Die Parabel wird breiter, die Öffnung bleibt nach oben.", "Die Parabel wird schmaler.", "Die Parabel wird um 1,5 nach unten verschoben."],
      ];
      const [change, ok, w1, w2] = rng.pick(cases);
      return task(
        1,
        `In y = a · (x + d)² + e gilt: ${change} Wie verändert sich der Graph?`,
        "",
        [choiceField("Auswirkung", [ok, w1, w2], 0)],
        "a: Öffnung und Form; d: Verschiebung um −d in x-Richtung; e: Verschiebung um e in y-Richtung.",
        "Nur der genannte Parameter ändert sich, die anderen Eigenschaften bleiben.",
        `<strong>${ok}</strong>`,
        {},
      );
    }
    const a = rng.pick([-0.5, -0.25]);
    const xs = rng.int(1, 4);
    const ys = rng.int(1, 5);
    const ok = `y = ${pform(a, -xs, ys)}`;
    return task(
      2,
      "",
      `Ein Graph ist eine nach unten geöffnete Parabel, breiter als die Normalparabel, mit dem Scheitel S${point(xs, ys, 0)}. Welche Gleichung passt?`,
      [choiceField("Gleichung", [ok, `y = ${pform(a, xs, ys)}`, `y = ${pform(-2, -xs, ys)}`], 0)],
      "",
      `Nach unten und breiter: −1 < a < 0. Scheitel bei x = ${xs}: (x ${MINUS} ${xs})², also d = ${MINUS}${xs}.`,
      `Passend ist <strong>${ok}</strong>.`,
      { a, xs, ys },
    );
  },
};

const exZeroCount: ExerciseGenerator = {
  id: "qf-nullstellen-anzahl",
  make(rng, level) {
    if (level === 1) {
      const a = rng.pick([-2, -1, 1, 2, 3]);
      const d = rng.int(-4, 4);
      const e = rng.pick([-6, -3, -1, 0, 0, 2, 4, 5]);
      const n = vertexFormZeros(a, d, e).length;
      const opts = ["keine", "genau eine", "zwei"];
      return task(
        1,
        `Wie viele Nullstellen hat y = ${pform(a, d, e)}? Begründe mit der Lage des Scheitels.`,
        "",
        [choiceField("Anzahl", [opts[n], ...opts.filter((_, i) => i !== n)], 0)],
        "Scheitel S(−d | e) und Öffnung (Vorzeichen von a) entscheiden.",
        `Scheitel S${point(-d, e, 0)}, Parabel ${a > 0 ? "nach oben" : "nach unten"} geöffnet${e === 0 ? ": Der Scheitel liegt auf der x-Achse" : (a > 0) === e < 0 ? ": Der Scheitel liegt auf der anderen Seite der x-Achse als die Öffnung" : ": Die Parabel entfernt sich von der x-Achse"}.`,
        `Die Parabel hat <strong>${opts[n]}</strong> Nullstelle${n === 1 ? "" : "n"}.`,
        { a, d, e, n },
      );
    }
    const a = rng.pick([1, 2, -1, 0.5]);
    const d = rng.int(-3, 3);
    let p = rng.int(-4, 5);
    if (p === -d) p += 2;
    const e = -a * (p + d) ** 2;
    const other = -2 * d - p;
    return task(
      2,
      "",
      `Die Parabel y = ${fmt(a, 1)} · (x ${d >= 0 ? "+" : MINUS} ${Math.abs(d)})² + e soll durch den Punkt (${fmt(p, 0)} | 0) gehen. Bestimme e und die zweite Nullstelle.`,
      [
        numberField("e =", e, "", 2, { slips: [{ value: -e, hint: "Setze den Punkt ein: 0 = a(p + d)² + e, also e = −a(p + d)²." }] }),
        numberField("zweite Nullstelle x =", other, "", 0),
      ],
      "",
      `0 = ${fmt(a, 1)} · (${fmt(p, 0)} ${d >= 0 ? "+" : MINUS} ${Math.abs(d)})² + e ⇒ e = ${fmt(e, 2)}.`,
      `<strong>e = ${fmt(e, 2)}</strong>; die Nullstellen liegen symmetrisch zu x = ${fmt(-d, 0)}, die zweite ist <strong>x = ${fmt(other, 0)}</strong>.`,
      { a, d, p },
    );
  },
};

const exSolveVertexForm: ExerciseGenerator = {
  id: "qf-gleichung-scheitelform",
  make(rng, level) {
    if (level === 1) {
      const a = rng.pick([1, 2, 3, -1]);
      const d = rng.int(-4, 4);
      const r = rng.int(1, 5);
      const e = -a * r * r;
      return task(
        1,
        `Löse die Gleichung ${pform(a, d, e)} = 0.`,
        "",
        [numberField("x₁ =", -d - r, "", 0), numberField("x₂ =", -d + r, "", 0)],
        `Forme nach (x + d)² um und ziehe die Wurzel: zwei Lösungen ±.`,
        `(x ${d >= 0 ? "+" : MINUS} ${Math.abs(d)})² = ${fmt(r * r, 0)} ⇒ x ${d >= 0 ? "+" : MINUS} ${Math.abs(d)} = ±${r}.`,
        `<strong>x₁ = ${fmt(-d - r, 0)}</strong>, <strong>x₂ = ${fmt(-d + r, 0)}</strong>.`,
        { a, d, e },
        { anyOrder: [0, 1] },
      );
    }
    const p = rng.int(3, 6);
    const q = rng.pick([4, 5, 6, 8, 9]);
    const a = -q / (p * p);
    return task(
      2,
      "",
      `Ein Wasserstrahl folgt dem Bogen y = ${fmt(a, 3)} · (x ${MINUS} ${p})² + ${q} (x und y in m, Düse im Ursprung). In welcher Entfernung von der Düse trifft der Strahl wieder auf den Boden (y = 0)?`,
      [numberField("Entfernung =", 2 * p, "m", 1, { slips: [{ value: p, hint: "Das ist die Stelle des höchsten Punkts. Gesucht ist die zweite Nullstelle." }] })],
      "",
      `(x ${MINUS} ${p})² = ${q} : ${fmt(-a, 3)} = ${p * p} ⇒ x = ${p} ± ${p}.`,
      `Die Lösung x = 0 ist die Düse, der Strahl trifft bei <strong>${2 * p} m</strong> auf.`,
      { p, q },
    );
  },
};

const exComplete: ExerciseGenerator = {
  id: "qf-ergaenzung",
  make(rng, level) {
    if (level === 1) {
      const h = rng.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
      const c = rng.int(-6, 9);
      const b = -2 * h;
      return task(
        1,
        `Bestimme den Scheitel von y = ${quadratic(1, b, c)} durch quadratische Ergänzung.`,
        "",
        [
          numberField("x<sub>S</sub> =", h, "", 0, { slips: [{ value: -h, hint: "Aus x² + bx wird (x + b/2)²; der Scheitel liegt bei −b/2." }] }),
          numberField("y<sub>S</sub> =", c - h * h, "", 0, { slips: [{ value: c + h * h, hint: "Die Ergänzung (b/2)² muss wieder abgezogen werden." }] }),
        ],
        `x² + bx + c = (x + b/2)² − (b/2)² + c.`,
        `y = (x ${h > 0 ? MINUS : "+"} ${Math.abs(h)})² − ${h * h} ${c >= 0 ? "+" : MINUS} ${Math.abs(c)}.`,
        `y = ${vertexForm(1, h, c - h * h)}, also <strong>S${point(h, c - h * h, 0)}</strong>.`,
        { b, c },
      );
    }
    const a = rng.pick([2, -2, 3, -1, 0.5]);
    const h = rng.pick([-3, -2, -1, 1, 2, 3]) * (a === 0.5 ? 2 : 1);
    const ys = rng.int(-5, 6);
    const b = -2 * a * h;
    const c = a * h * h + ys;
    return task(
      2,
      "",
      `Bestimme durch quadratische Ergänzung die Koordinaten des Scheitels der Parabel y = ${quadratic(a, b, c)}.`,
      [
        numberField("x<sub>S</sub> =", h, "", 0, { slips: [{ value: -h, hint: "Klammere zuerst a aus; der Scheitel liegt bei x = −b/(2a)." }] }),
        numberField("y<sub>S</sub> =", ys, "", 1, { slips: [{ value: c - h * h, hint: "Beim Ausmultiplizieren der Klammer wird die Ergänzung mit a multipliziert." }] }),
      ],
      "",
      `y = ${fmt(a, 1)} · (x² ${b / a >= 0 ? "+" : MINUS} ${fmt(Math.abs(b / a), 1)}x) ${c >= 0 ? "+" : MINUS} ${fmt(Math.abs(c), 1)} = ${fmt(a, 1)} · [(x ${h > 0 ? MINUS : "+"} ${Math.abs(h)})² − ${h * h}] ${c >= 0 ? "+" : MINUS} ${fmt(Math.abs(c), 1)}.`,
      `y = ${vertexForm(a, h, ys)}, also <strong>S${point(h, ys, 1)}</strong>.`,
      { a, h, ys },
    );
  },
};

const exVertexFormChoice: ExerciseGenerator = {
  id: "qf-scheitelform-umformen",
  make(rng, level) {
    if (level === 1) {
      const h = rng.pick([-4, -3, -2, 2, 3, 4]);
      const ys = rng.int(-5, 5);
      const c = h * h + ys;
      const ok = vertexForm(1, h, ys);
      return task(
        1,
        `Welche Scheitelpunktform gehört zu y = ${quadratic(1, -2 * h, c)}?`,
        "",
        [choiceField("Scheitelpunktform", [ok, vertexForm(1, h, c), vertexForm(1, -h, ys)], 0)],
        "Ergänze (b/2)² und ziehe es wieder ab.",
        `x² ${-2 * h > 0 ? "+" : MINUS} ${Math.abs(2 * h)}x = (x ${h > 0 ? MINUS : "+"} ${Math.abs(h)})² − ${h * h}.`,
        `y = <strong>${ok}</strong>.`,
        { h, ys },
      );
    }
    const a = rng.pick([2, 3, -2]);
    const h = rng.pick([-3, -2, 2, 3]);
    const ys = rng.int(-6, 6);
    const b = -2 * a * h;
    const c = a * h * h + ys;
    const ok = vertexForm(a, h, ys);
    return task(
      2,
      "",
      `Bringe y = ${quadratic(a, b, c)} in die Scheitelpunktform und gib den ${a > 0 ? "kleinsten" : "größten"} Funktionswert an.`,
      [
        choiceField("Scheitelpunktform", [ok, vertexForm(a, h, c - h * h), vertexForm(a, -h, ys)], 0),
        numberField(`${a > 0 ? "kleinster" : "größter"} Funktionswert`, ys, "", 0),
      ],
      "",
      `y = ${fmt(a, 0)} · [x² ${-2 * h > 0 ? "+" : MINUS} ${Math.abs(2 * h)}x] ${c >= 0 ? "+" : MINUS} ${Math.abs(c)} = ${fmt(a, 0)} · (x ${h > 0 ? MINUS : "+"} ${Math.abs(h)})² ${a > 0 ? MINUS : "+"} ${fmt(Math.abs(a * h * h), 0)} ${c >= 0 ? "+" : MINUS} ${Math.abs(c)}.`,
      `y = <strong>${ok}</strong>, ${a > 0 ? "kleinster" : "größter"} Funktionswert <strong>${fmt(ys, 0)}</strong>.`,
      { a, h, ys },
    );
  },
};

const exProperties: ExerciseGenerator = {
  id: "qf-eigenschaften",
  make(rng, level) {
    if (level === 1) {
      const a = rng.pick([-2, -1, 1, 2]);
      const h = rng.int(-3, 3);
      const ys = rng.int(-5, 5);
      const c = a * h * h + ys;
      return task(
        1,
        `Gegeben ist f(x) = ${vertexForm(a, h, ys)}. Gib den ${a > 0 ? "kleinsten" : "größten"} Funktionswert und den Schnittpunkt des Graphen mit der y-Achse an.`,
        "",
        [
          numberField(`${a > 0 ? "kleinster" : "größter"} Funktionswert`, ys, "", 0),
          numberField("y-Achsenabschnitt f(0) =", c, "", 0, { slips: [{ value: ys, hint: "Das ist der Scheitelwert. Setze x = 0 in den Term ein." }] }),
        ],
        "Der Scheitel liefert den Extremwert, f(0) den y-Achsenabschnitt.",
        `Scheitel S${point(h, ys, 0)}; f(0) = ${fmt(a, 0)} · ${fmt(h * h, 0)} ${ys >= 0 ? "+" : MINUS} ${Math.abs(ys)}.`,
        `${a > 0 ? "Kleinster" : "Größter"} Funktionswert <strong>${fmt(ys, 0)}</strong>, Schnittpunkt <strong>(0 | ${fmt(c, 0)})</strong>.`,
        { a, h, ys },
      );
    }
    const p = rng.int(-4, 1);
    const q = p + rng.pick([2, 4, 6]);
    const ys = -(((q - p) / 2) ** 2);
    return task(
      2,
      "",
      `Gegeben ist f(x) = ${factorForm(1, p, q)}. Für welche x sind die Funktionswerte negativ, und welche Wertemenge hat f?`,
      [
        choiceField("f(x) < 0 für", [`${fmt(p, 0)} < x < ${fmt(q, 0)}`, `x < ${fmt(p, 0)} oder x > ${fmt(q, 0)}`, `x > ${fmt(q, 0)}`], 0),
        numberField("untere Grenze der Wertemenge", ys, "", 0, { slips: [{ value: -ys, hint: "Die Parabel ist nach oben geöffnet; der Scheitel liegt unterhalb der x-Achse." }] }),
      ],
      "",
      `Nullstellen ${fmt(p, 0)} und ${fmt(q, 0)}; nach oben geöffnet, also zwischen den Nullstellen negativ. Scheitel bei x = ${fmt((p + q) / 2, 0)}: f(${fmt((p + q) / 2, 0)}) = ${fmt(ys, 0)}.`,
      `f(x) < 0 für <strong>${fmt(p, 0)} < x < ${fmt(q, 0)}</strong>; W = <strong>[${fmt(ys, 0)}; ∞[</strong>.`,
      { p, q },
    );
  },
};

const exMonotony: ExerciseGenerator = {
  id: "qf-monotonie",
  make(rng, level) {
    if (level === 1) {
      const a = rng.pick([-2, -1, 1, 2, 0.5]);
      const h = rng.int(-4, 4);
      const ys = rng.int(-4, 4);
      const up = a > 0;
      return task(
        1,
        `In welchem Bereich ist f(x) = ${vertexForm(a, h, ys)} streng monoton steigend? Gib auch die x-Koordinate des Scheitels an.`,
        "",
        [
          choiceField("streng monoton steigend für", [up ? `x ≥ ${fmt(h, 0)}` : `x ≤ ${fmt(h, 0)}`, up ? `x ≤ ${fmt(h, 0)}` : `x ≥ ${fmt(h, 0)}`, "für alle x"], 0),
          numberField("x<sub>S</sub> =", h, "", 0),
        ],
        "Links und rechts vom Scheitel wechselt das Monotonieverhalten; die Öffnung entscheidet, auf welcher Seite der Graph steigt.",
        `Scheitel bei x = ${fmt(h, 0)}; die Parabel ist nach ${up ? "oben" : "unten"} geöffnet.`,
        `Streng monoton steigend für <strong>${up ? `x ≥ ${fmt(h, 0)}` : `x ≤ ${fmt(h, 0)}`}</strong>.`,
        { a, h },
      );
    }
    const p = rng.pick([1, 1.5, 2]);
    const q = rng.pick([12, 15, 20, 25]);
    return task(
      2,
      "",
      `Ein Ball fliegt senkrecht nach oben; seine Höhe ist h(t) = −5 · (t ${MINUS} ${fmt(p, 1)})² + ${q} (t in s, h in m). In welchem Zeitraum steigt der Ball, und wie hoch kommt er?`,
      [
        choiceField("Der Ball steigt für", [`0 ≤ t ≤ ${fmt(p, 1)}`, `t ≥ ${fmt(p, 1)}`, `0 ≤ t ≤ ${fmt(q, 0)}`], 0),
        numberField("größte Höhe", q, "m", 0),
      ],
      "",
      `Nach unten geöffnet mit Scheitel S(${fmt(p, 1)} | ${q}): bis t = ${fmt(p, 1)} steigend, danach fallend.`,
      `Steigt für <strong>0 ≤ t ≤ ${fmt(p, 1)}</strong>, größte Höhe <strong>${q} m</strong>.`,
      { p, q },
    );
  },
};

const rootPairs = (rng: { int: (a: number, b: number) => number }) => {
  const r1 = rng.int(-6, 5);
  let r2 = rng.int(-5, 7);
  if (r2 === r1) r2 += 1;
  return [Math.min(r1, r2), Math.max(r1, r2)];
};

const exFormula: ExerciseGenerator = {
  id: "qf-loesungsformel",
  make(rng, level) {
    if (level === 1) {
      const a = rng.pick([1, 2, -1, 3]);
      const [r1, r2] = rootPairs(rng);
      const b = -a * (r1 + r2);
      const c = a * r1 * r2;
      return task(
        1,
        `Löse mit der Lösungsformel: ${quadratic(a, b, c)} = 0.`,
        "",
        [numberField("x₁ =", r1, "", 0), numberField("x₂ =", r2, "", 0)],
        `x₁,₂ = ${frac(`−b ± ${R("b² − 4ac")}`, "2a")}`,
        `a = ${fmt(a, 0)}, b = ${fmt(b, 0)}, c = ${fmt(c, 0)}; D = ${fmt(b * b, 0)} − 4 · ${fmt(a, 0)} · ${fmt(c, 0)} = ${fmt(discriminant(a, b, c), 0)}.`,
        `x = ${frac(`${fmt(-b, 0)} ± ${fmt(Math.sqrt(discriminant(a, b, c)), 0)}`, fmt(2 * a, 0))}: <strong>x₁ = ${fmt(r1, 0)}</strong>, <strong>x₂ = ${fmt(r2, 0)}</strong>.`,
        { a, b, c },
        { anyOrder: [0, 1] },
      );
    }
    let b = rng.int(-7, 7);
    let c = rng.int(-9, -1);
    if (Number.isInteger(Math.sqrt(discriminant(1, b, c)))) c -= 1;
    if (b === 0) b = 3;
    const [x1, x2] = solveQuadratic(1, b, c);
    return task(
      2,
      "",
      `Für welche x nimmt f(x) = ${quadratic(1, b, c)} den Wert 0 an? Runde auf zwei Nachkommastellen.`,
      [numberField("x₁ ≈", x1, "", 2), numberField("x₂ ≈", x2, "", 2)],
      "",
      `D = ${fmt(b * b, 0)} − 4 · 1 · (${fmt(c, 0)}) = ${fmt(discriminant(1, b, c), 0)} > 0: zwei Lösungen.`,
      `x = ${frac(`${fmt(-b, 0)} ± ${R(fmt(discriminant(1, b, c), 0))}`, 2)}: <strong>x₁ ≈ ${fmt(x1, 2)}</strong>, <strong>x₂ ≈ ${fmt(x2, 2)}</strong>.`,
      { b, c },
      { anyOrder: [0, 1] },
    );
  },
};

const exDiscriminant: ExerciseGenerator = {
  id: "qf-diskriminante",
  make(rng, level) {
    if (level === 1) {
      const a = rng.pick([1, 2, -1, 3]);
      const b = rng.int(-6, 6);
      const c = rng.int(-5, 5);
      const D = discriminant(a, b, c);
      const n = D > 0 ? 2 : D === 0 ? 1 : 0;
      const opts = ["keine Lösung", "genau eine Lösung", "zwei Lösungen"];
      return task(
        1,
        `Berechne die Diskriminante von ${quadratic(a, b, c)} = 0 und entscheide, wie viele Lösungen die Gleichung hat.`,
        "",
        [
          numberField("D =", D, "", 0, { slips: [{ value: b * b + 4 * a * c, hint: "D = b² − 4ac: Achte auf das Minuszeichen und auf negative Werte von a oder c." }] }),
          choiceField("Anzahl", [opts[n], ...opts.filter((_, i) => i !== n)], 0),
        ],
        "D = b² − 4ac; D > 0: zwei, D = 0: eine, D < 0: keine Lösung.",
        `D = ${fmt(b * b, 0)} − 4 · ${fmt(a, 0)} · ${c < 0 ? `(${fmt(c, 0)})` : fmt(c, 0)} = ${fmt(D, 0)}.`,
        `D = ${fmt(D, 0)}: <strong>${opts[n]}</strong>.`,
        { a, b, c },
      );
    }
    const b = rng.pick([-8, -6, -4, -2, 2, 4, 6, 8, 10]);
    const c0 = (b * b) / 4;
    return task(
      2,
      "",
      `Für welchen Wert von c hat x² ${b > 0 ? "+" : MINUS} ${Math.abs(b)}x + c = 0 genau eine Lösung? Wie viele Lösungen hat die Gleichung für c = ${fmt(c0 + 1, 0)}?`,
      [
        numberField("c =", c0, "", 0, { slips: [{ value: c0 * 4, hint: "D = b² − 4c = 0 ergibt c = b²/4." }] }),
        choiceField(`Lösungen für c = ${fmt(c0 + 1, 0)}`, ["keine", "eine", "zwei"], 0),
      ],
      "",
      `D = ${b * b} − 4c = 0 ⇒ c = ${fmt(c0, 0)}.`,
      `<strong>c = ${fmt(c0, 0)}</strong>; für c = ${fmt(c0 + 1, 0)} ist D = −4 < 0, also <strong>keine</strong> Lösung.`,
      { b },
    );
  },
};

const exFactorOut: ExerciseGenerator = {
  id: "qf-ausklammern",
  make(rng, level) {
    const a = rng.pick([1, 2, 3, 4, 5]);
    const r = rng.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
    if (level === 1) {
      const b = -a * r;
      return task(
        1,
        `Löse geschickt durch Ausklammern: ${quadratic(a, b, 0)} = 0.`,
        "",
        [numberField("x₁ =", 0, "", 0), numberField("x₂ =", r, "", 0, { slips: [{ value: -r, hint: "Aus ax + b = 0 folgt x = −b/a." }] })],
        "x ausklammern und den Satz vom Nullprodukt nutzen: Ein Produkt ist 0, wenn ein Faktor 0 ist.",
        `x · (${quadratic(0, a, b).replace(/^0$/, "")}) = 0 ⇒ x = 0 oder ${fmt(a, 0)}x ${b >= 0 ? "+" : MINUS} ${Math.abs(b)} = 0.`,
        `<strong>x₁ = 0</strong>, <strong>x₂ = ${fmt(r, 0)}</strong>.`,
        { a, r },
        { anyOrder: [0, 1] },
      );
    }
    const k = Math.abs(r);
    return task(
      2,
      "",
      `Tom löst ${a}x² = ${a * k}x, indem er durch x teilt, und erhält x = ${k}. Welche Lösung hat er verloren? Gib die vollständige Lösungsmenge an.`,
      [
        intField("verlorene Lösung", 0),
        choiceField("Lösungsmenge", [`L = {0; ${k}}`, `L = {${k}}`, `L = {${MINUS}${k}; ${k}}`], 0),
      ],
      "",
      `Teilen durch x ist nur für x ≠ 0 erlaubt. Richtig: ${a}x² − ${a * k}x = 0 ⇒ ${a}x(x − ${k}) = 0.`,
      `Verloren ging <strong>x = 0</strong>; <strong>L = {0; ${k}}</strong>.`,
      { a, k },
    );
  },
};

const exSolvability: ExerciseGenerator = {
  id: "qf-loesbarkeit",
  make(rng, level) {
    if (level === 1) {
      const p = rng.int(-4, 4);
      const k = rng.pick([-9, -4, -1, 0, 1, 4, 9, 16, 25]);
      const n = k < 0 ? 0 : k === 0 ? 1 : 2;
      const opts = ["keine", "genau eine", "zwei"];
      const largest = k < 0 ? 0 : p + Math.sqrt(k);
      return task(
        1,
        `Wie viele Lösungen hat (x ${p >= 0 ? MINUS : "+"} ${Math.abs(p)})² = ${fmt(k, 0)}? Gib die größte Lösung an (bei keiner Lösung 0).`,
        "",
        [
          choiceField("Anzahl", [opts[n], ...opts.filter((_, i) => i !== n)], 0),
          numberField("größte Lösung", largest, "", 0),
        ],
        "Ein Quadrat ist nie negativ: Ist die rechte Seite negativ, gibt es keine Lösung.",
        k < 0 ? `Die rechte Seite ist negativ, ein Quadrat kann das nicht sein.` : `x ${p >= 0 ? MINUS : "+"} ${Math.abs(p)} = ±${fmt(Math.sqrt(k), 0)}.`,
        `<strong>${opts[n]}</strong> Lösung${n === 1 ? "" : "en"}${k >= 0 ? `, größte Lösung <strong>${fmt(largest, 0)}</strong>` : " (Eingabe <strong>0</strong>)"}.`,
        { p, k },
      );
    }
    const b = rng.pick([-8, -6, -4, 4, 6, 8, 10]);
    const t0 = (b * b) / 4;
    return task(
      2,
      "",
      `Für welche Werte des Parameters t hat x² ${b > 0 ? "+" : MINUS} ${Math.abs(b)}x + t = 0 zwei verschiedene Lösungen? Bei welchem t gibt es genau eine?`,
      [
        choiceField("zwei Lösungen für", [`t < ${fmt(t0, 0)}`, `t > ${fmt(t0, 0)}`, `t = ${fmt(t0, 0)}`], 0),
        numberField("genau eine Lösung für t =", t0, "", 0),
      ],
      "",
      `D = ${b * b} − 4t > 0 ⇔ t < ${fmt(t0, 0)}.`,
      `Zwei Lösungen für <strong>t < ${fmt(t0, 0)}</strong>, genau eine für <strong>t = ${fmt(t0, 0)}</strong>.`,
      { b },
    );
  },
};

const exFormChoice: ExerciseGenerator = {
  id: "qf-form-waehlen",
  make(rng, level) {
    const a = rng.pick([-2, -1, 1, 2]);
    const [p, q] = rootPairs(rng);
    const xs = (p + q) / 2;
    const ys = a * (xs - p) * (xs - q);
    const c = a * p * q;
    if (level === 1) {
      const ask = rng.int(0, 2);
      const forms = [
        `Nullstellenform y = ${factorForm(a, p, q)}`,
        `Scheitelpunktform y = ${vertexForm(a, xs, ys)}`,
        `allgemeine Form y = ${quadratic(a, -a * (p + q), c)}`,
      ];
      const questions = ["die kleinere Nullstelle", "die y-Koordinate des Scheitels", "den y-Achsenabschnitt"];
      const values = [p, ys, c];
      return task(
        1,
        `Dieselbe Funktion ist in drei Formen gegeben. Aus welcher Form liest du ${questions[ask]} direkt ab? Gib den Wert an.`,
        "",
        [
          choiceField("geeignete Form", [forms[ask], ...forms.filter((_, i) => i !== ask)], 0),
          numberField("Wert", values[ask], "", 2),
        ],
        "Nullstellenform: Nullstellen; Scheitelpunktform: Scheitel; allgemeine Form: c = f(0).",
        `Die ${["Nullstellenform", "Scheitelpunktform", "allgemeine Form"][ask]} zeigt den gesuchten Wert unmittelbar.`,
        `<strong>${forms[ask]}</strong>, Wert <strong>${fmt(values[ask], 2)}</strong>.`,
        { a, p, q, ask },
      );
    }
    return task(
      2,
      "",
      `Eine Parabel hat die Gleichung y = ${factorForm(a, p, q)}. Begründe mit der Symmetrie, wo ihr Scheitel liegt, und berechne seine Koordinaten.`,
      [numberField("x<sub>S</sub> =", xs, "", 1), numberField("y<sub>S</sub> =", ys, "", 2)],
      "",
      `Die Parabel ist symmetrisch zur Senkrechten durch den Scheitel; die Nullstellen ${fmt(p, 0)} und ${fmt(q, 0)} liegen gleich weit davon entfernt: x<sub>S</sub> = (${fmt(p, 0)} + ${paren(q, 0)}) : 2.`,
      `<strong>S${point(xs, ys, 2)}</strong>.`,
      { a, p, q },
    );
  },
};

const exConvert: ExerciseGenerator = {
  id: "qf-umrechnen",
  make(rng, level) {
    const a = rng.pick([-2, -1, 1, 2, 3]);
    const [p, q] = rootPairs(rng);
    if (level === 1) {
      const b = -a * (p + q);
      const c = a * p * q;
      return task(
        1,
        `Multipliziere aus und gib die allgemeine Form y = ax² + bx + c von y = ${factorForm(a, p, q)} an.`,
        "",
        [numberField("b =", b, "", 0, { slips: [{ value: -b, hint: "(x − p)(x − q) = x² − (p + q)x + pq: Achte auf das Vorzeichen." }] }), numberField("c =", c, "", 0)],
        "(x − p)(x − q) = x² − (p + q)x + p · q, dann mit a multiplizieren.",
        `(x ${p > 0 ? MINUS : "+"} ${Math.abs(p)})(x ${q > 0 ? MINUS : "+"} ${Math.abs(q)}) = ${quadratic(1, -(p + q), p * q)}.`,
        `y = ${quadratic(a, b, c)}: <strong>b = ${fmt(b, 0)}</strong>, <strong>c = ${fmt(c, 0)}</strong>.`,
        { a, p, q },
      );
    }
    const xs = (p + q) / 2;
    const ys = a * (xs - p) * (xs - q);
    return task(
      2,
      "",
      `Gib die Nullstellenform von y = ${vertexForm(a, xs, ys)} an, indem du die Nullstellen berechnest.`,
      [numberField("x₁ =", p, "", 0), numberField("x₂ =", q, "", 0)],
      "",
      `${fmt(a, 0)} · (x ${xs > 0 ? MINUS : "+"} ${fmt(Math.abs(xs), 1)})² = ${fmt(-ys, 2)} ⇒ (x ${xs > 0 ? MINUS : "+"} ${fmt(Math.abs(xs), 1)})² = ${fmt(-ys / a, 2)}.`,
      `Nullstellen <strong>${fmt(p, 0)}</strong> und <strong>${fmt(q, 0)}</strong>: y = ${factorForm(a, p, q)}.`,
      { a, p, q },
      { anyOrder: [0, 1] },
    );
  },
};

// ─── Lektionen LB 2.1 ───────────────────────────────────────────────────────

export const STAGE_2A_DRAFTS: LessonDraft[] = [
  {
    id: "qf-1-parameter",
    section: "2.1",
    title: "Parabeln y = a · (x + d)² + e",
    subtitle: "Wie a, d und e Öffnung, Form und Lage der Parabel bestimmen",
    whyItMatters: "Wer die Parameter deutet, skizziert eine Parabel in Sekunden und erkennt Fehler in Rechnungen sofort.",
    explanationHtml: `<p>Die <strong>Normalparabel</strong> y = x² hat den Scheitel (0 | 0). Aus ihr entsteht jede Parabel der Form <strong>y = a · (x + d)² + e</strong> (a ≠ 0):</p>
<ul><li><strong>a</strong>: Für a &gt; 0 ist die Parabel nach oben geöffnet, für a &lt; 0 nach unten. Für |a| &gt; 1 ist sie schmaler (gestreckt), für |a| &lt; 1 breiter (gestaucht) als die Normalparabel.</li><li><strong>d</strong>: verschiebt die Parabel in x-Richtung, und zwar um −d. Ein positives d verschiebt nach <em>links</em>.</li><li><strong>e</strong>: verschiebt die Parabel um e in y-Richtung.</li></ul>
<p>Der Scheitel ist darum <strong>S(−d | e)</strong>. In einer dynamischen Mathematiksoftware kannst du die Parameter mit Schiebereglern verändern, so wie im Labor.</p>
<div class="example"><strong>Beispiel:</strong> y = 2 · (x + 3)² − 1 ist nach oben geöffnet, schmaler als die Normalparabel und hat den Scheitel S(−3 | −1).<br>y = −0,5 · (x − 2)² + 4 ist nach unten geöffnet, breiter und hat den Scheitel S(2 | 4).</div>
<div class="merke"><strong>Merke:</strong> y = a · (x + d)² + e hat den Scheitel S(−d | e). Das Vorzeichen von a gibt die Öffnung an, |a| die Form.</div>`,
    formulas: [
      { name: "Parameterform", html: "y = a · (x + d)² + e", quantities: "a ≠ 0 Öffnung und Form, Scheitel S(−d | e)" },
    ],
    quiz: Q(
      "Wo liegt der Scheitel von y = −(x − 4)² + 2?",
      "S(4 | 2)",
      "S(−4 | 2)",
      "S(4 | −2)",
      "(x − 4)² bedeutet d = −4, also xₛ = 4; e = 2. Das Minus vor der Klammer betrifft nur die Öffnung.",
    ),
    lab: labParabolaAde,
    exercises: [exVertexRead, exParameterMeaning],
    celebrationMessage: "Du deutest die Parameter a, d und e sicher.",
  },
  {
    id: "qf-2-nullstellen-anzahl",
    section: "2.1",
    title: "Nullstellen aus der Scheitelform",
    subtitle: "Keine, eine oder zwei Lösungen von a · (x + d)² + e = 0",
    whyItMatters: "Aus Scheitel und Öffnung erkennst du ohne Rechnung, ob eine Gleichung lösbar ist, und kannst dein Rechenergebnis prüfen.",
    explanationHtml: `<p>Die Nullstellen von y = a · (x + d)² + e sind die Lösungen der Gleichung a · (x + d)² + e = 0. Umformen ergibt (x + d)² = −e/a.</p>
<ul><li>Ist −e/a &gt; 0, gibt es <strong>zwei</strong> Lösungen x = −d ± ${R("−e/a")}.</li><li>Ist e = 0, gibt es <strong>eine</strong> Lösung x = −d: Der Scheitel liegt auf der x-Achse.</li><li>Ist −e/a &lt; 0, gibt es <strong>keine</strong> Lösung: Die Parabel erreicht die x-Achse nie.</li></ul>
<p>Anschaulich: Ist die Parabel nach oben geöffnet und liegt der Scheitel unter der x-Achse, schneidet sie die x-Achse zweimal.</p>
<div class="example"><strong>Beispiel:</strong> 2 · (x − 1)² − 8 = 0 ⇒ (x − 1)² = 4 ⇒ x − 1 = 2 oder x − 1 = −2 ⇒ x₁ = −1, x₂ = 3.<br>3 · (x + 2)² + 5 = 0 hat keine Lösung: Scheitel S(−2 | 5) oberhalb der x-Achse, Öffnung nach oben.</div>
<div class="merke"><strong>Merke:</strong> Lage des Scheitels und Öffnung bestimmen die Anzahl der Nullstellen. Rechnerisch: nach (x + d)² auflösen und die Wurzel ziehen, an ± denken.</div>`,
    formulas: [
      { name: "Nullstellen", html: `x = −d ± ${R("−e/a")}`, quantities: "nur für −e/a ≥ 0" },
    ],
    quiz: Q(
      "Wie viele Nullstellen hat y = 3 · (x + 2)² + 5?",
      "keine",
      "zwei",
      "genau eine",
      "Der Scheitel S(−2 | 5) liegt oberhalb der x-Achse, und die Parabel ist nach oben geöffnet: Sie schneidet die x-Achse nie.",
    ),
    lab: labParabolaZeros,
    exercises: [exZeroCount, exSolveVertexForm],
    celebrationMessage: "Du bestimmst Anzahl und Lage der Nullstellen aus der Scheitelform.",
  },
  {
    id: "qf-3-scheitel-ergaenzung",
    section: "2.1",
    title: "Den Scheitel durch quadratische Ergänzung bestimmen",
    subtitle: "Von ax² + bx + c zur Scheitelpunktform",
    whyItMatters: "Funktionsterme liegen oft in der Form ax² + bx + c vor. Erst die Scheitelform zeigt den höchsten oder tiefsten Punkt.",
    explanationHtml: `<p>Mit der <strong>quadratischen Ergänzung</strong> formst du ax² + bx + c in die Scheitelpunktform um. Du nutzt die binomischen Formeln:</p>
<ol><li>a aus den Summanden mit x ausklammern.</li><li>In der Klammer (b/(2a))² ergänzen und gleich wieder abziehen.</li><li>Die ersten drei Summanden als Quadrat schreiben und die Klammer auflösen.</li></ol>
<div class="example"><strong>Beispiel:</strong> y = 2x² − 8x + 6<br>= 2 · (x² − 4x) + 6<br>= 2 · (x² − 4x + 4 − 4) + 6<br>= 2 · [(x − 2)² − 4] + 6<br>= 2 · (x − 2)² − 2, also S(2 | −2).<br>Zum Zeichnen: Scheitel eintragen, dann symmetrisch Punkte, zum Beispiel f(1) = f(3) = 0 und f(0) = f(4) = 6.</div>
<p>Es gilt immer x<sub>S</sub> = −${frac("b", "2a")} und y<sub>S</sub> = f(x<sub>S</sub>). So kannst du dein Ergebnis kontrollieren.</p>
<div class="merke"><strong>Merke:</strong> Ergänze das Quadrat der halben Zahl vor x und ziehe es wieder ab. Steht ein a vor der Klammer, wird beim Auflösen auch die Ergänzung mit a multipliziert.</div>`,
    formulas: [
      { name: "Quadratische Ergänzung", html: `x² + bx = (x + ${frac("b", 2)})² − (${frac("b", 2)})²`, quantities: "binomische Formel rückwärts" },
      { name: "Scheitel aus der allgemeinen Form", html: `x<sub>S</sub> = −${frac("b", "2a")}, y<sub>S</sub> = f(x<sub>S</sub>)`, quantities: "zur Kontrolle" },
    ],
    quiz: Q(
      "Welche Zahl ergänzt man bei x² + 10x, um eine binomische Formel zu erhalten?",
      "25",
      "10",
      "100",
      "Die Hälfte von 10 ist 5, und 5² = 25: x² + 10x + 25 = (x + 5)².",
    ),
    lab: labCompletingSquare,
    exercises: [exComplete, exVertexFormChoice],
    celebrationMessage: "Du formst mit der quadratischen Ergänzung in die Scheitelform um.",
  },
  {
    id: "qf-4-eigenschaften",
    section: "2.1",
    title: "Eigenschaften quadratischer Funktionen",
    subtitle: "Wertemenge, Vorzeichen, Monotonie, Extremwert und y-Achsenabschnitt",
    whyItMatters: "Aus dem Graphen liest du ab, wann ein Gewinn positiv ist, wann ein Ball steigt und wie hoch er höchstens kommt.",
    explanationHtml: `<p>Am Graphen einer quadratischen Funktion mit Scheitel S(x<sub>S</sub> | y<sub>S</sub>) liest du ab:</p>
<ul><li><strong>Wertemenge:</strong> W = [y<sub>S</sub>; ∞[ für a &gt; 0, W = ]−∞; y<sub>S</sub>] für a &lt; 0.</li><li><strong>Kleinster bzw. größter Funktionswert:</strong> y<sub>S</sub>.</li><li><strong>Monotonie:</strong> Bei a &gt; 0 ist f für x ≤ x<sub>S</sub> streng monoton fallend und für x ≥ x<sub>S</sub> streng monoton steigend; bei a &lt; 0 umgekehrt.</li><li><strong>Nullstellen</strong> und die <strong>Intervalle</strong>, in denen f(x) positiv bzw. negativ ist.</li><li><strong>Schnittpunkt mit der y-Achse:</strong> (0 | f(0)).</li></ul>
<div class="example"><strong>Beispiel:</strong> f(x) = (x − 1)² − 4 = x² − 2x − 3.<br>Scheitel S(1 | −4), kleinster Funktionswert −4, W = [−4; ∞[. Nullstellen −1 und 3: f(x) &lt; 0 für −1 &lt; x &lt; 3, f(x) &gt; 0 für x &lt; −1 oder x &gt; 3. Fallend für x ≤ 1, steigend für x ≥ 1. Schnittpunkt mit der y-Achse (0 | −3).</div>
<div class="merke"><strong>Merke:</strong> Der Scheitel teilt den Graphen in einen fallenden und einen steigenden Ast und liefert den Extremwert.</div>`,
    formulas: [
      { name: "Wertemenge", html: "W = [y<sub>S</sub>; ∞[ für a &gt; 0, W = ]−∞; y<sub>S</sub>] für a &lt; 0", quantities: "y<sub>S</sub> y-Koordinate des Scheitels" },
      { name: "y-Achsenabschnitt", html: "(0 | f(0)) = (0 | c)", quantities: "c aus y = ax² + bx + c" },
    ],
    quiz: Q(
      "Welche Wertemenge hat f(x) = −(x − 2)² + 5?",
      "W = ]−∞; 5]",
      "W = [5; ∞[",
      "W = ]−∞; 2]",
      "Die Parabel ist nach unten geöffnet; der größte Funktionswert ist der y-Wert des Scheitels S(2 | 5).",
    ),
    lab: labParabolaProperties,
    exercises: [exProperties, exMonotony],
    celebrationMessage: "Du liest die wesentlichen Eigenschaften einer Parabel sicher ab.",
  },
  {
    id: "qf-5-loesungsformel",
    section: "2.1",
    title: "Die Lösungsformel und die Diskriminante",
    subtitle: "ax² + bx + c = 0 sicher lösen und die Anzahl der Lösungen vorhersagen",
    whyItMatters: "Die Lösungsformel löst jede quadratische Gleichung. Die Diskriminante sagt dir vorher, ob es sich lohnt weiterzurechnen.",
    explanationHtml: `<p>Wendet man die quadratische Ergänzung allgemein auf ax² + bx + c = 0 an, erhält man die <strong>Lösungsformel</strong>:</p>
<p class="formula-line">x<sub>1,2</sub> = ${frac(`−b ± ${R("b² − 4ac")}`, "2a")}</p>
<p>Der Term unter der Wurzel heißt <strong>Diskriminante</strong> D = b² − 4ac:</p>
<ul><li>D &gt; 0: zwei Lösungen</li><li>D = 0: genau eine Lösung x = −${frac("b", "2a")}</li><li>D &lt; 0: keine Lösung, L = { }</li></ul>
<div class="example"><strong>Beispiel:</strong> 2x² − 8x + 6 = 0 mit a = 2, b = −8, c = 6.<br>D = (−8)² − 4 · 2 · 6 = 64 − 48 = 16.<br>x = ${frac("8 ± 4", 4)}, also x₁ = 1 und x₂ = 3.<br>x² + 2x + 5 = 0: D = 4 − 20 = −16 &lt; 0, keine Lösung.</div>
<div class="merke"><strong>Merke:</strong> Zuerst a, b und c mit Vorzeichen ablesen, dann D berechnen. Bei negativem b ist −b positiv.</div>`,
    formulas: [
      { name: "Lösungsformel", html: `x<sub>1,2</sub> = ${frac(`−b ± ${R("b² − 4ac")}`, "2a")}`, quantities: "a ≠ 0" },
      { name: "Diskriminante", html: "D = b² − 4ac", quantities: "D &gt; 0: zwei, D = 0: eine, D &lt; 0: keine Lösung" },
    ],
    quiz: Q(
      "Wie viele Lösungen hat x² − 6x + 9 = 0?",
      "genau eine",
      "zwei",
      "keine",
      "D = 36 − 36 = 0, also genau eine Lösung x = 3; es gilt ja x² − 6x + 9 = (x − 3)².",
    ),
    lab: labDiscriminant,
    exercises: [exFormula, exDiscriminant],
    celebrationMessage: "Du löst quadratische Gleichungen mit der Lösungsformel.",
  },
  {
    id: "qf-6-loesungswege",
    section: "2.1",
    title: "Geschickt lösen und Lösbarkeit beurteilen",
    subtitle: "Ausklammern, Wurzelziehen oder Lösungsformel, kontrolliert mit einer Skizze",
    whyItMatters: "Wer den passenden Weg wählt, rechnet kürzer und macht weniger Fehler, und eine Skizze zeigt sofort, ob das Ergebnis stimmen kann.",
    explanationHtml: `<p>Nicht jede quadratische Gleichung braucht die Lösungsformel:</p>
<ul><li><strong>Ohne Konstante</strong> (ax² + bx = 0): x ausklammern, x · (ax + b) = 0, dann gilt x = 0 oder x = −b/a (Satz vom Nullprodukt).</li><li><strong>Ohne x-Glied</strong> (ax² + c = 0): nach x² auflösen und die Wurzel ziehen, an ± denken.</li><li><strong>Produktform</strong> (x − p)(x − q) = 0: Lösungen p und q direkt ablesen.</li><li>Sonst: <strong>Lösungsformel</strong>.</li></ul>
<p>Teile nie durch x: Dabei geht die Lösung x = 0 verloren. Zur Kontrolle skizzierst du die Parabel: Ihre Schnittpunkte mit der x-Achse sind die Lösungen.</p>
<div class="example"><strong>Beispiele:</strong> 3x² − 12x = 0 ⇒ 3x · (x − 4) = 0 ⇒ x = 0 oder x = 4.<br>2x² − 18 = 0 ⇒ x² = 9 ⇒ x = −3 oder x = 3.<br>Lösbarkeit: x² = k hat für k &gt; 0 zwei, für k = 0 eine und für k &lt; 0 keine Lösung.</div>
<div class="merke"><strong>Merke:</strong> Erst die Gleichung ansehen, dann den kürzesten Weg wählen. Die Anzahl der Lösungen hängt davon ab, ob und wie oft die Parabel die x-Achse trifft.</div>`,
    formulas: [
      { name: "Satz vom Nullprodukt", html: "u · v = 0 ⇔ u = 0 oder v = 0", quantities: "Grundlage des Ausklammerns" },
      { name: "Reinquadratische Gleichung", html: `x² = k ⇒ x = ±${R("k")}`, quantities: "nur für k ≥ 0" },
    ],
    quiz: Q(
      "Was ist der schnellste und sichere Weg für 3x² − 12x = 0?",
      "x ausklammern: 3x · (x − 4) = 0",
      "durch x teilen: 3x = 12",
      "beide Seiten quadrieren",
      "Ausklammern liefert beide Lösungen 0 und 4. Wer durch x teilt, verliert die Lösung x = 0.",
    ),
    lab: labSolutionMethods,
    exercises: [exFactorOut, exSolvability],
    celebrationMessage: "Du wählst den passenden Lösungsweg und beurteilst die Lösbarkeit.",
  },
  {
    id: "qf-7-darstellungsformen",
    section: "2.1",
    title: "Drei Darstellungsformen",
    subtitle: "Allgemeine Form, Scheitelpunktform und Nullstellenform situationsgerecht nutzen",
    whyItMatters: "Jede Form beantwortet eine andere Frage auf einen Blick. Wer zwischen ihnen wechselt, kann auch mathematisch argumentieren.",
    explanationHtml: `<p>Derselbe Funktionsterm lässt sich auf drei Arten schreiben:</p>
<ul><li><strong>Allgemeine Form</strong> y = ax² + bx + c: Schnittpunkt mit der y-Achse (0 | c).</li><li><strong>Scheitelpunktform</strong> y = a · (x − x<sub>S</sub>)² + y<sub>S</sub>: Scheitel, Extremwert, Wertemenge.</li><li><strong>Nullstellenform</strong> y = a · (x − x₁) · (x − x₂): Nullstellen und Vorzeichenwechsel. Sie gibt es nur, wenn die Funktion Nullstellen hat.</li></ul>
<p>Beim Argumentieren hilft die Symmetrie: Der Scheitel liegt genau in der Mitte zwischen den Nullstellen, x<sub>S</sub> = (x₁ + x₂) : 2.</p>
<div class="example"><strong>Beispiel:</strong> f(x) = 2 · (x − 1) · (x − 5)<br>= 2x² − 12x + 10 (Ausmultiplizieren)<br>= 2 · (x − 3)² − 8 (quadratische Ergänzung, x<sub>S</sub> = (1 + 5) : 2 = 3).<br>Nullstellen 1 und 5, Scheitel S(3 | −8), Schnittpunkt mit der y-Achse (0 | 10).</div>
<div class="merke"><strong>Merke:</strong> Nullstellen aus der Nullstellenform, Scheitel aus der Scheitelpunktform, y-Achsenabschnitt aus der allgemeinen Form.</div>`,
    formulas: [
      { name: "Allgemeine Form", html: "y = ax² + bx + c", quantities: "c y-Achsenabschnitt" },
      { name: "Scheitelpunktform", html: "y = a · (x − x<sub>S</sub>)² + y<sub>S</sub>", quantities: "S(x<sub>S</sub> | y<sub>S</sub>)" },
      { name: "Nullstellenform", html: "y = a · (x − x₁) · (x − x₂)", quantities: "x₁, x₂ Nullstellen" },
    ],
    quiz: Q(
      "Aus welcher Form liest du die Nullstellen direkt ab?",
      "Nullstellenform a · (x − x₁) · (x − x₂)",
      "Scheitelpunktform a · (x − xₛ)² + yₛ",
      "allgemeine Form ax² + bx + c",
      "In der Nullstellenform wird jeder Faktor bei einer Nullstelle 0, man liest x₁ und x₂ direkt ab.",
    ),
    lab: labThreeForms,
    exercises: [exFormChoice, exConvert],
    celebrationMessage: "Du nutzt die drei Darstellungsformen situationsgerecht.",
  },
];
