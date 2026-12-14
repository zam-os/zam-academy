/**
 * Pure chemistry of Chemie 12 at the Berufsoberschule (T, ABU, GH): the
 * numbers the models draw and the exercises ask for come from here, so a lab
 * and its tasks never disagree.
 */

// ─── Atombau und Periodensystem (LB 2) ──────────────────────────────────

export interface ElementEntry {
  z: number;
  symbol: string;
  name: string;
  /** Nukleonenzahl des häufigsten Isotops. */
  massNumber: number;
  /** Mittlere Atommasse in u, gerundet wie im Tafelwerk. */
  atomicMass: number;
  period: number;
  /** Hauptgruppe I bis VIII als Zahl. */
  mainGroup: number;
  /** Elektronegativität (Pauling-Skala, gerundete Schulwerte); null für Edelgase. */
  en: number | null;
  kind: "Metall" | "Nichtmetall" | "Halbmetall" | "Edelgas";
}

/** Gekürztes Periodensystem mit den Elementen 1 bis 20. */
export const ELEMENTS: ElementEntry[] = [
  { z: 1, symbol: "H", name: "Wasserstoff", massNumber: 1, atomicMass: 1.008, period: 1, mainGroup: 1, en: 2.1, kind: "Nichtmetall" },
  { z: 2, symbol: "He", name: "Helium", massNumber: 4, atomicMass: 4.003, period: 1, mainGroup: 8, en: null, kind: "Edelgas" },
  { z: 3, symbol: "Li", name: "Lithium", massNumber: 7, atomicMass: 6.94, period: 2, mainGroup: 1, en: 1.0, kind: "Metall" },
  { z: 4, symbol: "Be", name: "Beryllium", massNumber: 9, atomicMass: 9.012, period: 2, mainGroup: 2, en: 1.5, kind: "Metall" },
  { z: 5, symbol: "B", name: "Bor", massNumber: 11, atomicMass: 10.81, period: 2, mainGroup: 3, en: 2.0, kind: "Halbmetall" },
  { z: 6, symbol: "C", name: "Kohlenstoff", massNumber: 12, atomicMass: 12.01, period: 2, mainGroup: 4, en: 2.5, kind: "Nichtmetall" },
  { z: 7, symbol: "N", name: "Stickstoff", massNumber: 14, atomicMass: 14.01, period: 2, mainGroup: 5, en: 3.0, kind: "Nichtmetall" },
  { z: 8, symbol: "O", name: "Sauerstoff", massNumber: 16, atomicMass: 16.0, period: 2, mainGroup: 6, en: 3.5, kind: "Nichtmetall" },
  { z: 9, symbol: "F", name: "Fluor", massNumber: 19, atomicMass: 19.0, period: 2, mainGroup: 7, en: 4.0, kind: "Nichtmetall" },
  { z: 10, symbol: "Ne", name: "Neon", massNumber: 20, atomicMass: 20.18, period: 2, mainGroup: 8, en: null, kind: "Edelgas" },
  { z: 11, symbol: "Na", name: "Natrium", massNumber: 23, atomicMass: 22.99, period: 3, mainGroup: 1, en: 0.9, kind: "Metall" },
  { z: 12, symbol: "Mg", name: "Magnesium", massNumber: 24, atomicMass: 24.31, period: 3, mainGroup: 2, en: 1.2, kind: "Metall" },
  { z: 13, symbol: "Al", name: "Aluminium", massNumber: 27, atomicMass: 26.98, period: 3, mainGroup: 3, en: 1.5, kind: "Metall" },
  { z: 14, symbol: "Si", name: "Silicium", massNumber: 28, atomicMass: 28.09, period: 3, mainGroup: 4, en: 1.8, kind: "Halbmetall" },
  { z: 15, symbol: "P", name: "Phosphor", massNumber: 31, atomicMass: 30.97, period: 3, mainGroup: 5, en: 2.1, kind: "Nichtmetall" },
  { z: 16, symbol: "S", name: "Schwefel", massNumber: 32, atomicMass: 32.06, period: 3, mainGroup: 6, en: 2.5, kind: "Nichtmetall" },
  { z: 17, symbol: "Cl", name: "Chlor", massNumber: 35, atomicMass: 35.45, period: 3, mainGroup: 7, en: 3.0, kind: "Nichtmetall" },
  { z: 18, symbol: "Ar", name: "Argon", massNumber: 40, atomicMass: 39.95, period: 3, mainGroup: 8, en: null, kind: "Edelgas" },
  { z: 19, symbol: "K", name: "Kalium", massNumber: 39, atomicMass: 39.1, period: 4, mainGroup: 1, en: 0.8, kind: "Metall" },
  { z: 20, symbol: "Ca", name: "Calcium", massNumber: 40, atomicMass: 40.08, period: 4, mainGroup: 2, en: 1.0, kind: "Metall" },
];

export function element(z: number): ElementEntry {
  const entry = ELEMENTS[z - 1];
  if (!entry) throw new RangeError(`Kein Element mit Z = ${z} im gekürzten Periodensystem`);
  return entry;
}

export function elementBySymbol(symbol: string): ElementEntry {
  const entry = ELEMENTS.find((e) => e.symbol === symbol);
  if (!entry) throw new RangeError(`Unbekanntes Symbol ${symbol}`);
  return entry;
}

/** Atommassen weiterer Elemente, die in Salzen und Rechnungen vorkommen. */
export const EXTRA_MASSES: Record<string, number> = { Fe: 55.85, Cu: 63.55, Zn: 65.38, Ag: 107.87, I: 126.9, Ba: 137.33, Br: 79.9 };

export function atomicMass(symbol: string): number {
  return EXTRA_MASSES[symbol] ?? elementBySymbol(symbol).atomicMass;
}

