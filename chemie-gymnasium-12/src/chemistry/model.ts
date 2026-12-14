/**
 * Pure chemistry models, physical constants and stoichiometry helpers for
 * Chemie 12 Gymnasium (LehrplanPLUS Bayern, gA & eA).
 */

export const R_GAS = 8.314462618; // J / (mol * K)
export const FARADAY = 96485.33212; // C / mol
export const RYDBERG_NM_INV = 0.010973731568; // nm^-1

// ─── LB 2: Atombau & Koordinative Bindung ─────────────────────────────────

/** Wavelength in nm of the hydrogen Balmer line (n_upper -> n = 2). */
export function balmerWavelengthNm(nUpper: number): number {
  if (!Number.isFinite(nUpper) || nUpper <= 2) return Number.NaN;
  const invLambda = RYDBERG_NM_INV * (1 / 4 - 1 / (nUpper * nUpper));
  return 1 / invLambda;
}

/** Photon energy in eV from wavelength in nm. */
export function photonEnergyEv(wavelengthNm: number): number {
  if (!Number.isFinite(wavelengthNm) || wavelengthNm <= 0) return Number.NaN;
  return 1239.842 / wavelengthNm;
}

/** Maximum electrons in main shell n: 2n^2. */
export function maxElectronsInShell(n: number): number {
  return n >= 1 ? 2 * n * n : 0;
}

/** Maximum electrons in subshell l (0=s, 1=p, 2=d, 3=f): 2(2l+1). */
export function maxElectronsInSubshell(l: number): number {
  return l >= 0 ? 2 * (2 * l + 1) : 0;
}

export interface SubshellOccupancy {
  label: string;
  n: number;
  l: number;
  cap: number;
  electrons: number;
}

export interface ElectronConfigurationResult {
  z: number;
  charge: number;
  totalElectrons: number;
  subshells: SubshellOccupancy[];
  dCount: number;
  s4Count: number;
  unpairedD: number;
  dHalfOrFull: boolean;
  shortNotation: string;
}

const AUFBAU_ORDER: Array<{ label: string; n: number; l: number; cap: number }> = [
  { label: "1s", n: 1, l: 0, cap: 2 },
  { label: "2s", n: 2, l: 0, cap: 2 },
  { label: "2p", n: 2, l: 1, cap: 6 },
  { label: "3s", n: 3, l: 0, cap: 2 },
  { label: "3p", n: 3, l: 1, cap: 6 },
  { label: "4s", n: 4, l: 0, cap: 2 },
  { label: "3d", n: 3, l: 2, cap: 10 },
  { label: "4p", n: 4, l: 1, cap: 6 },
];

const SUPERSCRIPTS: Record<string, string> = {
  "0": "⁰",
  "1": "¹",
  "2": "²",
  "3": "³",
  "4": "⁴",
  "5": "⁵",
  "6": "⁶",
  "7": "⁷",
  "8": "⁸",
  "9": "⁹",
};

function supNum(n: number): string {
  return String(n)
    .split("")
    .map((ch) => SUPERSCRIPTS[ch] ?? ch)
    .join("");
}

/**
 * Computes Aufbau configuration for Z in 1..36 and non-negative cation charge.
 * Applies Cr (3d^5 4s^1) and Cu (3d^10 4s^1) anomalies for neutral atoms and
 * removes 4s electrons before 3d electrons upon ionisation of 3d metals.
 */
