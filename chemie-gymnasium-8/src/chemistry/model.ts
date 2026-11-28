import { fmt, gcd, MINUS, round, roundSig } from "../exercises/format";

const SUB = "₀₁₂₃₄₅₆₇₈₉";
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";

export function sub(n: number): string {
  return n <= 1
    ? ""
    : String(Math.round(n))
        .split("")
        .map((ch) => SUB[Number(ch)] ?? ch)
        .join("");
}

export function supNum(n: number): string {
  return String(Math.round(n))
    .split("")
    .map((ch) => SUP[Number(ch)] ?? ch)
    .join("");
}

export function ionChargeText(charge: number): string {
  if (charge === 0) return "";
  const abs = Math.abs(charge);
  const sign = charge > 0 ? "⁺" : "⁻";
  return abs === 1 ? sign : `${supNum(abs)}${sign}`;
}

// ─── LB 2: Stoffe, Kenneigenschaften, Gemische, Gehalt, Indikatoren ─────────

export interface SubstanceSample {
  name: string;
  formula: string;
  density: number; // g/cm³
  mp: number; // °C
  bp: number; // °C
  solubleInWater: string;
  condSolid: boolean;
  condLiquid: boolean;
  /** Attracted by a bar magnet. */
  magnetic: boolean;
}

export const SUBSTANCES: readonly SubstanceSample[] = [
  {
    name: "Aluminium",
    formula: "Al",
    density: 2.7,
    mp: 660,
    bp: 2470,
    solubleInWater: "unlöslich",
    condSolid: true,
    condLiquid: true,
    magnetic: false,
  },
  {
    name: "Eisen",
    formula: "Fe",
    density: 7.87,
    mp: 1538,
    bp: 2862,
    solubleInWater: "unlöslich",
    condSolid: true,
    condLiquid: true,
    magnetic: true,
  },
  {
    name: "Kupfer",
    formula: "Cu",
    density: 8.96,
    mp: 1085,
    bp: 2562,
    solubleInWater: "unlöslich",
    condSolid: true,
    condLiquid: true,
    magnetic: false,
  },
  {
    name: "Natriumchlorid (Kochsalz)",
    formula: "NaCl",
    density: 2.17,
    mp: 801,
    bp: 1465,
    solubleInWater: "gut löslich (359 g/l)",
    condSolid: false,
    condLiquid: true,
    magnetic: false,
  },
  {
    name: "Destilliertes Wasser",
    formula: "H₂O",
    density: 1.0,
    mp: 0,
    bp: 100,
    solubleInWater: "Reinstoff (Lösungsmittel)",
    condSolid: false,
    condLiquid: false,
    magnetic: false,
  },
  {
    name: "Ethanol",
    formula: "C₂H₅OH",
    density: 0.79,
    mp: -114,
    bp: 78,
    solubleInWater: "unbegrenzt mischbar",
    condSolid: false,
    condLiquid: false,
    magnetic: false,
  },
];

export function heatingCurveTemp(saltPercent: number, minutes: number): number {
  const start = 20;
  if (saltPercent <= 0) {
    // Reinstoff Wasser: konstanter Siedepunkt bei 100 °C ab Minute 6.
    if (minutes <= 6) return round(start + ((100 - start) * minutes) / 6, 1);
    return 100;
  }
  const boilStart = 100 + 0.35 * saltPercent;
  const boilMinute = 6 + 0.04 * saltPercent;
  if (minutes <= boilMinute) {
    return round(start + ((boilStart - start) * minutes) / boilMinute, 1);
  }
  // Gemisch: Siedebereich — Temperatur steigt beim Sieden weiter an.
  return round(boilStart + (minutes - boilMinute) * (0.28 + 0.05 * saltPercent), 1);
}

export interface PhaseSubstance {
  name: string;
  formula: string;
  mp: number;
  bp: number;
  sublimates: boolean;
}

export const PHASE_SUBSTANCES: readonly PhaseSubstance[] = [
  { name: "Wasser", formula: "H₂O", mp: 0, bp: 100, sublimates: false },
  { name: "Ethanol", formula: "C₂H₅OH", mp: -114, bp: 78, sublimates: false },
  { name: "Iod (offenes Gefäß)", formula: "I₂", mp: 114, bp: 114, sublimates: true },
  { name: "Kohlenstoffdioxid (Trockeneis)", formula: "CO₂", mp: -78.5, bp: -78.5, sublimates: true },
];

export function stateOfMatter(substance: PhaseSubstance, tempC: number): "fest" | "flüssig" | "gasförmig" {
  if (substance.sublimates) {
    return tempC < substance.mp ? "fest" : "gasförmig";
  }
  if (tempC < substance.mp) return "fest";
  if (tempC < substance.bp) return "flüssig";
  return "gasförmig";
}

export interface LindeGas {
  symbol: string;
  name: string;
  bp: number; // °C
  airPercent: number;
}

export const LINDE_GASES: readonly LindeGas[] = [
  { symbol: "N₂", name: "Stickstoff", bp: -196, airPercent: 78 },
  { symbol: "Ar", name: "Argon (Edelgas)", bp: -186, airPercent: 0.9 },
  { symbol: "O₂", name: "Sauerstoff", bp: -183, airPercent: 21 },
];

export function lindeFractionation(tempC: number): {
  n2: "flüssig" | "gasförmig";
  ar: "flüssig" | "gasförmig";
  o2: "flüssig" | "gasförmig";
  summary: string;
} {
  const n2 = tempC >= -196 ? "gasförmig" : "flüssig";
  const ar = tempC >= -186 ? "gasförmig" : "flüssig";
  const o2 = tempC >= -183 ? "gasförmig" : "flüssig";
  const summary =
    tempC < -196
      ? "Flüssige Luft: N₂, Ar und O₂ sind alle flüssig"
      : tempC < -186
        ? "Nur N₂ siedet ab (Kopfprodukt), Ar und O₂ bleiben flüssig"
        : tempC < -183
          ? "N₂ und Ar sind gasförmig, flüssiger Sauerstoff bleibt im Sumpf"
          : "Alle drei Hauptbestandteile liegen wieder gasförmig vor";
  return { n2, ar, o2, summary };
}

// ─── LB 2: Gemischarten, Trennverfahren, Gehalt, Indikatoren ───────────────

export type Phase = "fest" | "flüssig" | "gasförmig";
export const PHASES: readonly Phase[] = ["fest", "flüssig", "gasförmig"];

export interface MixtureKind {
  name: string;
  homogeneous: boolean;
  example: string;
}

