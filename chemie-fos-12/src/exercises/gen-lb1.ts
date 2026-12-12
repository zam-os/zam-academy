/**
 * Rechen- und Entscheidungsaufgaben des Lernbereichs 1 (Chemie 12):
 * Messreihe auswerten, Streuung dokumentieren, Teil- und Gesamtgleichung
 * aufstellen, mit chemischen Größen rechnen und eine gewichtete
 * Bewertungsmatrix durchrechnen.
 */

import {
  LB1_ELECTRON_CASES,
  LB1_EQUATIONS,
  LB1_MATRIX,
  lb1ElectronBalance,
  lb1MaxDeviation,
  lb1Mean,
  lb1MatrixScore,
  lb1Round,
  lb1Spread,
} from "../chemistry/model-lb1";
import { numberField, withSlips } from "../curriculum/helpers";
import type { DifficultyLevel, ExerciseGenerator, ExerciseTask } from "../model/types";
import type { Rng } from "./rng";

function generator(
  id: string,
  make: (rng: Rng, level: DifficultyLevel) => ExerciseTask,
): ExerciseGenerator {
  return { id, make: (rng, level) => make(rng, level) };
}

/** Zahl mit fester Stellenzahl und Dezimalkomma: 10,00 oder 0,008. */
function fixed(value: number, digits = 2): string {
  return value.toFixed(digits).replace(".", ",");
}

/** Ein Text mit fester Stellenzahl für Messwertlisten. */
function list(values: number[], digits = 2): string {
  return values.map((value) => fixed(value, digits)).join(" · ");
}

// ─── Lektion 2: Messreihe auswerten ──────────────────────────────────────

/**
 * Mittelwert einer Titrationreihe (Level 1) und die systematische
 * Abweichung eines falsch abgelesenen Werts (Level 2).
 */
export const lb1Messreihe = generator("lb1-messreihe-auswerten", (rng, level) => {
  const truth = rng.pick([10.0, 12.0, 15.0]);
  const bias = rng.pick([0.2, 0.3, 0.4]);
  const offsets = rng.shuffle([0.1, -0.1, 0.2, -0.2]);
  const values = offsets.map((offset) => lb1Round(truth + bias + offset, 2));
  const sum = lb1Round(values.reduce((total, value) => total + value, 0), 2);
  const mean = lb1Round(sum / values.length, 2);
  if (level === 1) {
    return {
      prompt:
        "Vier Gruppen titrieren dieselbe Ethansäure-Probe mit Natronlauge. Berechne den Mittelwert des Verbrauchs an Natronlauge.",
      given: [`Messwerte: ${list(values)} mL`],
      formulaHint: "Mittelwert = Summe der Messwerte ÷ Anzahl der Messwerte",
      fields: [
        withSlips(
          numberField("V̄ =", mean, "mL", 2),
          [sum, "Du hast die Summe angegeben. Teile noch durch die Anzahl der Werte."],
        ),
      ],
      steps: [
        `Summe: ${list(values)} = ${fixed(sum)} mL`,
        "Es sind vier Messwerte.",
        `<strong>V̄ = ${fixed(mean)} mL</strong>`,
      ],
    };
  }
  const deviation = lb1Round(mean - truth, 2);
  return {
    prompt: `Der wahre Verbrauch einer Kontrollprobe beträgt ${fixed(truth, 1)} mL. Eine Gruppe liest jede Bürette schräg von oben ab. Um wie viel mL liegt ihr Mittelwert über dem wahren Wert?`,
    given: [`Messwerte: ${list(values)} mL`],
    fields: [
      withSlips(
        numberField("Abweichung =", deviation, "mL", 2),
        [mean, "Das ist der Mittelwert. Ziehe noch den wahren Wert ab."],
      ),
    ],
    steps: [
      `Mittelwert: ${fixed(mean)} mL`,
      `Abweichung: ${fixed(mean)} mL − ${fixed(truth, 1)} mL`,
      `<strong>${fixed(deviation)} mL; alle Werte sind in dieselbe Richtung verschoben: ein systematischer Fehler.</strong>`,
    ],
  };
});

// ─── Lektion 3: Messwerte und ihre Streuung ─────────────────────────────