/** Elektronen je Schale im Energiestufenmodell (gilt für Z = 1 bis 20). */
export function shellConfig(z: number): number[] {
  const capacities = [2, 8, 8, 2];
  const shells: number[] = [];
  let rest = z;
  for (const capacity of capacities) {
    if (rest <= 0) break;
    shells.push(Math.min(capacity, rest));
    rest -= capacity;
  }
  return shells;
}

/** Valenzelektronen: Elektronen der äußersten Schale; Helium hat 2. */
export function valenceElectrons(z: number): number {
  const shells = shellConfig(z);
  return shells[shells.length - 1];
}

export interface Subshell {
  /** z. B. "2p" */
  name: string;
  /** Zahl der Orbitale (s: 1, p: 3). */
  orbitals: number;
  electrons: number;
}

const SUBSHELL_ORDER: Array<[string, number]> = [["1s", 1], ["2s", 1], ["2p", 3], ["3s", 1], ["3p", 3], ["4s", 1]];

/** Besetzung nach dem Energieprinzip (Aufbau bis 4s, also Z = 1 bis 20). */
export function orbitalConfig(z: number): Subshell[] {
  let rest = z;
  const result: Subshell[] = [];
  for (const [name, orbitals] of SUBSHELL_ORDER) {
    const electrons = Math.max(0, Math.min(2 * orbitals, rest));
    result.push({ name, orbitals, electrons });
    rest -= electrons;
  }
  return result;
}

/** Elektronenkonfiguration als Text, z. B. "1s² 2s² 2p⁴". */
export function configText(z: number): string {
  const sup = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶"];
  return orbitalConfig(z)
    .filter((s) => s.electrons > 0)
    .map((s) => `${s.name}${sup[s.electrons]}`)
    .join(" ");
}

/**
 * Pfeile je Orbital in der Kästchenschreibweise nach der Hund'schen Regel:
 * erst jedes Orbital einfach (↑), dann paaren (↑↓).
 */
export function boxArrows(subshell: Subshell): number[] {
  const boxes = Array.from({ length: subshell.orbitals }, () => 0);
  for (let e = 0; e < subshell.electrons; e++) boxes[e % subshell.orbitals]++;
  return boxes;
}

export function unpairedElectrons(z: number): number {
  return orbitalConfig(z)
    .flatMap(boxArrows)
    .filter((count) => count === 1).length;
}

/**
 * Ladungszahl des Atom-Ions nach der Edelgasregel: Hauptgruppe I bis III
 * geben Elektronen ab, V bis VII nehmen auf. Für IV, VIII und H ohne
 * eindeutige Regel gibt die Funktion null zurück.
 */
export function ionCharge(z: number): number | null {
  const e = element(z);
  if (e.z === 1 || e.mainGroup === 4 || e.mainGroup === 8) return null;
  return e.mainGroup <= 3 ? e.mainGroup : e.mainGroup - 8;
}

const SUP_DIGITS: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
const SUB_DIGITS: Record<string, string> = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };

export function sup(n: number): string {
  return String(n).replace(/\d/g, (d) => SUP_DIGITS[d]);
}

export function sub(n: number): string {
  return n === 1 ? "" : String(n).replace(/\d/g, (d) => SUB_DIGITS[d]);
}

/** Ladung als Hochzahl: +1 → "⁺", −2 → "²⁻", 0 → "". */
export function chargeText(charge: number): string {
  if (charge === 0) return "";
  const size = Math.abs(charge) === 1 ? "" : sup(Math.abs(charge));
  return `${size}${charge > 0 ? "⁺" : "⁻"}`;
}

// ─── Salze und Verhältnisformeln (LB 3) ─────────────────────────────────

export interface Ion {
  name: string;
  /** Formel ohne Ladung, z. B. "SO₄" oder "Na". */
  core: string;
  charge: number;
  /** Mehratomig: In der Verhältnisformel mit Klammer, wenn die Anzahl größer als 1 ist. */
  polyatomic: boolean;
  /** Zusammensetzung für die molare Masse. */
  atoms: Record<string, number>;
}

export const CATIONS: Ion[] = [
  { name: "Natrium-Ion", core: "Na", charge: 1, polyatomic: false, atoms: { Na: 1 } },
  { name: "Kalium-Ion", core: "K", charge: 1, polyatomic: false, atoms: { K: 1 } },
  { name: "Ammonium-Ion", core: "NH₄", charge: 1, polyatomic: true, atoms: { N: 1, H: 4 } },
  { name: "Magnesium-Ion", core: "Mg", charge: 2, polyatomic: false, atoms: { Mg: 1 } },
  { name: "Calcium-Ion", core: "Ca", charge: 2, polyatomic: false, atoms: { Ca: 1 } },
  { name: "Eisen(II)-Ion", core: "Fe", charge: 2, polyatomic: false, atoms: { Fe: 1 } },
  { name: "Eisen(III)-Ion", core: "Fe", charge: 3, polyatomic: false, atoms: { Fe: 1 } },
  { name: "Aluminium-Ion", core: "Al", charge: 3, polyatomic: false, atoms: { Al: 1 } },
];

export const ANIONS: Ion[] = [
  { name: "Chlorid-Ion", core: "Cl", charge: -1, polyatomic: false, atoms: { Cl: 1 } },
  { name: "Hydroxid-Ion", core: "OH", charge: -1, polyatomic: true, atoms: { O: 1, H: 1 } },
  { name: "Nitrat-Ion", core: "NO₃", charge: -1, polyatomic: true, atoms: { N: 1, O: 3 } },
  { name: "Oxid-Ion", core: "O", charge: -2, polyatomic: false, atoms: { O: 1 } },
  { name: "Sulfid-Ion", core: "S", charge: -2, polyatomic: false, atoms: { S: 1 } },
  { name: "Carbonat-Ion", core: "CO₃", charge: -2, polyatomic: true, atoms: { C: 1, O: 3 } },
  { name: "Sulfat-Ion", core: "SO₄", charge: -2, polyatomic: true, atoms: { S: 1, O: 4 } },
  { name: "Phosphat-Ion", core: "PO₄", charge: -3, polyatomic: true, atoms: { P: 1, O: 4 } },
];

