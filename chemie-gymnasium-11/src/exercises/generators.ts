import {
  AMINO_ACIDS,
  ANTACIDS,
  ENERGY_FACTORS,
  MOLAR_MASS,
  SPECIFIC_ROTATION,
  acidMassMg,
  ascorbicAcidMg,
  energyKj,
  energyShare,
  maxStereoisomers,
  neutralisedMmol,
  peptideMass,
  rotationAngle,
} from "../chemistry/model";
import { numberField, withSlips } from "../curriculum/helpers";
import type { DifficultyLevel, ExerciseGenerator, ExerciseTask } from "../model/types";
import { fmt } from "./format";
import type { Rng } from "./rng";

/**
 * Numeric exercises of Chemie 11. Level 1 gives the relationship and the
 * values; Level 2 asks the same chemistry in a transfer situation, so the
 * level changes the task and not only its wording.
 */
function generator(id: string, make: (rng: Rng, level: DifficultyLevel) => ExerciseTask): ExerciseGenerator {
  return { id, make: (rng, level) => make(rng, level) };
}

const n = (value: number, digits = 2) => fmt(value, digits);

/** LB 1: mean of a measurement series and the systematic deviation. */
export const measurementSeries = generator("messreihe-auswerten", (rng, level) => {
  const truth = rng.pick([8.0, 9.0, 10.0, 12.0]);
  const bias = level === 1 ? 0 : rng.pick([0.2, 0.3, 0.4]);
  const noise = rng.shuffle([0.1, -0.1, 0.2, -0.2]);
  const values = noise.map((p) => truth + bias + p * rng.pick([0.5, 1]));
  const mean = values.reduce((s, x) => s + x, 0) / values.length;
  if (level === 1) {
    return {
      prompt: "Vier Gruppen titrieren dieselbe Probe. Berechne den Mittelwert des Verbrauchs.",
      given: [`Messwerte: ${values.map((x) => `${n(x, 2)} mL`).join(" · ")}`],
      formulaHint: "Mittelwert = Summe der Messwerte ÷ Anzahl der Messwerte",
      fields: [withSlips(numberField("V̄ =", mean, "mL", 2), [values.reduce((s, x) => s + x, 0), "Du hast die Summe angegeben. Teile noch durch die Anzahl der Werte."])],
      steps: [
        `Summe: ${values.map((x) => n(x, 2)).join(" + ")} = ${n(values.reduce((s, x) => s + x, 0), 2)} mL`,
        "Es sind vier Messwerte.",
        `<strong>V̄ = ${n(mean, 2)} mL</strong>`,
      ],
    };
  }
  return {
    prompt: `Der wahre Verbrauch einer Kontrollprobe beträgt ${n(truth, 1)} mL. Eine Gruppe liest jede Bürette schräg von oben ab. Um wie viel mL liegt ihr Mittelwert über dem wahren Wert?`,
    given: [`Messwerte: ${values.map((x) => `${n(x, 2)} mL`).join(" · ")}`],
    fields: [withSlips(numberField("Abweichung =", mean - truth, "mL", 2), [mean, "Das ist der Mittelwert. Ziehe noch den wahren Wert ab."])],
    steps: [
      `Mittelwert: ${n(mean, 2)} mL`,
      `Abweichung: ${n(mean, 2)} mL − ${n(truth, 1)} mL`,
      `<strong>${n(mean - truth, 2)} mL; alle Werte sind in dieselbe Richtung verschoben: ein systematischer Fehler.</strong>`,
    ],
  };
});

