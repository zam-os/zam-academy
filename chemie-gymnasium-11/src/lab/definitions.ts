import {
  AMINO_ACIDS,
  ANTACIDS,
  DOSAGE_FORMS,
  EFFECT_THRESHOLD,
  ELAIDIC_ACID,
  FATTY_ACIDS,
  MOLAR_MASS,
  SPECIFIC_ROTATION,
  acidMassMg,
  alphaAnomerShare,
  ascorbicAcidMg,
  bloodLevel,
  energyKj,
  energyShare,
  enzymeRate,
  neutralisedMmol,
  pHFromOxonium,
  peptideMass,
  rotationAngle,
} from "../chemistry/model";
import { fmt } from "../exercises/format";
import type {
  ChoiceParam,
  LabDefinition,
  LabGoal,
  LabKind,
  LabReadout,
  LabValues,
  RangeParam,
} from "../model/types";
import { Plot, arrow, circle, clipped, infoBox, line, open, path, polyline, rect, text } from "./svg";

const choice = (key: string, label: string, labels: readonly string[], value = 0): ChoiceParam => ({
  type: "choice",
  key,
  label,
  options: labels.map((entry, index) => ({ value: index, label: entry })),
  value,
});

const range = (
  key: string,
  label: string,
  min: number,
  max: number,
  value: number,
  step = 1,
  unit = "",
): RangeParam => ({
  type: "range",
  key,
  label,
  min,
  max,
  value,
  step,
  unit,
  digits: step < 1 ? (step < 0.1 ? 2 : 1) : 0,
});

const read = (
  key: string,
  label: string,
  compute: LabReadout["compute"],
  unit = "",
  digits = 2,
): LabReadout => ({ key, label, compute, unit, digits, emphasis: true });

const goal = (id: string, text: string, check: LabGoal["check"]): LabGoal => ({ id, text, check });

const near = (a: number, b: number, eps = 1e-6) => Math.abs(a - b) < eps;

export interface ExperimentCase {
  name: string;
  observation: string;
  answer: number;
}

export interface Experiment {
  title: string;
  options: string[];
  cases: ExperimentCase[];
}

/** Die Beobachtung erscheint erst, nachdem der Lernende eine Vermutung gewählt und gestartet hat. */
export const EXPERIMENTS: Partial<Record<LabKind, Experiment>> = {
  "gefahrstoffe-c11": {
    title: "Gefahrstoffkennzeichnung auswerten und sicher handeln",
    options: [
      "Zündquellen fernhalten, Reste in den Behälter für organische Lösemittel",
      "Schutzbrille und Schutzhandschuhe, Haut- und Augenkontakt vermeiden",
      "Nie in den Ausguss: Schwermetall-Sammelbehälter",
      "Ohne Kennzeichnung: trotzdem Brille, Reste nach Anweisung der Lehrkraft",
    ],
    cases: [
      {
        name: "Ethanol als Bestandteil eines Fließmittels für die DC (GHS02)",
        observation:
          "GHS02 warnt vor entzündbaren Flüssigkeiten und Dämpfen. Brenner bleiben aus; Reste kommen in den Sammelbehälter für organische Lösemittel.",
        answer: 0,
      },
      {
        name: "Fehling-Lösung II, stark alkalisch (GHS05)",
        observation:
          "GHS05 warnt vor schweren Verätzungen von Haut und Augen. Brille und Handschuhe sind Pflicht; die Lehrkraft nennt den Entsorgungsweg.",
        answer: 1,
      },
      {
        name: "Fehling-Lösung I, kupfersulfathaltig (GHS07, GHS09)",
        observation:
          "Kupfer-Ionen schädigen Wasserorganismen (GHS09). Reste und Niederschlag kommen in den Schwermetall-Sammelbehälter.",
        answer: 2,
      },
      {
        name: "Verdünnte Glucose-Lösung ohne Gefahrstoffkennzeichnung",
        observation:
          "Ohne Piktogramm ist die Lösung kein Gefahrstoff. Im Labor gilt trotzdem die Schutzbrille, und Laborlösungen werden nicht probiert.",
        answer: 3,
      },
    ],
  },
  "nachweise-lebensmittel": {
    title: "Inhaltsstoffe von Lebensmitteln nachweisen",
    options: [
      "Iod-Kaliumiodid-Lösung färbt blauviolett: Stärke",
      "GOD-Teststreifen färbt sich: Glucose",
      "Biuret-Reagenz färbt violett: Proteine",
      "Fettfleck bleibt durchscheinend: Fett",
    ],
    cases: [
      {
        name: "Eine Kartoffelscheibe wird mit Iod-Kaliumiodid-Lösung betropft.",
        observation:
          "Die Schnittfläche färbt sich blauviolett. Iod lagert sich in die Helix der Amylose ein: Die Kartoffel enthält Stärke.",
        answer: 0,
      },
      {
        name: "Ein Teststreifen mit Glucose-Oxidase wird in Apfelsaft getaucht.",
        observation:
          "Das Testfeld verfärbt sich. Glucose-Oxidase setzt nur Glucose um; der Test ist spezifisch für Glucose.",
        answer: 1,
      },
      {
        name: "Verdünntes Eiklar wird mit Natronlauge und wenig Kupfersulfat-Lösung versetzt.",
        observation:
          "Die Lösung färbt sich violett. Kupfer-Ionen bilden mit Peptidbindungen einen violetten Komplex: Eiklar enthält Proteine.",
        answer: 2,
      },
      {
        name: "Eine Walnuss wird auf Filterpapier zerdrückt.",
        observation:
          "Ein durchscheinender Fleck bleibt nach dem Trocknen zurück; Wasser würde verdunsten. Walnüsse enthalten Fett.",
        answer: 3,
      },
    ],
  },
};

function makeExperimentLab(kind: LabKind, intro: string): LabDefinition {
  const exp = EXPERIMENTS[kind]!;
  return {
    kind,
    title: exp.title,
    intro,
    params: [
      choice("case", "Fall / Probe", exp.cases.map((c, i) => `Fall ${i + 1}: ${c.name}`)),
      choice("prediction", "Deine Vermutung", ["Noch nicht gewählt", ...exp.options]),
      { type: "state", key: "observed", value: 0, resetOnChange: true },
    ],
    readouts: [
      read("status", "Versuchsstand", (v) =>
        v.observed === 0
          ? "Vermutung wählen, dann „Modellversuch starten“ klicken."
          : exp.cases[v.case].observation,
      ),
      read("verdict", "Auswertung", (v) =>
        v.observed === 0
          ? "noch nicht geprüft"
          : v.prediction - 1 === exp.cases[v.case].answer
            ? "Vermutung bestätigt"
            : "Vermutung passt nicht – Erklärung vergleichen",
      ),
    ],
    goals: [0, 1, 2].map((i) =>
      goal(
        `case-${i}`,
        `Fall ${i + 1} richtig voraussagen und prüfen`,
        (v) => v.case === i && v.observed === 1 && v.prediction - 1 === exp.cases[i].answer,
      ),
    ),
    actions: [
      {
        id: "run",
        label: "Modellversuch starten",
        apply: (v) => (v.prediction === 0 ? v : { ...v, observed: 1 }),
      },
    ],
  };
}

/** Gültige Werte für Tests der Experiment-Labore. */
export function experimentWitness(kind: LabKind, goalIndex: number): Record<string, number> {
  const exp = EXPERIMENTS[kind]!;
  return { case: goalIndex, prediction: exp.cases[goalIndex].answer + 1, observed: 1 };
}

// ─── Titration (Säure-Base, Redox, ASS) ──────────────────────────────────

interface TitrationSample {
  name: string;
  /** Volume at the equivalence point in mL, on the 0,1-mL grid of the slider. */
  equivalence: number;
}

interface TitrationSpec {
  kind: LabKind;
  title: string;
  intro: string;
  titrant: string;
  indicator: string;
  before: string;
  after: string;
  /** CSS class of the solution before and after the colour change. */
  beforeClass: string;
  afterClass: string;
  max: number;
  samples: TitrationSample[];
  result: (sample: number, volume: number) => string;
}

