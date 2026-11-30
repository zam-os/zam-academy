import { fmt, gcd, MINUS, paren, sqrtHtml } from "../exercises/format";
import type { ExerciseGenerator, LabDefinition } from "../model/types";
import { Q, task } from "./builders";
import { choiceField, numberField } from "./helpers";
import { choice, range } from "./lab-params";
import type { LessonDraft } from "./make";
import { power, powerEquation } from "./math";

const SUP: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻", "−": "⁻" };

/** Superscript digits for plain text: sup(−3) → "⁻³". */
export const sup = (n: number | string) =>
  String(n)
    .split("")
    .map((c) => SUP[c] ?? c)
    .join("");

/** A reduced exponent m/n as plain superscript text: "²⁄³", "⁻¹", "²". */
export function expText(m: number, n: number): string {
  const g = gcd(m, n);
  const p = m / g;
  const q = n / g;
  return q === 1 ? sup(p) : `${sup(p)}⁄${sup(q)}`;
}

/** A reduced exponent as HTML: <sup>2/3</sup>. */
export function expHtml(m: number, n: number): string {
  const g = gcd(m, n);
  const p = m / g;
  const q = n / g;
  return `<sup>${q === 1 ? fmt(p, 0) : `${fmt(p, 0)}/${q}`}</sup>`;
}

/** The n-th root as HTML. */
export const rootHtml = (n: number | string, a: string | number) =>
  n === 2 ? sqrtHtml(a) : `<sup class="root-index">${n}</sup>${sqrtHtml(a)}`;

/** The n-th root sign as plain text. */
export const rootSign = (n: number) => (n === 2 ? "√" : n === 3 ? "∛" : n === 4 ? "∜" : `${sup(n)}√`);

const EXPONENTS: Array<[number, number]> = [
  [-1, 1],
  [-1, 2],
  [-1, 3],
  [1, 4],
  [1, 3],
  [1, 2],
  [2, 3],
  [1, 1],
  [3, 2],
  [2, 1],
];
const expValue = (i: number) => EXPONENTS[i][0] / EXPONENTS[i][1];
const expChoices = EXPONENTS.map(([m, n], value) => ({ value, label: `x${expText(m, n)}` }));

export function lawExponent(v: Record<string, number>): number {
  const r = expValue(v.r);
  const s = expValue(v.s);
  return v.op === 0 ? r + s : v.op === 1 ? r - s : r * s;
}

/** A decimal exponent as a reduced fraction with denominator ≤ 12. */
export function asFraction(x: number): [number, number] {
  for (let q = 1; q <= 12; q++) {
    const p = Math.round(x * q);
    if (Math.abs(p / q - x) < 1e-9) {
      const g = gcd(p, q);
      return [p / g, q / g];
    }
  }
  return [Math.round(x * 12), 12];
}

// ─── Labore LB 5 ────────────────────────────────────────────────────────────

const A_CHOICES = [-2, -1, -0.5, 0.5, 1, 2].map((a) => ({ value: a, label: `a = ${fmt(a, 1)}` }));

export const labPowerGraphs: LabDefinition = {
  kind: "power-graphs",
  title: "Labor: Graphen von a · xⁿ",
  intro:
    "Verändere a und n und ziehe den Prüfpunkt. Bei geradem n ist der Graph achsensymmetrisch zur y-Achse, bei ungeradem n punktsymmetrisch zum Ursprung. Die graue Kurve ist y = x².",
  params: [
    choice("a", "Faktor a", 1, A_CHOICES),
    range("n", "Exponent n", 1, 6, 2, 1),
    range("x", "Prüfstelle x", -2, 2, 1, 0.25),
  ],
  readouts: [
    { key: "fx", label: "f(x)", digits: 3, emphasis: true, compute: (v) => v.a * power(v.x, v.n) },
    { key: "fmx", label: "f(−x)", digits: 3, compute: (v) => v.a * power(-v.x, v.n) },
    { key: "sym", label: "Symmetrie", compute: (v) => (v.n % 2 === 0 ? "achsensymmetrisch zur y-Achse" : "punktsymmetrisch zum Ursprung") },
  ],
  goals: [
    { id: "untenachse", text: "Erzeuge einen achsensymmetrischen Graphen, der nach unten geöffnet ist.", check: (v) => v.n % 2 === 0 && v.a < 0 },
    { id: "minuszwei", text: "Bei a = 2 und ungeradem n ≥ 3: Ziehe den Prüfpunkt an die Stelle mit f(x) = −2.", check: (v) => v.a === 2 && v.n % 2 === 1 && v.n >= 3 && v.x === -1 },
    { id: "flacher", text: "Erzeuge einen Graphen durch (1 | 1), der für 0 < x < 1 unterhalb von y = x² verläuft.", check: (v) => v.a === 1 && v.n >= 3 },
  ],
};