export function gcdInt(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcdInt(b, a % b);
}

/** Zahlenverhältnis Kationen : Anionen, sodass die Ladungen sich ausgleichen. */
export function saltRatio(cation: Ion, anion: Ion): [number, number] {
  const q = cation.charge;
  const a = -anion.charge;
  const lcm = (q * a) / gcdInt(q, a);
  return [lcm / q, lcm / a];
}

function part(ion: Ion, count: number): string {
  if (count === 1) return ion.core;
  return ion.polyatomic ? `(${ion.core})${sub(count)}` : `${ion.core}${sub(count)}`;
}

export function saltFormula(cation: Ion, anion: Ion): string {
  const [k, a] = saltRatio(cation, anion);
  return part(cation, k) + part(anion, a);
}

/** A formula with given counts, e.g. for typical wrong formulas in tasks. */
export function formulaWith(cation: Ion, k: number, anion: Ion, a: number): string {
  return part(cation, k) + part(anion, a);
}

/** Name des Salzes, z. B. "Eisen(III)-sulfat" oder "Ammoniumchlorid". */
export function saltName(cation: Ion, anion: Ion): string {
  const cationName = cation.name.replace("-Ion", "");
  const anionName = anion.name.replace("-Ion", "").toLowerCase();
  return cationName.includes("(") ? `${cationName}-${anionName}` : `${cationName}${anionName}`;
}

export function molarMassOf(atoms: Record<string, number>): number {
  return Object.entries(atoms).reduce((sum, [symbol, count]) => sum + count * atomicMass(symbol), 0);
}

export function saltMolarMass(cation: Ion, anion: Ion): number {
  const [k, a] = saltRatio(cation, anion);
  const atoms: Record<string, number> = {};
  for (const [ion, count] of [[cation, k], [anion, a]] as const) {
    for (const [symbol, n] of Object.entries(ion.atoms)) atoms[symbol] = (atoms[symbol] ?? 0) + n * count;
  }
  return molarMassOf(atoms);
}

/** Reaktionsgleichungen zum Ausgleichen: Formeln und richtige Koeffizienten. */
export interface BalanceReaction {
  words: string;
  species: Array<{ formula: string; atoms: Record<string, number>; side: "left" | "right" }>;
  coefficients: number[];
}

export const BALANCE_REACTIONS: BalanceReaction[] = [
  {
    words: "Magnesium + Sauerstoff → Magnesiumoxid",
    species: [
      { formula: "Mg", atoms: { Mg: 1 }, side: "left" },
      { formula: "O₂", atoms: { O: 2 }, side: "left" },
      { formula: "MgO", atoms: { Mg: 1, O: 1 }, side: "right" },
    ],
    coefficients: [2, 1, 2],
  },
  {
    words: "Natrium + Chlor → Natriumchlorid",
    species: [
      { formula: "Na", atoms: { Na: 1 }, side: "left" },
      { formula: "Cl₂", atoms: { Cl: 2 }, side: "left" },
      { formula: "NaCl", atoms: { Na: 1, Cl: 1 }, side: "right" },
    ],
    coefficients: [2, 1, 2],
  },
  {
    words: "Aluminium + Sauerstoff → Aluminiumoxid",
    species: [
      { formula: "Al", atoms: { Al: 1 }, side: "left" },
      { formula: "O₂", atoms: { O: 2 }, side: "left" },
      { formula: "Al₂O₃", atoms: { Al: 2, O: 3 }, side: "right" },
    ],
    coefficients: [4, 3, 2],
  },
  {
    words: "Wasserstoff + Sauerstoff → Wasser",
    species: [
      { formula: "H₂", atoms: { H: 2 }, side: "left" },
      { formula: "O₂", atoms: { O: 2 }, side: "left" },
      { formula: "H₂O", atoms: { H: 2, O: 1 }, side: "right" },
    ],
    coefficients: [2, 1, 2],
  },
  {
    words: "Eisen + Chlor → Eisen(III)-chlorid",
    species: [
      { formula: "Fe", atoms: { Fe: 1 }, side: "left" },
      { formula: "Cl₂", atoms: { Cl: 2 }, side: "left" },
      { formula: "FeCl₃", atoms: { Fe: 1, Cl: 3 }, side: "right" },
    ],
    coefficients: [2, 3, 2],
  },
];

/** Atomzahl je Element auf einer Seite für gegebene Koeffizienten. */
export function atomCount(reaction: BalanceReaction, coefficients: number[], side: "left" | "right"): Record<string, number> {
  const counts: Record<string, number> = {};
  reaction.species.forEach((species, i) => {
    if (species.side !== side) return;
    for (const [symbol, n] of Object.entries(species.atoms)) counts[symbol] = (counts[symbol] ?? 0) + n * coefficients[i];
  });
  return counts;
}

export function isBalanced(reaction: BalanceReaction, coefficients: number[]): boolean {
  const left = atomCount(reaction, coefficients, "left");
  const right = atomCount(reaction, coefficients, "right");
  const symbols = new Set([...Object.keys(left), ...Object.keys(right)]);
  return [...symbols].every((s) => left[s] === right[s]);
}

/** Kleinste ganzzahlige Koeffizienten (keine gemeinsamen Teiler). */
export function isLowestTerms(coefficients: number[]): boolean {
  return coefficients.reduce((g, c) => gcdInt(g, c)) === 1;
}

/** Salzbildung aus den Elementen: übertragene Elektronen in der Gesamtgleichung. */
export interface SaltFormation {
  name: string;
  equation: string;
  oxidation: string;
  reduction: string;
  /** Elektronen, die in der Gesamtgleichung übertragen werden. */
  electrons: number;
  metal: string;
  nonmetal: string;
}

