import { fmt, paren, point, shifted } from "../exercises/format";
import type { Rng } from "../exercises/rng";
import {
  commonKind,
  commonPoints,
  degreeCoefficients,
  excludedZero,
  factorFromPoint,
  factoredTerm,
  floodCoefficients,
  floodModel,
  formCoefficients,
  globalBehaviour,
  globalText,
  inequalityPieces,
  inequalityZeros,
  multiplicityCoefficients,
  multiplicityText,
  paramCritical,
  paramRoots,
  polyDegree,
  polyTerm,
  signIntervals,
  solutionText,
  symmetryCoefficients,
  symmetryOf,
  zeroList,
} from "../lab/views-ganzrational";
import type { ExerciseTask, Lesson, Stage } from "../model/types";
import { choiceField, numberField } from "./helpers";

const STAGE_ID = "stage-2-ganzrational";
const LEHRPLAN = "M11 LB 2 (T) · M11 LB 2 (NT)";

// ─── Hilfsfunktionen ────────────────────────────────────────────────────────

/** A non-zero integer in [−max, max]. */
function nonZero(rng: Rng, max: number): number {
  return rng.int(1, max) * rng.sign();
}

/** The zero of the multiplicity lab as text: "−2 (doppelt)". */
function zeroText(x: number, mult: number): string {
  return `${fmt(x)} (${multiplicityText(mult)})`;
}

/** A factor (x − r) with the value put in: `factorAt(-3, 4)` → "(4 + 3)". */
function factorAt(r: number, x: number): string {
  if (r === 0) return `(${fmt(x)})`;
  return `(${fmt(x)} ${r < 0 ? "+" : "−"} ${fmt(Math.abs(r))})`;
}

/** The sign chart of a term with the given zeros as one line. */
function signChart(zeros: Array<{ x: number; mult: number }>, a: number): string {
  const signs = signIntervals(zeros, a);
  const parts: string[] = [];
  for (let i = 0; i < signs.length; i++) {
    const lo = i === 0 ? "−∞" : fmt(zeros[i - 1].x);
    const hi = i === signs.length - 1 ? "∞" : fmt(zeros[i].x);
    parts.push(`(${lo}; ${hi}): ${signs[i] > 0 ? "+" : "−"}`);
    if (i < zeros.length) parts.push(`${fmt(zeros[i].x)}: 0`);
  }
  return parts.join(" | ");
}

// ─── Lektion g1: Begriff, Grad, Koeffizienten ──────────────────────────────