/**
 * Gemischart for a dispersed phase in a medium, homogeneous or not; null where
 * the combination has no name in the curriculum (gases always mix homogeneously).
 */
export function mixtureKind(dispersed: Phase, medium: Phase, homogeneous: boolean): MixtureKind | null {
  const key = `${dispersed}/${medium}/${homogeneous ? "hom" : "het"}`;
  const table: Record<string, MixtureKind> = {
    "fest/fest/hom": { name: "Legierung", homogeneous: true, example: "Messing aus Kupfer und Zink" },
    "fest/flüssig/hom": { name: "Lösung", homogeneous: true, example: "Salzwasser" },
    "flüssig/flüssig/hom": { name: "Lösung", homogeneous: true, example: "Ethanol in Wasser" },
    "gasförmig/flüssig/hom": { name: "Lösung", homogeneous: true, example: "Kohlenstoffdioxid in Mineralwasser" },
    "gasförmig/gasförmig/hom": { name: "Gasgemisch", homogeneous: true, example: "Luft" },
    "fest/fest/het": { name: "Gemenge", homogeneous: false, example: "Granit, Müsli" },
    "fest/flüssig/het": { name: "Suspension", homogeneous: false, example: "Schlammwasser, Orangensaft mit Fruchtfleisch" },
    "flüssig/flüssig/het": { name: "Emulsion", homogeneous: false, example: "Milch, Mayonnaise" },
    "fest/gasförmig/het": { name: "Rauch", homogeneous: false, example: "Rauch über einem Lagerfeuer" },
    "flüssig/gasförmig/het": { name: "Nebel", homogeneous: false, example: "Nebel, Spray aus der Sprühflasche" },
    "gasförmig/flüssig/het": { name: "Schaum", homogeneous: false, example: "Seifenschaum, Sahne" },
    "gasförmig/fest/het": { name: "Schaum (fester Schaum)", homogeneous: false, example: "Bauschaum, Brot" },
  };
  return table[key] ?? null;
}

export interface SeparationMixture {
  name: string;
  /** Index into SEPARATION_METHODS that separates it. */
  method: number;
  wrong: string;
  fractions: string;
}

export const SEPARATION_METHODS = [
  { name: "Filtration", principle: "Partikelgröße" },
  { name: "Eindampfen", principle: "Siedetemperatur (nur das Lösungsmittel verdampft)" },
  { name: "Destillation", principle: "unterschiedliche Siedetemperaturen" },
  { name: "Papierchromatographie", principle: "unterschiedlich starkes Haften am Papier und Lösen im Laufmittel" },
  { name: "Extraktion", principle: "unterschiedliche Löslichkeit im Extraktionsmittel" },
] as const;

export const SEPARATION_MIXTURES: readonly SeparationMixture[] = [
  {
    name: "Sand in Wasser (Suspension)",
    method: 0,
    wrong: "Die Sandkörner sind größer als die Poren im Filterpapier – nutze die Partikelgröße.",
    fractions: "Rückstand: Sand · Filtrat: klares Wasser",
  },
  {
    name: "Kochsalz in Wasser (Lösung)",
    method: 1,
    wrong: "Gelöstes Salz läuft durch jeden Filter. Nur das Wasser verdampft, das Salz bleibt zurück.",
    fractions: "Rückstand: Salzkristalle · Wasser entweicht als Dampf",
  },
  {
    name: "Ethanol in Wasser (Lösung zweier Flüssigkeiten)",
    method: 2,
    wrong: "Beide Flüssigkeiten sollen erhalten bleiben: Ethanol siedet bei 78 °C, Wasser bei 100 °C.",
    fractions: "Destillat: vor allem Ethanol · Rückstand im Kolben: vor allem Wasser",
  },
  {
    name: "Farbstoffgemisch einer schwarzen Filzstiftfarbe",
    method: 3,
    wrong: "Die Farbstoffe sind gelöst und sieden nicht getrennt; sie wandern verschieden weit mit dem Laufmittel.",
    fractions: "Getrennte Farbflecken (z. B. gelb, rot, blau) auf dem Papierstreifen",
  },
  {
    name: "Aromastoffe in Teeblättern",
    method: 4,
    wrong: "Die Aromastoffe sitzen in festen Blättern; heißes Wasser löst sie heraus, die Blätter bleiben ungelöst.",
    fractions: "Extrakt: Tee mit gelösten Aromastoffen · Rückstand: Blätter",
  },
];

/** Probe für die Gehaltsbestimmung durch Eindampfen (Modellwerte). */
export interface ContentSample {
  name: string;
  solute: string;
  /** Massenanteil des gelösten Reinstoffs in %. */
  wPercent: number;
}

export const CONTENT_SAMPLES: readonly ContentSample[] = [
  { name: "Meerwasser (Modellprobe)", solute: "Salze", wPercent: 3.5 },
  { name: "Kochsalzlösung zum Gurkeneinlegen", solute: "Kochsalz", wPercent: 8 },
  { name: "Zuckerlösung (Limonade ohne Kohlensäure)", solute: "Zucker", wPercent: 10 },
];

export const BALANCES = [
  { name: "Küchenwaage (Anzeige auf 1 g)", resolution: 1 },
  { name: "Schulwaage (Anzeige auf 0,1 g)", resolution: 0.1 },
  { name: "Analysenwaage (Anzeige auf 0,01 g)", resolution: 0.01 },
] as const;

/** A balance shows the mass rounded to its resolution. */
export function displayMass(mass: number, resolution: number): number {
  const digits = resolution >= 1 ? 0 : resolution >= 0.1 ? 1 : 2;
  // The epsilon keeps 0,35 g on a 0,1-g balance at 0,4 g despite binary rounding.
  return round(Math.round(mass / resolution + 1e-9) * resolution, digits);
}

/** Massenanteil w = m(Reinstoff) / m(Gemisch) in %. */
export function massFractionPercent(mSolute: number, mMixture: number): number {
  return mMixture > 0 ? (mSolute / mMixture) * 100 : 0;
}

export type IndicatorClass = "stark sauer" | "sauer" | "neutral" | "basisch" | "stark basisch";

export interface IndicatorSample {
  name: string;
  kind: IndicatorClass;
  /** Farbe von Rotkohlsaft (Blaukraut) in dieser Lösung. */
  colour: string;
  /** CSS class of the drawn colour. */
  css: string;
  hazard: string;
}

