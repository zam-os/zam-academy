/**
 * Etappe 3: Grundlagen der Differenzialrechnung.
 *
 * Lektionen (id: Laborart):
 *   d1-differenzenquotient: secant
 *   d2-differenzialquotient: tangent-limit
 *   d3-ableitungsfunktion: derivative-graph
 *   d4-ableitungsregeln: derivative-rules
 *   d5-tangente: tangent-line
 *   d6-monotonie-extrempunkte: monotonic-extrema
 *   d7-kruemmung-wendepunkte: curvature
 *   d8-kurvendiskussion: curve-sketch
 *   d9-parameter (nur T): deriv-parameter
 *
 * Jede Lektion nennt ihre Ausbildungsrichtungen in `tracks` und ihren
 * Lernbereich in `lehrplan`.
 */
import { fmt, linear, shifted } from "../exercises/format";
import {
  CUBIC,
  CURVATURE_FUNCTIONS,
  CUBIC_MINUS,
  CUBIC_MINUS_PRIME,
  PARABOLA,
  extremaOf,
  extremaText,
  globalText,
  inflectionPoints,
  inflectionText,
  maxDerivativeOn,
  monotonicText,
  polyDeriv,
  polyDerivCoeffs,
  polySecond,
  polyTerm,
  polyValue,
  realRoots,
  rootsText,
  secantSlope,
  symmetryText,
} from "../lab/views-differenzial";
import type { ExerciseTask, Lesson, Stage } from "../model/types";
import { choiceField, numberField } from "./helpers";

const STAGE_ID = "stage-3-differenzial";
const LEHRPLAN = "M11 LB 3 (T) · M11 LB 3 (NT): Grundlagen der Differenzialrechnung bei ganzrationalen Funktionen";

/** The tangent slope of f(x) = x² at x₀. */
const slopeOfParabola = (x0: number): number => 2 * x0;

/** The difference quotient of f(x) = x³ between x₀ and x₀ + h. */
const quotientOfCubic = (x0: number, h: number): number => 3 * x0 * x0 + 3 * x0 * h + h * h;

/**
 * "a − b" as the German textbook writes it: a negative second value stands in
 * brackets, so that no minus sign ever follows another one.
 */
const minus = (a: number, b: number, digits = 0): string =>
  b < 0 ? `${fmt(a, digits)} − (${fmt(b, digits)})` : `${fmt(a, digits)} − ${fmt(b, digits)}`;

/** A signed addend: "+ 3" or "− 3", so that no minus follows another one. */
const addend = (value: number, digits = 0): string =>
  value < 0 ? `− ${fmt(-value, digits)}` : `+ ${fmt(value, digits)}`;

/** A product "a·b", with a negative factor in brackets. */
const product = (a: number, b: number, digits = 0): string =>
  b < 0 ? `${fmt(a, digits)}·(${fmt(b, digits)})` : `${fmt(a, digits)}·${fmt(b, digits)}`;

/** A term like "3x²" or "x²" when the coefficient is 1. */
const coefTerm = (coefficient: number, variable: string): string => {
  if (coefficient === 1) return variable;
  if (coefficient === -1) return `−${variable}`;
  return `${fmt(coefficient)}${variable}`;
};

// 3.1 Differenzenquotient und Sekante ─────────────────────────────────────