const g1: Lesson = {
  id: "g1-ganzrational",
  stageId: STAGE_ID,
  stepNumber: 1,
  title: "Ganzrationale Funktionen: Begriff, Grad und Koeffizienten",
  subtitle: "Was Leitkoeffizient und Absolutglied bedeuten",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}: ganzrationale Funktionen, Grad, Koeffizienten, maximale Definitionsmenge`,
  whyItMatters:
    "Der Verbrauch einer Maschine, der Wasserstand eines Flusses oder der Weg eines Balls lassen sich ganzrational beschreiben. Wer Grad, Leitkoeffizient und Absolutglied sicher liest, erkennt sofort, ob ein Modell die Realität treffen kann.",
  explanationHtml: `
    <p>Eine Funktion, deren Term sich in der Form <strong>x ↦ aₙ·xⁿ + aₙ₋₁·xⁿ⁻¹ + … + a₁·x + a₀</strong> schreiben lässt, heißt <strong>ganzrationale Funktion</strong>. Es gibt nur ganze Potenzen von x und keinen Nenner; der Graph ist eine Polynomfunktion.</p>
    <ul>
      <li><strong>Grad n:</strong> Die höchste Potenz, die vorkommt. Bei f(x) = 3x⁴ − 2x³ + x − 5 ist der Grad 4.</li>
      <li><strong>Koeffizienten a₀, a₁, …:</strong> Die Zahlen vor den Potenzen. Hier a₄ = 3, a₃ = −2, a₁ = 1 und a₀ = −5.</li>
      <li><strong>Leitkoeffizient aₙ:</strong> Der Koeffizient der höchsten Potenz, hier a₄ = 3. Er sagt, wie stark der Graph nach oben oder unten wächst.</li>
      <li><strong>Absolutglied a₀:</strong> Der Koeffizient ohne x. Für x = 0 fällt der Term weg, also gilt f(0) = a₀: Der Graph schneidet die y-Achse im Punkt (0 | a₀).</li>
    </ul>
    <p>Der Grad hängt von der <strong>Schreibweise</strong> ab: x² − x² + 3 hat den Grad 0, denn x² − x² ist null. Erst das Ausklammern macht den Grad sichtbar. Grad 0 bedeutet eine konstante Funktion, Grad 1 eine Gerade.</p>
    <p>Die <strong>maximale Definitionsmenge</strong> einer ganzrationalen Funktion ist immer 𝔻 = ℝ: Im Nenner steht nichts, was null werden könnte. Eine gebrochenrationale Funktion wie f(x) = 1 : (x − 2) ist deshalb <strong>keine</strong> ganzrationale Funktion, denn bei x = 2 ist sie nicht definiert.</p>
    <div class="example">f(x) = 3x⁴ − 2x³ + x − 5: Grad 4, Leitkoeffizient a₄ = 3, Absolutglied a₀ = −5, Definitionsmenge 𝔻 = ℝ. Der Graph schneidet die y-Achse im Punkt (0 | −5).</div>
    <div class="merke"><strong>Merke:</strong> Der Grad ist die höchste noch vorkommende Potenz. Der Leitkoeffizient steht vor der höchsten Potenz, das Absolutglied ist der Wert an der Stelle x = 0. Jede ganzrationale Funktion ist auf ganz 𝕎 definiert.</div>
  `,
  formulas: [
    {
      name: "Allgemeine Form",
      html: "f(x) = aₙ·xⁿ + aₙ₋₁·xⁿ⁻¹ + … + a₁·x + a₀",
      quantities: "aₙ Leitkoeffizient, a₀ Absolutglied, n Grad",
    },
    {
      name: "Grad und Absolutglied",
      html: "Grad n: höchste Potenz mit aₙ ≠ 0; f(0) = a₀",
      quantities: "a₀ ist der y-Achsenabschnitt des Graphen",
    },
    {
      name: "Definitionsmenge",
      html: "𝔻 = ℝ",
      quantities: "bei ganzrationalen Funktionen immer ganz 𝕎",
    },
  ],
  quiz: {
    question: "Die ganzrationale Funktion f hat den Term f(x) = 2x³ − 5x + 1. Welche Aussage ist richtig?",
    options: [
      "Der Grad ist 3, der Leitkoeffizient ist 2 und das Absolutglied ist 1.",
      "Der Grad ist 3, der Leitkoeffizient ist 3 und das Absolutglied ist 2.",
      "Der Grad ist 2, der Leitkoeffizient ist 5 und das Absolutglied ist 1.",
    ],
    correctIndex: 0,
    explanation:
      "Die höchste vorkommende Potenz ist x³, also ist der Grad 3. Der Koeffizient vor x³ ist der Leitkoeffizient a₃ = 2. Der Koeffizient ohne x ist das Absolutglied a₀ = 1; für x = 0 bleibt genau dieser Wert übrig.",
  },
  lab: {
    kind: "poly-degree",
    title: "Labor: Grad, Leitkoeffizient und Absolutglied",
    intro:
      "Stelle mit den fünf Reglern eine ganzrationale Funktion zusammen. Der Graph, der Term und die Zerlegung in Grad, Leitkoeffizient und Absolutglied werden sofort neu berechnet. Ziehe den Punkt auf der y-Achse, um das Absolutglied zu verändern.",
    params: [
      { type: "range", key: "a4", label: "Koeffizient von x⁴", unit: "", min: -3, max: 3, step: 1, value: 1, digits: 0 },
      { type: "range", key: "a3", label: "Koeffizient von x³", unit: "", min: -3, max: 3, step: 1, value: -1, digits: 0 },
      { type: "range", key: "a2", label: "Koeffizient von x²", unit: "", min: -3, max: 3, step: 1, value: 0, digits: 0 },
      { type: "range", key: "a1", label: "Koeffizient von x", unit: "", min: -6, max: 6, step: 1, value: 2, digits: 0 },
      { type: "range", key: "a0", label: "Absolutglied a₀", unit: "", min: -6, max: 6, step: 1, value: -3, digits: 0 },
    ],
    readouts: [
      {
        key: "term",
        label: "Funktionsterm",
        emphasis: true,
        compute: (v) => `f(x) = ${polyTerm(degreeCoefficients(v))}`,
      },
      {
        key: "grad",
        label: "Grad",
        compute: (v) => {
          const degree = polyDegree(degreeCoefficients(v));
          return degree < 0 ? "nicht definiert: Nullpolynom" : `Grad ${degree}`;
        },
      },
      {
        key: "leit",
        label: "Leitkoeffizient",
        compute: (v) => {
          const coeffs = degreeCoefficients(v);
          const degree = polyDegree(coeffs);
          return degree < 0 ? "keiner" : `a${["₀", "¹", "²", "³", "⁴"][degree]} = ${fmt(coeffs[degree])}`;
        },
      },
      { key: "absolut", label: "Absolutglied", compute: (v) => v.a0 },
      { key: "dm", label: "Definitionsmenge", compute: () => "𝔻 = ℝ" },
    ],
    goals: [
      {
        id: "grad3",
        text: "Erzeuge eine ganzrationale Funktion vom Grad 3 mit dem Leitkoeffizienten −2: Der Koeffizient von x⁴ muss verschwinden.",
        check: (v) => v.a4 === 0 && v.a3 === -2,
      },
      {
        id: "verschwunden",
        text: "Der Term x⁴ − 3x² + 2 soll entstehen: Die Koeffizienten von x³ und von x verschwinden.",
        check: (v) => v.a4 === 1 && v.a3 === 0 && v.a2 === -3 && v.a1 === 0 && v.a0 === 2,
      },
      {
        id: "beruehren",
        text: "Der Graph soll die x-Achse bei x = 2 berühren: Der Term x² − 4x + 4 hat dort eine doppelte Nullstelle.",
        check: (v) => v.a4 === 0 && v.a3 === 0 && v.a2 === 1 && v.a1 === -4 && v.a0 === 4,
      },
    ],
  },
  exercises: [
    {
      id: "koeffizienten",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const a3 = rng.pick([1, 2, 3, -1, -2]);
          const a2 = rng.int(-4, 4);
          const a1 = rng.int(-5, 5);
          const a0 = rng.int(-6, 6);
          const coeffs = [a0, a1, a2, a3];
          const term = polyTerm(coeffs);
          return {
            prompt:
              "Der Term einer ganzrationalen Funktion lautet f(x) = " +
              term +
              ". Gib den Grad der Funktion, ihren Leitkoeffizienten und ihr Absolutglied an.",
            given: [`f(x) = ${term}`],
            formulaHint:
              "Grad: höchste vorkommende Potenz; Leitkoeffizient: Koeffizient vor der höchsten Potenz; Absolutglied: Koeffizient ohne x, also f(0).",
            fields: [
              numberField("Grad =", 3, "", 0),
              numberField("Leitkoeffizient a₃ =", a3, "", 0, {
                slips: [{ value: -a3, hint: "Vorzeichen: Der Leitkoeffizient steht so vor der höchsten Potenz, wie er im Term steht." }],
              }),
              numberField("Absolutglied a₀ =", a0, "", 0),
            ],
            steps: [
              `In ${term} kommt die höchste Potenz x³ vor, also ist der Grad 3.`,
              `Vor x³ steht ${fmt(a3)}: Das ist der Leitkoeffizient a₃. Der Koeffizient ohne x ist ${fmt(a0)}: Das Absolutglied a₀.`,
              `<strong>Grad 3, Leitkoeffizient a₃ = ${fmt(a3)}, Absolutglied a₀ = ${fmt(a0)}</strong>`,
            ],
            meta: { a3, a2, a1, a0 },
          };
        }
        const degree = rng.int(1, 4);
        const leading = nonZero(rng, 3);
        const poly: number[] = [rng.int(-4, 4), rng.int(-4, 4), rng.int(-4, 4), rng.int(-4, 4), 0];
        poly[degree] = leading;
        const polyText = polyTerm(poly);
        const labels = ["(1)", "(2)", "(3)", "(4)"];
        return {
          prompt:
            "Nur eine der vier angegebenen Funktionen ist ganzrational. Wähle sie aus und gib ihren Grad an. Alle vier Funktionen sind auf ganz 𝕎 definiert.",
          given: [
            `(1) f(x) = ${polyText}`,
            "(2) g(x) = 1 : (x + 2)",
            "(3) h(x) = √(x² + 1)",
            "(4) k(x) = 2 · 3ˣ",
          ],
          fields: [
            choiceField("Ganzrationale Funktion", labels, 0),
            numberField("Grad =", degree, "", 0),
          ],
          steps: [
            "Bei einer ganzrationalen Funktion stehen nur ganze Potenzen von x im Term: kein Nenner, keine Wurzel, keine Potenz von x.",
            "(2) hat einen Nenner, (3) eine Wurzel, (4) die Variable im Exponenten. Alle drei sind nicht ganzrational.",
            `(1) ist ganzrational. Die höchste Potenz darin ist x${degree === 1 ? "" : ["¹", "²", "³", "⁴"][degree - 1]}.`,
            `<strong>(1) ist ganzrational, Grad ${degree}</strong>`,
          ],
          meta: { degree, leading },
        };
      },
    },
    {
      id: "grad-bestimmen",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const degree = rng.int(1, 4);
          const coeffs = [0, 0, 0, 0, 0];
          coeffs[degree] = nonZero(rng, 3);
          coeffs[0] = rng.int(-5, 5);
          if (degree >= 1) coeffs[1] = rng.int(-4, 4);
          const term = polyTerm(coeffs);
          const options = ["Grad 1", "Grad 2", "Grad 3", "Grad 4"];
          return {
            prompt:
              "Zu welchem Grad gehört die ganzrationale Funktion mit dem Term f(x) = " +
              term +
              "? Wähle den Grad aus und gib zusätzlich den y-Achsenabschnitt an.",
            given: [`f(x) = ${term}`],
            formulaHint:
              "Der Grad ist die höchste Potenz, die im Term vorkommt. Der y-Achsenabschnitt ist f(0): Setze x = 0 ein.",
            fields: [
              choiceField("Grad", options, degree - 1),
              numberField("y-Achsenabschnitt =", coeffs[0], "", 0, {
                slips: [{ value: -coeffs[0], hint: "Vorzeichen: f(0) ist genau das Absolutglied, so wie es im Term steht." }],
              }),
            ],
            steps: [
              `Die höchste Potenz in ${term} ist x${degree === 1 ? "" : ["¹", "²", "³", "⁴"][degree - 1]}.`,
              `Für x = 0 fallen alle Terme mit x weg, es bleibt ${fmt(coeffs[0])}.`,
              `<strong>Grad ${degree}, y-Achsenabschnitt ${fmt(coeffs[0])}</strong>`,
            ],
            meta: { degree },
          };
        }
        const c = rng.pick([2, 3, 4]);
        const k = rng.pick([2, 3]);
        const p = rng.int(1, 4);
        // y = (x² − c)·(x + p) − k·(x² − c) = (x² − c)(x + p − k)
        const inner = p - k;
        const a = inner;
        const b = -c * inner;
        const constant = -c * inner;
        const grade = 3;
        const innerText = inner === 0 ? "x" : inner > 0 ? `x + ${fmt(inner)}` : `x − ${fmt(-inner)}`;
        const term = `(x² − ${fmt(c)})(x + ${fmt(p)}) − ${fmt(k)}(x² − ${fmt(c)})`;
        return {
          prompt:
            "Der Term y = " +
            term +
            " beschreibt einen Graphen. Klammere zuerst aus und bestimme dann den Grad der Funktion sowie ihren y-Achsenabschnitt.",
          given: [`y = ${term}`],
          fields: [
            numberField("Grad =", grade, "", 0, {
              slips: [{ value: 2, hint: "Nach dem Ausklammern steht ein Produkt aus zwei Faktoren: Der Grad ist die Summe der Grade." }],
            }),
            numberField("y-Achsenabschnitt =", constant, "", 0),
          ],
          steps: [
            `Gleiche Terme zusammenfassen: y = (x² − ${fmt(c)})(x + ${fmt(p)} − ${fmt(k)}) = (x² − ${fmt(c)})(${innerText}).`,
            `Ausmultiplizieren: x² · x = x³, der Grad ist also ${grade}.`,
            `Für x = 0 bleibt ${fmt(constant)}.`,
            `<strong>Grad ${grade}, y-Achsenabschnitt ${fmt(constant)}</strong>`,
          ],
          meta: { c, k, p, a, b },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du erkennst ganzrationale Funktionen an ihrem Term und liest Grad, Leitkoeffizient und Absolutglied sicher ab.",
};

// ─── Lektion g2: Nullstellen und Vielfachheit ───────────────────────────────

const g2: Lesson = {
  id: "g2-nullstellen",
  stageId: STAGE_ID,
  stepNumber: 2,
  title: "Nullstellen und Vielfachheit ganzrationaler Funktionen",
  subtitle: "Ausklammern, Vorzeichenwechsel und Berührpunkte",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}: Nullstellen ganzrationaler Funktionen, Vielfachheit, Vorzeichenverhalten, Definitionsmenge`,
  whyItMatters:
    "Nullstellen verraten, wo ein Graph die x-Achse kreuzt oder nur berührt. Ohne sie lässt sich kein Verlauf beschreiben und keine ganzrationale Ungleichung lösen.",
  explanationHtml: `
    <p>Eine <strong>Nullstelle</strong> von f ist eine Zahl x₀ mit f(x₀) = 0. Der Graph schneidet dort die x-Achse. Man findet Nullstellen, indem man den Term <strong>ausklammert</strong>: f(x) = x² − 5x = x · (x − 5) = 0 liefert x = 0 und x = 5. Was übrig bleibt, ist eine Gleichung niedrigeren Grades, die man weiter ausklammert oder mit der Lösungsformel löst.</p>
    <p>Die <strong>Vielfachheit</strong> einer Nullstelle zählt, wie oft der Faktor (x − x₀) im Term steht:</p>
    <ul>
      <li><strong>Vielfachheit 1 (einfach):</strong> Der Graph schneidet die x-Achse, das Vorzeichen wechselt.</li>
      <li><strong>Vielfachheit 2 (doppelt):</strong> Der Graph berührt die x-Achse, das Vorzeichen wechselt nicht.</li>
      <li><strong>Vielfachheit 3 (dreifach):</strong> Der Graph schneidet die x-Achse und wechselt das Vorzeichen, ist dort aber waagrecht.</li>
    </ul>
    <p>Regel für den Vorzeichenwechsel: Er erfolgt genau dann, wenn die Vielfachheit <strong>ungerade</strong> ist. Das Vorzeichenverhalten zwischen den Nullstellen beschreibt den Verlauf des Graphen und ist das Werkzeug für die Lösung ganzrationaler Ungleichungen.</p>
    <p><strong>Definitionsmenge beachten:</strong> Die maximale Definitionsmenge einer ganzrationalen Funktion ist 𝔻 = ℝ. Wird die Funktion nur auf einer kleineren Menge erklärt, etwa 𝔻 = ℝ \ {2}, dann liegt x = 2 nicht in 𝔻 und ist deshalb <strong>keine Nullstelle</strong> von f.</p>
    <div class="example">f(x) = x² − 4x + 4 = (x − 2)²: Die Nullstelle x = 2 hat Vielfachheit 2. Der Graph berührt die x-Achse in (2 | 0), ohne das Vorzeichen zu wechseln: f(1) = 1 &gt; 0 und f(3) = 1 &gt; 0.</div>
    <div class="merke"><strong>Merke:</strong> Ausklammern, dann die Vielfachheit zählen. Ungerade Vielfachheit heißt Schnitt mit Vorzeichenwechsel, gerade Vielfachheit heißt Berührung ohne Vorzeichenwechsel. Eine Nullstelle muss in 𝔻 liegen.</div>
  `,
  formulas: [
    {
      name: "Ausklammern",
      html: "f(x) = x · (x − 5) = 0 ⇒ x = 0 oder x = 5",
      quantities: "ersten Faktor null setzen, dann den zweiten",
    },
    {
      name: "Vielfachheit",
      html: "f(x) = (x − x₀)² · g(x): x₀ ist doppelte Nullstelle",
      quantities: "ungerade Vielfachheit: Vorzeichenwechsel; gerade: Berührung",
    },
    {
      name: "Definitionsmenge",
      html: "𝔻 = ℝ \ {2}: x = 2 ist keine Nullstelle",
      quantities: "nur Stellen aus 𝔻 können Nullstellen sein",
    },
  ],
  quiz: {
    question: "Die Funktion f hat den Term f(x) = (x − 3)²(x + 1). Was gilt?",
    options: [
      "x = 3 ist eine doppelte Nullstelle, der Graph berührt dort die x-Achse.",
      "x = 3 ist eine doppelte Nullstelle, der Graph schneidet dort die x-Achse.",
      "x = −1 ist eine doppelte Nullstelle, der Graph berührt dort die x-Achse.",
    ],
    correctIndex: 0,
    explanation:
      "Der Faktor (x − 3)² steht zweimal im Term, also ist x = 3 doppelt: Der Graph berührt die x-Achse, ohne das Vorzeichen zu wechseln. Der Faktor (x + 1) kommt nur einmal vor, x = −1 ist also eine einfache Nullstelle mit Schnitt.",
  },
  lab: {
    kind: "multiplicity",
    title: "Labor: Nullstellen, Vielfachheit und Vorzeichenverlauf",
    intro:
      "Der Term ist hier schon faktorisiert: f(x) = a·(x − r₁)^{m₁}·(x − r₂)^{m₂}. Stelle die beiden Nullstellen und ihre Vielfachheiten ein und beobachte, wie der Graph die x-Achse kreuzt oder berührt und wie das Vorzeichen zwischen den Nullstellen wechselt. Mit der Definitionsmenge kannst du eine Nullstelle ausschließen.",
    params: [
      { type: "range", key: "r1", label: "Erste Nullstelle r₁", unit: "", min: -4, max: 4, step: 0.5, value: -2, digits: 1 },
      { type: "range", key: "r2", label: "Zweite Nullstelle r₂", unit: "", min: -4, max: 4, step: 0.5, value: 2, digits: 1 },
      { type: "range", key: "m1", label: "Vielfachheit von r₁", unit: "", min: 1, max: 3, step: 1, value: 1, digits: 0 },
      { type: "range", key: "m2", label: "Vielfachheit von r₂", unit: "", min: 1, max: 3, step: 1, value: 1, digits: 0 },
      { type: "range", key: "a", label: "Vorfaktor a", unit: "", min: -3, max: 3, step: 1, value: 1, digits: 0 },
      {
        type: "choice",
        key: "dom",
        label: "Definitionsmenge",
        options: [
          { value: 0, label: "𝔻 = ℝ" },
          { value: 1, label: "𝔻 = ℝ \ {r₁}" },
          { value: 2, label: "𝔻 = ℝ \ {r₂}" },
        ],
        value: 0,
      },
    ],
    readouts: [
      {
        key: "vorzeichen",
        label: "Vorzeichenverlauf",
        emphasis: true,
        compute: (v) => signChart(zeroList([v.r1, v.r2]), v.a),
      },
      {
        key: "fakt",
        label: "Faktorisierte Form",
        compute: (v) => {
          const zeros = zeroList([v.r1, v.r2]);
          return `f(x) = ${factoredTerm(v.a, zeros.map((zero) => ({ r: zero.x, mult: zero.mult })))}`;
        },
      },
      {
        key: "allg",
        label: "Ausmultiplizierte Form",
        compute: (v) => `f(x) = ${polyTerm(multiplicityCoefficients(v))}`,
      },
      {
        key: "nullstellen",
        label: "Nullstellen von f",
        compute: (v) => {
          const zeros = zeroList([v.r1, v.r2]);
          const excluded = excludedZero(v);
          return zeros
            .map((zero) => {
              const outside = excluded !== null && Math.abs(excluded - zero.x) < 1e-9;
              return `${zeroText(zero.x, zero.mult)}${outside ? ", nicht in 𝔻" : ""}`;
            })
            .join(", ");
        },
      },
      {
        key: "dm",
        label: "Definitionsmenge",
        compute: (v) => {
          const excluded = excludedZero(v);
          return excluded === null ? "𝔻 = ℝ" : `𝔻 = ℝ \\ {${fmt(excluded)}}`;
        },
      },
    ],
    goals: [
      {
        id: "doppelt",
        text: "Die erste Nullstelle soll Vielfachheit 2 haben: Der Graph berührt dort die x-Achse, ohne das Vorzeichen zu wechseln.",
        check: (v) => v.m1 === 2 && v.m2 === 1,
      },
      {
        id: "dreifach",
        text: "Die zweite Nullstelle soll dreifach sein: Der Graph schneidet dort die x-Achse und ist waagrecht.",
        check: (v) => v.m2 === 3 && v.m1 === 1,
      },
      {
        id: "ausserhalb",
        text: "Die zweite Nullstelle soll außerhalb der Definitionsmenge liegen: Wähle 𝔻 = ℝ \ {r₂}.",
        check: (v) => v.dom === 2 && Math.abs(v.r1 - v.r2) > 1e-9,
      },
    ],
  },
  exercises: [
    {
      id: "nullstellen-finden",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const a = rng.pick([1, 2, 3, -1, -2]);
          const r = rng.int(2, 6);
          const coeff = [0, -a * r, a];
          const term = polyTerm(coeff);
          return {
            prompt: `Berechne die Nullstellen der ganzrationalen Funktion f mit dem Term f(x) = ${term}. Es sind zwei Nullstellen.`,
            given: [`f(x) = ${term}`],
            formulaHint:
              "Klammere aus: f(x) = x · (…). Ein Produkt ist null, wenn einer der Faktoren null ist: x = 0 oder der zweite Faktor gleich null.",
            anyOrder: [0, 1],
            fields: [
              numberField("x₁ =", 0, "", 2),
              numberField("x₂ =", r, "", 2, {
                slips: [{ value: -r, hint: "Vorzeichen: Aus ax + b = 0 folgt x = −b : a." }],
              }),
            ],
            steps: [
              `Ausklammern: ${term} = x · (${polyTerm([coeff[1], coeff[2]])}) = 0`,
              `Also x = 0 oder ${polyTerm([coeff[1], coeff[2]])} = 0, das ergibt x = ${fmt(r)}.`,
              `<strong>x₁ = 0, x₂ = ${fmt(r)}</strong>`,
            ],
            meta: { a, r },
          };
        }
        const r1 = rng.int(-3, 2);
        const r2 = r1 + rng.int(1, 4);
        const mult = rng.pick([2, 3]);
        // Der Faktor zu x₁ wird potenziert: x₁ hat die Vielfachheit mult, x₂ ist einfach.
        const term = `${shifted(r1)}${mult === 2 ? "²" : "³"}${shifted(r2)}`;
        // Bei gerader Vielfachheit berührt der Graph die x-Achse, bei ungerader schneidet er sie.
        const beruehrtOptionen = rng.shuffle(["x = " + fmt(r1), "x = " + fmt(r2), "nirgends"]);
        const beruehrtIndex = beruehrtOptionen.indexOf(mult === 2 ? "x = " + fmt(r1) : "nirgends");
        const schnittOptionen = rng.shuffle(["x = " + fmt(r1), "x = " + fmt(r2), "bei beiden Nullstellen"]);
        const schnittIndex = schnittOptionen.indexOf(
          mult === 2 ? "x = " + fmt(r2) : "bei beiden Nullstellen",
        );
        return {
          prompt:
            "Ein Messgerät liefert die ganzrationale Funktion f mit dem Term f(x) = " +
            term +
            ". Bestimme die Nullstellen mit ihrer Vielfachheit und gib an, wo der Graph die x-Achse berührt und wo er sie schneidet.",
          given: [`f(x) = ${term}`],
          fields: [
            numberField(`Nullstelle mit Vielfachheit ${mult} =`, r1, "", 2),
            numberField("einfache Nullstelle =", r2, "", 2),
            choiceField("Der Graph berührt die x-Achse bei", beruehrtOptionen, beruehrtIndex),
            choiceField("Der Graph schneidet die x-Achse bei", schnittOptionen, schnittIndex),
          ],
          steps: [
            `Der Faktor ${shifted(r1)} steht ${mult === 2 ? "zweimal" : "dreimal"}, der Faktor ${shifted(r2)} nur einmal.`,
            `Also ist x = ${fmt(r1)} eine ${mult === 2 ? "doppelte" : "dreifache"} Nullstelle, x = ${fmt(r2)} eine einfache.`,
            mult === 2
              ? "Bei gerader Vielfachheit berührt der Graph die x-Achse, bei ungerader schneidet er sie."
              : "Die Vielfachheit 3 ist ungerade: Der Graph schneidet die x-Achse in beiden Nullstellen und berührt sie nirgends.",
            `<strong>${
              mult === 2
                ? `Berührung bei x = ${fmt(r1)}, Schnitt bei x = ${fmt(r2)}`
                : `Schnitt bei x = ${fmt(r1)} und x = ${fmt(r2)}, keine Berührung`
            }</strong>`,
          ],
          meta: { r1, r2, mult },
        };
      },
    },
    {
      id: "definitionsmenge",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const loch = rng.int(1, 4);
          const other = -(loch + rng.int(1, 3));
          const term = `(x − ${fmt(loch)})${shifted(other)}`;
          return {
            prompt:
              "Die Funktion f mit dem Term f(x) = " +
              term +
              " ist nur auf 𝔻 = ℝ \\ {" +
              fmt(loch) +
              "} erklärt. Bestimme die Nullstellen von f und gib an, wie viele es sind.",
            given: [`f(x) = ${term}`, `𝔻 = ℝ \\ {${fmt(loch)}}`],
            formulaHint:
              "Nullstellen des Terms sind die Nullstellen von (x − …) und von (x + …). Eine Stelle, die nicht in 𝔻 liegt, kann keine Nullstelle der Funktion sein.",
            fields: [
              numberField("x =", other, "", 2, {
                slips: [{ value: loch, hint: "Diese Stelle liegt nicht in der Definitionsmenge, dort ist f gar nicht erklärt." }],
              }),
              choiceField("Anzahl der Nullstellen", ["eine", "zwei", "keine"], 0),
            ],
            steps: [
              `Der Term ist null für x = ${fmt(loch)} und für x = ${fmt(other)}.`,
              `Die Definitionsmenge ist 𝔻 = ℝ \\ {${fmt(loch)}}: Die Stelle x = ${fmt(loch)} liegt nicht in 𝔻.`,
              `Nur x = ${fmt(other)} liegt in 𝔻 und ist damit eine Nullstelle von f.`,
              `<strong>x = ${fmt(other)}, es gibt genau eine Nullstelle</strong>`,
            ],
            meta: { loch, other },
          };
        }
        const t = rng.int(1, 4);
        const s = -(t + rng.int(1, 4));
        const end = t + rng.int(2, 6);
        const term = `(t − ${fmt(t)})²${shifted(s, 2, "t")}`;
        return {
          prompt:
            "Bei einer Anlage wird die Menge m(t) = " +
            term +
            " in kg gemessen (t in h). Die Anlage liefert nur im Zeitraum von 0 bis " +
            fmt(end) +
            " h. Wann ist die Menge null? Wie viele Nullstellen liegen im Betriebszeitraum?",
          given: [`m(t) = ${term}`, `Betriebszeitraum: 0 ≤ t ≤ ${fmt(end)}`],
          fields: [
            numberField("t =", t, "h", 2, {
              slips: [{ value: s, hint: "Diese Nullstelle liegt vor t = 0 und damit außerhalb des Betriebszeitraums." }],
            }),
            choiceField("Nullstellen im Betriebszeitraum", ["eine", "zwei", "keine"], 0),
          ],
          steps: [
            `Der Term ist null für t = ${fmt(t)} und für t = ${fmt(s)}.`,
            `Der Betriebszeitraum beginnt bei t = 0, die Stelle t = ${fmt(s)} liegt also außerhalb.`,
            `Nur t = ${fmt(t)} liegt im Betriebszeitraum; dort ist die Menge null.`,
            `<strong>t = ${fmt(t)} h, im Betriebszeitraum liegt genau eine Nullstelle</strong>`,
          ],
          meta: { t, s, end },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du klammerst aus, erkennst die Vielfachheit einer Nullstelle und entscheidest am Graphen, ob er die x-Achse schneidet oder berührt.",
};

// ─── Lektion g3: Darstellungsformen ─────────────────────────────────────────