export function electronConfig(z: number, charge = 0): ElectronConfigurationResult {
  const safeZ = Math.max(1, Math.min(36, Math.round(z)));
  const safeCharge = Math.max(0, Math.min(safeZ - 1, Math.round(charge)));
  const occ = AUFBAU_ORDER.map((s) => ({ ...s, electrons: 0 }));

  let rem = safeZ;
  for (const s of occ) {
    const put = Math.min(s.cap, rem);
    s.electrons = put;
    rem -= put;
  }

  // Aufbau anomalies for neutral Cr (24) and Cu (29)
  const s4 = occ.find((s) => s.label === "4s")!;
  const d3 = occ.find((s) => s.label === "3d")!;
  if (safeZ === 24) {
    s4.electrons = 1;
    d3.electrons = 5;
  } else if (safeZ === 29) {
    s4.electrons = 1;
    d3.electrons = 10;
  }

  // Ionisation order for elements up to Z = 36: remove highest-n valence electrons first (4p -> 4s -> 3d -> 3p ...)
  let remove = safeCharge;
  const ionRemoveOrder = ["4p", "4s", "3d", "3p", "3s", "2p", "2s", "1s"];
  for (const lbl of ionRemoveOrder) {
    if (remove <= 0) break;
    const sub = occ.find((s) => s.label === lbl)!;
    const take = Math.min(sub.electrons, remove);
    sub.electrons -= take;
    remove -= take;
  }

  const dCount = d3.electrons;
  const s4Count = s4.electrons;
  const unpairedD = dCount <= 5 ? dCount : 10 - dCount;
  const dHalfOrFull = dCount === 5 || dCount === 10;

  const totalElectrons = safeZ - safeCharge;
  let shortNotation: string;
  if (totalElectrons > 18) {
    const outer = occ
      .filter((s) => s.n >= 4 || s.label === "3d")
      .filter((s) => s.electrons > 0)
      .sort((a, b) => a.n - b.n || a.l - b.l)
      .map((s) => `${s.label}${supNum(s.electrons)}`)
      .join(" ");
    shortNotation = `[Ar] ${outer}`.trim();
  } else {
    shortNotation = occ
      .filter((s) => s.electrons > 0)
      .map((s) => `${s.label}${supNum(s.electrons)}`)
      .join(" ");
  }

  return {
    z: safeZ,
    charge: safeCharge,
    totalElectrons,
    subshells: occ,
    dCount,
    s4Count,
    unpairedD,
    dHalfOrFull,
    shortNotation,
  };
}

export interface ElementStub {
  z: number;
  symbol: string;
  name: string;
  ie1KjMol: number;
}

export const ELEMENTS_1_TO_30: ElementStub[] = [
  { z: 1, symbol: "H", name: "Wasserstoff", ie1KjMol: 1312 },
  { z: 2, symbol: "He", name: "Helium", ie1KjMol: 2372 },
  { z: 3, symbol: "Li", name: "Lithium", ie1KjMol: 520 },
  { z: 4, symbol: "Be", name: "Beryllium", ie1KjMol: 900 },
  { z: 5, symbol: "B", name: "Bor", ie1KjMol: 801 },
  { z: 6, symbol: "C", name: "Kohlenstoff", ie1KjMol: 1086 },
  { z: 7, symbol: "N", name: "Stickstoff", ie1KjMol: 1402 },
  { z: 8, symbol: "O", name: "Sauerstoff", ie1KjMol: 1314 },
  { z: 9, symbol: "F", name: "Fluor", ie1KjMol: 1681 },
  { z: 10, symbol: "Ne", name: "Neon", ie1KjMol: 2081 },
  { z: 11, symbol: "Na", name: "Natrium", ie1KjMol: 496 },
  { z: 12, symbol: "Mg", name: "Magnesium", ie1KjMol: 738 },
  { z: 13, symbol: "Al", name: "Aluminium", ie1KjMol: 578 },
  { z: 14, symbol: "Si", name: "Silicium", ie1KjMol: 787 },
  { z: 15, symbol: "P", name: "Phosphor", ie1KjMol: 1012 },
  { z: 16, symbol: "S", name: "Schwefel", ie1KjMol: 1000 },
  { z: 17, symbol: "Cl", name: "Chlor", ie1KjMol: 1251 },
  { z: 18, symbol: "Ar", name: "Argon", ie1KjMol: 1521 },
  { z: 19, symbol: "K", name: "Kalium", ie1KjMol: 419 },
  { z: 20, symbol: "Ca", name: "Calcium", ie1KjMol: 590 },
  { z: 21, symbol: "Sc", name: "Scandium", ie1KjMol: 633 },
  { z: 22, symbol: "Ti", name: "Titan", ie1KjMol: 659 },
  { z: 23, symbol: "V", name: "Vanadium", ie1KjMol: 651 },
  { z: 24, symbol: "Cr", name: "Chrom", ie1KjMol: 653 },
  { z: 25, symbol: "Mn", name: "Mangan", ie1KjMol: 717 },
  { z: 26, symbol: "Fe", name: "Eisen", ie1KjMol: 762 },
  { z: 27, symbol: "Co", name: "Cobalt", ie1KjMol: 760 },
  { z: 28, symbol: "Ni", name: "Nickel", ie1KjMol: 737 },
  { z: 29, symbol: "Cu", name: "Kupfer", ie1KjMol: 745 },
  { z: 30, symbol: "Zn", name: "Zink", ie1KjMol: 906 },
];