export const labPowerEquation: LabDefinition = {
  kind: "power-equation",
  title: "Labor: Gleichungen xⁿ = c in der Skizze",
  intro:
    "Die Lösungen von xⁿ = c sind die x-Werte der Schnittpunkte von y = xⁿ mit der waagrechten Geraden y = c. Ziehe die Gerade nach oben und unten und verändere n.",
  params: [
    range("n", "Exponent n", 2, 6, 2, 1),
    range("c", "rechte Seite c", -8, 8, 4, 1),
  ],
  readouts: [
    { key: "count", label: "Anzahl Lösungen", digits: 0, emphasis: true, compute: (v) => powerEquation(v.n, v.c).length },
    { key: "sol", label: "Lösungen", compute: (v) => powerEquation(v.n, v.c).map((x) => fmt(x, 3)).join("; ") || "keine" },
  ],
  goals: [
    { id: "keine", text: "Erzeuge bei geradem n eine Gleichung ohne Lösung.", check: (v) => v.n % 2 === 0 && v.c < 0 },
    { id: "minusacht", text: "Stelle die Gleichung x³ = −8 ein und lies ihre Lösung ab.", check: (v) => v.n === 3 && v.c === -8 },
    { id: "eine", text: "Erzeuge bei geradem n genau eine Lösung.", check: (v) => v.n % 2 === 0 && v.c === 0 },
  ],
};

export const labRationalExponent: LabDefinition = {
  kind: "rational-exponent",
  title: "Labor: Bruch im Exponenten",
  intro:
    "Wähle eine Basis und ziehe Zähler m und Nenner n des Exponenten. Das Labor schreibt a hoch m/n als Wurzel und berechnet den Wert: Der Nenner ist der Wurzelexponent, der Zähler die Hochzahl.",
  params: [
    choice("a", "Basis a", 4, [4, 8, 16, 27, 32, 64].map((a) => ({ value: a, label: `a = ${a}` }))),
    range("m", "Zähler m", -3, 3, 1, 1),
    range("n", "Nenner n", 1, 4, 2, 1),
  ],
  readouts: [
    { key: "val", label: "Wert", digits: 4, emphasis: true, compute: (v) => v.a ** (v.m / v.n) },
    { key: "root", label: "Wurzelform", compute: (v) => (v.n === 1 ? `${v.a}${sup(v.m)}` : `${v.m < 0 ? "1 : " : ""}${rootSign(v.n)}(${v.a}${sup(Math.abs(v.m))})`) },
  ],
  goals: [
    { id: "vier", text: "Erzeuge mit der Basis 8 den Wert 4.", check: (v) => v.a === 8 && Math.abs(v.a ** (v.m / v.n) - 4) < 1e-9 },
    { id: "kleiner1", text: "Erzeuge einen Wert zwischen 0 und 1.", check: (v) => v.a ** (v.m / v.n) < 1 },
    { id: "sechzehn", text: "Stelle die Potenz ein, die zu ∜(16³) gehört.", check: (v) => v.a === 16 && v.m === 3 && v.n === 4 },
  ],
};

export const labPowerLaws: LabDefinition = {
  kind: "power-laws",
  title: "Labor: Potenzgesetze mit Bruchexponenten",
  intro:
    "Wähle zwei Potenzen von x und eine Rechenart. Beim Multiplizieren werden die Exponenten addiert, beim Dividieren subtrahiert, beim Potenzieren multipliziert. Ziehe x und prüfe am Zahlenwert.",
  params: [
    choice("op", "Rechenart", 0, [
      { value: 0, label: "xʳ · xˢ" },
      { value: 1, label: "xʳ : xˢ" },
      { value: 2, label: "(xʳ)ˢ" },
    ]),
    choice("r", "erste Potenz xʳ", 5, expChoices),
    choice("s", "zweiter Exponent s", 5, expChoices),
    range("x", "Wert von x", 1, 64, 16, 1),
  ],
  readouts: [
    { key: "exp", label: "Ergebnis-Exponent", emphasis: true, compute: (v) => { const [p, q] = asFraction(lawExponent(v)); return `x${expText(p, q)}`; } },
    { key: "val", label: "Zahlenwert", digits: 4, compute: (v) => v.x ** lawExponent(v) },
  ],
  goals: [
    { id: "fuenfsechstel", text: "Erzeuge beim Multiplizieren den Exponenten 5/6.", check: (v) => v.op === 0 && Math.abs(lawExponent(v) - 5 / 6) < 1e-9 },
    { id: "eins", text: "Erzeuge beim Dividieren das Ergebnis x⁰ = 1.", check: (v) => v.op === 1 && Math.abs(lawExponent(v)) < 1e-9 },
    { id: "x", text: "Potenziere so, dass genau x herauskommt, mit r ≠ 1.", check: (v) => v.op === 2 && v.r !== 7 && Math.abs(lawExponent(v) - 1) < 1e-9 },
  ],
};

// ─── Aufgaben LB 5 ──────────────────────────────────────────────────────────

