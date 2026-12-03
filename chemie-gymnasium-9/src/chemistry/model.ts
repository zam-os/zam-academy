import { fmt, gcd, MINUS, round } from "../exercises/format";

const SUB = "₀₁₂₃₄₅₆₇₈₉";

export function sub(n: number): string {
  return String(n).replace(/\d/g, (d) => SUB[Number(d)]);
}

/** Signed integer with real minus sign, e.g. "−411", "+2". */
export function fmtSigned(value: number, digits = 0): string {
  const rounded = round(value, digits);
  if (rounded === 0) return "0";
  return rounded > 0 ? `+${fmt(rounded, digits)}` : fmt(rounded, digits);
}

export function fmtTemp(value: number, digits = 0): string {
  return `${fmt(value, digits)} °C`;
}

// ─── LB 2: Energiestufen, Linienspektren, gekürztes PSE, Isotope, Edelgasregel ──

export interface ElementEntry {
  z: number;
  symbol: string;
  name: string;
  massNumber: number;
  atomicMass: number;
  period: number;
  /** Hauptgruppe 1..8 (Roman / numeric). */
  mainGroup: number;
  valence: number;
  shells: number[];
  ie1: number;
  en: number | null;
  kind: "Metall" | "Halbmetall" | "Nichtmetall" | "Edelgas";
  ionCharge: number | null;
  ionFormula: string | null;
}

/** Die ersten 20 Elemente des gekürzten Periodensystems (H bis Ca). */
export const PSE_20: ElementEntry[] = [
  { z: 1, symbol: "H", name: "Wasserstoff", massNumber: 1, atomicMass: 1.008, period: 1, mainGroup: 1, valence: 1, shells: [1], ie1: 1312, en: 2.1, kind: "Nichtmetall", ionCharge: 1, ionFormula: "H⁺" },
  { z: 2, symbol: "He", name: "Helium", massNumber: 4, atomicMass: 4.003, period: 1, mainGroup: 8, valence: 2, shells: [2], ie1: 2372, en: null, kind: "Edelgas", ionCharge: 0, ionFormula: null },
  { z: 3, symbol: "Li", name: "Lithium", massNumber: 7, atomicMass: 6.94, period: 2, mainGroup: 1, valence: 1, shells: [2, 1], ie1: 520, en: 1.0, kind: "Metall", ionCharge: 1, ionFormula: "Li⁺" },
  { z: 4, symbol: "Be", name: "Beryllium", massNumber: 9, atomicMass: 9.012, period: 2, mainGroup: 2, valence: 2, shells: [2, 2], ie1: 900, en: 1.5, kind: "Metall", ionCharge: 2, ionFormula: "Be²⁺" },
  { z: 5, symbol: "B", name: "Bor", massNumber: 11, atomicMass: 10.81, period: 2, mainGroup: 3, valence: 3, shells: [2, 3], ie1: 801, en: 2.0, kind: "Halbmetall", ionCharge: null, ionFormula: null },
  { z: 6, symbol: "C", name: "Kohlenstoff", massNumber: 12, atomicMass: 12.01, period: 2, mainGroup: 4, valence: 4, shells: [2, 4], ie1: 1086, en: 2.5, kind: "Nichtmetall", ionCharge: null, ionFormula: null },
  { z: 7, symbol: "N", name: "Stickstoff", massNumber: 14, atomicMass: 14.01, period: 2, mainGroup: 5, valence: 5, shells: [2, 5], ie1: 1402, en: 3.0, kind: "Nichtmetall", ionCharge: -3, ionFormula: "N³⁻" },
  { z: 8, symbol: "O", name: "Sauerstoff", massNumber: 16, atomicMass: 16.0, period: 2, mainGroup: 6, valence: 6, shells: [2, 6], ie1: 1314, en: 3.5, kind: "Nichtmetall", ionCharge: -2, ionFormula: "O²⁻" },
  { z: 9, symbol: "F", name: "Fluor", massNumber: 19, atomicMass: 19.0, period: 2, mainGroup: 7, valence: 7, shells: [2, 7], ie1: 1681, en: 4.0, kind: "Nichtmetall", ionCharge: -1, ionFormula: "F⁻" },
  { z: 10, symbol: "Ne", name: "Neon", massNumber: 20, atomicMass: 20.18, period: 2, mainGroup: 8, valence: 8, shells: [2, 8], ie1: 2081, en: null, kind: "Edelgas", ionCharge: 0, ionFormula: null },
  { z: 11, symbol: "Na", name: "Natrium", massNumber: 23, atomicMass: 22.99, period: 3, mainGroup: 1, valence: 1, shells: [2, 8, 1], ie1: 496, en: 0.9, kind: "Metall", ionCharge: 1, ionFormula: "Na⁺" },
  { z: 12, symbol: "Mg", name: "Magnesium", massNumber: 24, atomicMass: 24.31, period: 3, mainGroup: 2, valence: 2, shells: [2, 8, 2], ie1: 738, en: 1.2, kind: "Metall", ionCharge: 2, ionFormula: "Mg²⁺" },
  { z: 13, symbol: "Al", name: "Aluminium", massNumber: 27, atomicMass: 26.98, period: 3, mainGroup: 3, valence: 3, shells: [2, 8, 3], ie1: 578, en: 1.5, kind: "Metall", ionCharge: 3, ionFormula: "Al³⁺" },
  { z: 14, symbol: "Si", name: "Silicium", massNumber: 28, atomicMass: 28.09, period: 3, mainGroup: 4, valence: 4, shells: [2, 8, 4], ie1: 787, en: 1.8, kind: "Halbmetall", ionCharge: null, ionFormula: null },
  { z: 15, symbol: "P", name: "Phosphor", massNumber: 31, atomicMass: 30.97, period: 3, mainGroup: 5, valence: 5, shells: [2, 8, 5], ie1: 1012, en: 2.1, kind: "Nichtmetall", ionCharge: -3, ionFormula: "P³⁻" },
  { z: 16, symbol: "S", name: "Schwefel", massNumber: 32, atomicMass: 32.06, period: 3, mainGroup: 6, valence: 6, shells: [2, 8, 6], ie1: 1000, en: 2.5, kind: "Nichtmetall", ionCharge: -2, ionFormula: "S²⁻" },
  { z: 17, symbol: "Cl", name: "Chlor", massNumber: 35, atomicMass: 35.45, period: 3, mainGroup: 7, valence: 7, shells: [2, 8, 7], ie1: 1251, en: 3.0, kind: "Nichtmetall", ionCharge: -1, ionFormula: "Cl⁻" },
  { z: 18, symbol: "Ar", name: "Argon", massNumber: 40, atomicMass: 39.95, period: 3, mainGroup: 8, valence: 8, shells: [2, 8, 8], ie1: 1521, en: null, kind: "Edelgas", ionCharge: 0, ionFormula: null },
  { z: 19, symbol: "K", name: "Kalium", massNumber: 39, atomicMass: 39.1, period: 4, mainGroup: 1, valence: 1, shells: [2, 8, 8, 1], ie1: 419, en: 0.8, kind: "Metall", ionCharge: 1, ionFormula: "K⁺" },
  { z: 20, symbol: "Ca", name: "Calcium", massNumber: 40, atomicMass: 40.08, period: 4, mainGroup: 2, valence: 2, shells: [2, 8, 8, 2], ie1: 590, en: 1.0, kind: "Metall", ionCharge: 2, ionFormula: "Ca²⁺" },
];