/** Total valence electron count around central metal for 18-electron rule checks. */
export function complexValenceElectrons(
  metalGroup: number,
  metalOxidationState: number,
  donorElectronPairs: number,
): number {
  return metalGroup - metalOxidationState + 2 * donorElectronPairs;
}

export interface ComplexExample {
  formula: string;
  name: string;
  kz: number;
  geometry: string;
  metalGroup: number;
  oxState: number;
  donors: number;
  colorClass: string;
  role: string;
}

export const COMPLEX_EXAMPLES: ComplexExample[] = [
  {
    formula: "[Fe(CN)₆]⁴⁻",
    name: "Hexacyanidoferrat(II)",
    kz: 6,
    geometry: "oktaedrisch",
    metalGroup: 8,
    oxState: 2,
    donors: 6,
    colorClass: "lab-sol-yellow",
    role: "Vorstufe für Berliner Blau",
  },
  {
    formula: "[Cu(NH₃)₄(H₂O)₂]²⁺",
    name: "Tetraammin-diaqua-kupfer(II)",
    kz: 6,
    geometry: "oktaedrisch (gestreckt)",
    metalGroup: 11,
    oxState: 2,
    donors: 6,
    colorClass: "lab-sol-deepblue",
    role: "Tiefe Blaufärbung als Kupfer(II)-Nachweis",
  },
  {
    formula: "[Zn(NH₃)₄]²⁺",
    name: "Tetraamminzink(II)",
    kz: 4,
    geometry: "tetraedrisch",
    metalGroup: 12,
    oxState: 2,
    donors: 4,
    colorClass: "lab-sol-clear",
    role: "Farbloser d¹⁰-Komplex",
  },
  {
    formula: "[PtCl₂(NH₃)₂]",
    name: "Cisplatin",
    kz: 4,
    geometry: "quadratisch planar",
    metalGroup: 10,
    oxState: 2,
    donors: 4,
    colorClass: "lab-sol-yellow",
    role: "Krebstherapeutikum",
  },
  {
    formula: "[Ag(NH₃)₂]⁺",
    name: "Diamminsilber(I)",
    kz: 2,
    geometry: "linear",
    metalGroup: 11,
    oxState: 1,
    donors: 2,
    colorClass: "lab-sol-clear",
    role: "Tollens-Reagenz",
  },
  {
    formula: "[Ca(EDTA)]²⁻",
    name: "Calcium-EDTA-Chelat",
    kz: 6,
    geometry: "oktaedrisch (6-zähnig)",
    metalGroup: 2,
    oxState: 2,
    donors: 6,
    colorClass: "lab-sol-clear",
    role: "Wasserhärtebestimmung & Wasserenthärtung",
  },
];

// ─── LB 3: Analytik ────────────────────────────────────────────────────────

/** Rf value from spot and solvent front migration distances (same unit). */
export function rfValue(spot: number, front: number): number {
  if (!Number.isFinite(spot) || !Number.isFinite(front) || front <= 0) return Number.NaN;
  return spot / front;
}

/**
 * Manganometry concentration calculation:
 * c(Analyte) = (stoichFactor * c(MnO4-) * V(MnO4-)) / V(Sample).
 */
export function manganometryConcentration(
  cMnO4MolL: number,
  vMnO4Ml: number,
  vSampleMl: number,
  stoichFactor: number,
): number {
  if (vSampleMl <= 0) return Number.NaN;
  return (stoichFactor * cMnO4MolL * vMnO4Ml) / vSampleMl;
}

export const MMOL_L_PER_DH = 0.1783;

/**
 * Computes total alkaline-earth concentration (mmol/L) and German water hardness (°dH)
 * from an EDTA titration (1 : 1 stoichiometry).
 */
export function edtaHardness(
  cEdtaMolL: number,
  vEdtaMl: number,
  vSampleMl: number,
): { cMmolL: number; dH: number; band: "weich" | "mittel" | "hart" } {
  const cMmolL = ((cEdtaMolL * vEdtaMl) / vSampleMl) * 1000;
  const dH = cMmolL / MMOL_L_PER_DH;
  const band = cMmolL < 1.5 ? "weich" : cMmolL <= 2.5 ? "mittel" : "hart";
  return { cMmolL, dH, band };
}