/** LB 1: weighted decision matrix. */
export const decisionMatrix = generator("matrix-rechnen", (rng, level) => {
  const h = rng.int(1, 3);
  const e = rng.int(level === 1 ? 0 : 1, 3);
  if (level === 1) {
    const c = rng.int(0, 3);
    const a = 5 * h + 4 * e + 2 * c;
    return {
      prompt: "Berechne die gewichtete Punktsumme von Pausenbrot A (Gesundheit 5, Umwelt 4, Kosten 2 Punkte).",
      given: [`Gewichte: Gesundheit ${h}, Umwelt ${e}, Kosten ${c}`],
      formulaHint: "Summe = Σ (Punkte · Gewicht)",
      fields: [withSlips(numberField("Summe A =", a, "Punkte", 0), [11, "Du hast die Gewichte nicht berücksichtigt."])],
      steps: [`5 · ${h} + 4 · ${e} + 2 · ${c}`, `${5 * h} + ${4 * e} + ${2 * c}`, `<strong>${a} Punkte</strong>`],
    };
  }
  const c = Math.floor(h + e / 3 + 1e-9) + 1;
  return {
    prompt: `Pausenbrot A erhält 5, 4 und 2 Punkte, Pausenbrot B 2, 3 und 5 Punkte für Gesundheit, Umwelt und Kosten. Gesundheit zählt ${h}-fach, Umwelt ${e}-fach. Welches ganzzahlige Gewicht braucht das Kriterium Kosten mindestens, damit B vorne liegt?`,
    given: [],
    fields: [numberField("Gewicht Kosten ≥", c, "", 0)],
    steps: [
      `A − B = 3 · ${h} + 1 · ${e} − 3 · Kostengewicht`,
      `B liegt vorne, wenn 3 · Kostengewicht > ${3 * h + e}.`,
      `<strong>Kostengewicht ${c}</strong>`,
    ],
  };
});

/** LB 2: pH and pOH. */
export const phPoh = generator("ph-poh", (rng, level) => {
  if (level === 1) {
    const ph = rng.stepped(2, 6.5, 0.1);
    return {
      prompt: "Ein Fruchtsaft hat bei 25 °C den angegebenen pH-Wert. Berechne den pOH-Wert.",
      given: [`pH = ${n(ph, 1)}`],
      formulaHint: "pH + pOH = 14 (bei 25 °C)",
      fields: [withSlips(numberField("pOH =", 14 - ph, "", 1), [ph, "Das ist der pH-Wert. Ziehe ihn von 14 ab."])],
      steps: ["pOH = 14 − pH", `pOH = 14 − ${n(ph, 1)}`, `<strong>pOH = ${n(14 - ph, 1)}</strong>`],
    };
  }
  const k = rng.int(2, 5);
  return {
    prompt: `Eine Seifenlösung enthält Hydroxid-Ionen der Konzentration c(OH⁻) = 10<sup>−${k}</sup> mol/L. Welchen pH-Wert hat sie bei 25 °C?`,
    given: [],
    fields: [withSlips(numberField("pH =", 14 - k, "", 0), [k, "Das ist der pOH-Wert. Rechne noch pH = 14 − pOH."])],
    steps: [`pOH = −lg c(OH⁻) = ${k}`, `pH = 14 − ${k}`, `<strong>pH = ${14 - k}</strong>`],
  };
});

/** LB 2: acid content by titration with sodium hydroxide. */
export const acidContent = generator("saeuregehalt", (rng, level) => {
  const volume = rng.stepped(5, 12, 0.1);
  if (level === 1) {
    const m = acidMassMg(0.1, volume, 1, MOLAR_MASS.ethanoicAcid);
    return {
      prompt: "Eine Essigprobe wird mit Natronlauge titriert. Berechne die Masse an Ethansäure in der Probe.",
      given: [`c(NaOH) = 0,100 mol/L`, `V(NaOH) = ${n(volume, 1)} mL`, `M(Ethansäure) = ${n(MOLAR_MASS.ethanoicAcid)} g/mol`, "Ethansäure gibt ein Proton ab."],
      formulaHint: "n(Säure) = c(NaOH) · V(NaOH); m = n · M (mmol · g/mol = mg)",
      fields: [withSlips(numberField("m =", m, "mg", 1), [0.1 * volume, "Das ist die Stoffmenge in mmol. Multipliziere noch mit der molaren Masse."])],
      steps: [`n = 0,100 mol/L · ${n(volume, 1)} mL = ${n(0.1 * volume, 2)} mmol`, `m = ${n(0.1 * volume, 2)} mmol · ${n(MOLAR_MASS.ethanoicAcid)} g/mol`, `<strong>m = ${n(m, 1)} mg</strong>`],
    };
  }
  const m = acidMassMg(0.1, volume, 3, MOLAR_MASS.citricAcid);
  return {
    prompt: "Eine Probe Zitronensaft verbraucht bei der Titration mit Natronlauge bis zum Umschlag von Phenolphthalein das angegebene Volumen. Citronensäure gibt dabei drei Protonen ab. Welche Masse Citronensäure enthält die Probe?",
    given: [`c(NaOH) = 0,100 mol/L`, `V(NaOH) = ${n(volume, 1)} mL`, `M(Citronensäure) = ${n(MOLAR_MASS.citricAcid)} g/mol`],
    fields: [withSlips(numberField("m =", m, "mg", 1), [acidMassMg(0.1, volume, 1, MOLAR_MASS.citricAcid), "Ein Citronensäure-Molekül neutralisiert drei Hydroxid-Ionen. Teile die Stoffmenge durch 3."])],
    steps: [`n(OH⁻) = ${n(0.1 * volume, 2)} mmol`, `n(Citronensäure) = ${n(0.1 * volume, 2)} mmol ÷ 3 = ${n((0.1 * volume) / 3, 3)} mmol`, `<strong>m = ${n(m, 1)} mg</strong>`],
  };
});

