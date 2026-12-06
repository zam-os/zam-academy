import { fmt, paren, round } from "../exercises/format";
import type { Rng } from "../exercises/rng";
import {
  angle3,
  cross3,
  dot3,
  norm3,
  PARA_U,
  PARAM_B,
  PARAM_C,
  paramVector,
  paraW,
  triple3,
  type Vec3,
  v3,
  vecText,
} from "../lab/views-vektorprodukte";
import type { ExerciseTask, LabValues, Lesson, Stage } from "../model/types";
import { numberField, yesNo } from "./helpers";

const STAGE_ID = "stage-5-vektorprodukte";
const LEHRPLAN = "M11 LB 5 (T): Produkte von Vektoren";

/**
 * Etappe 5: Produkte von Vektoren.
 *
 * Lektionen (id: Laborart):
 *   p1-skalarprodukt: dot-product
 *   p2-orthogonal-parameter: dot-parameter
 *   p3-kreuzprodukt: cross-product
 *   p4-flaechen: cross-area
 *   p5-spatprodukt: scalar-triple
 *
 * Jede Lektion nennt ihre Ausbildungsrichtungen in `tracks` und ihren
 * Lernbereich in `lehrplan`.
 */

// ─── 5.1 Skalarprodukt ──────────────────────────────────────────────────────

/** The two vectors of the first lab. */
const labAVector = (v: LabValues): Vec3 => v3(v.ax, v.ay, 0);
const labBVector = (v: LabValues): Vec3 => v3(v.bx, v.by, 0);

/** Vector pairs with an exact angle between them. */
const ANGLE_PAIRS: Array<[Vec3, Vec3]> = [
  [v3(3, 0, 0), v3(0, 4, 0)],
  [v3(1, 1, 0), v3(1, 0, 0)],
  [v3(2, 2, 0), v3(0, 2, -2)],
  [v3(1, 0, 1), v3(1, 0, -1)],
  [v3(2, 0, 0), v3(1, 1, 0)],
  [v3(3, 0, 4), v3(0, 4, 0)],
  [v3(1, 2, 0), v3(-1, 2, 0)],
  [v3(0, 2, 0), v3(2, 0, 0)],
];

/** The scalar product of two vectors, written as a sum of three products. */
function dotSum(a: Vec3, b: Vec3, digits = 0): string {
  return [a.x * b.x, a.y * b.y, a.z * b.z]
    .map((product) => fmt(product, digits))
    .map((text, index) => {
      if (index === 0) return text;
      return text.startsWith("−") ? ` − ${text.slice(1)}` : ` + ${text}`;
    })
    .join("");
}

