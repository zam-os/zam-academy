import { fmt, frac, MINUS, sqrtHtml } from "../exercises/format";
import type { ExerciseGenerator, LabDefinition } from "../model/types";
import { Q, task } from "./builders";
import { choiceField, numberField } from "./helpers";
import { range } from "./lab-params";
import type { LessonDraft } from "./make";
import {
  acosD,
  anglesWithCos,
  anglesWithSin,
  asinD,
  atanD,
  cosD,
  cosineAngle,
  cosineSide,
  sinD,
  sineSide,
  tanD,
} from "./math";

const R = sqrtHtml;
const EPS = 1e-9;
const TOWER = 35;

export function sightHeight(v: Record<string, number>): number {
  return v.e + v.d * tanD(v.alpha);
}

// ─── Labore LB 7.1 ──────────────────────────────────────────────────────────

export const labRatioAngle: LabDefinition = {
  kind: "ratio-angle",
  title: "Labor: Ein Seitenverhältnis legt den Winkel fest",
  intro:
    "Ziehe die Ecken des rechtwinkligen Dreiecks. Solange das Verhältnis Gegenkathete : Ankathete gleich bleibt, bleibt auch der Winkel α gleich, egal wie groß das Dreieck ist.",
  params: [
    range("b", "Ankathete von α", 2, 10, 6, 1, "cm"),
    range("a", "Gegenkathete von α", 1, 8, 2, 1, "cm"),
  ],
  readouts: [
    { key: "q", label: "Gegenkathete : Ankathete", digits: 3, compute: (v) => v.a / v.b },
    { key: "alpha", label: "Winkel α", unit: "°", digits: 2, emphasis: true, compute: (v) => atanD(v.a / v.b) },
  ],
  goals: [
    { id: "fuenfundvierzig", text: "Erzeuge den Winkel α = 45°.", check: (v) => v.a === v.b },
    { id: "gleich", text: "Erzeuge mit der Ankathete 8 cm denselben Winkel wie bei Ankathete 4 cm und Gegenkathete 3 cm.", check: (v) => v.b === 8 && v.a === 6 },
    { id: "dreissig", text: "Erzeuge einen Winkel zwischen 30° und 31°.", check: (v) => atanD(v.a / v.b) >= 30 && atanD(v.a / v.b) < 31 },
  ],
};

export const labSinCosTan: LabDefinition = {
  kind: "sin-cos-tan",
  title: "Labor: Sinus, Kosinus und Tangens",
  intro:
    "Ziehe die Ecke B. Das Labor zeigt Gegenkathete, Ankathete und Hypotenuse zum Winkel α und ihre Verhältnisse sin α, cos α und tan α.",
  params: [
    range("alpha", "Winkel α", 5, 85, 40, 5, "°"),
    range("c", "Hypotenuse c", 2, 10, 5, 1, "cm"),
  ],
  readouts: [
    { key: "sin", label: "sin α = GK : H", digits: 4, emphasis: true, compute: (v) => sinD(v.alpha) },
    { key: "cos", label: "cos α = AK : H", digits: 4, compute: (v) => cosD(v.alpha) },
    { key: "tan", label: "tan α = GK : AK", digits: 4, compute: (v) => tanD(v.alpha) },
  ],
  goals: [
    { id: "sinhalb", text: "Erzeuge sin α = 0,5.", check: (v) => v.alpha === 30 },
    { id: "taneins", text: "Erzeuge tan α = 1: Gegenkathete und Ankathete sind gleich lang.", check: (v) => v.alpha === 45 },
    { id: "ankathete4", text: "Mache die Ankathete genau 4 cm lang bei α = 60°.", check: (v) => v.alpha === 60 && Math.abs(v.c * cosD(60) - 4) < 1e-9 },
  ],
};

export const labIdentities: LabDefinition = {
  kind: "trig-identities",
  title: "Labor: sin² + cos² = 1",
  intro:
    "Im Dreieck mit Hypotenuse 1 ist die Gegenkathete sin α und die Ankathete cos α. Ziehe den Punkt auf dem Viertelkreis: Die Quadrate ergänzen sich immer zu 1, und der andere spitze Winkel ist 90° − α.",
  params: [range("alpha", "Winkel α", 5, 85, 30, 5, "°")],
  readouts: [
    { key: "s2c2", label: "(sin α)² + (cos α)²", digits: 4, compute: (v) => sinD(v.alpha) ** 2 + cosD(v.alpha) ** 2 },
    { key: "tan", label: "tan α = sin α : cos α", digits: 4, emphasis: true, compute: (v) => sinD(v.alpha) / cosD(v.alpha) },
    { key: "beta", label: "90° − α", unit: "°", digits: 0, compute: (v) => 90 - v.alpha },
  ],
  goals: [
    { id: "gleich", text: "Finde den Winkel, bei dem sin α = cos α gilt.", check: (v) => v.alpha === 45 },
    { id: "tan2", text: "Erzeuge tan α > 2.", check: (v) => tanD(v.alpha) > 2 },
    { id: "cos20", text: "Stelle α so ein, dass sin α = cos 20° gilt.", check: (v) => v.alpha === 70 },
  ],
};

export const labElevation: LabDefinition = {
  kind: "elevation-angle",
  title: "Labor: Höhe eines Turms anpeilen",
  intro:
    "Der Turm ist 35 m hoch. Ziehe deinen Standort und den Peilpunkt, bis die Peillinie die Turmspitze trifft (Abweichung unter 0,5 m). Dann gilt h = Augenhöhe + d · tan α.",
  params: [
    range("d", "Entfernung d", 10, 100, 50, 0.5, "m"),
    range("alpha", "Höhenwinkel α", 5, 60, 20, 0.5, "°"),
    range("e", "Augenhöhe", 0, 2, 1.5, 0.5, "m"),
  ],
  readouts: [
    { key: "h", label: "Peilhöhe am Turm", unit: "m", digits: 2, emphasis: true, compute: sightHeight },
    { key: "diff", label: "Abweichung zur Spitze", unit: "m", digits: 2, compute: (v) => sightHeight(v) - TOWER },
  ],
  goals: [
    { id: "fuenfzig", text: "Peile die Turmspitze aus 50 m Entfernung an.", check: (v) => v.d === 50 && Math.abs(sightHeight(v) - TOWER) < 0.5 },
    { id: "fuenfundvierzig", text: "Peile die Spitze unter einem Höhenwinkel von 45° an.", check: (v) => v.alpha === 45 && Math.abs(sightHeight(v) - TOWER) < 0.5 },
    { id: "hundert", text: "Peile die Spitze aus 100 m Entfernung an.", check: (v) => v.d === 100 && Math.abs(sightHeight(v) - TOWER) < 0.5 },
  ],
};

// ─── Labore LB 7.2 ──────────────────────────────────────────────────────────

export const labUnitCircle: LabDefinition = {
  kind: "unit-circle",
  title: "Labor: Der Einheitskreis",
  intro:
    "Ziehe den Punkt P auf dem Einheitskreis. Seine Koordinaten sind P(cos α | sin α). Beobachte die Vorzeichen in den vier Quadranten und den zweiten Winkel mit demselben Sinuswert.",
  params: [range("alpha", "Winkel α", 0, 355, 40, 5, "°")],
  readouts: [
    { key: "cos", label: "cos α", digits: 4, compute: (v) => cosD(v.alpha) },
    { key: "sin", label: "sin α", digits: 4, emphasis: true, compute: (v) => sinD(v.alpha) },
    { key: "twin", label: "gleicher Sinus bei", unit: "°", digits: 0, compute: (v) => ((180 - v.alpha) % 360 + 360) % 360 },
  ],
  goals: [
    { id: "zweiter", text: "Finde einen Winkel im zweiten Quadranten mit sin α = 0,5.", check: (v) => v.alpha === 150 },
    { id: "beidenegativ", text: "Stelle einen Winkel ein, bei dem sin α und cos α beide negativ und gleich groß sind.", check: (v) => v.alpha === 225 },
    { id: "minus60", text: "Der Taschenrechner gibt als Lösung von cos α = 0,5 mit sin α < 0 den Winkel −60° aus. Stelle den passenden Winkel zwischen 0° und 360° ein.", check: (v) => v.alpha === 300 },
  ],
};