export interface SuccessiveIeSeries {
  symbol: string;
  name: string;
  z: number;
  valence: number;
  /** Aufeinanderfolgende Ionisierungsenergien in kJ/mol. */
  energies: number[];
}

export const SUCCESSIVE_IE: SuccessiveIeSeries[] = [
  { symbol: "Li", name: "Lithium", z: 3, valence: 1, energies: [520, 7298, 11815] },
  { symbol: "Be", name: "Beryllium", z: 4, valence: 2, energies: [900, 1757, 14849, 21007] },
  { symbol: "C", name: "Kohlenstoff", z: 6, valence: 4, energies: [1086, 2353, 4621, 6223, 37831] },
  { symbol: "Na", name: "Natrium", z: 11, valence: 1, energies: [496, 4562, 6910, 9543, 13354] },
  { symbol: "Mg", name: "Magnesium", z: 12, valence: 2, energies: [738, 1451, 7733, 10543, 13630] },
  { symbol: "Al", name: "Aluminium", z: 13, valence: 3, energies: [578, 1817, 2745, 11577, 14842] },
];

/** Index i (0-based) where removing the (i+1)-th electron hits a new inner energy level. */
export function ieJumpIndex(series: SuccessiveIeSeries): number {
  return series.valence;
}

export interface SpectralElement {
  symbol: string;
  name: string;
  flameColor: string;
  flameCss: string;
  /** Emissionslinien im sichtbaren Bereich: Wellenlänge in nm + Farbklasse. */
  lines: Array<{ nm: number; label: string; colorHex: string }>;
}

export const SPECTRA: SpectralElement[] = [
  {
    symbol: "Li",
    name: "Lithium",
    flameColor: "karminrot",
    flameCss: "lab-flame-red",
    lines: [
      { nm: 671, label: "rot", colorHex: "#ef4444" },
      { nm: 610, label: "orangerot", colorHex: "#f97316" },
    ],
  },
  {
    symbol: "Na",
    name: "Natrium",
    flameColor: "gelb",
    flameCss: "lab-flame-yellow",
    lines: [{ nm: 589, label: "gelb (D‑Linie)", colorHex: "#facc15" }],
  },
  {
    symbol: "K",
    name: "Kalium",
    flameColor: "violett",
    flameCss: "lab-flame-violet",
    lines: [
      { nm: 404, label: "violett", colorHex: "#a855f7" },
      { nm: 766, label: "tiefrot", colorHex: "#dc2626" },
    ],
  },
  {
    symbol: "Ca",
    name: "Calcium",
    flameColor: "ziegelrot",
    flameCss: "lab-flame-brick",
    lines: [
      { nm: 423, label: "blau", colorHex: "#3b82f6" },
      { nm: 616, label: "orange-rot", colorHex: "#ea580c" },
    ],
  },
  {
    symbol: "Ba",
    name: "Barium",
    flameColor: "fahlgrün",
    flameCss: "lab-flame-green",
    lines: [
      { nm: 524, label: "grün", colorHex: "#22c55e" },
      { nm: 553, label: "gelbgrün", colorHex: "#a3e635" },
    ],
  },
  {
    symbol: "Cu",
    name: "Kupfer",
    flameColor: "blaugrün",
    flameCss: "lab-flame-teal",
    lines: [
      { nm: 510, label: "grün", colorHex: "#10b981" },
      { nm: 522, label: "blaugrün", colorHex: "#14b8a6" },
    ],
  },
];

export interface IsotopeSample {
  symbol: string;
  name: string;
  z: number;
  isotopes: Array<{ massNumber: number; massU: number; percent: number }>;
}

export const ISOTOPE_ELEMENTS: IsotopeSample[] = [
  {
    symbol: "Cl",
    name: "Chlor",
    z: 17,
    isotopes: [
      { massNumber: 35, massU: 34.97, percent: 75.8 },
      { massNumber: 37, massU: 36.97, percent: 24.2 },
    ],
  },
  {
    symbol: "B",
    name: "Bor",
    z: 5,
    isotopes: [
      { massNumber: 10, massU: 10.01, percent: 19.9 },
      { massNumber: 11, massU: 11.01, percent: 80.1 },
    ],
  },
  {
    symbol: "C",
    name: "Kohlenstoff",
    z: 6,
    isotopes: [
      { massNumber: 12, massU: 12.0, percent: 98.9 },
      { massNumber: 13, massU: 13.0, percent: 1.1 },
    ],
  },
  {
    symbol: "Mg",
    name: "Magnesium",
    z: 12,
    isotopes: [
      { massNumber: 24, massU: 23.99, percent: 79.0 },
      { massNumber: 25, massU: 24.99, percent: 10.0 },
      { massNumber: 26, massU: 25.98, percent: 11.0 },
    ],
  },
];

export function weightedAtomicMass(isotopes: Array<{ massU: number; percent: number }>): number {
  const totalPct = isotopes.reduce((acc, item) => acc + item.percent, 0);
  if (totalPct <= 0) return 0;
  return isotopes.reduce((acc, item) => acc + (item.massU * item.percent) / totalPct, 0);
}