export const INDICATOR_SAMPLES: readonly IndicatorSample[] = [
  { name: "Zitronensaft", kind: "stark sauer", colour: "rot", css: "lab-ind-red", hazard: "unbedenklich, nicht in die Augen bringen" },
  { name: "Essig", kind: "sauer", colour: "rosa bis rotviolett", css: "lab-ind-pink", hazard: "unbedenklich in Speisequalität" },
  { name: "Leitungswasser", kind: "neutral", colour: "violett", css: "lab-ind-violet", hazard: "unbedenklich" },
  { name: "Natronlösung (Backnatron in Wasser)", kind: "basisch", colour: "blau bis blaugrün", css: "lab-ind-blue", hazard: "unbedenklich" },
  { name: "Seifenlösung", kind: "basisch", colour: "grün", css: "lab-ind-green", hazard: "reizt die Augen" },
  { name: "Rohrreiniger-Lösung (nur Lehrkraft!)", kind: "stark basisch", colour: "gelb", css: "lab-ind-yellow", hazard: "ätzend (GHS05) – Schutzbrille, nur Lehrkraft" },
];

export function indicatorGroup(kind: IndicatorClass): "sauer" | "neutral" | "basisch" {
  if (kind === "neutral") return "neutral";
  return kind.includes("sauer") ? "sauer" : "basisch";
}

// ─── LB 3: Periodensystem, Atommassen, Formelsprache ───────────────────────

export interface PseEntry {
  symbol: string;
  name: string;
  /** Gerundete relative Atommasse in u. */
  mass: number;
  kind: "Metall" | "Halbmetall" | "Nichtmetall";
  /** Position in the drawn short table (row 1–4, column 1–8). */
  row: number;
  col: number;
  state20: Phase;
  look: string;
}

export const PSE: readonly PseEntry[] = [
  { symbol: "H", name: "Wasserstoff", mass: 1.0, kind: "Nichtmetall", row: 1, col: 1, state20: "gasförmig", look: "farbloses Gas" },
  { symbol: "He", name: "Helium", mass: 4.0, kind: "Nichtmetall", row: 1, col: 8, state20: "gasförmig", look: "farbloses Edelgas" },
  { symbol: "Li", name: "Lithium", mass: 6.9, kind: "Metall", row: 2, col: 1, state20: "fest", look: "silbrig, sehr weich" },
  { symbol: "B", name: "Bor", mass: 10.8, kind: "Halbmetall", row: 2, col: 3, state20: "fest", look: "schwarzgrau, hart, spröde" },
  { symbol: "C", name: "Kohlenstoff", mass: 12.0, kind: "Nichtmetall", row: 2, col: 4, state20: "fest", look: "schwarz (Graphit) oder farblos (Diamant)" },
  { symbol: "N", name: "Stickstoff", mass: 14.0, kind: "Nichtmetall", row: 2, col: 5, state20: "gasförmig", look: "farbloses Gas" },
  { symbol: "O", name: "Sauerstoff", mass: 16.0, kind: "Nichtmetall", row: 2, col: 6, state20: "gasförmig", look: "farbloses Gas" },
  { symbol: "Na", name: "Natrium", mass: 23.0, kind: "Metall", row: 3, col: 1, state20: "fest", look: "silbrig glänzend, mit dem Messer schneidbar" },
  { symbol: "Mg", name: "Magnesium", mass: 24.3, kind: "Metall", row: 3, col: 2, state20: "fest", look: "silbrig glänzend" },
  { symbol: "Al", name: "Aluminium", mass: 27.0, kind: "Metall", row: 3, col: 3, state20: "fest", look: "silbrig glänzend, leicht" },
  { symbol: "Si", name: "Silicium", mass: 28.1, kind: "Halbmetall", row: 3, col: 4, state20: "fest", look: "grau glänzend, spröde" },
  { symbol: "S", name: "Schwefel", mass: 32.1, kind: "Nichtmetall", row: 3, col: 6, state20: "fest", look: "gelb, spröde" },
  { symbol: "Cl", name: "Chlor", mass: 35.5, kind: "Nichtmetall", row: 3, col: 7, state20: "gasförmig", look: "gelbgrünes Gas" },
  { symbol: "K", name: "Kalium", mass: 39.1, kind: "Metall", row: 4, col: 1, state20: "fest", look: "silbrig, sehr weich" },
  { symbol: "Ca", name: "Calcium", mass: 40.1, kind: "Metall", row: 4, col: 2, state20: "fest", look: "silbrig glänzend" },
  { symbol: "Ge", name: "Germanium", mass: 72.6, kind: "Halbmetall", row: 4, col: 4, state20: "fest", look: "grauweiß glänzend, spröde" },
  { symbol: "Br", name: "Brom", mass: 79.9, kind: "Nichtmetall", row: 4, col: 7, state20: "flüssig", look: "rotbraune Flüssigkeit" },
];

/** Rounded relative atomic masses in u, used for molar masses in g/mol. */
export const ATOM_MASS: Record<string, number> = {
  H: 1.0, C: 12.0, N: 14.0, O: 16.0, Na: 23.0, Mg: 24.3, Al: 27.0, S: 32.1, Cl: 35.5,
  K: 39.1, Ca: 40.1, Fe: 55.8, Cu: 63.5, Zn: 65.4, Ag: 107.9, Ba: 137.3, Pb: 207.2, P: 31.0, Li: 6.9,
};

export interface NonmetalAtom {
  symbol: string;
  name: string;
  /** Wortstamm des zweiten Elements im Namen: -oxid, -chlorid, -sulfid, -fluorid, -hydrid. */
  stem: string;
}

export const NONMETAL_PAIRS: ReadonlyArray<{ a: NonmetalAtom; b: NonmetalAtom }> = [
  { a: { symbol: "C", name: "Kohlenstoff", stem: "carbid" }, b: { symbol: "O", name: "Sauerstoff", stem: "oxid" } },
  { a: { symbol: "N", name: "Stickstoff", stem: "nitrid" }, b: { symbol: "O", name: "Sauerstoff", stem: "oxid" } },
  { a: { symbol: "S", name: "Schwefel", stem: "sulfid" }, b: { symbol: "O", name: "Sauerstoff", stem: "oxid" } },
  { a: { symbol: "P", name: "Phosphor", stem: "phosphid" }, b: { symbol: "Cl", name: "Chlor", stem: "chlorid" } },
  { a: { symbol: "S", name: "Schwefel", stem: "sulfid" }, b: { symbol: "F", name: "Fluor", stem: "fluorid" } },
];

const GREEK_NUMERALS: Record<number, string> = {
  1: "mono",
  2: "di",
  3: "tri",
  4: "tetra",
  5: "penta",
  6: "hexa",
  7: "hepta",
  8: "octa",
  10: "deca",
};

export function greekNumeral(n: number): string {
  return GREEK_NUMERALS[n] ?? String(n);
}