const TITRATION_SETS = [
  { label: "einer Ethansäure-Probe", values: [10.0, 10.2, 9.9, 10.1] },
  { label: "einer Kupfer(II)-sulfat-Lösung", values: [8.0, 8.2, 7.9, 8.1] },
  { label: "einer Natronlauge-Lösung", values: [15.0, 15.3, 14.8, 15.1] },
];

/** Spannweite (Level 1) sowie Mittelwert und größte Abweichung (Level 2). */
export const lb1Streuung = generator("lb1-messwerte-streuung", (rng, level) => {
  const set = rng.pick(TITRATION_SETS);
  const values = set.values;
  const mean = lb1Mean(values);
  const span = lb1Spread(values);
  const deviation = lb1MaxDeviation(values);
  if (level === 1) {
    return {
      prompt: `Bei der Titration von ${set.label} werden vier Verbräuche abgelesen. Berechne die Spannweite der Messwerte.`,
      given: [`Messwerte: ${list(values)} mL`],
      formulaHint: "Spannweite = größter Messwert − kleinster Messwert",
      fields: [
        withSlips(
          numberField("Spannweite =", span, "mL", 2),
          [mean, "Das ist der Mittelwert. Die Spannweite ist die Differenz zwischen größtem und kleinstem Wert."],
        ),
      ],
      steps: [
        `Größter Wert: ${fixed(Math.max(...values))} mL · kleinster Wert: ${fixed(Math.min(...values))} mL`,
        `Spannweite: ${fixed(Math.max(...values))} − ${fixed(Math.min(...values))}`,
        `<strong>Spannweite = ${fixed(span)} mL</strong>`,
      ],
    };
  }
  const sum = lb1Round(values.reduce((total, value) => total + value, 0), 2);
  return {
    prompt:
      "Berechne den Mittelwert der vier Messwerte und die größte Abweichung, die ein einzelner Messwert vom Mittelwert hat.",
    given: [`Messwerte: ${list(values)} mL`],
    formulaHint: "Mittelwert = Summe ÷ Anzahl · Abweichung = |Messwert − Mittelwert|",
    fields: [
      withSlips(numberField("Mittelwert =", mean, "mL", 2), [span, "Das ist die Spannweite."]),
      withSlips(
        numberField("Größte Abweichung =", deviation, "mL", 2),
        [mean, "Das ist der Mittelwert. Die Abweichung ist die Differenz zum Mittelwert."],
      ),
    ],
    steps: [
      `Summe: ${list(values)} = ${fixed(sum)} mL`,
      `Mittelwert: ${fixed(sum)} ÷ 4 = ${fixed(mean)} mL`,
      `<strong>Mittelwert ${fixed(mean)} mL · größte Abweichung ${fixed(deviation)} mL</strong>`,
    ],
  };
});

// ─── Lektion 7: Teil- und Gesamtgleichung ────────────────────────────────

function electronEquation(
  item: (typeof LB1_ELECTRON_CASES)[number],
  metalFactor: number,
  ionFactor: number,
): string {
  const part = (factor: number, species: string) => (factor === 1 ? species : `${factor} ${species}`);
  return `${part(metalFactor, item.metal)} + ${part(ionFactor, item.ion)} → ${part(metalFactor, item.metalIon)} + ${part(ionFactor, item.ionElement)}`;
}