/** Erwartete Ionenladung nach der Edelgasregel für Hauptgruppenelemente (ohne HG 4 und Edelgase = 0). */
export function ionChargeByMainGroup(mainGroup: number, z: number): number | null {
  if (z === 2 || mainGroup === 8) return 0;
  if (z === 1) return 1;
  if (mainGroup >= 1 && mainGroup <= 3) return mainGroup;
  if (mainGroup >= 5 && mainGroup <= 7) return mainGroup - 8;
  return null;
}

export function formatIonCharge(charge: number): string {
  if (charge === 0) return "0";
  if (charge === 1) return "+";
  if (charge === -1) return MINUS;
  return charge > 0 ? `${charge}+` : `${Math.abs(charge)}${MINUS}`;
}

// ─── LB 3: Elektrolyse, Salzbildung, Redox, Metallreihe, Batterien, Akkus ──────

export interface ElectrolysisSetup {
  id: string;
  name: string;
  formula: string;
  state: "wässrige Lösung" | "Schmelze";
  minVoltage: number;
  cation: string;
  anion: string;
  cathodeReaction: string;
  anodeReaction: string;
  overallEquation: string;
  cathodeObs: string;
  anodeObs: string;
}

export const ELECTROLYSIS_SETUPS: ElectrolysisSetup[] = [
  {
    id: "zni2",
    name: "Zinkiodid-Lösung",
    formula: "ZnI₂(aq)",
    state: "wässrige Lösung",
    minVoltage: 1.3,
    cation: "Zn²⁺",
    anion: "I⁻",
    cathodeReaction: "Zn²⁺ + 2 e⁻ → Zn",
    anodeReaction: "2 I⁻ → I₂ + 2 e⁻",
    overallEquation: "ZnI₂(aq) → Zn + I₂",
    cathodeObs: "Graue Zinknadeln (Dendriten) wachsen am Minuspol.",
    anodeObs: "Braune Iod-Schlieren sinken vom Pluspol nach unten.",
  },
  {
    id: "cucl2",
    name: "Kupfer(II)-chlorid-Lösung",
    formula: "CuCl₂(aq)",
    state: "wässrige Lösung",
    minVoltage: 1.2,
    cation: "Cu²⁺",
    anion: "Cl⁻",
    cathodeReaction: "Cu²⁺ + 2 e⁻ → Cu",
    anodeReaction: "2 Cl⁻ → Cl₂ + 2 e⁻",
    overallEquation: "CuCl₂(aq) → Cu + Cl₂",
    cathodeObs: "Rotbrauner Kupferbelag scheidet sich am Minuspol ab.",
    anodeObs: "Gasbläschen von stechend riechendem Chlor steigen am Pluspol auf.",
  },
  {
    id: "nacl-melt",
    name: "Natriumchlorid-Schmelze",
    formula: "NaCl(l)",
    state: "Schmelze",
    minVoltage: 4.1,
    cation: "Na⁺",
    anion: "Cl⁻",
    cathodeReaction: "Na⁺ + e⁻ → Na",
    anodeReaction: "2 Cl⁻ → Cl₂ + 2 e⁻",
    overallEquation: "2 NaCl(l) → 2 Na + Cl₂",
    cathodeObs: "Silbriges flüssiges Natrium entsteht am Minuspol (unter Luftabschluss).",
    anodeObs: "Gelbgrünes Chlorgas entweicht am Pluspol.",
  },
];

export interface SaltFormationEnergy {
  formula: string;
  name: string;
  /** Aufzuwendende Energie für Zerlegung der Elemente in freie Atome (kJ/mol). */
  atomizationAndDissociation: number;
  /** Ionisierungsenergie des Metalls (kJ/mol). */
  ionizationEnergy: number;
  /** Energieumsatz bei Elektronenaufnahme durch das Nichtmetall (kJ/mol, negativ bei exotherm). */
  electronGainEnergy: number;
  /** Gitterenergie beim Zusammentritt der Ionen zum Kristall (kJ/mol, stark negativ). */
  latticeEnergy: number;
}

export const SALT_FORMATION_ENERGIES: SaltFormationEnergy[] = [
  {
    formula: "NaCl",
    name: "Natriumchlorid",
    atomizationAndDissociation: 229,
    ionizationEnergy: 496,
    electronGainEnergy: -349,
    latticeEnergy: -787,
  },
  {
    formula: "LiF",
    name: "Lithiumfluorid",
    atomizationAndDissociation: 238,
    ionizationEnergy: 520,
    electronGainEnergy: -328,
    latticeEnergy: -1047,
  },
  {
    formula: "KBr",
    name: "Kaliumbromid",
    atomizationAndDissociation: 201,
    ionizationEnergy: 419,
    electronGainEnergy: -325,
    latticeEnergy: -689,
  },
  {
    formula: "MgO",
    name: "Magnesiumoxid",
    atomizationAndDissociation: 396,
    ionizationEnergy: 2189,
    electronGainEnergy: 603,
    latticeEnergy: -3791,
  },
];

export function saltIonTransferOnly(s: SaltFormationEnergy): number {
  return s.ionizationEnergy + s.electronGainEnergy;
}

export function saltTotalReactionEnergy(s: SaltFormationEnergy): number {
  return (
    s.atomizationAndDissociation +
    s.ionizationEnergy +
    s.electronGainEnergy +
    s.latticeEnergy
  );
}

export interface RedoxMetal {
  symbol: string;
  name: string;
  charge: number;
  ionFormula: string;
  solutionColor: string;
  /** Qualitative Reduktionskraft-Skala (höher = unedler, gibt leichter Elektronen ab). */
  reducingRank: number;
}