export const labSineLaw: LabDefinition = {
  kind: "sine-law",
  title: "Labor: Der Sinussatz",
  intro:
    "Ziehe die Spitze C und verändere die Grundseite c. Die drei Quotienten Seite : Sinus des Gegenwinkels sind in jedem Dreieck gleich groß. Die gestrichelte Höhe h auf c ist der Schlüssel des Beweises.",
  params: [
    range("alpha", "Winkel α", 20, 100, 50, 5, "°"),
    range("beta", "Winkel β", 20, 100, 60, 5, "°"),
    range("c", "Seite c", 4, 10, 6, 1, "cm"),
  ],
  readouts: [
    { key: "q", label: "c : sin γ", digits: 3, emphasis: true, compute: (v) => (sineValid(v) ? v.c / sinD(180 - v.alpha - v.beta) : 0) },
    { key: "a", label: "Seite a", unit: "cm", digits: 3, compute: (v) => (sineValid(v) ? sineSide(v.c, 180 - v.alpha - v.beta, v.alpha) : 0) },
    { key: "b", label: "Seite b", unit: "cm", digits: 3, compute: (v) => (sineValid(v) ? sineSide(v.c, 180 - v.alpha - v.beta, v.beta) : 0) },
  ],
  goals: [
    { id: "gleich", text: "Erzeuge ein Dreieck mit a = b.", check: (v) => sineValid(v) && v.alpha === v.beta },
    { id: "zehn", text: "Erzeuge ein Dreieck, in dem jeder Quotient Seite : Sinus genau 10 ist.", check: (v) => sineValid(v) && Math.abs(v.c / sinD(180 - v.alpha - v.beta) - 10) < 1e-9 },
    { id: "stumpf", text: "Erzeuge bei c = 8 cm einen stumpfen Winkel γ.", check: (v) => sineValid(v) && v.c === 8 && 180 - v.alpha - v.beta > 90 },
  ],
};

export function sineValid(v: Record<string, number>): boolean {
  return 180 - v.alpha - v.beta >= 5 - EPS;
}

export const labCosineLaw: LabDefinition = {
  kind: "cosine-law",
  title: "Labor: Der Kosinussatz",
  intro:
    "Ziehe die Ecken B und C. Der Kosinussatz a² = b² + c² − 2bc · cos α ergänzt den Satz des Pythagoras um einen Korrekturterm, der bei α = 90° verschwindet.",
  params: [
    range("b", "Seite b", 2, 8, 4, 1, "cm"),
    range("c", "Seite c", 2, 8, 6, 1, "cm"),
    range("alpha", "Winkel α", 10, 170, 45, 5, "°"),
  ],
  readouts: [
    { key: "a", label: "Seite a", unit: "cm", digits: 3, emphasis: true, compute: (v) => cosineSide(v.b, v.c, v.alpha) },
    { key: "corr", label: "Korrekturterm −2bc · cos α", digits: 3, compute: (v) => -2 * v.b * v.c * cosD(v.alpha) },
  ],
  goals: [
    { id: "recht", text: "Lass den Korrekturterm verschwinden.", check: (v) => v.alpha === 90 },
    { id: "sieben", text: "Erzeuge mit α = 60° die Seite a = 7 cm.", check: (v) => v.alpha === 60 && Math.abs(cosineSide(v.b, v.c, v.alpha) - 7) < 1e-9 },
    { id: "positiv", text: "Mache den Korrekturterm positiv: a² wird größer als b² + c².", check: (v) => -2 * v.b * v.c * cosD(v.alpha) > 1e-9 },
  ],
};

// ─── Aufgaben LB 7.1 ────────────────────────────────────────────────────────

const exRatio: ExerciseGenerator = {
  id: "tr-verhaeltnis",
  make(rng, level) {
    if (level === 1) {
      const a = rng.int(2, 6);
      const b = rng.int(3, 9);
      const k = rng.pick([1.5, 2, 2.5, 3]);
      return task(
        1,
        `Zwei rechtwinklige Dreiecke haben denselben spitzen Winkel α. Im ersten ist die Gegenkathete ${a} cm und die Ankathete ${b} cm lang, im zweiten ist die Ankathete ${fmt(b * k, 1)} cm lang. Wie lang ist dort die Gegenkathete?`,
        "",
        [numberField("Gegenkathete", a * k, "cm", 2, { slips: [{ value: a + b * k - b, hint: "Gleiche Winkel bedeuten gleiche Verhältnisse, nicht gleiche Differenzen." }] })],
        "Gleicher Winkel ⇒ ähnliche Dreiecke ⇒ gleiche Seitenverhältnisse.",
        `GK : AK = ${a} : ${b} muss auch im zweiten Dreieck gelten.`,
        `GK = ${fmt(b * k, 1)} · ${a} : ${b} = <strong>${fmt(a * k, 2)} cm</strong>.`,
        { a, b, k },
      );
    }
    const h1 = rng.pick([0.5, 0.8, 1, 1.2]);
    const l1 = rng.pick([4, 5, 6, 8]);
    const h2 = rng.pick([0.6, 0.9, 1.5, 2]);
    const l2 = rng.pick([5, 6, 9, 12]);
    const q1 = h1 / l1;
    const q2 = h2 / l2;
    const steeper = q1 > q2 ? 0 : 1;
    if (Math.abs(q1 - q2) < 0.005) return exRatio.make(rng, 2);
    return task(
      2,
      "",
      `Rampe A steigt um ${fmt(h1, 1)} m auf ${l1} m waagrechter Länge, Rampe B um ${fmt(h2, 1)} m auf ${l2} m. Welche Rampe hat den größeren Steigungswinkel? Berechne beide Verhältnisse Höhe : Länge.`,
      [
        numberField("Verhältnis A", q1, "", 3),
        numberField("Verhältnis B", q2, "", 3),
        choiceField("steiler ist", steeper === 0 ? ["Rampe A", "Rampe B"] : ["Rampe B", "Rampe A"], 0),
      ],
      "",
      "Je größer Gegenkathete : Ankathete, desto größer der Winkel; das Verhältnis legt den Winkel fest.",
      `A: ${fmt(q1, 3)}, B: ${fmt(q2, 3)}: <strong>Rampe ${steeper === 0 ? "A" : "B"}</strong> ist steiler.`,
      { h1, l1, h2, l2 },
    );
  },
};

const exSimilarRight: ExerciseGenerator = {
  id: "tr-aehnlich-rechtwinklig",
  make(rng, level) {
    if (level === 1) {
      const alpha = rng.int(20, 70);
      return task(
        1,
        `Zwei rechtwinklige Dreiecke haben beide einen Winkel von ${alpha}°. Warum sind sie ähnlich? Gib den dritten Winkel an.`,
        "",
        [
          choiceField("Begründung", ["Sie stimmen im rechten Winkel und in α überein, also in allen drei Winkeln.", "Alle rechtwinkligen Dreiecke sind ähnlich.", "Sie haben gleich lange Hypotenusen."], 0),
          numberField("dritter Winkel", 90 - alpha, "°", 0),
        ],
        "Zwei gleiche Winkel genügen für Ähnlichkeit; die Winkelsumme ist 180°.",
        `180° − 90° − ${alpha}° = ${90 - alpha}°.`,
        `Beide haben 90°, ${alpha}° und <strong>${90 - alpha}°</strong>; sie sind ähnlich, also legen die Winkel alle Seitenverhältnisse fest.`,
        { alpha },
      );
    }
    const [p, q] = rng.pick([[3, 4], [5, 12], [8, 15], [1, 2]]);
    const k = rng.pick([1.5, 2, 2.5]);
    const similar = rng.int(0, 1) === 1;
    const q2 = similar ? q * k : q * k + 1;
    return task(
      2,
      "",
      `Ein rechtwinkliges Dreieck hat die Katheten ${p} cm und ${q} cm, ein zweites die Katheten ${fmt(p * k, 1)} cm und ${fmt(q2, 1)} cm. Haben beide dieselben Winkel? Vergleiche die Verhältnisse kurze : lange Kathete.`,
      [
        numberField("Verhältnis im zweiten Dreieck", (p * k) / q2, "", 3),
        choiceField("gleiche Winkel?", similar ? ["ja", "nein"] : ["nein", "ja"], 0),
      ],
      "",
      `Erstes Dreieck: ${p} : ${q} = ${fmt(p / q, 3)}; zweites: ${fmt(p * k, 1)} : ${fmt(q2, 1)} = ${fmt((p * k) / q2, 3)}.`,
      `${similar ? "Gleiches" : "Verschiedenes"} Verhältnis: <strong>${similar ? "gleiche Winkel" : "verschiedene Winkel"}</strong>.`,
      { p, q, k, similar: similar ? 1 : 0 },
    );
  },
};