/** Koeffizienten einer Gesamtgleichung (Level 1) und Elektronenausgleich (Level 2). */
export const lb1Gesamtgleichung = generator("lb1-gesamtgleichung", (rng, level) => {
  if (level === 1) {
    const equation = rng.pick(LB1_EQUATIONS);
    const species = [...equation.left, ...equation.right];
    const left = equation.left.map((entry) => `___ ${entry}`).join(" + ");
    const right = equation.right.map((entry) => `___ ${entry}`).join(" + ");
    const sum = equation.coefficients.reduce((total, value) => total + value, 0);
    return {
      prompt: `${equation.name}: Die Gesamtgleichung lautet ${left} → ${right}. Trage die Koeffizienten ein.`,
      given: [],
      formulaHint:
        "Links und rechts müssen gleich viele Atome jeder Sorte stehen; üblich sind die kleinsten ganzzahligen Koeffizienten.",
      fields: equation.coefficients.map((coefficient, index) =>
        withSlips(
          numberField(`Koeffizient ${species[index]} =`, coefficient, "", 0),
          [sum, "Du hast die Summe aller Koeffizienten angegeben."],
        ),
      ),
      steps: equation.balance.map((step, index) =>
        index === equation.balance.length - 1 ? `<strong>${step}</strong>` : step,
      ),
    };
  }
  const item = rng.pick(LB1_ELECTRON_CASES);
  const balance = lb1ElectronBalance(item.metalElectrons, item.ionElectrons);
  return {
    prompt: `${item.metal} gibt pro Atom ${item.metalElectrons} Elektronen ab, ${item.ion} nimmt ${item.ionElectrons} Elektronen auf. Wie viele Elektronen müssen in beiden Teilgleichungen stehen, damit sie sich aufheben, und welche Koeffizienten erhalten ${item.metal} und ${item.ion} in der Gesamtgleichung?`,
    given: [],
    formulaHint: "Kleinstes gemeinsames Vielfaches der Elektronenzahlen",
    fields: [
      withSlips(
        numberField("Elektronen in beiden Teilgleichungen =", balance.electrons, "", 0),
        [item.metalElectrons, "Das ist die Zahl der Elektronen eines Atoms. Gesucht ist die kleinste gemeinsame Zahl."],
      ),
      withSlips(
        numberField(`Koeffizient ${item.metal} =`, balance.metal, "", 0),
        [balance.ion, "Das ist der Koeffizient des anderen Edukts."],
      ),
      withSlips(
        numberField(`Koeffizient ${item.ion} =`, balance.ion, "", 0),
        [balance.metal, "Das ist der Koeffizient des anderen Edukts."],
      ),
    ],
    steps: [
      `${item.metal} gibt ${item.metalElectrons} Elektronen ab, ${item.ion} nimmt ${item.ionElectrons} auf.`,
      `Kleinstes gemeinsames Vielfaches: ${balance.electrons} Elektronen.`,
      `<strong>${balance.electrons} Elektronen; ${electronEquation(item, balance.metal, balance.ion)}</strong>`,
    ],
  };
});

// ─── Lektion 8: mit chemischen Größen rechnen ────────────────────────────

const RATE_PAIRS: Array<[number, number]> = [
  [0.4, 20],
  [0.18, 60],
  [0.72, 60],
  [0.45, 45],
  [0.24, 40],
];

const PROPORTION_CASES: Array<[number, number, number]> = [
  [0.18, 12, 5],
  [0.24, 8, 5],
  [0.3, 12, 5],
  [0.42, 12, 5],
];

/** Änderung der Stoffmenge je Sekunde (Level 1) und Proportionalität (Level 2). */
export const lb1Groessen = generator("lb1-groessen-rechnen", (rng, level) => {
  if (level === 1) {
    const [amount, seconds] = rng.pick(RATE_PAIRS);
    const rate = lb1Round(amount / seconds, 3);
    return {
      prompt: `Bei einer Reaktion werden in ${fixed(seconds, 0)} s insgesamt ${fixed(amount)} mol umgesetzt. Berechne die Änderung der Stoffmenge je Sekunde.`,
      given: [`Gegeben: ${fixed(amount)} mol in ${fixed(seconds, 0)} s`, "Gesucht: Änderung der Stoffmenge je Sekunde"],
      formulaHint: "Änderung der Stoffmenge je Sekunde = Stoffmenge ÷ Zeit",
      fields: [
        withSlips(
          numberField("v =", rate, "mol/s", 3),
          [amount, "Das ist die Stoffmenge. Teile noch durch die Zeit."],
          [seconds, "Das ist die Zeit. Du brauchst den Quotienten aus Stoffmenge und Zeit."],
        ),
      ],
      steps: [
        `${fixed(amount)} mol ÷ ${fixed(seconds, 0)} s`,
        "Einheiten mitführen: mol durch s ergibt mol/s.",
        `<strong>v = ${fixed(rate, 3)} mol/s</strong>`,
      ],
    };
  }
  const [amount, seconds, target] = rng.pick(PROPORTION_CASES);
  const rate = lb1Round(amount / seconds, 3);
  const result = lb1Round(rate * target, 3);
  return {
    prompt: `In ${fixed(seconds, 0)} s werden ${fixed(amount)} mol umgesetzt. Wie viele Mol werden in ${fixed(target, 0)} s umgesetzt, wenn die Geschwindigkeit konstant bleibt?`,
    given: [`Gegeben: ${fixed(amount)} mol in ${fixed(seconds, 0)} s`, `Gesucht: Stoffmenge in ${fixed(target, 0)} s`],
    formulaHint: "Zuerst die Änderung je Sekunde, dann mit der gesuchten Zeit multiplizieren",
    fields: [
      withSlips(
        numberField("n =", result, "mol", 3),
        [rate, "Das ist die Änderung je Sekunde. Multipliziere sie noch mit der gesuchten Zeit."],
      ),
    ],
    steps: [
      `${fixed(amount)} mol ÷ ${fixed(seconds, 0)} s = ${fixed(rate, 3)} mol/s`,
      `In ${fixed(target, 0)} s: ${fixed(rate, 3)} mol/s · ${fixed(target, 0)} s`,
      `<strong>n = ${fixed(result, 3)} mol</strong>`,
    ],
  };
});