const exSymmetry: ExerciseGenerator = {
  id: "pf-symmetrie",
  make(rng, level) {
    if (level === 1) {
      const a = rng.pick([-3, -2, -1, 2, 3]);
      const n = rng.int(2, 6);
      const x = rng.pick([-2, -1, 2]);
      const even = n % 2 === 0;
      return task(
        1,
        `Welche Symmetrie hat der Graph von f(x) = ${a === -1 ? MINUS : a === 1 ? "" : fmt(a, 0)}x${sup(n)}? Berechne außerdem f(${fmt(x, 0)}).`,
        "",
        [
          choiceField("Symmetrie", even ? ["achsensymmetrisch zur y-Achse", "punktsymmetrisch zum Ursprung"] : ["punktsymmetrisch zum Ursprung", "achsensymmetrisch zur y-Achse"], 0),
          numberField(`f(${fmt(x, 0)}) =`, a * power(x, n), "", 0, { slips: [{ value: -a * power(x, n), hint: "Achte auf das Vorzeichen: Eine negative Zahl hoch eine ungerade Zahl bleibt negativ." }] }),
        ],
        "Gerader Exponent: f(−x) = f(x); ungerader Exponent: f(−x) = −f(x).",
        `n = ${n} ist ${even ? "gerade" : "ungerade"}. f(${fmt(x, 0)}) = ${fmt(a, 0)} · (${fmt(x, 0)})${sup(n)} = ${fmt(a, 0)} · ${fmt(power(x, n), 0)}.`,
        `<strong>${even ? "achsensymmetrisch zur y-Achse" : "punktsymmetrisch zum Ursprung"}</strong>, f(${fmt(x, 0)}) = <strong>${fmt(a * power(x, n), 0)}</strong>.`,
        { a, n, x },
      );
    }
    const a = rng.pick([-3, -2, 2, 3]);
    const p = 2;
    const y = a * 8;
    return task(
      2,
      "",
      `Ein Graph ist punktsymmetrisch zum Ursprung und gehört zu einer Funktion f(x) = a · x³. Er verläuft durch den Punkt (${p} | ${fmt(y, 0)}). Bestimme a und den Funktionswert an der Stelle −${p}.`,
      [numberField("a =", a, "", 0), numberField(`f(${MINUS}${p}) =`, -y, "", 0, { slips: [{ value: y, hint: "Punktsymmetrie: f(−x) = −f(x)." }] })],
      "",
      `${fmt(y, 0)} = a · ${p}³ = 8a ⇒ a = ${fmt(a, 0)}.`,
      `<strong>a = ${fmt(a, 0)}</strong>; wegen der Punktsymmetrie ist f(${MINUS}${p}) = −f(${p}) = <strong>${fmt(-y, 0)}</strong>.`,
      { a },
    );
  },
};

const exShape: ExerciseGenerator = {
  id: "pf-verlauf",
  make(rng, level) {
    if (level === 1) {
      const x = rng.pick([0.2, 0.4, 0.5, 0.8]);
      const n1 = rng.pick([2, 3]);
      const n2 = n1 + 2;
      return task(
        1,
        `Berechne x${sup(n1)} und x${sup(n2)} für x = ${fmt(x, 1)}. Welcher Graph verläuft für 0 < x < 1 weiter unten?`,
        "",
        [
          numberField(`x${sup(n1)} =`, power(x, n1), "", 5),
          numberField(`x${sup(n2)} =`, power(x, n2), "", 5),
          choiceField("weiter unten für 0 < x < 1", [`y = x${sup(n2)}`, `y = x${sup(n1)}`], 0),
        ],
        "Eine Zahl zwischen 0 und 1 wird mit jeder Multiplikation mit sich selbst kleiner.",
        `${fmt(x, 1)}${sup(n1)} = ${fmt(power(x, n1), 5)}, ${fmt(x, 1)}${sup(n2)} = ${fmt(power(x, n2), 5)}.`,
        `Für 0 < x < 1 liegt <strong>y = x${sup(n2)}</strong> unter y = x${sup(n1)}.`,
        { x, n1 },
      );
    }
    const x = rng.pick([1.5, 2, 2.5, 0.5]);
    const d = power(x, 4) - power(x, 2);
    return task(
      2,
      "",
      `Für welche x liegt der Graph von y = x⁴ oberhalb von y = x²? Berechne zur Kontrolle die Differenz x⁴ − x² an der Stelle x = ${fmt(x, 1)}.`,
      [
        choiceField("x⁴ > x² gilt für", ["|x| > 1", "x > 1", "|x| < 1"], 0),
        numberField("x⁴ − x² =", d, "", 4),
      ],
      "",
      `x⁴ − x² = x² · (x² − 1) ist positiv, wenn x² > 1, also |x| > 1; die Graphen sind achsensymmetrisch.`,
      `<strong>|x| > 1</strong>; an der Stelle ${fmt(x, 1)}: ${fmt(power(x, 4), 4)} − ${fmt(power(x, 2), 4)} = <strong>${fmt(d, 4)}</strong>.`,
      { x },
    );
  },
};