/** Geordnet von sehr unedel (Index 0) nach edel (Index 5). */
export const METAL_REDOX_SERIES: RedoxMetal[] = [
  { symbol: "Mg", name: "Magnesium", charge: 2, ionFormula: "Mg²⁺", solutionColor: "farblos", reducingRank: 6 },
  { symbol: "Al", name: "Aluminium", charge: 3, ionFormula: "Al³⁺", solutionColor: "farblos", reducingRank: 5 },
  { symbol: "Zn", name: "Zink", charge: 2, ionFormula: "Zn²⁺", solutionColor: "farblos", reducingRank: 4 },
  { symbol: "Fe", name: "Eisen", charge: 2, ionFormula: "Fe²⁺", solutionColor: "blassgrün", reducingRank: 3 },
  { symbol: "Cu", name: "Kupfer", charge: 2, ionFormula: "Cu²⁺", solutionColor: "blau", reducingRank: 2 },
  { symbol: "Ag", name: "Silber", charge: 1, ionFormula: "Ag⁺", solutionColor: "farblos", reducingRank: 1 },
];

/** True, wenn elementares Metall (metalIdx) die Kationen der Lösung (ionIdx) reduziert. */
export function metalReactionOccurs(metalIdx: number, ionIdx: number): boolean {
  return metalIdx >= 0 && ionIdx >= 0 && metalIdx < ionIdx;
}

export interface BalancedMetalRedox {
  occurs: boolean;
  metalCoeff: number;
  ionCoeff: number;
  electronsTransferred: number;
  oxidationHalf: string;
  reductionHalf: string;
  overall: string;
}

export function balancedMetalRedox(metalIdx: number, ionIdx: number): BalancedMetalRedox {
  const m = METAL_REDOX_SERIES[metalIdx];
  const ion = METAL_REDOX_SERIES[ionIdx];
  if (!metalReactionOccurs(metalIdx, ionIdx)) {
    return {
      occurs: false,
      metalCoeff: 0,
      ionCoeff: 0,
      electronsTransferred: 0,
      oxidationHalf: "keine Reaktion",
      reductionHalf: "keine Reaktion",
      overall: `${m.symbol} ist edler oder gleich edel wie ${ion.symbol}: kein Elektronenübergang`,
    };
  }
  const electronsTransferred = (m.charge * ion.charge) / gcd(m.charge, ion.charge);
  const metalCoeff = electronsTransferred / m.charge;
  const ionCoeff = electronsTransferred / ion.charge;
  const mc = metalCoeff === 1 ? "" : `${metalCoeff} `;
  const ic = ionCoeff === 1 ? "" : `${ionCoeff} `;
  const eStr = electronsTransferred === 1 ? "e⁻" : `${electronsTransferred} e⁻`;
  return {
    occurs: true,
    metalCoeff,
    ionCoeff,
    electronsTransferred,
    oxidationHalf: `${mc}${m.symbol} → ${mc}${m.ionFormula} + ${eStr}`,
    reductionHalf: `${ic}${ion.ionFormula} + ${eStr} → ${ic}${ion.symbol}`,
    overall: `${mc}${m.symbol} + ${ic}${ion.ionFormula} → ${mc}${m.ionFormula} + ${ic}${ion.symbol}`,
  };
}

export interface BatteryCell {
  id: string;
  name: string;
  minusLabel: string;
  plusLabel: string;
  anodeReaction: string;
  cathodeReaction: string;
  overall: string;
  /** Orientierungswert der Zellspannung (qualitative Größenordnung in V). */
  voltageV: number;
  rechargeable: boolean;
}

export const BATTERY_CELLS: BatteryCell[] = [
  {
    id: "zn-i2",
    name: "Zink-Iod-Zelle",
    minusLabel: "Zink (Minuspol / Anode)",
    plusLabel: "Graphit in Iodlösung (Pluspol / Kathode)",
    anodeReaction: "Zn → Zn²⁺ + 2 e⁻",
    cathodeReaction: "I₂ + 2 e⁻ → 2 I⁻",
    overall: "Zn + I₂ → Zn²⁺ + 2 I⁻",
    voltageV: 1.3,
    rechargeable: true,
  },
  {
    id: "mg-i2",
    name: "Magnesium-Iod-Zelle",
    minusLabel: "Magnesium (Minuspol / Anode)",
    plusLabel: "Graphit in Iodlösung (Pluspol / Kathode)",
    anodeReaction: "Mg → Mg²⁺ + 2 e⁻",
    cathodeReaction: "I₂ + 2 e⁻ → 2 I⁻",
    overall: "Mg + I₂ → Mg²⁺ + 2 I⁻",
    voltageV: 1.9,
    rechargeable: false,
  },
  {
    id: "daniell",
    name: "Daniell-Element (Zn / Cu)",
    minusLabel: "Zink in Zinksulfatlösung (Minuspol / Anode)",
    plusLabel: "Kupfer in Kupfersulfatlösung (Pluspol / Kathode)",
    anodeReaction: "Zn → Zn²⁺ + 2 e⁻",
    cathodeReaction: "Cu²⁺ + 2 e⁻ → Cu",
    overall: "Zn + Cu²⁺ → Zn²⁺ + Cu",
    voltageV: 1.1,
    rechargeable: false,
  },
  {
    id: "fe-cu",
    name: "Eisen-Kupfer-Element",
    minusLabel: "Eisen in Eisen(II)-Salzlösung (Minuspol / Anode)",
    plusLabel: "Kupfer in Kupfersalzlösung (Pluspol / Kathode)",
    anodeReaction: "Fe → Fe²⁺ + 2 e⁻",
    cathodeReaction: "Cu²⁺ + 2 e⁻ → Cu",
    overall: "Fe + Cu²⁺ → Fe²⁺ + Cu",
    voltageV: 0.78,
    rechargeable: false,
  },
];

// ─── LB 4: Orbitalmodell, MO H₂, Bindigkeit, Formalladung, Mesomerie, EPA, KW ──

export interface OrbitalState {
  valenceElectrons: number;
  orbitalSlots: number;
  /** Anzahl einfach besetzter Valenzorbitale (= typische Bindigkeit bei Nichtmetallen). */
  singleOccupied: number;
  /** Anzahl doppelt besetzter Valenzorbitale (freie Elektronenpaare). */
  pairedOccupied: number;
  emptyOrbitals: number;
}