function titrationLab(spec: TitrationSpec): LabDefinition {
  const changed = (v: LabValues) => v.volume >= spec.samples[v.sample].equivalence - 1e-9;
  const atEndpoint = (v: LabValues, i: number) =>
    v.sample === i && v.volume >= spec.samples[i].equivalence - 1e-9 && v.volume <= spec.samples[i].equivalence + 0.1 + 1e-9;
  return {
    kind: spec.kind,
    title: spec.title,
    intro: spec.intro,
    params: [
      choice("sample", "Probe", spec.samples.map((s) => s.name)),
      range("volume", `Zugetropft: ${spec.titrant}`, 0, spec.max, 0, 0.1, "mL"),
    ],
    readouts: [
      read("colour", `Farbe mit ${spec.indicator}`, (v) => (changed(v) ? spec.after : spec.before)),
      read("result", "Auswertung mit diesem Volumen", (v) => spec.result(v.sample, v.volume)),
      read("hint", "Umschlagpunkt", (v) =>
        !changed(v)
          ? "noch nicht erreicht"
          : atEndpoint(v, v.sample)
            ? "erster bleibender Farbumschlag: hier ablesen"
            : "überschritten: der Wert ist zu groß",
      ),
    ],
    goals: spec.samples.map((sample, i) =>
      goal(`endpoint-${i}`, `${sample.name}: Stoppe genau beim ersten bleibenden Farbumschlag`, (v) => atEndpoint(v, i)),
    ),
    view: {
      render: (v) => {
        const filled = Math.min(1, v.volume / spec.max);
        const colourClass = changed(v) ? spec.afterClass : spec.beforeClass;
        return (
          open(spec.title) +
          // Bürette
          rect(116, 20, 26, 200, "lab-glass") +
          rect(118, 22 + 196 * filled, 22, 196 * (1 - filled), "lab-sol-clear") +
          [0, 1, 2, 3, 4, 5].map((i) => line(116, 22 + i * 39, 126, 22 + i * 39, "lab-guide")).join("") +
          path("M122 220 L129 246 L136 220", "lab-glass") +
          text(150, 40, spec.titrant, "lab-text-small", "start") +
          // Kolben
          path("M104 262 L154 262 L196 324 L62 324 Z", colourClass) +
          path("M104 252 L104 262 L62 324 L196 324 L154 262 L154 252", "lab-glass") +
          text(129, 316, spec.indicator, "lab-text-small", "middle") +
          // Skala des Volumens
          rect(236, 70, 250, 22, "lab-box", 'rx="11"') +
          rect(236, 70, 250 * filled, 22, "lab-fill-a", 'rx="11"') +
          text(361, 60, `V = ${fmt(v.volume, 1)} mL`, "lab-text", "middle") +
          infoBox(246, 140, [
            [spec.samples[v.sample].name, "lab-text"],
            [`Farbe: ${changed(v) ? spec.after : spec.before}`, changed(v) ? "lab-text-ok" : "lab-text-small"],
            [spec.result(v.sample, v.volume), "lab-text-small"],
          ]) +
          "</svg>"
        );
      },
    },
  };
}

const ACID_SAMPLES = [
  { name: "1,00 mL Haushaltsessig (Ethansäure, 1 H⁺)", equivalence: 8.3, protons: 1, molarMass: MOLAR_MASS.ethanoicAcid, acid: "Ethansäure" },
  { name: "1,00 mL Zitronensaft (Citronensäure, 3 H⁺)", equivalence: 7.8, protons: 3, molarMass: MOLAR_MASS.citricAcid, acid: "Citronensäure" },
  { name: "20,0 mL Molke (Milchsäure, 1 H⁺)", equivalence: 4.4, protons: 1, molarMass: MOLAR_MASS.lacticAcid, acid: "Milchsäure" },
];

const VITAMIN_C_SAMPLES = [
  { name: "20,0 mL frisch gepresster Orangensaft", equivalence: 10.2 },
  { name: "20,0 mL Orangensaft, drei Tage offen gelagert", equivalence: 7.4 },
  { name: "10,0 mL Lösung einer Vitamin-C-Tablette", equivalence: 11.4 },
];

const ASS_SAMPLES = [
  { name: "Tablette „ASS 500“ (500 mg angegeben)", equivalence: 27.8, declared: 500 },
  { name: "Tablette „ASS 100“ (100 mg angegeben)", equivalence: 5.6, declared: 100 },
  { name: "300 mg Rohprodukt aus der Schulsynthese", equivalence: 15.0, declared: 300 },
];

// ─── Lab views for the other models ──────────────────────────────────────

const MEASUREMENT_PATTERN = [0.9, -0.6, 0.3, -1, 0.5, -0.2, 0.8, -0.7];
const TRUE_VOLUME = 10.0;

function seriesValues(v: LabValues): number[] {
  const bias = v.reading === 1 ? 0.3 : 0;
  return MEASUREMENT_PATTERN.slice(0, v.trials).map((p) => TRUE_VOLUME + bias + v.spread * p);
}

function mean(values: number[]): number {
  return values.reduce((s, x) => s + x, 0) / values.length;
}

const SCORES = { a: [5, 4, 2], b: [2, 3, 5] };
const CRITERIA = ["Gesundheit", "Umwelt", "Kosten"];
const matrixScore = (v: LabValues, option: "a" | "b") =>
  SCORES[option][0] * v.wHealth + SCORES[option][1] * v.wEnv + SCORES[option][2] * v.wCost;

const ELUENTS = [
  { name: "unpolares Fließmittel (Heptan)", rf: [0.05, 0.1] },
  { name: "mittelpolares Gemisch (Heptan und Ethylacetat)", rf: [0.3, 0.65] },
  { name: "sehr polares Fließmittel (Ethanol und Wasser)", rf: [0.88, 0.92] },
];
const FRONT_SPEED = 0.8;

const ROTATION_SUBSTANCES = [
  { name: "Saccharose", specific: SPECIFIC_ROTATION.sucrose },
  { name: "D-Glucose (Gleichgewicht)", specific: SPECIFIC_ROTATION.glucoseEquilibrium },
  { name: "D-Fructose (Gleichgewicht)", specific: SPECIFIC_ROTATION.fructoseEquilibrium },
];

const MUTAROTATION_RATE = 0.04;
function mutarotationAngle(v: LabValues): number {
  const start = v.anomer === 0 ? SPECIFIC_ROTATION.alphaGlucose : SPECIFIC_ROTATION.betaGlucose;
  const eq = SPECIFIC_ROTATION.glucoseEquilibrium;
  return eq + (start - eq) * Math.exp(-MUTAROTATION_RATE * v.minutes);
}

function fattyAcid(v: LabValues) {
  if (v.config === 1) {
    return v.bonds === 1
      ? { ...ELAIDIC_ACID, family: "trans-Fettsäure", essential: false }
      : null;
  }
  return FATTY_ACIDS[v.bonds];
}

const PEPTIDE_CHOICES = ["Glycin", "Alanin", "Wechselnd Glycin und Alanin"];
function peptideMasses(v: LabValues): number[] {
  const gly = AMINO_ACIDS[0].molarMass;
  const ala = AMINO_ACIDS[1].molarMass;
  return Array.from({ length: v.length }, (_, i) =>
    v.unit === 0 ? gly : v.unit === 1 ? ala : i % 2 === 0 ? gly : ala,
  );
}

const ENZYME_PLOT = new Plot(0, 10, 0, 100, { x: 60, y: 24, w: 300, h: 250 });
const INHIBITORS = ["ohne Hemmstoff", "kompetitiver Hemmstoff", "nicht-kompetitiver Hemmstoff (bindet allosterisch)"];

function gastricOxonium(v: LabValues): number {
  const activity = v.activity / 100;
  const factor = v.ppi === 1 ? 0.05 : 1;
  return 0.1 * activity * factor + 0.0001;
}