const d1: Lesson = {
  id: "d1-differenzenquotient",
  stageId: STAGE_ID,
  stepNumber: 1,
  title: "Differenzenquotient und Sekantensteigung",
  subtitle: "Mittlere Änderungsrate am Funktionsgraphen",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}, Differenzenquotient als Steigung der Sekante`,
  whyItMatters:
    "Ob eine Straße steil oder flach verläuft und wie schnell ein Auto im Mittel unterwegs ist, beides sind Differenzenquotienten. In der Abschlussprüfung ist die mittlere Änderungsrate der erste Schritt zur Ableitung.",
  explanationHtml: `
    <p>Zwei Punkte P(x₀ | f(x₀)) und Q(x₁ | f(x₁)) auf dem Graphen einer Funktion verbindet eine <strong>Sekante</strong>. Ihre Steigung ist der Quotient aus der Höhendifferenz und der waagerechten Strecke:</p>
    <p><strong>m = (f(x₁) − f(x₀)) : (x₁ − x₀)</strong></p>
    <p>Setzt man x₁ = x₀ + h, so erhält man den <strong>Differenzenquotienten</strong>:</p>
    <p><strong>m = (f(x₀ + h) − f(x₀)) : h</strong></p>
    <p>Der Differenzenquotient ist also genau die Steigung der Sekante. Er beschreibt, wie sich der Funktionswert <strong>im Mittel</strong> zwischen x₀ und x₀ + h verändert hat, die <strong>mittlere Änderungsrate</strong>. Dieselbe Größe heißt in der Physik <strong>Durchschnittsgeschwindigkeit</strong>: Strecke durch Zeit.</p>
    <ul>
      <li><strong>h = 0 ist verboten:</strong> durch null teilt man nicht. P und Q müssen verschiedene Punkte sein.</li>
      <li>Je größer h ist, desto länger ist die Strecke zwischen P und Q und desto mehr zählt der ganze Verlauf zwischen den beiden Punkten.</li>
      <li>Bei f(x) = x³ gilt m = 3x₀² + 3x₀·h + h². Der Teil 3x₀² + 3x₀·h bleibt auch für sehr kleines h fast gleich, der Term h² wird dagegen immer kleiner. Genau das macht den Grenzübergang möglich.</li>
    </ul>
    <div class="example">f(x) = x³, P(1 | 1) und Q(3 | 27): h = 2, m = (27 − 1) : 2 = 26 : 2 = 13. Die Sekante steigt also 13 Einheiten je Einheit. Mit Q(2 | 8) wird h = 1 und m = (8 − 1) : 1 = 7.</div>
    <div class="merke"><strong>Merke:</strong> Der Differenzenquotient ist die Steigung der Sekante und damit die mittlere Änderungsrate. Je kleiner h, desto näher liegt die Sekante am Graphen.</div>
  `,
  formulas: [
    {
      name: "Differenzenquotient",
      html: "m = (f(x₀ + h) − f(x₀)) : h",
      quantities: "h = x_Q − x₀, h ≠ 0; m: Steigung der Sekante, mittlere Änderungsrate",
    },
    {
      name: "Steigung der Sekante",
      html: "m = (f(x₁) − f(x₀)) : (x₁ − x₀)",
      quantities: "P(x₀ | f(x₀)) und Q(x₁ | f(x₁)) auf dem Graphen",
    },
  ],
  quiz: {
    question: "Was beschreibt der Differenzenquotient (f(x₀ + h) − f(x₀)) : h?",
    options: [
      "Die Steigung der Sekante durch die Punkte P und Q.",
      "Die Steigung der Tangente im Punkt P.",
      "Den Funktionswert der Funktion an der Stelle x₀ + h.",
    ],
    correctIndex: 0,
    explanation:
      "Der Differenzenquotient ist die Höhendifferenz geteilt durch die waagerechte Strecke, also die Steigung der Sekante. Die Tangentensteigung entsteht erst, wenn h gegen null geht.",
  },
  lab: {
    kind: "secant",
    title: "Labor: Sekante und Differenzenquotient",
    intro:
      "Ziehe P, Q und R auf dem Graphen von f mit x³. Die violette Sekante verbindet P und Q, die gestrichelte Fläche zeigt die Waagerechte h und die Höhendifferenz. Beobachte, wie der Differenzenquotient auf die Lage der Punkte reagiert.",
    params: [
      { type: "range", key: "x0", label: "Punkt P: x-Koordinate", unit: "", min: -3, max: 3, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "x1", label: "Punkt Q: x-Koordinate", unit: "", min: -3, max: 3, step: 0.5, value: 3, digits: 1 },
      { type: "range", key: "x2", label: "Punkt R: x-Koordinate", unit: "", min: -3, max: 3, step: 0.5, value: -1, digits: 1 },
    ],
    readouts: [
      { key: "h1", label: "h von P nach Q", compute: (v) => v.x1 - v.x0, digits: 2 },
      {
        key: "m1",
        label: "Differenzenquotient P–Q",
        emphasis: true,
        compute: (v) => {
          const m = secantSlope(CUBIC, v.x0, v.x1);
          return m === undefined ? "Q liegt auf P: nicht definiert" : fmt(m);
        },
      },
      { key: "h2", label: "h von P nach R", compute: (v) => v.x2 - v.x0, digits: 2 },
      {
        key: "m2",
        label: "Differenzenquotient P–R",
        compute: (v) => {
          const m = secantSlope(CUBIC, v.x0, v.x2);
          return m === undefined ? "R liegt auf P: nicht definiert" : fmt(m);
        },
      },
    ],
    goals: [
      {
        id: "steigung-4",
        text: "Erreiche eine Sekante P–Q mit der Steigung 4.",
        check: (v) => {
          const m = secantSlope(CUBIC, v.x0, v.x1);
          return m !== undefined && Math.abs(m - 4) < 1e-9;
        },
      },
      {
        id: "zwei-h",
        text: "Führe zwei verschiedene Werte von h zur selben Steigung: Die Sekanten P–Q und P–R müssen parallel sein.",
        check: (v) => {
          const m1 = secantSlope(CUBIC, v.x0, v.x1);
          const m2 = secantSlope(CUBIC, v.x0, v.x2);
          if (m1 === undefined || m2 === undefined) return false;
          return Math.abs(m1 - m2) < 1e-9 && v.x1 !== v.x2;
        },
      },
      {
        id: "punkt-1-1",
        text: "Die Sekante P–Q soll durch den Punkt (1 | 1) des Graphen gehen.",
        check: (v) => v.x1 === 1 && v.x1 !== v.x0,
      },
    ],
  },
  exercises: [
    {
      id: "differenzenquotient",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const x0 = rng.pick([-2, -1, 0, 1, 2]);
          const h = rng.pick([-2, -1, 1, 2]);
          const m = quotientOfCubic(x0, h);
          const numerator = Math.pow(x0 + h, 3) - Math.pow(x0, 3);
          return {
            prompt: `Berechne den Differenzenquotienten der Funktion f(x) = x³ an der Stelle x₀ = ${fmt(x0)} mit h = ${fmt(h)}.`,
            given: [`f(x) = x³`, `x₀ = ${fmt(x0)}`, `h = ${fmt(h)}`],
            formulaHint: "m = (f(x₀ + h) − f(x₀)) : h",
            fields: [
              numberField("Differenzenquotient m =", m, "", 2, {
                slips: [
                  {
                    value: numerator,
                    hint: "Das ist nur der Zähler: Die Höhendifferenz muss noch durch h geteilt werden.",
                  },
                  {
                    value: 3 * x0 * x0,
                    hint: "Das ist der Grenzwert für h gegen 0, nicht der Differenzenquotient für dein h.",
                  },
                ],
              }),
              numberField("f(x₀ + h) =", Math.pow(x0 + h, 3), "", 2),
            ],
            steps: [
              `Funktionswerte: f(${fmt(x0)}) = ${fmt(Math.pow(x0, 3))} und f(${fmt(x0 + h)}) = ${fmt(Math.pow(x0 + h, 3))}.`,
              `Höhendifferenz: ${minus(Math.pow(x0 + h, 3), Math.pow(x0, 3))} = ${fmt(numerator)}; waagerechte Strecke: h = ${fmt(h)}.`,
              `<strong>m = ${fmt(numerator)} : ${fmt(h)} = ${fmt(m)}</strong>`,
            ],
            meta: { x0, h, m },
          };
        }
        const x0 = rng.pick([1, 2, 3]);
        const x1 = x0 + 2;
        const rise = x1 * x1 - x0 * x0;
        const m = rise / (x1 - x0);
        const rise2 = x1 * x1 - (x1 - 1) * (x1 - 1);
        const m2 = rise2;
        return {
          prompt: `Beim Bau einer Landstraße wird ihr Höhenverlauf durch f(x) = x² beschrieben (x in km, y in m). Wie viele Höhenmeter steigt die Straße zwischen Kilometer ${fmt(x0)} und Kilometer ${fmt(x1)}, wie groß ist die mittlere Steigung auf diesem Abschnitt (Höhenmeter je Kilometer) und wie groß ist die mittlere Steigung zwischen Kilometer ${fmt(x1 - 1)} und Kilometer ${fmt(x1)}?`,
          given: [
            "f(x) = x², x in km, y in m",
            `Abschnitt 1: von Kilometer ${fmt(x0)} bis Kilometer ${fmt(x1)}`,
            `Abschnitt 2: von Kilometer ${fmt(x1 - 1)} bis Kilometer ${fmt(x1)}`,
          ],
          fields: [
            numberField("Höhendifferenz Abschnitt 1:", rise, "m", 0),
            numberField("mittlere Steigung Abschnitt 1:", m, "m/km", 0),
            numberField("mittlere Steigung Abschnitt 2:", m2, "m/km", 0),
          ],
          steps: [
            `Höhen: f(${fmt(x0)}) = ${fmt(x0 * x0)} m und f(${fmt(x1)}) = ${fmt(x1 * x1)} m.`,
            `Abschnitt 1: ${fmt(x1 * x1)} − ${fmt(x0 * x0)} = ${fmt(rise)} m auf ${fmt(x1 - x0)} km, also ${fmt(rise)} : ${fmt(x1 - x0)} = ${fmt(m)} m je km.`,
            `Abschnitt 2: ${fmt(x1 * x1)} − ${fmt((x1 - 1) * (x1 - 1))} = ${fmt(rise2)} m auf 1 km, also ${fmt(m2)} m je km.`,
            `<strong>${fmt(rise)} m Höhendifferenz, mittlere Steigung ${fmt(m)} m/km und ${fmt(m2)} m/km</strong>`,
          ],
          meta: { x0, x1, rise, m, m2 },
        };
      },
    },
    {
      id: "sekantensteigung",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const p = rng.int(-4, 4);
          let q = rng.int(-4, 4);
          if (q === p) q = p >= 4 ? p - 1 : p + 1;
          const dy = q * q - p * p;
          const m = p + q;
          return {
            prompt: `Die Punkte P(${fmt(p)} | ${fmt(p * p)}) und Q(${fmt(q)} | ${fmt(q * q)}) liegen auf dem Graphen von f(x) = x². Berechne die Höhendifferenz und die Steigung der Sekante durch P und Q.`,
            given: [`f(x) = x²`, `P(${fmt(p)} | ${fmt(p * p)})`, `Q(${fmt(q)} | ${fmt(q * q)})`],
            formulaHint: "m = (f(x₁) − f(x₀)) : (x₁ − x₀)",
            fields: [
              numberField("Höhendifferenz =", dy, "", 0),
              numberField("Sekantensteigung m =", m, "", 0, {
                slips: [
                  { value: q - p, hint: "Das ist die waagerechte Strecke. Zur Steigung gehört die Höhendifferenz im Zähler." },
                  { value: dy, hint: "Das ist die Höhendifferenz. Sie muss noch durch die waagerechte Strecke geteilt werden." },
                ],
              }),
            ],
            steps: [
              `Höhendifferenz: f(${fmt(q)}) − f(${fmt(p)}) = ${minus(q * q, p * p)} = ${fmt(dy)}.`,
              `Waagerechte Strecke: ${minus(q, p)} = ${fmt(q - p)}.`,
              `<strong>m = ${fmt(dy)} : ${fmt(q - p)} = ${fmt(m)}</strong>`,
            ],
            meta: { p, q, dy, m },
          };
        }
        const k = rng.pick([2, 3, 4]);
        const s1 = k;
        const s2 = 4 * k;
        const s3 = 9 * k;
        return {
          prompt:
            `Ein LKW fährt nach der Weg-Zeit-Funktion s(t) = ${fmt(k)}·t² (t in Stunden, s in km). Wie weit ist er nach zwei Stunden gefahren, wie groß ist seine Durchschnittsgeschwindigkeit in der ersten Stunde und wie groß in der zweiten Stunde?`,
          given: [`s(t) = ${fmt(k)}·t², t in h, s in km`, "s(1) = s(2) = s(3) gesucht"],
          fields: [
            numberField("Strecke nach zwei Stunden:", s2, "km", 0),
            numberField("Durchschnittsgeschwindigkeit erste Stunde:", s2 - s1, "km/h", 0),
            numberField("Durchschnittsgeschwindigkeit zweite Stunde:", s3 - s2, "km/h", 0),
          ],
          steps: [
            `Werte: s(1) = ${fmt(k)}·1 = ${fmt(s1)} km, s(2) = ${fmt(k)}·4 = ${fmt(s2)} km, s(3) = ${fmt(k)}·9 = ${fmt(s3)} km.`,
            `Nach zwei Stunden ist er ${fmt(s2)} km gefahren; das ist die Strecke s(2).`,
            `Erste Stunde: ${fmt(s2)} − ${fmt(s1)} = ${fmt(s2 - s1)} km in 1 h. Zweite Stunde: ${fmt(s3)} − ${fmt(s2)} = ${fmt(s3 - s2)} km in 1 h.`,
            `<strong>${fmt(s2)} km nach zwei Stunden, ${fmt(s2 - s1)} km/h in der ersten und ${fmt(s3 - s2)} km/h in der zweiten Stunde</strong>`,
          ],
          meta: { k, s1, s2, s3 },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du berechnest Differenzenquotienten, liest sie als Sekantensteigung und deutest sie als mittlere Änderungsrate.",
};

// 3.2 Differenzialquotient als Grenzwert ───────────────────────────────────

const d2: Lesson = {
  id: "d2-differenzialquotient",
  stageId: STAGE_ID,
  stepNumber: 2,
  title: "Vom Differenzenquotienten zum Differenzialquotienten",
  subtitle: "Die Tangente als Grenzlage der Sekante",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}, Differenzialquotient als Grenzwert des Differenzenquotienten`,
  whyItMatters:
    "Die Momentangeschwindigkeit eines Autos, die Grenzkosten einer Produktion und die Steigung einer Straße genau an einer Stelle: All das ist der Differenzialquotient. Ohne ihn lässt sich später keine Tangente und kein Extrempunkt bestimmen.",
  explanationHtml: `
    <p>Der <strong>Differenzialquotient</strong> f′(x₀) ist der <strong>Grenzwert</strong> des Differenzenquotienten, wenn h gegen 0 geht. Er ist die <strong>Steigung der Tangente</strong> an den Graphen in P(x₀ | f(x₀)).</p>
    <p>Der Zusammenhang ist geometrisch: Solange h groß ist, spannt die Sekante über einen langen Weg des Graphen. Je kleiner h wird, desto näher rückt die Sekante an den Graphen heran und desto mehr nähert sie sich der Tangente in P. Im Grenzfall hat die Sekante genau die Steigung der Tangente.</p>
    <ul>
      <li><strong>f′(x₀) = lim<sub>h → 0</sub> (f(x₀ + h) − f(x₀)) : h</strong></li>
      <li>Der Grenzwert beschreibt die <strong>lokale Änderungsrate</strong>: Wie stark ändert sich f an der Stelle x₀, wenn x sich ganz wenig ändert? Das ist die <strong>Momentangeschwindigkeit</strong> bzw. die <strong>Grenzkosten</strong> eines Produkts.</li>
      <li>Für f(x) = x² ist der Differenzenquotient (x₀ + h)² − x₀² geteilt durch h = 2x₀ + h. Der Term h verschwindet beim Grenzübergang, übrig bleibt 2x₀.</li>
      <li>Die Tangente berührt den Graphen in P und liegt sonst oberhalb oder unterhalb. Ihre Steigung beschreibt, wie steil der Graph dort ist.</li>
    </ul>
    <div class="example">f(x) = x² und P(1 | 1): Für h = 1 ist der Differenzenquotient (4 − 1) : 1 = 3, für h = 0,1 ist er (1,21 − 1) : 0,1 = 2,1 und für h = 0,01 ist er 2,01. Der Grenzwert ist 2: Die Tangente in P(1 | 1) hat die Steigung 2.</div>
    <div class="merke"><strong>Merke:</strong> Der Differenzialquotient ist der Grenzwert des Differenzenquotienten für h gegen 0 und damit die Steigung der Tangente in P. Er beschreibt die lokale Änderungsrate an der Stelle x₀.</div>
  `,
  formulas: [
    {
      name: "Differenzialquotient",
      html: "f′(x₀) = lim<sub>h → 0</sub> (f(x₀ + h) − f(x₀)) : h",
      quantities: "Steigung der Tangente in P(x₀ | f(x₀)), lokale Änderungsrate",
    },
    {
      name: "Grenzwert bei f(x) = x²",
      html: "lim<sub>h → 0</sub> (2x₀ + h) = 2x₀",
      quantities: "x₀: Stelle des Berührpunkts P",
    },
    {
      name: "Momentangeschwindigkeit",
      html: "v(t₀) = lim<sub>h → 0</sub> (s(t₀ + h) − s(t₀)) : h",
      quantities: "s: Weg-Zeit-Funktion, t₀: Zeitpunkt in s",
    },
  ],
  quiz: {
    question: "Was ist der Differenzialquotient f′(x₀)?",
    options: [
      "Der Grenzwert des Differenzenquotienten für h gegen 0, also die Steigung der Tangente in x₀.",
      "Der Differenzenquotient für h = 1.",
      "Der Funktionswert f(x₀) an der Stelle x₀.",
    ],
    correctIndex: 0,
    explanation:
      "Erst im Grenzübergang h gegen 0 wird aus der Sekante die Tangente. Der Differenzenquotient für ein festes h bleibt eine Sekantensteigung und ist kein Grenzwert.",
  },
  lab: {
    kind: "tangent-limit",
    title: "Labor: Aus der Sekante wird die Tangente",
    intro:
      "Bewege den Berührpunkt P auf der Parabel und verkleinere h Schritt für Schritt. Die gestrichelte Tangente bleibt an P liegen, während die violette Sekante immer näher an sie heranrückt.",
    params: [
      { type: "range", key: "x0", label: "Berührpunkt P: x-Koordinate", unit: "", min: -3, max: 3, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "h", label: "Schrittweite h", unit: "", min: 0.05, max: 2, step: 0.05, value: 1, digits: 2 },
    ],
    readouts: [
      { key: "h", label: "h", compute: (v) => v.h, digits: 2 },
      {
        key: "dq",
        label: "Differenzenquotient",
        emphasis: true,
        compute: (v) => fmt((PARABOLA(v.x0 + v.h) - PARABOLA(v.x0)) / v.h),
      },
      { key: "grenzwert", label: "Grenzwert f′(x₀)", compute: (v) => fmt(slopeOfParabola(v.x0)) },
      {
        key: "abweichung",
        label: "Abweichung zum Grenzwert",
        compute: (v) =>
          fmt(Math.abs((PARABOLA(v.x0 + v.h) - PARABOLA(v.x0)) / v.h - slopeOfParabola(v.x0))),
      },
    ],
    goals: [
      {
        id: "klein-h",
        text: "Verkleinere h so weit, dass die Abweichung zum Grenzwert höchstens 0,1 beträgt.",
        check: (v) => v.h <= 0.1 + 1e-9,
      },
      {
        id: "tiefpunkt",
        text: "Setze den Berührpunkt P auf den Tiefpunkt der Parabel.",
        check: (v) => v.x0 === 0,
      },
      {
        id: "grenzwert-4",
        text: "Der Grenzwert des Differenzenquotienten soll 4 sein.",
        check: (v) => Math.abs(slopeOfParabola(v.x0) - 4) < 1e-9,
      },
    ],
  },
  exercises: [
    {
      id: "grenzwert-cubic",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const x0 = rng.pick([-2, -1, 0, 1, 2]);
          const h = rng.pick([1, 2]);
          const dq = quotientOfCubic(x0, h);
          const limit = 3 * x0 * x0;
          return {
            prompt: `Berechne für f(x) = x³ den Differenzenquotienten an der Stelle x₀ = ${fmt(x0)} mit h = ${fmt(h)} und danach den Grenzwert dieses Quotienten für h gegen 0.`,
            given: [`f(x) = x³`, `x₀ = ${fmt(x0)}`, `h = ${fmt(h)}`],
            formulaHint:
              "Differenzenquotient: (f(x₀ + h) − f(x₀)) : h; bei f(x) = x³ ist er 3x₀² + 3x₀·h + h², im Grenzwert bleibt 3x₀²",
            fields: [
              numberField("Differenzenquotient =", dq, "", 2, {
                slips: [
                  {
                    value: limit,
                    hint: "Das ist schon der Grenzwert. Der Differenzenquotient für dein h enthält zusätzlich 3x₀·h und h².",
                  },
                ],
              }),
              numberField("Grenzwert f′(x₀) =", limit, "", 2, {
                slips: [
                  {
                    value: dq,
                    hint: "Der Grenzwert entsteht erst für h gegen 0: Lass h weg, dann bleibt 3x₀².",
                  },
                ],
              }),
            ],
            steps: [
              `Differenzenquotient: (f(x₀ + h) − f(x₀)) : h = (${minus(Math.pow(x0 + h, 3), Math.pow(x0, 3))}) : ${fmt(h)} = ${fmt(dq)}.`,
              `Für h gegen 0 verschwinden die Terme mit h: Es bleibt 3x₀² = ${fmt(3 * x0 * x0)}.`,
              `<strong>Differenzenquotient ${fmt(dq)}, Grenzwert f′(${fmt(x0)}) = ${fmt(limit)}</strong>`,
            ],
            meta: { x0, h, dq, limit },
          };
        }
        const k = rng.pick([2, 3, 4]);
        return {
          prompt:
            `Ein Auto fährt nach der Weg-Zeit-Funktion s(t) = ${fmt(k)}·t² (t in Stunden, s in km). Wie groß ist seine Durchschnittsgeschwindigkeit in der ersten Stunde und wie groß seine Momentangeschwindigkeit nach einer Stunde?`,
          given: [`s(t) = ${fmt(k)}·t², t in h, s in km`, "s(0) = 0"],
          fields: [
            numberField("Durchschnittsgeschwindigkeit in der ersten Stunde:", k, "km/h", 0),
            numberField("Momentangeschwindigkeit nach einer Stunde:", 2 * k, "km/h", 0),
          ],
          steps: [
            `Nach einer Stunde ist das Auto ${fmt(k)}·1 = ${fmt(k)} km gefahren, also ${fmt(k)} km/h im Durchschnitt der ersten Stunde.`,
            `Differenzenquotient: (${fmt(k)}·(1 + h)² − ${fmt(k)}) : h = ${fmt(2 * k)} + ${fmt(k)}·h.`,
            `Für h gegen 0 bleibt ${fmt(2 * k)}: Das ist die Momentangeschwindigkeit nach einer Stunde.`,
            `<strong>Durchschnittsgeschwindigkeit ${fmt(k)} km/h, Momentangeschwindigkeit ${fmt(2 * k)} km/h</strong>`,
          ],
          meta: { k },
        };
      },
    },
    {
      id: "grenzwert-quadratic",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const x0 = rng.pick([-3, -2, -1, 0, 1, 2, 3]);
          const h = rng.pick([0.5, 1, 2]);
          const dq = 2 * x0 + h;
          const limit = 2 * x0;
          return {
            prompt: `Die Tangente an f(x) = x² berührt den Graphen in P(${fmt(x0)} | ${fmt(x0 * x0)}). Berechne den Differenzenquotienten an dieser Stelle für h = ${fmt(h)} und den Grenzwert für h gegen 0.`,
            given: [`f(x) = x²`, `P(${fmt(x0)} | ${fmt(x0 * x0)})`, `h = ${fmt(h)}`],
            formulaHint:
              "Bei f(x) = x² ist der Differenzenquotient 2x₀ + h; im Grenzwert h gegen 0 bleibt 2x₀, das ist die Tangentensteigung",
            fields: [
              numberField("Differenzenquotient =", dq, "", 2, {
                slips: [
                  {
                    value: limit,
                    hint: "Das ist der Grenzwert. Der Differenzenquotient für dein h ist um h größer.",
                  },
                ],
              }),
              numberField("Steigung der Tangente =", limit, "", 2, {
                slips: [
                  {
                    value: dq,
                    hint: "Für den Grenzwert lässt du h weg: Dann bleibt 2x₀.",
                  },
                ],
              }),
            ],
            steps: [
              `Differenzenquotient: 2x₀ + h = ${fmt(2 * x0)} + ${fmt(h)} = ${fmt(dq)}.`,
              `Für h gegen 0 fällt der Term h weg: Die Tangente in P hat die Steigung 2x₀ = ${fmt(limit)}.`,
              `<strong>Differenzenquotient ${fmt(dq)}, Tangentensteigung ${fmt(limit)}</strong>`,
            ],
            meta: { x0, h, dq, limit },
          };
        }
        const x0 = rng.pick([3, 4, 5, 6]);
        return {
          prompt:
            "Eine Straße führt von einem Talgrund aus mit dem Höhenverlauf f(x) = x² (x in m ab dem Talgrund, y in m über dem Talgrund) bergauf. Wie hoch liegt die Straße an der Stelle x, wie groß ist ihre Steigung dort und bei welcher Entfernung vom Talgrund ist die Steigung gleich null?",
          given: ["f(x) = x², x in m, y in m", `Stelle: x = ${fmt(x0)} m`],
          fields: [
            numberField("Höhe der Straße:", x0 * x0, "m", 0),
            numberField("Steigung der Straße dort:", 2 * x0, "", 0),
            numberField("Entfernung für die Steigung 0:", 0, "m", 0),
          ],
          steps: [
            `Höhe: f(${fmt(x0)}) = ${fmt(x0)}² = ${fmt(x0 * x0)} m.`,
            `Steigung: Der Differenzialquotient von f(x) = x² ist 2x₀, also an dieser Stelle ${fmt(2 * x0)}.`,
            `Steigung 0: 2x₀ = 0 ergibt x₀ = 0, das ist der Talgrund selbst.`,
            `<strong>${fmt(x0 * x0)} m Höhe, Steigung ${fmt(2 * x0)}, bei x = 0 ist die Steigung 0</strong>`,
          ],
          meta: { x0 },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du erkennst die Tangente als Grenzlage der Sekante und den Differenzialquotienten als lokale Änderungsrate.",
};

// 3.3 Der Graph der Ableitungsfunktion ─────────────────────────────────────