export function orbitalOccupancy(valenceElectrons: number, period1 = false): OrbitalState {
  const slots = period1 ? 1 : 4;
  const maxE = slots * 2;
  const e = Math.max(0, Math.min(maxE, Math.round(valenceElectrons)));
  if (e <= slots) {
    return {
      valenceElectrons: e,
      orbitalSlots: slots,
      singleOccupied: e,
      pairedOccupied: 0,
      emptyOrbitals: slots - e,
    };
  }
  const paired = e - slots;
  return {
    valenceElectrons: e,
    orbitalSlots: slots,
    singleOccupied: slots - paired,
    pairedOccupied: paired,
    emptyOrbitals: 0,
  };
}

/** Potentielle Energie des H₂-Systems in kJ/mol als Funktion des Kernabstands r in pm (Minimum −436 kJ/mol bei 74 pm). */
export function h2PotentialEnergy(rPm: number): number {
  const de = 436;
  const r0 = 74;
  const a = 0.0195;
  const x = Math.exp(-a * (rPm - r0));
  return de * (x * x - 2 * x);
}

/** Abstoßungskurve zweier He-Atome (kein bindendes Minimum). */
export function he2RepulsionEnergy(rPm: number): number {
  return 180 * Math.exp(-0.028 * (rPm - 95));
}

/** Formalladung eines Atoms: Valenzelektronen − freie Elektronen − Bindungselektronenpaare. */
export function formalCharge(
  valenceElectrons: number,
  freeElectrons: number,
  bondingPairs: number,
): number {
  return valenceElectrons - freeElectrons - bondingPairs;
}

export interface FormalChargeSpecies {
  formula: string;
  name: string;
  totalCharge: number;
  atoms: Array<{ label: string; valence: number; freeE: number; bonds: number }>;
  note: string;
}

export const FORMAL_CHARGE_SPECIES: FormalChargeSpecies[] = [
  {
    formula: "CO",
    name: "Kohlenstoffmonooxid",
    totalCharge: 0,
    atoms: [
      { label: "C", valence: 4, freeE: 2, bonds: 3 },
      { label: "O", valence: 6, freeE: 2, bonds: 3 },
    ],
    note: "Dreifachbindung; C trägt −1, O trägt +1 (Summe 0).",
  },
  {
    formula: "NH₄⁺",
    name: "Ammonium-Ion",
    totalCharge: 1,
    atoms: [
      { label: "N", valence: 5, freeE: 0, bonds: 4 },
      { label: "jedes H", valence: 1, freeE: 0, bonds: 1 },
    ],
    note: "N mit vier Bindungen trägt Formalladung +1.",
  },
  {
    formula: "OH⁻",
    name: "Hydroxid-Ion",
    totalCharge: -1,
    atoms: [
      { label: "O", valence: 6, freeE: 6, bonds: 1 },
      { label: "H", valence: 1, freeE: 0, bonds: 1 },
    ],
    note: "O mit drei freien Elektronenpaaren und einer Bindung trägt Formalladung −1.",
  },
  {
    formula: "CO₃²⁻",
    name: "Carbonat-Ion (eine Grenzstruktur)",
    totalCharge: -2,
    atoms: [
      { label: "C", valence: 4, freeE: 0, bonds: 4 },
      { label: "O (Doppelbindung)", valence: 6, freeE: 4, bonds: 2 },
      { label: "O (Einfachbindung, 2×)", valence: 6, freeE: 6, bonds: 1 },
    ],
    note: "Durch Mesomerie verteilt sich die Ladung gleichmäßig auf alle drei O-Atome (Bindungsordnung 1⅓).",
  },
  {
    formula: "NO₃⁻",
    name: "Nitrat-Ion (eine Grenzstruktur)",
    totalCharge: -1,
    atoms: [
      { label: "N", valence: 5, freeE: 0, bonds: 4 },
      { label: "O (Doppelbindung)", valence: 6, freeE: 4, bonds: 2 },
      { label: "O (Einfachbindung, 2×)", valence: 6, freeE: 6, bonds: 1 },
    ],
    note: "N trägt dauerhaft +1, zwei O-Atome je −1; alle drei N–O-Bindungen sind mesomer gleichwertig.",
  },
];

export interface EpaGeometry {
  bondingGroups: number;
  lonePairs: number;
  totalGroups: number;
  electronGeometry: string;
  molecularShape: string;
  angleDeg: number;
  example: string;
}

export const EPA_GEOMETRIES: EpaGeometry[] = [
  { bondingGroups: 2, lonePairs: 0, totalGroups: 2, electronGeometry: "linear", molecularShape: "linear", angleDeg: 180, example: "CO₂, C₂H₂" },
  { bondingGroups: 3, lonePairs: 0, totalGroups: 3, electronGeometry: "trigonal-planar", molecularShape: "trigonal-planar", angleDeg: 120, example: "BF₃, H₂CO, C₂H₄" },
  { bondingGroups: 2, lonePairs: 1, totalGroups: 3, electronGeometry: "trigonal-planar", molecularShape: "gewinkelt", angleDeg: 118, example: "SO₂, O₃" },
  { bondingGroups: 4, lonePairs: 0, totalGroups: 4, electronGeometry: "tetraedrisch", molecularShape: "tetraedrisch", angleDeg: 109.5, example: "CH₄, NH₄⁺" },
  { bondingGroups: 3, lonePairs: 1, totalGroups: 4, electronGeometry: "tetraedrisch", molecularShape: "trigonal-pyramidal", angleDeg: 107, example: "NH₃" },
  { bondingGroups: 2, lonePairs: 2, totalGroups: 4, electronGeometry: "tetraedrisch", molecularShape: "gewinkelt", angleDeg: 104.5, example: "H₂O" },
];

export function lookupEpa(bondingGroups: number, lonePairs: number): EpaGeometry | undefined {
  return EPA_GEOMETRIES.find((g) => g.bondingGroups === bondingGroups && g.lonePairs === lonePairs);
}

export interface HydrocarbonIsomer {
  formula: string;
  name: string;
  kind: "Alkan" | "Cycloalkan" | "Alken" | "Alkin";
  /** Verzweigung / Ringgröße zur Veranschaulichung. */
  longestChain: number;
  substituents: string;
  boilingC: number;
  /** Zweite Eigenschaft: z. B. E/Z oder Doppelbindungszahl. */
  doubleBonds: number;
  tripleBonds: number;
}