const g3: Lesson = {
  id: "g3-formen",
  stageId: STAGE_ID,
  stepNumber: 3,
  title: "Darstellungsformen ganzrationaler Funktionen",
  subtitle: "Faktorisiert, allgemein und als Scheitelform",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}: Darstellungsformen ganzrationaler Funktionen, Term aus Nullstellen und Punkt`,
  whyItMatters:
    "Manche Aufgaben sind in der einen Form leicht und in der anderen fast unmöglich: Nullstellen findet man faktorisiert, den Scheitel in der allgemeinen Form. Wer die Formen umrechnen kann, wählt für jede Aufgabe die passende.",
  explanationHtml: `
    <p>Dieselbe ganzrationale Funktion lässt sich in mehreren Formen schreiben. Für den Grad 2 sind drei Formen wichtig:</p>
    <ul>
      <li><strong>Allgemeine Form:</strong> f(x) = ax² + bx + c</li>
      <li><strong>Faktorisierte Form:</strong> f(x) = a(x − x₁)(x − x₂) mit den Nullstellen x₁ und x₂</li>
      <li><strong>Scheitelform:</strong> f(x) = a(x − x_S)² + y_S</li>
    </ul>
    <p>Die Formen lassen sich ineinander überführen: Ausmultiplizieren liefert die allgemeine Form, die quadratische Gleichung f(x) = 0 liefert die Nullstellen, und aus der allgemeinen Form berechnet man den Scheitel mit x_S = −b : (2a) und y_S = c − b² : (4a).</p>
    <p>Aus den <strong>Nullstellen und einem weiteren Punkt</strong> lässt sich der ganze Term aufstellen: Sind x₁ und x₂ Nullstellen und P(x_P | y_P) ein weiterer Punkt auf dem Graphen, so gilt f(x) = a(x − x₁)(x − x₂). Setzt man P ein, erhält man a = y_P : ((x_P − x₁)(x_P − x₂)).</p>
    <p>Zwei Dinge sind dabei zu beachten: Bei Grad 3 oder höher gibt es keine Scheitelform mehr, und liegt der gegebene Punkt auf einer Nullstelle, so lässt sich a nicht bestimmen, weil die Nullstelle bereits eine Gleichung liefert.</p>
    <div class="example">Nullstellen −1 und 3, Punkt P(2 | 6): a = 6 : ((2 + 1)(2 − 3)) = 6 : (−3) = −2, also f(x) = −2(x + 1)(x − 3) = −2x² + 4x + 6. Probe bei x = 2: −8 + 8 + 6 = 6.</div>
    <div class="merke"><strong>Merke:</strong> In der faktorisierten Form stehen die Nullstellen in den Klammern, der Faktor a steht davor. Ein Punkt auf dem Graphen bestimmt a durch Einsetzen; liegt er auf einer Nullstelle, bleibt a offen.</div>
  `,
  formulas: [
    {
      name: "Die drei Formen",
      html: "f(x) = ax² + bx + c = a(x − x₁)(x − x₂) = a(x − x_S)² + y_S",
      quantities: "x₁, x₂ Nullstellen; S(x_S | y_S) Scheitelpunkt",
    },
    {
      name: "Scheitelpunkt aus der allgemeinen Form",
      html: "x_S = −b : (2a), y_S = c − b² : (4a)",
      quantities: "a, b, c Koeffizienten der allgemeinen Form",
    },
    {
      name: "Faktor a aus einem Punkt",
      html: "a = y_P : ((x_P − x₁)(x_P − x₂))",
      quantities: "P(x_P | y_P) weiterer Punkt auf dem Graphen",
    },
  ],
  quiz: {
    question: "Die ganzrationale Funktion f(x) = x² − 5x + 6 hat zwei Nullstellen. Welche sind es?",
    options: ["x = 2 und x = 3", "x = −2 und x = −3", "x = 1 und x = 6"],
    correctIndex: 0,
    explanation:
      "In der allgemeinen Form x² − 5x + 6 erkennt man die Zerlegung x² − 5x + 6 = (x − 2)(x − 3). Die Nullstellen sind also 2 und 3; der Scheitel liegt bei (2,5 | −0,25).",
  },
  lab: {
    kind: "poly-forms",
    title: "Labor: Term aus Nullstellen und Punkt",
    intro:
      "Verschiebe die beiden Nullstellen und den Punkt P auf dem Graphen. Aus den Nullstellen entsteht die faktorisierte Form, aus dem Punkt der Faktor a. Das Labor zeigt dir jede Form des Terms und zeigt dir, wie die Formen ineinander übergehen.",
    params: [
      { type: "range", key: "r1", label: "Erste Nullstelle x₁", unit: "", min: -4, max: 4, step: 0.5, value: -3, digits: 1 },
      { type: "range", key: "r2", label: "Zweite Nullstelle x₂", unit: "", min: -4, max: 4, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "px", label: "x-Koordinate von P", unit: "", min: -4, max: 4, step: 0.5, value: 2, digits: 1 },
      { type: "range", key: "py", label: "y-Koordinate von P", unit: "", min: -8, max: 8, step: 1, value: 6, digits: 0 },
      {
        type: "choice",
        key: "vief",
        label: "Vielfachheit der zweiten Nullstelle",
        options: [
          { value: 1, label: "einfach" },
          { value: 2, label: "doppelt" },
        ],
        value: 1,
      },
    ],
    readouts: [
      {
        key: "fakt",
        label: "Faktorisierte Form",
        emphasis: true,
        compute: (v) => {
          const { a, ok } = factorFromPoint(v);
          if (!ok) return "a ist nicht bestimmt: P liegt auf einer Nullstelle";
          const factors = [
            { r: v.r1, mult: 1 },
            { r: v.r2, mult: v.vief === 2 ? 2 : 1 },
          ];
          return `f(x) = ${factoredTerm(a, factors)}`;
        },
      },
      {
        key: "allg",
        label: "Allgemeine Form",
        compute: (v) => `f(x) = ${polyTerm(formCoefficients(v))}`,
      },
      {
        key: "scheitel",
        label: "Scheitelform",
        compute: (v) => {
          const coeffs = formCoefficients(v);
          if (polyDegree(coeffs) !== 2) return "nur beim Grad 2 gibt es eine Scheitelform";
          const a = coeffs[2];
          const b = coeffs[1];
          const c = coeffs[0];
          const xs = -b / (2 * a);
          const ys = c - (b * b) / (4 * a);
          return `f(x) = ${fmt(a)}(x ${xs >= 0 ? "− " + fmt(xs) : "+ " + fmt(-xs)})² ${ys >= 0 ? "+ " + fmt(ys) : "− " + fmt(-ys)}`;
        },
      },
      {
        key: "grad",
        label: "Grad",
        compute: (v) => {
          const degree = polyDegree(formCoefficients(v));
          return degree < 0 ? "nicht definiert: Nullpolynom" : `Grad ${degree}`;
        },
      },
      { key: "dm", label: "Definitionsmenge", compute: () => "𝔻 = ℝ" },
    ],
    goals: [
      {
        id: "nullstellen",
        text: "Die beiden Nullstellen sollen bei −2 und bei 4 liegen.",
        check: (v) => v.r1 === -2 && v.r2 === 4 && v.vief === 1,
      },
      {
        id: "grad3",
        text: "Die Funktion soll Grad 3 haben: Die zweite Nullstelle soll doppelt sein.",
        check: (v) => v.vief === 2,
      },
      {
        id: "achse",
        text: "Der Graph soll zur y-Achse symmetrisch sein: Die beiden Nullstellen liegen gleich weit links und rechts von 0.",
        check: (v) => v.vief === 1 && Math.abs(v.r1 + v.r2) < 1e-9 && Math.abs(v.r1) > 1e-9,
      },
    ],
  },
  exercises: [
    {
      id: "formen-umrechnen",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const a = rng.pick([1, 2, -1, -2, 3]);
          const x1 = rng.int(-4, 1);
          const x2 = x1 + rng.int(1, 5);
          const coeffs = [a * x1 * x2, -a * (x1 + x2), a];
          const factored = factoredTerm(a, [
            { r: x1, mult: 1 },
            { r: x2, mult: 1 },
          ]);
          return {
            prompt:
              "Die ganzrationale Funktion f ist in der faktorisierten Form f(x) = " +
              factored +
              " gegeben. Gib die Koeffizienten a, b und c der allgemeinen Form f(x) = ax² + bx + c an.",
            given: [`f(x) = ${factored}`],
            formulaHint:
              "Ausmultiplizieren: (x − x₁)(x − x₂) = x² − (x₁ + x₂)x + x₁·x₂. Der Vorfaktor a wird mit jedem Glied multipliziert.",
            fields: [
              numberField("a =", coeffs[2], "", 2),
              numberField("b =", coeffs[1], "", 2, {
                slips: [{ value: -coeffs[1], hint: "Vorzeichen: Beim Ausmultiplizieren entsteht −(x₁ + x₂)x." }],
              }),
              numberField("c =", coeffs[0], "", 2),
            ],
            steps: [
              `${shifted(x1)}${shifted(x2)} = x² ${x1 + x2 > 0 ? "− " + fmt(x1 + x2) : "+ " + fmt(-(x1 + x2))}x ${x1 * x2 >= 0 ? "+ " + fmt(x1 * x2) : "− " + fmt(-(x1 * x2))}`,
              `Mit dem Vorfaktor ${fmt(a)} wird jedes Glied multipliziert.`,
              `<strong>a = ${fmt(coeffs[2])}, b = ${fmt(coeffs[1])}, c = ${fmt(coeffs[0])}</strong>`,
            ],
            meta: { a, x1, x2 },
          };
        }
        const a = rng.pick([1, 2, -1]);
        const x1 = rng.int(-4, 0);
        const x2 = rng.int(1, 5);
        const b = -a * (x1 + x2);
        const c = a * x1 * x2;
        const xs = (x1 + x2) / 2;
        const ys = c - (b * b) / (4 * a);
        return {
          prompt:
            "Der Term f(x) = " +
            polyTerm([c, b, a]) +
            " gehört zu einer ganzrationalen Funktion. Bestimme die beiden Nullstellen und die y-Koordinate des Scheitelpunkts.",
          given: [`f(x) = ${polyTerm([c, b, a])}`],
          anyOrder: [0, 1],
          fields: [
            numberField("x₁ =", x1, "", 2),
            numberField("x₂ =", x2, "", 2),
            numberField("y_S =", ys, "", 2, {
              slips: [{ value: -ys, hint: "Vorzeichen: Der Scheitel liegt bei einem Grad 2 mit negativem a unterhalb der x-Achse." }],
            }),
          ],
          steps: [
            `Die Nullstellen sind die Lösungen von ${polyTerm([c, b, a])} = 0, also von ${polyTerm([c / a, b / a])} = 0.`,
            `Das liefert x₁ = ${fmt(x1)} und x₂ = ${fmt(x2)}; der Scheitel liegt in der Mitte: x_S = ${fmt(xs)}.`,
            `y_S = c − b² : (4a) = ${fmt(c)} − ${paren((b * b) / (4 * a))} = ${fmt(ys)}.`,
            `<strong>x₁ = ${fmt(x1)}, x₂ = ${fmt(x2)}, S(${fmt(xs)} | ${fmt(ys)})</strong>`,
          ],
          meta: { a, b, c },
        };
      },
    },
    {
      id: "term-aus-punkt",
      make: (rng, level): ExerciseTask => {
        const x1 = rng.pick([-3, -2, -1]);
        const x2 = rng.pick([2, 3, 4]);
        const xp = rng.int(-4, 4);
        if (xp === x1 || xp === x2) {
          return {
            prompt:
              "Die ganzrationale Funktion f(x) = a" +
              shifted(x1) +
              shifted(x2) +
              " geht durch den Punkt P(" +
              fmt(xp) +
              " | 6). Was lässt sich über den Faktor a sagen?",
            given: [`f(x) = a${shifted(x1)}${shifted(x2)}`, `P(${fmt(xp)} | 6)`],
            formulaHint: "a = y_P : ((x_P − x₁)(x_P − x₂))",
            fields: [
              choiceField("Der Faktor a", ["ist nicht eindeutig bestimmbar", "ist eindeutig bestimmbar"], 0),
            ],
            steps: [
              `Der Punkt P(${fmt(xp)} | 6) liegt auf einer Nullstelle, denn ${fmt(xp)} ist eine der beiden Nullstellen.`,
              "Für a liefert die Nullstelle keine Gleichung, also bleibt a offen.",
              "<strong>Der Faktor a ist nicht eindeutig bestimmbar</strong>",
            ],
            meta: { x1, x2, xp },
          };
        }
        const a = rng.pick([1, -1, 2, -2, 0.5]);
        const yp = a * (xp - x1) * (xp - x2);
        const b = -a * (x1 + x2);
        const c = a * x1 * x2;
        const factored = `a${shifted(x1)}${shifted(x2)}`;
        if (level === 1) {
          return {
            prompt:
              "Die Nullstellen der ganzrationalen Funktion f sind x₁ = " +
              fmt(x1) +
              " und x₂ = " +
              fmt(x2) +
              ". Der Punkt P(" +
              fmt(xp) +
              " | " +
              fmt(yp) +
              ") liegt auf dem Graphen. Bestimme den Faktor a.",
            given: [`f(x) = ${factored}`, `P(${fmt(xp)} | ${fmt(yp)})`],
            formulaHint: "a = y_P : ((x_P − x₁)(x_P − x₂))",
            fields: [
              numberField("a =", a, "", 2, {
                slips: [{ value: -a, hint: "Vorzeichen: Der Nenner kann negativ sein, das Vorzeichen wandert in den Faktor a." }],
              }),
            ],
            steps: [
              `Einsetzen: ${fmt(yp)} = a · ${factorAt(x1, xp)} · ${factorAt(x2, xp)} = a · ${fmt((xp - x1) * (xp - x2))}.`,
              `Also a = ${fmt(yp)} : ${fmt((xp - x1) * (xp - x2))} = ${fmt(a)}.`,
              `<strong>a = ${fmt(a)}, also f(x) = ${factoredTerm(a, [{ r: x1, mult: 1 }, { r: x2, mult: 1 }])}</strong>`,
            ],
            meta: { x1, x2, xp, yp, a },
          };
        }
        return {
          prompt:
            "Die Höhe des Wassers in einem Kanal wird durch h(x) = " +
            factored +
            " beschrieben (x in m, h in m). Bei x = " +
            fmt(xp) +
            " beträgt die Höhe " +
            fmt(yp) +
            " m. Bestimme den Faktor a und gib das Absolutglied der allgemeinen Form an.",
          given: [`h(x) = ${factored}`, `h(${fmt(xp)}) = ${fmt(yp)} m`],
          fields: [
            numberField("a =", a, "", 2),
            numberField("Absolutglied =", c, "", 2),
          ],
          steps: [
            `Einsetzen: ${fmt(yp)} = a · ${fmt((xp - x1) * (xp - x2))}, also a = ${fmt(a)}.`,
            `Ausmultiplizieren: a${shifted(x1)}${shifted(x2)} = ${fmt(a)}x² ${b >= 0 ? "+ " + fmt(b) : "− " + fmt(-b)}x ${c >= 0 ? "+ " + fmt(c) : "− " + fmt(-c)}.`,
            `<strong>a = ${fmt(a)}, Absolutglied = ${fmt(c)}</strong>`,
          ],
          meta: { x1, x2, xp, yp, a, b, c },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du wechselst zwischen allgemeiner, faktorisierter und Scheitelform und stellst aus Nullstellen und einem Punkt den passenden Term auf.",
};

// ─── Lektion g4: Schnittpunkte zweier ganzrationaler Funktionen ─────────────

const g4: Lesson = {
  id: "g4-schnitt",
  stageId: STAGE_ID,
  stepNumber: 4,
  title: "Schnitt- und Berührpunkte ganzrationaler Funktionen",
  subtitle: "Gleichsetzen und die Vielfachheit der Nullstellen der Differenz",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}: gemeinsame Punkte ganzrationaler Funktionen, Berührung, Schnitt mit den Koordinatenachsen`,
  whyItMatters:
    "Zwei Verläufe, die sich kreuzen, markieren den Moment, in dem sich etwas ändert: ein Preis, der die Kosten überholt, eine Wanne, die randvoll ist. Ob sich zwei Graphen nur schneiden oder sich berühren, entscheidet über die Art des Wechsels.",
  explanationHtml: `
    <p>Gemeinsame Punkte zweier Graphen erfüllen beide Gleichungen. Man <strong>gleichsetzt</strong>: Aus f(x) = g(x) wird die Gleichung f(x) − g(x) = 0. Ihre Lösungen sind die x-Koordinaten der gemeinsamen Punkte, die y-Werte bekommt man durch Einsetzen.</p>
    <p>Die <strong>Vielfachheit der Nullstellen der Differenz</strong> sagt, wie die Graphen zueinander stehen:</p>
    <ul>
      <li><strong>Einfache Nullstelle</strong> der Differenz: Die Graphen schneiden sich.</li>
      <li><strong>Doppelte Nullstelle</strong> der Differenz: Die Graphen berühren sich und kreuzen sich dort nicht.</li>
      <li><strong>Dreifache Nullstelle</strong> der Differenz: Die Graphen berühren sich sogar und schneiden sich nicht.</li>
    </ul>
    <p>Das ist genau dieselbe Idee wie bei den Nullstellen einer Funktion: Jetzt betrachtet man die <strong>Differenz</strong> der beiden Terme statt eines Terms.</p>
    <p><strong>Schnitt mit den Koordinatenachsen:</strong> Mit der y-Achse schneidet f den Graphen genau dann, wenn f(0) = g(0); der gemeinsame Punkt hat dann die Form (0 | f(0)). Schnittpunkte mit der x-Achse sind die Nullstellen von f selbst.</p>
    <div class="example">f(x) = x³ und g(x) = −x³ + 1,5x + 0,5: Die Differenz ist f − g = 2x³ − 1,5x − 0,5 = 2(x + 0,5)²(x − 1). Die Nullstelle x = −0,5 ist doppelt: Die Graphen berühren sich dort. Die Nullstelle x = 1 ist einfach: Dort schneiden sie sich.</div>
    <div class="merke"><strong>Merke:</strong> Erst gleichsetzen, dann die Nullstellen der Differenz bestimmen. Einfache Nullstelle heißt Schnitt, doppelte Nullstelle heißt Berührung. Auf der y-Achse schneiden sich die Graphen, wenn f(0) = g(0).</div>
  `,
  formulas: [
    {
      name: "Gleichsetzen",
      html: "f(x) = g(x) ⇔ f(x) − g(x) = 0",
      quantities: "die Lösungen sind die x-Koordinaten der gemeinsamen Punkte",
    },
    {
      name: "Schnitt oder Berührung",
      html: "einfache Nullstelle der Differenz: Schnitt; doppelte: Berührung",
      quantities: "dreifache Nullstelle: Berührung ohne Schnitt",
    },
    {
      name: "Schnitt mit der y-Achse",
      html: "f(0) = g(0) ⇒ gemeinsamer Punkt (0 | f(0))",
      quantities: "bei x = 0 ist der Term am einfachsten",
    },
  ],
  quiz: {
    question:
      "Die Graphen von f(x) = x³ und g(x) = −x³ + 1,5x + 0,5 berühren sich in einem Punkt. Wie lässt sich das begründen?",
    options: [
      "Die Differenz f − g hat dort eine doppelte Nullstelle.",
      "Die Differenz f − g hat dort eine einfache Nullstelle.",
      "Beide Funktionen haben an dieser Stelle den Wert null.",
    ],
    correctIndex: 0,
    explanation:
      "Die Differenz f − g = 2x³ − 1,5x − 0,5 = 2(x + 0,5)²(x − 1) hat bei x = −0,5 eine doppelte Nullstelle. Eine doppelte Nullstelle der Differenz bedeutet, dass sich die Graphen dort berühren, ohne sich zu kreuzen.",
  },
  lab: {
    kind: "poly-intersect",
    title: "Labor: Gemeinsame Punkte zweier ganzrationaler Funktionen",
    intro:
      "Der eine Graph ist f(x) = x³ + p, der andere g(x) = −x³ + q·x + r. Stelle p, q und r ein und beobachte, wie viele gemeinsame Punkte es gibt und ob sie sich schneiden oder berühren. Die Differenz f − g zeigt dir, woran das liegt.",
    params: [
      { type: "range", key: "p", label: "Konstante p in f(x) = x³ + p", unit: "", min: -3, max: 3, step: 0.5, value: 0, digits: 1 },
      { type: "range", key: "q", label: "Steigung q in g(x) = −x³ + q·x + r", unit: "", min: 0, max: 6, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "r", label: "Konstante r in g(x) = −x³ + q·x + r", unit: "", min: -3, max: 3, step: 0.5, value: 2, digits: 1 },
    ],
    readouts: [
      {
        key: "anzahl",
        label: "Anzahl gemeinsamer Punkte",
        emphasis: true,
        compute: (v) => commonPoints(v).roots.length,
      },
      {
        key: "punkte",
        label: "Koordinaten der Punkte",
        compute: (v) => {
          const info = commonPoints(v);
          if (info.roots.length === 0) return "keine gemeinsamen Punkte";
          return info.roots.map((x) => point(x, x ** 3 + v.p)).join(", ");
        },
      },
      {
        key: "differenz",
        label: "Differenz f − g",
        compute: (v) => `${polyTerm([v.p - v.r, -v.q, 0, 2])} = 0`,
      },
      {
        key: "art",
        label: "Art der gemeinsamen Punkte",
        compute: (v) => commonKind(commonPoints(v)),
      },
    ],
    goals: [
      {
        id: "beruehren",
        text: "Die Graphen sollen sich an einer Stelle berühren, ohne sich dort zu kreuzen: Die Differenz hat dort eine doppelte Nullstelle.",
        check: (v) => Math.abs(2 * v.q ** 3 - 27 * (v.p - v.r) ** 2) < 1e-9,
      },
      {
        id: "drei",
        text: "Die Graphen sollen drei gemeinsame Punkte haben.",
        check: (v) => commonPoints(v).roots.length === 3,
      },
      {
        id: "yachse",
        text: "Die Graphen sollen sich auf der y-Achse schneiden: Setze p und r gleich.",
        check: (v) => v.p === v.r,
      },
    ],
  },
  exercises: [
    {
      id: "gleichsetzen",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const m = rng.int(1, 4);
          const r1 = rng.int(-4, 0);
          const r2 = r1 + rng.int(1, 5);
          const b = m - (r1 + r2);
          const c = r1 * r2;
          const f = polyTerm([c, b, 1]);
          const g = polyTerm([0, m]);
          return {
            prompt:
              "Die Gerade g und die Parabel p schneiden sich in zwei Punkten. Bestimme die Koordinaten dieser Punkte. S₁ ist der Punkt mit der kleineren x-Koordinate.",
            given: [`p: y = ${f}`, `g: y = ${g}`],
            formulaHint:
              "Gleichsetzen und auf null bringen: x² + bx + c − mx = 0. Die Lösungen sind die x-Koordinaten, die y-Werte kommen aus g.",
            anyOrder: [0, 1],
            fields: [
              numberField("S₁: x =", r1, "", 2),
              numberField("S₁: y =", m * r1, "", 2),
              numberField("S₂: x =", r2, "", 2),
              numberField("S₂: y =", m * r2, "", 2),
            ],
            steps: [
              `Gleichsetzen: ${f} = ${g}, also x² ${b - m >= 0 ? "+ " + fmt(b - m) : "− " + fmt(-(b - m))}x ${c >= 0 ? "+ " + fmt(c) : "− " + fmt(-c)} = 0.`,
              `Die Nullstellen sind x₁ = ${fmt(r1)} und x₂ = ${fmt(r2)} (Kontrolle: Summe ${fmt(r1 + r2)}, Produkt ${fmt(r1 * r2)}).`,
              `Einsetzen in g: y₁ = ${fmt(m)} · ${fmt(r1)} = ${fmt(m * r1)}, y₂ = ${fmt(m * r2)}.`,
              `<strong>S₁${point(r1, m * r1)}, S₂${point(r2, m * r2)}</strong>`,
            ],
            meta: { m, r1, r2 },
          };
        }
        const x0 = rng.int(1, 3);
        const m = rng.int(1, 4);
        const b = m - 2 * x0;
        const t = -x0 * x0;
        const y0 = m * x0 - x0 * x0;
        return {
          prompt:
            "Die Gerade g: y = " +
            fmt(m) +
            "x + t berührt den Graphen von f: y = x² " +
            (b >= 0 ? "+ " + fmt(b) + "x" : "− " + fmt(-b) + "x") +
            " in genau einem Punkt. Bestimme die Koordinaten des Berührpunkts und den Wert von t.",
          given: [`f: y = ${polyTerm([0, b, 1])}`, `g: y = ${fmt(m)}x + t`],
          fields: [
            numberField("x =", x0, "", 2),
            numberField("y =", y0, "", 2),
            numberField("t =", t, "", 2, {
              slips: [{ value: -t, hint: "Vorzeichen: Die Differenz f − g = x² + … − t muss die doppelte Nullstelle liefern." }],
            }),
          ],
          steps: [
            `Gleichsetzen: x² ${b >= 0 ? "+ " + fmt(b) : "− " + fmt(-b)}x = ${fmt(m)}x + t, also x² ${b - m >= 0 ? "+ " + fmt(b - m) : "− " + fmt(-(b - m))}x − t = 0.`,
            `Berühren heißt doppelte Nullstelle: Die Diskriminante muss null sein, also (${fmt(b - m)})² + 4t = 0.`,
            `Daraus folgt t = −${fmt((b - m) * (b - m))} : 4 = ${fmt(t)} und x = ${fmt(-(b - m) / 2)} = ${fmt(x0)}.`,
            `Einsetzen in f: y = ${fmt(x0)}² ${b >= 0 ? "+ " + fmt(b) : "− " + fmt(-b)} · ${fmt(x0)} = ${fmt(y0)}.`,
            `<strong>Berührpunkt${point(x0, y0)}, t = ${fmt(t)}</strong>`,
          ],
          meta: { x0, m, b, t },
        };
      },
    },
    {
      id: "achsen-schnitt",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const k = rng.pick([2, 3, 4]);
          const term = `x³ − ${fmt(k * k)}x`;
          return {
            prompt:
              "Der Graph der ganzrationalen Funktion f mit dem Term f(x) = " +
              term +
              " schneidet beide Koordinatenachsen. Gib die Schnittpunkte mit der x-Achse (als x-Werte) und den y-Achsenabschnitt an.",
            given: [`f(x) = ${term}`],
            formulaHint:
              "Nullstellen: x ausklammern, dann x² = … lösen. Der y-Achsenabschnitt ist f(0).",
            fields: [
              numberField("x = 0?", 0, "", 2),
              numberField("x =", k, "", 2),
              numberField("x =", -k, "", 2),
              numberField("y-Achsenabschnitt =", 0, "", 2),
            ],
            steps: [
              `Ausklammern: ${term} = x · (x² − ${fmt(k * k)}) = 0.`,
              `Also x = 0 oder x² = ${fmt(k * k)}, das ergibt x = ${fmt(k)} und x = ${fmt(-k)}.`,
              `Für x = 0 bleibt f(0) = 0, der Graph geht also durch den Ursprung.`,
              `<strong>x = 0, x = ${fmt(k)}, x = ${fmt(-k)}; y-Achsenabschnitt 0</strong>`,
            ],
            meta: { k },
          };
        }
        const q = 14;
        const c = 12;
        const roots = [-3, 1, 2];
        return {
          prompt:
            "Die Graphen von f(x) = x³ + " +
            fmt(c) +
            " und g(x) = −x³ + " +
            fmt(q) +
            "x haben drei gemeinsame Punkte. Bestimme ihre x-Koordinaten und gib an, wie viele gemeinsame Punkte es sind.",
          given: [`f(x) = x³ + ${fmt(c)}`, `g(x) = −x³ + ${fmt(q)}x`],
          anyOrder: [0, 1, 2],
          fields: [
            numberField("x₁ =", roots[0], "", 2),
            numberField("x₂ =", roots[1], "", 2),
            numberField("x₃ =", roots[2], "", 2),
            choiceField("Anzahl gemeinsamer Punkte", ["zwei", "drei", "vier"], 1),
          ],
          steps: [
            `Gleichsetzen: x³ + ${fmt(c)} = −x³ + ${fmt(q)}x, also 2x³ − ${fmt(q)}x + ${fmt(c)} = 0.`,
            `Ausklammern: 2(x + 3)(x − 1)(x − 2) = 0, denn 2(x + 3)(x − 1)(x − 2) = 2x³ − ${fmt(q)}x + ${fmt(c)}.`,
            `Die Lösungen sind x = ${fmt(roots[0])}, x = ${fmt(roots[1])} und x = ${fmt(roots[2])}.`,
            `<strong>x = ${fmt(roots[0])}, x = ${fmt(roots[1])}, x = ${fmt(roots[2])}: drei gemeinsame Punkte</strong>`,
          ],
          meta: { q, c },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du findest gemeinsame Punkte zweier Graphen durch Gleichsetzen und erkennst am Vielfachheitsgrad der Differenz, ob sie sich schneiden oder berühren.",
};

