/**
 * Chemie-Funktionen des Lernbereichs 1 (Chemie 12). Modelle und Aufgaben
 * teilen sich diese reinen Funktionen: Auswertung von Messreihen, das
 * Lösemodell des Modellversuchs, die gewichtete Bewertungsmatrix, die
 * Molekülmodelle und die Reaktionsgleichungen der Lektionen 6 und 7.
 */

/** Runden auf eine feste Zahl Nachkommastellen (Schulwerte). */
export function lb1Round(value: number, digits = 3): number {
  if (!Number.isFinite(value)) return 0;
  return Number(value.toFixed(digits));
}

/** Mittelwert einer Messreihe. */
export function lb1Mean(values: number[]): number {
  if (values.length === 0) return 0;
  const sum = values.reduce((total, value) => total + value, 0);
  return lb1Round(sum / values.length, 3);
}

/** Spannweite: größter minus kleinster Messwert. */
export function lb1Spread(values: number[]): number {
  if (values.length === 0) return 0;
  return lb1Round(Math.max(...values) - Math.min(...values), 3);
}

/** Größte Abweichung eines Messwerts vom Mittelwert. */
export function lb1MaxDeviation(values: number[]): number {
  if (values.length === 0) return 0;
  const mean = lb1Mean(values);
  return lb1Round(Math.max(...values.map((value) => Math.abs(value - mean))), 3);
}

/** Gewichtete Punktsumme einer Bewertungsmatrix. */
export function lb1MatrixScore(weights: number[], scores: number[]): number {
  let sum = 0;
  scores.forEach((score, index) => {
    sum += (weights[index] ?? 0) * score;
  });
  return sum;
}

/**
 * Lösezeit (Modellwerte, keine Messdaten): 20 g Zucker lösen sich bei
 * 20 °C in 60 s. Die Zeit sinkt mit steigender Temperatur, sie steigt
 * linear mit der Zuckermasse, und Rühren verkürzt sie auf ein Drittel.
 */
export function lb1SolveTime(tempC: number, massG: number, stirred: boolean): number {
  const base = (600 / (tempC - 10)) * (massG / 20);
  return lb1Round(stirred ? base / 3 : base, 2);
}

// ─── Messreihen für die Darstellung (Lektion 3) ───────────────────────────
// Die erste Reihe (Lösezeit von Zucker) zeigt Modellwerte des
// Lösezeitmodells, keine Messdaten; die zweite Reihe zeigt Literaturwerte
// der Siedetemperaturen.

export interface Lab1Series {
  name: string;
  xLabel: string;
  yLabel: string;
  x: number[];
  y: number[];
  xStep: number;
  yStep: number;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  trend: string;
  reach: string;
}

export const LB1_SERIES: Lab1Series[] = [
  {
    name: "Lösezeit von Zucker (20 g) in 200 mL Wasser (Modellwerte)",
    xLabel: "Temperatur ϑ in °C",
    yLabel: "Lösezeit t in s",
    x: [20, 30, 40, 50, 60],
    y: [60, 30, 20, 15, 12],
    xStep: 10,
    yStep: 10,
    xMin: 15,
    xMax: 65,
    yMin: 0,
    yMax: 70,
    trend: "Die Lösezeit sinkt mit steigender Temperatur.",
    reach:
      "Modellwerte, keine Messdaten: Die Aussage gilt nur für 20 g Zucker in 200 mL Wasser.",
  },
  {
    name: "Siedetemperatur von Alkan-1-olen (Methanol bis Pentan-1-ol)",
    xLabel: "Zahl der C-Atome",
    yLabel: "Siedetemperatur in °C",
    x: [1, 2, 3, 4, 5],
    y: [64.7, 78.4, 97.2, 117.7, 137.8],
    xStep: 1,
    yStep: 20,
    xMin: 0,
    xMax: 6,
    yMin: 60,
    yMax: 160,
    trend: "Die Siedetemperatur steigt mit der Kettenlänge.",
    reach: "Die Aussage gilt nur für Methanol bis Pentan-1-ol.",
  },
];

// ─── Modelle organischer Moleküle (Lektion 5) ────────────────────────────

export interface Lab1Atom {
  el: "C" | "H" | "O";
  x: number;
  y: number;
}

export interface Lab1Bond {
  a: number;
  b: number;
  order: number;
}

export interface Lab1Molecule {
  name: string;
  formula: string;
  atoms: Lab1Atom[];
  bonds: Lab1Bond[];
  bondsText: string;
  note: string;
}