const exSide: ExerciseGenerator = {
  id: "tr-seite",
  make(rng, level) {
    const alpha = rng.int(15, 75);
    if (level === 1) {
      const c = rng.int(4, 15);
      const opp = rng.int(0, 1) === 0;
      const value = opp ? c * sinD(alpha) : c * cosD(alpha);
      return task(
        1,
        `In einem rechtwinkligen Dreieck ist die Hypotenuse ${c} cm lang und α = ${alpha}°. Berechne die ${opp ? "Gegenkathete" : "Ankathete"} von α.`,
        "",
        [numberField(opp ? "Gegenkathete" : "Ankathete", value, "cm", 2, { slips: [{ value: opp ? c * cosD(alpha) : c * sinD(alpha), hint: opp ? "Sinus gehört zur Gegenkathete, Kosinus zur Ankathete." : "Kosinus gehört zur Ankathete, Sinus zur Gegenkathete." }] })],
        opp ? "sin α = Gegenkathete : Hypotenuse" : "cos α = Ankathete : Hypotenuse",
        `${opp ? "GK" : "AK"} = ${c} cm · ${opp ? "sin" : "cos"} ${alpha}° = ${c} cm · ${fmt(opp ? sinD(alpha) : cosD(alpha), 4)}.`,
        `${opp ? "GK" : "AK"} ≈ <strong>${fmt(value, 2)} cm</strong>.`,
        { alpha, c },
      );
    }
    const ak = rng.int(3, 12);
    return task(
      2,
      "",
      `Von einem rechtwinkligen Dreieck kennt man α = ${alpha}° und die Ankathete von α mit ${ak} cm. Berechne die Gegenkathete und die Hypotenuse.`,
      [
        numberField("Gegenkathete", ak * tanD(alpha), "cm", 2, { slips: [{ value: ak / tanD(alpha), hint: "tan α = GK : AK, also GK = AK · tan α." }] }),
        numberField("Hypotenuse", ak / cosD(alpha), "cm", 2, { slips: [{ value: ak * cosD(alpha), hint: "cos α = AK : H, also H = AK : cos α." }] }),
      ],
      "",
      `GK = ${ak} · tan ${alpha}°; H = ${ak} : cos ${alpha}°.`,
      `GK ≈ <strong>${fmt(ak * tanD(alpha), 2)} cm</strong>, H ≈ <strong>${fmt(ak / cosD(alpha), 2)} cm</strong>.`,
      { alpha, ak },
    );
  },
};

const exAngle: ExerciseGenerator = {
  id: "tr-winkel",
  make(rng, level) {
    if (level === 1) {
      const kind = rng.int(0, 2);
      const x = rng.int(2, 9);
      const y = x + rng.int(1, 6);
      const value = kind === 0 ? asinD(x / y) : kind === 1 ? acosD(x / y) : atanD(x / y);
      const names = [
        [`Gegenkathete ${x} cm, Hypotenuse ${y} cm`, "sin"],
        [`Ankathete ${x} cm, Hypotenuse ${y} cm`, "cos"],
        [`Gegenkathete ${x} cm, Ankathete ${y} cm`, "tan"],
      ];
      return task(
        1,
        `Im rechtwinkligen Dreieck sind zum Winkel α gegeben: ${names[kind][0]}. Berechne α.`,
        "",
        [numberField("α =", value, "°", 2)],
        `${names[kind][1]} α = ${frac(x, y)}; mit der Umkehrtaste ${names[kind][1]}⁻¹ erhältst du α.`,
        `${names[kind][1]} α = ${fmt(x / y, 4)}.`,
        `α = ${names[kind][1]}⁻¹(${fmt(x / y, 4)}) ≈ <strong>${fmt(value, 2)}°</strong>.`,
        { kind, x, y },
      );
    }
    const p = rng.pick([6, 8, 10, 12, 15, 18, 25]);
    return task(
      2,
      "",
      `Ein Verkehrsschild zeigt ${p} % Steigung: Auf 100 m waagrechter Strecke steigt die Straße um ${p} m. Wie groß ist der Steigungswinkel?`,
      [numberField("Steigungswinkel", atanD(p / 100), "°", 2, { slips: [{ value: asinD(p / 100), hint: "Die 100 m sind die waagrechte Strecke, also die Ankathete: tan α = Höhe : waagrechte Strecke." }] })],
      "",
      `tan α = ${p} : 100 = ${fmt(p / 100, 2)}.`,
      `α = tan⁻¹(${fmt(p / 100, 2)}) ≈ <strong>${fmt(atanD(p / 100), 2)}°</strong>.`,
      { p },
    );
  },
};

const exIdentity: ExerciseGenerator = {
  id: "tr-pythagoras-trig",
  make(rng, level) {
    const [s, c] = rng.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28], [0.5, Math.sqrt(0.75)], [0.3, Math.sqrt(0.91)]]);
    if (level === 1) {
      return task(
        1,
        `Für einen spitzen Winkel α gilt sin α = ${fmt(s, 2)}. Berechne cos α und tan α ohne den Winkel zu bestimmen.`,
        "",
        [
          numberField("cos α =", c, "", 3, { slips: [{ value: 1 - s, hint: "Nicht sin + cos = 1, sondern (sin α)² + (cos α)² = 1." }] }),
          numberField("tan α =", s / c, "", 3, { slips: [{ value: c / s, hint: "tan α = sin α : cos α." }] }),
        ],
        "(sin α)² + (cos α)² = 1 und tan α = sin α : cos α",
        `cos α = ${R(`1 − ${fmt(s, 2)}²`)} = ${R(fmt(1 - s * s, 4))}.`,
        `cos α ≈ <strong>${fmt(c, 3)}</strong>, tan α ≈ <strong>${fmt(s / c, 3)}</strong>.`,
        { s },
      );
    }
    return task(
      2,
      "",
      `Lea behauptet: „Für einen spitzen Winkel mit cos α = ${fmt(c, 3)} ist sin α = ${fmt(1 - c, 3)}.“ Berechne den richtigen Wert von sin α und tan α.`,
      [
        numberField("sin α =", s, "", 3, { slips: [{ value: 1 - c, hint: "Lea hat sin α + cos α = 1 angenommen; es gilt aber (sin α)² + (cos α)² = 1." }] }),
        numberField("tan α =", s / c, "", 3),
      ],
      "",
      `sin α = ${R(`1 − ${fmt(c, 3)}²`)}; Lea hat den Zusammenhang mit den Quadraten übersehen.`,
      `sin α ≈ <strong>${fmt(s, 3)}</strong>, tan α ≈ <strong>${fmt(s / c, 3)}</strong>.`,
      { c },
    );
  },
};

