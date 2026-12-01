import { fmt, point, sqrtHtml } from "../exercises/format";
import type { ExerciseGenerator, LabDefinition } from "../model/types";
import { Q, task } from "./builders";
import { choiceField, numberField } from "./helpers";
import { range } from "./lab-params";
import type { LessonDraft } from "./make";
import { cosineAngle, hypotenuse, isRightTriangle, leg, triangleExists } from "./math";

const R = sqrtHtml;
const EPS = 1e-9;

export function converseAngle(v: Record<string, number>): number | null {
  return triangleExists(v.a, v.b, v.c) ? cosineAngle(v.c, v.a, v.b) : null;
}

// ─── Labore LB 6 ────────────────────────────────────────────────────────────

export const labProof: LabDefinition = {
  kind: "pythagoras-proof",
  title: "Labor: Der Ergänzungsbeweis",
  intro:
    "Vier gleiche rechtwinklige Dreiecke mit den Katheten a und b liegen im Quadrat mit der Seite a + b. Übrig bleibt ein Quadrat mit der Seite c. Ziehe die Teilpunkte und vergleiche die Flächen.",
  params: [
    range("a", "Kathete a", 1, 6, 2, 0.5),
    range("b", "Kathete b", 1, 6, 3, 0.5),
  ],
  readouts: [
    { key: "big", label: "(a + b)²", digits: 2, compute: (v) => (v.a + v.b) ** 2 },
    { key: "tri", label: "4 · ½ab", digits: 2, compute: (v) => 2 * v.a * v.b },
    { key: "c2", label: "c² = a² + b²", digits: 2, emphasis: true, compute: (v) => v.a ** 2 + v.b ** 2 },
  ],
  goals: [
    { id: "fuenf", text: "Erzeuge ein Dreieck mit der Hypotenuse c = 5.", check: (v) => Math.abs(v.a ** 2 + v.b ** 2 - 25) < EPS },
    { id: "haelfte", text: "Mache das innere Quadrat genau halb so groß wie das große Quadrat.", check: (v) => Math.abs(2 * (v.a ** 2 + v.b ** 2) - (v.a + v.b) ** 2) < EPS },
    { id: "zweiundfuenfzig", text: "Erreiche c² = 52 mit zwei verschieden langen Katheten.", check: (v) => v.a !== v.b && Math.abs(v.a ** 2 + v.b ** 2 - 52) < EPS },
  ],
};

export const labConverse: LabDefinition = {
  kind: "converse-check",
  title: "Labor: Die Umkehrung prüfen",
  intro:
    "Stelle drei Seitenlängen ein. Gilt a² + b² = c², ist der Winkel γ gegenüber von c ein rechter Winkel. Ist a² + b² größer, ist γ spitz, ist es kleiner, ist γ stumpf.",
  params: [
    range("a", "Seite a", 1, 13, 4, 1),
    range("b", "Seite b", 1, 13, 5, 1),
    range("c", "Seite c", 1, 13, 6, 1),
  ],
  readouts: [
    { key: "sum", label: "a² + b²", digits: 0, compute: (v) => v.a ** 2 + v.b ** 2 },
    { key: "c2", label: "c²", digits: 0, compute: (v) => v.c ** 2 },
    { key: "gamma", label: "Winkel γ", emphasis: true, compute: (v) => { const g = converseAngle(v); return g === null ? "kein Dreieck" : `${fmt(g, 1)}°`; } },
  ],
  goals: [
    { id: "dreizehn", text: "Erzeuge ein rechtwinkliges Dreieck mit c = 13.", check: (v) => v.c === 13 && v.a ** 2 + v.b ** 2 === 169 },
    { id: "stumpf", text: "Erzeuge ein stumpfwinkliges Dreieck: a² + b² < c².", check: (v) => triangleExists(v.a, v.b, v.c) && v.a ** 2 + v.b ** 2 < v.c ** 2 },
    { id: "zehn", text: "Finde ein rechtwinkliges Dreieck mit c = 10.", check: (v) => v.c === 10 && v.a ** 2 + v.b ** 2 === 100 },
  ],
};

export const labTriangle: LabDefinition = {
  kind: "pythagoras-triangle",
  title: "Labor: Hypotenuse berechnen",
  intro:
    "Ziehe die Ecken A und B. Die Katheten a und b liegen am rechten Winkel bei C; die Hypotenuse c = √(a² + b²) liegt ihm gegenüber.",
  params: [
    range("a", "Kathete a", 1, 10, 2, 0.5, "cm"),
    range("b", "Kathete b", 1, 10, 3, 0.5, "cm"),
  ],
  readouts: [
    { key: "c", label: "Hypotenuse c", unit: "cm", digits: 3, emphasis: true, compute: (v) => hypotenuse(v.a, v.b) },
    { key: "c2", label: "c²", unit: "cm²", digits: 2, compute: (v) => v.a ** 2 + v.b ** 2 },
  ],
  goals: [
    { id: "ganz", text: "Erzeuge eine ganzzahlige Hypotenuse mit zwei verschieden langen Katheten.", check: (v) => v.a !== v.b && Number.isInteger(Math.round(hypotenuse(v.a, v.b) * 1e9) / 1e9) },
    { id: "wurzel50", text: "Erzeuge c = √50 mit gleich langen Katheten.", check: (v) => v.a === 5 && v.b === 5 },
    { id: "siebenhalb", text: "Stelle ein Dreieck mit c = 7,5 cm ein.", check: (v) => Math.abs(hypotenuse(v.a, v.b) - 7.5) < EPS },
  ],
};