export const SALT_FORMATIONS: SaltFormation[] = [
  { name: "Natriumchlorid", equation: "2 Na + Cl₂ → 2 NaCl", oxidation: "2 Na → 2 Na⁺ + 2 e⁻", reduction: "Cl₂ + 2 e⁻ → 2 Cl⁻", electrons: 2, metal: "Na", nonmetal: "Cl" },
  { name: "Magnesiumoxid", equation: "2 Mg + O₂ → 2 MgO", oxidation: "2 Mg → 2 Mg²⁺ + 4 e⁻", reduction: "O₂ + 4 e⁻ → 2 O²⁻", electrons: 4, metal: "Mg", nonmetal: "O" },
  { name: "Eisen(II)-sulfid", equation: "Fe + S → FeS", oxidation: "Fe → Fe²⁺ + 2 e⁻", reduction: "S + 2 e⁻ → S²⁻", electrons: 2, metal: "Fe", nonmetal: "S" },
  { name: "Aluminiumchlorid", equation: "2 Al + 3 Cl₂ → 2 AlCl₃", oxidation: "2 Al → 2 Al³⁺ + 6 e⁻", reduction: "3 Cl₂ + 6 e⁻ → 6 Cl⁻", electrons: 6, metal: "Al", nonmetal: "Cl" },
];

// ─── Moleküle (LB 4) ────────────────────────────────────────────────────

/** Elektronegativitätsdifferenz, gerundet auf eine Nachkommastelle. */
export function deltaEN(a: string, b: string): number {
  const ea = elementBySymbol(a).en ?? 0;
  const eb = elementBySymbol(b).en ?? 0;
  return Math.round(Math.abs(ea - eb) * 10) / 10;
}

/**
 * Bindungsart als Faustregel der Schule: ΔEN unter 0,5 unpolar,
 * 0,5 bis unter 1,7 polar, ab 1,7 überwiegend ionisch.
 */
export function bondType(delta: number): "unpolare Elektronenpaarbindung" | "polare Elektronenpaarbindung" | "Ionenbindung" {
  if (delta < 0.5) return "unpolare Elektronenpaarbindung";
  if (delta < 1.7) return "polare Elektronenpaarbindung";
  return "Ionenbindung";
}

export interface MoleculeShape {
  name: string;
  angle: number;
}

/**
 * Elektronenpaarabstoßungsmodell: Zahl der Bindungsrichtungen (Mehrfachbindungen
 * zählen einfach) und nichtbindender Elektronenpaare am Zentralatom.
 */
export function vseprShape(bonded: number, lonePairs: number): MoleculeShape | null {
  const key = `${bonded}:${lonePairs}`;
  const table: Record<string, MoleculeShape> = {
    "2:0": { name: "linear", angle: 180 },
    "3:0": { name: "trigonal-planar", angle: 120 },
    "4:0": { name: "tetraedrisch", angle: 109.5 },
    "3:1": { name: "trigonal-pyramidal", angle: 107 },
    "2:2": { name: "gewinkelt", angle: 104.5 },
    "2:1": { name: "gewinkelt", angle: 117 },
  };
  return table[key] ?? null;
}

export interface MoleculeEntry {
  formula: string;
  name: string;
  /** Gesamtvalenzelektronen einschließlich Ladung. */
  valenceElectrons: number;
  bonded: number;
  lonePairs: number;
  /** Polar gebaut (Dipolmolekül)? */
  dipole: boolean;
  /** Bindung, deren Polarität betrachtet wird. */
  bond: [string, string];
}

export const MOLECULES: MoleculeEntry[] = [
  { formula: "CO₂", name: "Kohlenstoffdioxid", valenceElectrons: 16, bonded: 2, lonePairs: 0, dipole: false, bond: ["C", "O"] },
  { formula: "H₂O", name: "Wasser", valenceElectrons: 8, bonded: 2, lonePairs: 2, dipole: true, bond: ["O", "H"] },
  { formula: "NH₃", name: "Ammoniak", valenceElectrons: 8, bonded: 3, lonePairs: 1, dipole: true, bond: ["N", "H"] },
  { formula: "CH₄", name: "Methan", valenceElectrons: 8, bonded: 4, lonePairs: 0, dipole: false, bond: ["C", "H"] },
  { formula: "SO₃", name: "Schwefeltrioxid", valenceElectrons: 24, bonded: 3, lonePairs: 0, dipole: false, bond: ["S", "O"] },
  { formula: "HCl", name: "Chlorwasserstoff", valenceElectrons: 8, bonded: 1, lonePairs: 3, dipole: true, bond: ["H", "Cl"] },
  { formula: "NH₄⁺", name: "Ammonium-Ion", valenceElectrons: 8, bonded: 4, lonePairs: 0, dipole: false, bond: ["N", "H"] },
];

/** Formalladung = Valenzelektronen des Atoms − nichtbindende Elektronen − Bindungen. */
export function formalCharge(valence: number, nonbonding: number, bonds: number): number {
  return valence - nonbonding - bonds;
}

/** Siedetemperaturen in °C bei 1013 hPa (gerundete Tabellenwerte). */
export const ALKANE_BOILING = [-162, -89, -42, -1, 36, 69, 98, 126];
export const ALCOHOL_BOILING = [65, 78, 97, 118, 138, 157, 176, 195];
export const ALKANE_NAMES = ["Methan", "Ethan", "Propan", "Butan", "Pentan", "Hexan", "Heptan", "Octan"];
export const STEMS = ["Meth", "Eth", "Prop", "But", "Pent", "Hex", "Hept", "Oct"];

/** Molare Massen der Alkane und der Alkan-1-ole in g/mol. */
export function alkaneMass(n: number): number {
  return n * 12.01 + (2 * n + 2) * 1.008;
}

export function alcoholMass(n: number): number {
  return alkaneMass(n) + 16.0;
}