/** Lambert-Beer law: E = epsilon * c * d. */
export function lambertBeerExtinction(eps: number, cMolL: number, dCm: number): number {
  return eps * cMolL * dCm;
}

/** Inverted Lambert-Beer law: c = E / (epsilon * d). */
export function lambertBeerConcentration(extinction: number, eps: number, dCm: number): number {
  if (eps <= 0 || dCm <= 0) return Number.NaN;
  return extinction / (eps * dCm);
}

// ─── LB 4: Chemische Bindung ───────────────────────────────────────────────

/** Bond order BO = (N_b - N_a) / 2. */
export function bondOrder(bondingElectrons: number, antibondingElectrons: number): number {
  return (bondingElectrons - antibondingElectrons) / 2;
}

export interface DiatomicMoResult {
  valenceElectrons: number;
  speciesLabel: string;
  bonding: number;
  antibonding: number;
  bondOrder: number;
  unpaired: number;
  paramagnetic: boolean;
  homo: string;
  lumo: string;
  exists: boolean;
}

/**
 * Exact valence-shell MO occupancy for homonuclear second-period diatomics
 * (valence electrons 2..16, covering Li2 through Ne2 as well as O2+/O2-).
 * Uses s-p mixing order (sigma2p above pi2p) up to 10 VE (N2) and standard
 * order (sigma2p below pi2p) from 11 VE upward (O2, F2, Ne2).
 */
export function diatomicMoState(valenceElectrons: number): DiatomicMoResult {
  const ve = Math.max(2, Math.min(16, Math.round(valenceElectrons)));
  const orbitals =
    ve <= 10
      ? [
          { name: "σ(2s)", bonding: true, deg: 1 },
          { name: "σ*(2s)", bonding: false, deg: 1 },
          { name: "π(2p)", bonding: true, deg: 2 },
          { name: "σ(2p)", bonding: true, deg: 1 },
          { name: "π*(2p)", bonding: false, deg: 2 },
          { name: "σ*(2p)", bonding: false, deg: 1 },
        ]
      : [
          { name: "σ(2s)", bonding: true, deg: 1 },
          { name: "σ*(2s)", bonding: false, deg: 1 },
          { name: "σ(2p)", bonding: true, deg: 1 },
          { name: "π(2p)", bonding: true, deg: 2 },
          { name: "π*(2p)", bonding: false, deg: 2 },
          { name: "σ*(2p)", bonding: false, deg: 1 },
        ];

  let rem = ve;
  let bonding = 0;
  let antibonding = 0;
  let unpaired = 0;
  let homo = orbitals[0].name;
  let lumo = orbitals[orbitals.length - 1].name;

  for (let i = 0; i < orbitals.length; i++) {
    const orb = orbitals[i];
    const cap = orb.deg * 2;
    const put = Math.min(cap, rem);
    rem -= put;
    if (put > 0) {
      homo = orb.name;
      if (orb.bonding) bonding += put;
      else antibonding += put;
      if (orb.deg === 1) {
        if (put === 1) unpaired += 1;
      } else {
        // Hund's rule in doubly degenerate pi level
        if (put === 1 || put === 3) unpaired += 1;
        else if (put === 2) unpaired += 2;
      }
      if (put < cap) {
        lumo = orb.name;
      } else if (i + 1 < orbitals.length) {
        lumo = orbitals[i + 1].name;
      }
    }
  }

  const namesByVe: Record<number, string> = {
    2: "Li₂",
    4: "Be₂ (instabil)",
    6: "B₂",
    8: "C₂",
    10: "N₂",
    11: "O₂⁺",
    12: "O₂",
    13: "O₂⁻",
    14: "F₂",
    16: "Ne₂ (instabil)",
  };
  const bo = bondOrder(bonding, antibonding);
  return {
    valenceElectrons: ve,
    speciesLabel: namesByVe[ve] ?? `${ve} Valenzelektronen`,
    bonding,
    antibonding,
    bondOrder: bo,
    unpaired,
    paramagnetic: unpaired > 0,
    homo,
    lumo,
    exists: bo > 0,
  };
}

export interface HybridSpec {
  id: string;
  molecule: string;
  hybrid: "sp³" | "sp²" | "sp" | "konjugiert (sp²)";
  bondLengthPm: number;
  angleDeg: number;
  geometry: string;
  sigmaC: number;
  piC: number;
}