/** LB 2: vitamin C by iodometry. */
export const vitaminC = generator("vitamin-c", (rng, level) => {
  const volume = rng.stepped(5, 14, 0.1);
  const m = ascorbicAcidMg(0.005, volume);
  if (level === 1) {
    return {
      prompt: "Ascorbinsäure reagiert mit Iod im Stoffmengenverhältnis 1 : 1. Berechne die Masse an Vitamin C in der titrierten Probe.",
      given: [`c(I₂) = 0,005 mol/L`, `V(I₂) = ${n(volume, 1)} mL`, `M(Ascorbinsäure) = ${n(MOLAR_MASS.ascorbicAcid)} g/mol`],
      formulaHint: "n(Ascorbinsäure) = n(I₂) = c · V; m = n · M",
      fields: [withSlips(numberField("m =", m, "mg", 2), [0.005 * volume, "Das ist die Stoffmenge in mmol. Multipliziere noch mit M."])],
      steps: [`n(I₂) = 0,005 mol/L · ${n(volume, 1)} mL = ${n(0.005 * volume, 4)} mmol`, `m = ${n(0.005 * volume, 4)} mmol · ${n(MOLAR_MASS.ascorbicAcid)} g/mol`, `<strong>m = ${n(m, 2)} mg</strong>`],
    };
  }
  return {
    prompt: "Für eine Titration werden 20,0 mL Orangensaft entnommen. Wie viel Milligramm Vitamin C enthalten 100 mL dieses Saftes?",
    given: [`c(I₂) = 0,005 mol/L`, `V(I₂) = ${n(volume, 1)} mL`, `M(Ascorbinsäure) = ${n(MOLAR_MASS.ascorbicAcid)} g/mol`],
    fields: [withSlips(numberField("m(100 mL) =", 5 * m, "mg", 1), [m, "Das ist die Masse in 20 mL. Rechne auf 100 mL hoch."])],
    steps: [`In 20,0 mL: m = ${n(m, 2)} mg`, "100 mL sind das Fünffache.", `<strong>m = ${n(5 * m, 1)} mg pro 100 mL</strong>`],
  };
});