export const LB1_MOLECULES: Lab1Molecule[] = [
  {
    name: "Ethanol (C₂H₅OH)",
    formula: "C₂H₆O",
    atoms: [
      { el: "C", x: 120, y: 205 },
      { el: "H", x: 78, y: 163 },
      { el: "H", x: 78, y: 247 },
      { el: "H", x: 120, y: 140 },
      { el: "C", x: 200, y: 175 },
      { el: "H", x: 242, y: 133 },
      { el: "H", x: 242, y: 217 },
      { el: "O", x: 268, y: 205 },
      { el: "H", x: 310, y: 172 },
    ],
    bonds: [
      { a: 0, b: 1, order: 1 },
      { a: 0, b: 2, order: 1 },
      { a: 0, b: 3, order: 1 },
      { a: 0, b: 4, order: 1 },
      { a: 4, b: 5, order: 1 },
      { a: 4, b: 6, order: 1 },
      { a: 4, b: 7, order: 1 },
      { a: 7, b: 8, order: 1 },
    ],
    bondsText: "5 C–H, 1 O–H, 1 C–C, 1 C–O",
    note: "Am C-Atom liegen vier Bindungen räumlich tetraedrisch, nicht in einer Ebene.",
  },
  {
    name: "Ethansäure (CH₃COOH)",
    formula: "C₂H₄O₂",
    atoms: [
      { el: "C", x: 110, y: 205 },
      { el: "H", x: 68, y: 163 },
      { el: "H", x: 68, y: 247 },
      { el: "H", x: 110, y: 140 },
      { el: "C", x: 200, y: 175 },
      { el: "O", x: 266, y: 212 },
      { el: "O", x: 205, y: 98 },
      { el: "H", x: 250, y: 72 },
    ],
    bonds: [
      { a: 0, b: 1, order: 1 },
      { a: 0, b: 2, order: 1 },
      { a: 0, b: 3, order: 1 },
      { a: 0, b: 4, order: 1 },
      { a: 4, b: 5, order: 2 },
      { a: 4, b: 6, order: 1 },
      { a: 6, b: 7, order: 1 },
    ],
    bondsText: "3 C–H, 1 O–H, 1 C–C, 1 C=O, 1 C–O",
    note: "Die Carboxylgruppe trägt eine C=O-Doppelbindung und eine Hydroxygruppe.",
  },
  {
    name: "Propanon (CH₃COCH₃)",
    formula: "C₃H₆O",
    atoms: [
      { el: "C", x: 105, y: 205 },
      { el: "H", x: 63, y: 163 },
      { el: "H", x: 63, y: 247 },
      { el: "H", x: 105, y: 140 },
      { el: "C", x: 200, y: 175 },
      { el: "O", x: 200, y: 92 },
      { el: "C", x: 295, y: 205 },
      { el: "H", x: 337, y: 163 },
      { el: "H", x: 337, y: 247 },
      { el: "H", x: 295, y: 270 },
    ],
    bonds: [
      { a: 0, b: 1, order: 1 },
      { a: 0, b: 2, order: 1 },
      { a: 0, b: 3, order: 1 },
      { a: 0, b: 4, order: 1 },
      { a: 4, b: 5, order: 2 },
      { a: 4, b: 6, order: 1 },
      { a: 6, b: 7, order: 1 },
      { a: 6, b: 8, order: 1 },
      { a: 6, b: 9, order: 1 },
    ],
    bondsText: "6 C–H, 2 C–C, 1 C=O",
    note: "Das C-Atom der Carbonylgruppe trägt die Doppelbindung zum O-Atom.",
  },
];

export interface Lab1Model {
  name: string;
  shows: string;
  hides: string;
}

export const LB1_MODELS: Lab1Model[] = [
  {
    name: "Kugel-Stab-Modell",
    shows: "alle Atome als Kugeln und alle Bindungen als Stäbe",
    hides: "die Elektronenverteilung und die Bindungswinkel",
  },
  {
    name: "Kalottenmodell",
    shows: "die Molekülform: die überlappenden Kugeln",
    hides: "die Bindungen zwischen den Atomen",
  },
  {
    name: "Keilstrichformel",
    shows: "den räumlichen Bau: Keil nach vorn, gestrichelter Keil nach hinten",
    hides: "die nichtbindenden Elektronenpaare",
  },
  {
    name: "Skelettformel",
    shows: "das Kohlenstoffgerüst und die Heteroatome",
    hides: "die H-Atome am Kohlenstoff",
  },
];

// ─── Bewertungsmatrix (Lektion 9) ────────────────────────────────────────