export function binaryMoleculeFormula(symA: string, countA: number, symB: string, countB: number): string {
  return `${symA}${sub(countA)}${symB}${sub(countB)}`;
}

/**
 * Systematic name of a binary molecule with Greek numerals, as the
 * LehrplanPLUS writes it ("Kohlenstoffmonooxid"): "mono" is left out only on
 * the first element, and no vowel is dropped.
 */
export function binaryNonmetalName(
  firstName: string,
  firstCount: number,
  secondStem: string,
  secondCount: number,
): string {
  const p1 = firstCount > 1 ? greekNumeral(firstCount) : "";
  const p2 = greekNumeral(secondCount);
  const firstPart = p1 ? `${p1[0].toUpperCase()}${p1.slice(1)}${firstName.toLowerCase()}` : firstName;
  return `${firstPart}${p2}${secondStem}`;
}

/** Gase für Volumengesetze und Gaswägung (ideal gerechnet, Normbedingungen). */
export interface GasEntry {
  formula: string;
  name: string;
  /** Molare Masse in g/mol (= relative Molekülmasse). */
  M: number;
  /** Atome je Molekül. */
  atoms: number;
  element: string;
}

export const WEIGH_GASES: readonly GasEntry[] = [
  { formula: "H₂", name: "Wasserstoff", M: 2.0, atoms: 2, element: "H" },
  { formula: "He", name: "Helium", M: 4.0, atoms: 1, element: "He" },
  { formula: "N₂", name: "Stickstoff", M: 28.0, atoms: 2, element: "N" },
  { formula: "O₂", name: "Sauerstoff", M: 32.0, atoms: 2, element: "O" },
  { formula: "Cl₂", name: "Chlor", M: 71.0, atoms: 2, element: "Cl" },
  { formula: "CO₂", name: "Kohlenstoffdioxid", M: 44.0, atoms: 3, element: "" },
];

/** Masse eines Gasvolumens bei Normbedingungen in g: m = V / Vm · M. */
export function gasMass(volumeMl: number, M: number): number {
  return (volumeMl / 1000 / 22.4) * M;
}

/**
 * The mass a balance shows for a gas filling: four significant digits, so
 * that the quotient of two shown masses already gives the relative mass to
 * one decimal (0,0446 g H₂ beside 1,585 g Cl₂, not 0,045 g).
 */
export function weighedGasMass(volumeMl: number, M: number): number {
  return roundSig(gasMass(volumeMl, M), 4);
}

/** m(Gas) / m(H₂) computed from the two shown masses, to one decimal. */
export function weighedRatio(volumeMl: number, M: number): number {
  return round(weighedGasMass(volumeMl, M) / weighedGasMass(volumeMl, 2), 1);
}

export interface GasReaction {
  title: string;
  a: string;
  b: string;
  product: string;
  /** Kleinste ganzzahlige Volumenverhältnisse a : b : Produkt. */
  ratio: [number, number, number];
  note: string;
}

export const GAS_REACTIONS: readonly GasReaction[] = [
  { title: "Wasserstoff + Chlor → Chlorwasserstoff", a: "H₂", b: "Cl₂", product: "HCl", ratio: [1, 1, 2], note: "aus 1 Volumen H₂ und 1 Volumen Cl₂ entstehen 2 Volumen HCl" },
  { title: "Wasserstoff + Sauerstoff → Wasser (gasförmig, über 100 °C)", a: "H₂", b: "O₂", product: "H₂O", ratio: [2, 1, 2], note: "aus 2 Volumen H₂ und 1 Volumen O₂ entstehen 2 Volumen Wasserdampf" },
  { title: "Stickstoff + Wasserstoff → Ammoniak", a: "N₂", b: "H₂", product: "NH₃", ratio: [1, 3, 2], note: "aus 1 Volumen N₂ und 3 Volumen H₂ entstehen 2 Volumen NH₃" },
];

/** Result of mixing vA and vB of a gas reaction at the same temperature and pressure. */
export function gasReactionResult(rx: GasReaction, vA: number, vB: number): {
  turns: number;
  product: number;
  leftA: number;
  leftB: number;
} {
  const [ra, rb, rp] = rx.ratio;
  const turns = Math.min(vA / ra, vB / rb);
  return {
    turns,
    product: round(turns * rp, 6),
    leftA: round(vA - turns * ra, 6),
    leftB: round(vB - turns * rb, 6),
  };
}

export interface MassSpecSample {
  name: string;
  species: Array<{ formula: string; mass: number }>;
}

export const MASS_SPEC_SAMPLES: readonly MassSpecSample[] = [
  { name: "Luft (getrocknet)", species: [{ formula: "N₂", mass: 28 }, { formula: "O₂", mass: 32 }, { formula: "Ar", mass: 40 }] },
  { name: "Ausatemluft", species: [{ formula: "H₂O", mass: 18 }, { formula: "N₂", mass: 28 }, { formula: "O₂", mass: 32 }, { formula: "CO₂", mass: 44 }] },
  { name: "Erdgas (Modell)", species: [{ formula: "CH₄", mass: 16 }, { formula: "C₂H₆", mass: 30 }] },
];

/**
 * Simple mass spectrometer: with fixed acceleration and detector, the field
 * that steers a singly charged particle of mass m onto the detector grows
 * with √m (model: B = 1,5 · √(m / u)).
 */
export function fieldForMass(mass: number): number {
  return 1.5 * Math.sqrt(mass);
}

/** The particle of the sample that hits the detector at field strength b, if any. */
export function detectedSpecies(sample: MassSpecSample, b: number): { formula: string; mass: number } | undefined {
  return sample.species.find((sp) => Math.abs(fieldForMass(sp.mass) - b) <= 0.25);
}

/** Bindungsbilanz (Tabellenwerte mittlerer Bindungsenergien in kJ je mol Bindungen, nur für die Pfeillängen). */
export interface BondReaction {
  equation: string;
  broken: string;
  formed: string;
  split: number;
  form: number;
}

export const BOND_REACTIONS: readonly BondReaction[] = [
  { equation: "H₂ + Cl₂ → 2 HCl", broken: "1 H–H und 1 Cl–Cl", formed: "2 H–Cl", split: 678, form: 862 },
  { equation: "2 H₂ + O₂ → 2 H₂O", broken: "2 H–H und 1 O=O", formed: "4 O–H", split: 1370, form: 1852 },
  { equation: "N₂ + O₂ → 2 NO", broken: "1 N≡N und 1 O=O", formed: "2 N=O", split: 1443, form: 1214 },
  { equation: "2 H₂O → 2 H₂ + O₂", broken: "4 O–H", formed: "2 H–H und 1 O=O", split: 1852, form: 1370 },
];