export const labDistance: LabDefinition = {
  kind: "distance-points",
  title: "Labor: Abstand zweier Punkte",
  intro:
    "Ziehe P und Q. Der Abstand ist die Hypotenuse eines rechtwinkligen Dreiecks mit den Katheten |Δx| und |Δy|: d = √(Δx² + Δy²).",
  params: [
    range("px", "P: x", -5, 5, 0, 1),
    range("py", "P: y", -5, 5, 0, 1),
    range("qx", "Q: x", -5, 5, 2, 1),
    range("qy", "Q: y", -5, 5, 1, 1),
  ],
  readouts: [
    { key: "d", label: "Abstand d", digits: 3, emphasis: true, compute: (v) => hypotenuse(v.qx - v.px, v.qy - v.py) },
    { key: "dx", label: "Δx", digits: 0, compute: (v) => v.qx - v.px },
    { key: "dy", label: "Δy", digits: 0, compute: (v) => v.qy - v.py },
  ],
  goals: [
    { id: "fuenf", text: "Lege P und Q schräg zueinander so, dass ihr Abstand genau 5 beträgt.", check: (v) => v.qx !== v.px && v.qy !== v.py && (v.qx - v.px) ** 2 + (v.qy - v.py) ** 2 === 25 },
    { id: "wurzel2", text: "Erzeuge den Abstand √2.", check: (v) => (v.qx - v.px) ** 2 + (v.qy - v.py) ** 2 === 2 },
    { id: "zehn", text: "Erzeuge den Abstand 10.", check: (v) => (v.qx - v.px) ** 2 + (v.qy - v.py) ** 2 === 100 },
  ],
};

// ─── Aufgaben LB 6 ──────────────────────────────────────────────────────────

const NAMINGS: Array<{ right: string; hyp: string; legs: [string, string] }> = [
  { right: "C", hyp: "c", legs: ["a", "b"] },
  { right: "A", hyp: "a", legs: ["b", "c"] },
  { right: "B", hyp: "b", legs: ["a", "c"] },
];

const exStatement: ExerciseGenerator = {
  id: "py-satz-aufstellen",
  make(rng, level) {
    const n = rng.pick(NAMINGS);
    const [l1, l2] = n.legs;
    const x = rng.int(3, 9);
    const y = rng.int(3, 9);
    const ok = `${l1}² + ${l2}² = ${n.hyp}²`;
    const wrongs = [`${l1}² + ${n.hyp}² = ${l2}²`, `${l2}² + ${n.hyp}² = ${l1}²`];
    if (level === 1) {
      return task(
        1,
        `Im Dreieck ABC liegt der rechte Winkel bei ${n.right}. Wie lautet der Satz des Pythagoras? Berechne ${n.hyp}² für ${l1} = ${x} cm und ${l2} = ${y} cm.`,
        "",
        [choiceField("Satz des Pythagoras", [ok, ...wrongs], 0), numberField(`${n.hyp}² =`, x * x + y * y, "cm²", 0, { slips: [{ value: (x + y) ** 2, hint: "Quadriere die Katheten einzeln und addiere dann." }] })],
        "Die Hypotenuse liegt dem rechten Winkel gegenüber; die Seiten am rechten Winkel sind die Katheten.",
        `Hypotenuse ist ${n.hyp} (gegenüber ${n.right}): ${ok}.`,
        `<strong>${ok}</strong>, ${n.hyp}² = ${x * x} + ${y * y} = <strong>${x * x + y * y} cm²</strong>.`,
        { x, y },
      );
    }
    return task(
      2,
      "",
      `Im Dreieck PQR ist der Winkel bei Q ein rechter Winkel. PQ = ${x} cm, QR = ${y} cm. Welche Seite ist die Hypotenuse, und wie lang ist sie?`,
      [choiceField("Hypotenuse", ["PR", "PQ", "QR"], 0), numberField("Länge", hypotenuse(x, y), "cm", 2)],
      "",
      `Gegenüber von Q liegt PR: PR² = ${x}² + ${y}² = ${x * x + y * y}.`,
      `Hypotenuse <strong>PR</strong> = ${R(x * x + y * y)} ≈ <strong>${fmt(hypotenuse(x, y), 2)} cm</strong>.`,
      { x, y },
    );
  },
};