// ─── Lektion g5: Symmetrie ──────────────────────────────────────────────────

const g5: Lesson = {
  id: "g5-symmetrie",
  stageId: STAGE_ID,
  stepNumber: 5,
  title: "Symmetrie ganzrationaler Funktionen",
  subtitle: "Achsensymmetrie zur y-Achse und Punktsymmetrie zum Ursprung",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}: Symmetrie ganzrationaler Funktionen, rechnerischer Nachweis`,
  whyItMatters:
    "Ein symmetrischer Graph lässt sich aus einem halben Stück konstruieren: eine Brücke, ein Tunnelprofil oder eine Parabel bekommt man aus wenigen Messwerten. Zu wissen, ob Symmetrie vorliegt, spart die halbe Arbeit.",
  explanationHtml: `
    <p>Der Graph einer Funktion ist <strong>achsensymmetrisch zur y-Achse</strong>, wenn zu jedem Punkt (x | y) auch der Punkt (−x | y) gehört. Dann gilt f(−x) = f(x) für alle x. Das ist genau dann der Fall, wenn im Term <strong>nur gerade Exponenten</strong> vorkommen, etwa f(x) = a₄x⁴ + a₂x² + a₀.</p>
    <p><strong>Punktsymmetrisch zum Ursprung</strong> bedeutet: Zu jedem Punkt (x | y) gehört auch (−x | −y). Es gilt f(−x) = −f(x), und im Term kommen <strong>nur ungerade Exponenten</strong> vor, etwa f(x) = a₃x³ + a₁x.</p>
    <p>Der Nachweis am Term ist schnell: Multipliziert man x mit −1, so wechseln alle ungeraden Glieder das Vorzeichen und die geraden nicht. Damit ist f(−x) − f(x) = 0 genau dann erfüllt, wenn alle ungeraden Koeffizienten null sind, und f(−x) + f(x) = 0 genau dann, wenn alle geraden Koeffizienten null sind.</p>
    <p>Auch bei <strong>beschränkter Definitionsmenge</strong> gilt die Symmetrie, aber nur, wenn die Menge selbst symmetrisch ist: Für f auf 𝔻 = ℝ \ {2} ist die y-Achse keine Symmetrieachse, denn −2 liegt in 𝔻, die Stelle 2 aber nicht.</p>
    <div class="example">f(x) = x³ − 2x: Beim Vorzeichenwechsel von x bleiben alle Glieder ungerade, also f(−x) = −f(x). Der Graph ist punktsymmetrisch zum Ursprung. g(x) = x⁴ − 3x² + 1 hat nur gerade Exponenten: g(−x) = g(x), der Graph ist achsensymmetrisch zur y-Achse.</div>
    <div class="merke"><strong>Merke:</strong> Nur gerade Exponenten ⇒ achsensymmetrisch zur y-Achse. Nur ungerade Exponenten ⇒ punktsymmetrisch zum Ursprung. Kommt beides vor, gibt es keine Symmetrie.</div>
  `,
  formulas: [
    {
      name: "Achsensymmetrie zur y-Achse",
      html: "f(−x) = f(x) ⇔ alle ungeraden Koeffizienten sind null",
      quantities: "im Term stehen nur gerade Exponenten, z. B. 3x⁴ − 2x² + 1",
    },
    {
      name: "Punktsymmetrie zum Ursprung",
      html: "f(−x) = −f(x) ⇔ alle geraden Koeffizienten sind null",
      quantities: "im Term stehen nur ungerade Exponenten, z. B. 2x³ − 5x",
    },
    {
      name: "Nachweis am Term",
      html: "f(−x) − f(x) = 0 oder f(−x) + f(x) = 0",
      quantities: "die Differenz nennt die ungeraden, die Summe die geraden Glieder",
    },
  ],
  quiz: {
    question: "Welche Aussage über f(x) = x⁴ − 3x² + 2 ist richtig?",
    options: [
      "Der Graph ist achsensymmetrisch zur y-Achse.",
      "Der Graph ist punktsymmetrisch zum Ursprung.",
      "Der Graph ist weder noch symmetrisch.",
    ],
    correctIndex: 0,
    explanation:
      "Im Term kommen nur gerade Exponenten vor. Beim Wechsel x ↦ −x bleibt der Term deshalb unverändert, also f(−x) = f(x): Der Graph ist achsensymmetrisch zur y-Achse. Punktsymmetrie wäre nur bei ausschließlich ungeraden Exponenten möglich.",
  },
  lab: {
    kind: "symmetry",
    title: "Labor: Symmetrie ganzrationaler Funktionen",
    intro:
      "Schalte einzelne Koeffizienten ein und aus und beobachte den Graphen und sein Spiegelbild an der y-Achse. Der Graph ist achsensymmetrisch, wenn beide Bilder übereinanderliegen, und punktsymmetrisch, wenn das Spiegelbild an der y-Achse zugleich das Spiegelbild am Ursprung ist.",
    params: [
      { type: "range", key: "c4", label: "Koeffizient von x⁴", unit: "", min: -3, max: 3, step: 1, value: 1, digits: 0 },
      { type: "range", key: "c3", label: "Koeffizient von x³", unit: "", min: -3, max: 3, step: 1, value: 0, digits: 0 },
      { type: "range", key: "c2", label: "Koeffizient von x²", unit: "", min: -3, max: 3, step: 1, value: -2, digits: 0 },
      { type: "range", key: "c1", label: "Koeffizient von x", unit: "", min: -3, max: 3, step: 1, value: 1, digits: 0 },
      { type: "range", key: "c0", label: "Absolutglied a₀", unit: "", min: -3, max: 3, step: 1, value: 1, digits: 0 },
    ],
    readouts: [
      {
        key: "symmetrie",
        label: "Symmetrie",
        emphasis: true,
        compute: (v) => symmetryOf(symmetryCoefficients(v)),
      },
      {
        key: "spiegel",
        label: "f(−x)",
        compute: (v) => `f(−x) = ${polyTerm(symmetryCoefficients(v).map((c, d) => (d % 2 === 0 ? c : -c)))}`,
      },
      {
        key: "differenz",
        label: "f(−x) − f(x)",
        compute: (v) => `= ${polyTerm(symmetryCoefficients(v).map((c, d) => (d % 2 === 0 ? 0 : -2 * c)))}`,
      },
      {
        key: "summe",
        label: "f(−x) + f(x)",
        compute: (v) => `= ${polyTerm(symmetryCoefficients(v).map((c, d) => (d % 2 === 0 ? 2 * c : 0)))}`,
      },
      {
        key: "grad",
        label: "Grad",
        compute: (v) => {
          const degree = polyDegree(symmetryCoefficients(v));
          return degree < 0 ? "nicht definiert: Nullpolynom" : `Grad ${degree}`;
        },
      },
    ],
    goals: [
      {
        id: "achse",
        text: "Der Graph soll zur y-Achse symmetrisch sein: Setze die Koeffizienten von x³ und von x auf 0.",
        check: (v) => v.c3 === 0 && v.c1 === 0 && (v.c4 !== 0 || v.c2 !== 0 || v.c0 !== 0),
      },
      {
        id: "punkt",
        text: "Der Graph soll zum Ursprung punktsymmetrisch sein: Setze die Koeffizienten von x⁴, x² und x⁰ auf 0.",
        check: (v) => v.c4 === 0 && v.c2 === 0 && v.c0 === 0 && (v.c3 !== 0 || v.c1 !== 0),
      },
      {
        id: "weder",
        text: "Der Graph soll Grad 3 haben und weder achs- noch punktsymmetrisch sein: Neben dem x³-Glied muss ein Absolutglied vorkommen.",
        check: (v) => v.c4 === 0 && v.c2 === 0 && v.c0 !== 0 && (v.c3 !== 0 || v.c1 !== 0),
      },
    ],
  },
  exercises: [
    {
      id: "symmetrie-pruefen",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const kind = rng.int(0, 2);
          const coeffs =
            kind === 0
              ? [rng.int(-3, 3), 0, rng.int(-3, 3), 0, rng.pick([1, 2, -1])]
              : kind === 1
                ? [0, rng.int(-4, 4), 0, rng.pick([1, 2, -1]), 0]
                : [rng.int(-3, 3), rng.int(-4, 4), rng.int(-3, 3), rng.int(-3, 3), rng.pick([1, 2, -1])];
          const term = polyTerm(coeffs);
          const options = ["achsensymmetrisch zur y-Achse", "punktsymmetrisch zum Ursprung", "weder noch"];
          const correct = kind === 0 ? 0 : kind === 1 ? 1 : 2;
          return {
            prompt:
              "Der Graph der ganzrationalen Funktion f mit dem Term f(x) = " +
              term +
              " zeigt eine der folgenden Symmetrien. Wähle sie aus und gib zusätzlich den Grad an.",
            given: [`f(x) = ${term}`],
            formulaHint:
              "Achsensymmetrie: alle ungeraden Koeffizienten sind null. Punktsymmetrie: alle geraden Koeffizienten sind null. Grad: höchste vorkommende Potenz.",
            fields: [
              choiceField("Symmetrie", options, correct),
              numberField("Grad =", polyDegree(coeffs), "", 0),
            ],
            steps: [
              `In ${term} stehen ${coeffs.filter((c, d) => d % 2 === 1 && c !== 0).length === 0 ? "nur gerade" : "auch ungerade"} Exponenten.`,
              `Die Koeffizienten der ungeraden Exponenten sind ${coeffs.filter((c, d) => d % 2 === 1 && c !== 0).length === 0 ? "alle null" : "nicht alle null"}.`,
              `<strong>${options[correct]}, Grad ${polyDegree(coeffs)}</strong>`,
            ],
            meta: { kind },
          };
        }
        const a = rng.int(-3, 3);
        const c = rng.int(1, 3) * (rng.pick([1, -1]) as number);
        return {
          prompt:
            "Der Graph der ganzrationalen Funktion f mit dem Term f(x) = x⁴ + a·x³ " +
            (c > 0 ? "+ " + fmt(c) + "x²" : "− " + fmt(-c) + "x²") +
            " + 1 soll zur y-Achse symmetrisch sein. Bestimme den Koeffizienten a und sag, ob der Graph auch punktsymmetrisch zum Ursprung sein kann.",
          given: [`f(x) = x⁴ + a·x³ ${c > 0 ? "+ " + fmt(c) + "x²" : "− " + fmt(-c) + "x²"} + 1`, "Der Graph ist achsensymmetrisch zur y-Achse."],
          fields: [
            numberField("a =", 0, "", 0, {
              slips: [{ value: 1, hint: "Der Koeffizient von x³ muss für die Achsensymmetrie verschwinden, er ist nicht 1." }],
            }),
            choiceField("Zusätzlich punktsymmetrisch möglich?", ["nein", "ja"], 0),
          ],
          steps: [
            "Für die Achsensymmetrie zur y-Achse müssen alle Koeffizienten der ungeraden Exponenten null sein.",
            "Der einzige ungerade Exponent im Term ist 3, also muss a = 0 gelten.",
            "Punktsymmetrie wäre nur möglich, wenn alle geraden Koeffizienten null wären. Das x⁴-Glied verhindert das.",
            "<strong>a = 0, punktsymmetrisch ist zusätzlich nicht möglich</strong>",
          ],
          meta: { a, c },
        };
      },
    },
    {
      id: "gerade-oder-ungerade",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const coeffs = [rng.int(-4, 4), rng.int(-4, 4), rng.int(-3, 3), rng.pick([1, 2, -1]), rng.int(-2, 2)];
          if (coeffs.reduce((total, c) => total + c, 0) === 0) coeffs[0] = 1;
          const term = polyTerm(coeffs);
          const even = coeffs.filter((c, d) => d % 2 === 1 && c !== 0).length === 0;
          const odd = coeffs.filter((c, d) => d % 2 === 0 && c !== 0).length === 0;
          const options = ["achsensymmetrisch zur y-Achse", "punktsymmetrisch zum Ursprung", "weder noch"];
          const correct = even ? 0 : odd ? 1 : 2;
          return {
            prompt:
              "Untersuche den Graphen der ganzrationalen Funktion f mit dem Term f(x) = " +
              term +
              ". Wähle die passende Symmetrie aus und gib den Grad an.",
            given: [`f(x) = ${term}`],
            formulaHint:
              "Berechne f(−x): alle ungeraden Glieder wechseln das Vorzeichen. Ist die Differenz f(−x) − f(x) null, ist der Graph achsensymmetrisch, ist die Summe null, punktsymmetrisch.",
            fields: [
              choiceField("Symmetrie", options, correct),
              numberField("Grad =", polyDegree(coeffs), "", 0),
            ],
            steps: [
              `f(−x) = ${polyTerm(coeffs.map((c, d) => (d % 2 === 0 ? c : -c)))}`,
              `f(−x) − f(x) = ${polyTerm(coeffs.map((c, d) => (d % 2 === 0 ? 0 : -2 * c)))} und f(−x) + f(x) = ${polyTerm(coeffs.map((c, d) => (d % 2 === 0 ? 2 * c : 0)))}.`,
              `<strong>${options[correct]}, Grad ${polyDegree(coeffs)}</strong>`,
            ],
            meta: { coeffs: coeffs.length },
          };
        }
        const v = rng.pick([2, 3, 4]);
        return {
          prompt:
            "Ein Wegverlauf wird durch s(t) = a₃·t³ + a₂·t² + a₁·t + a₀ beschrieben. Er soll punktsymmetrisch zum Ursprung sein, das heißt s(−t) = −s(t) für alle t. Der Start ist s(0) = 0, und die Anfangsgeschwindigkeit beträgt " +
            fmt(v) +
            " m je Stunde. Bestimme a₂ und a₀.",
          given: [`s(t) = a₃·t³ + a₂·t² + ${fmt(v)}t + a₀`, "s(0) = 0"],
          fields: [
            numberField("a₂ =", 0, "", 0, {
              slips: [{ value: 1, hint: "Das x²-Glied ist gerade: Bei t ↦ −t bleibt es unverändert und stört die Punktsymmetrie." }],
            }),
            numberField("a₀ =", 0, "", 0),
          ],
          steps: [
            "Beim Wechsel t ↦ −t wechseln nur die ungeraden Glieder das Vorzeichen. Für s(−t) = −s(t) darf also kein gerades Glied vorkommen.",
            "Das x²-Glied ist gerade, also muss a₂ = 0 gelten. Auch das Absolutglied ist gerade: s(0) = 0 erzwingt a₀ = 0.",
            `<strong>a₂ = 0 und a₀ = 0</strong>`,
          ],
          meta: { v },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du entscheidest am Term, ob ein Graph zur y-Achse oder zum Ursprung symmetrisch ist, und beweist es mit f(−x).",
};

// ─── Lektion g6: Globalverlauf ──────────────────────────────────────────────

const g6: Lesson = {
  id: "g6-globalverlauf",
  stageId: STAGE_ID,
  stepNumber: 6,
  title: "Globalverlauf ganzrationaler Funktionen",
  subtitle: "Verhalten für x gegen minus unendlich und plus unendlich",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}: Globalverlauf ganzrationaler Funktionen, Verhalten im Unendlichen, Limesschreibweise`,
  whyItMatters:
    "Ob ein Bestand unbegrenzt wächst, gegen einen Grenzwert läuft oder ein Ende hat, entscheidet in der Praxis: Ein Vorrat, eine Rücklage, eine Alterskurve. Grad und Leitkoeffizient beantworten diese Frage ohne jede Rechnung.",
  explanationHtml: `
    <p>Für den <strong>Globalverlauf</strong> interessiert, was mit den Funktionswerten geschieht, wenn x sehr groß oder sehr klein wird. Dafür gibt es die <strong>Limesschreibweise</strong>: x → +∞ bedeutet, x wird immer größer, x → −∞ bedeutet, x wird immer kleiner und liegt unendlich weit links.</p>
    <p>Der Globalverlauf hängt nur vom <strong>Grad</strong> und vom <strong>Vorzeichen des Leitkoeffizienten</strong> ab:</p>
    <ul>
      <li><strong>Grad ungerade, aₙ &gt; 0:</strong> Von links unten nach rechts oben. Für x → −∞ gilt f(x) → −∞, für x → +∞ gilt f(x) → +∞.</li>
      <li><strong>Grad ungerade, aₙ &lt; 0:</strong> Von links oben nach rechts unten.</li>
      <li><strong>Grad gerade, aₙ &gt; 0:</strong> Beide Enden gehen nach oben: f(x) → +∞ auf beiden Seiten.</li>
      <li><strong>Grad gerade, aₙ &lt; 0:</strong> Beide Enden gehen nach unten: f(x) → −∞ auf beiden Seiten.</li>
    </ul>
    <p>Begründung: Für große |x| dominiert das Glied mit der höchsten Potenz, die anderen Glieder sind dagegen vernachlässigbar. Bei ungeradem Grad wechselt das Vorzeichen von x, bei geradem nicht.</p>
    <p>Aus Grad und Leitkoeffizient lässt sich der Graph <strong>skizzieren</strong>: Man zeichnet das Verhalten links und rechts, dazu die Nullstellen und den y-Achsenabschnitt. Der Grad 0 ergibt eine waagrechte Gerade.</p>
    <div class="example">f(x) = −2x³ + 5x: Grad 3, also ungerade, und der Leitkoeffizient −2 ist negativ. Damit gilt f(x) → +∞ für x → −∞ und f(x) → −∞ für x → +∞: Der Graph läuft von links oben nach rechts unten.</div>
    <div class="merke"><strong>Merke:</strong> Ungerader Grad: links und rechts laufen die Werte in entgegengesetzte Richtungen. Gerader Grad: beide Enden laufen in dieselbe Richtung. Das Vorzeichen des Leitkoeffizienten entscheidet über die Richtung.</div>
  `,
  formulas: [
    {
      name: "Limesschreibweise",
      html: "x → +∞: f(x) → +∞",
      quantities: "x wird immer größer, der Funktionswert auch",
    },
    {
      name: "Grad ungerade",
      html: "aₙ &gt; 0: f(x) → −∞ und f(x) → +∞; aₙ &lt; 0: umgekehrt",
      quantities: "die Werte laufen in entgegengesetzte Richtungen",
    },
    {
      name: "Grad gerade",
      html: "aₙ &gt; 0: f(x) → +∞ auf beiden Seiten; aₙ &lt; 0: f(x) → −∞",
      quantities: "beide Enden laufen in dieselbe Richtung",
    },
  ],
  quiz: {
    question: "Die ganzrationale Funktion f(x) = −x⁴ + 3x² hat welchen Globalverlauf?",
    options: [
      "Beide Enden gehen nach unten, es gilt f(x) → −∞.",
      "Beide Enden gehen nach oben, es gilt f(x) → +∞.",
      "Von links unten nach rechts oben.",
    ],
    correctIndex: 0,
    explanation:
      "Der Grad ist 4, also gerade. Der Leitkoeffizient a₄ = −1 ist negativ, deshalb gehen beide Enden des Graphen nach unten: Für x → −∞ und für x → +∞ gilt f(x) → −∞.",
  },
  lab: {
    kind: "global-behaviour",
    title: "Labor: Globalverlauf und Limesschreibweise",
    intro:
      "Wähle Grad und Vorzeichen des Leitkoeffizienten und beobachte, wie der Graph links und rechts ausläuft. Die Pfeile zeigen die Richtung, in die der Graph im Unendlichen läuft; die Anzeigen nennen beide Grenzwerte in der Limesschreibweise.",
    params: [
      { type: "range", key: "grad", label: "Grad der Funktion", unit: "", min: 0, max: 4, step: 1, value: 2, digits: 0 },
      {
        type: "choice",
        key: "sign",
        label: "Vorzeichen des Leitkoeffizienten",
        options: [
          { value: 1, label: "aₙ > 0" },
          { value: -1, label: "aₙ < 0" },
        ],
        value: 1,
      },
      { type: "range", key: "a", label: "Betrag des Leitkoeffizienten", unit: "", min: 1, max: 3, step: 1, value: 1, digits: 0 },
    ],
    readouts: [
      {
        key: "limlinks",
        label: "Grenzwert für x → −∞",
        emphasis: true,
        compute: (v) => `x → −∞: f(x) → ${globalBehaviour(v.grad, v.sign * v.a).left}`,
      },
      {
        key: "limrechts",
        label: "Grenzwert für x → +∞",
        emphasis: true,
        compute: (v) => `x → +∞: f(x) → ${globalBehaviour(v.grad, v.sign * v.a).right}`,
      },
      {
        key: "verlauf",
        label: "Globalverlauf",
        compute: (v) => globalText(v.grad, v.sign * v.a),
      },
      { key: "grad", label: "Grad", compute: (v) => v.grad },
    ],
    goals: [
      {
        id: "unten-oben",
        text: "Der Graph soll von links unten nach rechts oben laufen: ungerader Grad und positiver Leitkoeffizient.",
        check: (v) => v.grad % 2 === 1 && v.sign > 0,
      },
      {
        id: "oben-unten",
        text: "Der Graph soll von links oben nach rechts unten laufen.",
        check: (v) => v.grad % 2 === 1 && v.sign < 0,
      },
      {
        id: "grad4",
        text: "Der Graph soll Grad 4 haben und nach unten geöffnet sein, also einen negativen Leitkoeffizienten.",
        check: (v) => v.grad === 4 && v.sign < 0,
      },
    ],
  },
  exercises: [
    {
      id: "globalverlauf",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const degree = rng.int(1, 4);
          const leading = nonZero(rng, 3);
          const coeffs = [rng.int(-4, 4), rng.int(-4, 4), rng.int(-4, 4), rng.int(-4, 4), 0];
          coeffs[degree] = leading;
          const term = polyTerm(coeffs);
          const options = [
            "von links unten nach rechts oben",
            "von links oben nach rechts unten",
            "beide Enden gehen nach oben",
            "beide Enden gehen nach unten",
          ];
          const correct = degree % 2 === 1 ? (leading > 0 ? 0 : 1) : leading > 0 ? 2 : 3;
          return {
            prompt:
              "Bestimme den Globalverlauf der ganzrationalen Funktion f mit dem Term f(x) = " +
              term +
              ". Wähle die passende Beschreibung und gib den Grad an.",
            given: [`f(x) = ${term}`],
            formulaHint:
              "Grade ungerade: die beiden Enden laufen in entgegengesetzte Richtungen. Grad gerade: beide Enden laufen gleich. Das Vorzeichen des Leitkoeffizienten sagt, wohin.",
            fields: [
              choiceField("Globalverlauf", options, correct),
              numberField("Grad =", degree, "", 0),
            ],
            steps: [
              `Die höchste Potenz ist x${degree === 1 ? "" : ["¹", "²", "³", "⁴"][degree - 1]}, also ist der Grad ${degree}.`,
              `Der Leitkoeffizient ist ${fmt(leading)}, er hat also das Vorzeichen ${leading > 0 ? "positiv" : "negativ"}.`,
              `<strong>${options[correct]}, Grad ${degree}</strong>`,
            ],
            meta: { degree, leading },
          };
        }
        const degree = rng.int(1, 4);
        const leading = nonZero(rng, 3);
        const coeffs = [rng.int(-6, 6), rng.int(-4, 4), rng.int(-4, 4), rng.int(-4, 4), 0];
        coeffs[degree] = leading;
        const term = polyTerm(coeffs);
        const options = [
          "Der Verbrauch geht gegen −∞, das Modell gilt dann nicht mehr.",
          "Der Verbrauch geht gegen +∞, das Modell gilt dann nicht mehr.",
          "Der Verbrauch bleibt beschränkt, das Modell gilt für alle Stückzahlen.",
        ];
        const correct = leading > 0 ? 1 : 0;
        return {
          prompt:
            "Eine Maschine verbraucht bei einer Stückzahl von x Stück näherungsweise V(x) = " +
            term +
            " Einheiten (x ab 0). Der Betriebsleiter möchte wissen, was bei sehr großen Stückzahlen passiert. Begründe deine Antwort mit Grad und Leitkoeffizient.",
          given: [`V(x) = ${term}`, "x ist die Stückzahl, x ≥ 0"],
          fields: [
            choiceField("Was passiert für sehr große x?", options, correct),
            numberField("Grad =", degree, "", 0),
          ],
          steps: [
            `Der Grad ist ${degree}, der Leitkoeffizient ${fmt(leading)}.`,
            degree % 2 === 1
              ? `Bei ungeradem Grad geht V(x) für x → +∞ gegen ${leading > 0 ? "+∞" : "−∞"}.`
              : `Bei geradem Grad gehen beide Enden nach ${leading > 0 ? "oben" : "unten"}.`,
            "Ein Verbrauch kann nicht negativ werden: Das Modell beschreibt den Sachverhalt also nur für einen begrenzten Bereich.",
            `<strong>${options[correct]}, Grad ${degree}</strong>`,
          ],
          meta: { degree, leading },
        };
      },
    },
    {
      id: "aus-dem-graphen",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const degree = rng.pick([1, 2, 3, 4]);
          const leading = nonZero(rng, 3);
          const options = ["positiv", "negativ"];
          return {
            prompt:
              "Die ganzrationale Funktion f hat den Grad " +
              fmt(degree) +
              " und den Leitkoeffizienten " +
              fmt(leading) +
              ". Gib an, wie der Graph für x → +∞ läuft, und wähle das Vorzeichen des Leitkoeffizienten.",
            given: [`Grad ${fmt(degree)}`, `Leitkoeffizient ${fmt(leading)}`],
            formulaHint:
              "Bei ungeradem Grad läuft der Graph rechts nach oben (aₙ &gt; 0) oder nach unten (aₙ &lt; 0). Bei geradem Grad gehen beide Enden gleich.",
            fields: [
              choiceField("Vorzeichen des Leitkoeffizienten", options, leading > 0 ? 0 : 1),
              choiceField(
                "Für x → +∞ gilt f(x) →",
                ["+∞", "−∞"],
                degree % 2 === 1 ? (leading > 0 ? 0 : 1) : leading > 0 ? 0 : 1,
              ),
            ],
            steps: [
              `Der Leitkoeffizient ist ${fmt(leading)}, also ${leading > 0 ? "positiv" : "negativ"}.`,
              degree % 2 === 1
                ? "Bei ungeradem Grad laufen die beiden Enden in entgegengesetzte Richtungen."
                : "Bei geradem Grad laufen beide Enden in dieselbe Richtung.",
              `<strong>Für x → +∞ gilt f(x) → ${degree % 2 === 1 ? (leading > 0 ? "+∞" : "−∞") : leading > 0 ? "+∞" : "−∞"}</strong>`,
            ],
            meta: { degree, leading },
          };
        }
        const kind = rng.int(0, 2);
        const options = [
          "Der Grad ist ungerade und der Leitkoeffizient positiv.",
          "Der Grad ist ungerade und der Leitkoeffizient negativ.",
          "Der Grad ist gerade und der Leitkoeffizient positiv.",
          "Der Grad ist gerade und der Leitkoeffizient negativ.",
        ];
        const correct = kind === 0 ? 0 : kind === 1 ? 1 : 2;
        const beschreibung =
          kind === 0
            ? "läuft von links unten nach rechts oben"
            : kind === 1
              ? "läuft von links oben nach rechts unten"
              : "geht an beiden Enden nach oben";
        return {
          prompt:
            "Der Graph einer ganzrationalen Funktion " +
            beschreibung +
            ". Was lässt sich über Grad und Leitkoeffizient sagen? Wähle die richtige Aussage.",
          given: [`Der Graph ${beschreibung}`],
          fields: [choiceField("Aussage", options, correct)],
          steps: [
            "Von links unten nach rechts oben bedeutet: ungerader Grad und positiver Leitkoeffizient.",
            "Von links oben nach rechts unten bedeutet: ungerader Grad und negativer Leitkoeffizient.",
            "An beiden Enden nach oben bedeutet: gerader Grad und positiver Leitkoeffizient.",
            `<strong>${options[correct]}</strong>`,
          ],
          meta: { kind },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du liest Grad und Leitkoeffizienten ab und beschreibst damit das Verhalten ganzrationaler Funktionen im Unendlichen.",
};