const PERFECT: Array<[number, number]> = [
  [3, 2], [3, 3], [3, 4], [3, 5], [4, 2], [4, 3], [5, 2], [6, 2], [3, 10],
];

const exRootValue: ExerciseGenerator = {
  id: "pf-wurzel-wert",
  make(rng, level) {
    if (level === 1) {
      const [n, b] = rng.pick(PERFECT);
      const a = power(b, n);
      return task(
        1,
        `Berechne ohne Taschenrechner ${rootHtml(n, fmt(a, 0))}.`,
        "",
        [numberField("Ergebnis", b, "", 0, { slips: [{ value: a / n, hint: "Die n-te Wurzel ist nicht a : n, sondern die Zahl, deren n-te Potenz a ergibt." }] })],
        "ⁿ√a ist die nicht negative Zahl, deren n-te Potenz a ergibt.",
        `${b}${sup(n)} = ${fmt(a, 0)}.`,
        `${rootHtml(n, fmt(a, 0))} = <strong>${b}</strong>.`,
        { n, b },
      );
    }
    const V = rng.pick([20, 30, 50, 75, 100, 150]);
    return task(
      2,
      "",
      `Ein würfelförmiger Behälter soll genau ${V} Liter (${V} dm³) fassen. Wie lang muss eine Innenkante sein? Runde auf zwei Nachkommastellen.`,
      [numberField("Kantenlänge", V ** (1 / 3), "dm", 2, { slips: [{ value: Math.sqrt(V), hint: "Für das Volumen eines Würfels gilt V = a³: Du brauchst die dritte Wurzel." }, { value: V / 3, hint: "Teilen durch 3 ist keine dritte Wurzel." }] })],
      "",
      `V = a³ ⇒ a = ${rootHtml(3, V)}.`,
      `a ≈ <strong>${fmt(V ** (1 / 3), 2)} dm</strong> (Probe: ${fmt(V ** (1 / 3), 2)}³ ≈ ${fmt(roundCube(V), 1)} dm³).`,
      { V },
    );
  },
};

function roundCube(V: number): number {
  const a = Math.round(V ** (1 / 3) * 100) / 100;
  return a ** 3;
}

const exPowerEquation: ExerciseGenerator = {
  id: "pf-gleichung",
  make(rng, level) {
    if (level === 1) {
      const n = rng.pick([2, 4, 6]);
      const b = n === 6 ? 2 : rng.int(2, n === 4 ? 4 : 9);
      const c = power(b, n);
      return task(
        1,
        `Löse die Gleichung x${sup(n)} = ${fmt(c, 0)} und gib alle Lösungen an.`,
        "",
        [numberField("x₁ =", -b, "", 0), numberField("x₂ =", b, "", 0)],
        "Bei geradem Exponenten und positiver rechter Seite gibt es zwei Lösungen: x = ±ⁿ√c.",
        `x = ±${rootHtml(n, fmt(c, 0))} = ±${b}.`,
        `<strong>x₁ = ${MINUS}${b}</strong>, <strong>x₂ = ${b}</strong>.`,
        { n, b },
        { anyOrder: [0, 1] },
      );
    }
    const n = rng.pick([3, 5]);
    const b = n === 5 ? rng.pick([2, 3]) : rng.int(2, 5);
    const k = rng.pick([2, 3, 4]);
    const d = rng.int(-9, 9);
    const sign = rng.pick([-1, 1]);
    const rhs = k * sign * power(b, n) + d;
    const sol = powerEquation(n, (rhs - d) / k)[0];
    return task(
      2,
      "",
      `Löse die Gleichung ${k}x${sup(n)} ${d >= 0 ? "+" : MINUS} ${Math.abs(d)} = ${fmt(rhs, 0)} und begründe mit einer Skizze, warum es genau eine Lösung gibt.`,
      [numberField("x =", sol, "", 2, { slips: [{ value: -sol, hint: "Bei ungeradem Exponenten behält die Lösung das Vorzeichen der rechten Seite." }] })],
      "",
      `${k}x${sup(n)} = ${fmt(rhs - d, 0)} ⇒ x${sup(n)} = ${fmt((rhs - d) / k, 0)}. Der Graph von y = x${sup(n)} ist streng monoton steigend und trifft jede waagrechte Gerade genau einmal.`,
      `<strong>x = ${fmt(sol, 2)}</strong>.`,
      { n, b, k, d, sign },
    );
  },
};