const exComplement: ExerciseGenerator = {
  id: "tr-komplement",
  make(rng, level) {
    const alpha = rng.int(10, 80);
    if (level === 1) {
      const sinFirst = rng.int(0, 1) === 0;
      return task(
        1,
        `Ergänze ohne Taschenrechner: ${sinFirst ? "sin" : "cos"} ${alpha}° = ${sinFirst ? "cos" : "sin"} ?`,
        "",
        [numberField("Winkel", 90 - alpha, "°", 0, { slips: [{ value: 180 - alpha, hint: "Im rechtwinkligen Dreieck ergänzen sich die spitzen Winkel zu 90°." }] })],
        "sin α = cos (90° − α) und cos α = sin (90° − α)",
        `Die Gegenkathete von ${alpha}° ist die Ankathete von ${90 - alpha}°.`,
        `${sinFirst ? "sin" : "cos"} ${alpha}° = ${sinFirst ? "cos" : "sin"} <strong>${90 - alpha}°</strong>.`,
        { alpha },
      );
    }
    const s = sinD(alpha);
    return task(
      2,
      "",
      `Im Dreieck ABC mit dem rechten Winkel bei C gilt sin α = ${fmt(s, 4)}. Gib cos β an und berechne β.`,
      [
        numberField("cos β =", s, "", 4),
        numberField("β =", 90 - alpha, "°", 1, { slips: [{ value: alpha, hint: "Das ist α; β ergänzt α zu 90°." }] }),
      ],
      "",
      `β = 90° − α, und die Gegenkathete von α ist die Ankathete von β: cos β = sin α.`,
      `cos β = <strong>${fmt(s, 4)}</strong>; α = sin⁻¹(${fmt(s, 4)}) ≈ ${alpha}°, also β ≈ <strong>${90 - alpha}°</strong>.`,
      { alpha },
    );
  },
};

const exHeight: ExerciseGenerator = {
  id: "tr-hoehe",
  make(rng, level) {
    if (level === 1) {
      const d = rng.int(2, 12) * 10;
      const alpha = rng.int(15, 50);
      return task(
        1,
        `Von einem Punkt am Boden, ${d} m vom Fuß eines Turms entfernt, sieht man die Spitze unter dem Höhenwinkel ${alpha}°. Wie hoch ist der Turm? (Augenhöhe vernachlässigen.)`,
        "",
        [numberField("Höhe", d * tanD(alpha), "m", 1, { slips: [{ value: d * sinD(alpha), hint: "Die Entfernung ist die Ankathete, die Höhe die Gegenkathete: tan α." }] })],
        "tan α = Höhe : Entfernung",
        `h = ${d} m · tan ${alpha}° = ${d} m · ${fmt(tanD(alpha), 4)}.`,
        `h ≈ <strong>${fmt(d * tanD(alpha), 1)} m</strong>.`,
        { d, alpha },
      );
    }
    const L = rng.pick([40, 50, 60, 80]);
    const alpha = rng.int(25, 65);
    const e = rng.pick([1, 1.2, 1.5]);
    return task(
      2,
      "",
      `Ein Drachen hängt an einer ${L} m langen, straff gespannten Schnur, die mit dem Erdboden den Winkel ${alpha}° einschließt. Die Hand hält die Schnur ${fmt(e, 1)} m über dem Boden. Wie hoch fliegt der Drachen? Zeichne eine waagrechte Hilfslinie in Handhöhe.`,
      [numberField("Höhe", e + L * sinD(alpha), "m", 1, { slips: [{ value: L * sinD(alpha), hint: "Die Handhöhe kommt noch dazu." }, { value: e + L * tanD(alpha), hint: "Die Schnur ist die Hypotenuse: Höhe über der Hand = L · sin α." }] })],
      "",
      `Über der Hilfslinie: ${L} m · sin ${alpha}° ≈ ${fmt(L * sinD(alpha), 2)} m.`,
      `Höhe ≈ ${fmt(L * sinD(alpha), 2)} m + ${fmt(e, 1)} m ≈ <strong>${fmt(e + L * sinD(alpha), 1)} m</strong>.`,
      { L, alpha, e },
    );
  },
};

const exRoof: ExerciseGenerator = {
  id: "tr-dach",
  make(rng, level) {
    if (level === 1) {
      const l = rng.int(3, 12);
      const alpha = rng.int(10, 45);
      return task(
        1,
        `Eine ${l} m lange Rampe ist um ${alpha}° gegen die Waagrechte geneigt. Welche Höhe überwindet sie, und wie lang ist sie waagrecht gemessen?`,
        "",
        [numberField("Höhe", l * sinD(alpha), "m", 2), numberField("waagrechte Länge", l * cosD(alpha), "m", 2)],
        "Die Rampe ist die Hypotenuse: Höhe = l · sin α, waagrecht = l · cos α.",
        `h = ${l} · sin ${alpha}°, w = ${l} · cos ${alpha}°.`,
        `h ≈ <strong>${fmt(l * sinD(alpha), 2)} m</strong>, w ≈ <strong>${fmt(l * cosD(alpha), 2)} m</strong>.`,
        { l, alpha },
      );
    }
    const w = rng.pick([8, 9, 10, 11, 12]);
    const alpha = rng.int(25, 50);
    return task(
      2,
      "",
      `Ein Satteldach ist am Giebel ${w} m breit und auf beiden Seiten um ${alpha}° geneigt. Zeichne die Höhe des Giebeldreiecks als Hilfslinie ein. Wie hoch ist das Dach, und wie lang sind die Dachsparren?`,
      [
        numberField("Dachhöhe", (w / 2) * tanD(alpha), "m", 2, { slips: [{ value: w * tanD(alpha), hint: "Die Hilfslinie halbiert die Giebelbreite: Rechne mit w/2." }] }),
        numberField("Sparrenlänge", w / 2 / cosD(alpha), "m", 2),
      ],
      "",
      `Die Höhe teilt das Giebeldreieck in zwei rechtwinklige Dreiecke mit der Ankathete ${fmt(w / 2, 1)} m.`,
      `Höhe ${fmt(w / 2, 1)} · tan ${alpha}° ≈ <strong>${fmt((w / 2) * tanD(alpha), 2)} m</strong>, Sparren ${fmt(w / 2, 1)} : cos ${alpha}° ≈ <strong>${fmt(w / 2 / cosD(alpha), 2)} m</strong>.`,
      { w, alpha },
    );
  },
};

// ─── Aufgaben LB 7.2 ────────────────────────────────────────────────────────

const quadrant = (a: number) => (a < 90 ? 1 : a < 180 ? 2 : a < 270 ? 3 : 4);

const exSigns: ExerciseGenerator = {
  id: "sk-vorzeichen",
  make(rng, level) {
    if (level === 1) {
      let alpha = rng.int(1, 71) * 5;
      if (alpha % 90 === 0) alpha += 5;
      const q = quadrant(alpha);
      const signs = ["sin > 0, cos > 0", "sin > 0, cos < 0", "sin < 0, cos < 0", "sin < 0, cos > 0"];
      return task(
        1,
        `Bestimme am Einheitskreis die Vorzeichen von sin ${alpha}° und cos ${alpha}° und berechne sin ${alpha}°.`,
        "",
        [
          choiceField("Vorzeichen", [signs[q - 1], ...signs.filter((_, i) => i !== q - 1)], 0),
          numberField(`sin ${alpha}° =`, sinD(alpha), "", 3, { slips: [{ value: -sinD(alpha), hint: "Prüfe das Vorzeichen: Liegt P oberhalb der x-Achse, ist sin α positiv." }] }),
        ],
        "P(cos α | sin α): Die x-Koordinate ist der Kosinus, die y-Koordinate der Sinus.",
        `${alpha}° liegt im ${q}. Quadranten.`,
        `<strong>${signs[q - 1]}</strong>, sin ${alpha}° ≈ <strong>${fmt(sinD(alpha), 3)}</strong>.`,
        { alpha },
      );
    }
    const base = rng.pick([20, 30, 40, 50, 60, 70]);
    const kind = rng.int(0, 2);
    const angle = kind === 0 ? 180 - base : kind === 1 ? 180 + base : 360 - base;
    const value = sinD(angle);
    const rule = ["sin (180° − α) = sin α", "sin (180° + α) = −sin α", "sin (360° − α) = −sin α"][kind];
    return task(
      2,
      "",
      `Es gilt sin ${base}° ≈ ${fmt(sinD(base), 4)}. Bestimme sin ${angle}° mit einer Symmetrie am Einheitskreis, ohne den Taschenrechner für ${angle}° zu benutzen.`,
      [
        choiceField("Symmetrie", [rule, ...["sin (180° − α) = sin α", "sin (180° + α) = −sin α", "sin (360° − α) = −sin α"].filter((r) => r !== rule), "sin (90° + α) = sin α"].slice(0, 3), 0),
        numberField(`sin ${angle}° =`, value, "", 4, { slips: [{ value: -value, hint: "Prüfe, ob P oberhalb oder unterhalb der x-Achse liegt." }] }),
      ],
      "",
      `${angle}° = ${kind === 0 ? `180° − ${base}°` : kind === 1 ? `180° + ${base}°` : `360° − ${base}°`}: ${rule}.`,
      `sin ${angle}° = ${kind === 0 ? "" : MINUS}sin ${base}° ≈ <strong>${fmt(value, 4)}</strong>.`,
      { base, kind },
    );
  },
};