const d3: Lesson = {
  id: "d3-ableitungsfunktion",
  stageId: STAGE_ID,
  stepNumber: 3,
  title: "Der Graph der Ableitungsfunktion",
  subtitle: "Alle Tangentensteigungen eines Graphen auf einen Blick",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}, Graph der Ableitungsfunktion als Darstellung aller Tangentensteigungen`,
  whyItMatters:
    "Wenn du den Graphen von f′ liest, kennst du den Verlauf von f, ohne eine einzige Funktionswertetabelle zu rechnen. In der Kurvendiskussion ist genau das der Schlüssel: erst f′, dann f.",
  explanationHtml: `
    <p>Der Graph der <strong>Ableitungsfunktion</strong> f′ ist das Bild <strong>aller Tangentensteigungen</strong> am Graphen von f. Über jedem x-Wert steht dort genau der Wert, den die Tangente an f an dieser Stelle hat.</p>
    <p>Daraus folgen drei Regeln, die immer gelten:</p>
    <ul>
      <li><strong>f′(x) &gt; 0:</strong> Der Graph von f steigt dort, die Tangente geht nach rechts oben.</li>
      <li><strong>f′(x) &lt; 0:</strong> Der Graph von f fällt dort, die Tangente geht nach rechts unten.</li>
      <li><strong>f′(x) = 0:</strong> Die Tangente ist waagerecht. Wechselt f′ dabei das Vorzeichen, so liegt dort ein <strong>Extrempunkt</strong> von f.</li>
    </ul>
    <p>Die Nullstellen von f′ sind also die Stellen, an denen f einen Hoch- oder Tiefpunkt haben kann. Umgekehrt gilt: Hat f an einer Stelle einen Extrempunkt, so muss dort f′ = 0 sein.</p>
    <p>Für f(x) = x³ − 3x ist f′(x) = 3x² − 3. Die Ableitung ist null bei x = −1 und bei x = 1, negativ dazwischen und positiv außerhalb. Genau das sieht man am Graphen von f′.</p>
    <div class="example">f(x) = x³ − 3x: Am Punkt P(2 | 2) ist f′(2) = 3·4 − 3 = 9, die Tangente steigt also stark an. Am Punkt P(0 | 0) ist f′(0) = −3, dort fällt der Graph. Und bei P(1 | −2) ist f′(1) = 0: die Tangente ist waagerecht, f hat dort einen Tiefpunkt.</div>
    <div class="merke"><strong>Merke:</strong> Über jedem x steht im Graphen von f′ die Steigung der Tangente an f. Vorzeichen von f′ sagt, ob f steigt oder fällt; Nullstellen von f′ sind die möglichen Extrempunkte von f.</div>
  `,
  formulas: [
    {
      name: "Ableitungsfunktion",
      html: "f′(x) = Steigung der Tangente an f im Punkt (x | f(x))",
      quantities: "x: Stelle auf der x-Achse, f′(x): Tangentensteigung dort",
    },
    {
      name: "Vorzeichenregel",
      html: "f′(x) &gt; 0: f steigt; f′(x) &lt; 0: f fällt; f′(x) = 0: waagerechte Tangente",
      quantities: "Vorzeichenwechsel von f′: Extrempunkt von f",
    },
    {
      name: "Beispiel f(x) = x³ − 3x",
      html: "f′(x) = 3x² − 3",
      quantities: "Nullstellen bei x = −1 und x = 1",
    },
  ],
  quiz: {
    question: "Was bedeutet der Wert f′(x) an der Stelle x für den Graphen von f?",
    options: [
      "Er ist die Steigung der Tangente an f an der Stelle x.",
      "Er ist der Funktionswert von f an der Stelle x.",
      "Er ist die Krümmung des Graphen von f an der Stelle x.",
    ],
    correctIndex: 0,
    explanation:
      "Der Graph von f′ zeigt an jedem x-Wert die Steigung der Tangente an f. Der Funktionswert selbst steht im Graphen von f, die Krümmung liefert erst die zweite Ableitung.",
  },
  lab: {
    kind: "derivative-graph",
    title: "Labor: Graph von f und Graph von f′",
    intro:
      "Links steht f, rechts f′. Ziehe den Punkt P auf dem Graphen von f: Die Tangente wandert mit, und rechts markiert der Punkt (x | f′(x)) die zugehörige Tangentensteigung.",
    params: [
      { type: "range", key: "x0", label: "Punkt P auf f: x-Koordinate", unit: "", min: -3, max: 3, step: 0.25, value: 2, digits: 2 },
    ],
    readouts: [
      { key: "f", label: "Funktionswert f(x₀)", compute: (v) => fmt(CUBIC_MINUS(v.x0)) },
      { key: "fp", label: "Tangentensteigung f′(x₀)", emphasis: true, compute: (v) => fmt(CUBIC_MINUS_PRIME(v.x0)) },
      {
        key: "aussage",
        label: "Aussage über den Verlauf",
        compute: (v) =>
          CUBIC_MINUS_PRIME(v.x0) > 0
            ? "f′ > 0: f steigt an dieser Stelle"
            : CUBIC_MINUS_PRIME(v.x0) < 0
              ? "f′ < 0: f fällt an dieser Stelle"
              : "f′ = 0: die Tangente ist waagerecht",
      },
    ],
    goals: [
      {
        id: "waagerecht",
        text: "Bringe P an eine Stelle, an der die Tangente waagerecht ist.",
        check: (v) => Math.abs(CUBIC_MINUS_PRIME(v.x0)) < 1e-9,
      },
      {
        id: "fallend",
        text: "Finde eine Stelle, an der der Graph von f fällt.",
        check: (v) => CUBIC_MINUS_PRIME(v.x0) < 0,
      },
      {
        id: "steil",
        text: "Wähle die Stelle mit der größten Tangentensteigung im gezeigten Bereich.",
        check: (v) => CUBIC_MINUS_PRIME(v.x0) >= 24 - 1e-9,
      },
    ],
  },
  exercises: [
    {
      id: "vorzeichen-der-ableitung",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const x0 = rng.pick([-2, -1, 0, 1, 2]);
          const fp = 3 * x0 * x0 - 3;
          const rises = fp > 0;
          return {
            prompt: `Zu f(x) = x³ − 3x gehört die Ableitung f′(x) = 3x² − 3. Bestimme an der Stelle x₀ = ${fmt(x0)} den Wert f′(x₀) und entscheide, ob der Graph von f dort steigt oder fällt.`,
            given: [`f(x) = x³ − 3x`, `f′(x) = 3x² − 3`, `x₀ = ${fmt(x0)}`],
            formulaHint: "Setze x₀ in f′(x) = 3x² − 3 ein; f′ &gt; 0 heißt steigend, f′ &lt; 0 fallend",
            fields: [
              numberField("f′(x₀) =", fp, "", 0, {
                slips: [
                  {
                    value: x0 * x0 * x0 - 3 * x0,
                    hint: "Das ist f(x₀), nicht f′(x₀). Gesucht ist die Steigung, nicht der Funktionswert.",
                  },
                ],
              }),
              choiceField("Der Graph von f", ["steigt an dieser Stelle", "fällt an dieser Stelle"], rises ? 0 : 1),
            ],
            steps: [
              `f′(${fmt(x0)}) = 3·${fmt(x0)}² − 3 = ${fmt(3 * x0 * x0)} − 3 = ${fmt(fp)}.`,
              `Das Vorzeichen von f′ entscheidet über den Verlauf: ${fp > 0 ? "f′ &gt; 0, also steigt f" : "f′ &lt; 0, also fällt f"}.`,
              `<strong>f′(${fmt(x0)}) = ${fmt(fp)}, f ${rises ? "steigt" : "fällt"} dort</strong>`,
            ],
            meta: { x0, fp },
          };
        }
        const c = rng.pick([2, 3]);
        const k = 2 * c;
        return {
          prompt: `Eine Population P(t) wächst nach der Regel P′(t) = ${fmt(k)}t − ${fmt(k * c)} (t in Jahren seit der Beobachtung). In welchem Jahr wächst die Population, in welchem Jahr sinkt sie, und wann ist sie am größten?`,
          given: [`P′(t) = ${fmt(k)}t − ${fmt(k * c)}`, "t in Jahren"],
          fields: [
            numberField("Im Jahr wächst die Population zum ersten Mal:", c + 1, "", 0),
            numberField("Im Jahr sinkt die Population zum letzten Mal:", c, "", 0),
            numberField("Im Jahr ist die Population am größten:", c, "", 0),
          ],
          steps: [
            `P′(t) = 0 liefert ${fmt(k)}t − ${fmt(k * c)} = 0 und damit t = ${fmt(c)}: Nur hier kann das Wachstum wechseln.`,
            `Für t &gt; ${fmt(c)} ist P′(t) &gt; 0, die Population wächst; für t &lt; ${fmt(c)} ist P′(t) &lt; 0, sie sinkt.`,
            `<strong>Im Jahr ${fmt(c + 1)} wächst die Population zum ersten Mal, im Jahr ${fmt(c)} sinkt sie zum letzten Mal und ist dort am größten</strong>`,
          ],
          meta: { c },
        };
      },
    },
    {
      id: "extrempunkte-ablesen",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const x0 = rng.pick([-3, -1, 2, 4]);
          const fp = 2 * x0 - 6;
          const nullstelle = 3;
          const minimum = fp < 0;
          return {
            prompt: `Die Ableitung von f lautet f′(x) = 2x − 6. Bestimme die Nullstelle von f′ und entscheide, ob f dort einen Hoch- oder einen Tiefpunkt hat. Berechne außerdem f′(${fmt(x0)}).`,
            given: ["f′(x) = 2x − 6", `Stelle: x₀ = ${fmt(x0)}`],
            formulaHint:
              "Hochpunkt: f′ wechselt von negativ zu positiv. Tiefpunkt: f′ wechselt von positiv zu negativ.",
            fields: [
              numberField("Nullstelle von f′: x =", nullstelle, "", 0),
              choiceField("Art des Extrempunkts", ["Tiefpunkt", "Hochpunkt"], minimum ? 0 : 1),
              numberField("f′(x₀) =", fp, "", 0),
            ],
            steps: [
              `Nullstelle: 2x − 6 = 0 ergibt x = ${fmt(nullstelle)}.`,
              `Links von ${fmt(nullstelle)} ist f′ negativ, rechts davon positiv: f wechselt vom Fallen zum Steigen, also liegt dort ein Tiefpunkt.`,
              `f′(${fmt(x0)}) = ${product(2, x0)} − 6 = ${fmt(fp)}.`,
              `<strong>Tiefpunkt bei x = ${fmt(nullstelle)}, f′(${fmt(x0)}) = ${fmt(fp)}</strong>`,
            ],
            meta: { x0, fp },
          };
        }
        const t = rng.pick([3, 4, 5]);
        const fp = 4 * t - 12;
        return {
          prompt:
            "Der Lichtstrom L(t) einer Lampe hat die Ableitung L′(t) = 4t − 12 (t in Stunden nach dem Einschalten). Ab welcher Stunde nimmt der Lichtstrom zu, wann ist er am größten, und wie groß ist die Zunahme in der angegebenen Stunde?",
          given: ["L′(t) = 4t − 12", "t in Stunden"],
          fields: [
            numberField("Ab Stunde:", 3, "", 0),
            numberField("Am größten in Stunde:", 3, "", 0),
            numberField(`Zunahme in Stunde ${fmt(t)}:`, fp, "", 0),
          ],
          steps: [
            `L′(t) = 0 liefert 4t − 12 = 0 und damit t = ${fmt(3)}.`,
            `Für t > ${fmt(3)} ist L′(t) > 0: Ab dieser Stunde nimmt der Lichtstrom zu, vorher nimmt er ab.`,
            `L′(${fmt(t)}) = 4·${fmt(t)} − 12 = ${fmt(fp)}: Das ist die Zunahme in dieser Stunde.`,
            `<strong>Ab Stunde ${fmt(3)} steigt der Lichtstrom, in Stunde ${fmt(3)} ist er am größten, die Zunahme in Stunde ${fmt(t)} beträgt ${fmt(fp)}</strong>`,
          ],
          meta: { t, fp },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du liest am Graphen von f′ ab, wo f steigt, wo f fällt und wo ein Extrempunkt liegt.",
};

// 3.4 Ableitungsregeln ────────────────────────────────────────────────────

const d4: Lesson = {
  id: "d4-ableitungsregeln",
  stageId: STAGE_ID,
  stepNumber: 4,
  title: "Ableitungsregeln für ganzrationale Funktionen",
  subtitle: "Potenz-, Faktor- und Summenregel",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}, Ableitungsregeln und Ableitungswerte bei ganzrationalen Funktionen`,
  whyItMatters:
    "Ohne Ableitungsregeln kommt man bei ganzrationalen Funktionen nicht weiter: Jede Tangente, jeder Extrempunkt und jede Kurvendiskussion rechnet mit f′. Die drei Regeln der Lektion sind das Werkzeug, das in der Abschlussprüfung immer gebraucht wird.",
  explanationHtml: `
    <p>Für ganzrationale Funktionen reichen drei Regeln, um den Term der Ableitung zu finden:</p>
    <ul>
      <li><strong>Potenzregel:</strong> (x<sup>n</sup>)′ = n·x<sup>n−1</sup>. Aus x wird 1·x⁰ = 1, aus x² wird 2x, aus x³ wird 3x².</li>
      <li><strong>Faktorregel:</strong> (a·g)′ = a·g′. Der konstante Faktor darf nach dem Ableiten herausgezogen werden: (5x²)′ = 5·2x = 10x.</li>
      <li><strong>Summenregel:</strong> (g + h)′ = g′ + h′. Jeder Summand wird einzeln abgeleitet und die Ableitungen werden addiert.</li>
    </ul>
    <p>Die <strong>konstante Funktion</strong> hat die Ableitung 0, und die <strong>lineare Funktion</strong> ax + b hat die Ableitung a. Aus f(x) = ax + b folgt sofort f′(x) = a.</p>
    <p>Ist die Ableitungsfunktion einmal gefunden, sind die <strong>Ableitungswerte</strong> und damit die <strong>Tangenten</strong> schnell gefunden: Der Berührpunkt ist (x₀ | f(x₀)), die Steigung der Tangente ist f′(x₀).</p>
    <div class="example">f(x) = 2x³ − 5x + 1: f′(x) = 6x² − 5. An der Stelle x₀ = 1 ist f(1) = −2 und f′(1) = 1: Die Tangente berührt den Graphen in P(1 | −2) und hat die Steigung 1, ihre Gleichung lautet y = 1·(x − 1) − 2 = x − 3.</div>
    <div class="merke"><strong>Merke:</strong> Erst ableiten (Potenz-, Faktor- und Summenregel), dann den Wert bei x₀ einsetzen. Achtung: x² wird zu 2x, nicht zu x oder zu 2x².</div>
  `,
  formulas: [
    {
      name: "Potenzregel",
      html: "(x<sup>n</sup>)′ = n·x<sup>n−1</sup>",
      quantities: "n: natürliche Zahl, (x)′ = 1, (x²)′ = 2x, (x³)′ = 3x²",
    },
    {
      name: "Faktorregel",
      html: "(a·g(x))′ = a·g′(x)",
      quantities: "a: konstanter Faktor",
    },
    {
      name: "Summenregel",
      html: "(g(x) + h(x))′ = g′(x) + h′(x)",
      quantities: "Jeder Summand wird einzeln abgeleitet",
    },
  ],
  quiz: {
    question: "Wie lautet die Ableitung von f(x) = 3x² − 4x + 7?",
    options: [
      "f′(x) = 6x − 4",
      "f′(x) = 3x − 4",
      "f′(x) = 6x² − 4",
    ],
    correctIndex: 0,
    explanation:
      "Nach der Potenzregel wird aus 3x² der Term 6x, aus −4x der Term −4, die Konstante 7 fällt weg. Also f′(x) = 6x − 4.",
  },
  lab: {
    kind: "derivative-rules",
    title: "Labor: Polynom und Ableitung",
    intro:
      "Stelle die Koeffizienten des Polynoms ein und beobachte, wie sich der Term der Ableitung verändert. Der Punkt P liegt bei x₀ auf dem Graphen, die gestrichelte Linie ist die Tangente in P.",
    params: [
      { type: "range", key: "c3", label: "Koeffizient von x³", unit: "", min: -2, max: 2, step: 0.5, value: 0, digits: 1 },
      { type: "range", key: "c2", label: "Koeffizient von x²", unit: "", min: -5, max: 5, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "c1", label: "Koeffizient von x", unit: "", min: -8, max: 8, step: 0.5, value: 0, digits: 1 },
      { type: "range", key: "c0", label: "Konstante", unit: "", min: -6, max: 6, step: 0.5, value: 0, digits: 1 },
      { type: "range", key: "x0", label: "Punkt P: x-Koordinate", unit: "", min: -4, max: 4, step: 0.5, value: 1, digits: 1 },
    ],
    readouts: [
      { key: "f", label: "Funktion f(x)", compute: (v) => `y = ${polyTerm([v.c3, v.c2, v.c1, v.c0])}` },
      {
        key: "fp",
        label: "Ableitung f′(x)",
        emphasis: true,
        compute: (v) => `y = ${polyTerm(polyDerivCoeffs([v.c3, v.c2, v.c1, v.c0]))}`,
      },
      { key: "fpx", label: "Ableitungswert f′(x₀)", compute: (v) => fmt(polyDeriv([v.c3, v.c2, v.c1, v.c0], v.x0)) },
      { key: "fx", label: "Funktionswert f(x₀)", compute: (v) => fmt(polyValue([v.c3, v.c2, v.c1, v.c0], v.x0)) },
    ],
    goals: [
      {
        id: "sechs-x-minus-4",
        text: "Stelle die Koeffizienten so ein, dass f′(x) = 6x − 4 lautet.",
        check: (v) => {
          const d = polyDerivCoeffs([v.c3, v.c2, v.c1, v.c0]);
          return d.length === 2 && d[0] === 6 && d[1] === -4;
        },
      },
      {
        id: "wert-acht",
        text: "An der Stelle x₀ = 2 soll der Ableitungswert 8 sein.",
        check: (v) => v.x0 === 2 && Math.abs(polyDeriv([v.c3, v.c2, v.c1, v.c0], 2) - 8) < 1e-9,
      },
      {
        id: "wert-null",
        text: "An der Stelle x₀ = 3 soll der Ableitungswert 0 sein.",
        check: (v) => v.x0 === 3 && Math.abs(polyDeriv([v.c3, v.c2, v.c1, v.c0], 3)) < 1e-9,
      },
    ],
  },
  exercises: [
    {
      id: "potenzregel",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const c3 = rng.pick([1, 2, 3]);
          const c2 = rng.pick([-3, -2, -1, 1, 2, 3]);
          const c1 = rng.pick([-5, -4, -3, 3, 4, 5]);
          const x0 = rng.pick([-2, -1, 1, 2]);
          const linear = 2 * c2;
          const value = 3 * c3 * x0 * x0 + 2 * c2 * x0 + c1;
          return {
            prompt: `Bestimme die Ableitung von f(x) = ${coefTerm(c3, "x³")} ${addend(c2)}x² ${addend(c1)}x und berechne den Ableitungswert an der Stelle x₀ = ${fmt(x0)}.`,
            given: [`f(x) = ${coefTerm(c3, "x³")} ${addend(c2)}x² ${addend(c1)}x`],
            formulaHint:
              "Potenzregel: (xⁿ)′ = n·xⁿ⁻¹; Faktorregel: (a·g)′ = a·g′; Summenregel: (g + h)′ = g′ + h′",
            fields: [
              numberField("Koeffizient von x in f′(x) =", linear, "", 0, {
                slips: [
                  { value: c2, hint: "Das ist der Koeffizient von x in f. Bei f′ wird er mit 2 multipliziert." },
                ],
              }),
              numberField("f′(x₀) =", value, "", 0, {
                slips: [
                  {
                    value: c3 * x0 * x0 * x0 + c2 * x0 * x0 + c1 * x0,
                    hint: "Das ist f(x₀). Gesucht ist der Ableitungswert f′(x₀).",
                  },
                ],
              }),
            ],
            steps: [
              `Ableiten: f′(x) = ${coefTerm(3 * c3, "x²")} ${addend(2 * c2)}x ${addend(c1)}.`,
              `Der Koeffizient von x in f′(x) ist damit ${fmt(linear)}.`,
              `Einsetzen: f′(${fmt(x0)}) = ${fmt(3 * c3)}·${x0 < 0 ? "(" + fmt(x0) + ")" : fmt(x0)}² ${addend(2 * c2 * x0)} ${addend(c1)} = ${fmt(value)}.`,
              `<strong>f′(x) = ${coefTerm(3 * c3, "x²")} ${addend(2 * c2)}x ${addend(c1)}, also f′(${fmt(x0)}) = ${fmt(value)}</strong>`,
            ],
            meta: { c3, c2, c1, x0, value },
          };
        }
        const k = rng.pick([40, 60]);
        const x = k / 2;
        const gewinn = (k * k) / 4 - 300;
        const rand = -2 * 10 + k;
        return {
          prompt:
            `Ein Betrieb verkauft x Stück und erzielt damit den Gewinn P(x) = −x² + ${fmt(k)}x − 300 Euro. Bei wie vielen Stück ist der Gewinn am größten, wie hoch ist dieser Gewinn, und wie groß ist der Gewinnzuwachs bei 10 verkauften Stück?`,
          given: [`P(x) = −x² + ${fmt(k)}x − 300`, "x in Stück, P in Euro"],
          fields: [
            numberField("Gewinn maximal bei:", x, "Stück", 0),
            numberField("Gewinn dort:", gewinn, "Euro", 0),
            numberField("Gewinnzuwachs bei 10 Stück:", rand, "Euro", 0),
          ],
          steps: [
            `Ableiten: P′(x) = −2x + ${fmt(k)}. Der Gewinn ist am größten, wo P′(x) = 0 ist.`,
            `−2x + ${fmt(k)} = 0 liefert x = ${fmt(x)}: Bei ${fmt(x)} Stück ist der Gewinn am größten, und P(${fmt(x)}) = −${fmt(x * x)} + ${fmt(k * x)} − 300 = ${fmt(gewinn)} Euro.`,
            `Der Gewinnzuwachs bei 10 Stück ist P′(10) = −20 + ${fmt(k)} = ${fmt(rand)} Euro.`,
            `<strong>Maximaler Gewinn bei ${fmt(x)} Stück mit ${fmt(gewinn)} Euro, Gewinnzuwachs bei 10 Stück ${fmt(rand)} Euro</strong>`,
          ],
          meta: { k, x, gewinn, rand },
        };
      },
    },
    {
      id: "faktorregel",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const k = rng.pick([2, 3, 4]);
          const a = rng.pick([1, 2, 3]);
          const b = rng.pick([-3, -2, 2, 3]);
          const x0 = rng.pick([1, 2, 3]);
          const linear = 2 * k * a;
          const value = linear * x0 + k * b;
          return {
            prompt: `Die Funktion f(x) = ${fmt(k)}·(${coefTerm(a, "x²")} ${addend(b)}x) + 6 ist gegeben. Bestimme den Koeffizienten von x in f′(x) und den Ableitungswert an der Stelle x₀ = ${fmt(x0)}.`,
            given: [`f(x) = ${fmt(k)}·(${coefTerm(a, "x²")} ${addend(b)}x) + 6`],
            formulaHint: "Faktorregel: (a·g)′ = a·g′; Potenzregel: (x²)′ = 2x; Summenregel für die Klammer",
            fields: [
              numberField("Koeffizient von x in f′(x) =", linear, "", 0),
              numberField("f′(x₀) =", value, "", 0, {
                slips: [
                  { value: k * a * x0 * x0 + k * b * x0 + 6, hint: "Das ist f(x₀), nicht der Ableitungswert." },
                ],
              }),
            ],
            steps: [
              `Klammer ableiten: ${coefTerm(a, "x²")} ${addend(b)}x hat die Ableitung ${fmt(2 * a)}x ${addend(b)}.`,
              `Faktorregel: f′(x) = ${fmt(k)}·(${fmt(2 * a)}x ${addend(b)}) = ${fmt(linear)}x ${addend(k * b)}.`,
              `Einsetzen: f′(${fmt(x0)}) = ${fmt(value)}.`,
              `<strong>f′(x) = ${fmt(linear)}x ${addend(k * b)}, f′(${fmt(x0)}) = ${fmt(value)}</strong>`,
            ],
            meta: { k, a, b, x0, value },
          };
        }
        const t = rng.pick([4, 5, 6]);
        const grenzkosten = 3 * t * t - 12 * t + 9;
        return {
          prompt:
            "Die Kostenfunktion eines Betriebes lautet K(x) = x³ − 6x² + 9x (x in Stück, K in Euro). Die Grenzkosten sind die Ableitung K′(x). Für wie viele Stück sind die Grenzkosten gleich null, und wie hoch sind die Grenzkosten bei der angegebenen Stückzahl?",
          given: ["K(x) = x³ − 6x² + 9x", "x in Stück, K in Euro"],
          fields: [
            numberField("Grenzkosten null bei x =", 1, "Stück", 0),
            numberField("Grenzkosten null bei x =", 3, "Stück", 0),
            numberField(`Grenzkosten bei ${fmt(t)} Stück:`, grenzkosten, "Euro", 0),
          ],
          anyOrder: [0, 1],
          steps: [
            `Ableiten: K′(x) = 3x² − 12x + 9 = 3(x − 1)(x − 3).`,
            `Die Grenzkosten sind null bei x = ${fmt(1)} und bei x = ${fmt(3)}: In beiden Fällen wechselt K′ das Vorzeichen.`,
            `K′(${fmt(t)}) = 3·${fmt(t * t)} − 12·${fmt(t)} + 9 = ${fmt(grenzkosten)} Euro.`,
            `<strong>Grenzkosten null bei ${fmt(1)} und ${fmt(3)} Stück, bei ${fmt(t)} Stück ${fmt(grenzkosten)} Euro</strong>`,
          ],
          meta: { t, grenzkosten },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du leitest ganzrationale Funktionen mit Potenz-, Faktor- und Summenregel ab und berechnest Ableitungswerte.",
};