/**
 * Löslichkeit der Alkan-1-ole in Wasser bei 20 °C in g pro 100 g Wasser;
 * Infinity steht für "in jedem Verhältnis mischbar".
 */
export const ALCOHOL_WATER_SOLUBILITY = [Infinity, Infinity, Infinity, 7.7, 2.2, 0.6, 0.2, 0.05];

export function alcoholSolubilityText(n: number): string {
  const s = ALCOHOL_WATER_SOLUBILITY[n - 1];
  return s === Infinity ? "in jedem Verhältnis mischbar" : `${String(s).replace(".", ",")} g in 100 g Wasser`;
}

/** Name eines unverzweigten Kohlenwasserstoffs; bond: 1 Einfach, 2 Doppel, 3 Dreifach. */
export function hydrocarbonName(n: number, bond: 1 | 2 | 3, position: number): { name: string; formula: string; valid: boolean } {
  const stem = STEMS[n - 1];
  const hydrogens = bond === 1 ? 2 * n + 2 : bond === 2 ? 2 * n : 2 * n - 2;
  const formula = `C${sub(n)}H${sub(hydrogens)}`;
  if (bond === 1) return { name: `${stem}an`, formula, valid: true };
  if (n < 2) return { name: "nicht möglich: ein C-Atom bildet keine C=C- oder C≡C-Bindung", formula: "–", valid: false };
  if (position < 1 || position > n - 1) return { name: "Position außerhalb der Kette", formula, valid: false };
  const suffix = bond === 2 ? "en" : "in";
  // Die Kette wird so nummeriert, dass die Mehrfachbindung den kleinsten Lokanten erhält.
  const lowest = Math.min(position, n - position);
  return { name: n <= 3 ? `${stem}${suffix}` : `${stem}-${lowest}-${suffix}`, formula, valid: true };
}

/** Name eines Alkan-ols mit einer Hydroxygruppe an Position pos (niedrigster Lokant). */
export function alcoholName(n: number, position: number): string {
  const stem = STEMS[n - 1];
  const lowest = Math.min(position, n + 1 - position);
  return n <= 2 ? `${stem}anol` : `${stem}an-${lowest}-ol`;
}

// ─── Stöchiometrie (LB 5) ───────────────────────────────────────────────

/** Avogadro-Konstante in 1/mol. */
export const AVOGADRO = 6.022e23;
/** Molares Volumen eines idealen Gases bei 0 °C und 1013 hPa in L/mol. */
export const VM_NORMAL = 22.4;
/** Molares Volumen bei 20 °C und 1013 hPa in L/mol (gerundet). */
export const VM_ROOM = 24.0;

export function amountFromMass(massG: number, molarMass: number): number {
  return massG / molarMass;
}

export function particlesFromAmount(n: number): number {
  return n * AVOGADRO;
}

export function gasVolume(n: number, vm = VM_ROOM): number {
  return n * vm;
}

/**
 * Einheitlich strukturierte stöchiometrische Rechnung: m(A) → n(A) → n(B) → m(B)
 * über das Stoffmengenverhältnis ν(B) : ν(A) der Reaktionsgleichung.
 */
export function stoichMass(massA: number, molarA: number, nuA: number, nuB: number, molarB: number): number {
  return (massA / molarA) * (nuB / nuA) * molarB;
}

export interface StoichScenario {
  name: string;
  equation: string;
  given: string;
  wanted: string;
  molarA: number;
  molarB: number;
  nuA: number;
  nuB: number;
  /** "T" für großtechnisch, "ABU" für Agrar-, Bio- und Umwelttechnik, "alle" für Alltag. */
  context: "T" | "ABU" | "alle";
  unitIn: "kg" | "g";
}

export const STOICH_SCENARIOS: StoichScenario[] = [
  { name: "Aluminiumgewinnung (Schmelzflusselektrolyse)", equation: "2 Al₂O₃ → 4 Al + 3 O₂", given: "Aluminiumoxid", wanted: "Aluminium", molarA: 101.96, molarB: 26.98, nuA: 2, nuB: 4, context: "T", unitIn: "kg" },
  { name: "Kraftstoffverbrauch (Octan als Modell für Benzin)", equation: "2 C₈H₁₈ + 25 O₂ → 16 CO₂ + 18 H₂O", given: "Octan", wanted: "Kohlenstoffdioxid", molarA: 114.22, molarB: 44.01, nuA: 2, nuB: 16, context: "alle", unitIn: "kg" },
  { name: "Ammoniaksynthese für Stickstoffdünger", equation: "N₂ + 3 H₂ → 2 NH₃", given: "Stickstoff", wanted: "Ammoniak", molarA: 28.02, molarB: 17.03, nuA: 1, nuB: 2, context: "ABU", unitIn: "kg" },
  { name: "Phosphatfällung in der Kläranlage", equation: "Fe³⁺ + PO₄³⁻ → FePO₄", given: "Phosphat-Ionen", wanted: "Eisen(III)-Ionen", molarA: 94.97, molarB: 55.85, nuA: 1, nuB: 1, context: "ABU", unitIn: "kg" },
  { name: "Verbrennung von Erdgas (Methan) beim Heizen", equation: "CH₄ + 2 O₂ → CO₂ + 2 H₂O", given: "Methan", wanted: "Kohlenstoffdioxid", molarA: 16.04, molarB: 44.01, nuA: 1, nuB: 1, context: "alle", unitIn: "kg" },
];

/** Massenanteil eines Elements in einer Verbindung in Prozent. */
export function massShare(atoms: Record<string, number>, symbol: string): number {
  return (100 * (atoms[symbol] ?? 0) * atomicMass(symbol)) / molarMassOf(atoms);
}

/** Dichte von Benzin (Octan als Modell) in kg/L. */
export const PETROL_DENSITY = 0.74;