// ─── LB 4: Verbindungen, Ionen, Salze, Nachweise ───────────────────────────

export interface Ion {
  formula: string;
  name: string;
  charge: number;
  /** Molekül-Ion (mehratomig): in Formeln mit Klammer, wenn mehrfach. */
  molecular: boolean;
  /** Name im Salz: Kationen "Natrium", "Eisen(III)"; Anionen "chlorid", "sulfat". */
  saltPart: string;
}

export const CATIONS: readonly Ion[] = [
  { formula: "Na", name: "Natrium-Ion", charge: 1, molecular: false, saltPart: "Natrium" },
  { formula: "K", name: "Kalium-Ion", charge: 1, molecular: false, saltPart: "Kalium" },
  { formula: "Mg", name: "Magnesium-Ion", charge: 2, molecular: false, saltPart: "Magnesium" },
  { formula: "Ca", name: "Calcium-Ion", charge: 2, molecular: false, saltPart: "Calcium" },
  { formula: "Al", name: "Aluminium-Ion", charge: 3, molecular: false, saltPart: "Aluminium" },
  { formula: "Fe", name: "Eisen(II)-Ion", charge: 2, molecular: false, saltPart: "Eisen(II)-" },
  { formula: "Fe", name: "Eisen(III)-Ion", charge: 3, molecular: false, saltPart: "Eisen(III)-" },
  { formula: "Cu", name: "Kupfer(II)-Ion", charge: 2, molecular: false, saltPart: "Kupfer(II)-" },
  { formula: "Pb", name: "Blei(IV)-Ion", charge: 4, molecular: false, saltPart: "Blei(IV)-" },
  { formula: "NH₄", name: "Ammonium-Ion", charge: 1, molecular: true, saltPart: "Ammonium" },
];

export const ANIONS: readonly Ion[] = [
  { formula: "Cl", name: "Chlorid-Ion", charge: -1, molecular: false, saltPart: "chlorid" },
  { formula: "Br", name: "Bromid-Ion", charge: -1, molecular: false, saltPart: "bromid" },
  { formula: "O", name: "Oxid-Ion", charge: -2, molecular: false, saltPart: "oxid" },
  { formula: "S", name: "Sulfid-Ion", charge: -2, molecular: false, saltPart: "sulfid" },
  { formula: "OH", name: "Hydroxid-Ion", charge: -1, molecular: true, saltPart: "hydroxid" },
  { formula: "NO₃", name: "Nitrat-Ion", charge: -1, molecular: true, saltPart: "nitrat" },
  { formula: "CO₃", name: "Carbonat-Ion", charge: -2, molecular: true, saltPart: "carbonat" },
  { formula: "SO₄", name: "Sulfat-Ion", charge: -2, molecular: true, saltPart: "sulfat" },
  { formula: "PO₄", name: "Phosphat-Ion", charge: -3, molecular: true, saltPart: "phosphat" },
];

export function ionText(formula: string, charge: number): string {
  return `${formula}${ionChargeText(charge)}`;
}

export function ionLabel(ion: Ion): string {
  return ionText(ion.formula, ion.charge);
}

export function saltRatio(cationCharge: number, anionCharge: number): [number, number] {
  const c = Math.abs(cationCharge);
  const a = Math.abs(anionCharge);
  const g = gcd(c, a);
  return [a / g, c / g];
}

function part(ion: Ion, count: number): string {
  if (count === 1) return ion.formula;
  return ion.molecular ? `(${ion.formula})${sub(count)}` : `${ion.formula}${sub(count)}`;
}

/** Verhältnisformel, Molekül-Ionen in Klammern: Al₂(SO₄)₃, (NH₄)₂CO₃, CaCl₂. */
export function saltFormula(cation: Ion, anion: Ion): string {
  const [nc, na] = saltRatio(cation.charge, anion.charge);
  return `${part(cation, nc)}${part(anion, na)}`;
}

/** Verhältnisformel für beliebige Anzahlen (für das Labor). */
export function saltFormulaCounts(cation: Ion, nc: number, anion: Ion, na: number): string {
  return `${part(cation, nc)}${part(anion, na)}`;
}

export function saltName(cation: Ion, anion: Ion): string {
  return `${cation.saltPart}${anion.saltPart}`;
}

/** Molare Masse eines Salzes aus den Ionenformeln (Zahlenwert der Formelmasse in u). */
export function saltMolarMass(cation: Ion, anion: Ion): number {
  const [nc, na] = saltRatio(cation.charge, anion.charge);
  return round(nc * formulaMass(cation.formula) + na * formulaMass(anion.formula), 1);
}

/** Formelmasse aus einer Summenformel mit tiefgestellten Ziffern, z. B. "NH₄", "SO₄", "C₃H₈". */
export function formulaMass(formula: string): number {
  const plain = formula.replace(/[₀-₉]/g, (ch) => String("₀₁₂₃₄₅₆₇₈₉".indexOf(ch)));
  let total = 0;
  for (const [, symbol, count] of plain.matchAll(/([A-Z][a-z]?)(\d*)/g)) {
    const mass = ATOM_MASS[symbol];
    if (mass === undefined) throw new Error(`Unknown element ${symbol}`);
    total += mass * (count ? Number(count) : 1);
  }
  return round(total, 1);
}

/** Lösungen und Nachweisreagenzien für die Ionennachweise. */
export const ION_SAMPLES = [
  "Natriumchlorid-Lösung",
  "Kaliumcarbonat-Lösung",
  "Natriumsulfat-Lösung",
  "Silbernitrat-Lösung",
  "Calciumchlorid-Lösung",
  "Bariumchlorid-Lösung (giftig, nur Lehrkraft)",
  "Kupfer(II)-sulfat-Lösung",
  "Eisen(III)-chlorid-Lösung",
  "Lithiumchlorid-Lösung",
] as const;

export const ION_REAGENTS = [
  "Silbernitrat-Lösung (mit Salpetersäure angesäuert)",
  "Bariumchlorid-Lösung (mit Salzsäure angesäuert)",
  "Natriumchlorid-Lösung",
  "Natriumsulfat-Lösung",
  "Natriumcarbonat-Lösung",
  "Salzsäure, Gas in Kalkwasser leiten",
  "Ammoniak-Lösung",
  "Kaliumthiocyanat-Lösung",
  "Flammenfärbung (Magnesiastäbchen)",
] as const;