const COX_DRUGS = ["kein Wirkstoff", "Ibuprofen", "Acetylsalicylsäure (ASS)"];
function coxActivity(v: LabValues): number {
  if (v.drug === 0) return 100;
  if (v.washed === 1 && v.drug === 1) return 100;
  return 100 - 0.9 * v.dose;
}

const LEVEL_PLOT = new Plot(0, 12, 0, 1, { x: 56, y: 24, w: 300, h: 250 });

export const LAB_DEFINITIONS: Record<LabKind, LabDefinition> = {
  // ─── LB 1 ───────────────────────────────────────────────────────────────
  "gefahrstoffe-c11": makeExperimentLab(
    "gefahrstoffe-c11",
    "Wähle eine Laborlösung aus der Lebensmittelanalytik, ordne die passende Maßnahme zu und starte den Check.",
  ),

  "messreihe": {
    kind: "messreihe",
    title: "Messreihe einer Vitamin-C-Titration",
    intro:
      "Acht Gruppen titrieren dieselbe Saftprobe; der wahre Verbrauch beträgt 10,0 mL. Verändere, wie viele Werte du mittelst, wie stark sie zufällig streuen und wie abgelesen wird.",
    params: [
      choice("reading", "Ablesen an der Bürette", ["auf Augenhöhe", "immer schräg von oben (Parallaxe)"]),
      range("trials", "Anzahl der Messwerte n", 1, 8, 2, 1),
      range("spread", "Zufällige Streuung", 0, 0.4, 0.3, 0.1, "mL"),
    ],
    readouts: [
      read("mean", "Mittelwert", (v) => mean(seriesValues(v)), "mL", 2),
      read("deviation", "Abweichung vom wahren Wert", (v) => mean(seriesValues(v)) - TRUE_VOLUME, "mL", 2),
      read("span", "Spannweite der Messwerte", (v) => {
        const values = seriesValues(v);
        return Math.max(...values) - Math.min(...values);
      }, "mL", 2),
      read("verdict", "Bewertung", (v) =>
        v.reading === 1
          ? "Systematischer Fehler: Alle Werte sind in dieselbe Richtung verschoben."
          : v.trials >= 5 && v.spread <= 0.1
            ? "Valide: Mehrere Werte, kleine Streuung, kein systematischer Fehler."
            : v.trials < 3
              ? "Zu wenige Werte, um Ausreißer zu erkennen."
              : "Zufällige Streuung noch groß: Messung verbessern.",
      ),
    ],
    goals: [
      goal("g-bias", "Zeige, dass Ablesen von oben alle Werte verschiebt: Abweichung mindestens 0,3 mL bei Streuung 0 mL", (v) => v.reading === 1 && v.spread === 0),
      goal("g-valid", "Erzeuge eine valide Messreihe: mindestens 5 Werte, Streuung höchstens 0,1 mL, Augenhöhe", (v) => v.reading === 0 && v.trials >= 5 && v.spread <= 0.1 + 1e-9),
      goal("g-random", "Zeige, dass Mittelwertbildung hilft: n = 8 bei Streuung 0,4 mL und Abweichung des Mittelwerts unter 0,01 mL", (v) => v.reading === 0 && v.trials === 8 && near(v.spread, 0.4) && Math.abs(mean(seriesValues(v)) - TRUE_VOLUME) < 0.01),
    ],
    view: {
      render: (v) => {
        const values = seriesValues(v);
        const plot = new Plot(0, 9, 8.8, 11.2, { x: 60, y: 24, w: 300, h: 250 });
        const points = values.map((value, i) => circle(plot.X(i + 1), plot.Y(value), 6, v.reading === 1 ? "lab-point-bad" : "lab-point-a")).join("");
        return (
          open("Messwerte einer Titrationsreihe") +
          plot.grid(1, 1, "Gruppe", "V in mL", 0.4, 0.4) +
          line(plot.X(0), plot.Y(TRUE_VOLUME), plot.X(9), plot.Y(TRUE_VOLUME), "lab-side-ok") +
          line(plot.X(0), plot.Y(mean(values)), plot.X(9), plot.Y(mean(values)), "lab-curve-dashed") +
          points +
          infoBox(380, 70, [
            ["grün: wahrer Wert 10,0 mL", "lab-text-small"],
            ["gestrichelt: Mittelwert", "lab-text-small"],
            [`Mittelwert ${fmt(mean(values), 2)} mL`, "lab-text"],
          ]) +
          "</svg>"
        );
      },
    },
  },

  "bewertungsmatrix": {
    kind: "bewertungsmatrix",
    title: "Bewertungsmatrix für eine Lebensmittelauswahl",
    intro:
      "Eine Klasse vergleicht zwei Pausenbrote mit Punkten von 1 bis 5 (Beispielbewertung): A Vollkornbrot mit Käse und Gemüse, B Croissant mit Nuss-Nougat-Creme. Gewichte die Kriterien und beobachte, wie sich die Entscheidung ändert.",
    params: [
      range("wHealth", "Gewicht Gesundheit", 0, 3, 1, 1),
      range("wEnv", "Gewicht Umwelt", 0, 3, 1, 1),
      range("wCost", "Gewicht Kosten", 0, 3, 1, 1),
    ],
    readouts: [
      read("a", "Summe A (Vollkornbrot)", (v) => matrixScore(v, "a"), "Punkte", 0),
      read("b", "Summe B (Croissant)", (v) => matrixScore(v, "b"), "Punkte", 0),
      read("decision", "Entscheidung", (v) => {
        const d = matrixScore(v, "a") - matrixScore(v, "b");
        return d > 0 ? "A liegt vorne" : d < 0 ? "B liegt vorne" : "Gleichstand";
      }),
    ],
    goals: [
      goal("g-b", "Finde eine Gewichtung, bei der B vorne liegt", (v) => matrixScore(v, "b") > matrixScore(v, "a")),
      goal("g-tie", "Finde eine Gewichtung mit Gleichstand, in der jedes Kriterium zählt", (v) => matrixScore(v, "a") === matrixScore(v, "b") && v.wHealth > 0 && v.wEnv > 0 && v.wCost > 0),
      goal("g-a", "Lass A mit mindestens 8 Punkten Vorsprung gewinnen", (v) => matrixScore(v, "a") - matrixScore(v, "b") >= 8),
    ],
    view: {
      render: (v) => {
        const weights = [v.wHealth, v.wEnv, v.wCost];
        let rows = "";
        CRITERIA.forEach((name, i) => {
          const y = 90 + i * 52;
          rows +=
            text(40, y, name, "lab-text") +
            text(170, y, `× ${weights[i]}`, "lab-text-b") +
            rect(230, y - 22, 26 * SCORES.a[i], 14, "lab-bar-a") +
            rect(230, y - 4, 26 * SCORES.b[i], 14, "lab-bar-b") +
            text(370, y - 11, `A ${SCORES.a[i]}`, "lab-text-small") +
            text(370, y + 7, `B ${SCORES.b[i]}`, "lab-text-small");
        });
        const a = matrixScore(v, "a");
        const b = matrixScore(v, "b");
        return (
          open("Gewichtete Bewertungsmatrix") +
          text(40, 44, "Kriterium", "lab-text-muted") +
          text(170, 44, "Gewicht", "lab-text-muted") +
          text(230, 44, "Punkte (Beispielbewertung)", "lab-text-muted") +
          rows +
          rect(40, 252, 8 * a, 22, "lab-bar-a", 'rx="6"') +
          text(48 + 8 * a, 268, `A: ${a}`, "lab-text", "start") +
          rect(40, 284, 8 * b, 22, "lab-bar-b", 'rx="6"') +
          text(48 + 8 * b, 300, `B: ${b}`, "lab-text", "start") +
          "</svg>"
        );
      },
    },
  },

  // ─── LB 2 ───────────────────────────────────────────────────────────────
  "nachweise-lebensmittel": makeExperimentLab(
    "nachweise-lebensmittel",
    "Wähle eine Probe, sage voraus, welcher Nachweis anspricht, und starte den Modellversuch.",
  ),

  "saeure-base-titration": titrationLab({
    kind: "saeure-base-titration",
    title: "Säuregehalt durch Titration mit Natronlauge",
    intro:
      "Titriere die Probe mit Natronlauge, c(NaOH) = 0,100 mol/L, und Phenolphthalein. Tropfe zu, bis die Lösung gerade bleibend rosa wird, und werte dann aus.",
    titrant: "NaOH, 0,100 mol/L",
    indicator: "Phenolphthalein",
    before: "farblos",
    after: "rosa",
    beforeClass: "lab-sol-clear",
    afterClass: "lab-ind-pink",
    max: 15,
    samples: ACID_SAMPLES,
    result: (i, volume) => {
      const s = ACID_SAMPLES[i];
      const n = 0.1 * volume;
      return `n(OH⁻) = ${fmt(n, 2)} mmol → m(${s.acid}) = ${fmt(acidMassMg(0.1, volume, s.protons, s.molarMass), 1)} mg`;
    },
  }),

  "vitamin-c-titration": titrationLab({
    kind: "vitamin-c-titration",
    title: "Vitamin C durch Redox-Titration mit Iod",
    intro:
      "Titriere die Probe mit Iod-Lösung, c(I₂) = 0,005 mol/L, und Stärke als Indikator. Solange Ascorbinsäure vorhanden ist, wird Iod sofort reduziert. Der erste Überschuss färbt die Lösung blau.",
    titrant: "I₂, 0,005 mol/L",
    indicator: "Stärke",
    before: "farblos bis gelblich",
    after: "blau",
    beforeClass: "lab-sol-yellow",
    afterClass: "lab-sol-deepblue",
    max: 15,
    samples: VITAMIN_C_SAMPLES,
    result: (_i, volume) =>
      `n(I₂) = ${fmt(0.005 * volume, 4)} mmol → m(Vitamin C) = ${fmt(ascorbicAcidMg(0.005, volume), 1)} mg`,
  }),

  "duennschicht": {
    kind: "duennschicht",
    title: "Dünnschichtchromatogramm eines Lebensmittelfarbstoffs",
    intro:
      "Auf Kieselgel (polare stationäre Phase) liegen links ein Gemisch aus zwei Farbstoffen, rechts die Vergleichssubstanz A (Co-Chromatographie). Wähle das Fließmittel und lasse die Front wandern.",
    params: [
      choice("eluent", "Fließmittel (mobile Phase)", ELUENTS.map((e) => e.name), 0),
      range("minutes", "Laufzeit", 0, 10, 0, 1, "min"),
    ],
    readouts: [
      read("front", "Laufstrecke der Front", (v) => FRONT_SPEED * v.minutes, "cm", 1),
      read("rfA", "Rf von Farbstoff A", (v) => (v.minutes === 0 ? "noch kein Lauf" : fmt(ELUENTS[v.eluent].rf[0], 2))),
      read("rfB", "Rf von Farbstoff B", (v) => (v.minutes === 0 ? "noch kein Lauf" : fmt(ELUENTS[v.eluent].rf[1], 2))),
      read("separation", "Trennung", (v) => {
        const [a, b] = ELUENTS[v.eluent].rf;
        if (FRONT_SPEED * v.minutes < 4) return "Front noch zu kurz für eine Auswertung";
        if (a < 0.2 && b < 0.2) return "Beide bleiben am Start: Fließmittel zu unpolar";
        if (a > 0.85) return "Beide laufen mit der Front: Fließmittel zu polar";
        return "Getrennt: Fleck A liegt auf Höhe der Vergleichssubstanz";
      }),
    ],
    goals: [
      goal("g-sep", "Trenne die Farbstoffe deutlich: Front mindestens 6 cm, Rf-Unterschied mindestens 0,2", (v) => {
        const [a, b] = ELUENTS[v.eluent].rf;
        return FRONT_SPEED * v.minutes >= 6 - 1e-9 && b - a >= 0.2;
      }),
      goal("g-polar", "Zeige ein zu polares Fließmittel: Front mindestens 4 cm, beide Rf über 0,85", (v) => v.eluent === 2 && FRONT_SPEED * v.minutes >= 4 - 1e-9),
      goal("g-unpolar", "Zeige ein zu unpolares Fließmittel: Front mindestens 4 cm, beide Rf unter 0,2", (v) => v.eluent === 0 && FRONT_SPEED * v.minutes >= 4 - 1e-9),
    ],
    view: {
      render: (v) => {
        const start = 290;
        const scale = 28; // px per cm
        const front = FRONT_SPEED * v.minutes;
        const [a, b] = ELUENTS[v.eluent].rf;
        const spot = (x: number, rf: number, cls: string) => circle(x, start - rf * front * scale, 9, cls);
        return (
          open("Dünnschichtplatte mit Startlinie, Front und Flecken") +
          rect(140, 40, 200, 280, "lab-paper", 'rx="6"') +
          line(140, start, 340, start, "lab-guide") +
          text(350, start + 4, "Start", "lab-text-small") +
          (front > 0 ? line(140, start - front * scale, 340, start - front * scale, "lab-side-b") + text(350, start - front * scale + 4, `Front ${fmt(front, 1)} cm`, "lab-text-small") : "") +
          spot(200, a, "lab-dye-yellow") +
          spot(200, b, "lab-dye-red") +
          spot(280, a, "lab-dye-yellow") +
          text(200, 312, "Gemisch", "lab-text-small", "middle") +
          text(280, 312, "Vergleich A", "lab-text-small", "middle") +
          infoBox(20, 60, [
            ["Rf = Fleck ÷ Front", "lab-text"],
            [ELUENTS[v.eluent].name.split(" (")[0], "lab-text-small"],
          ]) +
          "</svg>"
        );
      },
    },
  },

  "polarimeter": {
    kind: "polarimeter",
    title: "Polarimeter: Drehwinkel nach dem Biot-Gesetz",
    intro:
      "Linear polarisiertes Licht durchläuft das Probenrohr. Eine optisch aktive Lösung dreht die Schwingungsebene. Stelle Stoff, Massenkonzentration β und Rohrlänge l ein.",
    params: [
      choice("substance", "Gelöster Stoff", ROTATION_SUBSTANCES.map((s) => s.name)),
      choice("length", "Rohrlänge l", ["1 dm", "2 dm"]),
      range("beta", "Massenkonzentration β", 0, 0.3, 0, 0.01, "g/mL"),
    ],
    readouts: [
      read("specific", "Spezifischer Drehwinkel [α]", (v) => ROTATION_SUBSTANCES[v.substance].specific, "°·mL/(g·dm)", 1),
      read("alpha", "Gemessener Drehwinkel α", (v) => rotationAngle(ROTATION_SUBSTANCES[v.substance].specific, v.beta, v.length + 1), "°", 2),
      read("sense", "Drehsinn", (v) =>
        v.beta === 0 ? "keine Drehung" : ROTATION_SUBSTANCES[v.substance].specific > 0 ? "rechtsdrehend (+)" : "linksdrehend (−)",
      ),
    ],
    goals: [
      goal("g-sac", "Saccharose: Erreiche einen Drehwinkel von mindestens +10°", (v) => v.substance === 0 && rotationAngle(SPECIFIC_ROTATION.sucrose, v.beta, v.length + 1) >= 10 - 1e-9),
      goal("g-fru", "Fructose: Erzeuge einen Drehwinkel von −18,48° oder weniger", (v) => v.substance === 2 && rotationAngle(SPECIFIC_ROTATION.fructoseEquilibrium, v.beta, v.length + 1) <= -18.48 + 1e-6),
      goal("g-glc", "Glucose: Stelle mit dem 1-dm-Rohr genau α = +5,27° ein", (v) => v.substance === 1 && v.length === 0 && near(rotationAngle(SPECIFIC_ROTATION.glucoseEquilibrium, v.beta, 1), 5.27, 1e-6)),
    ],
    view: {
      render: (v) => {
        const angle = rotationAngle(ROTATION_SUBSTANCES[v.substance].specific, v.beta, v.length + 1);
        const tube = v.length === 0 ? 110 : 190;
        const rad = (deg: number) => (deg * Math.PI) / 180;
        const pol = (cx: number, deg: number) =>
          line(cx - 30 * Math.sin(rad(deg)), 150 - 30 * Math.cos(rad(deg)), cx + 30 * Math.sin(rad(deg)), 150 + 30 * Math.cos(rad(deg)), "lab-side-a");
        return (
          open("Polarimeter mit Lichtquelle, Polarisator, Probenrohr und Analysator") +
          circle(40, 150, 18, "lab-lamp-on") +
          text(40, 196, "Lampe", "lab-text-small", "middle") +
          arrow(60, 150, 90, 150, "lab-side-b") +
          circle(110, 150, 34, "lab-box") + pol(110, 0) +
          text(110, 206, "Polarisator", "lab-text-small", "middle") +
          rect(156, 128, tube, 44, "lab-tube", 'rx="10"') +
          rect(160, 132, tube - 8, 36, v.beta > 0 ? "lab-sol-clear" : "lab-glass", 'rx="8"') +
          text(156 + tube / 2, 116, `l = ${v.length + 1} dm`, "lab-text-small", "middle") +
          circle(400, 150, 34, "lab-box") + pol(400, angle) + line(400, 112, 400, 120, "lab-guide") +
          text(400, 206, "Analysator", "lab-text-small", "middle") +
          infoBox(40, 260, [
            [`α = [α] · β · l = ${fmt(ROTATION_SUBSTANCES[v.substance].specific, 1)} · ${fmt(v.beta, 2)} · ${v.length + 1} = ${fmt(angle, 2)}°`, "lab-text"],
          ]) +
          "</svg>"
        );
      },
    },
  },

  "mutarotation": {
    kind: "mutarotation",
    title: "Mutarotation von Glucose im Polarimeter",
    intro:
      "Löse reine α- oder β-D-Glucopyranose in Wasser. Über die offenkettige Form stellt sich ein Gleichgewicht der Anomere ein. Verfolge den Drehwinkel über die Zeit.",
    params: [
      choice("anomer", "Eingesetzter Feststoff", ["α-D-Glucopyranose ([α] = +112)", "β-D-Glucopyranose ([α] = +18,7)"]),
      range("minutes", "Zeit nach dem Lösen", 0, 180, 0, 5, "min"),
    ],
    readouts: [
      read("rotation", "Spezifischer Drehwinkel der Lösung", (v) => mutarotationAngle(v), "°·mL/(g·dm)", 1),
      read("alphaShare", "Anteil α-Anomer", (v) => 100 * alphaAnomerShare(mutarotationAngle(v)), "%", 0),
      read("state", "Zustand", (v) => (Math.abs(mutarotationAngle(v) - SPECIFIC_ROTATION.glucoseEquilibrium) < 1 ? "Gleichgewicht: etwa 36 % α, 64 % β" : "Anomere wandeln sich noch um")),
    ],
    goals: [
      goal("g-alpha", "Von α-Glucose aus: Warte, bis der Drehwinkel weniger als 1 vom Gleichgewichtswert +52,7 abweicht", (v) => v.anomer === 0 && Math.abs(mutarotationAngle(v) - SPECIFIC_ROTATION.glucoseEquilibrium) < 1),
      goal("g-beta", "Von β-Glucose aus: Erreiche dasselbe Gleichgewicht von unten", (v) => v.anomer === 1 && Math.abs(mutarotationAngle(v) - SPECIFIC_ROTATION.glucoseEquilibrium) < 1),
      goal("g-half", "Finde den Zeitpunkt, an dem der α-Anteil von 100 % auf unter 70 % gefallen ist", (v) => v.anomer === 0 && alphaAnomerShare(mutarotationAngle(v)) < 0.7 && v.minutes <= 25),
    ],
    view: {
      render: (v) => {
        const plot = new Plot(0, 180, 0, 120, { x: 60, y: 24, w: 330, h: 250 });
        const curve = (anomer: number, cls: string) => plot.graph((t) => mutarotationAngle({ anomer, minutes: t }), cls);
        const now = mutarotationAngle(v);
        return (
          open("Drehwinkel einer Glucose-Lösung über die Zeit") +
          plot.clip("clip-muta") +
          plot.grid(30, 30, "t in min", "[α]", 20, 20) +
          clipped("clip-muta", curve(0, v.anomer === 0 ? "lab-curve" : "lab-curve-dashed") + curve(1, v.anomer === 1 ? "lab-curve-2" : "lab-curve-dashed")) +
          line(plot.X(0), plot.Y(52.7), plot.X(180), plot.Y(52.7), "lab-side-ok") +
          circle(plot.X(v.minutes), plot.Y(now), 7, "lab-point-a") +
          infoBox(404, 60, [
            ["Gleichgewicht", "lab-text-small"],
            ["+52,7", "lab-text"],
            [`jetzt: ${fmt(now, 1)}`, "lab-text"],
          ]) +
          "</svg>"
        );
      },
    },
  },

  "fettsaeuren": {
    kind: "fettsaeuren",
    title: "Fettsäuren mit 18 C-Atomen vergleichen",
    intro:
      "Verändere die Zahl der C=C-Doppelbindungen und ihre Konfiguration. Beobachte die Kettenform und die Schmelztemperatur.",
    params: [
      range("bonds", "C=C-Doppelbindungen", 0, 3, 0, 1),
      choice("config", "Konfiguration der Doppelbindung", ["cis (Knick)", "trans (gestreckt)"]),
    ],
    readouts: [
      read("name", "Fettsäure", (v) => fattyAcid(v)?.name ?? "im Modell nur für eine trans-Doppelbindung"),
      read("notation", "Kurzschreibweise", (v) => fattyAcid(v)?.notation ?? "–"),
      read("melting", "Schmelztemperatur", (v) => {
        const acid = fattyAcid(v);
        return acid ? `${fmt(acid.melting, 0)} °C` : "–";
      }),
      read("state", "Bei 20 °C", (v) => {
        const acid = fattyAcid(v);
        if (!acid) return "–";
        return acid.melting > 20 ? "fest" : "flüssig";
      }),
      read("essential", "Essenziell?", (v) => {
        const acid = fattyAcid(v);
        if (!acid) return "–";
        return acid.essential ? "ja, der Körper kann sie nicht bilden" : "nein";
      }),
    ],
    goals: [
      goal("g-omega6", "Finde die essenzielle ω-6-Fettsäure", (v) => v.config === 0 && v.bonds === 2),
      goal("g-omega3", "Finde die essenzielle ω-3-Fettsäure", (v) => v.config === 0 && v.bonds === 3),
      goal("g-trans", "Zeige eine trans-Fettsäure, die bei 20 °C fest ist", (v) => v.config === 1 && v.bonds === 1),
    ],
    view: {
      render: (v) => {
        const acid = fattyAcid(v);
        const kinks = v.config === 0 ? v.bonds : 0;
        const points: Array<{ x: number; y: number }> = [];
        let x = 60;
        let y = 150;
        let dy = 0;
        for (let i = 0; i < 17; i++) {
          points.push({ x, y: y + (i % 2 === 0 ? 0 : -14) + dy });
          x += 24;
          if (kinks > 0 && [8, 11, 14].slice(0, kinks).includes(i)) dy += 22;
        }
        const chain = polyline(points, "lab-side-b");
        const doubles = [8, 11, 14].slice(0, v.bonds).map((i) => {
          const p = points[i];
          const q = points[i + 1];
          return line(p.x, p.y + 6, q.x, q.y + 6, "lab-side-a");
        }).join("");
        return (
          open("Kohlenwasserstoffkette einer Fettsäure") +
          text(40, 154, "HOOC", "lab-text", "end") +
          chain + doubles +
          infoBox(60, 260, [
            [acid ? `${acid.name} · ${acid.notation}` : "Im Modell gibt es nur eine trans-Fettsäure.", "lab-text"],
            [acid ? `Schmelztemperatur ${fmt(acid.melting, 0)} °C` : "Wähle eine Doppelbindung.", "lab-text-small"],
          ]) +
          "</svg>"
        );
      },
    },
  },

  "peptid-baukasten": {
    kind: "peptid-baukasten",
    title: "Peptide aus 2-Aminocarbonsäuren aufbauen",
    intro:
      "Verknüpfe L-2-Aminocarbonsäuren durch Kondensation. Jede Peptidbindung setzt ein Wassermolekül frei.",
    params: [
      choice("unit", "Bausteine", PEPTIDE_CHOICES),
      range("length", "Zahl der Bausteine", 1, 8, 1, 1),
    ],
    readouts: [
      read("bonds", "Peptidbindungen", (v) => v.length - 1, "", 0),
      read("water", "Abgespaltenes Wasser", (v) => v.length - 1, "Moleküle", 0),
      read("mass", "Molare Masse des Peptids", (v) => peptideMass(peptideMasses(v)), "g/mol", 2),
      read("type", "Bezeichnung", (v) => ["einzelne Aminocarbonsäure", "Dipeptid", "Tripeptid", "Tetrapeptid", "Pentapeptid", "Hexapeptid", "Heptapeptid", "Octapeptid"][v.length - 1]),
    ],
    goals: [
      goal("g-di", "Baue ein Dipeptid aus zwei Glycin-Bausteinen (Gly-Gly)", (v) => v.unit === 0 && v.length === 2),
      goal("g-tri", "Baue ein Tripeptid mit genau zwei Peptidbindungen aus Alanin", (v) => v.unit === 1 && v.length === 3),
      goal("g-mass", "Baue ein Peptid aus wechselnden Bausteinen mit einer molaren Masse über 450 g/mol", (v) => v.unit === 2 && peptideMass(peptideMasses(v)) > 450),
    ],
    view: {
      render: (v) => {
        const masses = peptideMasses(v);
        const gap = Math.min(56, 400 / Math.max(1, masses.length));
        const x0 = 260 - ((masses.length - 1) * gap) / 2;
        let beads = "";
        masses.forEach((m, i) => {
          const x = x0 + i * gap;
          if (i > 0) beads += line(x - gap + 18, 140, x - 18, 140, "lab-bond") + text(x - gap / 2, 128, "CO–NH", "lab-text-tick", "middle");
          beads += circle(x, 140, 18, m < 80 ? "lab-fill-a-strong" : "lab-fill-b-strong") + text(x, 145, m < 80 ? "Gly" : "Ala", "lab-atom-label", "middle");
        });
        return (
          open("Kette aus verknüpften Bausteinen") +
          text(x0 - 24, 145, "H₂N", "lab-text-small", "end") +
          text(x0 + (masses.length - 1) * gap + 24, 145, "COOH", "lab-text-small", "start") +
          beads +
          infoBox(60, 230, [
            [`${masses.length} Bausteine · ${masses.length - 1} Peptidbindungen · ${masses.length - 1} H₂O abgespalten`, "lab-text"],
            [`M = Summe der Bausteine − ${masses.length - 1} · 18,02 g/mol = ${fmt(peptideMass(masses), 2)} g/mol`, "lab-text-small"],
          ]) +
          "</svg>"
        );
      },
    },
  },

  "enzymhemmung": {
    kind: "enzymhemmung",
    title: "Reaktionsgeschwindigkeit einer Enzymreaktion",
    intro:
      "Erhöhe die Substratkonzentration und wähle einen Hemmstoff. Das Modell zeigt die Geschwindigkeit in Prozent der höchstmöglichen.",
    params: [
      choice("inhibitor", "Hemmung", INHIBITORS),
      range("substrate", "Substratkonzentration", 0, 10, 1, 0.5, "mmol/L"),
    ],
    readouts: [
      read("rate", "Reaktionsgeschwindigkeit", (v) => enzymeRate(v.substrate, v.inhibitor as 0 | 1 | 2), "% von vmax", 0),
      read("explain", "Modellvorstellung", (v) =>
        v.inhibitor === 0
          ? "Substrat besetzt freie aktive Zentren."
          : v.inhibitor === 1
            ? "Hemmstoff und Substrat konkurrieren um dasselbe aktive Zentrum."
            : "Hemmstoff bindet an anderer Stelle und verändert das aktive Zentrum.",
      ),
    ],
    goals: [
      goal("g-free", "Ohne Hemmstoff: Erreiche mindestens 90 % der Höchstgeschwindigkeit", (v) => v.inhibitor === 0 && enzymeRate(v.substrate, 0) >= 90 - 1e-9),
      goal("g-comp", "Kompetitive Hemmung: Überwinde sie mit viel Substrat bis über 70 %", (v) => v.inhibitor === 1 && enzymeRate(v.substrate, 1) > 70),
      goal("g-allo", "Nicht-kompetitive Hemmung: Zeige, dass auch 10 mmol/L Substrat unter 25 % bleiben", (v) => v.inhibitor === 2 && v.substrate === 10),
    ],
    view: {
      render: (v) => {
        const cls = ["lab-curve", "lab-curve-2", "lab-curve-c"];
        const curves = [0, 1, 2].map((i) =>
          ENZYME_PLOT.graph((s) => enzymeRate(s, i as 0 | 1 | 2), i === v.inhibitor ? cls[i] : "lab-curve-dashed"),
        ).join("");
        const rate = enzymeRate(v.substrate, v.inhibitor as 0 | 1 | 2);
        return (
          open("Geschwindigkeit in Abhängigkeit von der Substratkonzentration") +
          ENZYME_PLOT.clip("clip-enzyme") +
          ENZYME_PLOT.grid(2, 2, "c(S)", "v in %", 20, 20) +
          clipped("clip-enzyme", curves) +
          circle(ENZYME_PLOT.X(v.substrate), ENZYME_PLOT.Y(rate), 7, "lab-point-a") +
          infoBox(376, 70, [
            [INHIBITORS[v.inhibitor].split(" (")[0], "lab-text-small"],
            [`v = ${fmt(rate, 0)} %`, "lab-text"],
          ]) +
          "</svg>"
        );
      },
    },
  },

  "energiebilanz": {
    kind: "energiebilanz",
    title: "Nährwerttabelle: Energie und Energieanteile",
    intro:
      "Stelle die Massen der Makronährstoffe in 100 g eines Lebensmittels ein. Das Modell rechnet mit 17 kJ/g für Kohlenhydrate und Proteine und 37 kJ/g für Fett.",
    params: [
      range("carb", "Kohlenhydrate", 0, 80, 50, 5, "g"),
      range("fat", "Fett", 0, 40, 30, 2, "g"),
      range("protein", "Protein", 0, 30, 6, 2, "g"),
    ],
    readouts: [
      read("energy", "Energie pro 100 g", (v) => energyKj({ carbohydrate: v.carb, protein: v.protein, fat: v.fat }), "kJ", 0),
      read("density", "Energiedichte", (v) => energyKj({ carbohydrate: v.carb, protein: v.protein, fat: v.fat }) / 100, "kJ/g", 2),
      read("fatShare", "Energieanteil Fett", (v) => energyShare({ carbohydrate: v.carb, protein: v.protein, fat: v.fat }, "fat"), "%", 0),
      read("proteinShare", "Energieanteil Protein", (v) => energyShare({ carbohydrate: v.carb, protein: v.protein, fat: v.fat }, "protein"), "%", 0),
    ],
    goals: [
      goal("g-fat", "Senke den Energieanteil des Fetts unter 30 %, bei mindestens 1000 kJ pro 100 g", (v) => {
        const n = { carbohydrate: v.carb, protein: v.protein, fat: v.fat };
        return energyShare(n, "fat") < 30 && energyKj(n) >= 1000;
      }),
      goal("g-light", "Stelle ein Lebensmittel mit einer Energiedichte unter 4 kJ/g ein, das Protein enthält", (v) => v.protein > 0 && energyKj({ carbohydrate: v.carb, protein: v.protein, fat: v.fat }) < 400),
      goal("g-protein", "Erreiche einen Energieanteil des Proteins von mindestens 20 %", (v) => energyShare({ carbohydrate: v.carb, protein: v.protein, fat: v.fat }, "protein") >= 20),
    ],
    view: {
      render: (v) => {
        const n = { carbohydrate: v.carb, protein: v.protein, fat: v.fat };
        const total = energyKj(n);
        const parts = [
          ["Kohlenhydrate", 17 * v.carb, "lab-bar-a"],
          ["Fett", 37 * v.fat, "lab-bar-b"],
          ["Protein", 17 * v.protein, "lab-bar-c"],
        ] as const;
        let x = 40;
        let bar = "";
        for (const [, kj, cls] of parts) {
          const w = total > 0 ? (440 * kj) / total : 0;
          bar += rect(x, 120, w, 46, cls);
          x += w;
        }
        const masses = [v.carb, v.fat, v.protein];
        let massBar = "";
        let mx = 40;
        parts.forEach(([, , cls], i) => {
          const w = 4.4 * masses[i];
          massBar += rect(mx, 214, w, 30, cls);
          mx += w;
        });
        return (
          open("Massenanteile und Energieanteile im Vergleich") +
          text(40, 106, `Energieanteile (gesamt ${fmt(total, 0)} kJ pro 100 g)`, "lab-text") +
          (total > 0 ? bar : text(40, 150, "keine Energie", "lab-text-small")) +
          text(40, 202, "Massenanteile in 100 g (Rest: Wasser, Ballaststoffe, Mineralstoffe)", "lab-text-small") +
          rect(40, 214, 440, 30, "lab-box") + massBar +
          text(40, 290, "■ Kohlenhydrate  ■ Fett  ■ Protein", "lab-text-small") +
          rect(40, 280, 12, 12, "lab-bar-a") + rect(156, 280, 12, 12, "lab-bar-b") + rect(214, 280, 12, 12, "lab-bar-c") +
          "</svg>"
        );
      },
    },
  },

  // ─── LB 3.1 ─────────────────────────────────────────────────────────────
  "magensaeure": {
    kind: "magensaeure",
    title: "Protonenpumpen und der pH-Wert im Magen",
    intro:
      "Belegzellen der Magenschleimhaut pumpen Protonen in den Magen. Stelle die Aktivität der Pumpen ein und vergleiche mit und ohne Protonenpumpen-Hemmer.",
    params: [
      choice("ppi", "Medikament", ["kein Protonenpumpen-Hemmer", "mit Protonenpumpen-Hemmer"]),
      range("activity", "Aktivität der Protonenpumpen", 0, 100, 50, 10, "%"),
    ],
    readouts: [
      read("oxonium", "c(H₃O⁺) im Magensaft", (v) => gastricOxonium(v), "mol/L", 4),
      read("ph", "pH-Wert", (v) => pHFromOxonium(gastricOxonium(v)), "", 2),
    ],
    goals: [
      goal("g-acid", "Ohne Hemmer: Erreiche einen pH-Wert von 1,1 oder weniger", (v) => v.ppi === 0 && pHFromOxonium(gastricOxonium(v)) <= 1.1 + 1e-9),
      goal("g-ppi", "Mit Hemmer bei voller Pumpenaktivität: Zeige pH 2 oder mehr", (v) => v.ppi === 1 && v.activity === 100 && pHFromOxonium(gastricOxonium(v)) >= 2),
      goal("g-weak", "Erreiche einen pH-Wert von mindestens 3", (v) => pHFromOxonium(gastricOxonium(v)) >= 3),
    ],
    view: {
      render: (v) => {
        const ph = pHFromOxonium(gastricOxonium(v));
        const pumps = Math.round(v.activity / 20);
        let arrows = "";
        for (let i = 0; i < 5; i++) {
          const y = 80 + i * 40;
          const active = i < pumps && v.ppi === 0;
          arrows +=
            circle(150, y, 13, active ? "lab-fill-a-strong" : "lab-chip") +
            (active ? arrow(166, y, 214, y, "lab-side-a") + text(226, y + 4, "H⁺", "lab-text-small") : "") +
            (v.ppi === 1 && i < pumps ? text(150, y + 4, "×", "lab-text-bad", "middle") : "");
        }
        return (
          open("Belegzelle mit Protonenpumpen und Magenlumen") +
          rect(40, 50, 140, 220, "lab-fill-b", 'rx="16"') +
          text(110, 296, "Belegzelle", "lab-text-small", "middle") +
          rect(200, 50, 280, 220, "lab-sol-yellow", 'rx="16"') +
          text(340, 296, "Magenlumen", "lab-text-small", "middle") +
          arrows +
          infoBox(290, 120, [
            [`pH = ${fmt(ph, 2)}`, "lab-text-big"],
            [v.ppi === 1 ? "Pumpen gehemmt" : "H⁺/K⁺-Pumpen aktiv", "lab-text-small"],
          ]) +
          "</svg>"
        );
      },
    },
  },

  "antazida": {
    kind: "antazida",
    title: "Antazida neutralisieren Magensäure",
    intro: "Wähle ein Antazidum und seine Masse. Das Modell berechnet, wie viel Oxonium-Ionen es neutralisiert und ob Gas entsteht.",
    params: [
      choice("antacid", "Antazidum", ANTACIDS.map((a) => `${a.name} (${a.formula})`)),
      range("mass", "Masse des Wirkstoffs", 0, 1000, 0, 50, "mg"),
    ],
    readouts: [
      read("equation", "Reaktionsgleichung", (v) => ANTACIDS[v.antacid].equation),
      read("neutralised", "Neutralisierte Oxonium-Ionen", (v) => neutralisedMmol(ANTACIDS[v.antacid], v.mass), "mmol", 2),
      read("co2", "Entstehendes CO₂", (v) => (neutralisedMmol(ANTACIDS[v.antacid], v.mass) * ANTACIDS[v.antacid].co2) / ANTACIDS[v.antacid].protons, "mmol", 2),
      read("note", "Hinweis", (v) => ANTACIDS[v.antacid].note),
    ],
    goals: [
      goal("g-ca", "Calciumcarbonat: Neutralisiere mindestens 10 mmol Oxonium-Ionen", (v) => v.antacid === 0 && neutralisedMmol(ANTACIDS[0], v.mass) >= 10),
      goal("g-mg", "Neutralisiere mindestens 10 mmol, ohne dass Gas entsteht, mit höchstens 300 mg", (v) => ANTACIDS[v.antacid].co2 === 0 && v.mass <= 300 && neutralisedMmol(ANTACIDS[v.antacid], v.mass) >= 10),
      goal("g-best", "Finde bei 500 mg das Antazidum, das am meisten neutralisiert", (v) => v.mass === 500 && v.antacid === 2),
    ],
    view: {
      render: (v) => {
        const a = ANTACIDS[v.antacid];
        const mmol = neutralisedMmol(a, v.mass);
        const bubbles = a.co2 > 0 ? Math.min(12, Math.round(mmol)) : 0;
        let gas = "";
        for (let i = 0; i < bubbles; i++) gas += circle(170 + (i % 4) * 28, 210 - Math.floor(i / 4) * 34, 8, "lab-bubble");
        return (
          open("Becherglas mit Salzsäure und Antazidum") +
          path("M120 70 L120 280 Q120 296 136 296 L316 296 Q332 296 332 280 L332 70", "lab-glass") +
          rect(122, 150, 208, 144, "lab-sol-clear") +
          gas +
          rect(196, 270, 60, 18, v.mass > 0 ? "lab-solid" : "lab-ghost", 'rx="6"') +
          text(226, 140, "Salzsäure (Modell für Magensaft)", "lab-text-small", "middle") +
          infoBox(356, 110, [
            [a.formula, "lab-text-big"],
            [`${fmt(v.mass, 0)} mg`, "lab-text"],
            [`${fmt(mmol, 2)} mmol H₃O⁺`, "lab-text"],
            v.mass === 0
              ? ["Wähle eine Masse.", "lab-text-small"]
              : [a.co2 > 0 ? "CO₂ entsteht" : "kein Gas", a.co2 > 0 ? "lab-text-bad" : "lab-text-ok"],
          ]) +
          "</svg>"
        );
      },
    },
  },

  // ─── LB 3.2 ─────────────────────────────────────────────────────────────
  "ass-titration": titrationLab({
    kind: "ass-titration",
    title: "Gehalt von Acetylsalicylsäure bestimmen",
    intro:
      "Die Tablette ist in kaltem Ethanol gelöst. Titriere mit Natronlauge, c(NaOH) = 0,100 mol/L, und Phenolphthalein. Die Carboxygruppe der ASS reagiert 1 : 1.",
    titrant: "NaOH, 0,100 mol/L",
    indicator: "Phenolphthalein",
    before: "farblos",
    after: "rosa",
    beforeClass: "lab-sol-clear",
    afterClass: "lab-ind-pink",
    max: 30,
    samples: ASS_SAMPLES,
    result: (i, volume) => {
      const m = acidMassMg(0.1, volume, 1, MOLAR_MASS.ass);
      return `m(ASS) = ${fmt(m, 1)} mg (${fmt((100 * m) / ASS_SAMPLES[i].declared, 0)} % der Angabe)`;
    },
  }),

  "cox-hemmung": {
    kind: "cox-hemmung",
    title: "Cyclooxygenase reversibel und irreversibel hemmen",
    intro:
      "Gib einen Wirkstoff zu und wasche ihn danach aus. Das Modell zeigt, wie aktiv die Cyclooxygenase noch Prostaglandine bildet.",
    params: [
      choice("drug", "Wirkstoff", COX_DRUGS),
      range("dose", "Dosis (relativ)", 0, 100, 0, 10, "%"),
      { type: "state", key: "washed", value: 0, resetOnChange: true },
    ],
    readouts: [
      read("activity", "COX-Aktivität", (v) => coxActivity(v), "%", 0),
      read("binding", "Bindung", (v) =>
        v.drug === 0
          ? "frei"
          : v.dose === 0
            ? "frei: Dosis 0 %, kein Wirkstoff gebunden"
            : v.drug === 1
            ? v.washed === 1 ? "Ibuprofen ausgewaschen: Enzym wieder frei" : "Ibuprofen blockiert das aktive Zentrum, lösbar"
            : "Acetylgruppe kovalent an Serin im aktiven Zentrum gebunden",
      ),
      read("stage", "Versuchsschritt", (v) => (v.washed === 1 ? "nach dem Auswaschen" : "Wirkstoff anwesend")),
    ],
    goals: [
      goal("g-ibu", "Hemme die COX mit Ibuprofen auf höchstens 30 % Aktivität", (v) => v.drug === 1 && v.washed === 0 && coxActivity(v) <= 30),
      goal("g-rev", "Zeige, dass die Ibuprofen-Hemmung nach dem Auswaschen verschwindet (Dosis mindestens 50 %)", (v) => v.drug === 1 && v.washed === 1 && v.dose >= 50),
      goal("g-irr", "Zeige, dass ASS auch nach dem Auswaschen hemmt: höchstens 30 % Aktivität", (v) => v.drug === 2 && v.washed === 1 && coxActivity(v) <= 30),
    ],
    actions: [{ id: "wash", label: "Wirkstoff auswaschen", apply: (v) => ({ ...v, washed: 1 }) }],
    view: {
      render: (v) => {
        const activity = coxActivity(v);
        const blocked = v.drug !== 0 && !(v.drug === 1 && v.washed === 1) && v.dose > 0;
        return (
          open("Enzym Cyclooxygenase mit aktivem Zentrum") +
          path("M110 230 Q100 110 220 100 L250 100 L250 150 L290 150 L290 100 Q410 110 400 230 Z", "lab-fill-b") +
          text(255, 210, "Cyclooxygenase", "lab-text", "middle") +
          (blocked
            ? rect(252, 112, 36, 38, v.drug === 2 ? "lab-fill-bad" : "lab-fill-a-strong", 'rx="6"') +
              text(270, 136, v.drug === 2 ? "Ac" : "Ibu", "lab-atom-label", "middle")
            : polygon3()) +
          rect(60, 270, 400, 22, "lab-box", 'rx="11"') +
          rect(60, 270, 4 * activity, 22, "lab-fill-ok", 'rx="11"') +
          text(260, 316, `Aktivität ${fmt(activity, 0)} % · ${v.washed === 1 ? "nach dem Auswaschen" : "Wirkstoff anwesend"}`, "lab-text", "middle") +
          "</svg>"
        );
      },
    },
  },

  "darreichung": {
    kind: "darreichung",
    title: "Darreichungsform und Wirkstoffspiegel im Blut",
    intro:
      "Wähle eine Darreichungsform und verfolge den relativen Wirkstoffspiegel. Über der gestrichelten Linie wirkt das Mittel im Modell.",
    params: [
      choice("form", "Darreichungsform", DOSAGE_FORMS.map((f) => f.name)),
      range("hours", "Zeit nach der Einnahme", 0, 12, 0, 0.5, "h"),
    ],
    readouts: [
      read("level", "Relativer Wirkstoffspiegel", (v) => bloodLevel(DOSAGE_FORMS[v.form], v.hours), "", 2),
      read("effect", "Wirkung im Modell", (v) => (bloodLevel(DOSAGE_FORMS[v.form], v.hours) >= EFFECT_THRESHOLD ? "wirkt" : "unter der Wirkschwelle")),
      read("principle", "Chemisches Prinzip", (v) => DOSAGE_FORMS[v.form].principle),
    ],
    goals: [
      goal("g-fast", "Brausetablette: Zeige, dass sie nach höchstens 0,5 h über der Wirkschwelle liegt", (v) => v.form === 0 && v.hours <= 0.5 && bloodLevel(DOSAGE_FORMS[0], v.hours) >= EFFECT_THRESHOLD),
      goal("g-retard", "Retardtablette: Zeige, dass sie nach 8 h oder später noch wirkt", (v) => v.form === 3 && v.hours >= 8 && bloodLevel(DOSAGE_FORMS[3], v.hours) >= EFFECT_THRESHOLD),
      goal("g-lag", "Magensaftresistente Tablette: Zeige, dass nach 1 h noch kein Wirkstoff im Blut ist", (v) => v.form === 2 && v.hours === 1),
    ],
    view: {
      render: (v) => {
        const curves = DOSAGE_FORMS.map((form, i) =>
          LEVEL_PLOT.graph((t) => bloodLevel(form, t), i === v.form ? "lab-curve" : "lab-curve-dashed"),
        ).join("");
        const level = bloodLevel(DOSAGE_FORMS[v.form], v.hours);
        return (
          open("Wirkstoffspiegel im Blut über die Zeit") +
          LEVEL_PLOT.clip("clip-level") +
          LEVEL_PLOT.grid(2, 2, "t in h", "Spiegel", 0.2, 0.2) +
          line(LEVEL_PLOT.X(0), LEVEL_PLOT.Y(EFFECT_THRESHOLD), LEVEL_PLOT.X(12), LEVEL_PLOT.Y(EFFECT_THRESHOLD), "lab-dashed") +
          clipped("clip-level", curves) +
          circle(LEVEL_PLOT.X(v.hours), LEVEL_PLOT.Y(level), 7, "lab-point-a") +
          infoBox(372, 60, [
            [DOSAGE_FORMS[v.form].name.split(" (")[0], "lab-text-small"],
            [`Spiegel ${fmt(level, 2)}`, "lab-text"],
            [level >= EFFECT_THRESHOLD ? "wirkt" : "wirkt nicht", level >= EFFECT_THRESHOLD ? "lab-text-ok" : "lab-text-bad"],
          ]) +
          "</svg>"
        );
      },
    },
  },
};

/** The free active site of the enzyme as a notch. */
function polygon3(): string {
  return rect(252, 112, 36, 38, "lab-ghost", 'rx="6"') + text(270, 136, "frei", "lab-text-tick", "middle");
}

export function makeLab(kind: LabKind): LabDefinition {
  return LAB_DEFINITIONS[kind];
}