// 3.5 Tangente an einer Stelle ─────────────────────────────────────────────

const d5: Lesson = {
  id: "d5-tangente",
  stageId: STAGE_ID,
  stepNumber: 5,
  title: "Die Tangente an einer Stelle",
  subtitle: "Steigung, Berührpunkt und Tangentengleichung",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}, Gleichung der Tangente an einer ganzrationalen Funktion`,
  whyItMatters:
    "Die Tangente beschreibt, wie stark sich eine Funktion an einer Stelle ändert. Mit ihr lassen sich Fehler in Näherungen abschätzen, Tangenten an kreisförmige Rohre legen und in der Abschlussprüfung Berührpunkte und Steigungen nachweisen.",
  explanationHtml: `
    <p>Die Tangente an den Graphen von f in P(x₀ | f(x₀)) hat die <strong>Steigung f′(x₀)</strong> und berührt den Graphen genau in P. Ihre Gleichung lautet:</p>
    <p><strong>t(x) = f′(x₀)·(x − x₀) + f(x₀)</strong></p>
    <p>Diese Form ist praktisch, weil man mit ihr sofort erkennt: Die Tangente geht durch den <strong>Berührpunkt</strong> P. Schreibt man sie um zu <strong>t(x) = m·x + b</strong> mit m = f′(x₀) und b = f(x₀) − f′(x₀)·x₀, so liest man Steigung und y-Achsenabschnitt direkt ab.</p>
    <ul>
      <li><strong>Berührpunkt:</strong> (x₀ | f(x₀)) liegt auf der Tangente und auf dem Graphen.</li>
      <li><strong>Steigung:</strong> m = f′(x₀). Ist m = 0, so ist die Tangente waagerecht, dort liegt ein Extrempunkt.</li>
      <li><strong>Waagerechte Tangente:</strong> Sie berührt den Graphen ohne ihn zu schneiden.</li>
      <li>Zwei Tangenten mit derselben Steigung sind <strong>parallel</strong>.</li>
    </ul>
    <div class="example">f(x) = x² und P(2 | 4): f′(2) = 4, also t(x) = 4·(x − 2) + 4 = 4x − 4. Die Tangente geht durch P(2 | 4), hat die Steigung 4 und schneidet die y-Achse bei (0 | −4).</div>
    <div class="merke"><strong>Merke:</strong> Tangente = f′(x₀)·(x − x₀) + f(x₀). Erst die Steigung f′(x₀) und der Funktionswert f(x₀) berechnen, dann einsetzen.</div>
  `,
  formulas: [
    {
      name: "Tangentengleichung",
      html: "t(x) = f′(x₀)·(x − x₀) + f(x₀)",
      quantities: "P(x₀ | f(x₀)) Berührpunkt, f′(x₀) Steigung der Tangente",
    },
    {
      name: "Tangentenform y = m·x + b",
      html: "m = f′(x₀), b = f(x₀) − f′(x₀)·x₀",
      quantities: "m: Steigung, b: y-Achsenabschnitt der Tangente",
    },
  ],
  quiz: {
    question: "Welche Gleichung hat die Tangente an f in P(x₀ | f(x₀))?",
    options: [
      "t(x) = f′(x₀)·(x − x₀) + f(x₀)",
      "t(x) = f(x₀)·(x − x₀) + f′(x₀)",
      "t(x) = f′(x₀)·(x + x₀) + f(x₀)",
    ],
    correctIndex: 0,
    explanation:
      "Die Steigung der Tangente ist f′(x₀), und sie geht durch den Berührpunkt, also muss f(x₀) herauskommen. Das Minus vor x₀ sorgt dafür, dass x = x₀ den Funktionswert f(x₀) liefert.",
  },
  lab: {
    kind: "tangent-line",
    title: "Labor: Tangente an der Parabel",
    intro:
      "Ziehe den Berührpunkt P auf der Parabel. Die Tangente wandert mit, ihre Schnittpunkte mit den Achsen sind markiert. Im Feld steht die Gleichung der Tangente.",
    params: [
      { type: "range", key: "x0", label: "Berührpunkt P: x-Koordinate", unit: "", min: -3, max: 3, step: 0.25, value: 1, digits: 2 },
    ],
    readouts: [
      { key: "steigung", label: "Steigung der Tangente", emphasis: true, compute: (v) => fmt(slopeOfParabola(v.x0)) },
      { key: "gleichung", label: "Gleichung der Tangente", compute: (v) => `y = ${linear(slopeOfParabola(v.x0), -v.x0 * v.x0)}` },
      { key: "yachse", label: "y-Achsenabschnitt", compute: (v) => fmt(-v.x0 * v.x0) },
      { key: "xachse", label: "x-Achsenabschnitt", compute: (v) => fmt(v.x0 / 2, 3), digits: 3 },
    ],
    goals: [
      {
        id: "steigung-drei",
        text: "Die Tangente soll die Steigung 3 haben.",
        check: (v) => Math.abs(slopeOfParabola(v.x0) - 3) < 1e-9,
      },
      {
        id: "parallel",
        text: "Die Tangente soll parallel zu einer Geraden mit der Steigung −2 sein.",
        check: (v) => Math.abs(slopeOfParabola(v.x0) + 2) < 1e-9,
      },
      {
        id: "waagerecht",
        text: "Die Tangente in P soll waagerecht sein.",
        check: (v) => Math.abs(slopeOfParabola(v.x0)) < 1e-9,
      },
    ],
  },
  exercises: [
    {
      id: "tangentengleichung",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const x0 = rng.pick([-3, -2, -1, 1, 2, 3]);
          const m = slopeOfParabola(x0);
          const b = -x0 * x0;
          return {
            prompt: `Die Tangente an f(x) = x² berührt den Graphen in P(${fmt(x0)} | ${fmt(x0 * x0)}). Bestimme ihre Steigung und ihren y-Achsenabschnitt.`,
            given: [`f(x) = x²`, `P(${fmt(x0)} | ${fmt(x0 * x0)})`],
            formulaHint: "t(x) = f′(x₀)·(x − x₀) + f(x₀); bei f(x) = x² ist f′(x₀) = 2x₀",
            fields: [
              numberField("Steigung m =", m, "", 0, {
                slips: [{ value: x0 * x0, hint: "Das ist f(x₀), nicht die Steigung. Die Steigung ist f′(x₀) = 2x₀." }],
              }),
              numberField("y-Achsenabschnitt b =", b, "", 0, {
                slips: [{ value: -m * x0, hint: "b = f(x₀) − f′(x₀)·x₀: Die Steigung muss mit x₀ multipliziert und abgezogen werden." }],
              }),
            ],
            steps: [
              `Steigung: f′(${fmt(x0)}) = 2·${fmt(x0)} = ${fmt(m)}.`,
              `Tangentengleichung: t(x) = ${fmt(m)}·${shifted(x0)} ${x0 * x0 < 0 ? "− " + fmt(-x0 * x0) : "+ " + fmt(x0 * x0)} = ${fmt(m)}x ${b < 0 ? "− " + fmt(-b) : "+ " + fmt(b)}.`,
              `<strong>Steigung ${fmt(m)}, y-Achsenabschnitt ${fmt(b)}</strong>`,
            ],
            meta: { x0, m, b },
          };
        }
        const x = rng.pick([1, 2]);
        const hoehe = -x * x + 6 * x;
        const steigung = -2 * x + 6;
        return {
          prompt: `Ein Ball wird mit einer Bahn beschrieben, die durch y(x) = −x² + 6x verläuft (x in m, y in m über dem Startpunkt). Wie hoch ist der Ball an der Stelle x = ${fmt(x)} m, wie steil ist die Bahn dort, und wo liegt der höchste Punkt mit welcher Höhe?`,
          given: ["y(x) = −x² + 6x", `Stelle: x = ${fmt(x)} m`, "y in m über dem Startpunkt"],
          fields: [
            numberField(`Höhe bei x = ${fmt(x)}:`, hoehe, "m", 0),
            numberField("Steigung dort:", steigung, "", 0),
            numberField("Höhe des höchsten Punkts:", 9, "m", 0),
            numberField("x-Wert des höchsten Punkts:", 3, "m", 0),
          ],
          steps: [
            `Höhe: y(${fmt(x)}) = ${fmt(-x * x)} ${addend(6 * x)} = ${fmt(hoehe)} m.`,
            `Ableiten: y′(x) = −2x + 6, also y′(${fmt(x)}) = ${fmt(steigung)}: Die Bahn steigt dort an.`,
            `Der höchste Punkt liegt, wo y′(x) = 0 ist: −2x + 6 = 0 liefert x = 3, und y(3) = −9 + 18 = 9 m.`,
            `<strong>${fmt(hoehe)} m Höhe und Steigung ${fmt(steigung)} an der Stelle x = ${fmt(x)} m, höchster Punkt bei x = 3 mit ${fmt(9)} m</strong>`,
          ],
          meta: { x, hoehe, steigung },
        };
      },
    },
    {
      id: "tangente-kubisch",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const x0 = rng.pick([-2, -1, 0, 1, 2]);
          const y = x0 * x0 * x0 - 3 * x0;
          const m = 3 * x0 * x0 - 3;
          const b = y - m * x0;
          return {
            prompt: `Die Tangente an f(x) = x³ − 3x berührt den Graphen in P(${fmt(x0)} | ${fmt(y)}). Bestimme ihre Steigung und ihren y-Achsenabschnitt.`,
            given: [`f(x) = x³ − 3x`, `P(${fmt(x0)} | ${fmt(y)})`],
            formulaHint: "t(x) = f′(x₀)·(x − x₀) + f(x₀); f′(x) = 3x² − 3",
            fields: [
              numberField("Steigung m =", m, "", 0),
              numberField("y-Achsenabschnitt b =", b, "", 0, {
                slips: [{ value: y, hint: "Der y-Achsenabschnitt ist nicht der Funktionswert: b = f(x₀) − f′(x₀)·x₀." }],
              }),
            ],
            steps: [
              `Steigung: f′(${fmt(x0)}) = 3·${fmt(x0 * x0)} − 3 = ${fmt(m)}.`,
              `y-Achsenabschnitt: b = f(x₀) − f′(x₀)·x₀ = ${fmt(y)} ${m * x0 < 0 ? "+ " + fmt(-m * x0) : "− " + fmt(m * x0)} = ${fmt(b)}.`,
              `<strong>Steigung ${fmt(m)}, y-Achsenabschnitt ${fmt(b)}</strong>`,
            ],
            meta: { x0, y, m, b },
          };
        }
        const x = rng.pick([1, 2]);
        const y = x * x * x - 3 * x;
        const m = 3 * x * x - 3;
        return {
          prompt:
            "Das Querprofil einer Straße wird durch y(x) = x³ − 3x beschrieben (x in m, y in m über dem Talgrund). Wie hoch liegt die Straße an der angegebenen Stelle, wie steil ist sie dort, und wie hoch liegt sie zwei Meter weiter?",
          given: ["y(x) = x³ − 3x", `Stelle: x = ${fmt(x)} m`, "y in m über dem Talgrund"],
          fields: [
            numberField("Höhe an der Stelle:", y, "m", 0),
            numberField("Steigung dort:", m, "", 0),
            numberField("Höhe zwei Meter weiter:", (x + 2) * (x + 2) * (x + 2) - 3 * (x + 2), "m", 0),
          ],
          steps: [
            `Höhe: y(${fmt(x)}) = ${fmt(x * x * x)} ${x < 0 ? "+ " + fmt(-3 * x) : "− " + fmt(3 * x)} = ${fmt(y)} m.`,
            `Steigung: y′(${fmt(x)}) = 3·${fmt(x * x)} − 3 = ${fmt(m)}.`,
            `Zwei Meter weiter: y(${fmt(x + 2)}) = ${fmt((x + 2) * (x + 2) * (x + 2) - 3 * (x + 2))} m.`,
            `<strong>${fmt(y)} m Höhe, Steigung ${fmt(m)}, zwei Meter weiter ${fmt((x + 2) * (x + 2) * (x + 2) - 3 * (x + 2))} m</strong>`,
          ],
          meta: { x, y, m },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du bestimmst Tangenten aus Steigung und Berührpunkt und liest ihre Achsenabschnitte ab.",
};

// 3.6 Monotonie und Extrempunkte ───────────────────────────────────────────

const d6: Lesson = {
  id: "d6-monotonie-extrempunkte",
  stageId: STAGE_ID,
  stepNumber: 6,
  title: "Monotonie und Extrempunkte",
  subtitle: "Der Vorzeichenwechsel der Ableitung",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}, Monotonie, Extrempunkte und der Vorzeichenwechsel von f′`,
  whyItMatters:
    "Mit dem Vorzeichenwechsel der ersten Ableitung findest du ohne Wertetabelle, wo eine ganzrationale Funktion ihr höchstes oder tiefstes Niveau hat. Das ist der erste Schritt jeder Optimierungsaufgabe in der Abschlussprüfung.",
  explanationHtml: `
    <p>Die <strong>Monotonie</strong> einer Funktion sagt, ob ihr Graph steigt oder fällt. Sie wird vom <strong>Vorzeichen der ersten Ableitung</strong> bestimmt:</p>
    <ul>
      <li>f′(x) &gt; 0: f ist auf diesem Intervall <strong>streng monoton steigend</strong>.</li>
      <li>f′(x) &lt; 0: f ist auf diesem Intervall <strong>streng monoton fallend</strong>.</li>
      <li>f′(x) = 0: An dieser Stelle kann ein Extrempunkt liegen. Entscheidend ist, ob f′ das <strong>Vorzeichen wechselt</strong>.</li>
    </ul>
    <p>Der <strong>Vorzeichenwechselkriterium</strong> gilt:</p>
    <ul>
      <li>Wechselt f′ an der Stelle x₀ von <strong>negativ zu positiv</strong>, so liegt dort ein <strong>Tiefpunkt</strong>: Der Graph fällt und steigt wieder.</li>
      <li>Wechselt f′ von <strong>positiv zu negativ</strong>, so liegt dort ein <strong>Hochpunkt</strong>.</li>
      <li>Bleibt das Vorzeichen gleich, gibt es dort <strong>keinen</strong> Extrempunkt, sondern eine <strong>waagerechte Tangente ohne Richtungswechsel</strong> (etwa bei x³ an der Stelle 0).</li>
    </ul>
    <p>Eine <strong>relative</strong> Angabe gilt nur in der Umgebung der Stelle; ein <strong>absolutes</strong> Extremum ist der höchste oder tiefste Wert der ganzen Funktion. Ist die Definitionsmenge beschränkt, können zusätzlich die Randpunkte Extrempunkte sein: Am Rand zählt der Funktionswert selbst, nicht die Steigung.</p>
    <div class="example">f(x) = x³ − 3x: f′(x) = 3x² − 3 ist null bei x = −1 und bei x = 1. Für x &lt; −1 ist f′ &gt; 0, zwischen −1 und 1 ist f′ &lt; 0, für x &gt; 1 ist f′ &gt; 0. Also liegt bei x = −1 ein Hochpunkt H(−1 | 2) und bei x = 1 ein Tiefpunkt T(1 | −2).</div>
    <div class="merke"><strong>Merke:</strong> Extrempunkte liegen nur dort, wo f′ = 0 ist und f′ dabei das Vorzeichen wechselt. Fällt f′ von + auf −, gibt es einen Hochpunkt; steigt f′ von − auf +, einen Tiefpunkt.</div>
  `,
  formulas: [
    {
      name: "Monotonie",
      html: "f′(x) &gt; 0: steigend; f′(x) &lt; 0: fallend",
      quantities: "gilt zwischen den Nullstellen von f′",
    },
    {
      name: "Vorzeichenwechselkriterium",
      html: "f′ von + auf −: Hochpunkt; von − auf +: Tiefpunkt",
      quantities: "nur an Nullstellen von f′",
    },
    {
      name: "Randextrempunkt",
      html: "bei beschränkter Definitionsmenge zählt der Funktionswert am Rand",
      quantities: "der Rand ist ein möglicher Extrempunkt, auch ohne Vorzeichenwechsel",
    },
  ],
  quiz: {
    question: "Bei f(x) = x³ ist f′(x) = 3x². Was folgt daraus für die Monotonie?",
    options: [
      "f′(x) ≥ 0 für alle x, also ist f überall monoton steigend.",
      "f′(x) > 0 für alle x, also ist f streng monoton steigend.",
      "f′(x) ist bei x = 0 null, also hat f dort einen Extrempunkt.",
    ],
    correctIndex: 0,
    explanation:
      "3x² ist nur an der Stelle 0 gleich null und sonst positiv. f steigt deshalb überall, hat aber bei x = 0 keinen Extrempunkt, weil f′ dort das Vorzeichen nicht wechselt.",
  },
  lab: {
    kind: "monotonic-extrema",
    title: "Labor: Verlauf und Extrempunkte",
    intro:
      "Stelle die Koeffizienten des Polynoms ein. Links siehst du f, rechts f′ mit den Nullstellen von f′. Wechselt f′ das Vorzeichen, ist die betreffende Stelle ein Extrempunkt.",
    params: [
      { type: "range", key: "a", label: "Koeffizient von x³", unit: "", min: -2, max: 2, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "b", label: "Koeffizient von x²", unit: "", min: -6, max: 6, step: 0.5, value: 0, digits: 1 },
      { type: "range", key: "c", label: "Koeffizient von x", unit: "", min: -12, max: 12, step: 0.5, value: 0, digits: 1 },
      { type: "range", key: "d", label: "Konstante", unit: "", min: -6, max: 6, step: 0.5, value: 0, digits: 1 },
    ],
    readouts: [
      { key: "f", label: "Funktion f(x)", compute: (v) => `y = ${polyTerm([v.a, v.b, v.c, v.d])}` },
      {
        key: "fp",
        label: "Ableitung f′(x)",
        emphasis: true,
        compute: (v) => `y = ${polyTerm(polyDerivCoeffs([v.a, v.b, v.c, v.d]))}`,
      },
      {
        key: "nullen",
        label: "Nullstellen von f′",
        compute: (v) => rootsText(realRoots(polyDerivCoeffs([v.a, v.b, v.c, v.d]))),
      },
      {
        key: "extrema",
        label: "Extrempunkte",
        compute: (v) => extremaText(extremaOf([v.a, v.b, v.c, v.d])),
      },
      { key: "monotonie", label: "Monotonie", compute: (v) => monotonicText([v.a, v.b, v.c, v.d]) },
    ],
    goals: [
      {
        id: "tiefpunkt-1",
        text: "Der tiefste Punkt des Graphen soll bei x = 1 liegen.",
        check: (v) =>
          extremaOf([v.a, v.b, v.c, v.d]).some(
            (e) => e.kind === "Tiefpunkt" && Math.abs(e.x - 1) < 1e-9,
          ),
      },
      {
        id: "zwei-extrema",
        text: "Der Graph soll zwei Extrempunkte haben.",
        check: (v) => extremaOf([v.a, v.b, v.c, v.d]).length === 2,
      },
      {
        id: "fallend",
        text: "Auf dem Intervall von −2 bis 2 soll f streng monoton fallend sein.",
        check: (v) => maxDerivativeOn([v.a, v.b, v.c, v.d], -2, 2) < 0,
      },
    ],
  },
  exercises: [
    {
      id: "vorzeichenwechsel",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          return {
            prompt:
              "Bestimme die Extrempunkte von f(x) = x³ − 3x. Gib die x-Werte von Hoch- und Tiefpunkt an und den y-Wert des Tiefpunkts.",
            given: ["f(x) = x³ − 3x", "f′(x) = 3x² − 3"],
            formulaHint:
              "Nullstellen von f′ suchen, dann das Vorzeichen von f′ links und rechts davon vergleichen",
            fields: [
              numberField("x-Wert des Hochpunkts:", -1, "", 0),
              numberField("x-Wert des Tiefpunkts:", 1, "", 0),
              numberField("y-Wert des Tiefpunkts:", -2, "", 0),
            ],
            steps: [
              "f′(x) = 3x² − 3 ist null bei x = −1 und bei x = 1.",
              "Links von −1 ist f′ &gt; 0, dazwischen ist f′ &lt; 0: Bei x = −1 wechselt f′ von + auf −, also liegt dort der Hochpunkt H(−1 | 2).",
              "Bei x = 1 wechselt f′ von − auf +, also liegt dort der Tiefpunkt T(1 | −2).",
              "<strong>Hochpunkt bei x = −1, Tiefpunkt bei x = 1 mit dem Funktionswert −2</strong>",
            ],
            meta: {},
          };
        }
        const k = rng.pick([40, 60, 100]);
        return {
          prompt:
            `Ein Betrieb verkauft x Stück; der Erlös ist E(x) = −x² + ${fmt(k)}x (x in Stück, E in Euro). Ab wie vielen Stück sinkt der Erlös, bei wie vielen Stück ist er am größten und wie hoch ist dieser Erlös?`,
          given: [`E(x) = −x² + ${fmt(k)}x`, "x in Stück, E in Euro"],
          fields: [
            numberField("Ab Stück sinkt der Erlös:", k / 2, "", 0),
            numberField("Am größten bei Stück:", k / 2, "", 0),
            numberField("Höhe des Erlösmaximums:", (k * k) / 4, "Euro", 0),
          ],
          steps: [
            `Ableiten: E′(x) = −2x + ${fmt(k)}.`,
            `E′(x) = 0 liefert x = ${fmt(k / 2)}: Der Erlös steigt bis dahin und fällt danach, also ist er dort am größten.`,
            `Höhe: E(${fmt(k / 2)}) = −${fmt((k * k) / 4)} + ${fmt((k * k) / 2)} = ${fmt((k * k) / 4)} Euro.`,
            `<strong>Ab ${fmt(k / 2)} Stück sinkt der Erlös, das Maximum liegt bei ${fmt(k / 2)} Stück mit ${fmt((k * k) / 4)} Euro</strong>`,
          ],
          meta: { k },
        };
      },
    },
    {
      id: "monotonie",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          return {
            prompt:
              "Bestimme die Extrempunkte von f(x) = x³ − 6x² + 9x. Gib die x-Werte der beiden Extrempunkte und die zugehörigen Funktionswerte an.",
            given: ["f(x) = x³ − 6x² + 9x", "f′(x) = 3x² − 12x + 9 = 3(x − 1)(x − 3)"],
            formulaHint:
              "Nullstellen von f′ suchen, dann das Vorzeichen von f′ links und rechts davon vergleichen",
            fields: [
              numberField("x-Wert des ersten Extrempunkts:", 1, "", 0),
              numberField("x-Wert des zweiten Extrempunkts:", 3, "", 0),
              numberField("Funktionswert am Hochpunkt:", 4, "", 0),
              numberField("Funktionswert am Tiefpunkt:", 0, "", 0),
            ],
            anyOrder: [0, 1],
            steps: [
              "Die Nullstellen von f′ sind x = 1 und x = 3.",
              "Zwischen 1 und 3 ist f′ &lt; 0, dort fällt f also: Bei x = 3 wechselt f′ von − auf +, das ist der Tiefpunkt mit f(3) = 0.",
              "Außerhalb des Intervalls ist f′ > 0: Bei x = 1 wechselt f′ von + auf −, das ist der Hochpunkt mit f(1) = 4.",
              "<strong>Hochpunkt bei x = 1 mit dem Funktionswert 4, Tiefpunkt bei x = 3 mit dem Funktionswert 0</strong>",
            ],
            meta: {},
          };
        }
        const hoehe = rng.pick([10, 12, 15]);
        return {
          prompt:
            "Der Wasserstand eines Weihers wird durch W(t) = t³ − 6t² + 9t + h beschrieben (t in Jahren, W in m). In welchem Jahr ist der Wasserstand am tiefsten, wie tief ist er dann, in welchem Jahr ist er am höchsten und wie hoch ist er?",
          given: [`W(t) = t³ − 6t² + 9t + ${fmt(hoehe)}`, "t in Jahren, W in m"],
          fields: [
            numberField("Am tiefsten im Jahr:", 3, "", 0),
            numberField("Tiefe dann:", hoehe, "m", 0),
            numberField("Am höchsten im Jahr:", 1, "", 0),
            numberField("Höhe dann:", hoehe + 4, "m", 0),
          ],
          steps: [
            "Ableiten: W′(t) = 3t² − 12t + 9 = 3(t − 1)(t − 3).",
            `Zwischen den Jahren 1 und 3 fällt der Wasserstand, dort liegt der Tiefpunkt im Jahr 3: W(3) = ${fmt(hoehe)} m.`,
            `Im Jahr 1 liegt der Hochpunkt: W(1) = 1 − 6 + 9 + ${fmt(hoehe)} = ${fmt(hoehe + 4)} m.`,
            `<strong>Tiefpunkt im Jahr 3 mit ${fmt(hoehe)} m, Hochpunkt im Jahr 1 mit ${fmt(hoehe + 4)} m</strong>`,
          ],
          meta: { hoehe },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du liest am Vorzeichenwechsel von f′ ab, wo eine Funktion steigt, fällt und ihre Extrempunkte hat.",
};