const exConvert: ExerciseGenerator = {
  id: "pf-umwandeln",
  make(rng, level) {
    const n = rng.pick([2, 3, 4, 5]);
    let m = rng.pick([1, 2, 3, 4]);
    if (m % n === 0) m += 1;
    if (level === 1) {
      return task(
        1,
        `Schreibe ${rootHtml(n, `x${sup(m)}`)} (x > 0) als Potenz mit rationalem Exponenten. Gib den Exponenten als Bruch oder Dezimalzahl an.`,
        "",
        [numberField("Exponent", m / n, "", 3, { tolerance: 0.002, slips: [{ value: n / m, hint: "Der Wurzelexponent steht im Nenner: ⁿ√(xᵐ) = x hoch m/n." }] })],
        `${rootHtml("n", "x<sup>m</sup>")} = x<sup>m/n</sup>`,
        `Wurzelexponent ${n} in den Nenner, Hochzahl ${m} in den Zähler.`,
        `${rootHtml(n, `x${sup(m)}`)} = x${expHtml(m, n)}, Exponent <strong>${fmt(m / n, 3)}</strong>.`,
        { n, m },
      );
    }
    const s = rng.int(2, 3);
    const x = power(s, n);
    return task(
      2,
      "",
      `Schreibe x${expHtml(m, n)} in Wurzelschreibweise und berechne den Wert für x = ${x}.`,
      [
        choiceField("Wurzelschreibweise", [`${rootSign(n)}(x${sup(m)})`, `${rootSign(m)}(x${sup(n)})`, `(x${sup(m)}) : ${n}`], 0),
        numberField("Wert", power(s, m), "", 0),
      ],
      "",
      `x${expHtml(m, n)} = ${rootHtml(n, `x${sup(m)}`)} = (${rootHtml(n, "x")})${sup(m)}; ${rootHtml(n, x)} = ${s}.`,
      `${rootSign(n)}(x${sup(m)}), Wert ${s}${sup(m)} = <strong>${power(s, m)}</strong>.`,
      { n, m, s },
    );
  },
};

const BASES: Array<[number, number, number]> = [
  [8, 3, 2], [27, 3, 3], [16, 4, 2], [32, 5, 2], [64, 3, 4], [81, 4, 3], [125, 3, 5], [64, 6, 2],
];

const exValue: ExerciseGenerator = {
  id: "pf-wert",
  make(rng, level) {
    const [a, n, r] = rng.pick(BASES);
    const m = rng.pick([1, 2, 3].filter((k) => k % n !== 0));
    const sign = level === 1 ? 1 : -1;
    const val = power(r, sign * m);
    return task(
      level,
      `Berechne ohne Taschenrechner ${a}${expHtml(m, n)}.`,
      `Berechne ohne Taschenrechner ${a}${expHtml(-m, n)} und gib das Ergebnis als Dezimalzahl an.`,
      [numberField("Ergebnis", val, "", 4, { slips: [{ value: (a * m) / n, hint: "Der Exponent ist keine Multiplikation: Zuerst die n-te Wurzel ziehen, dann potenzieren." }, { value: -power(r, m), hint: "Ein negativer Exponent bedeutet den Kehrwert, kein negatives Ergebnis." }] })],
      `a<sup>m/n</sup> = (${rootHtml("n", "a")})<sup>m</sup>`,
      `${rootHtml(n, a)} = ${r}; ${r}${sup(m)} = ${power(r, m)}${sign < 0 ? `, Kehrwert wegen des negativen Exponenten` : ""}.`,
      `${a}${expHtml(sign * m, n)} = <strong>${fmt(val, 4)}</strong>.`,
      { a, n, m },
    );
  },
};

const FRACS: Array<[number, number]> = [
  [1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 6], [5, 6], [3, 2], [-1, 2], [-1, 3],
];

const exLaws: ExerciseGenerator = {
  id: "pf-gesetze",
  make(rng, level) {
    const [p, q] = rng.pick(FRACS);
    let [r, s] = rng.pick(FRACS);
    if (p * s === q * r) [r, s] = [1, 1];
    if (level === 1) {
      const e = p / q + r / s;
      return task(
        1,
        `Fasse zusammen (x > 0): x${expHtml(p, q)} · x${expHtml(r, s)} = x<sup>?</sup>. Gib den Exponenten als Bruch oder Dezimalzahl an.`,
        "",
        [numberField("Exponent", e, "", 3, { tolerance: 0.002, slips: [{ value: (p / q) * (r / s), hint: "Beim Multiplizieren gleicher Basen werden die Exponenten addiert, nicht multipliziert." }] })],
        "xʳ · xˢ = xʳ⁺ˢ",
        `${fmt(p / q, 3)} + ${paren(r / s, 3)} = ${fmt(e, 3)}.`,
        `x${expHtml(asFraction(e)[0], asFraction(e)[1])}: Exponent <strong>${fmt(e, 3)}</strong>.`,
        { p, q, r, s },
      );
    }
    const e = 2 / 3 + p / q - r / s;
    return task(
      2,
      "",
      `Vereinfache für x > 0 in fortlaufender Rechnung: ${rootHtml(3, "x²")} · x${expHtml(p, q)} : x${expHtml(r, s)}. Gib den Exponenten des Ergebnisses als Bruch oder Dezimalzahl an.`,
      [numberField("Exponent", e, "", 3, { tolerance: 0.002, slips: [{ value: 2 / 3 + p / q + r / s, hint: "Beim Dividieren wird der Exponent subtrahiert." }, { value: 3 / 2 + p / q - r / s, hint: "∛(x²) = x hoch 2/3, nicht 3/2." }] })],
      "",
      `${rootHtml(3, "x²")} = x${expHtml(2, 3)}; Exponent: ${fmt(2 / 3, 3)} + ${paren(p / q, 3)} − ${paren(r / s, 3)}.`,
      `Ergebnis x${expHtml(asFraction(e)[0], asFraction(e)[1])}, Exponent <strong>${fmt(e, 3)}</strong>.`,
      { p, q, r, s },
    );
  },
};