/** LB 2: retention factor. */
export const rfValue = generator("rf-wert", (rng, level) => {
  const front = rng.pick([6, 8, 10, 12]);
  const k = rng.int(3, 17);
  const rf = k / 20;
  const spot = (k * front) / 20;
  if (level === 1) {
    return {
      prompt: "Berechne den Rf-Wert des Farbstoffflecks.",
      given: [`Laufstrecke des Flecks: ${n(spot, 1)} cm`, `Laufstrecke der Front: ${n(front, 1)} cm`],
      formulaHint: "Rf = Laufstrecke der Substanz ÷ Laufstrecke des Fließmittels (beide ab Startlinie)",
      fields: [withSlips(numberField("Rf =", rf, "", 2), [front / spot, "Du hast den Bruch umgedreht. Rf liegt immer zwischen 0 und 1."])],
      steps: ["Rf = Fleck ÷ Front", `Rf = ${n(spot, 1)} cm ÷ ${n(front, 1)} cm`, `<strong>Rf = ${n(rf, 2)}</strong>`],
    };
  }
  return {
    prompt: `Ein Farbstoff hat mit diesem Fließmittel den Rf-Wert ${n(rf, 2)}. Die Front ist ${n(front, 1)} cm weit gelaufen. In welcher Höhe über der Startlinie erwartest du den Fleck, wenn die Probe diesen Farbstoff enthält?`,
    given: [],
    fields: [withSlips(numberField("Laufstrecke =", spot, "cm", 1), [front - spot, "Gemessen wird von der Startlinie aus, nicht von der Front."])],
    steps: ["Laufstrecke = Rf · Front", `${n(rf, 2)} · ${n(front, 1)} cm`, `<strong>${n(spot, 1)} cm</strong>`],
  };
});

const ROTATION_CASES = [
  { name: "Saccharose", specific: SPECIFIC_ROTATION.sucrose },
  { name: "D-Glucose (Gleichgewicht)", specific: SPECIFIC_ROTATION.glucoseEquilibrium },
  { name: "D-Fructose (Gleichgewicht)", specific: SPECIFIC_ROTATION.fructoseEquilibrium },
];

/** LB 2: Biot's law. */
export const biot = generator("biot", (rng, level) => {
  const sugar = rng.pick(ROTATION_CASES);
  const beta = rng.stepped(0.05, 0.25, 0.01);
  const length = rng.pick([1, 2]);
  const alpha = rotationAngle(sugar.specific, beta, length);
  if (level === 1) {
    return {
      prompt: `Berechne den Drehwinkel einer ${sugar.name}-Lösung im Polarimeter.`,
      given: [`[α] = ${n(sugar.specific, 1)} °·mL/(g·dm)`, `β = ${n(beta, 2)} g/mL`, `l = ${length} dm`],
      formulaHint: "Biot-Gesetz: α = [α] · β · l",
      fields: [withSlips(numberField("α =", alpha, "°", 2), [sugar.specific * beta, "Die Rohrlänge fehlt noch als Faktor."], [-alpha, "Achte auf das Vorzeichen des spezifischen Drehwinkels."])],
      steps: ["α = [α] · β · l", `α = ${n(sugar.specific, 1)} · ${n(beta, 2)} · ${length}`, `<strong>α = ${n(alpha, 2)}°</strong>`],
    };
  }
  const shown = Number(alpha.toFixed(2));
  return {
    prompt: `Eine ${sugar.name}-Lösung unbekannter Konzentration dreht im ${length}-dm-Rohr um ${n(shown, 2)}°. Berechne die Massenkonzentration β.`,
    given: [`[α] = ${n(sugar.specific, 1)} °·mL/(g·dm)`],
    fields: [withSlips(numberField("β =", shown / (sugar.specific * length), "g/mL", 3), [shown * sugar.specific * length, "Löse α = [α] · β · l nach β auf: Teile durch [α] · l."])],
    steps: ["β = α ÷ ([α] · l)", `β = ${n(shown, 2)} ÷ (${n(sugar.specific, 1)} · ${length})`, `<strong>β = ${n(shown / (sugar.specific * length), 3)} g/mL</strong>`],
  };
});