// 3.7 Krümmung und Wendepunkte ──────────────────────────────────────────────

const d7: Lesson = {
  id: "d7-kruemmung-wendepunkte",
  stageId: STAGE_ID,
  stepNumber: 7,
  title: "Krümmung und Wendepunkte",
  subtitle: "Das Vorzeichen der zweiten Ableitung",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}, Krümmung, Wendepunkte und der Vorzeichenwechsel von f″`,
  whyItMatters:
    "Der Wendepunkt zeigt, wo eine Straße oder eine Flugbahn ihre Krümmung ändert. Wer f″ lesen kann, erkennt ohne Skizze, ob ein gebogener Träger gleichmäßig oder ungleichmäßig gekrümmt ist.",
  explanationHtml: `
    <p>Die <strong>zweite Ableitung</strong> f″ beschreibt, wie sich die <strong>Steigung</strong> von f ändert. Ihr Vorzeichen sagt, wie der Graph gekrümmt ist:</p>
    <ul>
      <li><strong>f″(x) &gt; 0:</strong> Die Steigung wächst, der Graph ist <strong>linksgekrümmt</strong>.</li>
      <li><strong>f″(x) &lt; 0:</strong> Die Steigung sinkt, der Graph ist <strong>rechtsgekrümmt</strong>.</li>
      <li><strong>f″(x) = 0:</strong> An dieser Stelle kann ein <strong>Wendepunkt</strong> liegen.</li>
    </ul>
    <p>Wie bei den Extrempunkten gilt das <strong>Vorzeichenwechselkriterium</strong>: Ein <strong>Wendepunkt</strong> liegt genau dort, wo f″ = 0 ist <strong>und</strong> f″ dabei das Vorzeichen wechselt. Dort ändert der Graph seine Krümmungsrichtung.</p>
    <ul>
      <li>Bei <strong>f(x) = x³ − 3x</strong> ist f″(x) = 6x: Für x &lt; 0 ist f″ &lt; 0 (Rechtskrümmung), für x &gt; 0 ist f″ &gt; 0 (Linkskrümmung). Der Wendepunkt liegt bei x = 0.</li>
      <li>Bei <strong>f(x) = x² − 2x</strong> ist f″(x) = 2 überall: Die Krümmung wechselt nie, es gibt <strong>keinen Wendepunkt</strong>.</li>
      <li>Eine quadratische Funktion hat deshalb nie einen Wendepunkt, eine kubische genau dann, wenn ihre Krümmung wechselt.</li>
    </ul>
    <div class="example">f(x) = x³ − 3x: f′(x) = 3x² − 3 und f″(x) = 6x. An der Stelle x = 2 ist f″(2) = 12 &gt; 0, dort ist der Graph linksgekrümmt. Bei x = 0 ist f″ = 0 und das Vorzeichen wechselt von − zu +, also liegt dort der Wendepunkt W(0 | 0).</div>
    <div class="merke"><strong>Merke:</strong> f″ &gt; 0 heißt Linkskrümmung, f″ &lt; 0 Rechtskrümmung. Ein Wendepunkt liegt nur dort, wo f″ = 0 ist und f″ das Vorzeichen wechselt.</div>
  `,
  formulas: [
    {
      name: "Krümmung",
      html: "f″(x) &gt; 0: Linkskrümmung; f″(x) &lt; 0: Rechtskrümmung",
      quantities: "f″: zweite Ableitung, beschreibt die Änderung der Steigung",
    },
    {
      name: "Wendepunkt",
      html: "f″(x₀) = 0 mit Vorzeichenwechsel von f″",
      quantities: "P(x₀ | f(x₀)) auf dem Graphen",
    },
    {
      name: "Wendepunkt ohne Vorzeichenwechsel",
      html: "f″(x₀) = 0 ohne Vorzeichenwechsel: waagerechte Tangente, aber kein Wendepunkt, z. B. bei f(x) = x⁴ mit f″(x) = 12x² ≥ 0",
      quantities: "z. B. bei f(x) = x⁴ an der Stelle x = 0",
    },
  ],
  quiz: {
    question: "Was bedeutet es, wenn an einer Stelle f″(x₀) = 0 gilt?",
    options: [
      "Dort kann ein Wendepunkt liegen, wenn f″ dabei das Vorzeichen wechselt.",
      "Dort liegt immer ein Wendepunkt.",
      "Dort ist die Tangente an den Graphen waagerecht.",
    ],
    correctIndex: 0,
    explanation:
      "Ohne Vorzeichenwechsel gibt es nur eine waagerechte Tangente, aber keine Krümmungsänderung. Die Vorzeichenwechselbedingung ist beim Wendepunkt genauso wichtig wie beim Extrempunkt.",
  },
  lab: {
    kind: "curvature",
    title: "Labor: Krümmung am Graphen",
    intro:
      "Wähle die Funktion und ziehe den Punkt P. Im Feld stehen Funktionswert, Steigung und zweite Ableitung. Bei der kubischen Funktion ist der Wendepunkt markiert.",
    params: [
      {
        type: "choice",
        key: "fkt",
        label: "Funktion",
        options: [
          { value: 0, label: "f(x) = x³ − 3x" },
          { value: 1, label: "f(x) = x² − 2x" },
        ],
        value: 0,
      },
      { type: "range", key: "x0", label: "Punkt P: x-Koordinate", unit: "", min: -3, max: 3, step: 0.25, value: -1, digits: 2 },
    ],
    readouts: [
      {
        key: "f",
        label: "Funktionswert f(x₀)",
        compute: (v) => fmt(CURVATURE_FUNCTIONS[v.fkt === 1 ? 1 : 0].f(v.x0)),
      },
      {
        key: "fp",
        label: "Steigung f′(x₀)",
        compute: (v) => fmt(CURVATURE_FUNCTIONS[v.fkt === 1 ? 1 : 0].f1(v.x0)),
      },
      {
        key: "fpp",
        label: "Zweite Ableitung f″(x₀)",
        emphasis: true,
        compute: (v) => fmt(CURVATURE_FUNCTIONS[v.fkt === 1 ? 1 : 0].f2(v.x0)),
      },
      {
        key: "kruemmung",
        label: "Krümmung an dieser Stelle",
        compute: (v) => {
          const second = CURVATURE_FUNCTIONS[v.fkt === 1 ? 1 : 0].f2(v.x0);
          return second < 0 ? "Rechtskrümmung" : second > 0 ? "Linkskrümmung" : "f″ = 0: Krümmung wechselt";
        },
      },
      {
        key: "wendepunkte",
        label: "Wendepunkte",
        compute: (v) => (v.fkt === 1 ? "keine" : "W(0 | 0)"),
      },
    ],
    goals: [
      {
        id: "wendepunkt",
        text: "Bringe P bei der kubischen Funktion auf den Wendepunkt.",
        check: (v) => v.fkt === 0 && Math.abs(CURVATURE_FUNCTIONS[0].f2(v.x0)) < 1e-9,
      },
      {
        id: "linkskurve",
        text: "Wähle bei der kubischen Funktion eine Stelle mit Linkskrümmung (f″ > 0).",
        check: (v) => v.fkt === 0 && CURVATURE_FUNCTIONS[0].f2(v.x0) > 0,
      },
      {
        id: "kein-wendepunkt",
        text: "Schalte auf die quadratische Funktion: Sie hat keinen Wendepunkt.",
        check: (v) => v.fkt === 1,
      },
    ],
  },
  exercises: [
    {
      id: "kruemmung",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          return {
            prompt:
              "Für f(x) = x³ − 3x gilt f″(x) = 6x. Bestimme den Wendepunkt und gib an, für welche x die Funktion linksgekrümmt ist.",
            given: ["f(x) = x³ − 3x", "f′(x) = 3x² − 3", "f″(x) = 6x"],
            formulaHint: "Wendepunkt: f″ = 0 mit Vorzeichenwechsel; f″ &gt; 0 bedeutet Linkskrümmung",
            fields: [
              numberField("x-Wert des Wendepunkts:", 0, "", 0),
              numberField("y-Wert des Wendepunkts:", 0, "", 0),
              numberField("Linkskrümmung für x &gt;", 0, "", 0),
            ],
            steps: [
              "f″(x) = 6x ist null bei x = 0.",
              "Für x &lt; 0 ist f″ &lt; 0 (Rechtskrümmung), für x &gt; 0 ist f″ &gt; 0 (Linkskrümmung): Das Vorzeichen wechselt, also liegt bei x = 0 der Wendepunkt.",
              "Der Wendepunkt liegt auf dem Graphen: f(0) = 0, also W(0 | 0).",
              "<strong>Wendepunkt W(0 | 0), Linkskrümmung für alle x größer als 0</strong>",
            ],
            meta: {},
          };
        }
        const k = rng.pick([3, 5]);
        return {
          prompt: `Das Querprofil einer Straße wird durch y(x) = x³ − ${fmt(k)}x beschrieben (x in m, y in m über dem Talgrund). Wo wechselt die Krümmung, und für welche x ist die Straße linksgekrümmt?`,
          given: [`y(x) = x³ − ${fmt(k)}x`, "x in m, y in m"],
          fields: [
            numberField("x-Wert des Wendepunkts:", 0, "", 0),
            numberField("Linkskrümmung für x &gt;", 0, "", 0),
            numberField("y-Wert des Wendepunkts:", 0, "m", 0),
          ],
          steps: [
            `Ableiten: y′(x) = 3x² − ${fmt(k)}, y″(x) = 6x.`,
            "y″ ist null bei x = 0 und wechselt dort das Vorzeichen von − zu +, also liegt dort der Wendepunkt.",
            "Der Wendepunkt liegt auf dem Graphen: y(0) = 0, also W(0 | 0). Für x &lt; 0 ist y″ &lt; 0, dort ist die Straße rechtsgekrümmt.",
            "<strong>Wendepunkt bei x = 0 mit der Höhe 0 m, Linkskrümmung für alle x größer als 0</strong>",
          ],
          meta: { k },
        };
      },
    },
    {
      id: "zweite-ableitung",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const c3 = rng.pick([1, 2, 3]);
          const c1 = rng.pick([-5, -4, 4, 5]);
          const x0 = rng.pick([1, 2, 3]);
          const linear = 6 * c3;
          const value = linear * x0;
          return {
            prompt: `Bestimme die zweite Ableitung von f(x) = ${coefTerm(c3, "x³")} ${addend(c1)}x + 1 und berechne f″(${fmt(x0)}).`,
            given: [`f(x) = ${coefTerm(c3, "x³")} ${addend(c1)}x + 1`],
            formulaHint: "Erst f′ bilden, dann f′ noch einmal ableiten",
            fields: [
              numberField("Koeffizient von x in f″(x) =", linear, "", 0),
              numberField("f″(x₀) =", value, "", 0),
            ],
            steps: [
              `Erste Ableitung: f′(x) = ${coefTerm(3 * c3, "x²")} ${addend(c1)}.`,
              `Zweite Ableitung: f″(x) = ${fmt(linear)}x. Der Koeffizient von x ist damit ${fmt(linear)}.`,
              `Einsetzen: f″(${fmt(x0)}) = ${fmt(linear)}·${fmt(x0)} = ${fmt(value)}.`,
              `<strong>f″(x) = ${fmt(linear)}x, also f″(${fmt(x0)}) = ${fmt(value)}</strong>`,
            ],
            meta: { c3, c1, x0, value },
          };
        }
        return {
          prompt:
            "Ein Fahrzeug fährt nach der Weg-Zeit-Funktion s(t) = t³ − 6t² + 9t (t in s, s in m). Wie lautet die Geschwindigkeit v(t) = s′(t), wann ist die Geschwindigkeit null und wann ist die Beschleunigung null?",
          given: ["s(t) = t³ − 6t² + 9t", "t in s, s in m"],
          fields: [
            numberField("Nullstelle der Geschwindigkeit bei t =", 1, "s", 0),
            numberField("Nullstelle der Geschwindigkeit bei t =", 3, "s", 0),
            numberField("Beschleunigung null bei t =", 2, "s", 0),
            numberField("Geschwindigkeit bei t = 2:", -3, "m/s", 0),
          ],
          anyOrder: [0, 1],
          steps: [
            "Geschwindigkeit: v(t) = s′(t) = 3t² − 12t + 9 = 3(t − 1)(t − 3).",
            "Die Geschwindigkeit ist also null bei t = 1 und bei t = 3.",
            "Beschleunigung: v′(t) = 6t − 12, sie ist null bei t = 2.",
            "Kontrolle: v(2) = 12 − 24 + 9 = −3 m/s.",
            "<strong>Geschwindigkeit null bei t = 1 und t = 3, Beschleunigung null bei t = 2</strong>",
          ],
          meta: {},
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du liest am Vorzeichen von f″ ab, wo ein Graph gekrümmt ist und wo sein Wendepunkt liegt.",
};

// 3.8 Kurvendiskussion ─────────────────────────────────────────────────────

const d8: Lesson = {
  id: "d8-kurvendiskussion",
  stageId: STAGE_ID,
  stepNumber: 8,
  title: "Kurvendiskussion",
  subtitle: "Alle Eigenschaften einer ganzrationalen Funktion",
  tracks: ["T", "NT"],
  lehrplan: `${LEHRPLAN}, Kurvendiskussion ganzrationaler Funktionen mit Wertetabelle und Skizze`,
  whyItMatters:
    "Eine saubere Kurvendiskussion ist das sicherste Verfahren der Mathematik: Du prüfst jede Eigenschaft nach und kannst am Ende jede Skizze begründen. In der Abschlussprüfung ist sie fast immer der erste Teil einer umfangreichen Aufgabe.",
  explanationHtml: `
    <p>Bei der <strong>Kurvendiskussion</strong> untersuchst du eine ganzrationale Funktion Schritt für Schritt. Die Reihenfolge ist fest, damit nichts vergessen wird:</p>
    <ol class="steps">
      <li><strong>Definitionsmenge:</strong> Für ganzrationale Funktionen gilt 𝔻 = ℝ, es gibt keine Lücken und keine Nennerstellen.</li>
      <li><strong>Symmetrie:</strong> Enthält der Term keine ungeraden Potenzen, ist der Graph achsensymmetrisch zur y-Achse; enthält er keine geraden Potenzen, ist er punktsymmetrisch zum Ursprung.</li>
      <li><strong>Nullstellen:</strong> Mit der Wertetabelle oder durch Faktorisieren. Aus der Vielfachheit folgt, ob der Graph die x-Achse kreuzt oder nur berührt.</li>
      <li><strong>y-Achsenabschnitt:</strong> Setze x = 0 ein, es bleibt f(0) = c.</li>
      <li><strong>Verlauf im Unendlichen:</strong> Der Grad und das Vorzeichen des Leitkoeffizienten entscheiden, ob der Graph links oder rechts nach oben oder nach unten läuft.</li>
      <li><strong>Extrempunkte:</strong> Nullstellen von f′ suchen und das Vorzeichen von f′ vergleichen. So kommen Hoch- und Tiefpunkte heraus.</li>
      <li><strong>Wendepunkte:</strong> Nullstellen von f″ suchen und dort das Vorzeichen von f″ vergleichen.</li>
      <li><strong>Skizze:</strong> Alle gefundenen Punkte eintragen und den Verlauf mit der x-Achse und der y-Achse skizzieren.</li>
    </ol>
    <p>Eine <strong>Wertetabelle</strong> hilft, wenn du den Graphen zeichnen willst: Trage zu jedem x-Wert den Funktionswert ein, die Punkte ergeben ein Bild vom Verlauf.</p>
    <div class="example">f(x) = x³ − 3x: 𝔻 = ℝ, punktsymmetrisch zum Ursprung, Nullstellen bei 0 und ±√3, y-Achsenabschnitt 0, links f → −∞ und rechts f → +∞. f′(x) = 3x² − 3 hat die Nullstellen −1 und 1: Hochpunkt H(−1 | 2), Tiefpunkt T(1 | −2). f″(x) = 6x hat die Nullstelle 0: Wendepunkt W(0 | 0).</div>
    <div class="merke"><strong>Merke:</strong> Definitionsmenge, Symmetrie, Nullstellen, y-Achsenabschnitt, Verlauf, Extrempunkte, Wendepunkte, Skizze. Jede Aussage wird begründet: Vorzeichenwechsel bei f′ und f″.</div>
  `,
  formulas: [
    {
      name: "Ablauf der Kurvendiskussion",
      html: "𝔻, Symmetrie, Nullstellen, y-Achsenabschnitt, Verlauf, Extrempunkte, Wendepunkte, Skizze",
      quantities: "jeder Schritt wird begründet",
    },
    {
      name: "Definitionsmenge",
      html: "𝔻 = ℝ",
      quantities: "ganzrationale Funktionen sind auf allen reellen Zahlen definiert",
    },
    {
      name: "Symmetrie",
      html: "nur gerade Potenzen: achsensymmetrisch; nur ungerade Potenzen: punktsymmetrisch",
      quantities: "Achse y bzw. Punkt Ursprung",
    },
  ],
  quiz: {
    question: "Wie erhält man bei einer ganzrationalen Funktion die Nullstellen am zuverlässigsten?",
    options: [
      "Durch Faktorisieren oder mit einer Wertetabelle, mit der man das Vorzeichenwechseln des Graphen prüft.",
      "Durch das Lösen von f′(x) = 0.",
      "Durch Einsetzen von x = 0 in die Funktionsgleichung.",
    ],
    correctIndex: 0,
    explanation:
      "x = 0 liefert nur den y-Achsenabschnitt. Der Vorzeichenwechsel der ersten Ableitung liefert die Extrempunkte. Nullstellen findet man durch Faktorisieren oder mit der Wertetabelle.",
  },
  lab: {
    kind: "curve-sketch",
    title: "Labor: Alle Eigenschaften einer Funktion",
    intro:
      "Stelle die Koeffizienten ein und lies alle Eigenschaften ab: Definitionsmenge, Symmetrie, Nullstellen, Extrempunkte, Wendepunkte und Verlauf im Unendlichen. Die Skizze entsteht im Graphen.",
    params: [
      { type: "range", key: "a", label: "Koeffizient von x⁴", unit: "", min: -1, max: 1, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "b", label: "Koeffizient von x³", unit: "", min: -4, max: 4, step: 0.5, value: 0, digits: 1 },
      { type: "range", key: "c", label: "Koeffizient von x²", unit: "", min: -6, max: 6, step: 0.5, value: 0, digits: 1 },
      { type: "range", key: "d", label: "Koeffizient von x", unit: "", min: -6, max: 6, step: 0.5, value: 0, digits: 1 },
      { type: "range", key: "e", label: "Konstante", unit: "", min: -4, max: 4, step: 0.5, value: 0, digits: 1 },
    ],
    readouts: [
      { key: "definitionsmenge", label: "Definitionsmenge", compute: () => "𝔻 = ℝ" },
      { key: "symmetrie", label: "Symmetrie", compute: (v) => symmetryText([v.a, v.b, v.c, v.d, v.e]) },
      { key: "nullstellen", label: "Nullstellen", compute: (v) => rootsText(realRoots([v.a, v.b, v.c, v.d, v.e])) },
      { key: "yachse", label: "y-Achsenabschnitt", compute: (v) => fmt(v.e) },
      { key: "extrema", label: "Extrempunkte", compute: (v) => extremaText(extremaOf([v.a, v.b, v.c, v.d, v.e])) },
      { key: "wendepunkte", label: "Wendepunkte", compute: (v) => inflectionText(inflectionPoints([v.a, v.b, v.c, v.d, v.e])) },
      { key: "verlauf", label: "Globalverlauf", compute: (v) => globalText([v.a, v.b, v.c, v.d, v.e]) },
    ],
    goals: [
      {
        id: "hoch-und-tief",
        text: "Der Graph soll einen Hochpunkt H(−1 | 2) und einen Tiefpunkt T(1 | −2) haben.",
        check: (v) => {
          const extrema = extremaOf([v.a, v.b, v.c, v.d, v.e]);
          const hoch = extrema.some(
            (e) => e.kind === "Hochpunkt" && Math.abs(e.x + 1) < 1e-9 && Math.abs(e.y - 2) < 1e-9,
          );
          const tief = extrema.some(
            (e) => e.kind === "Tiefpunkt" && Math.abs(e.x - 1) < 1e-9 && Math.abs(e.y + 2) < 1e-9,
          );
          return hoch && tief;
        },
      },
      {
        id: "dreifache-nullstelle",
        text: "Der Graph soll bei x = 1 eine dreifache Nullstelle haben.",
        check: (v) => {
          const coeffs = [v.a, v.b, v.c, v.d, v.e];
          return (
            Math.abs(polyValue(coeffs, 1)) < 1e-9 &&
            Math.abs(polyDeriv(coeffs, 1)) < 1e-9 &&
            Math.abs(polySecond(coeffs, 1)) < 1e-9
          );
        },
      },
      {
        id: "zwei-wendepunkte",
        text: "Der Graph soll zwei Wendepunkte haben.",
        check: (v) => inflectionPoints([v.a, v.b, v.c, v.d, v.e]).length === 2,
      },
    ],
  },
  exercises: [
    {
      id: "kurvendiskussion-schritte",
      make: (_rng, level): ExerciseTask => {
        if (level === 1) {
          return {
            prompt:
              "Der Graph von f(x) = x³ − 3x² + 3x − 1 berührt die x-Achse in einem einzigen Punkt. Bestimme den y-Achsenabschnitt, die Nullstelle mit ihrer Vielfachheit und den Wendepunkt.",
            given: ["f(x) = x³ − 3x² + 3x − 1", "f(x) = (x − 1)³"],
            formulaHint:
              "f(0) liefert den y-Achsenabschnitt; f′ und f″ zeigen, ob Extrem- oder Wendepunkt vorliegen",
            fields: [
              numberField("y-Achsenabschnitt:", -1, "", 0),
              numberField("x-Wert der Nullstelle:", 1, "", 0),
              numberField("Vielfachheit der Nullstelle:", 3, "", 0),
              numberField("x-Wert des Wendepunkts:", 1, "", 0),
            ],
            steps: [
              "y-Achsenabschnitt: f(0) = −1.",
              "Die Nullstelle liegt bei x = 1: f(1) = 0. Da f′(1) = 0 und f″(1) = 0, ist sie dreifach.",
              "f″(x) = 6x − 6 ist null bei x = 1 und wechselt dort das Vorzeichen: Der Wendepunkt liegt bei x = 1.",
              "<strong>y-Achsenabschnitt −1, dreifache Nullstelle bei x = 1, Wendepunkt bei x = 1</strong>",
            ],
            meta: {},
          };
        }
        return {
          prompt:
            "Führe die Kurvendiskussion für f(x) = x³ − 3x durch: Definitionsmenge, Anzahl der Nullstellen, Hochpunkt, Tiefpunkt und Wendepunkt. Gib die x-Werte an.",
          given: ["f(x) = x³ − 3x", "f′(x) = 3x² − 3", "f″(x) = 6x"],
          fields: [
            choiceField("Definitionsmenge", ["ℝ", "ℝ ohne 0", "ℕ"], 0),
            numberField("Anzahl der Nullstellen:", 3, "", 0),
            numberField("x-Wert des Hochpunkts:", -1, "", 0),
            numberField("x-Wert des Tiefpunkts:", 1, "", 0),
            numberField("x-Wert des Wendepunkts:", 0, "", 0),
          ],
          steps: [
            "Definitionsmenge: 𝔻 = ℝ, denn f ist ein Polynom.",
            "Nullstellen: x(x² − 3) = 0 liefert x = 0 und x = ±√3, also drei Nullstellen.",
            "f′(x) = 3x² − 3 ist null bei x = −1 und x = 1: Bei x = −1 wechselt f′ von + auf − (Hochpunkt), bei x = 1 von − auf + (Tiefpunkt).",
            "f″(x) = 6x ist null bei x = 0 und wechselt dort das Vorzeichen: Dort liegt der Wendepunkt.",
            "<strong>𝔻 = ℝ, drei Nullstellen, Hochpunkt bei x = −1, Tiefpunkt bei x = 1, Wendepunkt bei x = 0</strong>",
          ],
          meta: {},
        };
      },
    },
    {
      id: "eigenschaften-der-graphen",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const k = rng.pick([1, 2]);
          return {
            prompt: `Der Graph von f(x) = ${fmt(k)}·(x² − 4)² berührt die x-Achse in zwei Punkten. Bestimme die Nullstellen und die Extrempunkte des Graphen.`,
            given: [`f(x) = ${fmt(k)}·(x² − 4)² = ${fmt(k)}x⁴ − ${fmt(8 * k)}x² + ${fmt(16 * k)}`],
            formulaHint: "f′(x) = 4k·x³ − 16k·x; die Nullstellen von f′ sind die Kandidaten für Extrempunkte",
            fields: [
              numberField("Nullstelle x =", 2, "", 0),
              numberField("Nullstelle x =", -2, "", 0),
              numberField("x-Wert des Hochpunkts:", 0, "", 0),
              numberField("y-Wert des Hochpunkts:", 16 * k, "", 0),
              numberField("x-Wert eines Tiefpunkts:", 2, "", 0),
              numberField("y-Wert eines Tiefpunkts:", 0, "", 0),
            ],
            anyOrder: [0, 1],
            steps: [
              "Nullstellen: (x² − 4)² = 0 liefert x² = 4, also x = 2 und x = −2. Beide sind doppelte Nullstellen.",
              `Ableiten: f′(x) = ${fmt(4 * k)}x³ − ${fmt(16 * k)}x ist null bei x = 0 und bei x = ±2.`,
              `Bei x = 0 wechselt f′ von + auf −: Das ist der Hochpunkt H(0 | ${fmt(16 * k)}). Bei x = 2 und x = −2 wechselt f′ von − auf +: Das sind die Tiefpunkte T(2 | 0) und T(−2 | 0).`,
              `<strong>Nullstellen bei x = ±2, Hochpunkt H(0 | ${fmt(16 * k)}), Tiefpunkte T(2 | 0) und T(−2 | 0)</strong>`,
            ],
            meta: { k },
          };
        }
        const k = rng.pick([1, 2]);
        return {
          prompt:
            `Eine Straße durchquert ein Tal; ihr Höhenverlauf ist y(x) = ${fmt(k)}·(x² − 4)² (x in m ab der Talsohle, y in m über der Talsohle). Wie hoch liegt die Straße am höchsten und wo, wie tief liegt sie in den Senken und wie breit ist das Tal zwischen den beiden Senken?`,
          given: [`y(x) = ${fmt(k)}·(x² − 4)²`, "x in m, y in m"],
          fields: [
            numberField("Höhe am höchsten Punkt:", 16 * k, "m", 0),
            numberField("dort bei x =", 0, "m", 0),
            numberField("Tiefe in den Senken:", 0, "m", 0),
            numberField("Breite des Tals:", 4, "m", 0),
          ],
          steps: [
            `Ableiten: y′(x) = ${fmt(4 * k)}x³ − ${fmt(16 * k)}x, also y′(x) = ${fmt(4 * k)}x(x − 2)(x + 2).`,
            `Bei x = 0 wechselt y′ von + auf −: Dort liegt der höchste Punkt mit y(0) = ${fmt(16 * k)} m.`,
            "Bei x = 2 und x = −2 liegt jeweils eine Senke mit y = 0 m.",
            "Der Abstand zwischen den beiden Senken ist 2 − (−2) = 4 m.",
            `<strong>höchster Punkt bei x = 0 mit ${fmt(16 * k)} m, Senken bei x = ±2 mit 0 m, das Tal ist 4 m breit</strong>`,
          ],
          meta: { k },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du führst die Kurvendiskussion Schritt für Schritt durch und begründest jede Eigenschaft am Graphen.",
};

// 3.9 Parameteraufgaben mit der Differenzialrechnung (nur Technik) ───────────

const d9: Lesson = {
  id: "d9-parameter",
  stageId: STAGE_ID,
  stepNumber: 9,
  title: "Parameteraufgaben mit der Differenzialrechnung",
  subtitle: "Für welchen Parameter tritt eine bestimmte Eigenschaft auf?",
  tracks: ["T"],
  lehrplan:
    "M11 LB 3 (T): Grundlagen der Differenzialrechnung bei ganzrationalen Funktionen, Bestimmung aller Parameterwerte mit vorgegebener Eigenschaft",
  whyItMatters:
    "Parameteraufgaben verbinden das ganze Kapitel: Man rechnet rückwärts von einer geforderten Eigenschaft wie Tangentensteigung, Extrempunkt oder Wendepunkt auf den Parameterwert zurück. Sie sind die häufigste Prüfungsaufgabe der Fachoberschule.",
  explanationHtml: `
    <p>Eine <strong>Parameterfunktion</strong> hängt in einem Parameter a. Die Aufgabe lautet: <strong>Für welche Werte von a</strong> hat der Graph eine bestimmte Eigenschaft? Das Vorgehen ist immer gleich:</p>
    <ol class="steps">
      <li><strong>Die Forderung übersetzen:</strong> Aus "Tangentensteigung 2 an der Stelle x₀" wird f′(x₀) = 2. Aus "relativer Extrempunkt bei x₀" wird f′(x₀) = 0 mit Vorzeichenwechsel. Aus "Wendepunkt bei x₀" wird f″(x₀) = 0 mit Vorzeichenwechsel.</li>
      <li><strong>Nach a auflösen:</strong> Die Gleichung nach a umstellen.</li>
      <li><strong>Prüfen:</strong> Passt der gefundene Wert zum Vorzeichenwechsel und zum übrigen Verlauf?</li>
    </ol>
    <p>Am Beispiel der Familie f<sub>a</sub>(x) = x³ − a·x + a:</p>
    <ul>
      <li>f′(x) = 3x² − a: Die Tangente hat an der Stelle x₀ die Steigung 2, wenn 3x₀² − a = 2 gilt.</li>
      <li>Ein relativer Extrempunkt bei x₀ liegt vor, wenn 3x₀² − a = 0 gilt, also a = 3x₀².</li>
      <li>f″(x) = 6x: Der Wendepunkt liegt immer bei x = 0, und seine Höhe ist f(0) = a. Der Wendepunkt liegt also in der Höhe a.</li>
    </ul>
    <div class="example">f<sub>a</sub>(x) = x³ − a·x + a: Für einen relativen Extrempunkt bei x = 2 muss 3·2² − a = 0 gelten, also a = 12. Der Wendepunkt liegt bei x = 0; soll er die Höhe 4 haben, muss a = 4 sein.</div>
    <div class="merke"><strong>Merke:</strong> Die Forderung in eine Gleichung mit f′ oder f″ übersetzen, dann nach a auflösen und das Ergebnis prüfen. Bei f<sub>a</sub>(x) = x³ − a·x + a ist der Wendepunkt stets W(0 | a).</div>
  `,
  formulas: [
    {
      name: "Ableitungen der Parameterfamilie",
      html: "f′<sub>a</sub>(x) = 3x² − a, f″<sub>a</sub>(x) = 6x",
      quantities: "f<sub>a</sub>(x) = x³ − a·x + a",
    },
    {
      name: "Bedingungen",
      html: "Tangentensteigung m: 3x₀² − a = m; Extrempunkt bei x₀: a = 3x₀²",
      quantities: "für den Wendepunkt: x = 0 und Höhe a",
    },
  ],
  quiz: {
    question: "Wie bestimmt man den Parameter a so, dass die Tangente an f(x) = x³ − a·x + a bei x₀ = 1 die Steigung 2 hat?",
    options: [
      "Aus f′(1) = 2 folgt 3 − a = 2, also a = 1.",
      "Aus f′(1) = 2 folgt 3 − a = 2, also a = 5.",
      "Aus f(1) = 2 folgt 1 − a + a = 2, also a = 1.",
    ],
    correctIndex: 0,
    explanation:
      "Die Tangentensteigung ist f′(x₀). Mit f′(x) = 3x² − a und x₀ = 1 gilt 3 − a = 2, also a = 1. Der Funktionswert f(1) ist hier gar nicht gefragt.",
  },
  lab: {
    kind: "deriv-parameter",
    title: "Labor: Die Familie mit x³ − a·x + a",
    intro:
      "Verschiebe den Regler a. Du siehst, wie sich Hochpunkt, Tiefpunkt und Wendepunkt mit dem Parameter bewegen, und kannst die Tangente an jedem Punkt ablesen.",
    params: [
      { type: "range", key: "a", label: "Parameter a", unit: "", min: 0, max: 12, step: 0.5, value: 2, digits: 1 },
      { type: "range", key: "x0", label: "Punkt P: x-Koordinate", unit: "", min: -3, max: 3, step: 0.25, value: 1, digits: 2 },
    ],
    readouts: [
      {
        key: "f",
        label: "Funktion f(x)",
        compute: (v) => (v.a === 0 ? "y = x³" : `y = x³ − ${fmt(v.a)}x + ${fmt(v.a)}`),
      },
      { key: "fp", label: "Ableitung f′(x)", emphasis: true, compute: (v) => `y = 3x² − ${fmt(v.a)}` },
      { key: "extrema", label: "Extrempunkte", compute: (v) => extremaText(extremaOf([1, 0, -v.a, v.a])) },
      { key: "wendepunkt", label: "Wendepunkt", compute: (v) => `W(0 | ${fmt(v.a)})` },
      { key: "tangente", label: "Steigung der Tangente bei x₀", compute: (v) => fmt(3 * v.x0 * v.x0 - v.a) },
    ],
    goals: [
      {
        id: "extrempunkt-2",
        text: "Ein relativer Extrempunkt soll bei x = 2 liegen.",
        check: (v) => Math.abs(3 * 4 - v.a) < 1e-9,
      },
      {
        id: "tangente-2",
        text: "Die Tangente an der Stelle x = 1 soll die Steigung 2 haben.",
        check: (v) => v.x0 === 1 && Math.abs(3 - v.a - 2) < 1e-9,
      },
      {
        id: "wendepunkt-3",
        text: "Der Wendepunkt soll die Höhe 3 haben.",
        check: (v) => Math.abs(v.a - 3) < 1e-9,
      },
    ],
  },
  exercises: [
    {
      id: "parameter-tangente",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const x0 = rng.pick([1, 2]);
          const a = 3 * x0 * x0 - 2;
          return {
            prompt: `Die Tangente an der Funktion f(x) = x³ − a·x + a soll an der Stelle x₀ = ${fmt(x0)} die Steigung 2 haben. Bestimme a und den konstanten Term der Ableitungsfunktion.`,
            given: [`f(x) = x³ − a·x + a`, `x₀ = ${fmt(x0)}`, "f′(x) = 3x² − a"],
            formulaHint: "Tangente: f′(x₀) = 2 einsetzen und nach a auflösen",
            fields: [
              numberField("a =", a, "", 0),
              numberField("konstanter Term von f′(x) =", -a, "", 0),
            ],
            steps: [
              `f′(${fmt(x0)}) = 3·${fmt(x0)}² − a = ${fmt(3 * x0 * x0)} − a. Die Forderung lautet: ${fmt(3 * x0 * x0)} − a = 2.`,
              `Daraus folgt a = ${fmt(3 * x0 * x0 - 2)}.`,
              `Damit lautet die Ableitung f′(x) = 3x² ${-a < 0 ? "− " + fmt(a) : "+ " + fmt(-a)}.`,
              `<strong>a = ${fmt(a)}, f′(x) = 3x² ${-a < 0 ? "− " + fmt(a) : "+ " + fmt(-a)}</strong>`,
            ],
            meta: { x0, a },
          };
        }
        return {
          prompt:
            "Gegeben ist die Familie f(x) = x³ − a·x + a. Bestimme jeweils den Parameter a: (a) Der Graph soll bei x = 2 einen relativen Extrempunkt haben. (b) Der Wendepunkt soll die Höhe 3 haben. (c) Die Tangente bei x = 2 soll die Steigung 6 haben.",
          given: ["f(x) = x³ − a·x + a", "f′(x) = 3x² − a", "f″(x) = 6x"],
          fields: [
            numberField("a für (a):", 12, "", 0),
            numberField("a für (b):", 3, "", 0),
            numberField("a für (c):", 6, "", 0),
          ],
          steps: [
            "(a) Ein relativer Extrempunkt bei x = 2 heißt f′(2) = 0: 3·4 − a = 0, also a = 12.",
            "(b) Der Wendepunkt liegt bei x = 0 mit der Höhe f(0) = a. Für die Höhe 3 muss a = 3 gelten.",
            "(c) Die Tangente bei x = 2 soll die Steigung 6 haben: f′(2) = 12 − a = 6, also a = 6.",
            "<strong>a = 12 für (a), a = 3 für (b) und a = 6 für (c)</strong>",
          ],
          meta: {},
        };
      },
    },
    {
      id: "parameter-verlauf",
      make: (rng, level): ExerciseTask => {
        if (level === 1) {
          const a = rng.pick([2, 3, 4]);
          return {
            prompt: `Der Wendepunkt der Funktion f(x) = x³ − a·x + a liegt bei x = 0 und hat die Höhe a. Gib die Höhe des Wendepunkts für a = ${fmt(a)} an und bestimme a so, dass der Wendepunkt die Höhe 7 hat.`,
            given: [`f(x) = x³ − a·x + a`, "f″(x) = 6x, also Wendepunkt bei x = 0"],
            formulaHint: "Die Höhe des Wendepunkts ist f(0) = a",
            fields: [
              numberField("Höhe des Wendepunkts bei a =", a, "", 0),
              numberField("a für die Höhe 7:", 7, "", 0),
            ],
            steps: [
              "Der Wendepunkt liegt bei x = 0, weil f″(x) = 6x dort das Vorzeichen wechselt.",
              `Seine Höhe ist f(0) = a, für a = ${fmt(a)} also ${fmt(a)}.`,
              "Soll die Höhe 7 sein, muss a = 7 gelten.",
              `<strong>Höhe ${fmt(a)} bei a = ${fmt(a)}, und a = 7 ergibt die Höhe 7</strong>`,
            ],
            meta: { a },
          };
        }
        return {
          prompt:
            "Die Ertragsfunktion eines Betriebes lautet E(x) = x³ − a·x + a (x in Stück, E in Euro). Bestimme a so, dass E bei x = 2 einen relativen Extrempunkt hat, bestimme a so, dass der Wendepunkt die Höhe 4 hat, und berechne dann den Ertrag bei x = 1.",
          given: ["E(x) = x³ − a·x + a", "E′(x) = 3x² − a", "x in Stück, E in Euro"],
          fields: [
            numberField("a für den Extrempunkt bei x = 2:", 12, "", 0),
            numberField("a für den Wendepunkt in Höhe 4:", 4, "", 0),
            numberField("Ertrag bei x = 1:", 1, "Euro", 0),
          ],
          steps: [
            "Ein relativer Extrempunkt bei x = 2 heißt E′(2) = 0: 3·4 − a = 0, also a = 12.",
            "Der Wendepunkt liegt bei x = 0 mit der Höhe E(0) = a; für die Höhe 4 muss a = 4 gelten.",
            "Mit a = 12 ist E(1) = 1 − 12 + 12 = 1 Euro.",
            "<strong>a = 12 für den Extrempunkt, a = 4 für den Wendepunkt, Ertrag bei x = 1: 1 Euro</strong>",
          ],
          meta: {},
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du bestimmst alle Parameterwerte, für die der Graph eine geforderte Eigenschaft annimmt.",
};

export const STAGE_DIFFERENZIAL: Stage = {
  id: STAGE_ID,
  stageNumber: 3,
  title: "Grundlagen der Differenzialrechnung",
  subtitle: "Sekanten, Tangenten, Ableitungsregeln, Monotonie, Krümmung, Kurvendiskussion",
  icon: "📐",
  accent: "#7c3aed",
  badgeTitle: "Ableitungs-Profi",
  lehrplanLabel: "LB 3 (T) · LB 3 (NT)",
  lessons: [d1, d2, d3, d4, d5, d6, d7, d8, d9],
};