const exAngles: ExerciseGenerator = {
  id: "sk-winkel-bestimmen",
  make(rng, level) {
    if (level === 1) {
      const v = rng.pick([0.2, 0.35, 0.5, 0.6, 0.75, 0.9]);
      const [a1, a2] = anglesWithSin(v);
      return task(
        1,
        `Bestimme alle Winkel α zwischen 0° und 360° mit sin α = ${fmt(v, 2)}.`,
        "",
        [numberField("α₁ =", a1, "°", 1), numberField("α₂ =", a2, "°", 1, { slips: [{ value: 360 - a1, hint: "Gleicher Sinus liegt symmetrisch zur y-Achse: α₂ = 180° − α₁." }] })],
        "Der Taschenrechner liefert α₁ = sin⁻¹(v); der zweite Winkel ist α₂ = 180° − α₁.",
        `α₁ = sin⁻¹(${fmt(v, 2)}) ≈ ${fmt(a1, 1)}°.`,
        `<strong>α₁ ≈ ${fmt(a1, 1)}°</strong>, <strong>α₂ ≈ ${fmt(a2, 1)}°</strong>.`,
        { v },
        { anyOrder: [0, 1] },
      );
    }
    const useSin = rng.int(0, 1) === 0;
    const v = -rng.pick([0.2, 0.4, 0.5, 0.7, 0.85]);
    const angles = useSin ? anglesWithSin(v) : anglesWithCos(v);
    const tr = useSin ? asinD(v) : acosD(v);
    return task(
      2,
      "",
      useSin
        ? `Der Taschenrechner gibt zu sin α = ${fmt(v, 2)} den Winkel ${fmt(tr, 1)}° aus. Bestimme alle Winkel α zwischen 0° und 360° mit diesem Sinuswert.`
        : `Bestimme alle Winkel α zwischen 0° und 360° mit cos α = ${fmt(v, 2)}. Der Taschenrechner liefert ${fmt(tr, 1)}°.`,
      [numberField("α₁ =", angles[0], "°", 1), numberField("α₂ =", angles[1], "°", 1, { slips: useSin ? [{ value: tr, hint: "Der Taschenrechner liefert einen negativen Winkel; ergänze ihn um 360°." }] : [{ value: 180 - tr, hint: "Gleicher Kosinus liegt symmetrisch zur x-Achse: 360° − α." }] })],
      "",
      useSin
        ? `${fmt(tr, 1)}° entspricht ${fmt(tr + 360, 1)}°; der zweite Winkel ist 180° − (${fmt(tr, 1)}°) = ${fmt(180 - tr, 1)}°.`
        : `α₁ = ${fmt(tr, 1)}°; der zweite Winkel ist 360° − ${fmt(tr, 1)}° = ${fmt(360 - tr, 1)}°.`,
      `<strong>α₁ ≈ ${fmt(angles[0], 1)}°</strong>, <strong>α₂ ≈ ${fmt(angles[1], 1)}°</strong>.`,
      { v, useSin: useSin ? 1 : 0 },
      { anyOrder: [0, 1] },
    );
  },
};

const exSineSide: ExerciseGenerator = {
  id: "sk-sinussatz-seite",
  make(rng, level) {
    if (level === 1) {
      const c = rng.int(4, 12);
      const alpha = rng.int(6, 14) * 5;
      const beta = rng.int(6, 14) * 5;
      const gamma = 180 - alpha - beta;
      return task(
        1,
        `Im Dreieck ABC sind c = ${c} cm, α = ${alpha}° und β = ${beta}° gegeben. Berechne γ und die Seite a.`,
        "",
        [numberField("γ =", gamma, "°", 0), numberField("a =", sineSide(c, gamma, alpha), "cm", 2, { slips: [{ value: sineSide(c, alpha, gamma), hint: "Im Sinussatz steht jede Seite über dem Sinus ihres Gegenwinkels: a : sin α = c : sin γ." }] })],
        "Winkelsumme 180°, dann a : sin α = c : sin γ.",
        `γ = 180° − ${alpha}° − ${beta}° = ${gamma}°; a = ${c} · sin ${alpha}° : sin ${gamma}°.`,
        `γ = <strong>${gamma}°</strong>, a ≈ <strong>${fmt(sineSide(c, gamma, alpha), 2)} cm</strong>.`,
        { c, alpha, beta },
      );
    }
    const a = rng.int(7, 12);
    const b = rng.int(3, a - 2);
    const alpha = rng.int(8, 22) * 5;
    const beta = asinD((b * sinD(alpha)) / a);
    const gamma = 180 - alpha - beta;
    const c = sineSide(a, alpha, gamma);
    return task(
      2,
      "",
      `Ein Dreieck hat die Seiten a = ${a} cm und b = ${b} cm; der Winkel gegenüber der längeren Seite a ist α = ${alpha}°. Berechne β und die dritte Seite c.`,
      [numberField("β ≈", beta, "°", 1), numberField("c ≈", c, "cm", 2)],
      "",
      `sin β = ${b} · sin ${alpha}° : ${a} = ${fmt((b * sinD(alpha)) / a, 4)} ⇒ β ≈ ${fmt(beta, 1)}° (eindeutig, weil b < a). Dann γ ≈ ${fmt(gamma, 1)}°.`,
      `β ≈ <strong>${fmt(beta, 1)}°</strong>, c = ${a} · sin γ : sin α ≈ <strong>${fmt(c, 2)} cm</strong>.`,
      { a, b, alpha },
    );
  },
};

const exSineProof: ExerciseGenerator = {
  id: "sk-sinussatz-beweis",
  make(rng, level) {
    if (level === 1) {
      const b = rng.int(4, 10);
      const alpha = rng.int(4, 15) * 5;
      return task(
        1,
        `Im Beweis des Sinussatzes zeichnet man die Höhe h<sub>c</sub> von C auf die Seite c. Berechne h<sub>c</sub> aus b = ${b} cm und α = ${alpha}°. Welcher zweite Term für h<sub>c</sub> ergibt den Sinussatz?`,
        "",
        [
          numberField("h<sub>c</sub> =", b * sinD(alpha), "cm", 2, { slips: [{ value: b * cosD(alpha), hint: "Im Teildreieck mit dem Winkel α ist die Höhe die Gegenkathete und b die Hypotenuse." }] }),
          choiceField("zweiter Term für die Höhe", ["a · sin β", "a · cos β", "c · sin γ"], 0),
        ],
        "Die Höhe teilt das Dreieck in zwei rechtwinklige Teildreiecke.",
        `Im linken Teildreieck: h<sub>c</sub> = b · sin α = ${b} · sin ${alpha}°; im rechten: h<sub>c</sub> = a · sin β.`,
        `h<sub>c</sub> ≈ <strong>${fmt(b * sinD(alpha), 2)} cm</strong>; aus <strong>b · sin α = a · sin β</strong> folgt a : sin α = b : sin β.`,
        { b, alpha },
      );
    }
    const c = rng.pick([300, 400, 500, 600]);
    const alpha = rng.int(9, 15) * 5;
    const beta = rng.int(9, 15) * 5;
    const gamma = 180 - alpha - beta;
    const b = sineSide(c, gamma, beta);
    return task(
      2,
      "",
      `Zwei Beobachter A und B stehen ${c} m voneinander entfernt und sehen einen Heißluftballon C. Die Winkel zwischen der Strecke AB und den Blicklinien sind α = ${alpha}° bei A und β = ${beta}° bei B. Wie weit ist der Ballon von A entfernt?`,
      [numberField("Entfernung AC", b, "m", 0, { tolerance: 0.002, slips: [{ value: sineSide(c, gamma, alpha), hint: "AC = b liegt dem Winkel β gegenüber." }] })],
      "",
      `γ = 180° − ${alpha}° − ${beta}° = ${gamma}°; b : sin β = c : sin γ.`,
      `AC = ${c} m · sin ${beta}° : sin ${gamma}° ≈ <strong>${fmt(b, 0)} m</strong>.`,
      { c, alpha, beta },
    );
  },
};