// ─── Lektion 9: gewichtete Bewertungsmatrix ──────────────────────────────

/** Gewichtete Punktsumme (Level 1) und nötiges Gewicht für Option B (Level 2). */
export const lb1Matrix = generator("lb1-bewertungsmatrix", (rng, level) => {
  const criteria = LB1_MATRIX.criteria;
  if (level === 1) {
    const s = rng.int(1, 3);
    const w = rng.int(0, 3);
    const z = rng.int(0, 3);
    const score = lb1MatrixScore([s, w, z], LB1_MATRIX.a);
    const plain = LB1_MATRIX.a.reduce((total, value) => total + value, 0);
    return {
      prompt: `${LB1_MATRIX.intro} Berechne die gewichtete Punktsumme von Option A.`,
      given: [
        `Punkte von Option A: ${criteria.map((name, index) => `${name} ${LB1_MATRIX.a[index]}`).join(", ")}`,
        `Gewichte: ${criteria[0]} ${s}, ${criteria[1]} ${w}, ${criteria[2]} ${z}`,
      ],
      formulaHint: "Summe = Σ (Punkte · Gewicht)",
      fields: [
        withSlips(
          numberField("Summe A =", score, "Punkte", 0),
          [plain, "Du hast die Gewichte nicht berücksichtigt."],
        ),
      ],
      steps: [
        `${LB1_MATRIX.a[0]} · ${s} + ${LB1_MATRIX.a[1]} · ${w} + ${LB1_MATRIX.a[2]} · ${z}`,
        `${LB1_MATRIX.a[0] * s} + ${LB1_MATRIX.a[1] * w} + ${LB1_MATRIX.a[2] * z}`,
        `<strong>${score} Punkte</strong>`,
      ],
    };
  }
  const s = rng.int(1, 2);
  const z = rng.int(1, 2);
  const needed = Math.floor((2 * s + z) / 2) + 1;
  return {
    prompt: `Option A erhält ${LB1_MATRIX.a.join(", ")} Punkte, Option B erhält ${LB1_MATRIX.b.join(", ")} Punkte für ${criteria.join(", ")}. ${criteria[0]} zählt ${s}-fach, ${criteria[2]} zählt ${z}-fach. Welches ganzzahlige Gewicht braucht ${criteria[1]} mindestens, damit Option B vorne liegt?`,
    given: [],
    formulaHint: "Summe A − Summe B; Option B liegt vorne, wenn dieser Wert negativ wird",
    fields: [
      withSlips(
        numberField(`Gewicht ${criteria[1]} ≥`, needed, "", 0),
        [needed - 1, "Du hast abgerundet. Das Gewicht muss streng größer sein."],
      ),
    ],
    steps: [
      `A − B = (${LB1_MATRIX.a[0]} − ${LB1_MATRIX.b[0]}) · ${s} + (${LB1_MATRIX.a[1]} − ${LB1_MATRIX.b[1]}) · ${criteria[1]} + (${LB1_MATRIX.a[2]} − ${LB1_MATRIX.b[2]}) · ${z}`,
      `Option B liegt vorne, wenn 2 · Gewicht > ${2 * s + z}.`,
      `<strong>Gewicht ${criteria[1]} = ${needed}</strong>`,
    ],
  };
});