/** LB 2: anomer equilibrium from optical rotation (model sugars with given values). */
export const anomerShare = generator("anomere", (rng, level) => {
  const a = SPECIFIC_ROTATION.alphaGlucose;
  const b = SPECIFIC_ROTATION.betaGlucose;
  if (level === 1) {
    const share = rng.int(30, 45);
    const eq = b + (share / 100) * (a - b);
    const shown = Number(eq.toFixed(1));
    return {
      prompt: "Eine Glucose-Lösung hat nach der Mutarotation den angegebenen spezifischen Drehwinkel. Berechne den Anteil des α-Anomers.",
      given: [`[α] von α-D-Glucopyranose: +${n(a, 1)}`, `[α] von β-D-Glucopyranose: +${n(b, 1)}`, `[α] der Lösung: +${n(shown, 1)}`],
      formulaHint: "Anteil α = ([α]Lösung − [α]β) ÷ ([α]α − [α]β)",
      fields: [withSlips(numberField("Anteil α =", (100 * (shown - b)) / (a - b), "%", 1), [100 - (100 * (shown - b)) / (a - b), "Das ist der Anteil des β-Anomers."])],
      steps: [`Abstand zur β-Form: ${n(shown, 1)} − ${n(b, 1)} = ${n(shown - b, 1)}`, `Gesamtabstand: ${n(a, 1)} − ${n(b, 1)} = ${n(a - b, 1)}`, `<strong>Anteil α = ${n((100 * (shown - b)) / (a - b), 1)} %</strong>`],
    };
  }
  const share = rng.int(20, 60);
  const eq = b + (share / 100) * (a - b);
  return {
    prompt: `Ein Lehrbuchmodell nimmt an, dass im Gleichgewicht ${share} % α- und ${100 - share} % β-D-Glucopyranose vorliegen. Welchen spezifischen Drehwinkel müsste die Lösung dann zeigen? Der Anteil der offenkettigen Form ist vernachlässigbar.`,
    given: [`[α] von α-D-Glucopyranose: +${n(a, 1)}`, `[α] von β-D-Glucopyranose: +${n(b, 1)}`],
    fields: [withSlips(numberField("[α] =", eq, "", 1), [(a + b) / 2, "Die Anomere liegen nicht im Verhältnis 1 : 1 vor. Gewichte mit den Anteilen."])],
    steps: [`[α] = ${share} % · ${n(a, 1)} + ${100 - share} % · ${n(b, 1)}`, `= ${n((share / 100) * a, 2)} + ${n(((100 - share) / 100) * b, 2)}`, `<strong>[α] = +${n(eq, 1)}</strong>`],
  };
});

const STEREO_CASES = [
  { name: "Milchsäure", centres: 1, kind: "" },
  { name: "Glycerinaldehyd", centres: 1, kind: "" },
  { name: "eine offenkettige Aldotetrose", centres: 2, kind: "Aldotetrosen" },
  { name: "eine offenkettige Aldopentose", centres: 3, kind: "Aldopentosen" },
  { name: "eine offenkettige Aldohexose wie Glucose", centres: 4, kind: "Aldohexosen" },
  { name: "eine offenkettige Ketohexose wie Fructose", centres: 3, kind: "Ketohexosen" },
];

/** LB 2: number of stereoisomers. */
export const stereoisomers = generator("stereoisomere", (rng, level) => {
  if (level === 1) {
    const c = rng.pick(STEREO_CASES);
    return {
      prompt: `${c.name[0].toUpperCase()}${c.name.slice(1)} hat ${c.centres === 1 ? "ein asymmetrisches C-Atom" : `${c.centres} asymmetrische C-Atome`}. Wie viele Stereoisomere gibt es höchstens?`,
      given: [],
      formulaHint: "Höchstzahl der Stereoisomere = 2<sup>n</sup> bei n Stereozentren",
      fields: [withSlips(numberField("Anzahl =", maxStereoisomers(c.centres), "", 0), [2 * c.centres, "Nicht 2 · n: Jedes Stereozentrum verdoppelt die Zahl der Möglichkeiten."])],
      steps: [`n = ${c.centres}`, `2<sup>${c.centres}</sup>`, `<strong>${maxStereoisomers(c.centres)} Stereoisomere</strong>`],
    };
  }
  const c = rng.pick(STEREO_CASES.filter((s) => s.kind));
  const d = maxStereoisomers(c.centres) / 2;
  return {
    prompt: `Wie viele verschiedene D-${c.kind} gibt es? Überlege, welches C-Atom über D oder L entscheidet.`,
    given: [`${c.kind} haben in der offenkettigen Form ${c.centres} Stereozentren.`],
    fields: [withSlips(numberField("D-Formen =", d, "", 0), [2 * d, "Das ist die Zahl aller Stereoisomere. Nur die Hälfte hat am untersten Stereozentrum die OH-Gruppe rechts."])],
    steps: [`Alle Stereoisomere: 2<sup>${c.centres}</sup> = ${2 * d}`, "Je ein D- und ein L-Isomer sind Enantiomere.", `<strong>${d} D-${c.kind}</strong>`],
  };
});