const exCosineSide: ExerciseGenerator = {
  id: "sk-kosinussatz-seite",
  make(rng, level) {
    if (level === 1) {
      const b = rng.int(3, 10);
      const c = rng.int(3, 10);
      const alpha = rng.int(4, 30) * 5;
      const a = cosineSide(b, c, alpha);
      return task(
        1,
        `Im Dreieck ABC sind b = ${b} cm, c = ${c} cm und der eingeschlossene Winkel α = ${alpha}° gegeben. Berechne a mit dem Kosinussatz.`,
        "",
        [numberField("a =", a, "cm", 2, { slips: [{ value: Math.sqrt(b * b + c * c + 2 * b * c * cosD(alpha)), hint: "Im Kosinussatz steht ein Minus: a² = b² + c² − 2bc · cos α." }] })],
        "a² = b² + c² − 2bc · cos α",
        `a² = ${b * b} + ${c * c} − 2 · ${b} · ${c} · cos ${alpha}° ≈ ${fmt(a * a, 3)}.`,
        `a ≈ <strong>${fmt(a, 2)} cm</strong>.`,
        { b, c, alpha },
      );
    }
    const p = rng.pick([2.4, 3.2, 3.5, 4]);
    const q = rng.pick([2.8, 4.5, 5, 6]);
    const alpha = rng.int(8, 26) * 5;
    const d = cosineSide(p, q, alpha);
    return task(
      2,
      "",
      `Zwei Wanderwege trennen sich an einer Kreuzung unter dem Winkel ${alpha}°. Anna geht ${fmt(p, 1)} km auf dem einen, Ben ${fmt(q, 1)} km auf dem anderen Weg (beide Wege gerade). Wie weit sind sie dann in Luftlinie voneinander entfernt?`,
      [numberField("Entfernung", d, "km", 2)],
      "",
      `d² = ${fmt(p, 1)}² + ${fmt(q, 1)}² − 2 · ${fmt(p, 1)} · ${fmt(q, 1)} · cos ${alpha}°.`,
      `d ≈ <strong>${fmt(d, 2)} km</strong>.`,
      { p, q, alpha },
    );
  },
};

const SSS = [
  [7, 5, 8], [4, 5, 6], [5, 6, 9], [3, 5, 7], [6, 8, 10], [5, 7, 9], [8, 9, 12], [4, 6, 9],
];

const exCosineAngle: ExerciseGenerator = {
  id: "sk-kosinussatz-winkel",
  make(rng, level) {
    const [a, b, c] = rng.pick(SSS);
    const gamma = cosineAngle(c, a, b);
    if (level === 1) {
      return task(
        1,
        `Ein Dreieck hat die Seiten a = ${a} cm, b = ${b} cm und c = ${c} cm. Berechne den Winkel γ gegenüber von c.`,
        "",
        [numberField("γ =", gamma, "°", 2)],
        `cos γ = ${frac("a² + b² − c²", "2ab")}`,
        `cos γ = (${a * a} + ${b * b} − ${c * c}) : ${2 * a * b} = ${fmt((a * a + b * b - c * c) / (2 * a * b), 4)}.`,
        `γ ≈ <strong>${fmt(gamma, 2)}°</strong>.`,
        { a, b, c },
      );
    }
    const kind = Math.abs(gamma - 90) < 1e-6 ? 1 : gamma > 90 ? 2 : 0;
    const opts = ["spitzwinklig", "rechtwinklig", "stumpfwinklig"];
    return task(
      2,
      "",
      `Ein dreieckiges Grundstück hat die Seitenlängen ${a * 10} m, ${b * 10} m und ${c * 10} m. Berechne seinen größten Innenwinkel und entscheide, ob das Dreieck spitz-, recht- oder stumpfwinklig ist.`,
      [
        numberField("größter Winkel", gamma, "°", 2),
        choiceField("Das Dreieck ist", [opts[kind], ...opts.filter((_, i) => i !== kind)], 0),
      ],
      "",
      `Der größte Winkel liegt der längsten Seite ${c * 10} m gegenüber: cos γ = (${a * a * 100} + ${b * b * 100} − ${c * c * 100}) : ${2 * a * b * 100}.`,
      `γ ≈ <strong>${fmt(gamma, 2)}°</strong>: <strong>${opts[kind]}</strong>.`,
      { a, b, c },
    );
  },
};

// ─── Lektionen LB 7 ─────────────────────────────────────────────────────────