/** CO₂ in kg für einen Benzinverbrauch in Litern (Octan-Modell). */
export function co2FromPetrol(litres: number): number {
  const octane = STOICH_SCENARIOS[1];
  return stoichMass(litres * PETROL_DENSITY, octane.molarA, octane.nuA, octane.nuB, octane.molarB);
}

// ─── Lösungen, Konzentration, Titration ─────────────────────────────────

/** c = n / V; n in mmol und V in mL ergeben mol/L. */
export function concentration(nMmol: number, volumeMl: number): number {
  return nMmol / volumeMl;
}

/** Masse in g, die für eine Maßlösung abgewogen wird: m = c · V · M (V in L). */
export function massForSolution(c: number, volumeL: number, molarMass: number): number {
  return c * volumeL * molarMass;
}

/**
 * Konzentration einer Säure aus einer Neutralisationstitration mit Natronlauge:
 * z(Säure) · n(Säure) = n(OH⁻), also c(S) = c(NaOH) · V(NaOH) / (z · V(S)).
 */
export function acidConcentration(cBase: number, volumeBaseMl: number, protons: number, volumeAcidMl: number): number {
  return (cBase * volumeBaseMl) / (protons * volumeAcidMl);
}

/** Natronlauge bis zum Äquivalenzpunkt in mL. */
export function equivalenceVolume(cAcid: number, volumeAcidMl: number, protons: number, cBase: number): number {
  return (cAcid * volumeAcidMl * protons) / cBase;
}

// ─── Ölfleckversuch (LB 7) ──────────────────────────────────────────────

/** Ölsäure: molare Masse in g/mol und Dichte in g/cm³. */
export const OLEIC_ACID = { molarMass: 282.46, density: 0.895 } as const;

/** Schichtdicke in nm aus dem Ölsäurevolumen (in mm³) und dem Fleckdurchmesser (in cm). */
export function filmThicknessNm(oilVolumeMm3: number, diameterCm: number): number {
  const areaMm2 = Math.PI * (diameterCm * 5) ** 2; // r in mm = d · 10 / 2
  return (oilVolumeMm3 / areaMm2) * 1e6; // mm → nm
}

/**
 * Würfelmodell: Ein Molekül nimmt d³ ein. N_A ≈ V_m / d³ mit dem molaren
 * Volumen V_m = M / ρ der Ölsäure.
 */
export function avogadroEstimate(thicknessNm: number): number {
  const molarVolumeCm3 = OLEIC_ACID.molarMass / OLEIC_ACID.density;
  const cubeCm3 = (thicknessNm * 1e-7) ** 3;
  return molarVolumeCm3 / cubeCm3;
}

/** Zehnerpotenz einer positiven Zahl, z. B. 2,4 · 10²³ → 23. */
export function exponent10(value: number): number {
  return Math.floor(Math.log10(value));
}

/** Wissenschaftliche Schreibweise mit Dezimalkomma: "2,4 · 10²³". */
export function sci(value: number, digits = 1): string {
  const e = exponent10(value);
  const mantissa = value / 10 ** e;
  const rounded = mantissa.toFixed(digits).replace(".", ",");
  return `${rounded} · 10${e < 0 ? "⁻" : ""}${sup(Math.abs(e))}`;
}

// ─── Biomoleküle (S, LB 6) ──────────────────────────────────────────────

/** Energiefaktoren der Lebensmittelinformationsverordnung (LMIV, Anhang XIV) in kJ pro Gramm. */
export const ENERGY_FACTORS = { carbohydrate: 17, protein: 17, fat: 37, fibre: 8 } as const;

export interface Nutrients {
  carbohydrate: number;
  protein: number;
  fat: number;
  fibre?: number;
}

/** Physiologischer Brennwert in kJ für die Massen in Gramm. */
export function energyKj(n: Nutrients): number {
  return (
    ENERGY_FACTORS.carbohydrate * n.carbohydrate +
    ENERGY_FACTORS.protein * n.protein +
    ENERGY_FACTORS.fat * n.fat +
    ENERGY_FACTORS.fibre * (n.fibre ?? 0)
  );
}

/** Anteil eines Nährstoffs am Brennwert in Prozent. */
export function energyShare(n: Nutrients, part: keyof typeof ENERGY_FACTORS): number {
  const total = energyKj(n);
  if (total <= 0) return 0;
  const mass = part === "fibre" ? (n.fibre ?? 0) : n[part];
  return (100 * ENERGY_FACTORS[part] * mass) / total;
}

/** Fettsäuren mit 18 C-Atomen: Schmelztemperatur in °C (gerundete Tabellenwerte). */
export const FATTY_ACIDS = [
  { name: "Stearinsäure", notation: "C18:0", bonds: 0, melting: 69, essential: false },
  { name: "Ölsäure", notation: "C18:1 (Z)", bonds: 1, melting: 13, essential: false },
  { name: "Linolsäure", notation: "C18:2 (Z, ω-6)", bonds: 2, melting: -5, essential: true },
  { name: "α-Linolensäure", notation: "C18:3 (Z, ω-3)", bonds: 3, melting: -11, essential: true },
] as const;

/** Rf-Wert: Laufstrecke des Flecks durch Laufstrecke der Fließmittelfront. */
export function rfValue(spotCm: number, frontCm: number): number {
  return frontCm > 0 ? spotCm / frontCm : 0;
}

/** Elaidinsäure: die E-Form (trans) der Ölsäure, z. B. aus der Fetthärtung. */
export const ELAIDIC_ACID = { name: "Elaidinsäure", notation: "C18:1 (E)", bonds: 1, melting: 45, essential: false } as const;

// ─── Organische Chemie: Funktionelle Gruppen, Erdöl, Ester (LB 6) ───────

export interface FunctionalGroupEntry {
  id: string;
  groupName: string;
  formula: string;
  className: string;
  suffix: string;
  exampleName: string;
  exampleFormula: string;
  boilingC: number;
  hBondsSelf: boolean;
  polarity: "polar" | "schwach polar";
  /** ABU ergänzt die Aminogruppe in LB 6. */
  tracks: Array<"T" | "ABU" | "GH">;
  use: string;
}