const exProofSteps: ExerciseGenerator = {
  id: "py-beweis-schritte",
  make(rng, level) {
    const a = rng.int(1, 6);
    const b = a + rng.int(1, 4);
    if (level === 1) {
      return task(
        1,
        `Ergänzungsbeweis mit a = ${a} und b = ${b}: Das große Quadrat hat die Seite a + b. Berechne seinen Flächeninhalt, den Flächeninhalt der vier Dreiecke zusammen und den des inneren Quadrats.`,
        "",
        [numberField("(a + b)² =", (a + b) ** 2, "", 0), numberField("vier Dreiecke", 2 * a * b, "", 0, { slips: [{ value: 4 * a * b, hint: "Ein Dreieck hat den Flächeninhalt ½ · a · b." }] }), numberField("inneres Quadrat c² =", a * a + b * b, "", 0)],
        "Großes Quadrat = vier Dreiecke + inneres Quadrat.",
        `(${a} + ${b})² = ${(a + b) ** 2}; 4 · ½ · ${a} · ${b} = ${2 * a * b}.`,
        `c² = ${(a + b) ** 2} − ${2 * a * b} = <strong>${a * a + b * b}</strong> = ${a}² + ${b}².`,
        { a, b },
      );
    }
    return task(
      2,
      "",
      `Im Ergänzungsbeweis heißt es: „Die innere Figur ist ein Quadrat.“ Begründe das und berechne dann c für a = ${a} und b = ${b}.`,
      [
        choiceField("Begründung", ["Alle vier Seiten sind c, und jeder Innenwinkel ist 180° − α − β = 90°.", "Alle vier Seiten sind gleich lang; das reicht für ein Quadrat.", "Weil das große Viereck ein Quadrat ist."], 0),
        numberField("c =", hypotenuse(a, b), "", 2),
      ],
      "",
      "An jedem Eckpunkt der inneren Figur liegen α, β und ihr Innenwinkel auf einer Geraden; wegen α + β = 90° ist er 90°.",
      `Darum gilt (a + b)² = 2ab + c², also c² = a² + b² = ${a * a + b * b} und c ≈ <strong>${fmt(hypotenuse(a, b), 2)}</strong>.`,
      { a, b },
    );
  },
};