/** LB 2: molar mass of peptides. */
export const peptide = generator("peptidmasse", (rng, level) => {
  const count = level === 1 ? 2 : rng.int(3, 4);
  const blocks = Array.from({ length: count }, () => rng.pick(AMINO_ACIDS));
  const masses = blocks.map((b) => b.molarMass);
  const m = peptideMass(masses);
  const name = blocks.map((b) => b.short).join("-");
  return {
    prompt: level === 1
      ? `Berechne die molare Masse des Dipeptids ${name}.`
      : `Ein Peptid mit der Sequenz ${name} wird in einer Modellrechnung aufgebaut. Welche molare Masse hat es?`,
    given: [...blocks.map((b) => `M(${b.name}) = ${n(b.molarMass)} g/mol`), "M(H₂O) = 18,02 g/mol"],
    formulaHint: "Bei jeder Peptidbindung wird ein Wassermolekül abgespalten.",
    fields: [withSlips(numberField("M =", m, "g/mol", 2), [masses.reduce((s, x) => s + x, 0), "Ziehe pro Peptidbindung ein Wassermolekül ab."])],
    steps: [`Summe der Bausteine: ${n(masses.reduce((s, x) => s + x, 0))} g/mol`, `${count - 1} Peptidbindungen: − ${count - 1} · 18,02 g/mol`, `<strong>M = ${n(m)} g/mol</strong>`],
  };
});

/** LB 2: energy from a nutrition label. */
export const nutrition = generator("naehrwert", (rng, level) => {
  const carb = rng.int(5, 70);
  const fat = rng.int(1, 35);
  const protein = rng.int(2, 25);
  const nutrients = { carbohydrate: carb, fat, protein };
  const total = energyKj(nutrients);
  if (level === 1) {
    return {
      prompt: "Berechne den Energiegehalt von 100 g des Lebensmittels aus der Nährwerttabelle.",
      given: [`Kohlenhydrate ${carb} g · Fett ${fat} g · Eiweiß ${protein} g`],
      formulaHint: `E = ${ENERGY_FACTORS.carbohydrate} kJ/g · m(KH) + ${ENERGY_FACTORS.fat} kJ/g · m(Fett) + ${ENERGY_FACTORS.protein} kJ/g · m(Eiweiß)`,
      fields: [withSlips(numberField("E =", total, "kJ", 0), [17 * (carb + fat + protein), "Fett liefert 37 kJ/g, nicht 17 kJ/g."])],
      steps: [`${17 * carb} kJ + ${37 * fat} kJ + ${17 * protein} kJ`, "Ballaststoffe und Wasser sind hier nicht angegeben.", `<strong>E = ${total} kJ</strong>`],
    };
  }
  const share = energyShare(nutrients, "fat");
  return {
    prompt: "Welcher Anteil der Energie dieses Lebensmittels stammt aus Fett? Vergleiche mit dem Massenanteil.",
    given: [`Pro 100 g: Kohlenhydrate ${carb} g · Fett ${fat} g · Eiweiß ${protein} g`],
    fields: [withSlips(numberField("Energieanteil Fett =", share, "%", 1), [fat, "Das ist der Massenanteil. Fett liefert pro Gramm mehr als doppelt so viel Energie."])],
    steps: [`E(Fett) = 37 kJ/g · ${fat} g = ${37 * fat} kJ`, `E(gesamt) = ${total} kJ`, `<strong>Energieanteil Fett = ${n(share, 1)} % (Massenanteil ${fat} %)</strong>`],
  };
});