export const HYBRID_DATA: HybridSpec[] = [
  {
    id: "ethan",
    molecule: "Ethan (C₂H₆)",
    hybrid: "sp³",
    bondLengthPm: 154,
    angleDeg: 109.5,
    geometry: "tetraedrisch",
    sigmaC: 7,
    piC: 0,
  },
  {
    id: "ethen",
    molecule: "Ethen (C₂H₄)",
    hybrid: "sp²",
    bondLengthPm: 134,
    angleDeg: 120,
    geometry: "trigonal planar",
    sigmaC: 5,
    piC: 1,
  },
  {
    id: "ethin",
    molecule: "Ethin (C₂H₂)",
    hybrid: "sp",
    bondLengthPm: 120,
    angleDeg: 180,
    geometry: "linear",
    sigmaC: 3,
    piC: 2,
  },
  {
    id: "benzol",
    molecule: "Benzol (C₆H₆)",
    hybrid: "konjugiert (sp²)",
    bondLengthPm: 139,
    angleDeg: 120,
    geometry: "planar-hexagonal",
    sigmaC: 12,
    piC: 3,
  },
];

// ─── LB 5: Kohlenwasserstoffe & Thermochemie ───────────────────────────────

/**
 * Calorimetric molar reaction enthalpy in kJ/mol:
 * ΔrH = - (m_water * c_water * ΔT) / (1000 * n).
 */
export function calorimetryEnthalpyKjMol(
  massWaterG: number,
  deltaTK: number,
  nMol: number,
  cWater = 4.18,
): number {
  if (nMol <= 0) return Number.NaN;
  return -(massWaterG * cWater * deltaTK) / (1000 * nMol);
}

/** Tabulated standard molar enthalpies of formation at 298 K (kJ/mol). */
export const STANDARD_FORMATION_ENTHALPIES: Record<string, { label: string; dHf: number }> = {
  "CO2(g)": { label: "CO₂(g)", dHf: -393.5 },
  "CO(g)": { label: "CO(g)", dHf: -110.5 },
  "H2O(l)": { label: "H₂O(l)", dHf: -285.8 },
  "H2O(g)": { label: "H₂O(g)", dHf: -241.8 },
  "CH4(g)": { label: "CH₄(g)", dHf: -74.8 },
  "C2H6(g)": { label: "C₂H₆(g)", dHf: -84.7 },
  "C2H4(g)": { label: "C₂H₄(g)", dHf: 52.4 },
  "C3H8(g)": { label: "C₃H₈(g)", dHf: -103.8 },
  "C2H5OH(l)": { label: "C₂H₅OH(l)", dHf: -277.6 },
  "NH3(g)": { label: "NH₃(g)", dHf: -46.1 },
  "CaCO3(s)": { label: "CaCO₃(s)", dHf: -1206.9 },
  "CaO(s)": { label: "CaO(s)", dHf: -635.1 },
};

/** Hess's law: sum(nu_P * ΔfH°_P) - sum(nu_E * ΔfH°_E). */
export function hessReactionEnthalpy(
  products: Array<{ coeff: number; dHf: number }>,
  reactants: Array<{ coeff: number; dHf: number }>,
): number {
  const sumP = products.reduce((acc, p) => acc + p.coeff * p.dHf, 0);
  const sumE = reactants.reduce((acc, r) => acc + r.coeff * r.dHf, 0);
  return sumP - sumE;
}

/** Resonance stabilization energy (positive kJ/mol). */
export function mesomerieEnergyKjMol(hypotheticalKj: number, measuredKj: number): number {
  return Math.abs(hypotheticalKj - measuredKj);
}

// ─── LB 6: Reaktionsgeschwindigkeit ───────────────────────────────────────

/** Mean reaction rate = Δy / Δt. */
export function meanReactionRate(deltaY: number, deltaT: number): number {
  if (deltaT === 0) return Number.NaN;
  return deltaY / deltaT;
}

/** First-order gas evolution curve V(t) = V_max * (1 - exp(-k * t)). */
export function gasEvolutionVolumeMl(vMax: number, kPerS: number, tS: number): number {
  return vMax * (1 - Math.exp(-kPerS * tS));
}