const TRIPLES = [
  [3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [7, 24, 25], [9, 12, 15], [20, 21, 29],
];

const exConverseCheck: ExerciseGenerator = {
  id: "py-umkehrung-pruefen",
  make(rng, level) {
    if (level === 1) {
      const t = [...rng.pick(TRIPLES)];
      const right = rng.int(0, 1) === 1;
      if (!right) t[2] += rng.pick([-1, 1]);
      const shuffled = rng.shuffle([...t]);
      return task(
        1,
        `Ein Dreieck hat die Seiten ${shuffled.join(" cm, ")} cm. Prüfe mit der Umkehrung des Satzes des Pythagoras, ob es rechtwinklig ist.`,
        "",
        [
          numberField("Summe der Quadrate der kürzeren Seiten", t[0] ** 2 + t[1] ** 2, "cm²", 0),
          numberField("Quadrat der längsten Seite", t[2] ** 2, "cm²", 0),
          choiceField("rechtwinklig?", right ? ["ja", "nein"] : ["nein", "ja"], 0),
        ],
        "Vergleiche die Summe der Quadrate der beiden kürzeren Seiten mit dem Quadrat der längsten Seite.",
        `${t[0]}² + ${t[1]}² = ${t[0] ** 2 + t[1] ** 2}, ${t[2]}² = ${t[2] ** 2}.`,
        `${right ? "Gleich" : "Verschieden"}: Das Dreieck ist <strong>${right ? "" : "nicht "}rechtwinklig</strong>.`,
        { right: right ? 1 : 0 },
      );
    }
    const [a, b, c] = rng.pick([[30, 40, 50], [60, 80, 100], [45, 60, 75], [50, 120, 130]]);
    const d = c + rng.pick([-2, -1, 1, 2]);
    const acute = a * a + b * b > d * d;
    return task(
      2,
      "",
      `Eine Tischlerin prüft eine Ecke: Sie misst ${a} cm und ${b} cm an den beiden Kanten und ${d} cm schräg zwischen den Messpunkten. Welche Diagonale müsste sie bei einem rechten Winkel messen? Ist der Winkel spitz oder stumpf?`,
      [
        numberField("Diagonale bei rechtem Winkel", c, "cm", 0),
        choiceField("Der Winkel ist", acute ? ["spitz (kleiner als 90°)", "stumpf (größer als 90°)", "genau 90°"] : ["stumpf (größer als 90°)", "spitz (kleiner als 90°)", "genau 90°"], 0),
      ],
      "",
      `${a}² + ${b}² = ${a * a + b * b} = ${c}²; gemessen ${d}² = ${d * d}.`,
      `Soll: <strong>${c} cm</strong>. ${a * a + b * b} ${acute ? ">" : "<"} ${d * d}: Der Winkel ist <strong>${acute ? "spitz" : "stumpf"}</strong>.`,
      { a, b, d },
    );
  },
};

const exConverseLogic: ExerciseGenerator = {
  id: "py-satz-umkehrung",
  make(rng, level) {
    if (level === 1) {
      const ask = rng.int(0, 1);
      const sat = "Wenn ein Dreieck bei C einen rechten Winkel hat, dann gilt a² + b² = c².";
      const umk = "Wenn in einem Dreieck a² + b² = c² gilt, dann hat es bei C einen rechten Winkel.";
      const other = "Wenn a² + b² ≠ c² gilt, dann hat das Dreieck bei C einen rechten Winkel.";
      return task(
        1,
        ask === 0 ? "Welche Aussage ist der Satz des Pythagoras (mit Voraussetzung und Behauptung)?" : "Welche Aussage ist die Umkehrung des Satzes des Pythagoras?",
        "",
        [choiceField("Aussage", ask === 0 ? [sat, umk, other] : [umk, sat, other], 0)],
        "Bei der Umkehrung werden Voraussetzung und Behauptung vertauscht.",
        ask === 0 ? "Voraussetzung: rechter Winkel bei C; Behauptung: a² + b² = c²." : "Voraussetzung: a² + b² = c²; Behauptung: rechter Winkel bei C.",
        `<strong>${ask === 0 ? sat : umk}</strong>`,
        { ask },
      );
    }
    const t = rng.pick(TRIPLES);
    return task(
      2,
      "",
      `Mila spannt ein Seil mit ${t[0] + t[1] + t[2]} gleichen Abständen zu einem Dreieck mit den Seiten ${t[0]}, ${t[1]} und ${t[2]}. Welcher Satz garantiert, dass dabei ein rechter Winkel entsteht, und wo liegt er?`,
      [
        choiceField("Begründung", ["die Umkehrung des Satzes des Pythagoras", "der Satz des Pythagoras selbst", "der Satz über die Winkelsumme"], 0),
        choiceField("Lage des rechten Winkels", [`gegenüber der Seite ${t[2]}`, `gegenüber der Seite ${t[0]}`, `zwischen den Seiten ${t[1]} und ${t[2]}`], 0),
      ],
      "",
      `Bekannt ist ${t[0]}² + ${t[1]}² = ${t[2]}²; daraus folgt der rechte Winkel. Das ist die Umkehrung.`,
      `<strong>Umkehrung des Satzes des Pythagoras</strong>; der rechte Winkel liegt <strong>gegenüber der Seite ${t[2]}</strong>.`,
      { s: t[2] },
    );
  },
};

const exSide: ExerciseGenerator = {
  id: "py-seite-berechnen",
  make(rng, level) {
    if (level === 1) {
      const a = rng.int(2, 12);
      const b = rng.int(2, 12);
      return task(
        1,
        `Ein rechtwinkliges Dreieck hat die Katheten a = ${a} cm und b = ${b} cm. Berechne die Hypotenuse c.`,
        "",
        [numberField("c =", hypotenuse(a, b), "cm", 2, { slips: [{ value: a + b, hint: "Die Seiten werden nicht addiert: c = √(a² + b²)." }, { value: a * a + b * b, hint: "Das ist c²; ziehe noch die Wurzel." }] })],
        "c = √(a² + b²)",
        `c² = ${a}² + ${b}² = ${a * a + b * b}.`,
        `c = ${R(a * a + b * b)} ≈ <strong>${fmt(hypotenuse(a, b), 2)} cm</strong>.`,
        { a, b },
      );
    }
    const L = rng.pick([3, 3.5, 4, 5, 6]);
    const f = rng.pick([0.8, 1, 1.2, 1.4, 1.5]);
    return task(
      2,
      "",
      `Eine ${fmt(L, 1)} m lange Leiter lehnt an einer Hauswand. Ihr Fuß steht ${fmt(f, 1)} m von der Wand entfernt. In welcher Höhe berührt sie die Wand?`,
      [numberField("Höhe", leg(L, f), "m", 2, { slips: [{ value: hypotenuse(L, f), hint: "Die Leiter ist die Hypotenuse: h = √(L² − f²)." }] })],
      "",
      `Die Leiter ist die Hypotenuse: h² = ${fmt(L, 1)}² − ${fmt(f, 1)}² = ${fmt(L * L - f * f, 2)}.`,
      `h = ${R(fmt(L * L - f * f, 2))} ≈ <strong>${fmt(leg(L, f), 2)} m</strong>.`,
      { L, f },
    );
  },
};

const exFigure: ExerciseGenerator = {
  id: "py-figur",
  make(rng, level) {
    if (level === 1) {
      const w = rng.int(3, 12);
      const h = rng.int(2, 9);
      return task(
        1,
        `Ein Rechteck ist ${w} cm lang und ${h} cm breit. Wie lang ist seine Diagonale?`,
        "",
        [numberField("Diagonale", hypotenuse(w, h), "cm", 2)],
        "Die Diagonale teilt das Rechteck in zwei rechtwinklige Dreiecke; sie ist deren Hypotenuse.",
        `d² = ${w}² + ${h}² = ${w * w + h * h}.`,
        `d ≈ <strong>${fmt(hypotenuse(w, h), 2)} cm</strong>.`,
        { w, h },
      );
    }
    const s = rng.pick([4, 5, 6, 8, 10]);
    const hgt = leg(s, s / 2);
    return task(
      2,
      "",
      `Ein gleichseitiges Dreieck hat die Seitenlänge ${s} cm. Berechne seine Höhe und seinen Flächeninhalt. Skizziere dazu die Höhe, die die Grundseite halbiert.`,
      [
        numberField("Höhe", hgt, "cm", 2, { slips: [{ value: hypotenuse(s, s / 2), hint: "Die Seite s ist die Hypotenuse des Teildreiecks: h² = s² − (s/2)²." }] }),
        numberField("Flächeninhalt", (s * hgt) / 2, "cm²", 2),
      ],
      "",
      `h² = ${s}² − ${fmt(s / 2, 1)}² = ${fmt(s * s - (s * s) / 4, 2)} ⇒ h = ${fmt(s / 2, 1)} · ${R(3)}.`,
      `h ≈ <strong>${fmt(hgt, 2)} cm</strong>, A = ½ · ${s} · h ≈ <strong>${fmt((s * hgt) / 2, 2)} cm²</strong>.`,
      { s },
    );
  },
};

const exApplication: ExerciseGenerator = {
  id: "py-anwendung",
  make(rng, level) {
    if (level === 1) {
      const t = rng.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]);
      const scale = rng.pick([1, 10, 100]);
      const [a, b, c] = t.map((x) => x * scale);
      return task(
        1,
        `Ein rechteckiger Platz ist ${a} m lang und ${b} m breit. Wie viele Meter spart man, wenn man diagonal über den Platz geht, statt an den Rändern entlang?`,
        "",
        [numberField("Diagonale", c, "m", 0), numberField("Ersparnis", a + b - c, "m", 0)],
        "Diagonale mit Pythagoras, dann mit dem Weg über zwei Seiten vergleichen.",
        `d = ${R(`${a}² + ${b}²`)} = ${c} m.`,
        `Diagonale <strong>${c} m</strong>, Ersparnis ${a + b} m − ${c} m = <strong>${a + b - c} m</strong>.`,
        { a, b },
      );
    }
    const [a, b, c] = rng.pick([[3, 4, 12], [2, 3, 6], [4, 5, 8], [6, 8, 10], [3, 6, 8]]);
    const d = Math.sqrt(a * a + b * b + c * c);
    const stick = Math.round(d) + rng.pick([-1, 1]);
    const fits = stick <= d;
    return task(
      2,
      "",
      `Ein quaderförmiger Karton ist ${a} dm lang, ${b} dm breit und ${c} dm hoch. Berechne die Raumdiagonale. Passt ein ${stick} dm langer, dünner Stab schräg hinein?`,
      [
        numberField("Raumdiagonale", d, "dm", 2, { slips: [{ value: hypotenuse(a, b), hint: "Das ist erst die Diagonale der Grundfläche; mit der Höhe folgt die Raumdiagonale." }] }),
        choiceField("Passt der Stab?", fits ? ["ja", "nein"] : ["nein", "ja"], 0),
      ],
      "",
      `Grundflächendiagonale: e² = ${a}² + ${b}² = ${a * a + b * b}; Raumdiagonale: d² = e² + ${c}² = ${a * a + b * b + c * c}.`,
      `d ≈ <strong>${fmt(d, 2)} dm</strong>; der Stab passt <strong>${fits ? "" : "nicht"}</strong>${fits ? " hinein" : ""}.`,
      { a, b, c, stick },
    );
  },
};