/** LB 2: free sugars and daily energy. */
export const freeSugar = generator("freier-zucker", (rng, level) => {
  const sugar = rng.int(8, 40);
  if (level === 1) {
    return {
      prompt: "Ein Getränk enthält die angegebene Masse an Zucker. Wie viel Energie liefert dieser Zucker?",
      given: [`m(Zucker) = ${sugar} g`, "Kohlenhydrate: 17 kJ/g"],
      formulaHint: "E = 17 kJ/g · m",
      fields: [withSlips(numberField("E =", 17 * sugar, "kJ", 0), [37 * sugar, "Zucker ist ein Kohlenhydrat: 17 kJ/g."])],
      steps: ["E = 17 kJ/g · m", `E = 17 kJ/g · ${sugar} g`, `<strong>E = ${17 * sugar} kJ</strong>`],
    };
  }
  const daily = rng.pick([8000, 9000, 10000, 11000]);
  const share = (100 * 17 * sugar) / daily;
  return {
    prompt: `Eine Jugendliche hat einen Energiebedarf von ${n(daily, 0)} kJ pro Tag. Sie trinkt eine Flasche Limonade mit ${sugar} g Zucker. Welcher Anteil ihres täglichen Energiebedarfs ist das? Die WHO empfiehlt, weniger als 10 % der Energie aus freiem Zucker aufzunehmen.`,
    given: ["Kohlenhydrate: 17 kJ/g"],
    fields: [withSlips(numberField("Anteil =", share, "%", 1), [(100 * sugar) / daily, "Rechne zuerst die Masse in Energie um."])],
    steps: [`E = 17 kJ/g · ${sugar} g = ${17 * sugar} kJ`, `${17 * sugar} kJ ÷ ${n(daily, 0)} kJ`, `<strong>${n(share, 1)} % des Tagesbedarfs</strong>`],
  };
});

/** LB 3.1: pH of gastric juice. */
export const gastricPh = generator("magen-ph", (rng, level) => {
  if (level === 1) {
    const k = rng.int(1, 4);
    return {
      prompt: "Berechne den pH-Wert des Magensaftes aus der Konzentration der Oxonium-Ionen.",
      given: [`c(H₃O⁺) = 10<sup>−${k}</sup> mol/L`],
      formulaHint: "pH = −lg c(H₃O⁺)",
      fields: [withSlips(numberField("pH =", k, "", 0), [14 - k, "Das wäre der pOH-Wert einer Lösung mit diesem pH."])],
      steps: ["pH = −lg c(H₃O⁺)", `pH = −lg 10<sup>−${k}</sup>`, `<strong>pH = ${k}</strong>`],
    };
  }
  const factor = rng.pick([10, 100, 1000]);
  const steps = Math.log10(factor);
  const start = rng.int(1, 2);
  return {
    prompt: `Ein Protonenpumpen-Hemmer senkt die Konzentration der Oxonium-Ionen im Magensaft auf ein ${factor === 10 ? "Zehntel" : factor === 100 ? "Hundertstel" : "Tausendstel"}. Vorher lag der pH-Wert bei ${start}. Welcher pH-Wert stellt sich ein?`,
    given: [],
    fields: [withSlips(numberField("pH =", start + steps, "", 0), [start - steps, "Weniger Oxonium-Ionen bedeuten einen höheren pH-Wert."])],
    steps: [`c sinkt um den Faktor ${factor} = 10<sup>${steps}</sup>.`, `Der pH-Wert steigt um ${steps}.`, `<strong>pH = ${start + steps}</strong>`],
  };
});