/** Instantaneous rate V'(t) = k * V_max * exp(-k * t). */
export function instantaneousRateMlS(vMax: number, kPerS: number, tS: number): number {
  return kPerS * vMax * Math.exp(-kPerS * tS);
}

/** RGT rule: v(T2) = v0 * factor^((T2 - T1) / 10). */
export function rgtRate(v0: number, deltaTK: number, factor = 2): number {
  return v0 * Math.pow(factor, deltaTK / 10);
}

/**
 * Maxwell-Boltzmann tail fraction estimate exp(-Ea / (R*T)) scaled to
 * readable percentages for classroom visualisation.
 */
export function boltzmannFractionPct(tempK: number, eaKjMol: number): number {
  if (tempK <= 0) return 0;
  return 100 * Math.exp((-eaKjMol * 1000) / (R_GAS * tempK));
}

// ─── LB 7: Chemisches Gleichgewicht ───────────────────────────────────────

/** Mass-action reaction quotient Q = prod([P]^nu_P) / prod([E]^nu_E). */
export function massActionQuotient(
  products: Array<{ c: number; nu: number }>,
  reactants: Array<{ c: number; nu: number }>,
): number {
  const num = products.reduce((acc, p) => acc * Math.pow(p.c, p.nu), 1);
  const den = reactants.reduce((acc, r) => acc * Math.pow(r.c, r.nu), 1);
  return den === 0 ? Number.NaN : num / den;
}

/**
 * Exact equilibrium concentrations for A + B ⇌ 2 C starting from c0(A), c0(B), c0(C) = 0.
 * Solves (2x)^2 / ((c0A - x)(c0B - x)) = Kc for x in [0, min(c0A, c0B)).
 */
export function equilibriumIceABto2C(
  c0A: number,
  c0B: number,
  kc: number,
): { x: number; cA: number; cB: number; cC: number } {
  const limit = Math.min(c0A, c0B);
  // (4 - Kc) x^2 + Kc (c0A + c0B) x - Kc * c0A * c0B = 0
  const a = 4 - kc;
  const b = kc * (c0A + c0B);
  const c = -kc * c0A * c0B;
  let x: number;
  if (Math.abs(a) < 1e-12) {
    x = -c / b;
  } else {
    const disc = Math.sqrt(Math.max(0, b * b - 4 * a * c));
    const x1 = (-b + disc) / (2 * a);
    const x2 = (-b - disc) / (2 * a);
    x = x1 >= 0 && x1 <= limit ? x1 : x2;
  }
  const safeX = Math.max(0, Math.min(limit, x));
  return {
    x: safeX,
    cA: c0A - safeX,
    cB: c0B - safeX,
    cC: 2 * safeX,
  };
}

/**
 * Equilibrium NH3 volume yield (%) for stoichiometric 1:3 N2/H2 feed
 * using van-'t-Hoff / Kp approximation for Haber-Bosch visualisation.
 */
export function haberBoschYieldPercent(tempC: number, pressureBar: number): number {
  const T = tempC + 273.15;
  // Empirical fit matching standard German textbook Haber-Bosch yield tables
  const log10Kp = 2250.3 / T - 0.8534 - 1.51049 * Math.log10(T) - 25.8987e-5 * T + 14.898e-8 * T * T;
  const kp = Math.pow(10, log10Kp);
  // Solve equilibrium degree of conversion alpha in 0..1 for 0.25 N2 + 0.75 H2 -> 0.5 NH3
  // Approx: mole fraction y_NH3 relates to Kp * P; binary search for alpha in [0, 0.999]
  const f = (alpha: number) => {
    const nTot = 1 - 0.5 * alpha;
    const pN2 = ((0.25 * (1 - alpha)) / nTot) * pressureBar;
    const pH2 = ((0.75 * (1 - alpha)) / nTot) * pressureBar;
    const pNH3 = ((0.5 * alpha) / nTot) * pressureBar;
    const rhs = kp * kp * pN2 * Math.pow(pH2, 3);
    return pNH3 * pNH3 - rhs;
  };
  let lo = 0;
  let hi = 0.9999;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (f(mid) > 0) hi = mid;
    else lo = mid;
  }
  const alpha = (lo + hi) / 2;
  const nTot = 1 - 0.5 * alpha;
  return ((0.5 * alpha) / nTot) * 100;
}

export interface SaltSolubilitySpec {
  formula: string;
  name: string;
  kL: number;
  type: "AB" | "AB2";
  colorClass: string;
}

