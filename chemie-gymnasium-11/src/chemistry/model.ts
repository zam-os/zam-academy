/**
 * Pure chemistry of Chemie 11: the numbers the models draw and the exercises
 * ask for come from here, so a lab and its tasks never disagree.
 */

/** Molar masses in g/mol from the rounded atomic masses of the PSE (C 12,011 · H 1,008 · O 15,999 · N 14,007). */
export const MOLAR_MASS = {
  water: 18.02,
  ethanoicAcid: 60.05,
  lacticAcid: 90.08,
  citricAcid: 192.12,
  ascorbicAcid: 176.12,
  ass: 180.16,
  salicylicAcid: 138.12,
  paracetamol: 151.16,
  ibuprofen: 206.28,
  glucose: 180.16,
  sucrose: 342.3,
} as const;

/** Energy factors of the EU food information regulation (LMIV, Anhang XIV) in kJ per gram. */
export const ENERGY_FACTORS = { carbohydrate: 17, protein: 17, fat: 37, fibre: 8 } as const;

export interface Nutrients {
  carbohydrate: number;
  protein: number;
  fat: number;
  fibre?: number;
}

/** Physiological energy in kJ for the given masses in grams. */
export function energyKj(n: Nutrients): number {
  return (
    ENERGY_FACTORS.carbohydrate * n.carbohydrate +
    ENERGY_FACTORS.protein * n.protein +
    ENERGY_FACTORS.fat * n.fat +
    ENERGY_FACTORS.fibre * (n.fibre ?? 0)
  );
}

/** Share of the energy that one nutrient supplies, in percent. */
export function energyShare(n: Nutrients, part: keyof typeof ENERGY_FACTORS): number {
  const total = energyKj(n);
  if (total <= 0) return 0;
  const mass = part === "fibre" ? (n.fibre ?? 0) : n[part];
  return (100 * ENERGY_FACTORS[part] * mass) / total;
}

/** Biot's law: α = [α] · β · l with [α] in °·mL/(g·dm), β in g/mL and l in dm. */
export function rotationAngle(specific: number, beta: number, lengthDm: number): number {
  return specific * beta * lengthDm;
}

/** Specific rotation [α] (20 °C, Natrium-D-Linie) in °·mL/(g·dm). */
export const SPECIFIC_ROTATION = {
  sucrose: 66.5,
  glucoseEquilibrium: 52.7,
  fructoseEquilibrium: -92.4,
  alphaGlucose: 112,
  betaGlucose: 18.7,
} as const;

/** Share of α-D-glucopyranose (0 … 1) that gives the observed rotation of a glucose solution. */
export function alphaAnomerShare(observed: number): number {
  const { alphaGlucose: a, betaGlucose: b } = SPECIFIC_ROTATION;
  return (observed - b) / (a - b);
}

/** Retention factor: distance of the spot over distance of the solvent front, both from the start line. */
export function rfValue(spotCm: number, frontCm: number): number {
  return frontCm > 0 ? spotCm / frontCm : 0;
}

/** pH + pOH = 14 for dilute aqueous solutions at 25 °C. */
export function pOH(pH: number): number {
  return 14 - pH;
}

export function pHFromOxonium(c: number): number {
  return -Math.log10(c);
}

/**
 * Mass of a titrated acid in mg: n(acid) = c(NaOH) · V / z, m = n · M.
 * c in mol/L, V in mL, so c · V is in mmol.
 */
export function acidMassMg(cTitrant: number, volumeMl: number, protons: number, molarMass: number): number {
  return ((cTitrant * volumeMl) / protons) * molarMass;
}

/** Ascorbic acid reacts 1 : 1 with iodine; mass in mg from c(I₂) in mol/L and V in mL. */
export function ascorbicAcidMg(cIodine: number, volumeMl: number): number {
  return cIodine * volumeMl * MOLAR_MASS.ascorbicAcid;
}

export interface Antacid {
  name: string;
  formula: string;
  molarMass: number;
  /** Oxonium ions one formula unit takes up. */
  protons: number;
  /** Carbon dioxide formed per formula unit. */
  co2: number;
  equation: string;
  note: string;
}

export const ANTACIDS: Antacid[] = [
  {
    name: "Calciumcarbonat",
    formula: "CaCO₃",
    molarMass: 100.09,
    protons: 2,
    co2: 1,
    equation: "CaCO₃ + 2 H₃O⁺ → Ca²⁺ + 3 H₂O + CO₂",
    note: "Es entsteht Kohlenstoffdioxid: Aufstoßen und Völlegefühl sind möglich.",
  },
  {
    name: "Magnesiumhydroxid",
    formula: "Mg(OH)₂",
    molarMass: 58.32,
    protons: 2,
    co2: 0,
    equation: "Mg(OH)₂ + 2 H₃O⁺ → Mg²⁺ + 4 H₂O",
    note: "Kein Gas; Magnesium-Ionen können abführend wirken.",
  },
  {
    name: "Aluminiumhydroxid",
    formula: "Al(OH)₃",
    molarMass: 78.0,
    protons: 3,
    co2: 0,
    equation: "Al(OH)₃ + 3 H₃O⁺ → Al³⁺ + 6 H₂O",
    note: "Kein Gas; Aluminium-Ionen können verstopfend wirken.",
  },
  {
    name: "Natriumhydrogencarbonat",
    formula: "NaHCO₃",
    molarMass: 84.01,
    protons: 1,
    co2: 1,
    equation: "NaHCO₃ + H₃O⁺ → Na⁺ + 2 H₂O + CO₂",
    note: "Wirkt sehr schnell, bildet aber viel Gas und liefert Natrium-Ionen.",
  },
];