export const HYDROCARBON_ISOMERS: HydrocarbonIsomer[] = [
  { formula: "C₄H₁₀", name: "Butan", kind: "Alkan", longestChain: 4, substituents: "unverzweigt", boilingC: -0.5, doubleBonds: 0, tripleBonds: 0 },
  { formula: "C₄H₁₀", name: "2-Methylpropan", kind: "Alkan", longestChain: 3, substituents: "Methylgruppe an C-2", boilingC: -11.7, doubleBonds: 0, tripleBonds: 0 },
  { formula: "C₅H₁₂", name: "Pentan", kind: "Alkan", longestChain: 5, substituents: "unverzweigt", boilingC: 36.1, doubleBonds: 0, tripleBonds: 0 },
  { formula: "C₅H₁₂", name: "2-Methylbutan", kind: "Alkan", longestChain: 4, substituents: "eine Methylgruppe", boilingC: 27.8, doubleBonds: 0, tripleBonds: 0 },
  { formula: "C₅H₁₂", name: "2,2-Dimethylpropan", kind: "Alkan", longestChain: 3, substituents: "zwei Methylgruppen an C-2", boilingC: 9.5, doubleBonds: 0, tripleBonds: 0 },
  { formula: "C₅H₁₀", name: "Cyclopentan", kind: "Cycloalkan", longestChain: 5, substituents: "Fünfring (2 H weniger als Pentan)", boilingC: 49.3, doubleBonds: 0, tripleBonds: 0 },
  { formula: "C₆H₁₂", name: "Cyclohexan", kind: "Cycloalkan", longestChain: 6, substituents: "Sechsring", boilingC: 80.7, doubleBonds: 0, tripleBonds: 0 },
  { formula: "C₄H₈", name: "(Z)-But-2-en", kind: "Alken", longestChain: 4, substituents: "beide CH₃ auf derselben Seite der C=C-Bindung", boilingC: 3.7, doubleBonds: 1, tripleBonds: 0 },
  { formula: "C₄H₈", name: "(E)-But-2-en", kind: "Alken", longestChain: 4, substituents: "beide CH₃ auf gegenüberliegenden Seiten", boilingC: 0.9, doubleBonds: 1, tripleBonds: 0 },
  { formula: "C₂H₂", name: "Ethin", kind: "Alkin", longestChain: 2, substituents: "Dreifachbindung, linear (180°)", boilingC: -84.0, doubleBonds: 0, tripleBonds: 1 },
];

/** Bestimmt E/Z bei einem Alken mit Prioritäten an C-1 (links) und C-2 (rechts): 1 = höhere Ordnungszahl, 0 = niedrigere. */
export function ezConfiguration(
  leftTopAtomZ: number,
  leftBottomAtomZ: number,
  rightTopAtomZ: number,
  rightBottomAtomZ: number,
): "Z" | "E" | "keine" {
  if (leftTopAtomZ === leftBottomAtomZ || rightTopAtomZ === rightBottomAtomZ) {
    return "keine";
  }
  const leftHigherTop = leftTopAtomZ > leftBottomAtomZ;
  const rightHigherTop = rightTopAtomZ > rightBottomAtomZ;
  return leftHigherTop === rightHigherTop ? "Z" : "E";
}

// ─── LB 5: Elektronegativität, Dipole, Funktionelle Gruppen, Kräfte, Wasser, Salzlösen ──

export interface EnElement {
  symbol: string;
  name: string;
  en: number;
}

export const EN_ELEMENTS: EnElement[] = [
  { symbol: "K", name: "Kalium", en: 0.8 },
  { symbol: "Na", name: "Natrium", en: 0.9 },
  { symbol: "Mg", name: "Magnesium", en: 1.2 },
  { symbol: "H", name: "Wasserstoff", en: 2.1 },
  { symbol: "C", name: "Kohlenstoff", en: 2.5 },
  { symbol: "S", name: "Schwefel", en: 2.5 },
  { symbol: "I", name: "Iod", en: 2.5 },
  { symbol: "Br", name: "Brom", en: 2.8 },
  { symbol: "N", name: "Stickstoff", en: 3.0 },
  { symbol: "Cl", name: "Chlor", en: 3.0 },
  { symbol: "O", name: "Sauerstoff", en: 3.5 },
  { symbol: "F", name: "Fluor", en: 4.0 },
];

export type BondPolarityClass = "unpolare Elektronenpaarbindung" | "polare Elektronenpaarbindung" | "Ionenbindung (Grenzfall)";

export function bondPolarity(enA: number, enB: number): { deltaEn: number; kind: BondPolarityClass } {
  const deltaEn = round(Math.abs(enA - enB), 1);
  if (deltaEn <= 0.4) return { deltaEn, kind: "unpolare Elektronenpaarbindung" };
  if (deltaEn < 1.7) return { deltaEn, kind: "polare Elektronenpaarbindung" };
  return { deltaEn, kind: "Ionenbindung (Grenzfall)" };
}

export interface DipoleMolecule {
  formula: string;
  name: string;
  shape: string;
  hasPolarBonds: boolean;
  isDipole: boolean;
  deltaEnMax: number;
  explanation: string;
}

export const DIPOLE_MOLECULES: DipoleMolecule[] = [
  { formula: "H₂O", name: "Wasser", shape: "gewinkelt (104,5°)", hasPolarBonds: true, isDipole: true, deltaEnMax: 1.4, explanation: "Polare O–H-Bindungen und gewinkelter Bau: Ladungsschwerpunkte fallen nicht zusammen → starker Dipol." },
  { formula: "CO₂", name: "Kohlenstoffdioxid", shape: "linear (180°)", hasPolarBonds: true, isDipole: false, deltaEnMax: 1.0, explanation: "Zwar polare C=O-Bindungen (ΔEN = 1,0), aber symmetrisch linear: Ladungsschwerpunkte fallen auf C zusammen → kein Dipol." },
  { formula: "NH₃", name: "Ammoniak", shape: "trigonal-pyramidal (107°)", hasPolarBonds: true, isDipole: true, deltaEnMax: 0.9, explanation: "Polare N–H-Bindungen zeigen nicht symmetrisch weg → Dipol." },
  { formula: "CH₄", name: "Methan", shape: "tetraedrisch (109,5°)", hasPolarBonds: false, isDipole: false, deltaEnMax: 0.4, explanation: "Schwache Polarität (ΔEN = 0,4) und symmetrischer Tetraeder → unpolar, kein Dipol." },
  { formula: "CCl₄", name: "Tetrachlormethan", shape: "tetraedrisch (109,5°)", hasPolarBonds: true, isDipole: false, deltaEnMax: 0.5, explanation: "Polare C–Cl-Bindungen heben sich im symmetrischen Tetraeder gegenseitig auf → kein Dipol." },
  { formula: "CHCl₃", name: "Trichlormethan", shape: "tetraedrisch (unsymmetrisch)", hasPolarBonds: true, isDipole: true, deltaEnMax: 0.5, explanation: "Drei stark elektronegative Cl-Atome auf einer Seite, ein H-Atom gegenüber → Dipol." },
];