export const SOLUBILITY_PRODUCTS: SaltSolubilitySpec[] = [
  { formula: "AgCl", name: "Silberchlorid", kL: 1.8e-10, type: "AB", colorClass: "lab-ppt-white" },
  { formula: "AgBr", name: "Silberbromid", kL: 5.0e-13, type: "AB", colorClass: "lab-ppt-cream" },
  { formula: "AgI", name: "Silberiodid", kL: 8.5e-17, type: "AB", colorClass: "lab-sol-yellow" },
  { formula: "CaCO₃", name: "Calciumcarbonat", kL: 4.5e-9, type: "AB", colorClass: "lab-ppt-white" },
  { formula: "PbCl₂", name: "Blei(II)-chlorid", kL: 1.6e-5, type: "AB2", colorClass: "lab-ppt-white" },
];

/** Molar solubility in pure water (mol/L). */
export function molarSolubility(kL: number, type: "AB" | "AB2" = "AB"): number {
  return type === "AB" ? Math.sqrt(kL) : Math.cbrt(kL / 4);
}

/** Remaining cation concentration of AB salt in presence of common-ion concentration cCommon (mol/L). */
export function commonIonConcentration(kL: number, cCommon: number): number {
  if (cCommon <= 0) return Math.sqrt(kL);
  return kL / cCommon;
}

// ─── LB 8: Redoxgleichgewichte & Thermodynamik ────────────────────────────

export interface RedoxCouple {
  id: string;
  couple: string;
  ox: string;
  red: string;
  e0: number;
  z: number;
}

export const REDOX_SERIES: RedoxCouple[] = [
  { id: "mg", couple: "Mg²⁺ / Mg", ox: "Mg²⁺", red: "Mg", e0: -2.37, z: 2 },
  { id: "al", couple: "Al³⁺ / Al", ox: "Al³⁺", red: "Al", e0: -1.66, z: 3 },
  { id: "zn", couple: "Zn²⁺ / Zn", ox: "Zn²⁺", red: "Zn", e0: -0.76, z: 2 },
  { id: "fe", couple: "Fe²⁺ / Fe", ox: "Fe²⁺", red: "Fe", e0: -0.44, z: 2 },
  { id: "h2", couple: "2 H₃O⁺ / H₂", ox: "H₃O⁺", red: "H₂", e0: 0.0, z: 2 },
  { id: "cu", couple: "Cu²⁺ / Cu", ox: "Cu²⁺", red: "Cu", e0: 0.34, z: 2 },
  { id: "i2", couple: "I₂ / 2 I⁻", ox: "I₂", red: "I⁻", e0: 0.54, z: 2 },
  { id: "ag", couple: "Ag⁺ / Ag", ox: "Ag⁺", red: "Ag", e0: 0.8, z: 1 },
  { id: "cl2", couple: "Cl₂ / 2 Cl⁻", ox: "Cl₂", red: "Cl⁻", e0: 1.36, z: 2 },
];

/** Electrical work W_el = U * I * t in Joule. */
export function electricWorkJ(voltageV: number, currentA: number, timeS: number): number {
  return voltageV * currentA * timeS;
}

/** Standard cell voltage U° = E°(cathode/acceptor) - E°(anode/donor). */
export function standardCellVoltage(eCathode: number, eAnode: number): number {
  return eCathode - eAnode;
}

/** Nernst equation at 298 K (25 °C): E = E° + (0.059 / z) * log10(cOx / cRed). */
export function nernstPotential(e0: number, z: number, cOx: number, cRed = 1): number {
  if (z <= 0 || cOx <= 0 || cRed <= 0) return Number.NaN;
  return e0 + (0.059 / z) * Math.log10(cOx / cRed);
}

/** Gibbs-Helmholtz equation: ΔrG = ΔrH - T * (ΔrS / 1000) in kJ/mol. */
export function gibbsFreeEnthalpyKj(deltaHKj: number, deltaSJ: number, tempK: number): number {
  return deltaHKj - tempK * (deltaSJ / 1000);
}

/** Tipping temperature T_kipp = (ΔrH * 1000) / ΔrS in K (where ΔrG = 0). */
export function tippingTempK(deltaHKj: number, deltaSJ: number): number {
  if (deltaSJ === 0) return Number.NaN;
  return (deltaHKj * 1000) / deltaSJ;
}