const skalarprodukt: Lesson = {
  id: "p1-skalarprodukt",
  stageId: STAGE_ID,
  stepNumber: 1,
  title: "Skalarprodukt und Winkel",
  subtitle: "Skalarprodukt, Orthogonalität und der Winkel zwischen zwei Vektoren",
  tracks: ["T"],
  lehrplan: `${LEHRPLAN}: Skalarprodukt, Rechengesetze, Orthogonalität und Winkel zwischen Vektoren`,
  whyItMatters:
    "In der Technik entscheidet das Skalarprodukt, wie stark eine Kraft in eine Bewegungsrichtung wirkt: Mit ihm berechnet man die Arbeit einer Kranbewegung, die Normale einer Bearbeitungsfläche oder den Energieanteil zweier Anteile.",
  explanationHtml: `
    <p>Das <strong>Skalarprodukt</strong> zweier Vektoren a→ und b→ ist die Zahl</p>
    <p><strong>a→ · b→ = a₁b₁ + a₂b₂ + a₃b₃</strong></p>
    <p>Es ist eine Zahl und kein Vektor – „skalar“ heißt genau das. Aus dieser einen Formel folgen alle wichtigen Eigenschaften:</p>
    <ul>
      <li><strong>Orthogonalität:</strong> Zwei Vektoren heißen orthogonal, wenn a→ · b→ = 0 gilt. Sie stehen dann senkrecht aufeinander.</li>
      <li><strong>Vorzeichen:</strong> a→ · b→ ist positiv bei einem spitzen Winkel, null bei einem rechten Winkel und negativ bei einem stumpfen Winkel.</li>
      <li><strong>Betrag:</strong> Es gilt a→ · a→ = |a→|², denn a₁² + a₂² + a₃² ist das Quadrat der Länge. So findet man zu einem Vektor seinen Betrag.</li>
      <li><strong>Rechengesetze:</strong> a→ · b→ = b→ · a→ (kommutativ) und a→ · (b→ + c→) = a→ · b→ + a→ · c→ (distributiv).</li>
    </ul>
    <p>Den <strong>Winkel α</strong> zwischen zwei Vektoren gewinnt man über die Cosinusformel <strong>cos α = (a→ · b→) : (|a→| · |b→|)</strong>. Der Kosinus liegt zwischen −1 und 1; erst aus ihm wird der Winkel. Das Skalarprodukt selbst ist also die bequemere Größe: Es ist ohne Taschenrechner zu berechnen.</p>
    <div class="example">a→ = (3 | 1 | 0) und b→ = (1 | −2 | 0): a→ · b→ = 3 · 1 + 1 · (−2) + 0 · 0 = 1. Weiter gilt |a→| = √10 ≈ 3,16 und |b→| = √5 ≈ 2,24, also cos α = 1 : (3,16 · 2,24) ≈ 0,1414 und damit α ≈ 81,9°.</div>
    <div class="merke"><strong>Merke:</strong> Das Skalarprodukt misst, wie stark zwei Vektoren in dieselbe Richtung zeigen. Null bedeutet genau senkrecht, ein negatives Ergebnis eine Gegenrichtung. Aus a→ · a→ = |a→|² folgt jede Länge.</div>
  `,
  formulas: [
    {
      name: "Skalarprodukt",
      html: "a→ · b→ = a₁b₁ + a₂b₂ + a₃b₃",
      quantities: "a₁, a₂, a₃: Koordinaten von a→; b₁, b₂, b₃: Koordinaten von b→",
    },
    {
      name: "Betrag eines Vektors",
      html: "|a→| = √(a₁² + a₂² + a₃²)",
      quantities: "die Länge des Vektors a→",
    },
    {
      name: "Cosinusformel",
      html: "cos α = (a→ · b→) : (|a→| · |b→|)",
      quantities: "α: der Winkel zwischen a→ und b→",
    },
    {
      name: "Rechengesetze",
      html: "a→ · b→ = b→ · a→ &nbsp;&nbsp; a→ · (b→ + c→) = a→ · b→ + a→ · c→ &nbsp;&nbsp; a→ · a→ = |a→|²",
      quantities: "kommutativ, distributiv und die quadratische Form",
    },
  ],
  quiz: {
    question: "Welche Aussage über das Skalarprodukt zweier Vektoren ist richtig?",
    options: [
      "Es ist null, wenn die beiden Vektoren orthogonal zueinander sind.",
      "Es ist das Produkt der beiden Beträge, unabhängig vom Winkel.",
      "Es ist negativ, wenn die beiden Vektoren orthogonal zueinander sind.",
      "Es ist ein Vektor, der senkrecht auf beiden Vektoren steht.",
    ],
    correctIndex: 0,
    explanation:
      "Genau das ist die Bedeutung von orthogonal: a→ · b→ = 0. Das Produkt der Beträge wäre nur bei einem spitzen Winkel ohne Winkelabhängigkeit richtig, und senkrecht auf beiden Vektoren steht das Kreuzprodukt, nicht das Skalarprodukt.",
  },
  lab: {
    kind: "dot-product",
    title: "Labor: Skalarprodukt und Winkel",
    intro:
      "Ziehe die Spitzen von a→ und b→. Skalarprodukt, Beträge und der Winkel zwischen den Vektoren stehen links; bei einem rechten Winkel erscheint ein kleines Winkelzeichen.",
    params: [
      { type: "range", key: "ax", label: "a→: x-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 3, digits: 1 },
      { type: "range", key: "ay", label: "a→: y-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "bx", label: "b→: x-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "by", label: "b→: y-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: -2, digits: 1 },
    ],
    readouts: [
      {
        key: "dot",
        label: "Skalarprodukt a→ · b→",
        emphasis: true,
        compute: (v) => dot3(labAVector(v), labBVector(v)),
      },
      { key: "absA", label: "Betrag |a→|", compute: (v) => norm3(labAVector(v)) },
      { key: "absB", label: "Betrag |b→|", compute: (v) => norm3(labBVector(v)) },
      {
        key: "angle",
        label: "Winkel α zwischen a→ und b→",
        compute: (v) => {
          const alpha = angle3(labAVector(v), labBVector(v));
          return alpha === null ? "nicht definiert" : round(alpha, 1);
        },
      },
      {
        key: "orthogonal",
        label: "a→ und b→ orthogonal?",
        compute: (v) => {
          const a = labAVector(v);
          const b = labBVector(v);
          const ok = Math.abs(dot3(a, b)) < 1e-9 && norm3(a) > 0 && norm3(b) > 0;
          return ok ? "ja" : "nein";
        },
      },
    ],
    goals: [
      {
        id: "orthogonal",
        text: "Mache a→ und b→ orthogonal: Ihr Skalarprodukt muss 0 sein.",
        check: (v) => {
          const a = labAVector(v);
          const b = labBVector(v);
          return Math.abs(dot3(a, b)) < 1e-9 && norm3(a) > 0 && norm3(b) > 0;
        },
      },
      {
        id: "winkel45",
        text: "Stelle den Winkel zwischen a→ und b→ auf genau 45° ein.",
        check: (v) => {
          const alpha = angle3(labAVector(v), labBVector(v));
          return alpha !== null && Math.abs(alpha - 45) < 0.5;
        },
      },
      {
        id: "skalarprodukt12",
        text: "Erreiche das Skalarprodukt a→ · b→ = 12.",
        check: (v) => Math.abs(dot3(labAVector(v), labBVector(v)) - 12) < 0.05,
      },
    ],
  },
  exercises: [
    {
      id: "skalarprodukt",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const a = v3(rng.int(-4, 4), rng.int(-4, 4), rng.int(-3, 3));
          const b = v3(rng.int(-4, 4), rng.int(-4, 4), rng.int(-3, 3));
          const d = dot3(a, b);
          const ohneDritte = a.x * b.x + a.y * b.y;
          const koordinatenSumme = a.x + a.y + a.z + b.x + b.y + b.z;
          return {
            prompt:
              "Berechne das Skalarprodukt der beiden Vektoren. Multipliziere jede Koordinate mit der passenden Koordinate des anderen Vektors und addiere die drei Produkte.",
            given: [`a→ = ${vecText(a)}`, `b→ = ${vecText(b)}`],
            formulaHint:
              "a→ · b→ = a₁b₁ + a₂b₂ + a₃b₃: erst koordinatenweise multiplizieren, dann addieren.",
            fields: [
              numberField("a→ · b→ =", d, "", 0, {
                slips: [
                  { value: -d, hint: "Vorzeichen: Mindestens ein Produkt ist negativ – prüfe die Vorzeichen der Koordinaten." },
                  { value: ohneDritte, hint: "Die dritte Koordinate fehlt in der Rechnung: a→ · b→ hat drei Summanden." },
                  { value: koordinatenSumme, hint: "Du hast die Koordinaten addiert. Gefragt sind die Produkte koordinatenweise." },
                ],
              }),
            ],
            steps: [
              `Koordinatenweise multiplizieren: ${paren(a.x)} · ${paren(b.x)} = ${fmt(a.x * b.x)}, ${paren(a.y)} · ${paren(b.y)} = ${fmt(a.y * b.y)}, ${paren(a.z)} · ${paren(b.z)} = ${fmt(a.z * b.z)}`,
              `Addieren: ${dotSum(a, b)} = ${fmt(d)}`,
              `<strong>a→ · b→ = ${fmt(d)}</strong>`,
            ],
            meta: { ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z },
          };
        }
        const f = v3(rng.pick([200, 300, 400]), rng.pick([-100, -200, -300, -400]), 0);
        const s = v3(rng.int(1, 4), rng.int(1, 4), 0);
        const w = dot3(f, s);
        const maximal = Math.round(norm3(f) * norm3(s));
        return {
          prompt:
            "Ein Kran zieht mit der Kraft F→ an einem Haken, der dabei um den Weg s→ gezogen wird. Die Kraft wirkt also zum Teil gegen die Bewegung. Berechne die Arbeit W = F→ · s→ in J.",
          given: [`F→ = ${vecText(f)} N`, `s→ = ${vecText(s)} m`],
          fields: [
            numberField("W =", w, "J", 0, {
              slips: [
                ...(w === 0
                  ? []
                  : [
                      {
                        value: -w,
                        hint:
                          w > 0
                            ? "Das Vorzeichen: Die Arbeit ist positiv, weil die Kraft in Bewegungsrichtung wirkt. Bei −W würde die Kraft bremsen."
                            : "Das Vorzeichen: Die Arbeit ist negativ, weil die Kraft der Bewegung entgegenwirkt. Bei −W würde die Kraft antreiben.",
                      },
                    ]),
                {
                  value: maximal,
                  hint: "Du hast |F→| · |s→| multipliziert. Das wäre die Arbeit, wenn die Kraft genau in Bewegungsrichtung zeigen würde.",
                },
              ],
            }),
          ],
          steps: [
            `Kraft und Weg komponentenweise multiplizieren: ${paren(f.x)} · ${paren(s.x)} = ${fmt(f.x * s.x)}, ${paren(f.y)} · ${paren(s.y)} = ${fmt(f.y * s.y)}`,
            `Addieren: ${dotSum(f, s, 0)} = ${fmt(w)}`,
            w < 0
              ? "Das Ergebnis ist negativ: Die Kraft wirkt der Bewegung entgegen, sie bremst den Haken."
              : w > 0
                ? "Das Ergebnis ist positiv: Die Kraft treibt die Bewegung an."
                : "Das Ergebnis ist 0: Die Kraft steht senkrecht zur Bewegung, sie verrichtet keine Arbeit.",
            `<strong>W = ${fmt(w)} J</strong>`,
          ],
          meta: { fx: f.x, fy: f.y, sx: s.x, sy: s.y },
        };
      },
    },
    {
      id: "winkel",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const [a, b] = rng.pick(ANGLE_PAIRS);
          const alpha = round(angle3(a, b) ?? 0, 1);
          const na = norm3(a);
          const nb = norm3(b);
          const d = dot3(a, b);
          return {
            prompt:
              "Berechne den Winkel α zwischen den beiden Vektoren. Bestimme zuerst das Skalarprodukt und die beiden Beträge, dann den Kosinus und daraus den Winkel.",
            given: [`a→ = ${vecText(a)}`, `b→ = ${vecText(b)}`],
            formulaHint:
              "cos α = (a→ · b→) : (|a→| · |b→|); danach α mit dem Taschenrechner (Grad) bestimmen.",
            fields: [
              numberField("α =", alpha, "°", 1, {
                slips: [
                  { value: 180 - alpha, hint: "Der Winkel ist nicht das Supplement zu α: 180° − α wäre der Winkel zwischen a→ und −b→. cos α gehört zu α selbst." },
                  { value: round(d / (na * nb), 2), hint: "Du hast den Kosinus berechnet. Der Winkel α ist die zugehörige Gradzahl." },
                ],
              }),
            ],
            steps: [
              `Skalarprodukt: ${dotSum(a, b)} = ${fmt(d)}`,
              `Beträge: |a→| = ${fmt(na, 2)}, |b→| = ${fmt(nb, 2)}`,
              `cos α = ${fmt(d)} : ${fmt(na * nb, 2)} = ${fmt(d / (na * nb), 3)}`,
              `<strong>α = ${fmt(alpha, 1)}°</strong>`,
            ],
            meta: { ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z },
          };
        }
        const f = v3(rng.pick([300, 400, 500]), 0, 0);
        const s = v3(rng.int(2, 4), rng.int(2, 4), 0);
        const cos = dot3(f, s) / (norm3(f) * norm3(s));
        const alpha = round((Math.acos(cos) * 180) / Math.PI, 1);
        return {
          prompt:
            "Eine Seilwinde zieht mit der Kraft F→ an einem Mast; das Seil weist in die Richtung s→. Der Winkel α zwischen Kraft und Seil ist gesucht. Berechne α in Grad.",
          given: [`F→ = ${vecText(f)} N`, `s→ = ${vecText(s)} m`],
          fields: [
            numberField("α =", alpha, "°", 1, {
              slips: [
                { value: round(cos, 2), hint: "Du hast den Kosinus berechnet. α ist der zugehörige Winkel in Grad." },
                { value: round(90 - alpha, 1), hint: "Der Winkel ist nicht das Komplement: cos α gehört zu α selbst." },
              ],
            }),
          ],
          steps: [
            `Skalarprodukt: ${dotSum(f, s)} = ${fmt(dot3(f, s))}`,
            `Beträge: |F→| = ${fmt(norm3(f), 2)}, |s→| = ${fmt(norm3(s), 2)}`,
            `cos α = ${fmt(dot3(f, s))} : ${fmt(norm3(f) * norm3(s), 2)} = ${fmt(cos, 3)}`,
            `<strong>α = ${fmt(alpha, 1)}°</strong>`,
          ],
          meta: { fx: f.x, sx: s.x, sy: s.y },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du berechnest Skalarprodukte, erkennst orthogonale Vektoren und bestimmst den Winkel zwischen zwei Vektoren.",
};

// ─── 5.2 Vektor mit Parameter ───────────────────────────────────────────────

/**
 * A family of vectors a→_t = (t + p | 2t + r) together with the values of t
 * that solve the three tasks of the lesson. All answers are whole numbers.
 */
interface ParamFamily {
  p: number;
  r: number;
  /** a→_t · b→ = 0 */
  tOrth: number;
  /** |a→_t| = 5 */
  tBetrag: [number, number];
  /** a→_t · c→ = 0 */
  tC: number;
}

const FAMILIES: ParamFamily[] = [
  { p: 1, r: -3, tOrth: 1, tBetrag: [-1, 3], tC: 4 },
  { p: 3, r: 1, tOrth: -1, tBetrag: [-3, 1], tC: 2 },
  { p: 0, r: 5, tOrth: -2, tBetrag: [-4, 0], tC: -5 },
  { p: 2, r: -1, tOrth: 0, tBetrag: [-2, 2], tC: 3 },
  { p: 5, r: 0, tOrth: -1, tBetrag: [-2, 0], tC: 5 },
  { p: -3, r: 4, tOrth: -1, tBetrag: [-2, 0], tC: -7 },
  { p: 4, r: 3, tOrth: -2, tBetrag: [-4, 0], tC: 1 },
  { p: -1, r: 3, tOrth: -1, tBetrag: [-3, 1], tC: -4 },
  { p: -4, r: 2, tOrth: 0, tBetrag: [-1, 1], tC: -6 },
  { p: 0, r: -5, tOrth: 2, tBetrag: [0, 4], tC: 5 },
];

/** The vector a→_t of a family. */
const familyVector = (f: ParamFamily, t: number): Vec3 => v3(t + f.p, 2 * t + f.r, 0);

/** "t + 3", "t − 3" or "t". */
const tTerm = (p: number): string => (p === 0 ? "t" : p < 0 ? `t − ${fmt(-p)}` : `t + ${fmt(p)}`);

/** "2t − 3" or "2t + 5". */
const familyTerm = (f: ParamFamily): string => `2t ${f.r < 0 ? "−" : "+"} ${fmt(Math.abs(f.r))}`;

const orthogonalParameter: Lesson = {
  id: "p2-orthogonal-parameter",
  stageId: STAGE_ID,
  stepNumber: 2,
  title: "Vektoren mit Parameter",
  subtitle: "Orthogonalität und Betrag eines Vektors, dessen Koordinaten von t abhängen",
  tracks: ["T"],
  lehrplan: `${LEHRPLAN}: Vektor mit linear abhängigen Koordinaten, Orthogonalität und Betrag als Parameteraufgabe`,
  whyItMatters:
    "In der Technik hängt die Richtung eines Bauteils oft an einem Stellschraube, einem Stellmotor oder einer verstellbaren Führung. Für jede gewünschte Lage – rechtwinklig zur Achse, genau 5 m lang – muss man den passenden Wert des Parameters kennen.",
  explanationHtml: `
    <p>Viele Vektoren hängen an einem <strong>Parameter t</strong>: Ihre Koordinaten sind lineare Funktionen von t, zum Beispiel a→_t = (t + 1 | 2t − 3 | 0). Für jede Lage des Bauteils fragt man nun: <strong>Welche Werte von t gehören dazu?</strong></p>
    <ul>
      <li><strong>Orthogonalität:</strong> a→_t ist orthogonal zu b→, wenn a→_t · b→ = 0 gilt. Einsetzen liefert eine lineare Gleichung in t – meist mit genau einer Lösung.</li>
      <li><strong>Betrag:</strong> |a→_t| = 5 bedeutet (t + 1)² + (2t − 3)² = 25. Das ist eine quadratische Gleichung in t und liefert <strong>zwei</strong> Werte von t – die beiden Lagen, in denen die Spitze auf dem Kreis mit dem Radius 5 um den Ursprung liegt.</li>
      <li><strong>Probe:</strong> Trage jeden gefundenen Wert von t zurück ein. Das Skalarprodukt muss 0 sein, der Betrag muss 5 sein – so findest du Rechenfehler sofort.</li>
    </ul>
    <p>Wichtig: Der Parameter t durchläuft alle reellen Zahlen. Es gibt also zu jeder Bedingung <strong>sämtliche</strong> Lösungen, nicht nur eine.</p>
    <div class="example">a→_t = (t + 1 | 2t − 3 | 0) und b→ = (1 | 2 | 0): a→_t · b→ = (t + 1) + 2 · (2t − 3) = 5t − 5. Null wird die Summe bei t = 1. Für den Betrag 5 gilt (t + 1)² + (2t − 3)² = 25, also t² − 2t − 3 = 0 und damit t = 3 oder t = −1.</div>
    <div class="merke"><strong>Merke:</strong> Aus „orthogonal“ wird eine lineare Gleichung in t und hat eine Lösung; aus „Betrag gleich“ wird eine quadratische Gleichung in t und hat meist zwei. Beide Lösungen gehören dazu – prüfe beide.</div>
  `,
  formulas: [
    {
      name: "Skalarprodukt mit Parameter",
      html: "a→_t · b→ = (t + p) · b₁ + (2t + r) · b₂",
      quantities: "p, r: die Konstanten der Koordinaten von a→_t",
    },
    {
      name: "Betrag mit Parameter",
      html: "|a→_t|² = (t + p)² + (2t + r)²",
      quantities: "das Quadrat des Betrags, damit ohne Wurzel gerechnet wird",
    },
    {
      name: "Bedingung für Orthogonalität",
      html: "a→_t · b→ = 0",
      quantities: "liefert die lineare Gleichung 5t + (p + 2r) = 0 für b→ = (1 | 2)",
    },
  ],
  quiz: {
    question:
      "Ein Vektor a→_t = (t + 1 | 2t − 3 | 0) soll orthogonal zu b→ = (1 | 2 | 0) sein. Was liefert die Bedingung a→_t · b→ = 0?",
    options: [
      "Eine lineare Gleichung 5t − 5 = 0, also genau einen Wert von t.",
      "Eine quadratische Gleichung, also zwei Werte von t.",
      "Gar keine Lösung, denn der Betrag von a→_t ändert sich mit t.",
      "Eine lineare Gleichung mit unendlich vielen Lösungen.",
    ],
    correctIndex: 0,
    explanation:
      "Einsetzen ergibt (t + 1) + 2 · (2t − 3) = 5t − 5 = 0, eine lineare Gleichung mit der Lösung t = 1. Quadratisch wird die Gleichung erst, wenn der Betrag gefordert wird.",
  },
  lab: {
    kind: "dot-parameter",
    title: "Labor: Vektor mit Parameter",
    intro:
      "Bewege den Regler t und beobachte, wie der Vektor a→_t seine Richtung ändert. Skalarprodukt mit b→, Betrag und die beiden Winkel stehen links.",
    params: [
      { type: "range", key: "t", label: "Parameter t", unit: "", min: -4, max: 4, step: 0.5, value: 0, digits: 1 },
    ],
    readouts: [
      {
        key: "dot",
        label: "Skalarprodukt a→_t · b→",
        emphasis: true,
        compute: (v) => dot3(paramVector(v.t), PARAM_B),
      },
      { key: "betrag", label: "Betrag |a→_t|", compute: (v) => norm3(paramVector(v.t)) },
      {
        key: "winkelB",
        label: "Winkel α zwischen a→_t und b→",
        compute: (v) => {
          const alpha = angle3(paramVector(v.t), PARAM_B);
          return alpha === null ? "nicht definiert" : round(alpha, 1);
        },
      },
      {
        key: "winkelC",
        label: "Winkel β zwischen a→_t und c→",
        compute: (v) => {
          const beta = angle3(paramVector(v.t), PARAM_C);
          return beta === null ? "nicht definiert" : round(beta, 1);
        },
      },
      {
        key: "orthogonal",
        label: "a→_t orthogonal zu b→?",
        compute: (v) => (Math.abs(dot3(paramVector(v.t), PARAM_B)) < 1e-9 ? "ja" : "nein"),
      },
    ],
    goals: [
      {
        id: "orthogonal",
        text: "Stelle t so ein, dass a→_t orthogonal zu b→ ist: Das Skalarprodukt muss 0 sein.",
        check: (v) => Math.abs(dot3(paramVector(v.t), PARAM_B)) < 1e-9,
      },
      {
        id: "betrag5",
        text: "Stelle t so ein, dass a→_t den Betrag 5 hat.",
        check: (v) => Math.abs(norm3(paramVector(v.t)) - 5) < 0.05,
      },
      {
        id: "winkel90",
        text: "Stelle t so ein, dass der Winkel zwischen a→_t und c→ genau 90° beträgt.",
        check: (v) => {
          const beta = angle3(paramVector(v.t), PARAM_C);
          return beta !== null && Math.abs(beta - 90) < 0.5;
        },
      },
    ],
  },
  exercises: [
    {
      id: "orthogonal-parameter",
      make: (rng: Rng, level): ExerciseTask => {
        const f = rng.pick(FAMILIES);
        const t = f.tOrth;
        const b = f.p + 2 * f.r;
        if (level === 1) {
          return {
            prompt:
              "Für welchen Wert von t ist der Vektor a→_t orthogonal zu b→? Setze das Skalarprodukt gleich null und löse die Gleichung nach t auf.",
            given: [`a→_t = (${tTerm(f.p)} | ${familyTerm(f)} | 0)`, "b→ = (1 | 2 | 0)"],
            formulaHint:
              "a→_t · b→ = (t + p) · 1 + (2t + r) · 2 = 5t + (p + 2r) = 0, also t = −(p + 2r) : 5",
            fields: [
              numberField("t =", t, "", 0, {
                slips: [
                  { value: -t, hint: "Vorzeichen: Beim Auflösen nach t darf das Vorzeichen von p + 2r nicht verloren gehen." },
                  {
                    value: f.tC,
                    hint: "Das ist der Wert, bei dem a→_t orthogonal zu c→ = (1 | −1) ist – gefragt war b→ = (1 | 2).",
                  },
                ],
              }),
            ],
            steps: [
              `Skalarprodukt aufsetzen: (${tTerm(f.p)}) · 1 + (${familyTerm(f)}) · 2 = 0`,
              `Ausmultiplizieren: 5t ${b < 0 ? "−" : "+"} ${fmt(Math.abs(b))} = 0`,
              `Nach t auflösen: t = ${fmt(t)}`,
              `<strong>t = ${fmt(t)}</strong>`,
            ],
            meta: { p: f.p, r: f.r, t },
          };
        }
        const ab = familyVector(f, t);
        const laenge = Math.hypot(ab.x, ab.y);
        return {
          prompt:
            "Ein Roboterarm bewegt einen Punkt vom Punkt A(0 | 0) zum Punkt B. Die Kraftrichtung am Haken ist K = (1 | 2 | 0); die Bewegung AB soll senkrecht zu dieser Kraftrichtung verlaufen. Bestimme t und die Länge der Strecke AB.",
          given: [
            `A(0 | 0)`,
            `B(${tTerm(f.p)} | ${familyTerm(f)} | 0)`,
            "K = (1 | 2 | 0)",
          ],
          fields: [
            numberField("t =", t, "", 0, {
              slips: [
                { value: -t, hint: "Vorzeichen: Beim Auflösen nach t darf das Vorzeichen nicht verloren gehen." },
                { value: f.tC, hint: "Dieser Wert gehört zur Kraftrichtung c→ = (1 | −1), nicht zu K = (1 | 2)." },
              ],
            }),
            numberField("|AB| =", laenge, "m", 2),
          ],
          steps: [
            `Die Bewegung ist AB = (${tTerm(f.p)} | ${familyTerm(f)} | 0)`,
            `Senkrecht zur Kraftrichtung heißt: AB · K = 0, also (${tTerm(f.p)}) + 2 · (${familyTerm(f)}) = 0`,
            `Nach t auflösen: t = ${fmt(t)}`,
            `Einsetzen: AB = ${vecText(ab)}, also |AB| = √(${fmt(ab.x * ab.x)} + ${fmt(ab.y * ab.y)}) ≈ ${fmt(laenge, 2)}`,
            `<strong>t = ${fmt(t)}, |AB| ≈ ${fmt(laenge, 2)} m</strong>`,
          ],
          meta: { p: f.p, r: f.r, t },
        };
      },
    },
    {
      id: "betrag-parameter",
      make: (rng: Rng, level): ExerciseTask => {
        const f = rng.pick(FAMILIES);
        const [t1, t2] = f.tBetrag;
        const B = 2 * (f.p + 2 * f.r);
        const C = f.p * f.p + f.r * f.r - 25;
        if (level === 1) {
          return {
            prompt:
              "Für welche Werte von t hat der Vektor a→_t den Betrag 5? Setze das Quadrat des Betrags gleich 25 und löse die quadratische Gleichung nach t auf.",
            given: [`a→_t = (${tTerm(f.p)} | ${familyTerm(f)} | 0)`],
            formulaHint:
              "|a→_t| = 5 ⇔ (t + p)² + (2t + r)² = 25; nach dem Ausmultiplizieren eine quadratische Gleichung in t.",
            fields: [
              numberField("t₁ =", t1, "", 0),
              numberField("t₂ =", t2, "", 0),
            ],
            anyOrder: [0, 1],
            steps: [
              `Betrag gleich 5: (${tTerm(f.p)})² + (${familyTerm(f)})² = 25`,
              `Ausmultiplizieren: 5t² ${B < 0 ? "−" : "+"} ${fmt(Math.abs(B))}t ${C < 0 ? "−" : "+"} ${fmt(Math.abs(C))} = 0`,
              `Nach t auflösen: t₁ = ${fmt(t1)}, t₂ = ${fmt(t2)}`,
              `<strong>t₁ = ${fmt(t1)}, t₂ = ${fmt(t2)}</strong>`,
            ],
            meta: { p: f.p, r: f.r, t1, t2 },
          };
        }
        return {
          prompt:
            "Ein Roboterarm soll vom Punkt A(0 | 0) den Punkt B erreichen, der genau 5 m von A entfernt ist. Der Parameter t verschiebt B entlang der Bahn. Bestimme die beiden möglichen Werte von t und den y-Wert von B zur kleineren Lösung.",
          given: [`A(0 | 0)`, `B(${tTerm(f.p)} | ${familyTerm(f)} | 0)`],
          fields: [
            numberField("t₁ =", t1, "", 0),
            numberField("t₂ =", t2, "", 0),
            numberField("B: y =", 2 * t1 + f.r, "", 0),
          ],
          anyOrder: [0, 1],
          steps: [
            `Der Abstand AB muss 5 m sein: (${tTerm(f.p)})² + (${familyTerm(f)})² = 25`,
            `Ausmultiplizieren: 5t² ${B < 0 ? "−" : "+"} ${fmt(Math.abs(B))}t ${C < 0 ? "−" : "+"} ${fmt(Math.abs(C))} = 0`,
            `Nach t auflösen: t₁ = ${fmt(t1)}, t₂ = ${fmt(t2)}`,
            `Zur kleineren Lösung t₁ = ${fmt(t1)} gehört B: y = 2 · ${fmt(t1)} ${f.r < 0 ? "−" : "+"} ${fmt(Math.abs(f.r))} = ${fmt(2 * t1 + f.r)}`,
            `<strong>t₁ = ${fmt(t1)}, t₂ = ${fmt(t2)}, B: y = ${fmt(2 * t1 + f.r)}</strong>`,
          ],
          meta: { p: f.p, r: f.r, t1, t2 },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du findest alle Parameterwerte, für die ein Vektor orthogonal oder von bestimmter Länge ist, und prüfst deine Lösungen nach.",
};

// ─── 5.3 Kreuzprodukt ───────────────────────────────────────────────────────

/** The difference of two vectors. */
const sub = (a: Vec3, b: Vec3): Vec3 => v3(a.x - b.x, a.y - b.y, a.z - b.z);

/** Two vectors that are not parallel, so their cross product is not zero. */
function nonParallelPair(rng: Rng): [Vec3, Vec3] {
  for (let i = 0; i < 12; i++) {
    const a = v3(rng.int(-3, 3), rng.int(-3, 3), rng.int(-2, 2));
    const b = v3(rng.int(-3, 3), rng.int(-3, 3), rng.int(-2, 2));
    if (norm3(cross3(a, b)) > 0) return [a, b];
  }
  return [v3(1, 0, 0), v3(0, 1, 0)];
}

/** Planes of the transfer task with their normal vector AB→ × AC→. */
const PLANES: Array<[Vec3, Vec3, Vec3]> = [
  [v3(1, 0, 0), v3(0, 1, 0), v3(0, 0, 1)],
  [v3(0, 0, 0), v3(2, 0, 0), v3(0, 3, 0)],
  [v3(1, 1, 1), v3(2, 3, 4), v3(5, 6, 7)],
  [v3(0, 0, 2), v3(1, 0, 0), v3(0, 1, 0)],
  [v3(2, 1, 0), v3(0, 1, 0), v3(0, 0, 1)],
];

const kreuzprodukt: Lesson = {
  id: "p3-kreuzprodukt",
  stageId: STAGE_ID,
  stepNumber: 3,
  title: "Kreuzprodukt",
  subtitle: "Der Vektor senkrecht zu zwei Vektoren, Kollinearität und Flächen",
  tracks: ["T"],
  lehrplan: `${LEHRPLAN}: Kreuzprodukt, Rechengesetze, Kollinearität und Flächeninhalte`,
  whyItMatters:
    "In der Fertigung braucht man den Vektor, der senkrecht auf einer Bearbeitungsfläche steht: Er zeigt die Richtung des Fräsers, und sein Betrag ist der Flächeninhalt der Werkstückfläche.",
  explanationHtml: `
    <p>Das <strong>Kreuzprodukt</strong> a→ × b→ ist wieder ein Vektor – und zwar einer, der <strong>senkrecht auf beiden Vektoren</strong> steht:</p>
    <p><strong>a→ × b→ = (a₂b₃ − a₃b₂ | a₃b₁ − a₁b₃ | a₁b₂ − a₂b₁)</strong></p>
    <ul>
      <li><strong>Antikommutativ:</strong> a→ × b→ = −(b→ × a→). Die Reihenfolge zählt, denn beim Vertauschen dreht sich der Vektor um.</li>
      <li><strong>Distributiv:</strong> a→ × (b→ + c→) = a→ × b→ + a→ × c→.</li>
      <li><strong>Betrag:</strong> |a→ × b→| = |a→| · |b→| · sin α. Bei senkrechten Vektoren ist das genau das Produkt ihrer Längen.</li>
      <li><strong>Kollinearität:</strong> Liegen a→ und b→ auf einer Geraden, so ist a→ × b→ = 0→. Umgekehrt gilt: Ist das Kreuzprodukt der Nullvektor, so sind a→ und b→ kollinear.</li>
    </ul>
    <p>Mit dem Betrag des Kreuzprodukts kommt man direkt auf Flächen: Das Parallelogramm aus a→ und b→ hat den Flächeninhalt |a→ × b→|, das Dreieck aus denselben Vektoren halb so viel.</p>
    <div class="example">a→ = (2 | 1 | 1) und b→ = (1 | 2 | 0): a→ × b→ = (1 · 0 − 1 · 2 | 1 · 1 − 2 · 0 | 2 · 2 − 1 · 1) = (−2 | 1 | 3). Der Betrag ist √(4 + 1 + 9) = √14 ≈ 3,74. Der Winkel zwischen a→ und b→ beträgt etwa 43°, und |a→| · |b→| · sin α ≈ 2,45 · 2,24 · 0,68 ≈ 3,74 – das passt.</div>
    <div class="merke"><strong>Merke:</strong> Das Kreuzprodukt steht senkrecht auf beiden Vektoren. Sein Betrag ist zugleich der Flächeninhalt des Parallelogramms, das die beiden Vektoren aufspannen. Nullvektor heißt: Die beiden Vektoren sind kollinear.</div>
  `,
  formulas: [
    {
      name: "Kreuzprodukt",
      html: "a→ × b→ = (a₂b₃ − a₃b₂ | a₃b₁ − a₁b₃ | a₁b₂ − a₂b₁)",
      quantities: "die Koordinaten des Vektors senkrecht zu a→ und b→",
    },
    {
      name: "Betrag des Kreuzprodukts",
      html: "|a→ × b→| = |a→| · |b→| · sin α",
      quantities: "α: der Winkel zwischen a→ und b→",
    },
    {
      name: "Flächeninhalt",
      html: "A = |a→ × b→| &nbsp;&nbsp; (Dreieck: A = ½ · |a→ × b→|)",
      quantities: "das Parallelogramm aus a→ und b→, das Dreieck zur Hälfte",
    },
    {
      name: "Kollinearität",
      html: "a→ × b→ = 0→",
      quantities: "a→ und b→ liegen auf einer Geraden",
    },
  ],
  quiz: {
    question: "Was gilt für zwei kollineare Vektoren a→ und b→?",
    options: [
      "Ihr Kreuzprodukt ist der Nullvektor.",
      "Ihr Kreuzprodukt steht senkrecht auf beiden.",
      "Der Betrag ihres Kreuzprodukts ist gleich 1.",
      "Ihr Kreuzprodukt hat die Länge |a→| + |b→|.",
    ],
    correctIndex: 0,
    explanation:
      "Für kollineare Vektoren ist sin α = 0, also |a→ × b→| = |a→| · |b→| · 0 = 0 und damit das Kreuzprodukt der Nullvektor. Umgekehrt prüft man so, ob zwei Vektoren auf einer Geraden liegen.",
  },
  lab: {
    kind: "cross-product",
    title: "Labor: Kreuzprodukt",
    intro:
      "Ziehe die Spitzen von a→ und b→ im Schrägbild. Der Vektor a→ × b→ wird mitgezeichnet; Koordinaten, Betrag und Winkel stehen links.",
    params: [
      { type: "range", key: "a1", label: "a→: x-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 2, digits: 1 },
      { type: "range", key: "a2", label: "a→: y-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "a3", label: "a→: z-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "b1", label: "b→: x-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 1, digits: 1 },
      { type: "range", key: "b2", label: "b→: y-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 2, digits: 1 },
      { type: "range", key: "b3", label: "b→: z-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 0, digits: 1 },
    ],
    readouts: [
      {
        key: "kreuz",
        label: "Kreuzprodukt a→ × b→",
        emphasis: true,
        compute: (v) => vecText(cross3(v3(v.a1, v.a2, v.a3), v3(v.b1, v.b2, v.b3))),
      },
      {
        key: "betrag",
        label: "Betrag |a→ × b→|",
        compute: (v) => norm3(cross3(v3(v.a1, v.a2, v.a3), v3(v.b1, v.b2, v.b3))),
      },
      {
        key: "winkel",
        label: "Winkel α zwischen a→ und b→",
        compute: (v) => {
          const alpha = angle3(v3(v.a1, v.a2, v.a3), v3(v.b1, v.b2, v.b3));
          return alpha === null ? "nicht definiert" : round(alpha, 1);
        },
      },
      {
        key: "senkrecht",
        label: "a→ × b→ senkrecht auf a→ und b→?",
        compute: (v) => {
          const a = v3(v.a1, v.a2, v.a3);
          const b = v3(v.b1, v.b2, v.b3);
          const c = cross3(a, b);
          const senkrecht = Math.abs(dot3(a, c)) < 1e-9 && Math.abs(dot3(b, c)) < 1e-9;
          return senkrecht ? "ja" : "nein";
        },
      },
    ],
    goals: [
      {
        id: "betrag12",
        text: "Erreiche, dass das Kreuzprodukt a→ × b→ den Betrag 12 hat.",
        check: (v) => Math.abs(norm3(cross3(v3(v.a1, v.a2, v.a3), v3(v.b1, v.b2, v.b3))) - 12) < 0.05,
      },
      {
        id: "kollinear",
        text: "Mache a→ und b→ kollinear: Das Kreuzprodukt muss der Nullvektor sein.",
        check: (v) => norm3(cross3(v3(v.a1, v.a2, v.a3), v3(v.b1, v.b2, v.b3))) < 1e-9,
      },
      {
        id: "zrichtung",
        text:
          "Richte a→ und b→ so aus, dass a→ × b→ genau in die z-Richtung zeigt: Die erste und die zweite Koordinate sind 0, die dritte ist nicht 0.",
        check: (v) => {
          const c = cross3(v3(v.a1, v.a2, v.a3), v3(v.b1, v.b2, v.b3));
          return Math.abs(c.x) < 1e-9 && Math.abs(c.y) < 1e-9 && Math.abs(c.z) > 1e-9;
        },
      },
    ],
  },
  exercises: [
    {
      id: "kreuzprodukt",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const [a, b] = nonParallelPair(rng);
          const c = cross3(a, b);
          return {
            prompt:
              "Berechne das Kreuzprodukt a→ × b→. Bilde alle drei Koordinaten nach der Regel der Koordinatenprodukte und gib sie einzeln an.",
            given: [`a→ = ${vecText(a)}`, `b→ = ${vecText(b)}`],
            formulaHint:
              "a→ × b→ = (a₂b₃ − a₃b₂ | a₃b₁ − a₁b₃ | a₁b₂ − a₂b₁): erste Koordinate a₂b₃ − a₃b₂, zweite a₃b₁ − a₁b₃, dritte a₁b₂ − a₂b₁.",
            fields: [
              numberField("x =", c.x, "", 0, {
                slips: [{ value: c.y, hint: "Die erste Koordinate ist a₂b₃ − a₃b₂, nicht die zweite." }],
              }),
              numberField("y =", c.y, "", 0, {
                slips: [{ value: c.x, hint: "Die zweite Koordinate ist a₃b₁ − a₁b₃, nicht die erste." }],
              }),
              numberField("z =", c.z, "", 0, {
                slips: [{ value: -c.z, hint: "Vorzeichen: In der dritten Koordinate steht a₁b₂ − a₂b₁." }],
              }),
            ],
            steps: [
              `Erste Koordinate: ${paren(a.y)} · ${paren(b.z)} − ${paren(a.z)} · ${paren(b.y)} = ${fmt(a.y * b.z - a.z * b.y)}`,
              `Zweite Koordinate: ${paren(a.z)} · ${paren(b.x)} − ${paren(a.x)} · ${paren(b.z)} = ${fmt(a.z * b.x - a.x * b.z)}`,
              `Dritte Koordinate: ${paren(a.x)} · ${paren(b.y)} − ${paren(a.y)} · ${paren(b.x)} = ${fmt(a.x * b.y - a.y * b.x)}`,
              `<strong>a→ × b→ = ${vecText(c)}</strong>`,
            ],
            meta: { ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z },
          };
        }
        const [A, B, C] = rng.pick(PLANES);
        const n = cross3(sub(B, A), sub(C, A));
        return {
          prompt:
            "Eine Bearbeitungsfläche in einer Fräse ist durch drei Punkte A, B und C gegeben. Der Fräser fährt senkrecht zur Fläche. Berechne den Normalenvektor n→ = AB→ × AC→ der Fläche.",
          given: [`A = ${vecText(A)}`, `B = ${vecText(B)}`, `C = ${vecText(C)}`],
          fields: [
            numberField("n: x =", n.x, "", 0, {
              slips: [{ value: n.y, hint: "Die erste Koordinate ist a₂b₃ − a₃b₂, nicht die zweite." }],
            }),
            numberField("n: y =", n.y, "", 0, {
              slips: [{ value: n.x, hint: "Die zweite Koordinate ist a₃b₁ − a₁b₃, nicht die erste." }],
            }),
            numberField("n: z =", n.z, "", 0, {
              slips: [{ value: -n.z, hint: "Vorzeichen: In der dritten Koordinate steht a₁b₂ − a₂b₁." }],
            }),
          ],
          steps: [
            `AB→ = B − A = ${vecText(sub(B, A))}`,
            `AC→ = C − A = ${vecText(sub(C, A))}`,
            `Kreuzprodukt: (${paren(sub(B, A).y)} · ${paren(sub(C, A).z)} − ${paren(sub(B, A).z)} · ${paren(sub(C, A).y)} | ${paren(sub(B, A).z)} · ${paren(sub(C, A).x)} − ${paren(sub(B, A).x)} · ${paren(sub(C, A).z)} | ${paren(sub(B, A).x)} · ${paren(sub(C, A).y)} − ${paren(sub(B, A).y)} · ${paren(sub(C, A).x)})`,
            `<strong>n→ = ${vecText(n)}</strong>`,
          ],
          meta: { ax: A.x, ay: A.y, az: A.z },
        };
      },
    },
    {
      id: "flaeche-kreuz",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const [a, b] = nonParallelPair(rng);
          const area = norm3(cross3(a, b));
          return {
            prompt:
              "Die Vektoren a→ und b→ spannen ein Parallelogramm auf. Berechne seinen Flächeninhalt über den Betrag des Kreuzprodukts.",
            given: [`a→ = ${vecText(a)}`, `b→ = ${vecText(b)}`],
            formulaHint: "A = |a→ × b→|: erst das Kreuzprodukt bilden, dann die Länge berechnen.",
            fields: [
              numberField("A =", area, "", 2, {
                slips: [{ value: area / 2, hint: "Das ist die Hälfte: so groß ist das Dreieck, nicht das Parallelogramm." }],
              }),
            ],
            steps: [
              `Kreuzprodukt: ${vecText(cross3(a, b))}`,
              `Betrag: √(${fmt(cross3(a, b).x ** 2)} + ${fmt(cross3(a, b).y ** 2)} + ${fmt(cross3(a, b).z ** 2)}) = ${fmt(area)}`,
              `<strong>A = ${fmt(area)}</strong>`,
            ],
            meta: { ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z },
          };
        }
        const [A, B, C] = rng.pick(PLANES);
        const area = norm3(cross3(sub(B, A), sub(C, A))) / 2;
        return {
          prompt:
            "Ein Blech ist ein Dreieck mit den Eckpunkten A, B und C. Die Kantenlänge beträgt 1 cm je Einheit. Berechne den Flächeninhalt des Dreiecks über das Kreuzprodukt.",
          given: [`A = ${vecText(A)}`, `B = ${vecText(B)}`, `C = ${vecText(C)}`],
          fields: [
            numberField("A =", area, "cm²", 2, {
              slips: [{ value: area * 2, hint: "Das ist das Parallelogramm: Das Dreieck hat die Hälfte des Flächeninhalts." }],
            }),
          ],
          steps: [
            `AB→ = ${vecText(sub(B, A))}, AC→ = ${vecText(sub(C, A))}`,
            `Kreuzprodukt AB→ × AC→ = ${vecText(cross3(sub(B, A), sub(C, A)))}`,
            `Betrag = ${fmt(norm3(cross3(sub(B, A), sub(C, A))))}, das Dreieck hat die Hälfte davon`,
            `<strong>A = ${fmt(area, 2)} cm²</strong>`,
          ],
          meta: { ax: A.x, ay: A.y, az: A.z },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du berechnest Kreuzprodukte, erkennst kollineare Vektoren und kommst mit dem Betrag des Kreuzprodukts auf Flächeninhalte.",
};

// ─── 5.4 Flächeninhalte ─────────────────────────────────────────────────────

/** The vector AB→ of the triangle in the lab: B lies in the xy-plane. */
const triB = (v: LabValues): Vec3 => v3(v.b1, v.b2, 0);

/** The vector AC→ of the triangle in the lab: C lies on the z-axis. */
const triC = (v: LabValues): Vec3 => v3(0, 0, v.t);

/** The area of the triangle of the lab. */
const labTriangleArea = (v: LabValues): number => norm3(cross3(triB(v), triC(v))) / 2;

/** The area of the parallelogram of the lab. */
const labParallelogramArea = (v: LabValues): number => norm3(cross3(PARA_U, paraW(v.s)));

/** Three points that do not lie on a line. */
function randomTriangle(rng: Rng): [Vec3, Vec3, Vec3] {
  for (let i = 0; i < 12; i++) {
    const A = v3(rng.int(-3, 3), rng.int(-3, 3), rng.int(-2, 2));
    const B = v3(rng.int(-3, 3), rng.int(-3, 3), rng.int(-2, 2));
    const C = v3(rng.int(-3, 3), rng.int(-3, 3), rng.int(-2, 2));
    if (norm3(cross3(sub(B, A), sub(C, A))) > 0) return [A, B, C];
  }
  return [v3(0, 0, 0), v3(1, 0, 0), v3(0, 1, 0)];
}

const flaechen: Lesson = {
  id: "p4-flaechen",
  stageId: STAGE_ID,
  stepNumber: 4,
  title: "Flächen mit dem Kreuzprodukt",
  subtitle: "Flächeninhalt von Dreieck und Parallelogramm, Fläche mit Parameter",
  tracks: ["T"],
  lehrplan: `${LEHRPLAN}: Flächeninhalte mit dem Kreuzprodukt, Kollinearität und Fläche mit Parameter`,
  whyItMatters:
    "Aus zwei Kantenlängen und einem Winkel lässt sich eine Fläche nur schwer berechnen – mit dem Kreuzprodukt wird daraus eine reine Koordinatenrechnung. Genau das braucht man für Blechzuschnitte, Dachflächen oder den Materialbedarf einer Werkstatt.",
  explanationHtml: `
    <p>Das Kreuzprodukt misst Flächen: Es ist senkrecht zu den beiden Vektoren, die die Figur aufspannen, und seine Länge ist gleich dem Flächeninhalt des Parallelogramms.</p>
    <p><strong>A_Parallelogramm = |a→ × b→|</strong> &nbsp;&nbsp;&nbsp; <strong>A_Dreieck = ½ · |a→ × b→|</strong></p>
    <ul>
      <li><strong>Aus zwei Vektoren:</strong> Sind a→ und b→ zwei Seiten eines Parallelogramms, so ist sein Flächeninhalt der Betrag ihres Kreuzprodukts.</li>
      <li><strong>Aus drei Punkten:</strong> Für das Dreieck ABC bildet man AB→ und AC→. Das Kreuzprodukt liefert den Flächeninhalt des Parallelogramms, das Dreieck hat davon die Hälfte.</li>
      <li><strong>Mit Parameter:</strong> Hängt eine Koordinate von t ab, so hängt auch der Flächeninhalt von t ab. Man setzt A(t) = A_gesucht und löst nach t auf – meist quadratisch, dann gibt es zwei Lagen.</li>
      <li><strong>Kollinearität:</strong> a→_t und b→ liegen auf einer Geraden, wenn a→_t × b→ = 0→ ist. Auch das liefert eine Gleichung in t.</li>
    </ul>
    <div class="example">Dreieck mit A = (0 | 0 | 0), B = (3 | 0 | 0) und C = (0 | 0 | 4): AB→ = (3 | 0 | 0) und AC→ = (0 | 0 | 4). AB→ × AC→ = (0 | −12 | 0), also |AB→ × AC→| = 12 und der Flächeninhalt des Dreiecks ist ½ · 12 = 6.</div>
    <div class="merke"><strong>Merke:</strong> Der Betrag des Kreuzprodukts ist der Flächeninhalt des Parallelogramms, das Dreieck hat die Hälfte. Bei einem Parameter löst man A(t) = A_gesucht auf und prüft beide Lösungen nach.</div>
  `,
  formulas: [
    {
      name: "Fläche des Parallelogramms",
      html: "A = |a→ × b→|",
      quantities: "a→, b→: zwei Seiten des Parallelogramms",
    },
    {
      name: "Fläche des Dreiecks",
      html: "A = ½ · |AB→ × AC→|",
      quantities: "AB→ = B − A und AC→ = C − A",
    },
    {
      name: "Fläche mit Parameter",
      html: "A(t) = ½ · |a→_t × b→| = A_gesucht",
      quantities: "die Gleichung, aus der die Werte von t folgen",
    },
    {
      name: "Kollinearität mit Parameter",
      html: "a→_t × b→ = 0→",
      quantities: "Nullvektor heißt: die beiden Vektoren liegen auf einer Geraden",
    },
  ],
  quiz: {
    question:
      "Ein Dreieck wird von den Vektoren AB→ und AC→ aufgespannt. Wie kommt man auf seinen Flächeninhalt?",
    options: [
      "Man bildet AB→ × AC→, nimmt den Betrag und halbiert ihn.",
      "Man bildet AB→ · AC→ und nimmt den Betrag.",
      "Man addiert die Längen von AB→ und AC→.",
      "Man bildet AB→ × AC→ und verwendet die erste Koordinate.",
    ],
    correctIndex: 0,
    explanation:
      "Der Betrag des Kreuzprodukts ist der Flächeninhalt des Parallelogramms aus AB→ und AC→. Das Dreieck ist genau die Hälfte davon. Das Skalarprodukt liefert dagegen keine Fläche, sondern das Maß der Winkelüberlagerung.",
  },
  lab: {
    kind: "cross-area",
    title: "Labor: Flächen mit dem Kreuzprodukt",
    intro:
      "Im Schräbild liegen das Dreieck ABC und das Parallelogramm. Verschiebe die Spitze B, den Parameter t (Höhe von C) und den Parameter s (Seite des Parallelogramms) und lies die Flächeninhalte ab.",
    params: [
      { type: "range", key: "b1", label: "B: x-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 0, digits: 1 },
      { type: "range", key: "b2", label: "B: y-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 3, digits: 1 },
      { type: "range", key: "t", label: "Parameter t: Höhe von C", unit: "", min: -8, max: 8, step: 0.5, value: 2, digits: 1 },
      { type: "range", key: "s", label: "Parameter s: Seite des Parallelogramms", unit: "", min: -10, max: 10, step: 0.5, value: 3, digits: 1 },
    ],
    readouts: [
      {
        key: "dreieck",
        label: "Fläche des Dreiecks ABC",
        emphasis: true,
        compute: (v) => labTriangleArea(v),
      },
      {
        key: "parallelogramm",
        label: "Fläche des Parallelogramms",
        emphasis: true,
        compute: (v) => labParallelogramArea(v),
      },
      {
        key: "kreuz",
        label: "AB→ × AC→",
        compute: (v) => vecText(cross3(triB(v), triC(v))),
      },
      {
        key: "betrag",
        label: "|AB→ × AC→|",
        compute: (v) => norm3(cross3(triB(v), triC(v))),
      },
    ],
    goals: [
      {
        id: "dreieck6",
        text: "Bringe das Dreieck auf den Flächeninhalt 6: Verschiebe die Spitze B oder den Parameter t.",
        check: (v) => Math.abs(labTriangleArea(v) - 6) < 0.05,
      },
      {
        id: "parallelogramm12",
        text: "Bringe das Parallelogramm auf den Flächeninhalt 12: Der Parameter s legt seine zweite Seite fest.",
        check: (v) => Math.abs(labParallelogramArea(v) - 12) < 0.05,
      },
      {
        id: "parameter9",
        text:
          "Bewege nur den Parameter t: Bei unveränderter Grundseite AB soll das Dreieck den Flächeninhalt 9 bekommen.",
        check: (v) =>
          Math.abs(Math.hypot(v.b1, v.b2) - 3) < 1e-9 && Math.abs(labTriangleArea(v) - 9) < 0.05,
      },
    ],
  },
  exercises: [
    {
      id: "flaeche-berechnen",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const [A, B, C] = randomTriangle(rng);
          const area = norm3(cross3(sub(B, A), sub(C, A))) / 2;
          return {
            prompt:
              "Berechne den Flächeninhalt des Dreiecks ABC über das Kreuzprodukt der beiden Kanten AB→ und AC→.",
            given: [`A = ${vecText(A)}`, `B = ${vecText(B)}`, `C = ${vecText(C)}`],
            formulaHint:
              "A_Dreieck = ½ · |AB→ × AC→|; vorher AB→ = B − A und AC→ = C − A bilden.",
            fields: [
              numberField("A =", area, "", 2, {
                slips: [
                  {
                    value: area * 2,
                    hint: "Das ist das Parallelogramm aus AB→ und AC→: Das Dreieck hat die Hälfte des Flächeninhalts.",
                  },
                ],
              }),
            ],
            steps: [
              `AB→ = B − A = ${vecText(sub(B, A))}, AC→ = C − A = ${vecText(sub(C, A))}`,
              `Kreuzprodukt: ${vecText(cross3(sub(B, A), sub(C, A)))}`,
              `Betrag: ${fmt(norm3(cross3(sub(B, A), sub(C, A))))}, das Dreieck hat die Hälfte davon`,
              `<strong>A = ${fmt(area, 2)}</strong>`,
            ],
            meta: { ax: A.x, ay: A.y, az: A.z },
          };
        }
        const [a, b] = nonParallelPair(rng);
        const area = norm3(cross3(a, b));
        return {
          prompt:
            "Ein Blech ist ein Parallelogramm, das von den Vektoren a→ und b→ aufgespannt wird. Die Kantenlänge beträgt 1 cm je Einheit. Berechne den Flächeninhalt des Blechs.",
          given: [`a→ = ${vecText(a)}`, `b→ = ${vecText(b)}`],
          fields: [
            numberField("A =", area, "cm²", 2, {
              slips: [{ value: area / 2, hint: "Das ist die Hälfte: so groß ist das Dreieck, nicht das Parallelogramm." }],
            }),
          ],
          steps: [
            `Kreuzprodukt: ${vecText(cross3(a, b))}`,
            `Betrag: ${fmt(norm3(cross3(a, b)), 2)}`,
            `<strong>A = ${fmt(area, 2)} cm²</strong>`,
          ],
          meta: { ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z },
        };
      },
    },
    {
      id: "flaeche-parameter",
      make: (rng: Rng, level): ExerciseTask => {
        const a = rng.pick([1, 2, 3]);
        const ziel = rng.pick([6, 12]);
        const t = ziel / a;
        if (level === 1) {
          return {
            prompt:
              `Der Vektor v→_t = (0 | t | 0) hängt an einem Parameter. Er spannt mit dem festen Vektor u→ = (${fmt(a)} | 0 | 0) ein Parallelogramm auf. Für welche Werte von t hat dieses Parallelogramm den Flächeninhalt ${fmt(ziel)}?`,
            given: [`u→ = (${fmt(a)} | 0 | 0)`, "v→_t = (0 | t | 0)"],
            formulaHint:
              "A = |u→ × v→_t|; das Kreuzprodukt u→ × v→_t steht senkrecht zu beiden Vektoren, sein Betrag ist die Fläche.",
            fields: [
              numberField("t₁ =", t, "", 0),
              numberField("t₂ =", -t, "", 0),
            ],
            anyOrder: [0, 1],
            steps: [
              `Kreuzprodukt: u→ × v→_t = (${fmt(a)} | 0 | 0) × (0 | t | 0) = (0 | 0 | ${fmt(a)} · t)`,
              `Betrag: |${fmt(a)} · t| = ${fmt(a)} · |t|`,
              `Gleichung: ${fmt(a)} · |t| = ${fmt(ziel)} ⇒ |t| = ${fmt(t)}`,
              `<strong>t₁ = ${fmt(t)}, t₂ = ${fmt(-t)}</strong>`,
            ],
            meta: { a, t },
          };
        }
        const grundseite = rng.pick([2, 4, 6]);
        const hoehe = (2 * ziel) / grundseite;
        return {
          prompt:
            `Ein Fräsbrett ist ein Dreieck über einer waagerechten Grundseite. Die Grundseite ist ${fmt(grundseite)} m lang und die Spitze liegt höher, sodass der Flächeninhalt des Dreiecks ${fmt(ziel)} m² beträgt. Bestimme den Abstand h der Spitze von der Grundseite.`,
          given: [`Grundseite: ${fmt(grundseite)} m`, `Flächeninhalt: ${fmt(ziel)} m²`, "Die Spitze liegt über der Grundseite, also h &gt; 0."],
          fields: [numberField("h =", hoehe, "m", 0)],
          steps: [
            `Fläche des Dreiecks: A = ½ · Grundseite · Höhe`,
            `Also ${fmt(ziel)} = ½ · ${fmt(grundseite)} · h`,
            `Nach h auflösen: h = 2 · ${fmt(ziel)} : ${fmt(grundseite)} = ${fmt(hoehe)}`,
            `<strong>h = ${fmt(hoehe)} m</strong>`,
          ],
          meta: { grundseite, hoehe },
        };
      },
    },
    {
      id: "kollinear-parameter",
      make: (rng: Rng, level): ExerciseTask => {
        const p = rng.pick([1, 2, 3]);
        const q = rng.pick([-3, -2, 2, 3]);
        if (level === 1) {
          return {
            prompt:
              `Der Vektor a→_t = (t | ${fmt(p)} | 0) hängt an einem Parameter. Für welchen Wert von t liegt er parallel zu b→ = (${fmt(q)} | ${fmt(p)} | 0)? Verwende das Kreuzprodukt.`,
            given: [`a→_t = (t | ${fmt(p)} | 0)`, `b→ = (${fmt(q)} | ${fmt(p)} | 0)`],
            formulaHint:
              "Parallel heißt: Das Kreuzprodukt ist der Nullvektor, also a→_t × b→ = (0 | 0 | 0).",
            fields: [
              numberField("t =", q, "", 0, {
                slips: [{ value: p, hint: "Das ist der andere Koeffizient: Im dritten Summanden steht t · p − p · q." }],
              }),
            ],
            steps: [
              `Kreuzprodukt: a→_t × b→ = (t | ${fmt(p)} | 0) × (${fmt(q)} | ${fmt(p)} | 0) = (0 | 0 | t · ${fmt(p)} − ${fmt(p)} · ${paren(q)})`,
              `Nullvektor: 0 | 0 | ${fmt(p)} · (t − ${paren(q)}) = 0`,
              `Da ${fmt(p)} ≠ 0, folgt t = ${fmt(q)}`,
              `<strong>t = ${fmt(q)}</strong>`,
            ],
            meta: { p, q },
          };
        }
        return {
          prompt:
            `Ein Werkzeugarm bewegt einen Punkt vom Punkt A(0 | 0 | 0) zum Punkt B(t | ${fmt(p)} | 0). Er soll dabei genau auf der Geraden durch A mit der Richtung b→ = (${fmt(q)} | ${fmt(p)} | 0) bleiben. Bestimme t.`,
          given: [`A = (0 | 0 | 0)`, `B(t | ${fmt(p)} | 0)`, `b→ = (${fmt(q)} | ${fmt(p)} | 0)`],
          fields: [
            numberField("t =", q, "", 0, {
              slips: [{ value: p, hint: "Das ist die zweite Koordinate: Im Kreuzprodukt steht t · p − p · q." }],
            }),
          ],
          steps: [
            `Die Bewegung ist AB→ = (t | ${fmt(p)} | 0)`,
            `AB→ muss parallel zu b→ sein: AB→ × b→ = (0 | 0 | t · ${fmt(p)} − ${fmt(p)} · ${paren(q)}) = 0`,
            `Also ${fmt(p)} · (t − ${paren(q)}) = 0 und damit t = ${fmt(q)}`,
            `<strong>t = ${fmt(q)}</strong>`,
          ],
          meta: { p, q },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du berechnest Flächeninhalte mit dem Kreuzprodukt und findest alle Parameterwerte, für die eine Fläche die gewünschte Größe hat.",
};

// ─── 5.5 Spatprodukt ────────────────────────────────────────────────────────

/** The three vectors of the lab. */
const labA = (v: LabValues): Vec3 => v3(v.a1, v.a2, v.a3);
const labB = (v: LabValues): Vec3 => v3(v.b1, v.b2, v.b3);
const labC = (v: LabValues): Vec3 => v3(v.c1, v.c2, v.c3);

/** The two fixed vectors of the parameter tasks: a→ × b→ = (2 | −1 | 1). */
const SPAT_A = v3(1, 2, 0);
const SPAT_B = v3(0, 1, 1);

const spatprodukt: Lesson = {
  id: "p5-spatprodukt",
  stageId: STAGE_ID,
  stepNumber: 5,
  title: "Spatprodukt",
  subtitle: "Volumen des Spats, Komplanarität und Volumen mit Parameter",
  tracks: ["T"],
  lehrplan: `${LEHRPLAN}: Spatprodukt, Volumen von Spat und Pyramide, Komplanarität`,
  whyItMatters:
    "Der Materialbedarf einer Werkstatt, das Volumen eines Lagerbehälters und die Frage, ob drei Werkstücke in eine Ebene passen, sind alles Fragen an dasselbe Spatprodukt: Aus drei Kantenvektoren wird eine Zahl – das Volumen.",
  explanationHtml: `
    <p>Das <strong>Spatprodukt</strong> dreier Vektoren ist eine Zahl. Man bildet zuerst das Kreuzprodukt und multipliziert es mit dem dritten Vektor:</p>
    <p><strong>(a→ × b→) · c→</strong></p>
    <ul>
      <li><strong>Volumen:</strong> Der Betrag des Spatprodukts ist das Volumen des <strong>Spat</strong>, den die drei Vektoren aufspannen.</li>
      <li><strong>Pyramide:</strong> Der Spat zerfällt in sechs kongruente Tetraeder. Eine Pyramide mit der dreieckigen Grundfläche OAB und der Spitze C hat deshalb das Volumen ⅙ · |(a→ × b→) · c→|.</li>
      <li><strong>Komplanarität:</strong> Ist das Spatprodukt 0, so liegen die drei Vektoren in einer Ebene – sie spannen keinen Raum auf.</li>
      <li><strong>Mit Parameter:</strong> Hängt eine Koordinate von t ab, so wird das Spatprodukt linear in t. Die Bedingung „Volumen gleich“ oder „komplanar“ liefert deshalb eine lineare Gleichung in t.</li>
    </ul>
    <div class="example">a→ = (3 | 0 | 0), b→ = (0 | 2 | 0) und c→ = (0 | 0 | 1): a→ × b→ = (0 | 0 | 6), also (a→ × b→) · c→ = 6. Der Spat hat also das Volumen 6, das Tetraeder OAB C hat davon den sechsten Teil, also 1. Wären die drei Vektoren komplanar, müsste das Spatprodukt 0 sein.</div>
    <div class="merke"><strong>Merke:</strong> Der Betrag des Spatprodukts ist das Volumen des Spats, der sechste Teil davon das Volumen des Tetraeders. Spatprodukt 0 heißt: Die drei Vektoren liegen in einer Ebene.</div>
  `,
  formulas: [
    {
      name: "Spatprodukt",
      html: "(a→ × b→) · c→",
      quantities: "das Volumen des Spats aus a→, b→ und c→, mit Vorzeichen",
    },
    {
      name: "Volumen des Spats",
      html: "V = |(a→ × b→) · c→|",
      quantities: "das Volumen des Parallelepipeds",
    },
    {
      name: "Volumen des Tetraeders",
      html: "V = ⅙ · |(a→ × b→) · c→|",
      quantities: "der Spat zerfällt in sechs kongruente Tetraeder",
    },
    {
      name: "Komplanarität",
      html: "(a→ × b→) · c→ = 0",
      quantities: "die drei Vektoren liegen in einer Ebene",
    },
  ],
  quiz: {
    question: "Woran erkennst du, dass drei Vektoren a→, b→ und c→ in einer Ebene liegen?",
    options: [
      "Wenn das Spatprodukt (a→ × b→) · c→ gleich 0 ist.",
      "Wenn das Spatprodukt gleich dem Volumen des Spats ist.",
      "Wenn das Kreuzprodukt a→ × b→ senkrecht auf c→ steht.",
      "Wenn die Beträge der drei Vektoren gleich sind.",
    ],
    correctIndex: 0,
    explanation:
      "Das Spatprodukt ist das Volumen des Spats mit Vorzeichen. Ist es null, spannen die drei Vektoren keinen Raum auf, sie liegen also in einer Ebene. Ein gleiches Volumen sagt dagegen nichts über die Lage aus.",
  },
  lab: {
    kind: "scalar-triple",
    title: "Labor: Spatprodukt",
    intro:
      "Ziehe die drei Vektoren a→, b→ und c→ im Schräbild. Der aufgespannte Spat und das Tetraeder werden mitgezeichnet; Spatprodukt und Volumen stehen links.",
    params: [
      { type: "range", key: "a1", label: "a→: x-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 3, digits: 1 },
      { type: "range", key: "a2", label: "a→: y-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 0, digits: 1 },
      { type: "range", key: "a3", label: "a→: z-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 0, digits: 1 },
      { type: "range", key: "b1", label: "b→: x-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 0, digits: 1 },
      { type: "range", key: "b2", label: "b→: y-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 2, digits: 1 },
      { type: "range", key: "b3", label: "b→: z-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 0, digits: 1 },
      { type: "range", key: "c1", label: "c→: x-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 0, digits: 1 },
      { type: "range", key: "c2", label: "c→: y-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 0, digits: 1 },
      { type: "range", key: "c3", label: "c→: z-Koordinate", unit: "", min: -6, max: 6, step: 0.5, value: 1, digits: 1 },
    ],
    readouts: [
      {
        key: "spat",
        label: "Spatprodukt (a→ × b→) · c→",
        emphasis: true,
        compute: (v) => triple3(labA(v), labB(v), labC(v)),
      },
      {
        key: "volumen",
        label: "Volumen des Spats",
        emphasis: true,
        compute: (v) => Math.abs(triple3(labA(v), labB(v), labC(v))),
      },
      {
        key: "tetraeder",
        label: "Volumen des Tetraeders OABC",
        compute: (v) => Math.abs(triple3(labA(v), labB(v), labC(v))) / 6,
      },
      {
        key: "kreuz",
        label: "a→ × b→",
        compute: (v) => vecText(cross3(labA(v), labB(v))),
      },
      {
        key: "komplanar",
        label: "a→, b→ und c→ komplanar?",
        compute: (v) => (Math.abs(triple3(labA(v), labB(v), labC(v))) < 1e-9 ? "ja" : "nein"),
      },
    ],
    goals: [
      {
        id: "volumen24",
        text: "Erreiche ein Volumen des Spats von 24: Der Betrag des Spatprodukts muss 24 sein.",
        check: (v) => Math.abs(Math.abs(triple3(labA(v), labB(v), labC(v))) - 24) < 0.05,
      },
      {
        id: "komplanar",
        text: "Mache die drei Vektoren komplanar: Das Spatprodukt muss 0 sein.",
        check: (v) => Math.abs(triple3(labA(v), labB(v), labC(v))) < 1e-9,
      },
      {
        id: "tetraeder8",
        text:
          "Erreiche ein Volumen des Tetraeders OABC von 8: Der Betrag des Spatprodukts muss dafür 48 sein.",
        check: (v) => Math.abs(Math.abs(triple3(labA(v), labB(v), labC(v))) / 6 - 8) < 0.05,
      },
    ],
  },
  exercises: [
    {
      id: "spatprodukt",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const a = v3(rng.int(-3, 3), rng.int(-3, 3), rng.int(-2, 2));
          const b = v3(rng.int(-3, 3), rng.int(-3, 3), rng.int(-2, 2));
          const c = v3(rng.int(-3, 3), rng.int(-3, 3), rng.int(-2, 2));
          const n = cross3(a, b);
          const spat = dot3(n, c);
          const koordinatenSumme = n.x + n.y + n.z;
          return {
            prompt:
              "Berechne das Spatprodukt (a→ × b→) · c→. Bilde zuerst das Kreuzprodukt und multipliziere es dann koordinatenweise mit c→.",
            given: [`a→ = ${vecText(a)}`, `b→ = ${vecText(b)}`, `c→ = ${vecText(c)}`],
            formulaHint:
              "(a→ × b→) · c→: erst das Kreuzprodukt bilden, dann die drei Koordinaten mit c→ multiplizieren und addieren.",
            fields: [
              numberField("(a→ × b→) · c→ =", spat, "", 0, {
                slips: [
                  { value: Math.abs(spat), hint: "Das ist der Betrag: Er ist das Volumen, das Spatprodukt selbst kann negativ sein." },
                  { value: norm3(n), hint: "Das ist nur der Betrag des Kreuzprodukts: Es fehlt die Multiplikation mit c→." },
                  { value: koordinatenSumme, hint: "Du hast die Koordinaten addiert. Das Spatprodukt ist das Skalarprodukt aus Kreuzprodukt und c→." },
                ],
              }),
            ],
            steps: [
              `Kreuzprodukt: a→ × b→ = ${vecText(n)}`,
              `Koordinatenweise mit c→: ${paren(n.x)} · ${paren(c.x)} + ${paren(n.y)} · ${paren(c.y)} + ${paren(n.z)} · ${paren(c.z)}`,
              `Ergebnis: ${fmt(spat)}`,
              `<strong>(a→ × b→) · c→ = ${fmt(spat)}</strong>`,
            ],
            meta: { ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z, cx: c.x, cy: c.y, cz: c.z },
          };
        }
        const a = v3(rng.pick([2, 3, 4]), 0, 0);
        const b = v3(0, rng.pick([2, 3, 4]), 0);
        const c = v3(0, 0, rng.pick([1, 2, 3]));
        const spat = Math.abs(triple3(a, b, c));
        return {
          prompt:
            "Ein Werkstück ist ein Spat mit den Kanten a→, b→ und c→. Die Kantenlänge beträgt 1 cm je Einheit. Berechne das Volumen des Werkstücks.",
          given: [`a→ = ${vecText(a)}`, `b→ = ${vecText(b)}`, `c→ = ${vecText(c)}`],
          fields: [
            numberField("V =", spat, "cm³", 0, {
              slips: [{ value: spat / 6, hint: "Das ist der sechste Teil: so groß ist das Tetraeder, nicht der Spat." }],
            }),
          ],
          steps: [
            `Kreuzprodukt: a→ × b→ = ${vecText(cross3(a, b))}`,
            `Spatprodukt: ${fmt(triple3(a, b, c))}, der Betrag ist das Volumen`,
            `<strong>V = ${fmt(spat)} cm³</strong>`,
          ],
          meta: { ax: a.x, bx: b.y, cz: c.z },
        };
      },
    },
    {
      id: "komplanar",
      make: (rng: Rng, level): ExerciseTask => {
        if (level === 1) {
          const a = v3(rng.int(-3, 3), rng.int(-3, 3), rng.int(-2, 2));
          const b = v3(rng.int(-3, 3), rng.int(-3, 3), rng.int(-2, 2));
          const flach = rng.next() < 0.5;
          const c = flach
            ? v3(a.x + b.x, a.y + b.y, a.z + b.z)
            : v3(rng.int(-3, 3), rng.int(-3, 3), rng.int(-2, 2));
          const spat = triple3(a, b, c);
          const komplanar = Math.abs(spat) < 1e-9;
          return {
            prompt:
              "Untersuche, ob die drei Vektoren a→, b→ und c→ in einer Ebene liegen. Rechne dazu das Spatprodukt und entscheide danach.",
            given: [`a→ = ${vecText(a)}`, `b→ = ${vecText(b)}`, `c→ = ${vecText(c)}`],
            formulaHint:
              "Komplanar heißt: Das Spatprodukt (a→ × b→) · c→ ist 0. Es ist dann auch das Volumen des Spats.",
            fields: [yesNo("Die drei Vektoren liegen in einer Ebene", komplanar)],
            steps: [
              `Kreuzprodukt: a→ × b→ = ${vecText(cross3(a, b))}`,
              `Spatprodukt: ${fmt(triple3(a, b, c))}`,
              komplanar
                ? "Das Spatprodukt ist 0, die drei Vektoren spannen also keinen Raum auf."
                : "Das Spatprodukt ist nicht 0, die drei Vektoren spannen also einen echten Spat auf.",
              `<strong>${komplanar ? "ja" : "nein"}, die drei Vektoren liegen${komplanar ? "" : " nicht"} in einer Ebene</strong>`,
            ],
            meta: { ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z, cx: c.x, cy: c.y, cz: c.z },
          };
        }
        const p = rng.pick([0, 2, 4]);
        const q = rng.pick([0, 2, 4]);
        const t = (p - q) / 2;
        return {
          prompt:
            `Der dritte Vektor hängt an einem Parameter: c→_t = (t | ${fmt(p)} | ${fmt(q)}). Bestimme den Wert von t, für den die drei Vektoren a→, b→ und c→_t in einer Ebene liegen.`,
          given: [`a→ = ${vecText(SPAT_A)}`, `b→ = ${vecText(SPAT_B)}`, `c→_t = (t | ${fmt(p)} | ${fmt(q)})`],
          fields: [
            numberField("t =", t, "", 0, {
              slips: [{ value: -t, hint: "Vorzeichen: Beim Auflösen der Gleichung nach t das Vorzeichen prüfen." }],
            }),
          ],
          steps: [
            `Kreuzprodukt: a→ × b→ = ${vecText(cross3(SPAT_A, SPAT_B))}`,
            `Spatprodukt: (2 | −1 | 1) · (t | ${fmt(p)} | ${fmt(q)}) = 2 · t − ${fmt(p)} + ${fmt(q)}`,
            `Komplanar heißt: 2 · t − ${fmt(p)} + ${fmt(q)} = 0`,
            `Nach t auflösen: t = ${fmt(t)}`,
            `<strong>t = ${fmt(t)}</strong>`,
          ],
          meta: { p, q, t },
        };
      },
    },
    {
      id: "volumen-parameter",
      make: (rng: Rng, level): ExerciseTask => {
        const p = rng.pick([0, 2, 4]);
        const q = rng.pick([0, 2, 4]);
        const versatz = (p - q) / 2;
        if (level === 1) {
          const ziel = rng.pick([12, 24]);
          const t1 = versatz + ziel / 2;
          const t2 = versatz - ziel / 2;
          return {
            prompt:
              `Die drei Vektoren a→, b→ und c→_t spannen einen Spat auf. Für welche Werte von t hat dieser Spat das Volumen ${fmt(ziel)}? Der Betrag des Spatprodukts ist das Volumen.`,
            given: [
              `a→ = ${vecText(SPAT_A)}`,
              `b→ = ${vecText(SPAT_B)}`,
              `c→_t = (t | ${fmt(p)} | ${fmt(q)})`,
            ],
            formulaHint:
              "V = |(a→ × b→) · c→|; mit a→ × b→ = (2 | −1 | 1) wird das Volumen zu |2 · t − p + q|.",
            fields: [
              numberField("t₁ =", t1, "", 0),
              numberField("t₂ =", t2, "", 0),
            ],
            anyOrder: [0, 1],
            steps: [
              `Kreuzprodukt: a→ × b→ = ${vecText(cross3(SPAT_A, SPAT_B))}`,
              `Spatprodukt: 2 · t − ${fmt(p)} + ${fmt(q)}`,
              `|2 · t − ${fmt(p)} + ${fmt(q)}| = ${fmt(ziel)} ⇒ 2 · t = ${fmt(ziel)} + ${fmt(p)} − ${fmt(q)} oder 2 · t = −${fmt(ziel)} + ${fmt(p)} − ${fmt(q)}`,
              `<strong>t₁ = ${fmt(t1)}, t₂ = ${fmt(t2)}</strong>`,
            ],
            meta: { p, q, t1, t2 },
          };
        }
        const ziel = 4;
        const t1 = versatz + (6 * ziel) / 2;
        const t2 = versatz - (6 * ziel) / 2;
        return {
          prompt:
            `Ein Aufbewahrungsbehälter ist ein Tetraeder mit den Eckpunkten O, A, B und C; die drei Kanten von O aus sind a→, b→ und c→_t. Sein Volumen soll ${fmt(ziel)} cm³ betragen. Bestimme die beiden möglichen Werte von t.`,
          given: [
            `a→ = ${vecText(SPAT_A)}`,
            `b→ = ${vecText(SPAT_B)}`,
            `c→_t = (t | ${fmt(p)} | ${fmt(q)})`,
            `Volumen des Tetraeders: ${fmt(ziel)} cm³`,
          ],
          fields: [
            numberField("t₁ =", t1, "", 0),
            numberField("t₂ =", t2, "", 0),
          ],
          anyOrder: [0, 1],
          steps: [
            `Kreuzprodukt: a→ × b→ = ${vecText(cross3(SPAT_A, SPAT_B))}`,
            `Spatprodukt: 2 · t − ${fmt(p)} + ${fmt(q)}`,
            `Das Tetraeder ist der sechste Teil des Spats: |2 · t − ${fmt(p)} + ${fmt(q)}| = 6 · ${fmt(ziel)}`,
            `<strong>t₁ = ${fmt(t1)}, t₂ = ${fmt(t2)}</strong>`,
          ],
          meta: { p, q, t1, t2 },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du berechnest Volumina aus dem Spatprodukt, erkennst komplanare Vektoren und findest alle Parameterwerte mit dem gewünschten Volumen.",
};

export const STAGE_VEKTORPRODUKTE: Stage = {
  id: STAGE_ID,
  stageNumber: 5,
  title: "Produkte von Vektoren",
  subtitle: "Skalarprodukt, Kreuzprodukt, Spatprodukt und ihre Parameter",
  icon: "✖️",
  accent: "#db2777",
  badgeTitle: "Vektorprodukt-Profi",
  lehrplanLabel: "LB 5 (nur Technik)",
  lessons: [skalarprodukt, orthogonalParameter, kreuzprodukt, flaechen, spatprodukt],
};