export interface IonObservation {
  text: string;
  /** Ion this reagent detects in this sample, if the result is a positive test. */
  detects?: string;
  /** Colour class for the drawing: precipitate, solution or flame. */
  css: string;
  kind: "none" | "precipitate" | "colour" | "gas" | "flame";
}

const NONE: IonObservation = { text: "keine sichtbare Veränderung", css: "lab-sol-clear", kind: "none" };

/** Observation for sample × reagent. Rows follow ION_SAMPLES, columns ION_REAGENTS. */
export const ION_TABLE: readonly (readonly IonObservation[])[] = [
  // Natriumchlorid
  [
    { text: "weißer Niederschlag (Silberchlorid)", detects: "Chlorid-Ionen (Cl⁻)", css: "lab-ppt-white", kind: "precipitate" },
    NONE, NONE, NONE, NONE, NONE, NONE, NONE,
    { text: "gelbe Flamme", detects: "Natrium-Ionen (Na⁺)", css: "lab-flame-yellow", kind: "flame" },
  ],
  // Kaliumcarbonat
  [
    { text: "Gasbläschen in der Säure, kein bleibender Niederschlag", css: "lab-sol-clear", kind: "gas" },
    { text: "Gasbläschen in der Säure, kein Niederschlag", css: "lab-sol-clear", kind: "gas" },
    NONE, NONE, NONE,
    { text: "Gasentwicklung, Kalkwasser trübt sich weiß", detects: "Carbonat-Ionen (CO₃²⁻)", css: "lab-ppt-white", kind: "gas" },
    NONE, NONE,
    { text: "violette Flamme (durch Cobaltglas betrachten)", detects: "Kalium-Ionen (K⁺)", css: "lab-flame-violet", kind: "flame" },
  ],
  // Natriumsulfat
  [
    NONE,
    { text: "weißer Niederschlag (Bariumsulfat)", detects: "Sulfat-Ionen (SO₄²⁻)", css: "lab-ppt-white", kind: "precipitate" },
    NONE, NONE, NONE, NONE, NONE, NONE,
    { text: "gelbe Flamme", detects: "Natrium-Ionen (Na⁺)", css: "lab-flame-yellow", kind: "flame" },
  ],
  // Silbernitrat
  [
    NONE,
    { text: "weißer Niederschlag (Silberchlorid aus den Chlorid-Ionen des Reagenzes)", css: "lab-ppt-white", kind: "precipitate" },
    { text: "weißer Niederschlag (Silberchlorid)", detects: "Silber-Ionen (Ag⁺)", css: "lab-ppt-white", kind: "precipitate" },
    NONE,
    { text: "gelblich-weißer Niederschlag", css: "lab-ppt-cream", kind: "precipitate" },
    { text: "weißer Niederschlag (Silberchlorid), kein Gas", css: "lab-ppt-white", kind: "precipitate" },
    { text: "brauner Niederschlag, der sich im Überschuss wieder löst", css: "lab-ppt-brown", kind: "precipitate" },
    { text: "weißer Niederschlag (Silberthiocyanat)", css: "lab-ppt-white", kind: "precipitate" },
    { text: "keine typische Flammenfarbe", css: "lab-flame-none", kind: "flame" },
  ],
  // Calciumchlorid
  [
    { text: "weißer Niederschlag (Silberchlorid)", detects: "Chlorid-Ionen (Cl⁻)", css: "lab-ppt-white", kind: "precipitate" },
    NONE, NONE,
    { text: "höchstens schwache Trübung (Calciumsulfat ist mäßig löslich)", css: "lab-sol-clear", kind: "none" },
    { text: "weißer Niederschlag (Calciumcarbonat)", detects: "Calcium-Ionen (Ca²⁺)", css: "lab-ppt-white", kind: "precipitate" },
    NONE, NONE, NONE,
    { text: "ziegelrote Flamme", detects: "Calcium-Ionen (Ca²⁺)", css: "lab-flame-brick", kind: "flame" },
  ],
  // Bariumchlorid
  [
    { text: "weißer Niederschlag (Silberchlorid)", detects: "Chlorid-Ionen (Cl⁻)", css: "lab-ppt-white", kind: "precipitate" },
    NONE, NONE,
    { text: "weißer Niederschlag (Bariumsulfat)", detects: "Barium-Ionen (Ba²⁺)", css: "lab-ppt-white", kind: "precipitate" },
    { text: "weißer Niederschlag (Bariumcarbonat) – Flammenfärbung unterscheidet von Calcium", css: "lab-ppt-white", kind: "precipitate" },
    NONE, NONE, NONE,
    { text: "fahlgrüne Flamme", detects: "Barium-Ionen (Ba²⁺)", css: "lab-flame-green", kind: "flame" },
  ],
  // Kupfer(II)-sulfat
  [
    { text: "keine Veränderung, Lösung bleibt hellblau", css: "lab-sol-blue", kind: "none" },
    { text: "weißer Niederschlag (Bariumsulfat) in hellblauer Lösung", detects: "Sulfat-Ionen (SO₄²⁻)", css: "lab-ppt-white", kind: "precipitate" },
    { text: "keine Veränderung, Lösung bleibt hellblau", css: "lab-sol-blue", kind: "none" },
    { text: "keine Veränderung, Lösung bleibt hellblau", css: "lab-sol-blue", kind: "none" },
    { text: "hellblauer bis blaugrüner Niederschlag", css: "lab-ppt-teal", kind: "precipitate" },
    { text: "keine Veränderung, Lösung bleibt hellblau", css: "lab-sol-blue", kind: "none" },
    { text: "erst hellblauer Niederschlag, im Überschuss tiefblaue Lösung", detects: "Kupfer(II)-Ionen (Cu²⁺)", css: "lab-sol-deepblue", kind: "colour" },
    { text: "keine Rotfärbung", css: "lab-sol-blue", kind: "none" },
    { text: "blaugrüne Flamme", detects: "Kupfer(II)-Ionen (Cu²⁺)", css: "lab-flame-teal", kind: "flame" },
  ],
  // Eisen(III)-chlorid
  [
    { text: "weißer Niederschlag (Silberchlorid) in gelber Lösung", detects: "Chlorid-Ionen (Cl⁻)", css: "lab-ppt-white", kind: "precipitate" },
    { text: "keine Veränderung, Lösung bleibt gelb", css: "lab-sol-yellow", kind: "none" },
    { text: "keine Veränderung, Lösung bleibt gelb", css: "lab-sol-yellow", kind: "none" },
    { text: "keine Veränderung, Lösung bleibt gelb", css: "lab-sol-yellow", kind: "none" },
    { text: "rotbrauner Niederschlag und Gasbläschen", css: "lab-ppt-brown", kind: "precipitate" },
    { text: "keine Veränderung, Lösung bleibt gelb", css: "lab-sol-yellow", kind: "none" },
    { text: "rotbrauner Niederschlag", css: "lab-ppt-brown", kind: "precipitate" },
    { text: "blutrote Färbung", detects: "Eisen(III)-Ionen (Fe³⁺)", css: "lab-sol-bloodred", kind: "colour" },
    { text: "keine typische Flammenfarbe (nur Funken)", css: "lab-flame-none", kind: "flame" },
  ],
  // Lithiumchlorid
  [
    { text: "weißer Niederschlag (Silberchlorid)", detects: "Chlorid-Ionen (Cl⁻)", css: "lab-ppt-white", kind: "precipitate" },
    NONE, NONE, NONE, NONE, NONE, NONE, NONE,
    { text: "karminrote Flamme", detects: "Lithium-Ionen (Li⁺)", css: "lab-flame-red", kind: "flame" },
  ],
];