export const FUNCTIONAL_GROUPS: FunctionalGroupEntry[] = [
  {
    id: "hydroxy",
    groupName: "Hydroxygruppe",
    formula: "–OH",
    className: "Alkohole",
    suffix: "-ol",
    exampleName: "Ethanol",
    exampleFormula: "CH₃–CH₂–OH",
    boilingC: 78,
    hBondsSelf: true,
    polarity: "polar",
    tracks: ["T", "ABU", "GH"],
    use: "Desinfektions- und Lösungsmittel",
  },
  {
    id: "aldehyd",
    groupName: "Carbonylgruppe (endständig)",
    formula: "–CHO",
    className: "Aldehyde",
    suffix: "-al",
    exampleName: "Ethanal",
    exampleFormula: "CH₃–CHO",
    boilingC: 20,
    hBondsSelf: false,
    polarity: "polar",
    tracks: ["T", "ABU", "GH"],
    use: "Zwischenprodukt der Chemieindustrie und Aromastoff",
  },
  {
    id: "keton",
    groupName: "Carbonylgruppe (innenständig)",
    formula: "–CO–",
    className: "Ketone",
    suffix: "-on",
    exampleName: "Propanon",
    exampleFormula: "CH₃–CO–CH₃",
    boilingC: 56,
    hBondsSelf: false,
    polarity: "polar",
    tracks: ["T", "ABU", "GH"],
    use: "Nagellackentferner und Lösungsmittel (Aceton)",
  },
  {
    id: "carboxy",
    groupName: "Carboxygruppe",
    formula: "–COOH",
    className: "Carbonsäuren",
    suffix: "-säure",
    exampleName: "Ethansäure",
    exampleFormula: "CH₃–COOH",
    boilingC: 118,
    hBondsSelf: true,
    polarity: "polar",
    tracks: ["T", "ABU", "GH"],
    use: "Speiseessig, Konservierung und Entkalker",
  },
  {
    id: "ester",
    groupName: "Estergruppe",
    formula: "–COO–",
    className: "Ester",
    suffix: "-säure…ester",
    exampleName: "Ethansäureethylester",
    exampleFormula: "CH₃–COO–CH₂–CH₃",
    boilingC: 77,
    hBondsSelf: false,
    polarity: "schwach polar",
    tracks: ["T", "ABU", "GH"],
    use: "Fruchtaromen, Klebstoff- und Lacklösemittel",
  },
  {
    id: "amino",
    groupName: "Aminogruppe",
    formula: "–NH₂",
    className: "Amine",
    suffix: "-amin",
    exampleName: "Ethanamin",
    exampleFormula: "CH₃–CH₂–NH₂",
    boilingC: 17,
    hBondsSelf: true,
    polarity: "polar",
    tracks: ["ABU"],
    use: "Baustein von Farbstoffen, Arznei- und Pflanzenschutzmitteln",
  },
];

export const ACID_NAMES = ["Methansäure", "Ethansäure", "Propansäure", "Butansäure"] as const;
export const ALKYL_NAMES = ["methyl", "ethyl", "propyl", "butyl"] as const;

/** Systematischer Name und Summenformel eines unverzweigten Carbonsäureesters. */
export function esterInfo(acidC: number, alcoholC: number): {
  name: string;
  formula: string;
  molarMass: number;
  aroma: string;
} {
  const totalC = acidC + alcoholC;
  const totalH = 2 * totalC;
  const name = `${ACID_NAMES[acidC - 1]}${ALKYL_NAMES[alcoholC - 1]}ester`;
  const formula = `C${sub(totalC)}H${sub(totalH)}O₂`;
  const molarMass = molarMassOf({ C: totalC, H: totalH, O: 2 });
  const aromas: Record<string, string> = {
    "1:2": "Rum-Aroma",
    "2:1": "lösemittelartig, mild fruchtig",
    "2:2": "Klebstoff- und Obstaroma",
    "2:3": "Birnenaroma",
    "2:4": "Apfel- und Birnenaroma",
    "3:2": "Ananas- und Rumaroma",
    "4:1": "Apfelaroma",
    "4:2": "Ananasaroma",
  };
  return { name, formula, molarMass, aroma: aromas[`${acidC}:${alcoholC}`] ?? "fruchtiges Aroma" };
}

export interface CrudeFraction {
  name: string;
  chainRange: string;
  boilingRange: string;
  midTempC: number;
  use: string;
}

export const CRUDE_OIL_FRACTIONS: CrudeFraction[] = [
  { name: "Raffineriegas", chainRange: "C₁ bis C₄", boilingRange: "unter 20 °C", midTempC: 10, use: "Heizgas, Campinggas, Chemie-Rohstoff" },
  { name: "Rohbenzin (Naphtha)", chainRange: "C₅ bis C₁₀", boilingRange: "20 bis 180 °C", midTempC: 110, use: "Ottokraftstoff, Lösemittel, Ausgangsstoff für Kunststoffe" },
  { name: "Kerosin (Petroleum)", chainRange: "C₁₁ bis C₁₄", boilingRange: "180 bis 250 °C", midTempC: 215, use: "Flugturbinenkraftstoff" },
  { name: "Diesel und leichtes Heizöl", chainRange: "C₁₅ bis C₂₀", boilingRange: "250 bis 350 °C", midTempC: 300, use: "Dieselkraftstoff, Heizöl" },
  { name: "Rückstand (Schmieröl, Bitumen)", chainRange: "über C₂₀", boilingRange: "über 350 °C", midTempC: 390, use: "Schmieröle, Paraffin, Straßenbau (Bitumen)" },
];

// ─── Reaktionsgeschwindigkeit und chemisches Gleichgewicht (ABU, LB 7) ──