/** Oxonium ions in mmol that m milligrams of an antacid neutralise. */
export function neutralisedMmol(antacid: Antacid, massMg: number): number {
  return (antacid.protons * massMg) / antacid.molarMass;
}

export interface AminoAcid {
  name: string;
  short: string;
  molarMass: number;
}

export const AMINO_ACIDS: AminoAcid[] = [
  { name: "Glycin", short: "Gly", molarMass: 75.07 },
  { name: "Alanin", short: "Ala", molarMass: 89.09 },
  { name: "Serin", short: "Ser", molarMass: 105.09 },
  { name: "Valin", short: "Val", molarMass: 117.15 },
  { name: "Leucin", short: "Leu", molarMass: 131.17 },
  { name: "Phenylalanin", short: "Phe", molarMass: 165.19 },
];

/** Molar mass of a linear peptide: building blocks minus one water per peptide bond. */
export function peptideMass(masses: number[]): number {
  return masses.reduce((sum, m) => sum + m, 0) - (masses.length - 1) * MOLAR_MASS.water;
}

/**
 * Rate of an enzyme reaction in % of the maximum rate, a model with Km = 1 mmol/L.
 * A competitive inhibitor raises the apparent Km fourfold, a non-competitive one
 * leaves a quarter of the enzyme active.
 */
export function enzymeRate(substrate: number, inhibitor: 0 | 1 | 2): number {
  if (substrate <= 0) return 0;
  if (inhibitor === 1) return (100 * substrate) / (4 + substrate);
  if (inhibitor === 2) return (25 * substrate) / (1 + substrate);
  return (100 * substrate) / (1 + substrate);
}

export interface DosageForm {
  name: string;
  /** Absorption rate constant in 1/h. */
  ka: number;
  /** Hours before any active substance is released. */
  lag: number;
  /** Relative dose (a retard tablet holds more active substance). */
  dose: number;
  principle: string;
}

/** Elimination rate constant in 1/h (half-life about 2 h, as for ibuprofen). */
export const ELIMINATION = 0.35;
/** Relative blood level above which the model counts the effect. */
export const EFFECT_THRESHOLD = 0.3;

export const DOSAGE_FORMS: DosageForm[] = [
  { name: "Brausetablette (gelöst getrunken)", ka: 4, lag: 0, dose: 1, principle: "Der Wirkstoff ist schon gelöst, wenn du ihn trinkst." },
  { name: "Filmtablette", ka: 1.5, lag: 0, dose: 1, principle: "Die Tablette zerfällt erst im Magen; dann löst sich der Wirkstoff." },
  { name: "Magensaftresistente Tablette", ka: 1.5, lag: 1.5, dose: 1, principle: "Der Überzug löst sich erst im Dünndarm bei höherem pH-Wert." },
  { name: "Retardtablette", ka: 0.3, lag: 0, dose: 2, principle: "Eine Matrix hemmt die Diffusion und gibt den Wirkstoff langsam frei." },
];

/** Relative blood level after t hours (one-compartment model with first-order absorption). */
export function bloodLevel(form: DosageForm, hours: number): number {
  const t = hours - form.lag;
  if (t <= 0) return 0;
  const { ka, dose } = form;
  const ke = ELIMINATION;
  return ((dose * ka) / (ka - ke)) * (Math.exp(-ke * t) - Math.exp(-ka * t));
}

/** Melting temperatures in °C of C18 fatty acids (rounded literature values). */
export const FATTY_ACIDS = [
  { name: "Stearinsäure", notation: "C18:0", melting: 69, family: "gesättigt", essential: false },
  { name: "Ölsäure", notation: "C18:1 (cis, ω‑9)", melting: 13, family: "einfach ungesättigt", essential: false },
  { name: "Linolsäure", notation: "C18:2 (cis, ω‑6)", melting: -5, family: "mehrfach ungesättigt", essential: true },
  { name: "α‑Linolensäure", notation: "C18:3 (cis, ω‑3)", melting: -11, family: "mehrfach ungesättigt", essential: true },
] as const;

/** Elaidinsäure, the trans isomer of oleic acid, a typical trans fatty acid. */
export const ELAIDIC_ACID = { name: "Elaidinsäure", notation: "C18:1 (trans)", melting: 45 } as const;

/** Number of stereoisomers a molecule with n stereocentres can have at most. */
export function maxStereoisomers(stereocentres: number): number {
  return 2 ** stereocentres;
}