const g7: Lesson = {
  id: "g7-ungleichungen",
  stageId: STAGE_ID,
  stepNumber: 7,
  title: "Ganzrationale Ungleichungen",
  subtitle: "Vorzeichenverlauf, Lösungsmenge und graphische Deutung",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}: Lösungsmenge ganzrationaler Ungleichungen, graphische Interpretation`,
  whyItMatters:
    "Ungleichungen beantworten die Frage nach den zulässigen Werten: Wo ist eine Maschine im sicheren Bereich, ab wann lohnt sich eine Investition, welche Abschnitte einer Strecke haben eine positive Steigung? Die Antwort ist eine Menge von Intervallen.",
  explanationHtml: `
    <p>Bei einer <strong>ganzrationalen Ungleichung</strong> suchst du alle x, für die f(x) &gt; 0, f(x) ≥ 0, f(x) &lt; 0 oder f(x) ≤ 0 gilt. Der Weg führt über den <strong>Vorzeichenverlauf</strong>:</p>
    <ol>
      <li>Nullstellen bestimmen und der Größe nach ordnen.</li>
      <li>Zwischen den Nullstellen das Vorzeichen von f bestimmen: einen Testwert einsetzen oder vom Vorzeichen des Leitkoeffizienten ausgehend bei jeder Nullstelle mit ungerader Vielfachheit das Vorzeichen wechseln.</li>
      <li>Die Intervalle mit passendem Vorzeichen herausgreifen. Bei &gt; und &lt; sind die Nullstellen ausgeschlossen, bei ≥ und ≤ gehören sie dazu.</li>
    </ol>
    <p>Die Lösungsmenge schreibt man als <strong>Vereinigung von Intervallen</strong>, etwa L = (−∞; −3) ∪ (−1; 1) ∪ (3; ∞). Eine runde Klammer bedeutet: Diese Randstelle gehört nicht dazu, eine eckige Klammer: Diese Randstelle gehört dazu.</p>
    <p><strong>Graphisch</strong> gedeutet heißt die Ungleichung: f(x) &gt; 0 sind genau die x-Werte, bei denen der Graph oberhalb der x-Achse liegt. f(x) ≤ 0 sind die Stellen, an denen der Graph die x-Achse berührt oder darunter verläuft.</p>
    <div class="example">f(x) = x⁴ − 10x² + 9 = (x + 3)(x + 1)(x − 1)(x − 3): Die Nullstellen sind −3, −1, 1 und 3. Das Vorzeichen wechselt an jeder davon, also gilt f(x) &gt; 0 für x &lt; −3, für −1 &lt; x &lt; 1 und für x &gt; 3. Damit ist L = (−∞; −3) ∪ (−1; 1) ∪ (3; ∞).</div>
    <div class="merke"><strong>Merke:</strong> Die Lösungsmenge besteht genau aus den Intervallen, in denen f das passende Vorzeichen hat. Bei ≥ und ≤ gehören die Nullstellen dazu, bei &gt; und &lt; nicht.</div>
  `,
  formulas: [
    {
      name: "Lösungsmenge",
      html: "L = (−∞; −3) ∪ (−1; 1) ∪ (3; ∞)",
      quantities: "die Intervalle mit dem passenden Vorzeichen von f",
    },
    {
      name: "Offene und geschlossene Enden",
      html: "f(x) &gt; 0: runde Klammer; f(x) ≥ 0: eckige Klammer",
      quantities: "die Nullstellen gehören nur bei ≥ und ≤ zur Lösungsmenge",
    },
    {
      name: "Vorzeichenwechsel",
      html: "an einer Nullstelle mit ungerader Vielfachheit wechselt das Vorzeichen",
      quantities: "bei gerader Vielfachheit bleibt das Vorzeichen gleich",
    },
  ],
  quiz: {
    question: "Für welche x gilt x² − 4 ≥ 0?",
    options: ["x ≤ −2 oder x ≥ 2", "−2 ≤ x ≤ 2", "x = −2 oder x = 2"],
    correctIndex: 0,
    explanation:
      "Die Nullstellen sind −2 und 2. Das Vorzeichen der Parabel ist außerhalb der Nullstellen positiv und zwischen ihnen negativ. Da die Ungleichung ≥ ist, gehören die Nullstellen dazu: L = (−∞; −2] ∪ [2; ∞).",
  },
  lab: {
    kind: "poly-inequality",
    title: "Labor: Vorzeichentabelle und Lösungsmenge",
    intro:
      "Der Term ist f(x) = a·(x − r₁)·(x − r₂)·(x − r₃)·(x − r₄). Verschiebe die Nullstellen, wähle das Vorzeichen von a und die Art der Ungleichung. Die Tabelle unter dem Graphen zeigt das Vorzeichen zwischen den Nullstellen, die grünen Stücke auf der x-Achse markieren die Lösungsmenge.",
    params: [
      { type: "range", key: "r1", label: "Erste Nullstelle", unit: "", min: -4, max: 4, step: 0.5, value: -3, digits: 1 },
      { type: "range", key: "r2", label: "Zweite Nullstelle", unit: "", min: -4, max: 4, step: 0.5, value: -1, digits: 1 },
      { type: "range", key: "r3", label: "Dritte Nullstelle", unit: "", min: -4, max: 4, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "r4", label: "Vierte Nullstelle", unit: "", min: -4, max: 4, step: 0.5, value: 3, digits: 1 },
      {
        type: "choice",
        key: "a",
        label: "Vorzeichen von a",
        options: [
          { value: 1, label: "a > 0" },
          { value: -1, label: "a < 0" },
        ],
        value: 1,
      },
      {
        type: "choice",
        key: "rel",
        label: "Ungleichung",
        options: [
          { value: 0, label: "f(x) > 0" },
          { value: 1, label: "f(x) ≥ 0" },
          { value: 2, label: "f(x) < 0" },
          { value: 3, label: "f(x) ≤ 0" },
        ],
        value: 2,
      },
    ],
    readouts: [
      {
        key: "vorzeichen",
        label: "Vorzeichentabelle",
        emphasis: true,
        compute: (v) => signChart(inequalityZeros(v), v.a),
      },
      {
        key: "loesung",
        label: "Lösungsmenge",
        emphasis: true,
        compute: (v) => solutionText(inequalityPieces(v)),
      },
      {
        key: "term",
        label: "Funktionsterm",
        compute: (v) =>
          `f(x) = ${factoredTerm(v.a, inequalityZeros(v).map((zero) => ({ r: zero.x, mult: zero.mult })))}`,
      },
      {
        key: "nullstellen",
        label: "Nullstellen",
        compute: (v) => inequalityZeros(v).map((zero) => fmt(zero.x)).join(", "),
      },
      { key: "dm", label: "Definitionsmenge", compute: () => "𝔻 = ℝ" },
    ],
    goals: [
      {
        id: "drei",
        text: "Die Lösungsmenge soll aus drei Intervallen bestehen.",
        check: (v) => inequalityPieces(v).length === 3,
      },
      {
        id: "eins",
        text: "Die Lösungsmenge soll aus genau einem Intervall bestehen.",
        check: (v) => inequalityPieces(v).length === 1,
      },
      {
        id: "leer",
        text: "Die Ungleichung soll keine Lösung haben: Der Graph liegt ganz unter der x-Achse.",
        check: (v) => inequalityPieces(v).length === 0,
      },
    ],
  },
  exercises: [
    {
      id: "ungleichung-loesen",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const k = rng.int(2, 5);
          const ausserhalb = rng.pick([true, false]);
          const relation = ausserhalb ? "≥ 0" : "≤ 0";
          return {
            prompt:
              "Löse die Ungleichung f(x) " +
              relation +
              " mit f(x) = x² − " +
              fmt(k * k) +
              ". Gib die Randwerte der Lösungsmenge an und sag, wo sie liegt.",
            given: [`f(x) = x² − ${fmt(k * k)}`],
            formulaHint:
              "Nullstellen bestimmen, dann das Vorzeichen zwischen den Nullstellen prüfen. Bei ≥ und ≤ gehören die Nullstellen zur Lösungsmenge.",
            anyOrder: [0, 1],
            fields: [
              numberField("Randwert =", -k, "", 2),
              numberField("Randwert =", k, "", 2),
              choiceField("Die Lösungsmenge liegt", ["außerhalb der Nullstellen", "zwischen den Nullstellen"], ausserhalb ? 0 : 1),
            ],
            steps: [
              `f(x) = x² − ${fmt(k * k)} = 0 liefert x = ${fmt(-k)} und x = ${fmt(k)}.`,
              `Außerhalb der Nullstellen ist x² − ${fmt(k * k)} positiv, dazwischen negativ.`,
              `<strong>L = ${ausserhalb ? `(−∞; ${fmt(-k)}] ∪ [${fmt(k)}; ∞)` : `[${fmt(-k)}; ${fmt(k)}]`}, also ${ausserhalb ? "außerhalb" : "zwischen"} der Nullstellen</strong>`,
            ],
            meta: { k, ausserhalb: ausserhalb ? 1 : 0 },
          };
        }
        const k = rng.int(2, 5);
        return {
          prompt:
            "Die Temperaturdifferenz eines Kühlfachs wird durch T(t) = t³ − " +
            fmt(k * k) +
            "t gemessen (t in h). Für welche Zeiten gilt T(t) ≤ 0? Gib die Randwerte der Lösungsmenge an.",
          given: [`T(t) = t³ − ${fmt(k * k)}t`],
          anyOrder: [0, 1, 2],
          fields: [
            numberField("Randwert =", -k, "", 2),
            numberField("Randwert =", 0, "", 2),
            numberField("Randwert =", k, "", 2),
            choiceField("Anzahl der Intervalle", ["eines", "zwei", "drei"], 1),
          ],
          steps: [
            `Ausklammern: T(t) = t · (t² − ${fmt(k * k)}) = t · (t − ${fmt(k)}) · (t + ${fmt(k)}).`,
            `Die Nullstellen sind ${fmt(-k)}, 0 und ${fmt(k)}. Das Vorzeichen wechselt an jeder davon.`,
            `T(t) ≤ 0 gilt für t ≤ ${fmt(-k)} und für 0 ≤ t ≤ ${fmt(k)}.`,
            `<strong>L = (−∞; ${fmt(-k)}] ∪ [0; ${fmt(k)}], also zwei Intervalle</strong>`,
          ],
          meta: { k },
        };
      },
    },
    {
      id: "vorzeichen-deuten",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const r1 = rng.int(-4, 0);
          const r2 = r1 + rng.int(2, 5);
          const term = `${shifted(r1)}${shifted(r2)}`;
          return {
            prompt:
              "Der Term f(x) = " +
              term +
              " gehört zu einer ganzrationalen Funktion. Für welche x gilt f(x) &gt; 0? Gib die Randwerte an und sage, wie viele Intervalle dazugehören.",
            given: [`f(x) = ${term}`],
            formulaHint:
              "Nullstellen: x einsetzen und das Vorzeichen links, zwischen und rechts von ihnen prüfen.",
            fields: [
              numberField("Randwert =", r1, "", 2),
              numberField("Randwert =", r2, "", 2),
              choiceField("Anzahl der Intervalle", ["eines", "zwei", "drei"], 1),
            ],
            steps: [
              `Die Nullstellen sind x = ${fmt(r1)} und x = ${fmt(r2)}.`,
              `Für x &lt; ${fmt(r1)} sind beide Faktoren negativ, das Produkt ist positiv; zwischen den Nullstellen ist es negativ; für x &gt; ${fmt(r2)} wieder positiv.`,
              `<strong>f(x) &gt; 0 gilt für x &lt; ${fmt(r1)} und für x &gt; ${fmt(r2)}: zwei Intervalle</strong>`,
            ],
            meta: { r1, r2 },
          };
        }
        // Die Nullstelle r₁ liegt vor x = 0 und damit außerhalb von 𝔻 = [0; +∞).
        const r1 = rng.int(-4, -1);
        const r2 = rng.int(1, 3);
        const r3 = r2 + rng.int(2, 4);
        const term = `${shifted(r1)}${shifted(r2)}${shifted(r3)}`;
        return {
          prompt:
            "Ein Bauteil wird überwacht; die Ausschussquote q(x) = " +
            term +
            " gilt nur für x ≥ 0. Für welche x ist die Quote höchstens 0? Gib die Randwerte der Lösungsmenge an und sage, wie viele Intervalle dazugehören.",
          given: [`q(x) = ${term}`, "𝔻 = [0; +∞)"],
          anyOrder: [0, 1],
          fields: [
            numberField("Randwert =", r2, "", 2),
            numberField("Randwert =", r3, "", 2),
            choiceField("Anzahl der Intervalle", ["eines", "zwei", "drei"], 0),
          ],
          steps: [
            `Die Nullstellen sind x = ${fmt(r1)}, x = ${fmt(r2)} und x = ${fmt(r3)}; alle drei sind einfach.`,
            "An jeder Nullstelle wechselt das Vorzeichen, also ist q(x) abwechselnd negativ und positiv.",
            `Für x ≥ 0 zählt nur der Teil der Lösungsmenge, der in 𝔻 liegt: q(x) ≤ 0 gilt für ${fmt(r2)} ≤ x ≤ ${fmt(r3)}; der Teil x ≤ ${fmt(r1)} liegt vor x = 0.`,
            `<strong>L = [${fmt(r2)}; ${fmt(r3)}], also ein Intervall</strong>`,
          ],
          meta: { r1, r2, r3 },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du löst ganzrationale Ungleichungen über den Vorzeichenverlauf und gibst die Lösungsmenge als Vereinigung von Intervallen an.",
};

const g8: Lesson = {
  id: "g8-sachkontext",
  stageId: STAGE_ID,
  stepNumber: 8,
  title: "Ganzrationale Funktionen im Sachkontext",
  subtitle: "Modellieren, rechnen und die Größe prüfen",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}: Sachkontexte mit ganzrationalen Funktionen, Interpretation, Prüfung im Kontext`,
  whyItMatters:
    "Ein Term ist erst dann ein Modell, wenn Einheiten, Definitionsbereich und Ergebnis zur Wirklichkeit passen. Genau an diesen Stellen entstehen in der Prüfung die meisten Fehler.",
  explanationHtml: `
    <p>Eine ganzrationale Funktion beschreibt Zusammenhänge, bei denen eine Größe von einer anderen abhängt: der Pegelstand eines Flusses von der Zeit, die Höhe einer Rampe von der Wegstrecke. Drei Schritte gehören dazu:</p>
    <ol>
      <li><strong>Modellieren:</strong> Die Situation wird durch einen Term beschrieben. Welche Größe hängt von welcher ab, welche Einheiten gehören dazu?</li>
      <li><strong>Rechnen:</strong> Nullstellen, Höchstwerte und das Verhalten am Rand werden aus dem Term bestimmt.</li>
      <li><strong>Prüfen:</strong> Passt das Ergebnis zur Wirklichkeit, und passt der Definitionsbereich zur Aufgabe?</li>
    </ol>
    <p>Die <strong>Definitionsmenge</strong> kommt aus der Sache, nicht aus dem Term: Zeit ab null, eine Länge höchstens so groß wie das Bauteil, eine Menge nur zwischen null und dem Höchstwert. Werte außerhalb sind nicht zulässig, auch wenn der Term sie berechnen würde.</p>
    <p><strong>Nullstellen als Zeitpunkte:</strong> Eine Nullstelle der Modellfunktion ist ein Zeitpunkt, an dem die beschriebene Größe null ist: Der Pegel ist wieder auf seinem Normalstand, der Behälter ist leer, der Ball ist am Boden. <strong>Extremwerte</strong> sind die höchsten oder tiefsten Werte, die der Sachverhalt zulässt, etwa der höchste Pegelstand.</p>
    <div class="example">Nach einem Starkregen steigt der Pegel eines Flusses. Das Modell beschreibt den Pegelanstieg mit h(t) = t · (4 − t) · (1 − t : 8) (t in h, h in dm). Für 0 ≤ t ≤ 8 ist der Pegel bei t = 0 und bei t = 8 wieder auf dem Normalstand, dazwischen steigt er auf einen Höchststand von 3,08 dm bei t = 1,69 h.</div>
    <div class="merke"><strong>Merke:</strong> Der Definitionsbereich kommt aus der Sache. Eine Nullstelle ist ein Zeitpunkt, an dem die Größe null ist, ein Extremwert der höchste oder tiefste erreichbare Wert. Beides muss am Ende zur Wirklichkeit passen.</div>
  `,
  formulas: [
    {
      name: "Modellfunktion",
      html: "h(t) = c · t · (T − t) · (1 − t : S)",
      quantities: "c Stärke, T Zeitpunkt des Scheitels, S Rückkehrzeit",
    },
    {
      name: "Höchststand",
      html: "t_max = (S + T − √(S² − S·T + T²)) : 3",
      quantities: "h_max = c · t_max · (T − t_max) · (1 − t_max : S)",
    },
    {
      name: "Definitionsmenge",
      html: "𝔻 = [0; S]",
      quantities: "Zeit ab null und höchstens bis zur Rückkehr",
    },
  ],
  quiz: {
    question:
      "Der Pegel eines Flusses steigt und fällt wieder. Welche Größe gehört zu einer Nullstelle der Pegelfunktion?",
    options: [
      "Der Zeitpunkt, an dem der Pegel wieder auf dem Normalstand liegt.",
      "Der Zeitpunkt des höchsten Pegelstands.",
      "Der Zeitpunkt, an dem der Pegel am größten ist.",
    ],
    correctIndex: 0,
    explanation:
      "Eine Nullstelle ist eine Stelle, an der die Funktion den Wert null annimmt. Die Pegeldifferenz zum Normalstand ist an dieser Stelle null, der Pegel liegt also wieder auf dem Normalstand. Der höchste Pegelstand ist dagegen ein Extremwert, keine Nullstelle.",
  },
  lab: {
    kind: "poly-context",
    title: "Labor: Der Pegelstand eines Flusses",
    intro:
      "Nach einem Starkregen steigt der Pegel eines Flusses und kehrt danach auf den Normalstand zurück. Das Modell h(t) = c · t · (T − t) · (1 − t : S) beschreibt den Pegelanstieg in dm für die Zeit t in h. Stelle Stärke, Scheitelzeit und Rückkehrzeit ein und lies Höchststand und Definitionsmenge ab.",
    params: [
      { type: "range", key: "c", label: "Stärke c des Anstiegs", unit: "", min: 0.25, max: 3, step: 0.25, value: 1, digits: 2 },
      { type: "range", key: "T", label: "Scheitelzeit T", unit: "h", min: 2, max: 10, step: 0.25, value: 4, digits: 2 },
      { type: "range", key: "S", label: "Rückkehrzeit S", unit: "h", min: 4, max: 14, step: 0.5, value: 8, digits: 1 },
    ],
    readouts: [
      {
        key: "term",
        label: "Pegelstand h(t)",
        emphasis: true,
        compute: (v) => `h(t) = ${polyTerm(floodCoefficients(v.c, v.T, v.S), 3, "t")}`,
      },
      {
        key: "hoehe",
        label: "Höchster Pegelstand",
        emphasis: true,
        unit: "dm",
        digits: 2,
        compute: (v) => floodModel(v.c, v.T, v.S).hMax,
      },
      {
        key: "zeit",
        label: "Zeitpunkt des Höchststands",
        unit: "h",
        digits: 2,
        compute: (v) => floodModel(v.c, v.T, v.S).tMax,
      },
      {
        key: "rueckkehr",
        label: "Rückkehr zum Normalstand",
        unit: "h",
        digits: 1,
        compute: (v) => floodModel(v.c, v.T, v.S).back,
      },
      {
        key: "dm",
        label: "Definitionsmenge",
        compute: (v) => `𝔻 = [0; ${fmt(v.S)}]`,
      },
    ],
    goals: [
      {
        id: "spitze",
        text: "Der höchste Pegelstand soll bei t = 3 h liegen.",
        check: (v) => Math.abs(floodModel(v.c, v.T, v.S).tMax - 3) < 0.02,
      },
      {
        id: "rueckkehr",
        text: "Nach 6 h soll der Pegel wieder auf dem Normalstand liegen.",
        check: (v) => Math.abs(v.S - 6) < 1e-9 && v.T < v.S,
      },
      {
        id: "hoehe",
        text: "Der höchste Pegelstand soll mindestens 10 dm betragen.",
        check: (v) => floodModel(v.c, v.T, v.S).hMax >= 10,
      },
    ],
  },
  exercises: [
    {
      id: "kontext-lesen",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const h0 = rng.int(0, 4);
          const p = rng.int(2, 8);
          const b = 2 * p;
          const a = -1;
          const yMax = a * p * p + b * p + h0;
          const term = polyTerm([h0, b, a]);
          return {
            prompt:
              "Ein Ball wird geworfen. Die Höhe über dem Boden beschreibt die Funktion h(x) = " +
              term +
              " (x in s, h in m). Wann ist der Ball am höchsten, und wie hoch ist er dann?",
            given: [`h(x) = ${term}`],
            formulaHint:
              "Der höchste Punkt einer Parabel ist der Scheitel: x_S = −b : (2a) und y_S = c − b² : (4a).",
            fields: [
              numberField("x =", p, "s", 2),
              numberField("h =", yMax, "m", 2),
            ],
            steps: [
              `Die allgemeine Form ist ax² + bx + c mit a = ${fmt(a)}, b = ${fmt(b)} und c = ${fmt(h0)}.`,
              `x_S = ${paren(-b)} : ${paren(2 * a)} = ${fmt(p)} und y_S = ${fmt(h0)} − ${paren((b * b) / (4 * a))} = ${fmt(yMax)}.`,
              `<strong>x = ${fmt(p)} s, h = ${fmt(yMax)} m</strong>`,
            ],
            meta: { a, b, h0, p },
          };
        }
        const c = rng.pick([0.5, 1, 1.5]);
        const T = rng.int(3, 6);
        const S = rng.int(8, 12);
        const coeffs = floodCoefficients(c, T, S);
        const term = polyTerm(coeffs, 3);
        return {
          prompt:
            "Der Pegelanstieg eines Flusses nach einem Starkregen wird durch h(t) = " +
            term +
            " beschrieben (t in h, h in dm). Wann ist der Pegel wieder auf dem Normalstand, und für welchen Zeitraum ist das Modell sinnvoll?",
          given: [`h(t) = ${term}`],
          fields: [
            numberField("Rückkehr bei t =", S, "h", 2),
            numberField("Modell gilt von t =", 0, "h", 2),
            numberField("Modell gilt bis t =", S, "h", 2),
          ],
          steps: [
            `Die Nullstellen von h sind t = 0 und die Rückkehrzeit; sie liegen am Anfang und am Ende des betrachteten Zeitraums.`,
            `Der Pegel ist von t = 0 bis t = ${fmt(S)} sinnvoll beschrieben, danach steigt das Modell weiter und liefert keine Werte mehr.`,
            `<strong>Der Pegel ist bei t = ${fmt(S)} h wieder auf dem Normalstand, das Modell gilt für 0 ≤ t ≤ ${fmt(S)} h</strong>`,
          ],
          meta: { c, T, S },
        };
      },
    },
    {
      id: "modell-pruefen",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const r1 = rng.int(1, 3);
          const r2 = r1 + rng.int(2, 4);
          const term = `−x² + ${fmt(r1 + r2)}x − ${fmt(r1 * r2)}`;
          return {
            prompt:
              "Die Höhe einer Rampe wird durch h(x) = " +
              term +
              " beschrieben (x in m). Für welche x liegt die Rampe über dem Boden, also ist h(x) &gt; 0? Gib die Randwerte an.",
            given: [`h(x) = ${term}`],
            formulaHint:
              "Die Nullstellen sind x = 1 und x = 2. Die Parabel ist nach unten geöffnet, also liegt sie zwischen den Nullstellen über dem Boden.",
            fields: [
              numberField("Randwert =", r1, "", 2),
              numberField("Randwert =", r2, "", 2),
              choiceField("Die Lösungsmenge liegt", ["zwischen den Nullstellen", "außerhalb der Nullstellen"], 0),
            ],
            steps: [
              `h(x) = −(x − ${fmt(r1)})(x − ${fmt(r2)}) = 0 liefert x = ${fmt(r1)} und x = ${fmt(r2)}.`,
              `Der Leitkoeffizient ist negativ, die Parabel ist nach unten geöffnet: Zwischen den Nullstellen ist h(x) &gt; 0.`,
              `<strong>${fmt(r1)} &lt; x &lt; ${fmt(r2)}, also zwischen den Nullstellen</strong>`,
            ],
            meta: { r1, r2 },
          };
        }
        const a = rng.pick([3, 6]);
        const x = (4 * a) / 3;
        const gain = (32 * a * a * a) / 27;
        const term = `−x³ + ${fmt(a * 2)}x²`;
        return {
          prompt:
            "Der Gewinn einer Veranstaltung ist G(x) = " +
            term +
            " Euro, wenn x Karten verkauft werden (x ganzzahlig, x ≥ 0). Bei wie vielen Karten ist der Gewinn am größten, und wie hoch ist er dann? Begründe deine Antwort mit der doppelten Lösung.",
          given: [`G(x) = ${term}`],
          fields: [
            numberField("x =", x, "", 2),
            numberField("G =", gain, "Euro", 2),
          ],
          steps: [
            `Der Höchstwert ist die größte Zahl y, für die die Gleichung G(x) = y eine doppelte Lösung hat.`,
            `Für y = ${fmt(gain)} ergibt sich −x³ + ${fmt(a * 2)}x² − ${fmt(gain)} = 0, also −(x − ${fmt(x)})²(x + ${fmt((2 * a) / 3)}) = 0.`,
            `Die doppelte Lösung x = ${fmt(x)} zeigt: Der Gewinn erreicht genau dort den Höchstwert ${fmt(gain)} Euro.`,
            `<strong>x = ${fmt(x)} Karten, G = ${fmt(gain)} Euro</strong>`,
          ],
          meta: { a, x, gain },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du beschreibst Sachverhalte durch ganzrationale Funktionen, bestimmst Nullstellen und Höchstwerte und prüfst das Ergebnis am Definitionsbereich.",
};