const exSimplify: ExerciseGenerator = {
  id: "pf-vereinfachen",
  make(rng, level) {
    if (level === 1) {
      const [a, n, root] = rng.pick(BASES);
      const k = rng.int(1, 2);
      const val = power(root, 1) * power(a, k);
      return task(
        1,
        `Berechne mit den Potenzgesetzen: ${a}${expHtml(1, n)} · ${a}${expHtml(k, 1)}.`,
        "",
        [numberField("Ergebnis", val, "", 0, { slips: [{ value: power(a, k), hint: "Der erste Faktor ist nicht 1, sondern die n-te Wurzel der Basis." }] })],
        "Rechne die Wurzel zuerst aus oder addiere die Exponenten.",
        `${a}${expHtml(1, n)} = ${rootHtml(n, a)} = ${root}; ${a}${expHtml(k, 1)} = ${fmt(power(a, k), 0)}.`,
        `${root} · ${fmt(power(a, k), 0)} = <strong>${fmt(val, 0)}</strong>.`,
        { a, n, k },
      );
    }
    const [m, n] = rng.pick([[3, 4], [2, 3], [3, 2], [4, 3]]);
    const t = rng.pick([1, 2]);
    const e = t / 2 + 1 / 2;
    const x = 16;
    return task(
      2,
      "",
      `Vereinfache für a > 0: (a${expHtml(m, n)})${expHtml(t * n, 2 * m)} · ${rootHtml(2, "a")}. Berechne den Wert für a = ${x}.`,
      [
        choiceField("Ergebnis", e === 1 ? ["a", "a²", "√a"] : [`a${expText(Math.round(e * 2), 2)}`, "a", `a${expText(Math.round(e * 2) + 1, 2)}`], 0),
        numberField("Wert", x ** e, "", 0),
      ],
      "",
      `(a${expHtml(m, n)})${expHtml(t * n, 2 * m)} = a${expHtml(t, 2)} (Exponenten multiplizieren), dazu ${rootHtml(2, "a")} = a${expHtml(1, 2)}.`,
      `Exponent ${fmt(t / 2, 1)} + 0,5 = ${fmt(e, 1)}: Wert ${x}${expHtml(Math.round(e * 2), 2)} = <strong>${fmt(x ** e, 0)}</strong>.`,
      { m, n, t },
    );
  },
};

// ─── Lektionen LB 5 ─────────────────────────────────────────────────────────