/** Stoffmengenkonzentration c = n / V (n in mol, V in L → mol/L). */
export function molarity(nMol: number, volumeL: number): number {
  return volumeL > 0 ? nMol / volumeL : 0;
}

/** Mittlere Reaktionsgeschwindigkeit v̄ = |Δc| / Δt oder |Δn| / Δt. */
export function meanRate(deltaQuantity: number, deltaTime: number): number {
  return deltaTime > 0 ? Math.abs(deltaQuantity) / deltaTime : 0;
}

/** Konzentration einer Eduktlösung bei Reaktion 1. Ordnung: c(t) = c₀ · exp(−k·t). */
export function decayConcentration(c0: number, k: number, t: number): number {
  return c0 * Math.exp(-k * t);
}

/** RGT-Regel: Faktor der Geschwindigkeitsänderung bei Temperaturerhöhung ΔT (in K). */
export function rgtFactor(deltaT: number, q10 = 2): number {
  return q10 ** (deltaT / 10);
}

/**
 * Anteil reaktionsfähiger Stöße im einfachen Boltzmann-Modell: exp(−E_A / (R·T)),
 * mit E_A in kJ/mol, T in K und R = 8,314 · 10⁻³ kJ/(mol·K).
 */
export function boltzmannActiveFraction(eaKjMol: number, tempK: number): number {
  const R = 8.314e-3;
  return Math.exp(-eaKjMol / (R * tempK));
}

/**
 * Reaktionsquotient Q_c bzw. Gleichgewichtskonstante K_c für
 * a A + b B ⇌ c C + d D.
 */
export function reactionQuotient(
  cA: number,
  cB: number,
  cC: number,
  cD: number,
  a = 1,
  b = 1,
  c = 1,
  d = 1,
): number {
  const denom = cA ** a * cB ** b;
  return denom > 0 ? (cC ** c * cD ** d) / denom : 0;
}

/**
 * Gleichgewichts-Stoffmenge x des Esters (in mol) bei der Veresterung
 * CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (K_c = 4), ausgehend von
 * nAcid0 mol Säure und nAlc0 mol Alkohol (ohne Anfangsprodukte).
 */
export function esterEquilibriumExtent(nAcid0: number, nAlc0: number, kc = 4): number {
  const a = kc - 1;
  const b = -kc * (nAcid0 + nAlc0);
  const c = kc * nAcid0 * nAlc0;
  if (Math.abs(a) < 1e-9) return (nAcid0 * nAlc0) / (nAcid0 + nAlc0);
  const disc = Math.max(0, b * b - 4 * a * c);
  const root = (-b - Math.sqrt(disc)) / (2 * a);
  return Math.max(0, Math.min(nAcid0, nAlc0, root));
}

/** Ionenprodukt des Wassers bei 25 °C in mol²/L². */
export const KW_25 = 1e-14;

export interface AcidBaseEntry {
  name: string;
  formula: string;
  kind: "acid" | "base";
  strength: "stark" | "mittelstark" | "schwach" | "sehr schwach";
  /** pK_S für Säuren, pK_B für Basen; null bei vollständiger Protolyse starker Säuren/Basen. */
  pK: number | null;
  /** K_S bzw. K_B in mol/L; null bei vollständiger Protolyse. */
  kValue: number | null;
  productUse: string;
}

export const ACID_BASE_CONSTANTS: AcidBaseEntry[] = [
  { name: "Salzsäure", formula: "HCl", kind: "acid", strength: "stark", pK: null, kValue: null, productUse: "Zementschleierentferner, Labor" },
  { name: "Phosphorsäure (1. Stufe)", formula: "H₃PO₄", kind: "acid", strength: "mittelstark", pK: 2.1, kValue: 7.9e-3, productUse: "Rostumwandler, Säuerungsmittel" },
  { name: "Citronensäure (1. Stufe)", formula: "C₆H₈O₇", kind: "acid", strength: "mittelstark", pK: 3.1, kValue: 7.9e-4, productUse: "Entkalker, Zitronensaft" },
  { name: "Ameisensäure", formula: "HCOOH", kind: "acid", strength: "schwach", pK: 3.75, kValue: 1.8e-4, productUse: "Entkalker, Konservierung" },
  { name: "Essigsäure", formula: "CH₃COOH", kind: "acid", strength: "schwach", pK: 4.75, kValue: 1.8e-5, productUse: "Speiseessig, Essigessenz" },
  { name: "Kohlensäure (1. Stufe)", formula: "H₂CO₃", kind: "acid", strength: "sehr schwach", pK: 6.5, kValue: 3.2e-7, productUse: "Mineralwasser mit Kohlensäure" },
  { name: "Ammoniak", formula: "NH₃", kind: "base", strength: "schwach", pK: 4.75, kValue: 1.8e-5, productUse: "Salmiakgeist, Fettlöser" },
  { name: "Natronlauge", formula: "NaOH", kind: "base", strength: "stark", pK: null, kValue: null, productUse: "Abfluss- und Backofenreiniger" },
];

/** pH einer starken einprotonigen Säure: pH = −lg(c₀). */
export function phStrongAcid(c0: number): number {
  return -Math.log10(c0);
}

/** Näherungsformel für schwache einprotonige Säuren: pH = ½ · (pK_S − lg(c₀)). */
export function phWeakAcid(pKs: number, c0: number): number {
  return 0.5 * (pKs - Math.log10(c0));
}

/** pH einer starken einwertigen Base: pOH = −lg(c₀), pH = 14 − pOH. */
export function phStrongBase(c0: number): number {
  return 14 - -Math.log10(c0);
}

/** Näherungsformel für schwache einwertige Basen: pOH = ½ · (pK_B − lg(c₀)), pH = 14 − pOH. */
export function phWeakBase(pKb: number, c0: number): number {
  return 14 - 0.5 * (pKb - Math.log10(c0));
}