const exDistance: ExerciseGenerator = {
  id: "py-abstand",
  make(rng, level) {
    if (level === 1) {
      const P = [rng.int(-5, 5), rng.int(-5, 5)];
      let Q = [rng.int(-5, 5), rng.int(-5, 5)];
      if (Q[0] === P[0] && Q[1] === P[1]) Q = [P[0] + 3, P[1] + 4];
      const d = hypotenuse(Q[0] - P[0], Q[1] - P[1]);
      return task(
        1,
        `Berechne den Abstand der Punkte P${point(P[0], P[1], 0)} und Q${point(Q[0], Q[1], 0)}.`,
        "",
        [numberField("d =", d, "", 2, { slips: [{ value: Math.abs(Q[0] - P[0]) + Math.abs(Q[1] - P[1]), hint: "Der Abstand ist die Hypotenuse, nicht die Summe der Katheten." }] })],
        "d = √(Δx² + Δy²) mit Δx = x<sub>Q</sub> − x<sub>P</sub> und Δy = y<sub>Q</sub> − y<sub>P</sub>.",
        `Δx = ${fmt(Q[0] - P[0], 0)}, Δy = ${fmt(Q[1] - P[1], 0)}.`,
        `d = ${R((Q[0] - P[0]) ** 2 + (Q[1] - P[1]) ** 2)} ≈ <strong>${fmt(d, 2)}</strong>.`,
        { px: P[0], py: P[1], qx: Q[0], qy: Q[1] },
      );
    }
    const right = rng.int(0, 1) === 1;
    const C = [rng.int(-3, 1), rng.int(-3, 1)];
    const u = [rng.int(1, 3), rng.int(1, 3)];
    const k = rng.int(1, 2);
    const A = [C[0] + u[0], C[1] + u[1]];
    const B = right ? [C[0] - k * u[1], C[1] + k * u[0]] : [C[0] - k * u[1] + 1, C[1] + k * u[0]];
    const ab2 = (A[0] - B[0]) ** 2 + (A[1] - B[1]) ** 2;
    const ac2 = u[0] ** 2 + u[1] ** 2;
    const bc2 = (B[0] - C[0]) ** 2 + (B[1] - C[1]) ** 2;
    const isRight = isRightTriangle(Math.sqrt(ab2), Math.sqrt(ac2), Math.sqrt(bc2)) && ab2 === ac2 + bc2;
    return task(
      2,
      "",
      `Gegeben sind A${point(A[0], A[1], 0)}, B${point(B[0], B[1], 0)} und C${point(C[0], C[1], 0)}. Berechne die Länge von AB und prüfe, ob das Dreieck bei C einen rechten Winkel hat.`,
      [
        numberField("AB ≈", Math.sqrt(ab2), "", 2),
        choiceField("rechter Winkel bei C?", isRight ? ["ja, denn AC² + BC² = AB²", "nein"] : ["nein, denn AC² + BC² ≠ AB²", "ja"], 0),
      ],
      "",
      `AB² = ${ab2}, AC² = ${ac2}, BC² = ${bc2}; AC² + BC² = ${ac2 + bc2}.`,
      `AB ≈ <strong>${fmt(Math.sqrt(ab2), 2)}</strong>; ${isRight ? "<strong>rechter Winkel bei C</strong> (Umkehrung)" : "<strong>kein rechter Winkel bei C</strong>"}.`,
      { right: isRight ? 1 : 0 },
    );
  },
};