export const LB1_MATRIX = {
  intro:
    "Ein Labor muss ethanolhaltige Lösungsreste entsorgen. Option A: Destillation mit freigegebener Apparatur, das Ethanol wird zurückgewonnen; im Schulraum ist Destillation nicht erlaubt. Option B: Abgabe an einen Entsorgungsbetrieb.",
  criteria: ["Umweltfreundlichkeit", "Wirtschaftlichkeit", "Zuverlässigkeit"],
  options: ["A: Destillation mit freigegebener Apparatur", "B: Abgabe an einen Entsorgungsbetrieb"],
  a: [4, 2, 4],
  b: [2, 4, 3],
};

// ─── Reaktionsgleichungen (Lektionen 6 und 7) ────────────────────────────

export interface Lab1Equation {
  name: string;
  left: string[];
  right: string[];
  coefficients: number[];
  balance: string[];
}

/** Gesamtgleichungen, die die Aufgabe Lektion 7 abfragt. */
export const LB1_EQUATIONS: Lab1Equation[] = [
  {
    name: "Aluminium in Kupfer(II)-Lösung",
    left: ["Al", "Cu²⁺"],
    right: ["Al³⁺", "Cu"],
    coefficients: [2, 3, 2, 3],
    balance: [
      "Al gibt 3 Elektronen ab, Cu²⁺ nimmt 2 auf: kleinstes gemeinsames Vielfaches sind 6 Elektronen.",
      "Deshalb 2 Al (2 · 3 = 6 Elektronen) und 3 Cu²⁺ (3 · 2 = 6 Elektronen).",
      "Beim Addieren fallen die Elektronen weg: 2 Al + 3 Cu²⁺ → 2 Al³⁺ + 3 Cu.",
    ],
  },
  {
    name: "Verbrennung von Methan",
    left: ["CH₄", "O₂"],
    right: ["CO₂", "H₂O"],
    coefficients: [1, 2, 1, 2],
    balance: [
      "C-Atome: links 1, rechts 1 → vor CH₄ und CO₂ steht je 1.",
      "H-Atome: links 4, rechts also 2 H₂O → vor H₂O steht 2.",
      "O-Atome: rechts 2 (im CO₂) + 2 (in den 2 H₂O) = 4, links also 4 → vor O₂ steht 2.",
      "Gesamtgleichung: CH₄ + 2 O₂ → CO₂ + 2 H₂O.",
    ],
  },
  {
    name: "Verbrennung von Ethanol",
    left: ["C₂H₅OH", "O₂"],
    right: ["CO₂", "H₂O"],
    coefficients: [1, 3, 2, 3],
    balance: [
      "C-Atome: links 2, also 2 CO₂ rechts.",
      "H-Atome: links 6, also 3 H₂O rechts.",
      "O-Atome: rechts 4 + 3 = 7, links 1 + 2 · x → x = 3, also 3 O₂.",
    ],
  },
];

export interface Lab1ElectronCase {
  name: string;
  metal: string;
  metalIon: string;
  ion: string;
  ionElement: string;
  metalElectrons: number;
  ionElectrons: number;
}

/** Metall-Ionen-Paare für den Elektronenausgleich (Lektion 7). */
export const LB1_ELECTRON_CASES: Lab1ElectronCase[] = [
  {
    name: "Aluminium und Kupfer(II)-Ionen",
    metal: "Al",
    metalIon: "Al³⁺",
    ion: "Cu²⁺",
    ionElement: "Cu",
    metalElectrons: 3,
    ionElectrons: 2,
  },
  {
    name: "Aluminium und Silber(I)-Ionen",
    metal: "Al",
    metalIon: "Al³⁺",
    ion: "Ag⁺",
    ionElement: "Ag",
    metalElectrons: 3,
    ionElectrons: 1,
  },
  {
    name: "Zink und Silber(I)-Ionen",
    metal: "Zn",
    metalIon: "Zn²⁺",
    ion: "Ag⁺",
    ionElement: "Ag",
    metalElectrons: 2,
    ionElectrons: 1,
  },
];

/** Kleinstes gemeinsames Vielfaches zweier ganzer Zahlen. */
export function lb1Lcm(a: number, b: number): number {
  const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
  return Math.abs((a * b) / gcd(a, b));
}

/** Elektronenausgleich: gemeinsame Elektronenzahl und die Koeffizienten. */
export function lb1ElectronBalance(metalElectrons: number, ionElectrons: number): {
  electrons: number;
  metal: number;
  ion: number;
} {
  const electrons = lb1Lcm(metalElectrons, ionElectrons);
  return {
    electrons,
    metal: electrons / metalElectrons,
    ion: electrons / ionElectrons,
  };
}