export interface FunctionalGroupInfo {
  id: "alkohol" | "aldehyd" | "keton" | "carbonsaeure";
  className: string;
  groupName: string;
  formulaPattern: string;
  suffix: string;
  prefix: string;
  exampleName: string;
  exampleFormula: string;
  use: string;
}

export const FUNCTIONAL_GROUPS: FunctionalGroupInfo[] = [
  {
    id: "alkohol",
    className: "Alkohole (Alkanole)",
    groupName: "Hydroxygruppe",
    formulaPattern: "–OH",
    suffix: "-ol",
    prefix: "Hydroxy-",
    exampleName: "Ethanol",
    exampleFormula: "CH₃–CH₂–OH",
    use: "Desinfektionsmittel, Lösemittel, Brennspiritus",
  },
  {
    id: "aldehyd",
    className: "Aldehyde (Alkanale)",
    groupName: "Aldehydgruppe (endständige Carbonylgruppe)",
    formulaPattern: "–CHO",
    suffix: "-al",
    prefix: "Oxo- (bzw. Formyl-)",
    exampleName: "Ethanal",
    exampleFormula: "CH₃–CHO",
    use: "Zwischenprodukt der Technik, Aromastoffe (z. B. Zimtaldehyd)",
  },
  {
    id: "keton",
    className: "Ketone (Alkanone)",
    groupName: "Ketogruppe (mittelständige Carbonylgruppe)",
    formulaPattern: "–CO–",
    suffix: "-on",
    prefix: "Oxo-",
    exampleName: "Propanon (Aceton)",
    exampleFormula: "CH₃–CO–CH₃",
    use: "Nagellackentferner, technisches Lösemittel",
  },
  {
    id: "carbonsaeure",
    className: "Carbonsäuren (Alkansäuren)",
    groupName: "Carboxygruppe",
    formulaPattern: "–COOH",
    suffix: "-säure",
    prefix: "–",
    exampleName: "Ethansäure (Essigsäure)",
    exampleFormula: "CH₃–COOH",
    use: "Speiseessig, Entkalker, Konservierung",
  },
];

export interface GroupReagentResult {
  substance: string;
  classLabel: string;
  btb: string;
  can: string;
  dnph: string;
  schiff: string;
}

export const GROUP_REAGENT_TABLE: GroupReagentResult[] = [
  {
    substance: "Propan-1-ol",
    classLabel: "Alkohol",
    btb: "grün (neutral)",
    can: "tiefrot (positiv: –OH)",
    dnph: "keine Fällung",
    schiff: "farblos (negativ)",
  },
  {
    substance: "Propanal",
    classLabel: "Aldehyd",
    btb: "grün (neutral)",
    can: "gelb (negativ)",
    dnph: "gelb-oranger Niederschlag (Carbonylgruppe)",
    schiff: "violettrot (positiv: Aldehyd)",
  },
  {
    substance: "Propanon",
    classLabel: "Keton",
    btb: "grün (neutral)",
    can: "gelb (negativ)",
    dnph: "gelb-oranger Niederschlag (Carbonylgruppe)",
    schiff: "farblos (negativ: kein Aldehyd)",
  },
  {
    substance: "Propansäure",
    classLabel: "Carbonsäure",
    btb: "gelb (sauer)",
    can: "gelb (negativ)",
    dnph: "keine Fällung",
    schiff: "farblos (negativ)",
  },
];

export interface MolecularPropertyRow {
  name: string;
  formula: string;
  molarMass: number;
  boilingC: number;
  /** Stark vereinfachter Vergleichswert der Viskosität bei 20 °C in mPa·s (zur Reihenfolge). */
  viscosityMPas: number;
  dominantForce: "London-Dispersionswechselwirkung" | "Dipol-Dipol-Wechselwirkung" | "Wasserstoffbrücken";
  note: string;
}

export const BOILING_SERIES_M60: MolecularPropertyRow[] = [
  { name: "Butan", formula: "C₄H₁₀", molarMass: 58.1, boilingC: -0.5, viscosityMPas: 0.17, dominantForce: "London-Dispersionswechselwirkung", note: "Unpolar: nur schwache London-Dispersionswechselwirkungen." },
  { name: "Propanal", formula: "C₂H₅CHO", molarMass: 58.1, boilingC: 49, viscosityMPas: 0.36, dominantForce: "Dipol-Dipol-Wechselwirkung", note: "Permanenter Dipol durch C=O-Gruppe, aber keine H-Brücken unter sich." },
  { name: "Propanon", formula: "CH₃COCH₃", molarMass: 58.1, boilingC: 56, viscosityMPas: 0.32, dominantForce: "Dipol-Dipol-Wechselwirkung", note: "Dipol-Dipol-Wechselwirkungen zusätzlich zur Dispersion." },
  { name: "Propan-1-ol", formula: "C₃H₇OH", molarMass: 60.1, boilingC: 97, viscosityMPas: 2.2, dominantForce: "Wasserstoffbrücken", note: "–OH-Gruppe bildet Wasserstoffbrücken zwischen den Molekülen." },
  { name: "Ethansäure", formula: "CH₃COOH", molarMass: 60.1, boilingC: 118, viscosityMPas: 1.2, dominantForce: "Wasserstoffbrücken", note: "Sehr starke Wasserstoffbrücken (Doppelbrücken / Dimere)." },
];