export const STAGE_7_DRAFTS: LessonDraft[] = [
  {
    id: "tr-1-seitenverhaeltnisse",
    section: "7.1",
    title: "Seitenverhältnisse und Winkel",
    subtitle: "Im rechtwinkligen Dreieck legt ein Seitenverhältnis die Winkel fest",
    whyItMatters: "Ob eine Rampe zu steil ist, hängt nicht von ihrer Länge ab, sondern vom Verhältnis von Höhe zu Länge. Diese Idee trägt die ganze Trigonometrie.",
    explanationHtml: `<p>In einem rechtwinkligen Dreieck nennt man bezogen auf einen spitzen Winkel α die ihm gegenüberliegende Kathete <strong>Gegenkathete</strong> und die an α anliegende Kathete <strong>Ankathete</strong>; die längste Seite ist die Hypotenuse.</p>
<ul><li>Haben zwei rechtwinklige Dreiecke denselben spitzen Winkel α, stimmen sie in zwei Winkeln überein (90° und α) und sind <strong>ähnlich</strong>. Darum sind alle ihre Seitenverhältnisse gleich: Die Winkel legen die Seitenverhältnisse fest.</li><li>Umgekehrt legt schon ein Verhältnis zweier Seiten das Dreieck bis auf die Größe fest: Alle rechtwinkligen Dreiecke mit Gegenkathete : Ankathete = 1 : 2 sind ähnlich und haben denselben Winkel α.</li></ul>
<div class="example"><strong>Beispiel:</strong> Rampe A steigt um 1 m auf 4 m waagrechter Länge, Rampe B um 0,5 m auf 2 m. In beiden Fällen ist Höhe : Länge = 0,25. Die Steigungsdreiecke sind ähnlich, die Rampen haben denselben Steigungswinkel.</div>
<div class="merke"><strong>Merke:</strong> Im rechtwinkligen Dreieck gehören zu einem spitzen Winkel feste Seitenverhältnisse, und jedes Seitenverhältnis gehört zu genau einem Winkel.</div>`,
    formulas: [
      { name: "Seitenverhältnis", html: "Gegenkathete : Ankathete", quantities: "hängt nur vom Winkel α ab" },
    ],
    quiz: Q(
      "Zwei rechtwinklige Dreiecke haben beide einen Winkel von 35°. Was gilt für das Verhältnis Gegenkathete : Hypotenuse?",
      "Es ist bei beiden gleich.",
      "Es ist beim größeren Dreieck größer.",
      "Es hängt nur von der Länge der Hypotenuse ab.",
      "Beide Dreiecke sind ähnlich (90° und 35°), also stimmen alle Seitenverhältnisse überein.",
    ),
    lab: labRatioAngle,
    exercises: [exRatio, exSimilarRight],
    celebrationMessage: "Du weißt, warum Seitenverhältnisse und Winkel zusammengehören.",
  },
  {
    id: "tr-2-sin-cos-tan",
    section: "7.1",
    title: "Sinus, Kosinus und Tangens",
    subtitle: "Seitenverhältnisse mit Namen: Seiten und Winkel berechnen",
    whyItMatters: "Mit sin, cos und tan berechnest du Seiten und Winkel, die du früher nur durch Konstruieren und Messen bestimmen konntest.",
    explanationHtml: `<p>Die Seitenverhältnisse im rechtwinkligen Dreieck haben Namen. Für einen spitzen Winkel α gilt:</p>
<ul><li><strong>sin α</strong> = ${frac("Gegenkathete von α", "Hypotenuse")}</li><li><strong>cos α</strong> = ${frac("Ankathete von α", "Hypotenuse")}</li><li><strong>tan α</strong> = ${frac("Gegenkathete von α", "Ankathete von α")}</li></ul>
<p>Kennt man einen Winkel und eine Seite, berechnet man die anderen Seiten; kennt man zwei Seiten, liefert die Umkehrtaste (sin⁻¹, cos⁻¹, tan⁻¹) den Winkel. Der Taschenrechner muss dabei auf Grad (DEG) stehen.</p>
<div class="example"><strong>Beispiele:</strong> Hypotenuse 10 cm, α = 30°: Gegenkathete = 10 cm · sin 30° = 5 cm, Ankathete = 10 cm · cos 30° ≈ 8,66 cm.<br>Gegenkathete 3 cm, Ankathete 4 cm: tan α = 0,75, also α = tan⁻¹(0,75) ≈ 36,87°.</div>
<div class="merke"><strong>Merke:</strong> Zuerst die Seiten bezogen auf den Winkel benennen, dann das passende Verhältnis wählen. GK zu H: Sinus, AK zu H: Kosinus, GK zu AK: Tangens.</div>`,
    formulas: [
      { name: "Sinus", html: `sin α = ${frac("Gegenkathete", "Hypotenuse")}`, quantities: "α spitzer Winkel im rechtwinkligen Dreieck" },
      { name: "Kosinus", html: `cos α = ${frac("Ankathete", "Hypotenuse")}`, quantities: "α spitzer Winkel" },
      { name: "Tangens", html: `tan α = ${frac("Gegenkathete", "Ankathete")}`, quantities: "α spitzer Winkel" },
    ],
    quiz: Q(
      "Wie ist der Kosinus eines spitzen Winkels α im rechtwinkligen Dreieck definiert?",
      "Ankathete von α : Hypotenuse",
      "Gegenkathete von α : Hypotenuse",
      "Gegenkathete von α : Ankathete von α",
      "cos α vergleicht die an α anliegende Kathete mit der Hypotenuse. Gegenkathete : Hypotenuse ist der Sinus.",
    ),
    lab: labSinCosTan,
    exercises: [exSide, exAngle],
    celebrationMessage: "Du berechnest Seiten und Winkel mit Sinus, Kosinus und Tangens.",
  },
  {
    id: "tr-3-zusammenhaenge",
    section: "7.1",
    title: "Zusammenhänge zwischen Sinus, Kosinus und Tangens",
    subtitle: "(sin α)² + (cos α)² = 1, tan α = sin α : cos α und der Ergänzungswinkel",
    whyItMatters: "Mit diesen Beziehungen berechnest du aus einem bekannten Wert die anderen, ohne den Winkel zu kennen, und prüfst Rechnungen schnell.",
    explanationHtml: `<p>Im rechtwinkligen Dreieck mit dem rechten Winkel bei C, den Katheten a, b und der Hypotenuse c gilt sin α = a/c und cos α = b/c. Daraus folgen:</p>
<ul><li>(sin α)² + (cos α)² = ${frac("a² + b²", "c²")} = ${frac("c²", "c²")} = 1 nach dem Satz des Pythagoras.</li><li>tan α = ${frac("a", "b")} = ${frac("a/c", "b/c")} = ${frac("sin α", "cos α")}.</li><li>Der zweite spitze Winkel ist β = 90° − α. Die Gegenkathete von α ist die Ankathete von β. Darum gilt sin α = cos (90° − α) und cos α = sin (90° − α).</li></ul>
<div class="example"><strong>Beispiel:</strong> sin α = 0,6 für einen spitzen Winkel α.<br>cos α = ${R("1 − 0,6²")} = ${R("0,64")} = 0,8 und tan α = 0,6 : 0,8 = 0,75.<br>Außerdem ist sin 20° = cos 70° ≈ 0,342.</div>
<div class="merke"><strong>Merke:</strong> (sin α)² + (cos α)² = 1, tan α = sin α : cos α, sin α = cos (90° − α). Nicht sin α + cos α = 1!</div>`,
    formulas: [
      { name: "Trigonometrischer Pythagoras", html: "(sin α)² + (cos α)² = 1", quantities: "für jeden Winkel α" },
      { name: "Tangens", html: `tan α = ${frac("sin α", "cos α")}`, quantities: "cos α ≠ 0" },
      { name: "Ergänzungswinkel", html: "sin α = cos (90° − α), cos α = sin (90° − α)", quantities: "α + β = 90°" },
    ],
    quiz: Q(
      "Für einen spitzen Winkel gilt sin α = 0,8. Wie groß ist cos α?",
      "0,6",
      "0,2",
      "1,25",
      "cos α = √(1 − 0,64) = √0,36 = 0,6. Mit sin α + cos α = 1 käme fälschlich 0,2 heraus; 1,25 ist der Kehrwert von 0,8.",
    ),
    lab: labIdentities,
    exercises: [exIdentity, exComplement],
    celebrationMessage: "Du begründest und nutzt die Zusammenhänge zwischen sin, cos und tan.",
  },
  {
    id: "tr-4-anwendungen",
    section: "7.1",
    title: "Trigonometrie in Anwendungen",
    subtitle: "Höhen, Steigungen und Dächer berechnen, oft mit einer Hilfslinie",
    whyItMatters: "Vermessung, Bauwesen und Physik rechnen mit Winkeln. Was früher nur mit einer genauen Zeichnung ging, berechnest du jetzt exakt.",
    explanationHtml: `<p>Bei Anwendungsaufgaben fertigst du zuerst eine aussagekräftige <strong>Skizze</strong> an und suchst ein rechtwinkliges Dreieck. Fehlt es, erzeugst du es mit einer <strong>Hilfslinie</strong>, zum Beispiel einer Höhe oder einer Waagrechten in Augenhöhe.</p>
<ul><li><strong>Höhenwinkel:</strong> Der Winkel zwischen der Waagrechten und der Blicklinie nach oben. Höhe über der Augenhöhe = Entfernung · tan α.</li><li><strong>Steigung in Prozent:</strong> p % bedeutet p m Höhe auf 100 m waagrechte Strecke: tan α = p/100.</li><li><strong>Geneigte Strecken:</strong> Höhe = Länge · sin α, waagrechte Länge = Länge · cos α.</li></ul>
<div class="example"><strong>Beispiel:</strong> Aus 50 m Entfernung sieht man die Turmspitze unter 32°; die Augenhöhe ist 1,6 m.<br>Höhe über der Augenhöhe: 50 m · tan 32° ≈ 31,24 m; Turmhöhe ≈ 31,24 m + 1,6 m ≈ 32,84 m.<br>Eine Straße mit 10 % Steigung: tan α = 0,1, α ≈ 5,71°.</div>
<div class="merke"><strong>Merke:</strong> Skizze, rechtwinkliges Dreieck finden oder mit einer Hilfslinie erzeugen, Seiten zum Winkel benennen, rechnen, Ergebnis prüfen und fachsprachlich dokumentieren.</div>`,
    formulas: [
      { name: "Höhenwinkel", html: "h = Augenhöhe + d · tan α", quantities: "d waagrechte Entfernung" },
      { name: "Steigung", html: "tan α = p : 100", quantities: "p Steigung in Prozent" },
    ],
    quiz: Q(
      "Unter welchem Winkel steigt eine Straße mit 10 % Steigung an?",
      "etwa 5,7°",
      "10°",
      "etwa 0,1°",
      "10 % heißt 10 m Höhe auf 100 m waagrecht: tan α = 0,1, also α ≈ 5,71°. Prozent und Grad sind verschiedene Maße.",
    ),
    lab: labElevation,
    exercises: [exHeight, exRoof],
    celebrationMessage: "Du löst Anwendungsaufgaben rechnerisch mit Trigonometrie.",
  },
  {
    id: "sk-1-einheitskreis",
    section: "7.2",
    title: "Sinus und Kosinus am Einheitskreis",
    subtitle: "Winkel von 0° bis 360°, Vorzeichen und Winkel zu einem Sinus- oder Kosinuswert",
    whyItMatters: "Für Sinus- und Kosinussatz brauchst du sin und cos auch für stumpfe Winkel, und du musst Taschenrechnerausgaben richtig deuten.",
    explanationHtml: `<p>Auf dem <strong>Einheitskreis</strong> (Radius 1, Mittelpunkt im Ursprung) gehört zu jedem Winkel α zwischen 0° und 360°, gemessen von der positiven x-Achse gegen den Uhrzeigersinn, ein Punkt <strong>P(cos α | sin α)</strong>. Für spitze Winkel stimmt das mit der Definition am rechtwinkligen Dreieck überein.</p>
<ul><li>1. Quadrant (0° bis 90°): sin &gt; 0, cos &gt; 0</li><li>2. Quadrant (90° bis 180°): sin &gt; 0, cos &lt; 0</li><li>3. Quadrant (180° bis 270°): sin &lt; 0, cos &lt; 0</li><li>4. Quadrant (270° bis 360°): sin &lt; 0, cos &gt; 0</li></ul>
<p>Zu einem Sinuswert gibt es meist zwei Winkel: α und 180° − α. Zu einem Kosinuswert: α und 360° − α. Der Taschenrechner zeigt nur einen davon; bei sin⁻¹ eines negativen Werts gibt er einen negativen Winkel aus, zum Beispiel −30°, der dem Winkel 330° entspricht.</p>
<div class="example"><strong>Beispiele:</strong> sin α = −0,5: Der Taschenrechner liefert −30°, also 330°; der zweite Winkel ist 180° − (−30°) = 210°.<br>cos α = −0,5: Der Taschenrechner liefert 120°; der zweite Winkel ist 360° − 120° = 240°.<br>sin 150° = sin 30° = 0,5.</div>
<div class="merke"><strong>Merke:</strong> P(cos α | sin α). Gleicher Sinus bei α und 180° − α, gleicher Kosinus bei α und 360° − α. Negative Taschenrechnerwinkel um 360° ergänzen.</div>`,
    formulas: [
      { name: "Punkt am Einheitskreis", html: "P(cos α | sin α)", quantities: "0° ≤ α &lt; 360°" },
      { name: "Gleicher Sinus", html: "sin (180° − α) = sin α", quantities: "symmetrisch zur y-Achse" },
      { name: "Gleicher Kosinus", html: "cos (360° − α) = cos α", quantities: "symmetrisch zur x-Achse" },
    ],
    quiz: Q(
      "In welchem Quadranten sind sin α und cos α beide negativ?",
      "im dritten Quadranten (180° bis 270°)",
      "im zweiten Quadranten (90° bis 180°)",
      "im vierten Quadranten (270° bis 360°)",
      "Im dritten Quadranten liegt P links und unterhalb des Ursprungs: Beide Koordinaten sind negativ.",
    ),
    lab: labUnitCircle,
    exercises: [exSigns, exAngles],
    celebrationMessage: "Du arbeitest sicher mit Sinus und Kosinus am Einheitskreis.",
  },
  {
    id: "sk-2-sinussatz",
    section: "7.2",
    title: "Der Sinussatz",
    subtitle: "a : sin α = b : sin β = c : sin γ in jedem Dreieck",
    whyItMatters: "Mit dem Sinussatz berechnest du Entfernungen zu Punkten, die du nicht erreichen kannst, zum Beispiel über einen See oder zu einem Ballon.",
    explanationHtml: `<p>In jedem Dreieck ABC gilt der <strong>Sinussatz</strong>:</p>
<p class="formula-line">${frac("a", "sin α")} = ${frac("b", "sin β")} = ${frac("c", "sin γ")}</p>
<p><strong>Beweis:</strong> Die Höhe h<sub>c</sub> von C auf c teilt das Dreieck in zwei rechtwinklige Dreiecke. Im einen gilt h<sub>c</sub> = b · sin α, im anderen h<sub>c</sub> = a · sin β. Also b · sin α = a · sin β, und Division durch sin α · sin β ergibt a : sin α = b : sin β. Mit einer anderen Höhe folgt der Rest.</p>
<p>Du brauchst den Sinussatz, wenn zwei Winkel und eine Seite bekannt sind, oder zwei Seiten und der Winkel gegenüber der längeren von beiden.</p>
<div class="example"><strong>Beispiel:</strong> c = 8 cm, α = 50°, β = 60°. Dann γ = 70°.<br>a = 8 cm · sin 50° : sin 70° ≈ 6,52 cm; b = 8 cm · sin 60° : sin 70° ≈ 7,37 cm.</div>
<div class="merke"><strong>Merke:</strong> Jede Seite steht im Sinussatz über dem Sinus ihres Gegenwinkels. Zuerst fehlende Winkel über die Winkelsumme bestimmen.</div>`,
    formulas: [
      { name: "Sinussatz", html: `${frac("a", "sin α")} = ${frac("b", "sin β")} = ${frac("c", "sin γ")}`, quantities: "Seite über dem Sinus ihres Gegenwinkels" },
    ],
    quiz: Q(
      "Welche Gleichung ist der Sinussatz?",
      "a : sin α = b : sin β",
      "a : sin β = b : sin α",
      "a · sin α = b · sin β",
      "Jede Seite gehört zu ihrem Gegenwinkel: a zu α, b zu β. Aus dem Beweis folgt b · sin α = a · sin β, nicht a · sin α = b · sin β.",
    ),
    lab: labSineLaw,
    exercises: [exSineSide, exSineProof],
    celebrationMessage: "Du beweist und nutzt den Sinussatz.",
  },
  {
    id: "sk-3-kosinussatz",
    section: "7.2",
    title: "Der Kosinussatz",
    subtitle: "a² = b² + c² − 2bc · cos α: Pythagoras für jedes Dreieck",
    whyItMatters: "Kennst du zwei Seiten und den Winkel dazwischen oder alle drei Seiten, berechnet der Kosinussatz den Rest, auch in nicht rechtwinkligen Dreiecken.",
    explanationHtml: `<p>In jedem Dreieck ABC gilt der <strong>Kosinussatz</strong>:</p>
<p class="formula-line">a² = b² + c² − 2bc · cos α</p>
<p>Ebenso b² = a² + c² − 2ac · cos β und c² = a² + b² − 2ab · cos γ. Für α = 90° ist cos α = 0: Dann bleibt a² = b² + c², der <strong>Satz des Pythagoras ist ein Spezialfall</strong> des Kosinussatzes. Bei einem stumpfen Winkel ist cos α negativ, und a² wird größer als b² + c².</p>
<ul><li>Zwei Seiten und der eingeschlossene Winkel: dritte Seite berechnen.</li><li>Drei Seiten: Winkel mit cos α = (b² + c² − a²) : (2bc) bestimmen.</li></ul>
<div class="example"><strong>Beispiele:</strong> b = 6 cm, c = 10 cm, α = 60°: a² = 36 + 100 − 2 · 6 · 10 · 0,5 = 76, also a ≈ 8,72 cm.<br>a = 7 cm, b = 5 cm, c = 8 cm: cos γ = (49 + 25 − 64) : 70 = ${frac(1, 7)}, γ ≈ 81,79°.</div>
<div class="merke"><strong>Merke:</strong> Kosinussatz = Pythagoras + Korrekturterm −2bc · cos α. Für den Winkel nach cos α auflösen und mit cos⁻¹ berechnen.</div>`,
    formulas: [
      { name: "Kosinussatz", html: "a² = b² + c² − 2bc · cos α", quantities: "α liegt a gegenüber" },
      { name: "Winkel aus drei Seiten", html: `cos α = ${frac("b² + c² − a²", "2bc")}`, quantities: "Ergebnis zwischen 0° und 180°" },
    ],
    quiz: Q(
      "Was wird aus dem Kosinussatz a² = b² + c² − 2bc · cos α für α = 90°?",
      "der Satz des Pythagoras: a² = b² + c²",
      "a² = b² + c² − 2bc",
      "a = b + c",
      "cos 90° = 0, der Korrekturterm verschwindet: Der Satz des Pythagoras ist ein Spezialfall des Kosinussatzes.",
    ),
    lab: labCosineLaw,
    exercises: [exCosineSide, exCosineAngle],
    celebrationMessage: "Du nutzt den Kosinussatz und erkennst Pythagoras als Spezialfall.",
  },
];