// ─── LB 3: Reaktionsgleichungen, Quantitätsgrößen, Stoffumsatz, Alkane, Energieträger

export interface BalancedReaction {
  title: string;
  leftFormulas: [string, string];
  rightFormula: string;
  target: [number, number, number]; // [a, b, c] for a A + b B -> c C (or c C -> a A + b B)
  isDecomposition?: boolean;
  atoms: Array<{ symbol: string; counts: [number, number, number] }>;
}

export const EQUATION_REACTIONS: readonly BalancedReaction[] = [
  {
    title: "Synthese von Wasser",
    leftFormulas: ["H₂", "O₂"],
    rightFormula: "H₂O",
    target: [2, 1, 2],
    atoms: [
      { symbol: "H", counts: [2, 0, 2] },
      { symbol: "O", counts: [0, 2, 1] },
    ],
  },
  {
    title: "Synthese von Ammoniak",
    leftFormulas: ["N₂", "H₂"],
    rightFormula: "NH₃",
    target: [1, 3, 2],
    atoms: [
      { symbol: "N", counts: [2, 0, 1] },
      { symbol: "H", counts: [0, 2, 3] },
    ],
  },
  {
    title: "Synthese von Chlorwasserstoff",
    leftFormulas: ["H₂", "Cl₂"],
    rightFormula: "HCl",
    target: [1, 1, 2],
    atoms: [
      { symbol: "H", counts: [2, 0, 1] },
      { symbol: "Cl", counts: [0, 2, 1] },
    ],
  },
  {
    title: "Zerlegung von Distickstoffpentaoxid",
    leftFormulas: ["NO₂", "O₂"],
    rightFormula: "N₂O₅",
    target: [4, 1, 2],
    isDecomposition: true,
    atoms: [
      { symbol: "N", counts: [1, 0, 2] },
      { symbol: "O", counts: [2, 2, 5] },
    ],
  },
];

/** Avogadro constant in 10^23 mol^-1 and unified atomic mass unit in 10^-24 g. */
export const AVOGADRO_E23 = 6.022;
export const U_IN_G_E24 = 1.66054;
export const VM_NORM = 22.4; // l/mol bei 0 °C, 1013 hPa

export interface ParticleSpecies {
  formula: string;
  name: string;
  massU: number; // in u (= Zahlenwert von M in g/mol)
  massE24g: number; // m(Teilchen) in 10^-24 g
  molarMass: number; // M in g/mol
}

export const PARTICLE_SPECIES: readonly ParticleSpecies[] = [
  { formula: "H", name: "Wasserstoffatom", massU: 1.0, massE24g: 1.66, molarMass: 1.0 },
  { formula: "H₂", name: "Wasserstoffmolekül", massU: 2.0, massE24g: 3.32, molarMass: 2.0 },
  { formula: "C", name: "Kohlenstoffatom", massU: 12.0, massE24g: 19.93, molarMass: 12.0 },
  { formula: "O₂", name: "Sauerstoffmolekül", massU: 32.0, massE24g: 53.14, molarMass: 32.0 },
  { formula: "H₂O", name: "Wassermolekül", massU: 18.0, massE24g: 29.89, molarMass: 18.0 },
  { formula: "CH₄", name: "Methanmolekül", massU: 16.0, massE24g: 26.57, molarMass: 16.0 },
  { formula: "NH₃", name: "Ammoniakmolekül", massU: 17.0, massE24g: 28.23, molarMass: 17.0 },
  { formula: "CO₂", name: "Kohlenstoffdioxidmolekül", massU: 44.0, massE24g: 73.06, molarMass: 44.0 },
  { formula: "SO₂", name: "Schwefeldioxidmolekül", massU: 64.1, massE24g: 106.44, molarMass: 64.1 },
];

/** M = m(Teilchen) · N_A with m(Teilchen) in 10^-24 g and N_A = 6,022 · 10^23 mol^-1 => factor 0,6022. */
export function molarMassFromParticleMassE24(massE24g: number): number {
  return round(massE24g * 0.6022, 1);
}

export interface StoichReaction {
  equation: string;
  eduktName: string;
  eduktFormula: string;
  eduktM: number;
  eduktNu: number;
  produktName: string;
  produktFormula: string;
  produktM: number;
  produktNu: number;
  produktIsGas: boolean;
}

export const STOICH_REACTIONS: readonly StoichReaction[] = [
  {
    equation: "2 H₂ + O₂ → 2 H₂O",
    eduktName: "Wasserstoff",
    eduktFormula: "H₂",
    eduktM: 2,
    eduktNu: 2,
    produktName: "Wasser",
    produktFormula: "H₂O",
    produktM: 18,
    produktNu: 2,
    produktIsGas: false,
  },
  {
    equation: "N₂ + 3 H₂ → 2 NH₃",
    eduktName: "Stickstoff",
    eduktFormula: "N₂",
    eduktM: 28,
    eduktNu: 1,
    produktName: "Ammoniak",
    produktFormula: "NH₃",
    produktM: 17,
    produktNu: 2,
    produktIsGas: true,
  },
  {
    equation: "CH₄ + 2 O₂ → CO₂ + 2 H₂O",
    eduktName: "Methan",
    eduktFormula: "CH₄",
    eduktM: 16,
    eduktNu: 1,
    produktName: "Kohlenstoffdioxid",
    produktFormula: "CO₂",
    produktM: 44,
    produktNu: 1,
    produktIsGas: true,
  },
  {
    equation: "C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O",
    eduktName: "Propan",
    eduktFormula: "C₃H₈",
    eduktM: 44,
    eduktNu: 1,
    produktName: "Kohlenstoffdioxid",
    produktFormula: "CO₂",
    produktM: 44,
    produktNu: 3,
    produktIsGas: true,
  },
];