/** LB 3.1: neutralising capacity of antacids. */
export const antacid = generator("antazida-rechnen", (rng, level) => {
  const a = rng.pick(ANTACIDS);
  if (level === 1) {
    const mass = rng.int(4, 20) * 50;
    const mmol = neutralisedMmol(a, mass);
    return {
      prompt: `Wie viel Oxonium-Ionen neutralisiert eine Kautablette mit ${mass} mg ${a.name}?`,
      given: [a.equation, `M(${a.formula}) = ${n(a.molarMass)} g/mol`],
      formulaHint: "n(Antazidum) = m ÷ M; n(H₃O⁺) = Faktor aus der Gleichung · n(Antazidum)",
      fields: [withSlips(numberField("n(H₃O⁺) =", mmol, "mmol", 2), [mass / a.molarMass, "Lies in der Gleichung ab, wie viele H₃O⁺ eine Formeleinheit aufnimmt."])],
      steps: [`n(${a.formula}) = ${mass} mg ÷ ${n(a.molarMass)} g/mol = ${n(mass / a.molarMass, 2)} mmol`, `Faktor ${a.protons} laut Gleichung`, `<strong>n(H₃O⁺) = ${n(mmol, 2)} mmol</strong>`],
    };
  }
  const target = rng.int(5, 20);
  const mass = (target * a.molarMass) / a.protons;
  return {
    prompt: `Ein Magen enthält bei Sodbrennen etwa ${target} mmol überschüssige Oxonium-Ionen. Welche Masse ${a.name} neutralisiert diese Menge vollständig?`,
    given: [a.equation, `M(${a.formula}) = ${n(a.molarMass)} g/mol`],
    fields: [withSlips(numberField("m =", mass, "mg", 0), [target * a.molarMass, "Eine Formeleinheit nimmt mehr als ein Oxonium-Ion auf. Teile durch den Faktor aus der Gleichung."])],
    steps: [`n(${a.formula}) = ${target} mmol ÷ ${a.protons} = ${n(target / a.protons, 2)} mmol`, `m = n · M = ${n(target / a.protons, 2)} mmol · ${n(a.molarMass)} g/mol`, `<strong>m = ${n(mass, 0)} mg</strong>`],
  };
});

/** LB 3.2: content of acetylsalicylic acid by titration. */
export const assContent = generator("ass-gehalt", (rng, level) => {
  const declared = rng.pick([100, 300, 500]);
  const purity = level === 1 ? 1 : rng.stepped(0.9, 1.04, 0.01);
  const volume = Number(((declared * purity) / (0.1 * MOLAR_MASS.ass)).toFixed(1));
  const m = acidMassMg(0.1, volume, 1, MOLAR_MASS.ass);
  if (level === 1) {
    return {
      prompt: "Eine Schmerztablette wird in Ethanol gelöst und mit Natronlauge titriert. Die Carboxygruppe der ASS reagiert im Verhältnis 1 : 1. Berechne die Masse an ASS.",
      given: [`c(NaOH) = 0,100 mol/L`, `V(NaOH) = ${n(volume, 1)} mL`, `M(ASS) = ${n(MOLAR_MASS.ass)} g/mol`],
      formulaHint: "n(ASS) = c(NaOH) · V(NaOH); m = n · M",
      fields: [withSlips(numberField("m(ASS) =", m, "mg", 0), [0.1 * volume, "Das ist die Stoffmenge in mmol. Multipliziere noch mit M."])],
      steps: [`n = 0,100 mol/L · ${n(volume, 1)} mL = ${n(0.1 * volume, 2)} mmol`, `m = ${n(0.1 * volume, 2)} mmol · ${n(MOLAR_MASS.ass)} g/mol`, `<strong>m(ASS) = ${n(m, 0)} mg</strong>`],
    };
  }
  return {
    prompt: `Auf der Packung stehen ${declared} mg ASS pro Tablette. Eine Gruppe titriert eine Tablette mit Natronlauge. Wie viel Prozent der angegebenen Masse hat sie gefunden?`,
    given: [`c(NaOH) = 0,100 mol/L`, `V(NaOH) = ${n(volume, 1)} mL`, `M(ASS) = ${n(MOLAR_MASS.ass)} g/mol`],
    fields: [withSlips(numberField("Gehalt =", (100 * m) / declared, "%", 1), [m, "Das ist die gefundene Masse in mg. Setze sie ins Verhältnis zur Angabe."])],
    steps: [`m(ASS) = 0,100 · ${n(volume, 1)} · ${n(MOLAR_MASS.ass)} mg = ${n(m, 1)} mg`, `${n(m, 1)} mg ÷ ${declared} mg`, `<strong>${n((100 * m) / declared, 1)} % der Angabe</strong>`],
  };
});
