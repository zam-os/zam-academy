import { fmt, round } from "../exercises/format";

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

// ─── Valence sketches and molecular models ────────────────────────────

export interface ValenceSketch {
  valenceElectrons: number;
  slots: number;
  /** Singly marked positions in the schematic Lewis symbol. */
  singleOccupied: number;
  /** Doubly marked positions in the schematic Lewis symbol. */
  pairedOccupied: number;
  emptySlots: number;
}

export function valenceSketch(valenceElectrons: number, period1 = false): ValenceSketch {
  const slots = period1 ? 1 : 4;
  const maxE = slots * 2;
  const e = Math.max(0, Math.min(maxE, Math.round(valenceElectrons)));
  if (e <= slots) {
    return {
      valenceElectrons: e,
      slots: slots,
      singleOccupied: e,
      pairedOccupied: 0,
      emptySlots: slots - e,
    };
  }
  const paired = e - slots;
  return {
    valenceElectrons: e,
    slots: slots,
    singleOccupied: slots - paired,
    pairedOccupied: paired,
    emptySlots: 0,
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