export const ALKANE_NAMES = [
  "",
  "Methan",
  "Ethan",
  "Propan",
  "Butan",
  "Pentan",
  "Hexan",
  "Heptan",
  "Octan",
  "Nonan",
  "Decan",
] as const;

export function alkaneFormula(n: number): string {
  return `C${sub(n)}H${sub(2 * n + 2)}`;
}

export function alkaneMolarMass(n: number): number {
  return 12 * n + (2 * n + 2) * 1;
}

export function alkaneCombustion(
  n: number,
  oxygenSupply: number, // 0 = stark gedrosselt, 1 = eingeschränkt, 2 = ausreichend O2
): {
  mode: string;
  flame: string;
  mainCarbonProduct: string;
  equation: string;
} {
  const alkane = alkaneFormula(n);
  if (oxygenSupply === 2) {
    // Vollständige Verbrennung: C_n H_{2n+2} + (3n+1)/2 O_2 -> n CO_2 + (n+1) H_2O
    const needDouble = (3 * n + 1) % 2 !== 0;
    const fAlk = needDouble ? "2 " : "";
    const fO2 = needDouble ? 3 * n + 1 : (3 * n + 1) / 2;
    const fCO2 = needDouble ? 2 * n : n;
    const fH2O = needDouble ? 2 * (n + 1) : n + 1;
    return {
      mode: "vollständige Verbrennung",
      flame: "blau, rauschend, rußfrei",
      mainCarbonProduct: "Kohlenstoffdioxid (CO₂)",
      equation: `${fAlk}${alkane} + ${fO2} O₂ → ${fCO2 === 1 ? "" : `${fCO2} `}CO₂ + ${fH2O} H₂O`,
    };
  }
  if (oxygenSupply === 1) {
    // Unvollständige Verbrennung zu Kohlenstoffmonooxid: C_n H_{2n+2} + (2n+1)/2 O_2 -> n CO + (n+1) H_2O
    const fO2 = 2 * n + 1;
    return {
      mode: "unvollständige Verbrennung (Sauerstoffmangel)",
      flame: "gelblich-bläulich, giftiges Abgas",
      mainCarbonProduct: "Kohlenstoffmonooxid (CO, Atemgift!)",
      equation: `2 ${alkane} + ${fO2} O₂ → ${2 * n} CO + ${2 * (n + 1)} H₂O`,
    };
  }
  // Stark gedrosselte Luftzufuhr: Rußbildung C_n H_{2n+2} + (n+1)/2 O_2 -> n C + (n+1) H_2O
  const needDouble = (n + 1) % 2 !== 0;
  const fAlk = needDouble ? "2 " : "";
  const fO2 = needDouble ? n + 1 : (n + 1) / 2;
  const fC = needDouble ? 2 * n : n;
  const fH2O = needDouble ? 2 * (n + 1) : n + 1;
  return {
    mode: "stark unvollständige Verbrennung (Rußbildung)",
    flame: "gelb leuchtend, stark rußend",
    mainCarbonProduct: "Ruß (C, Feinstaub)",
    equation: `${fAlk}${alkane} + ${fO2 === 1 ? "" : `${fO2} `}O₂ → ${fC === 1 ? "" : `${fC} `}C + ${fH2O} H₂O`,
  };
}


/**
 * Energieträger: Heizwert als gerundeter Tabellenwert, CO₂ aus der
 * Reaktionsgleichung der vollständigen Verbrennung berechnet.
 */
export interface Fuel {
  name: string;
  formula: string;
  /** Molare Masse in g/mol. */
  M: number;
  /** Kohlenstoffatome je Formeleinheit (= CO₂-Moleküle je verbranntem Teilchen). */
  carbon: number;
  /** Heizwert in MJ/kg (gerundet). */
  heat: number;
  origin: "fossil" | "nachwachsend" | "aus Strom hergestellt";
}

export const FUELS: readonly Fuel[] = [
  { name: "Kohle (als Kohlenstoff gerechnet)", formula: "C", M: 12, carbon: 1, heat: 33, origin: "fossil" },
  { name: "Erdgas (als Methan gerechnet)", formula: "CH₄", M: 16, carbon: 1, heat: 50, origin: "fossil" },
  { name: "Benzin (als Octan gerechnet)", formula: "C₈H₁₈", M: 114, carbon: 8, heat: 44, origin: "fossil" },
  { name: "Bioethanol", formula: "C₂H₅OH", M: 46, carbon: 2, heat: 27, origin: "nachwachsend" },
  { name: "Wasserstoff", formula: "H₂", M: 2, carbon: 0, heat: 120, origin: "aus Strom hergestellt" },
];

/** kg CO₂ je kg Brennstoff: m(CO₂) / m(Brennstoff) = carbon · 44 / M. */
export function co2PerKg(fuel: Fuel): number {
  return (fuel.carbon * 44) / fuel.M;
}

/** kg CO₂ für eine Energie E in MJ. */
export function co2ForEnergy(fuel: Fuel, energyMJ: number): number {
  return (energyMJ / fuel.heat) * co2PerKg(fuel);
}

/** Spezifische Wärmekapazität von Wasser in J/(g · K). */
export const C_WATER = 4.19;

/** Heizwert von Ethanol in kJ/g (gerundet) für das Kalorimeter. */
export const ETHANOL_HEAT_KJ_PER_G = 27;

export const CALORIMETER_SETUPS = [
  { name: "Offenes Becherglas über der Flamme", efficiency: 0.3 },
  { name: "Blechdose mit Windschutz", efficiency: 0.5 },
  { name: "Gedämmtes Verbrennungskalorimeter", efficiency: 0.85 },
] as const;

/** Temperaturerhöhung ΔT in K, wenn der Anteil `efficiency` der Verbrennungswärme das Wasser erwärmt. */
export function calorimeterDeltaT(fuelGrams: number, waterGrams: number, efficiency: number): number {
  return (efficiency * fuelGrams * ETHANOL_HEAT_KJ_PER_G * 1000) / (C_WATER * waterGrams);
}

export function fmtSigned(value: number, digits = 0, unit = ""): string {
  const text = fmt(value, digits);
  const prefixed = value > 0 ? `+${text}` : value < 0 ? text : "0";
  return unit ? `${prefixed} ${unit}` : prefixed;
}

/** A temperature without thousands separator, as tables print it: "2470 °C", "−196 °C". */
export function fmtTemp(value: number, digits = 0): string {
  return `${String(round(value, digits)).replace(".", ",").replace("-", MINUS)} °C`;
}