// ─── Lektionen LB 6 ─────────────────────────────────────────────────────────

export const STAGE_6_DRAFTS: LessonDraft[] = [
  {
    id: "py-1-beweis",
    section: "6",
    title: "Der Satz des Pythagoras und sein Beweis",
    subtitle: "Voraussetzung, Behauptung und ein Ergänzungsbeweis mit Flächen",
    whyItMatters: "Der Satz des Pythagoras ist einer der wichtigsten Sätze der Geometrie. Wer seinen Beweis versteht, sieht, wie ein mathematischer Satz aufgebaut ist.",
    explanationHtml: `<p>In einem rechtwinkligen Dreieck heißen die beiden Seiten am rechten Winkel <strong>Katheten</strong>, die Seite gegenüber dem rechten Winkel heißt <strong>Hypotenuse</strong>; sie ist die längste Seite.</p>
<p><strong>Satz des Pythagoras.</strong> Voraussetzung: Das Dreieck ABC hat bei C einen rechten Winkel. Behauptung: a² + b² = c². In Worten: Die Summe der Flächeninhalte der Kathetenquadrate ist gleich dem Flächeninhalt des Hypotenusenquadrats.</p>
<p><strong>Ergänzungsbeweis.</strong> Lege vier Kopien des Dreiecks in ein Quadrat mit der Seite a + b. Übrig bleibt eine Figur mit vier Seiten der Länge c. An jeder Ecke ergänzen sich α, β und ihr Innenwinkel zu 180°; wegen α + β = 90° ist der Innenwinkel 90°: Die Figur ist ein Quadrat. Also gilt (a + b)² = 4 · ½ab + c², das heißt a² + 2ab + b² = 2ab + c², und damit a² + b² = c².</p>
<div class="example"><strong>Beispiel:</strong> a = 3, b = 4: Das große Quadrat hat 7² = 49, die vier Dreiecke haben 4 · 6 = 24, das innere Quadrat also 49 − 24 = 25 = 5². Tatsächlich ist 3² + 4² = 9 + 16 = 25.</div>
<div class="merke"><strong>Merke:</strong> Im rechtwinkligen Dreieck gilt Kathete² + Kathete² = Hypotenuse². Die Hypotenuse liegt dem rechten Winkel gegenüber.</div>`,
    formulas: [
      { name: "Satz des Pythagoras", html: "a² + b² = c²", quantities: "rechter Winkel bei C, c Hypotenuse" },
    ],
    quiz: Q(
      "Welche Seite ist im rechtwinkligen Dreieck die Hypotenuse?",
      "die Seite gegenüber dem rechten Winkel",
      "die kürzeste Seite",
      "eine der Seiten am rechten Winkel",
      "Die Hypotenuse liegt dem rechten Winkel gegenüber und ist die längste Seite; die Seiten am rechten Winkel sind die Katheten.",
    ),
    lab: labProof,
    exercises: [exStatement, exProofSteps],
    celebrationMessage: "Du kannst den Satz des Pythagoras formulieren und beweisen.",
  },
  {
    id: "py-2-umkehrung",
    section: "6",
    title: "Satz und Umkehrung",
    subtitle: "Mit a² + b² = c² prüfen, ob ein Dreieck rechtwinklig ist",
    whyItMatters: "Handwerker prüfen rechte Winkel mit Maßband und dem Zahlentripel 3, 4, 5. Dahinter steckt die Umkehrung des Satzes des Pythagoras.",
    explanationHtml: `<p>Bei der <strong>Umkehrung</strong> eines Satzes werden Voraussetzung und Behauptung vertauscht. Die Umkehrung ist ein eigener Satz und muss eigens begründet werden; bei vielen Sätzen ist sie sogar falsch.</p>
<p><strong>Umkehrung des Satzes des Pythagoras.</strong> Voraussetzung: In einem Dreieck ABC gilt a² + b² = c². Behauptung: Das Dreieck hat bei C einen rechten Winkel. Diese Umkehrung ist wahr.</p>
<p>Zum Prüfen vergleichst du die Summe der Quadrate der beiden kürzeren Seiten mit dem Quadrat der längsten Seite. Ist die Summe größer, ist der Winkel gegenüber der längsten Seite spitz; ist sie kleiner, ist er stumpf.</p>
<div class="example"><strong>Beispiele:</strong> 5 cm, 12 cm, 13 cm: 25 + 144 = 169 = 13², also rechtwinklig, der rechte Winkel liegt der 13-cm-Seite gegenüber.<br>4 cm, 5 cm, 6 cm: 16 + 25 = 41 &gt; 36, also nicht rechtwinklig, der größte Winkel ist spitz.</div>
<div class="merke"><strong>Merke:</strong> Satz: rechter Winkel ⇒ a² + b² = c². Umkehrung: a² + b² = c² ⇒ rechter Winkel gegenüber von c.</div>`,
    formulas: [
      { name: "Umkehrung", html: "a² + b² = c² ⇒ γ = 90°", quantities: "γ liegt der Seite c gegenüber" },
    ],
    quiz: Q(
      "Ein Dreieck hat die Seiten 6 cm, 8 cm und 10 cm. Was folgt mit der Umkehrung des Satzes des Pythagoras?",
      "Es ist rechtwinklig; der rechte Winkel liegt der 10-cm-Seite gegenüber.",
      "Es ist rechtwinklig; der rechte Winkel liegt zwischen 8 cm und 10 cm.",
      "Ob es rechtwinklig ist, lässt sich so nicht entscheiden.",
      "36 + 64 = 100 = 10². Also gilt die Gleichung, und der rechte Winkel liegt der längsten Seite gegenüber.",
    ),
    lab: labConverse,
    exercises: [exConverseCheck, exConverseLogic],
    celebrationMessage: "Du unterscheidest Satz und Umkehrung und prüfst Dreiecke auf rechte Winkel.",
  },
  {
    id: "py-3-berechnen",
    section: "6",
    title: "Seiten im rechtwinkligen Dreieck berechnen",
    subtitle: "Hypotenuse, Kathete, Diagonalen und Höhen",
    whyItMatters: "Viele Strecken in Figuren sind Seiten verborgener rechtwinkliger Dreiecke. Wer sie findet, kann sie berechnen.",
    explanationHtml: `<p>Kennt man zwei Seiten eines rechtwinkligen Dreiecks, berechnet man die dritte:</p>
<ul><li>Hypotenuse: c = ${R("a² + b²")}</li><li>Kathete: a = ${R("c² − b²")}</li></ul>
<p>In vielen Figuren findest du rechtwinklige Dreiecke, wenn du eine <strong>Diagonale</strong> oder eine <strong>Höhe</strong> einzeichnest:</p>
<ul><li>Diagonale im Quadrat mit Seite s: d = ${R("s² + s²")} = s${R(2)}</li><li>Höhe im gleichseitigen Dreieck mit Seite s: h = ${R("s² − (s/2)²")} = ${"s/2"} · ${R(3)}</li></ul>
<div class="example"><strong>Beispiele:</strong> a = 6 cm, b = 8 cm ⇒ c = ${R(100)} = 10 cm.<br>c = 13 cm, a = 5 cm ⇒ b = ${R("169 − 25")} = ${R(144)} = 12 cm.<br>Gleichseitiges Dreieck mit s = 6 cm: h = ${R("36 − 9")} = ${R(27)} = 3${R(3)} ≈ 5,20 cm.</div>
<div class="merke"><strong>Merke:</strong> Erst die Hypotenuse bestimmen. Für die Hypotenuse wird addiert, für eine Kathete subtrahiert. Wurzel erst am Schluss ziehen.</div>`,
    formulas: [
      { name: "Hypotenuse", html: `c = ${R("a² + b²")}`, quantities: "a, b Katheten" },
      { name: "Kathete", html: `a = ${R("c² − b²")}`, quantities: "c Hypotenuse" },
      { name: "Höhe im gleichseitigen Dreieck", html: `h = ${"s/2"} · ${R(3)}`, quantities: "s Seitenlänge" },
    ],
    quiz: Q(
      "Die Hypotenuse ist 10 cm, eine Kathete 6 cm lang. Wie lang ist die andere Kathete?",
      "8 cm",
      "4 cm",
      "etwa 11,66 cm",
      "b = √(100 − 36) = √64 = 8 cm. Mit 10 − 6 rechnet man nicht mit Quadraten, und √(100 + 36) behandelt 10 cm fälschlich als Kathete.",
    ),
    lab: labTriangle,
    exercises: [exSide, exFigure],
    celebrationMessage: "Du berechnest Seiten, Diagonalen und Höhen mit dem Satz des Pythagoras.",
  },
  {
    id: "py-4-anwenden",
    section: "6",
    title: "Pythagoras in Anwendungen",
    subtitle: "Leitern, Abkürzungen, Raumdiagonalen und Abstände im Koordinatensystem",
    whyItMatters: "Schon in Babylonien, Indien und China kannte man den Zusammenhang lange vor Pythagoras. Heute nutzen ihn Bau, Navigation und Computergrafik.",
    explanationHtml: `<p>In Sachaufgaben suchst du zuerst das rechtwinklige Dreieck und zeichnest eine Skizze: Welche Strecke ist die Hypotenuse, welche Strecken sind bekannt?</p>
<ul><li><strong>Leiter an der Wand:</strong> Die Leiter ist die Hypotenuse, Wand und Boden bilden den rechten Winkel.</li><li><strong>Raumdiagonale eines Quaders</strong> (Kanten a, b, c): erst die Diagonale der Grundfläche e = ${R("a² + b²")}, dann d = ${R("e² + c²")} = ${R("a² + b² + c²")}.</li><li><strong>Abstand zweier Punkte</strong> P(x₁ | y₁), Q(x₂ | y₂): d = ${R("(x₂ − x₁)² + (y₂ − y₁)²")}.</li></ul>
<div class="example"><strong>Beispiele:</strong> Eine 5 m lange Leiter steht 1,4 m vor der Wand: h = ${R("25 − 1,96")} = ${R("23,04")} = 4,8 m.<br>Quader 3 cm × 4 cm × 12 cm: e = 5 cm, d = ${R("25 + 144")} = 13 cm.<br>P(1 | 2), Q(4 | 6): d = ${R("3² + 4²")} = 5.</div>
<div class="merke"><strong>Merke:</strong> Skizze, rechten Winkel markieren, Hypotenuse bestimmen, rechnen, Ergebnis im Sachzusammenhang prüfen. Im Raum hilft ein Zwischenschritt in einer Ebene.</div>`,
    formulas: [
      { name: "Raumdiagonale im Quader", html: `d = ${R("a² + b² + c²")}`, quantities: "a, b, c Kantenlängen" },
      { name: "Abstand zweier Punkte", html: `d = ${R("(x₂ − x₁)² + (y₂ − y₁)²")}`, quantities: "P(x₁ | y₁), Q(x₂ | y₂)" },
    ],
    quiz: Q(
      "Wie lang ist die Raumdiagonale eines Würfels mit 1 m Kantenlänge?",
      "√3 m, etwa 1,73 m",
      "√2 m, etwa 1,41 m",
      "3 m",
      "d = √(1² + 1² + 1²) = √3. √2 ist nur die Diagonale einer Seitenfläche.",
    ),
    lab: labDistance,
    exercises: [exApplication, exDistance],
    celebrationMessage: "Du löst vielfältige Anwendungsaufgaben mit dem Satz des Pythagoras.",
  },
];