/** Vergleich mehrwertiger Alkohole für Viskosität & H-Brücken. */
export const POLYOL_VISCOSITY: MolecularPropertyRow[] = [
  { name: "Propan-1-ol (1 × –OH)", formula: "C₃H₇OH", molarMass: 60.1, boilingC: 97, viscosityMPas: 2.2, dominantForce: "Wasserstoffbrücken", note: "Dünnflüssig, eine OH-Gruppe." },
  { name: "Propan-1,2-diol (2 × –OH)", formula: "C₃H₆(OH)₂", molarMass: 76.1, boilingC: 188, viscosityMPas: 56, dominantForce: "Wasserstoffbrücken", note: "Deutlich zähflüssiger durch vernetzte H-Brücken." },
  { name: "Propantriol / Glycerin (3 × –OH)", formula: "C₃H₅(OH)₃", molarMass: 92.1, boilingC: 290, viscosityMPas: 1410, dominantForce: "Wasserstoffbrücken", note: "Sehr zähflüssig durch dreidimensionales H-Brückennetz." },
];

/** Dichte von Eis (−10..0 °C) und flüssigem Wasser (0..30 °C) in g/cm³, zeigt das Maximum bei 4 °C. */
export function waterDensity(tempC: number, icePhase = false): number {
  if (icePhase || tempC < 0) {
    return round(0.917 - 0.00012 * tempC, 4);
  }
  if (tempC <= 12) {
    // Parabolische Näherung um das Maximum 1,0000 g/cm³ bei 4 °C (0 °C ≈ 0,9998)
    const d = 1.0 - 0.0000081 * (tempC - 4) ** 2;
    return round(d, 4);
  }
  const d = 0.9995 - 0.00018 * (tempC - 12);
  return round(d, 4);
}

export interface SolubilityCase {
  solute: string;
  soluteType: string;
  solvent: "Wasser" | "Benzin" | "Ethanol";
  dissolves: boolean;
  reason: string;
}

export const SOLUBILITY_CASES: SolubilityCase[] = [
  { solute: "Kochsalz (NaCl)", soluteType: "Salz (Ionen)", solvent: "Wasser", dissolves: true, reason: "Polare Wassermoleküle hydratisieren Na⁺ und Cl⁻ (Ion-Dipol-Wechselwirkungen)." },
  { solute: "Kochsalz (NaCl)", soluteType: "Salz (Ionen)", solvent: "Benzin", dissolves: false, reason: "Unpolares Benzin kann keine Ion-Dipol-Wechselwirkungen ausbilden." },
  { solute: "Speiseöl", soluteType: "unpolar / lipophil", solvent: "Wasser", dissolves: false, reason: "Öl ist hydrophob; Wassermoleküle bleiben über Wasserstoffbrücken lieber unter sich." },
  { solute: "Speiseöl", soluteType: "unpolar / lipophil", solvent: "Benzin", dissolves: true, reason: "Beide sind unpolar: gleichartige London-Dispersionswechselwirkungen ermöglichen Mischung." },
  { solute: "Iod (I₂)", soluteType: "unpolar / lipophil", solvent: "Benzin", dissolves: true, reason: "Unpolare I₂-Moleküle lösen sich violett im unpolaren Benzin." },
  { solute: "Ethanol", soluteType: "amphiphil (polar + unpolar)", solvent: "Wasser", dissolves: true, reason: "Die –OH-Gruppe bildet Wasserstoffbrücken zu Wasser." },
  { solute: "Ethanol", soluteType: "amphiphil (polar + unpolar)", solvent: "Benzin", dissolves: true, reason: "Die unpolare Ethylgruppe wechselwirkt mit Alkanen im Benzin." },
];

export interface SaltSolutionEnergy {
  formula: string;
  name: string;
  molarMass: number;
  /** Lösungsenergie ΔE_i beim Auflösen in viel Wasser (kJ/mol). Negativ = exotherm (Erwärmung). */
  solutionEnergyKjPerMol: number;
  /** Gitterenergie zum Überwinden des Ionengitters (positiv für Aufwendung, kJ/mol). */
  latticeBreakKj: number;
  /** Hydratationsenergie der Ionen (negativ für Freisetzung, kJ/mol). */
  hydrationKj: number;
  soluble: boolean;
}

export const SALT_SOLUTION_DATA: SaltSolutionEnergy[] = [
  {
    formula: "CaCl₂",
    name: "Calciumchlorid",
    molarMass: 111.0,
    latticeBreakKj: 2258,
    hydrationKj: -2339,
    solutionEnergyKjPerMol: -81.0,
    soluble: true,
  },
  {
    formula: "NaCl",
    name: "Natriumchlorid",
    molarMass: 58.4,
    latticeBreakKj: 787,
    hydrationKj: -783,
    solutionEnergyKjPerMol: 4.0,
    soluble: true,
  },
  {
    formula: "KNO₃",
    name: "Kaliumnitrat",
    molarMass: 101.1,
    latticeBreakKj: 684,
    hydrationKj: -649,
    solutionEnergyKjPerMol: 35.0,
    soluble: true,
  },
  {
    formula: "NH₄NO₃",
    name: "Ammoniumnitrat",
    molarMass: 80.0,
    latticeBreakKj: 646,
    hydrationKj: -620,
    solutionEnergyKjPerMol: 26.0,
    soluble: true,
  },
  {
    formula: "BaSO₄",
    name: "Bariumsulfat",
    molarMass: 233.4,
    latticeBreakKj: 2423,
    hydrationKj: -2397,
    solutionEnergyKjPerMol: 26.0,
    soluble: false,
  },
];

export const C_WATER_J_PER_GK = 4.19;

/** Temperaturänderung ΔT in K beim Lösen von saltMassG g Salz in waterMassG g Wasser. */
export function solutionDeltaT(
  salt: SaltSolutionEnergy,
  saltMassG: number,
  waterMassG: number,
): number {
  if (!salt.soluble || saltMassG <= 0 || waterMassG <= 0) return 0;
  const moles = saltMassG / salt.molarMass;
  // Wärme Q an die Lösung: Q = -n · ΔE_Lösung (kJ -> J)
  const qWaterJ = -moles * salt.solutionEnergyKjPerMol * 1000;
  const totalMassG = waterMassG + saltMassG;
  return qWaterJ / (C_WATER_J_PER_GK * totalMassG);
}