export const STAGE_5_DRAFTS: LessonDraft[] = [
  {
    id: "pf-1-graphen",
    section: "5",
    title: "Potenzfunktionen x ↦ a · xⁿ",
    subtitle: "Verlauf und Symmetrie in Abhängigkeit von a und n",
    whyItMatters: "Potenzfunktionen sind die Bausteine vieler Funktionen. Am Exponenten erkennst du sofort Symmetrie und Verlauf.",
    explanationHtml: `<p>Funktionen mit Termen der Form <strong>a · xⁿ</strong> (n natürliche Zahl, a ≠ 0) heißen Potenzfunktionen. Alle Graphen gehen durch den Ursprung und durch (1 | a).</p>
<ul><li><strong>n gerade</strong> (2, 4, 6, …): Der Graph ist <strong>achsensymmetrisch zur y-Achse</strong>, denn f(−x) = f(x). Für a &gt; 0 liegt er oberhalb der x-Achse und verläuft parabelähnlich.</li><li><strong>n ungerade</strong> (1, 3, 5, …): Der Graph ist <strong>punktsymmetrisch zum Ursprung</strong>, denn f(−x) = −f(x). Für a &gt; 0 verläuft er von links unten nach rechts oben.</li><li>Ein negatives a spiegelt den Graphen an der x-Achse; |a| streckt oder staucht ihn.</li><li>Je größer n, desto flacher verläuft der Graph für |x| &lt; 1 und desto steiler für |x| &gt; 1.</li></ul>
<div class="example"><strong>Beispiele:</strong> y = x⁴ ist achsensymmetrisch; für 0 &lt; x &lt; 1 liegt er unter y = x², zum Beispiel 0,5⁴ = 0,0625 &lt; 0,25 = 0,5².<br>y = −0,5 · x³ ist punktsymmetrisch zum Ursprung und fällt von links oben nach rechts unten; f(2) = −4 und f(−2) = 4.</div>
<div class="merke"><strong>Merke:</strong> Gerader Exponent: achsensymmetrisch zur y-Achse. Ungerader Exponent: punktsymmetrisch zum Ursprung. Das Vorzeichen von a entscheidet über oben und unten.</div>`,
    formulas: [
      { name: "Achsensymmetrie", html: "f(−x) = f(x)", quantities: "bei geradem n" },
      { name: "Punktsymmetrie", html: "f(−x) = −f(x)", quantities: "bei ungeradem n" },
    ],
    quiz: Q(
      "Welche Symmetrie hat der Graph von y = 2x⁵?",
      "punktsymmetrisch zum Ursprung",
      "achsensymmetrisch zur y-Achse",
      "keine Symmetrie",
      "Der Exponent 5 ist ungerade: f(−x) = 2 · (−x)⁵ = −2x⁵ = −f(x).",
    ),
    lab: labPowerGraphs,
    exercises: [exSymmetry, exShape],
    celebrationMessage: "Du beschreibst Verlauf und Symmetrie von Potenzfunktionen.",
  },
  {
    id: "pf-2-wurzel-gleichung",
    section: "5",
    title: "Die n-te Wurzel und Gleichungen xⁿ = c",
    subtitle: "Wie viele Lösungen es gibt, zeigt eine Skizze",
    whyItMatters: "Aus dem Volumen eines Würfels die Kante zu bestimmen heißt, die Gleichung a³ = V zu lösen. Dafür brauchst du die dritte Wurzel.",
    explanationHtml: `<p>Für a ≥ 0 und eine natürliche Zahl n ≥ 2 ist die <strong>n-te Wurzel</strong> ${rootHtml("n", "a")} die nicht negative Zahl, deren n-te Potenz a ergibt. So ist ${rootHtml(3, 125)} = 5, denn 5³ = 125.</p>
<p>Gleichungen, die sich auf die Form <strong>xⁿ = c</strong> bringen lassen, löst du so:</p>
<ul><li><strong>n gerade:</strong> Für c &gt; 0 gibt es zwei Lösungen x = ±${rootHtml("n", "c")}, für c = 0 nur x = 0, für c &lt; 0 keine Lösung.</li><li><strong>n ungerade:</strong> Es gibt genau eine Lösung: x = ${rootHtml("n", "c")} für c ≥ 0 und x = −${rootHtml("n", "|c|")} für c &lt; 0.</li></ul>
<p>Die Skizze erklärt die Anzahl: Die waagrechte Gerade y = c schneidet den Graphen von y = xⁿ zweimal, einmal oder gar nicht.</p>
<div class="example"><strong>Beispiele:</strong> x⁴ = 81 ⇒ x = −3 oder x = 3.<br>x³ = −8 ⇒ x = −${rootHtml(3, 8)} = −2.<br>2x⁶ + 4 = 2 ⇒ x⁶ = −1: keine Lösung.</div>
<div class="merke"><strong>Merke:</strong> Erst nach xⁿ auflösen, dann n und das Vorzeichen von c prüfen. Bei geradem n das ± nicht vergessen.</div>`,
    formulas: [
      { name: "n-te Wurzel", html: `${rootHtml("n", "a")} = b ⇔ bⁿ = a und b ≥ 0`, quantities: "a ≥ 0" },
      { name: "Gleichung xⁿ = c", html: `x = ±${rootHtml("n", "c")} (n gerade, c &gt; 0)`, quantities: "bei ungeradem n genau eine Lösung" },
    ],
    quiz: Q(
      "Wie viele Lösungen hat x⁴ = 16?",
      "zwei: −2 und 2",
      "eine: 2",
      "vier",
      "Der Exponent ist gerade und 16 positiv: Die Gerade y = 16 schneidet y = x⁴ zweimal, bei −2 und 2.",
    ),
    lab: labPowerEquation,
    exercises: [exRootValue, exPowerEquation],
    celebrationMessage: "Du löst Gleichungen der Form xⁿ = c und begründest die Anzahl der Lösungen.",
  },
  {
    id: "pf-3-rationale-exponenten",
    section: "5",
    title: "Potenzen mit rationalen Exponenten",
    subtitle: "Wurzeln als Potenzen schreiben und umgekehrt",
    whyItMatters: "Als Potenz geschrieben gehorchen Wurzeln denselben Rechengesetzen wie alle Potenzen. Viele Rechnungen werden dadurch kürzer.",
    explanationHtml: `<p>Für a &gt; 0, eine ganze Zahl m und eine natürliche Zahl n ≥ 2 vereinbart man:</p>
<p class="formula-line">a<sup>1/n</sup> = ${rootHtml("n", "a")} und a<sup>m/n</sup> = ${rootHtml("n", "a<sup>m</sup>")} = (${rootHtml("n", "a")})<sup>m</sup></p>
<p>Ein Bruch im Exponenten ist also nur eine <strong>andere Schreibweise für eine Wurzel</strong>: Der Nenner ist der Wurzelexponent, der Zähler die Hochzahl. Ein negativer Exponent bedeutet wie bisher den Kehrwert.</p>
<div class="example"><strong>Beispiele:</strong> 8<sup>2/3</sup> = (${rootHtml(3, 8)})² = 2² = 4.<br>16<sup>3/4</sup> = (${rootHtml(4, 16)})³ = 2³ = 8.<br>27<sup>−1/3</sup> = 1 : ${rootHtml(3, 27)} = 1/3.<br>${sqrtHtml("x³")} = x<sup>3/2</sup> für x ≥ 0.</div>
<div class="merke"><strong>Merke:</strong> a<sup>m/n</sup> = ${rootHtml("n", "a<sup>m</sup>")}. Zum Rechnen ohne Taschenrechner erst die Wurzel ziehen, dann potenzieren.</div>`,
    formulas: [
      { name: "Rationaler Exponent", html: `a<sup>m/n</sup> = ${rootHtml("n", "a<sup>m</sup>")}`, quantities: "a &gt; 0, n ≥ 2" },
      { name: "Negativer Exponent", html: "a<sup>−m/n</sup> = 1 : a<sup>m/n</sup>", quantities: "a &gt; 0" },
    ],
    quiz: Q(
      "Welchen Wert hat 8^(2/3)?",
      "4",
      "16/3 (etwa 5,33)",
      "2",
      "8^(2/3) = (∛8)² = 2² = 4. Der Exponent wird nicht mit 8 multipliziert, und ∛8 = 2 ist erst der Zwischenschritt.",
    ),
    lab: labRationalExponent,
    exercises: [exConvert, exValue],
    celebrationMessage: "Du wechselst sicher zwischen Wurzel- und Potenzschreibweise.",
  },
  {
    id: "pf-4-rechengesetze",
    section: "5",
    title: "Rechnen mit Potenzen und Wurzeln",
    subtitle: "Die Potenzgesetze gelten auch für rationale Exponenten",
    whyItMatters: "Mit den Potenzgesetzen fasst du lange Produkte und Quotienten aus Wurzeln und Potenzen in wenigen klaren Schritten zusammen.",
    explanationHtml: `<p>Für a, b &gt; 0 und rationale Exponenten r, s gelten die bekannten Potenzgesetze:</p>
<ul><li>a<sup>r</sup> · a<sup>s</sup> = a<sup>r + s</sup></li><li>a<sup>r</sup> : a<sup>s</sup> = a<sup>r − s</sup></li><li>(a<sup>r</sup>)<sup>s</sup> = a<sup>r · s</sup></li><li>a<sup>r</sup> · b<sup>r</sup> = (a · b)<sup>r</sup></li></ul>
<p>Schreibe zuerst alle Wurzeln als Potenzen, achte auf gleiche Basen und rechne mit den Exponenten. Am Ende kannst du das Ergebnis wieder als Wurzel schreiben.</p>
<div class="example"><strong>Beispiele:</strong> ${sqrtHtml("x")} · ${rootHtml(3, "x")} = x<sup>1/2</sup> · x<sup>1/3</sup> = x<sup>5/6</sup>.<br>${rootHtml(3, "x²")} : x<sup>1/6</sup> = x<sup>2/3 − 1/6</sup> = x<sup>1/2</sup> = ${sqrtHtml("x")}.<br>(a<sup>3/4</sup>)<sup>2/3</sup> = a<sup>1/2</sup>.</div>
<div class="merke"><strong>Merke:</strong> Gleiche Basis: beim Multiplizieren Exponenten addieren, beim Dividieren subtrahieren, beim Potenzieren multiplizieren.</div>`,
    formulas: [
      { name: "Multiplizieren", html: "a<sup>r</sup> · a<sup>s</sup> = a<sup>r + s</sup>", quantities: "a &gt; 0" },
      { name: "Dividieren", html: "a<sup>r</sup> : a<sup>s</sup> = a<sup>r − s</sup>", quantities: "a &gt; 0" },
      { name: "Potenzieren", html: "(a<sup>r</sup>)<sup>s</sup> = a<sup>r · s</sup>", quantities: "a &gt; 0" },
    ],
    quiz: Q(
      "Was ergibt x^(1/2) · x^(1/3) für x > 0?",
      "x^(5/6)",
      "x^(1/6)",
      "x^(2/5)",
      "Gleiche Basis: Exponenten addieren, 1/2 + 1/3 = 3/6 + 2/6 = 5/6. Multipliziert ergäbe sich 1/6, und Zähler und Nenner getrennt zu addieren ist falsch.",
    ),
    lab: labPowerLaws,
    exercises: [exLaws, exSimplify],
    celebrationMessage: "Du fasst Produkte und Quotienten mit Potenzen und Wurzeln zusammen.",
  },
];