const g9: Lesson = {
  id: "g9-parameter",
  stageId: STAGE_ID,
  stepNumber: 9,
  title: "Ganzrationale Funktionen mit einem Parameter",
  subtitle: "Für welche Werte des Parameters gilt die verlangte Eigenschaft?",
  tracks: ["T"],
  lehrplan: "M11 LB 2 (T): ganzrationale Funktionen mit linearen Parametern",
  whyItMatters:
    "In der Technik ist fast jede Kennlinie mit einem Stellschraube-Parameter versehen: Mit dem Durchmesser eines Rohrs ändert sich die Kennlinie, und die Frage lautet immer: Welcher Wert des Parameters liefert die gewünschte Eigenschaft?",
  explanationHtml: `
    <p>Hängt eine ganzrationale Funktion von einem Parameter a ab, etwa f(x) = x³ − a·x² + b·x, so kann sich die <strong>Form des Graphen</strong> mit a ändern. Die Aufgabe lautet dann: <strong>Für welche Werte von a gilt die verlangte Eigenschaft?</strong></p>
    <p>Drei Eigenschaften lassen sich am Term ablesen:</p>
    <ul>
      <li><strong>Nullstellen:</strong> Ausklammern liefert sie. Der Faktor x ist immer eine Nullstelle; der quadratische Rest x² − a·x + b hat reelle Lösungen, wenn a² ≥ 4b.</li>
      <li><strong>Berührpunkt:</strong> Der quadratische Rest x² − a·x + b hat genau dann eine doppelte Lösung, wenn a² = 4b gilt. Der Graph berührt dann an dieser Stelle die x-Achse, ohne sie zu kreuzen.</li>
      <li><strong>Extrempunkte:</strong> Ein Extrempunkt ist eine Stelle, an der die Gleichung f(x) = y eine doppelte Lösung hat. Schreibt man f(x) = y in der Form (x − x₀)²(x + 2x₀) und vergleicht die Koeffizienten mit x³ − a·x² + b·x − y, so folgt 3x₀² − 2a·x₀ + b = 0. Diese Gleichung hat reelle Lösungen, wenn a² ≥ 3b; für a² &gt; 3b gibt es zwei Extrempunkte.</li>
    </ul>
    <p>Die <strong>Symmetrie</strong> ist eine weitere Eigenschaft: f(x) = x³ − a·x² + b·x ist genau dann punktsymmetrisch zum Ursprung, wenn a = 0, denn dann fehlt das gerade x²-Glied.</p>
    <p>Mit der Differenzialrechnung im nächsten Lernbereich werden die Extrempunkte noch einfacher zu finden; das Prinzip bleibt dasselbe: Man sucht die doppelten Lösungen.</p>
    <div class="example">f(x) = x³ − a·x² + x: Für a = 2 lautet der Term x³ − 2x² + x = x · (x − 1)². Die Nullstelle x = 1 ist doppelt: Der Graph berührt die x-Achse dort. Für |a| &gt; 2 gibt es drei verschiedene Nullstellen, für |a| &lt; 2 nur die Nullstelle x = 0.</div>
    <div class="merke"><strong>Merke:</strong> Die Nullstellen findet man durch Ausklammern; der quadratische Rest hat eine doppelte Lösung bei a² = 4b, zwei Extrempunkte gibt es bei a² &gt; 3b. Bei a² = 4b wird einer der beiden Punkte zur Berührstelle und ist kein Extrempunkt.</div>
  `,
  formulas: [
    {
      name: "Nullstellen der Parameterfunktion",
      html: "f(x) = x · (x² − a·x + b)",
      quantities: "die Nullstelle x = 0 immer, der Rest bei a² ≥ 4b",
    },
    {
      name: "Doppelte Nullstelle",
      html: "a² = 4b",
      quantities: "der quadratische Rest hat eine doppelte Lösung; der Graph berührt die x-Achse, ohne sie zu kreuzen",
    },
    {
      name: "Zwei Extrempunkte",
      html: "a² &gt; 3b und a² ≠ 4b",
      quantities: "3x₀² − 2a·x₀ + b = 0 liefert die Stellen der Extrempunkte",
    },
  ],
  quiz: {
    question:
      "Die Funktion f(x) = x³ − a·x² + x ist punktsymmetrisch zum Ursprung. Für welchen Wert von a gilt das?",
    options: ["a = 0", "a = 1", "a = 2"],
    correctIndex: 0,
    explanation:
      "Für f(−x) = −f(x) darf im Term kein gerade Exponent vorkommen. Das x²-Glied ist gerade, also muss sein Koeffizient verschwinden: a = 0. Dann ist f(x) = x³ + x tatsächlich punktsymmetrisch zum Ursprung.",
  },
  lab: {
    kind: "poly-parameter",
    title: "Labor: Kennlinie mit Parameter",
    intro:
      "Die Funktion f(x) = x³ − a·x² + b·x hängt an zwei Stellschrauben. Verschiebe den Parameter a und beobachte, wie Nullstellen, Vielfachheiten und Extrempunkte der Kennlinie reagieren. Die Anzeigen nennen die Nullstellen mit ihrer Vielfachheit und die kritischen Stellen.",
    params: [
      { type: "range", key: "a", label: "Parameter a", unit: "", min: -4, max: 4, step: 0.25, value: 1.25, digits: 2 },
      { type: "range", key: "b", label: "Koeffizient b von x", unit: "", min: 0.5, max: 2, step: 0.25, value: 0.75, digits: 2 },
    ],
    readouts: [
      {
        key: "term",
        label: "Funktionsterm",
        emphasis: true,
        compute: (v) =>
          `f(x) = x³ ${v.a === 0 ? "" : v.a > 0 ? " −" : " +"} ${fmt(Math.abs(v.a))}x² ${v.b >= 0 ? "+" : "−"} ${fmt(Math.abs(v.b))}x`,
      },
      {
        key: "nullstellen",
        label: "Nullstellen",
        emphasis: true,
        compute: (v) =>
          paramRoots(v.a, v.b)
            .map((root) => `${fmt(root.x)}${root.mult === 1 ? "" : " (doppelt)"}`)
            .join(", "),
      },
      {
        key: "anzahl",
        label: "Anzahl der Nullstellen",
        compute: (v) => paramRoots(v.a, v.b).length,
      },
      {
        key: "kritisch",
        label: "Kritische Stellen",
        compute: (v) => {
          const points = paramCritical(v.a, v.b);
          if (points.length === 0) return "keine";
          return points
            .map((p) => `${p.kind === "Terrasse" ? "waagrechte Stelle" : p.kind}${point(p.x, p.y)}`)
            .join(", ");
        },
      },
      {
        key: "symmetrie",
        label: "Symmetrie",
        compute: (v) => (v.a === 0 ? "punktsymmetrisch zum Ursprung" : "weder noch"),
      },
    ],
    goals: [
      {
        id: "beruehren",
        text: "Die Nullstelle x = 1 soll doppelt sein: Der Graph soll die x-Achse dort berühren.",
        check: (v) => Math.abs(v.b - 1) < 1e-9 && Math.abs(v.a - 2) < 1e-9,
      },
      {
        id: "extremen",
        text: "Der Graph soll zwei Extrempunkte haben, und keiner davon darf eine Berührstelle der x-Achse sein.",
        check: (v) => v.a * v.a > 3 * v.b && Math.abs(v.a * v.a - 4 * v.b) > 1e-9,
      },
      {
        id: "nullstelle2",
        text: "Die Nullstelle x = 2 soll vorkommen: Der Graph soll die x-Achse dort schneiden.",
        check: (v) => Math.abs(8 - 4 * v.a + 2 * v.b) < 1e-9,
      },
    ],
  },
  exercises: [
    {
      id: "parameter-wert",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const kind = rng.int(0, 2);
          if (kind === 0) {
            return {
              prompt:
                "Die Funktion f(x) = x³ − a·x² + x soll die Nullstelle x = 1 doppelt haben, damit der Graph die x-Achse dort berührt. Bestimme a.",
              given: ["f(x) = x³ − a·x² + x", "x = 1 soll eine doppelte Nullstelle sein"],
              formulaHint:
                "Doppelte Nullstelle heißt: Der Term muss den Faktor (x − 1)² enthalten. Multipliziere (x − 1)²(x + c) aus und vergleiche die Koeffizienten.",
              fields: [
                numberField("a =", 2, "", 2, {
                  slips: [{ value: -2, hint: "Vorzeichen: Der Koeffizient von x² ist negativ, wenn der Term x³ − a·x² lautet." }],
                }),
              ],
              steps: [
                "Ein Term mit der doppelten Nullstelle x = 1 und der einfachen Nullstelle x = 0 lautet (x − 1)²·x.",
                "Ausmultipliziert: (x² − 2x + 1)·x = x³ − 2x² + x.",
                "<strong>a = 2</strong>",
              ],
              meta: { kind },
            };
          }
          if (kind === 1) {
            return {
              prompt:
                "Die Funktion f(x) = x³ − a·x² + x soll die Nullstelle x = 2 haben. Bestimme a.",
              given: ["f(x) = x³ − a·x² + x", "x = 2 soll eine Nullstelle sein"],
              formulaHint: "Setze x = 2 in den Term ein und löse die Gleichung nach a auf.",
              fields: [
                numberField("a =", 2.5, "", 2, {
                  slips: [{ value: 5, hint: "Der Faktor 2 aus dem Auflösen: 8 − 4a + 2 = 0 liefert a = 2,5." }],
                }),
              ],
              steps: [
                "Einsetzen: f(2) = 8 − 4a + 2 = 0.",
                "Also 4a = 10 und a = 2,5.",
                "<strong>a = 2,5</strong>",
              ],
              meta: { kind },
            };
          }
          return {
            prompt:
              "Die Funktion f(x) = x³ − a·x² + x soll punktsymmetrisch zum Ursprung sein. Bestimme a.",
            given: ["f(x) = x³ − a·x² + x", "Der Graph ist punktsymmetrisch zum Ursprung."],
            formulaHint:
              "Für Punktsymmetrie darf im Term kein gerader Exponent vorkommen. Das x²-Glied ist gerade.",
            fields: [numberField("a =", 0, "", 2)],
            steps: [
              "Beim Wechsel x ↦ −x wechseln nur die ungeraden Glieder das Vorzeichen.",
              "Das x²-Glied müsste also verschwinden: a = 0.",
              "<strong>a = 0</strong>",
            ],
            meta: { kind },
          };
        }
        const kind = rng.int(0, 1);
        if (kind === 0) {
          const options = ["a > 0", "a < 0", "a = 0", "a ≥ 0"];
          return {
            prompt:
              "Für welche Werte von a hat die Funktion f_a(x) = x³ − a·x zwei Extrempunkte, also einen Hoch- und einen Tiefpunkt? Wähle die richtige Bedingung und gib den Grad der Funktion an.",
            given: ["f_a(x) = x³ − a·x"],
            fields: [
              choiceField("Bedingung für a", options, 0),
              numberField("Grad =", 3, "", 0),
            ],
            steps: [
              "Ein Extrempunkt ist eine Stelle, an der die Gleichung f_a(x) = y eine doppelte Lösung x₀ hat.",
              "Schreibt man die Gleichung als (x − x₀)²(x + 2x₀) = x³ − 3x₀²x + 2x₀³ und vergleicht mit x³ − a·x − y, so folgt a = 3x₀².",
              "Diese Bedingung ist nur für a &gt; 0 erfüllbar, und dann gibt es einen Hoch- und einen Tiefpunkt.",
              "<strong>Zwei Extrempunkte für a &gt; 0, Grad 3</strong>",
            ],
            meta: { kind },
          };
        }
        const options = ["a > 2 oder a < −2", "−2 < a < 2", "a = 2", "a = 0"];
        return {
          prompt:
            "Die Funktion f_a(x) = x³ − a·x² + x soll drei verschiedene Nullstellen haben. Für welche Werte von a gilt das? Wähle die richtige Bedingung und gib an, wie viele Nullstellen es dann sind.",
          given: ["f_a(x) = x³ − a·x² + x"],
          fields: [
            choiceField("Bedingung für a", options, 0),
            numberField("Anzahl der Nullstellen =", 3, "", 0),
          ],
          steps: [
            "Ausklammern: f_a(x) = x · (x² − a·x + 1).",
            "Der quadratische Rest hat reelle Lösungen, wenn a² − 4 ≥ 0, also |a| ≥ 2.",
            "Für |a| > 2 sind die beiden Lösungen von x² − a·x + 1 verschieden und auch nicht null: Es gibt drei verschiedene Nullstellen.",
            "<strong>Drei Nullstellen für a &gt; 2 oder a &lt; −2</strong>",
          ],
          meta: { kind },
        };
      },
    },
    {
      id: "beruehrstelle",
      make: (rng, level): ExerciseTask => {
        const x0 = rng.int(1, 3);
        const a = x0;
        if (level === 1) {
          return {
            prompt:
              "Die Funktion f(x) = x³ − " +
              fmt(a) +
              "x² + x hat die Nullstelle x = " +
              fmt(x0) +
              " doppelt. Erkläre, was das für den Graphen bedeutet, und gib an, für welchen Wert von a die Nullstelle x = 2 auftritt.",
            given: [`f(x) = x³ − ${fmt(a)}x² + x`],
            formulaHint:
              "Einsetzen liefert die Gleichung für a. Eine doppelte Nullstelle bedeutet: Der Graph berührt die x-Achse und kreuzt sie nicht.",
            fields: [
              numberField("a für x = 2:", 2.5, "", 2),
              choiceField("Der Graph", ["berührt die x-Achse", "schneidet die x-Achse"], 0),
            ],
            steps: [
              "Für x = 2 gilt: 8 − 2a + 2 = 0, also a = 2,5.",
              "Eine doppelte Nullstelle bedeutet, dass der Graph die x-Achse dort berührt und das Vorzeichen nicht wechselt.",
              "<strong>a = 2,5, der Graph berührt die x-Achse</strong>",
            ],
            meta: { x0, a },
          };
        }
        return {
          prompt:
            "Der Betrieb einer Anlage misst die Fördermenge m(x) = x³ − " +
            fmt(a) +
            "x² + x (x in m³). Bei x = " +
            fmt(x0) +
            " ist die Menge null, und die Nullstelle ist doppelt. Erkläre, was das für den Verlauf des Graphen bedeutet, und bestimme den Wert von a, bei dem x = 2 eine Nullstelle ist.",
          given: [`m(x) = x³ − ${fmt(a)}x² + x`, `x = ${fmt(x0)} ist eine doppelte Nullstelle`],
          fields: [
            numberField("a für x = 2:", 2.5, "", 2),
            choiceField("Der Verlauf bei x = " + fmt(x0), ["Berührstelle der x-Achse", "Schnitt mit der x-Achse"], 0),
          ],
          steps: [
            `Die doppelte Nullstelle x = ${fmt(x0)} bedeutet: Der Graph berührt die x-Achse dort und wechselt das Vorzeichen nicht.`,
            "Für x = 2 gilt 8 − 2a + 2 = 0, also a = 2,5.",
            "<strong>Berührstelle der x-Achse, a = 2,5</strong>",
          ],
          meta: { x0, a },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du findest sämtliche Parameterwerte, für die eine ganzrationale Funktion eine verlangte Eigenschaft annimmt.",
};

export const STAGE_GANZRATIONAL: Stage = {
  id: STAGE_ID,
  stageNumber: 2,
  title: "Ganzrationale Funktionen",
  subtitle: "Grad, Nullstellen und Vielfachheit, Formen, Symmetrie, Globalverlauf, Ungleichungen",
  icon: "〰️",
  accent: "#0d9488",
  badgeTitle: "Polynom-Profi",
  lehrplanLabel: "LB 2 (T) · LB 2 (NT)",
  lessons: [g1, g2, g3, g4, g5, g6, g7, g8, g9],
};
