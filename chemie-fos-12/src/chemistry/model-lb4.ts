/**
 * Reine Chemie-Funktionen des Lernbereichs 4 (Redoxreaktionen und
 * Elektrochemie): Oxidationszahlen, Redox-Halbreaktionen, Reaktionen von
 * Metallen mit Säuren, Alkoholoxidation, Korrosion und Standardpotentiale.
 * Die Datei bleibt ohne Abhängigkeiten, damit model.ts sie sauber in den
 * gemeinsamen Chemie-Kern einbinden kann.
 */

/** Molarvolumen bei 20 °C und 1013 hPa in L/mol. */
export const REDOX_VM_ROOM = 24.0;

// ─── Oxidationszahlen ───────────────────────────────────────────────────

export interface OxSpecies {
  id: string;
  /** Formel mit tiefgestellten Ziffern, z. B. "KMnO₄". */
  formula: string;
  name: string;
  kind: "anorganisch" | "organisch";
  /** Ladung des Teilchens: 0 für neutrale Teilchen. */
  charge: number;
  /** Atome mit bereits bekannter Oxidationszahl. */
  known: Array<{ symbol: string; count: number; ox: number }>;
  /** Das Atom, dessen Oxidationszahl gesucht wird. */
  unknown: { symbol: string; count: number };
  /** Die gesuchte Oxidationszahl. */
  answer: number;
  /** Die Regel, mit der man die Oxidationszahl findet. */
  rule: string;
}

/**
 * Teilchen, an denen sich die Oxidationszahl bestimmen lässt. Bei allen
 * Teilchen ist genau eine Oxidationszahl unbekannt; die übrigen folgen aus
 * den Regeln (elementare Stoffe 0, Ionenladung, H +1, O −2, Halogene −1).
 */
export const OX_SPECIES: OxSpecies[] = [
  {
    id: "kmno4",
    formula: "KMnO₄",
    name: "Kaliumpermanganat",
    kind: "anorganisch",
    charge: 0,
    known: [
      { symbol: "K", count: 1, ox: 1 },
      { symbol: "O", count: 4, ox: -2 },
    ],
    unknown: { symbol: "Mn", count: 1 },
    answer: 7,
    rule: "K hat +1, O hat −2: 1 · (+1) + x + 4 · (−2) = 0",
  },
  {
    id: "k2cr2o7",
    formula: "K₂Cr₂O₇",
    name: "Kaliumdichromat",
    kind: "anorganisch",
    charge: 0,
    known: [
      { symbol: "K", count: 2, ox: 1 },
      { symbol: "O", count: 7, ox: -2 },
    ],
    unknown: { symbol: "Cr", count: 2 },
    answer: 6,
    rule: "2 · (+1) + 2 · x + 7 · (−2) = 0",
  },
  {
    id: "fe2o3",
    formula: "Fe₂O₃",
    name: "Eisen(III)-oxid",
    kind: "anorganisch",
    charge: 0,
    known: [{ symbol: "O", count: 3, ox: -2 }],
    unknown: { symbol: "Fe", count: 2 },
    answer: 3,
    rule: "2 · x + 3 · (−2) = 0",
  },
  {
    id: "h2so4",
    formula: "H₂SO₄",
    name: "Schwefelsäure",
    kind: "anorganisch",
    charge: 0,
    known: [
      { symbol: "H", count: 2, ox: 1 },
      { symbol: "O", count: 4, ox: -2 },
    ],
    unknown: { symbol: "S", count: 1 },
    answer: 6,
    rule: "2 · (+1) + x + 4 · (−2) = 0",
  },
  {
    id: "na2so3",
    formula: "Na₂SO₃",
    name: "Natriumsulfit",
    kind: "anorganisch",
    charge: 0,
    known: [
      { symbol: "Na", count: 2, ox: 1 },
      { symbol: "O", count: 3, ox: -2 },
    ],
    unknown: { symbol: "S", count: 1 },
    answer: 4,
    rule: "2 · (+1) + x + 3 · (−2) = 0",
  },
  {
    id: "no3",
    formula: "NO₃⁻",
    name: "Nitrat-Ion",
    kind: "anorganisch",
    charge: -1,
    known: [{ symbol: "O", count: 3, ox: -2 }],
    unknown: { symbol: "N", count: 1 },
    answer: 5,
    rule: "Die Ionenladung ist −1: x + 3 · (−2) = −1",
  },
  {
    id: "methanol",
    formula: "CH₃OH",
    name: "Methanol",
    kind: "organisch",
    charge: 0,
    known: [
      { symbol: "H", count: 4, ox: 1 },
      { symbol: "O", count: 1, ox: -2 },
    ],
    unknown: { symbol: "C", count: 1 },
    answer: -2,
    rule: "Jedes C–H senkt die OZ um 1, jedes C–O hebt sie um 1: x + 4 · (+1) + (−2) = 0",
  },
  {
    id: "methanal",
    formula: "HCHO",
    name: "Methanal",
    kind: "organisch",
    charge: 0,
    known: [
      { symbol: "H", count: 2, ox: 1 },
      { symbol: "O", count: 1, ox: -2 },
    ],
    unknown: { symbol: "C", count: 1 },
    answer: 0,
    rule: "C=O hebt die OZ um 2, jedes C–H senkt sie um 1: x + 2 · (+1) + (−2) = 0",
  },
];

/** Die Oxidationszahl mit Vorzeichen als Text: 7 → "+7", −2 → "−2". */
export function oxidationText(value: number): string {
  return value > 0 ? `+${value}` : `${value}`.replace("-", "−");
}

/** Eine Zahl ohne Vorzeichen, aber mit echtem Minuszeichen: −2 statt -2. */
function plainNumber(value: number): string {
  return `${value}`.replace("-", "−");
}

/** Die Summe der bekannten Oxidationszahlen eines Teilchens. */
export function knownOxidationSum(species: OxSpecies): number {
  return species.known.reduce((sum, atom) => sum + atom.count * atom.ox, 0);
}

/**
 * Die Bilanzzeile des Modells: bekannte Oxidationszahlen plus die
 * eingestellte Zahl für das gesuchte Atom, dazu die Zielsumme (die
 * Ladung des Teilchens, unverändert).
 */
export function oxidationBalance(species: OxSpecies, guess: number): {
  sum: number;
  target: number;
  balanced: boolean;
  text: string;
} {
  const sum = knownOxidationSum(species) + species.unknown.count * guess;
  const target = species.charge;
  const terms = [
    ...species.known.map((atom) => `${atom.count} · (${oxidationText(atom.ox)})`),
    `${species.unknown.count} · (${oxidationText(guess)})`,
  ].join(" + ");
  return {
    sum,
    target,
    balanced: sum === target,
    text: `${terms} = ${plainNumber(sum)} · Ziel: ${plainNumber(target)}`,
  };
}

// ─── Redox-Halbreaktionen ──────────────────────────────────────────────

export interface HalfTerm {
  formula: string;
  coefficient: number;
}

export interface HalfEquation {
  left: HalfTerm[];
  right: HalfTerm[];
  /** Elektronenzahl dieser Halbreaktion. */
  electrons: number;
  /** Auf welcher Seite die Elektronen stehen. */
  electronSide: "left" | "right";
}

/** Die Reduktions-Halbrechnung: das Säure-Ion und das Wasser sind variabel. */
export interface ReductionHalf extends HalfEquation {
  /** Das Säure-Ion auf der linken Seite (z. B. "H₃O⁺"). */
  acid: string;
  /** Das Wasser auf der rechten Seite (z. B. "H₂O"). */
  water: string;
  /** Sauerstoffatome der festen linken Stoffe (ohne das Säure-Ion). */
  oxygenLeft: number;
  /** Wasserstoffatome der festen rechten Stoffe (ohne das Wasser). */
  hydrogenRight: number;
  /** Ladung der festen linken Stoffe (ohne das Säure-Ion). */
  chargeLeftFixed: number;
  /** Ladung der rechten Stoffe. */
  chargeRight: number;
}

export interface RedoxHalfReaction {
  id: string;
  title: string;
  /** Die Oxidations-Halbreaktion mit ihren kleinsten ganzzahligen Koeffizienten. */
  oxidation: HalfEquation;
  /** Die Reduktions-Halbreaktion in saurer Lösung. */
  reduction: ReductionHalf;
  /** Gesamtgleichung nach dem Zusammenführen. */
  overall: string;
  donor: string;
  acceptor: string;
}

/** Ein Term mit Coefficient 1 wird ohne Zahl geschrieben; Elektronen stehen nur einmal da. */
function termText(term: HalfTerm): string {
  if (term.formula === "e⁻") return term.coefficient === 1 ? "e⁻" : `${term.coefficient} e⁻`;
  return term.coefficient === 1 ? term.formula : `${term.coefficient} ${term.formula}`;
}

/** Die Terme einer Halbreaktion ohne Elektronen; der Faktor multipliziert die Koeffizienten. */
export function halfTerms(half: HalfEquation, factor = 1): string {
  const scaled = (terms: HalfTerm[]): HalfTerm[] =>
    terms
      .filter((term) => term.formula !== "e⁻")
      .map((term) => ({ formula: term.formula, coefficient: term.coefficient * factor }));
  const left = scaled(half.left).map((term) => termText(term)).join(" + ");
  const right = scaled(half.right).map((term) => termText(term)).join(" + ");
  return `${left} → ${right}`;
}

/** Eine Halbreaktion als Text; der Faktor multipliziert alle Koeffizienten. */
export function halfText(half: HalfEquation, factor = 1): string {
  const scaled = (terms: HalfTerm[]): HalfTerm[] =>
    terms.map((term) => ({ formula: term.formula, coefficient: term.coefficient * factor }));
  const left = scaled(half.left).map((term) => termText(term)).join(" + ");
  const right = scaled(half.right).map((term) => termText(term)).join(" + ");
  return `${left} → ${right}`;
}

/**
 * Wie viele Säure-Ionen die Halbreaktion zum Ausgleichen braucht: Jedes
 * Säure-Ion bringt ein Sauerstoffatom und drei Wasserstoffatome mit, das
 * Wasser bringt zwei Wasserstoffatome und einen Sauerstoff.
 */
export function acidCount(half: ReductionHalf): number {
  return half.hydrogenRight + 2 * half.oxygenLeft;
}

/** Wie viele Wassermoleküle die Sauerstoffbilanz bei der gewählten Säuremenge verlangt. */
export function waterCount(half: ReductionHalf, acidCount: number): number {
  return half.oxygenLeft + acidCount;
}

/** Die Reduktions-Halbreaktion mit der eingestellten Säuremenge, noch ohne Elektronen. */
export function reductionTerms(half: ReductionHalf, acidCount: number): string {
  const water = waterCount(half, acidCount);
  const left = [...half.left.map((term) => termText(term)), acidCount > 0 ? `${acidCount} ${half.acid}` : ""]
    .filter(Boolean)
    .join(" + ");
  const right = [...half.right.map((term) => termText(term)), water > 0 ? `${water} ${half.water}` : ""]
    .filter(Boolean)
    .join(" + ");
  return `${left} → ${right}`;
}

/** Die Reduktions-Halbreaktion mit der eingestellten Säuremenge. */
export function reductionText(half: ReductionHalf, acidCount: number): string {
  const [left, right] = reductionTerms(half, acidCount).split(" → ");
  const electrons = `${half.electrons} e⁻`;
  return half.electronSide === "left" ? `${left} + ${electrons} → ${right}` : `${left} → ${right} + ${electrons}`;
}

/**
 * Das Gerüst der Reduktions-Halbreaktion mit Platzhaltern: x Säure-Ionen
 * links und y Wassermoleküle rechts. Die Elektronenzahl steht fest.
 */
export function reductionSkeleton(half: ReductionHalf): string {
  const electrons = `${half.electrons} e⁻`;
  const left = [...half.left.map((term) => termText(term)), half.acid ? `x ${half.acid}` : ""]
    .filter(Boolean)
    .join(" + ");
  const right = [...half.right.map((term) => termText(term)), half.water ? `y ${half.water}` : ""]
    .filter(Boolean)
    .join(" + ");
  return half.electronSide === "left"
    ? `${left} + ${electrons} → ${right}`
    : `${left} → ${right} + ${electrons}`;
}

/** Bilanz der Reduktions-Halbreaktion bei der eingestellten Säuremenge. */
export function reductionBalance(half: ReductionHalf, acidCount: number): {
  water: number;
  hydrogenOk: boolean;
  chargeOk: boolean;
  balanced: boolean;
} {
  const water = waterCount(half, acidCount);
  const hydrogenLeft = 3 * acidCount;
  const hydrogenRight = half.hydrogenRight + 2 * water;
  const chargeLeft = half.chargeLeftFixed + acidCount - half.electrons;
  const hydrogenOk = hydrogenLeft === hydrogenRight;
  const chargeOk = chargeLeft === half.chargeRight;
  return { water, hydrogenOk, chargeOk, balanced: hydrogenOk && chargeOk };
}

export const REDOX_HALF_REACTIONS: RedoxHalfReaction[] = [
  {
    id: "permanganat-eisen",
    title: "Permanganat in saurer Lösung",
    oxidation: {
      left: [{ formula: "Fe²⁺", coefficient: 1 }],
      right: [{ formula: "Fe³⁺", coefficient: 1 }, { formula: "e⁻", coefficient: 1 }],
      electrons: 1,
      electronSide: "right",
    },
    reduction: {
      left: [{ formula: "MnO₄⁻", coefficient: 1 }],
      right: [{ formula: "Mn²⁺", coefficient: 1 }],
      electrons: 5,
      electronSide: "left",
      acid: "H₃O⁺",
      water: "H₂O",
      oxygenLeft: 4,
      hydrogenRight: 0,
      chargeLeftFixed: -1,
      chargeRight: 2,
    },
    overall: "MnO₄⁻ + 5 Fe²⁺ + 8 H₃O⁺ → Mn²⁺ + 5 Fe³⁺ + 12 H₂O",
    donor: "Fe²⁺",
    acceptor: "MnO₄⁻",
  },
  {
    id: "dichromat-eisen",
    title: "Dichromat in saurer Lösung",
    oxidation: {
      left: [{ formula: "Fe²⁺", coefficient: 1 }],
      right: [{ formula: "Fe³⁺", coefficient: 1 }, { formula: "e⁻", coefficient: 1 }],
      electrons: 1,
      electronSide: "right",
    },
    reduction: {
      left: [{ formula: "Cr₂O₇²⁻", coefficient: 1 }],
      right: [{ formula: "Cr³⁺", coefficient: 2 }],
      electrons: 6,
      electronSide: "left",
      acid: "H₃O⁺",
      water: "H₂O",
      oxygenLeft: 7,
      hydrogenRight: 0,
      chargeLeftFixed: -2,
      chargeRight: 6,
    },
    overall: "Cr₂O₇²⁻ + 6 Fe²⁺ + 14 H₃O⁺ → 2 Cr³⁺ + 6 Fe³⁺ + 21 H₂O",
    donor: "Fe²⁺",
    acceptor: "Cr₂O₇²⁻",
  },
  {
    id: "zink-saeure",
    title: "Zink in saurer Lösung",
    oxidation: {
      left: [{ formula: "Zn", coefficient: 1 }],
      right: [{ formula: "Zn²⁺", coefficient: 1 }, { formula: "e⁻", coefficient: 2 }],
      electrons: 2,
      electronSide: "right",
    },
    reduction: {
      left: [],
      right: [{ formula: "H₂", coefficient: 1 }],
      electrons: 2,
      electronSide: "left",
      acid: "H₃O⁺",
      water: "H₂O",
      oxygenLeft: 0,
      hydrogenRight: 2,
      chargeLeftFixed: 0,
      chargeRight: 0,
    },
    overall: "Zn + 2 H₃O⁺ → Zn²⁺ + H₂ + 2 H₂O",
    donor: "Zn",
    acceptor: "H₃O⁺",
  },
  {
    id: "kupfer-zink",
    title: "Kupfer(II)-Ionen und Zink",
    oxidation: {
      left: [{ formula: "Zn", coefficient: 1 }],
      right: [{ formula: "Zn²⁺", coefficient: 1 }, { formula: "e⁻", coefficient: 2 }],
      electrons: 2,
      electronSide: "right",
    },
    reduction: {
      left: [{ formula: "Cu²⁺", coefficient: 1 }],
      right: [{ formula: "Cu", coefficient: 1 }],
      electrons: 2,
      electronSide: "left",
      acid: "",
      water: "",
      oxygenLeft: 0,
      hydrogenRight: 0,
      chargeLeftFixed: 2,
      chargeRight: 0,
    },
    overall: "Zn + Cu²⁺ → Zn²⁺ + Cu",
    donor: "Zn",
    acceptor: "Cu²⁺",
  },
];

// ─── Metalle und Säuren ─────────────────────────────────────────────────

export interface MetalEntry {
  name: string;
  symbol: string;
  /** Das Redoxpaar, z. B. "Zn²⁺/Zn". */
  pair: string;
  /** Das Ion des Redoxpaares, z. B. "Zn²⁺". */
  ion: string;
  /** Elektronenzahl bei der Oxidation zum Ion: Zn → Zn²⁺ + 2 e⁻. */
  electrons: number;
  /** Standardpotential in V. */
  potential: number;
  noble: "edel" | "unedel";
}

export const REDOX_METALS: MetalEntry[] = [
  { name: "Zink", symbol: "Zn", pair: "Zn²⁺/Zn", ion: "Zn²⁺", electrons: 2, potential: -0.76, noble: "unedel" },
  { name: "Magnesium", symbol: "Mg", pair: "Mg²⁺/Mg", ion: "Mg²⁺", electrons: 2, potential: -2.37, noble: "unedel" },
  { name: "Eisen", symbol: "Fe", pair: "Fe²⁺/Fe", ion: "Fe²⁺", electrons: 2, potential: -0.44, noble: "unedel" },
  { name: "Aluminium", symbol: "Al", pair: "Al³⁺/Al", ion: "Al³⁺", electrons: 3, potential: -1.66, noble: "unedel" },
  { name: "Kupfer", symbol: "Cu", pair: "Cu²⁺/Cu", ion: "Cu²⁺", electrons: 2, potential: 0.34, noble: "edel" },
  { name: "Silber", symbol: "Ag", pair: "Ag⁺/Ag", ion: "Ag⁺", electrons: 1, potential: 0.8, noble: "edel" },
  { name: "Gold", symbol: "Au", pair: "Au³⁺/Au", ion: "Au³⁺", electrons: 3, potential: 1.5, noble: "edel" },
];

export const REDOX_ACIDS = ["Salzsäure (verdünnt)", "Schwefelsäure (verdünnt)", "Salpetersäure (verdünnt)"];

export interface MetalAcidCase {
  metal: string;
  symbol: string;
  acid: string;
  reaction: boolean;
  observation: string;
  /** Reaktionsgleichung, leer wenn keine Reaktion stattfindet. */
  equation: string;
  donor: string;
  acceptor: string;
  noble: "edel" | "unedel";
}

/**
 * Das Verhalten der Metalle in den drei Säuren. Unedle Metalle lösen sich in
 * verdünnten Halogen- und Schwefelsäuren unter Wasserstoffentwicklung, in
 * verdünnter Salpetersäure unter Bildung von Stickstoffmonoxid; edle Metalle
 * bleiben in Salzsäure und Schwefelsäure unverändert.
 */
export const METAL_ACID_CASES: MetalAcidCase[] = [
  {
    metal: "Zink", symbol: "Zn", acid: REDOX_ACIDS[0], reaction: true,
    observation: "Das Zink löst sich unter Gasentwicklung (Wasserstoff); die Lösung bleibt farblos.",
    equation: "Zn + 2 HCl → ZnCl₂ + H₂", donor: "Zn", acceptor: "H₃O⁺", noble: "unedel",
  },
  {
    metal: "Zink", symbol: "Zn", acid: REDOX_ACIDS[1], reaction: true,
    observation: "Das Zink löst sich unter Gasentwicklung (Wasserstoff); die Lösung bleibt farblos.",
    equation: "Zn + H₂SO₄ → ZnSO₄ + H₂", donor: "Zn", acceptor: "H₃O⁺", noble: "unedel",
  },
  {
    metal: "Zink", symbol: "Zn", acid: REDOX_ACIDS[2], reaction: true,
    observation: "Das Zink löst sich; entsteht Stickstoffmonoxid (NO), das an der Luft braun wird.",
    equation: "3 Zn + 8 HNO₃ → 3 Zn(NO₃)₂ + 2 NO + 4 H₂O", donor: "Zn", acceptor: "NO₃⁻", noble: "unedel",
  },
  {
    metal: "Magnesium", symbol: "Mg", acid: REDOX_ACIDS[0], reaction: true,
    observation: "Das Magnesium löst sich unter Gasentwicklung (Wasserstoff); die Lösung bleibt farblos.",
    equation: "Mg + 2 HCl → MgCl₂ + H₂", donor: "Mg", acceptor: "H₃O⁺", noble: "unedel",
  },
  {
    metal: "Magnesium", symbol: "Mg", acid: REDOX_ACIDS[1], reaction: true,
    observation: "Das Magnesium löst sich unter Gasentwicklung (Wasserstoff); die Lösung bleibt farblos.",
    equation: "Mg + H₂SO₄ → MgSO₄ + H₂", donor: "Mg", acceptor: "H₃O⁺", noble: "unedel",
  },
  {
    metal: "Magnesium", symbol: "Mg", acid: REDOX_ACIDS[2], reaction: true,
    observation: "Das Magnesium löst sich; entsteht Stickstoffmonoxid (NO), das an der Luft braun wird.",
    equation: "3 Mg + 8 HNO₃ → 3 Mg(NO₃)₂ + 2 NO + 4 H₂O", donor: "Mg", acceptor: "NO₃⁻", noble: "unedel",
  },
  {
    metal: "Eisen", symbol: "Fe", acid: REDOX_ACIDS[0], reaction: true,
    observation: "Das Eisen löst sich langsam unter Gasentwicklung; die Lösung wird hellgrün (Fe²⁺).",
    equation: "Fe + 2 HCl → FeCl₂ + H₂", donor: "Fe", acceptor: "H₃O⁺", noble: "unedel",
  },
  {
    metal: "Eisen", symbol: "Fe", acid: REDOX_ACIDS[1], reaction: true,
    observation: "Das Eisen löst sich langsam unter Gasentwicklung; die Lösung wird hellgrün (Fe²⁺).",
    equation: "Fe + H₂SO₄ → FeSO₄ + H₂", donor: "Fe", acceptor: "H₃O⁺", noble: "unedel",
  },
  {
    metal: "Eisen", symbol: "Fe", acid: REDOX_ACIDS[2], reaction: true,
    observation: "Das Eisen löst sich; entsteht Stickstoffmonoxid (NO), das an der Luft braun wird.",
    equation: "Fe + 4 HNO₃ → Fe(NO₃)₃ + NO + 2 H₂O", donor: "Fe", acceptor: "NO₃⁻", noble: "unedel",
  },
  {
    metal: "Aluminium", symbol: "Al", acid: REDOX_ACIDS[0], reaction: true,
    observation: "Das Aluminium löst sich unter Gasentwicklung; die Lösung bleibt farblos.",
    equation: "2 Al + 6 HCl → 2 AlCl₃ + 3 H₂", donor: "Al", acceptor: "H₃O⁺", noble: "unedel",
  },
  {
    metal: "Aluminium", symbol: "Al", acid: REDOX_ACIDS[1], reaction: true,
    observation: "Das Aluminium löst sich unter Gasentwicklung; die Lösung bleibt farblos.",
    equation: "2 Al + 3 H₂SO₄ → Al₂(SO₄)₃ + 3 H₂", donor: "Al", acceptor: "H₃O⁺", noble: "unedel",
  },
  {
    metal: "Aluminium", symbol: "Al", acid: REDOX_ACIDS[2], reaction: true,
    observation: "Das Aluminium löst sich; entsteht Stickstoffmonoxid (NO), das an der Luft braun wird.",
    equation: "Al + 4 HNO₃ → Al(NO₃)₃ + NO + 2 H₂O", donor: "Al", acceptor: "NO₃⁻", noble: "unedel",
  },
  {
    metal: "Kupfer", symbol: "Cu", acid: REDOX_ACIDS[0], reaction: false,
    observation: "Das Kupfer bleibt unverändert; es entsteht kein Gas.",
    equation: "", donor: "–", acceptor: "–", noble: "edel",
  },
  {
    metal: "Kupfer", symbol: "Cu", acid: REDOX_ACIDS[1], reaction: false,
    observation: "Das Kupfer bleibt unverändert; es entsteht kein Gas.",
    equation: "", donor: "–", acceptor: "–", noble: "edel",
  },
  {
    metal: "Kupfer", symbol: "Cu", acid: REDOX_ACIDS[2], reaction: true,
    observation: "Das Kupfer löst sich; entsteht Stickstoffmonoxid (NO), das an der Luft braun wird.",
    equation: "3 Cu + 8 HNO₃ → 3 Cu(NO₃)₂ + 2 NO + 4 H₂O", donor: "Cu", acceptor: "NO₃⁻", noble: "edel",
  },
  {
    metal: "Silber", symbol: "Ag", acid: REDOX_ACIDS[0], reaction: false,
    observation: "Das Silber bleibt unverändert; es entsteht kein Gas.",
    equation: "", donor: "–", acceptor: "–", noble: "edel",
  },
  {
    metal: "Silber", symbol: "Ag", acid: REDOX_ACIDS[1], reaction: false,
    observation: "Das Silber bleibt unverändert; es entsteht kein Gas.",
    equation: "", donor: "–", acceptor: "–", noble: "edel",
  },
  {
    metal: "Silber", symbol: "Ag", acid: REDOX_ACIDS[2], reaction: true,
    observation: "Das Silber löst sich; entsteht Stickstoffmonoxid (NO), das an der Luft braun wird.",
    equation: "3 Ag + 4 HNO₃ → 3 AgNO₃ + NO + 2 H₂O", donor: "Ag", acceptor: "NO₃⁻", noble: "edel",
  },
  {
    metal: "Gold", symbol: "Au", acid: REDOX_ACIDS[0], reaction: false,
    observation: "Das Gold bleibt unverändert; selbst Salpetersäure löst es nicht.",
    equation: "", donor: "–", acceptor: "–", noble: "edel",
  },
  {
    metal: "Gold", symbol: "Au", acid: REDOX_ACIDS[1], reaction: false,
    observation: "Das Gold bleibt unverändert; selbst Salpetersäure löst es nicht.",
    equation: "", donor: "–", acceptor: "–", noble: "edel",
  },
  {
    metal: "Gold", symbol: "Au", acid: REDOX_ACIDS[2], reaction: false,
    observation: "Das Gold bleibt unverändert; selbst Salpetersäure löst es nicht.",
    equation: "", donor: "–", acceptor: "–", noble: "edel",
  },
];

/** Der Fall für ein Metall in einer Säure. */
export function metalAcidCase(metal: string, acid: string): MetalAcidCase {
  const found = METAL_ACID_CASES.find((entry) => entry.metal === metal && entry.acid === acid);
  if (!found) throw new RangeError(`Kein Fall für ${metal} in ${acid}`);
  return found;
}

// ─── Alkoholoxidation ───────────────────────────────────────────────────

export interface AlcoholStage {
  /** Name des Produkts. */
  label: string;
  /** Formel des Produkts. */
  formula: string;
  /** Oxidationszahl am C-Atom mit der funktionellen Gruppe. */
  ox: number;
  note: string;
}

export interface AlcoholOxidation {
  name: string;
  formula: string;
  kind: "primär" | "sekundär" | "tertiär";
  /** Oxidationszahl am C-Atom mit der OH-Gruppe im Alkohol. */
  oxStart: number;
  /** Die Oxidationsstufen: der Alkohol selbst und seine Produkte. */
  stages: AlcoholStage[];
}

export const ALCOHOL_OXIDATIONS: AlcoholOxidation[] = [
  {
    name: "Methanol", formula: "CH₃OH", kind: "primär", oxStart: -2,
    stages: [
      { label: "Methanol", formula: "CH₃OH", ox: -2, note: "Ausgangsstoff" },
      { label: "Methanal", formula: "HCHO", ox: 0, note: "Aldehyd bei milder Oxidation" },
      { label: "Methansäure", formula: "HCOOH", ox: 2, note: "Carbonsäure bei kräftiger Oxidation" },
    ],
  },
  {
    name: "Ethanol", formula: "C₂H₅OH", kind: "primär", oxStart: -1,
    stages: [
      { label: "Ethanol", formula: "C₂H₅OH", ox: -1, note: "Ausgangsstoff" },
      { label: "Ethanal", formula: "CH₃CHO", ox: 1, note: "Aldehyd bei milder Oxidation" },
      { label: "Ethansäure", formula: "CH₃COOH", ox: 3, note: "Carbonsäure bei kräftiger Oxidation" },
    ],
  },
  {
    name: "Propan-1-ol", formula: "C₃H₇OH", kind: "primär", oxStart: -1,
    stages: [
      { label: "Propan-1-ol", formula: "CH₃CH₂CH₂OH", ox: -1, note: "Ausgangsstoff" },
      { label: "Propanal", formula: "CH₃CH₂CHO", ox: 1, note: "Aldehyd bei milder Oxidation" },
      { label: "Propansäure", formula: "CH₃CH₂COOH", ox: 3, note: "Carbonsäure bei kräftiger Oxidation" },
    ],
  },
  {
    name: "Propan-2-ol", formula: "CH₃CH(OH)CH₃", kind: "sekundär", oxStart: 0,
    stages: [
      { label: "Propan-2-ol", formula: "CH₃CH(OH)CH₃", ox: 0, note: "Ausgangsstoff" },
      { label: "Propanon (Aceton)", formula: "CH₃COCH₃", ox: 2, note: "Keton; eine weitere Oxidation ist nicht möglich" },
    ],
  },
  {
    name: "2-Methylpropan-2-ol", formula: "(CH₃)₃COH", kind: "tertiär", oxStart: 1,
    stages: [
      { label: "2-Methylpropan-2-ol", formula: "(CH₃)₃COH", ox: 1, note: "Ausgangsstoff; am OH-C-Atom sitzt kein H-Atom" },
    ],
  },
];

/** Die Oxidationsstufe eines Alkohols; Stufen über den Umfang hinaus bedeuten: keine weitere Oxidation. */
export function alcoholStage(alcohol: AlcoholOxidation, step: number): AlcoholStage {
  const stage = alcohol.stages[step];
  if (stage) return stage;
  return {
    label: "keine weitere Oxidation",
    formula: "–",
    ox: alcohol.oxStart,
    note:
      alcohol.kind === "tertiär"
        ? "Tertiäre Alkohole lassen sich nicht zu Carbonylverbindungen oxidieren."
        : "Weiter oxidieren lässt sich nur die Stufe davor.",
  };
}

// ─── Korrosion ──────────────────────────────────────────────────────────

export interface CorrosionCase {
  art: "sauerstoff" | "saeure" | "kontakt";
  /** Das Metall, das oxidiert wird (Anode, Elektronendonator). */
  donor: string;
  /** Der Elektronenakzeptor (Kathode). */
  akzeptor: string;
  anode: string;
  kathode: string;
  gesamt: string;
  elektronenfluss: string;
  schutz: string;
}

/** Die Vorgänge bei Sauerstoff- und Säurekorrosion. */
export const CORROSION_CASES: CorrosionCase[] = [
  {
    art: "sauerstoff",
    donor: "Eisen",
    akzeptor: "Sauerstoff O₂",
    anode: "Fe → Fe²⁺ + 2 e⁻",
    kathode: "O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻",
    gesamt: "2 Fe + O₂ + 2 H₂O → 2 Fe(OH)₂; daraus entsteht Rost (Fe₂O₃ · n H₂O)",
    elektronenfluss: "Vom Eisen zum Sauerstoff an der feuchten Oberfläche",
    schutz: "Trocken halten oder beschichten: Ohne Wasser und Sauerstoff kein Rost.",
  },
  {
    art: "saeure",
    donor: "Eisen",
    akzeptor: "Oxonium-Ionen H₃O⁺",
    anode: "Fe → Fe²⁺ + 2 e⁻",
    kathode: "2 H₃O⁺ + 2 e⁻ → H₂ + 2 H₂O",
    gesamt: "Fe + 2 H₃O⁺ → Fe²⁺ + H₂ + 2 H₂O",
    elektronenfluss: "Vom Eisen zu den Oxonium-Ionen der Säure",
    schutz: "Säure neutralisieren oder das Metall beschichten.",
  },
];

/** Der größte gemeinsame Teiler zweier ganzer Zahlen. */
function greatestCommonDivisor(a: number, b: number): number {
  return b === 0 ? a : greatestCommonDivisor(b, a % b);
}

/** Ein Term mit Coefficient 1 wird ohne Zahl geschrieben. */
function countedText(coefficient: number, formula: string): string {
  return coefficient === 1 ? formula : `${coefficient} ${formula}`;
}

/**
 * Der Kontaktkorrosionsfall für zwei Metalle: das unedlere Metall opfert.
 * Ion und Elektronenzahl kommen aus dem Redoxpaar des jeweiligen Metalls;
 * beide Teilreaktionen werden auf die Elektronenzahl der Anode gebracht.
 */
export function contactCorrosion(first: string, second: string): CorrosionCase {
  const a = REDOX_METALS.find((metal) => metal.name === first);
  const b = REDOX_METALS.find((metal) => metal.name === second);
  if (!a || !b) throw new RangeError(`Unbekanntes Metall: ${first} / ${second}`);
  if (a === b) {
    return {
      art: "kontakt",
      donor: "kein Donator",
      akzeptor: "kein Akzeptor",
      anode: "Kein Vorgang: gleiches Metall",
      kathode: "Kein Vorgang: gleiches Metall",
      gesamt: "Beide Metalle sind gleich: Es fließt kein Strom.",
      elektronenfluss: "Kein Elektronenfluss zwischen gleichen Metallen.",
      schutz: "Nicht nötig: Gleiche Metalle korrodieren gleich.",
    };
  }
  const anode = a.potential <= b.potential ? a : b;
  const cathode = anode === a ? b : a;
  const common = greatestCommonDivisor(anode.electrons, cathode.electrons);
  const anodeFactor = cathode.electrons / common;
  const cathodeFactor = anode.electrons / common;
  const electrons = anode.electrons * anodeFactor;
  return {
    art: "kontakt",
    donor: anode.name,
    akzeptor: cathode.name,
    anode: `${countedText(anodeFactor, anode.symbol)} → ${countedText(anodeFactor, anode.ion)} + ${electrons} e⁻`,
    kathode: `${countedText(cathodeFactor, cathode.ion)} + ${electrons} e⁻ → ${countedText(cathodeFactor, cathode.symbol)}`,
    gesamt: `${countedText(anodeFactor, anode.symbol)} + ${countedText(cathodeFactor, cathode.ion)} → ${countedText(anodeFactor, anode.ion)} + ${countedText(cathodeFactor, cathode.symbol)}`,
    elektronenfluss: `Vom ${anode.name} zum ${cathode.name}; das unedlere Metall ${anode.name} korrodiert`,
    schutz: `Das unedlere Metall ${anode.name} mit einem Überzug schützen; eine Opferanode aus ${anode.name} schützt dagegen das edlere Metall ${cathode.name}.`,
  };
}

// ─── Spannungsreihe ─────────────────────────────────────────────────────

export interface HalfCell {
  /** Das Redoxpaar, z. B. "Zn²⁺/Zn". */
  pair: string;
  /** Der zugehörige Stoff, z. B. "Zink". */
  name: string;
  /** Das Standardpotential in V. */
  potential: number;
}

/**
 * Gerundete Schulwerte der Standardpotentiale bei 25 °C. Höheres Potential
 * heißt: Das Redoxpaar nimmt leichter Elektronen auf (edler).
 */
export const REDOX_STANDARD_POTENTIALS: HalfCell[] = [
  { pair: "Mg²⁺/Mg", name: "Magnesium", potential: -2.37 },
  { pair: "Al³⁺/Al", name: "Aluminium", potential: -1.66 },
  { pair: "Zn²⁺/Zn", name: "Zink", potential: -0.76 },
  { pair: "Fe²⁺/Fe", name: "Eisen", potential: -0.44 },
  { pair: "Sn²⁺/Sn", name: "Zinn", potential: -0.14 },
  { pair: "Pb²⁺/Pb", name: "Blei", potential: -0.13 },
  { pair: "H⁺/H₂", name: "Wasserstoff", potential: 0.0 },
  { pair: "Fe³⁺/Fe²⁺", name: "Eisen(III)/Eisen(II)", potential: 0.77 },
  { pair: "Cu²⁺/Cu", name: "Kupfer", potential: 0.34 },
  { pair: "Ag⁺/Ag", name: "Silber", potential: 0.8 },
  { pair: "O₂/H₂O", name: "Sauerstoff", potential: 1.23 },
  { pair: "I₂/I⁻", name: "Iod", potential: 0.54 },
  { pair: "Br₂/Br⁻", name: "Brom", potential: 1.07 },
  { pair: "Cl₂/Cl⁻", name: "Chlor", potential: 1.36 },
  { pair: "MnO₄⁻/Mn²⁺", name: "Permanganat", potential: 1.51 },
  { pair: "Au³⁺/Au", name: "Gold", potential: 1.5 },
];

/** Das Standardpotential eines Redoxpaares. */
export function halfCellPotential(pair: string): number {
  const found = REDOX_STANDARD_POTENTIALS.find((cell) => cell.pair === pair);
  if (!found) throw new RangeError(`Unbekanntes Redoxpaar ${pair}`);
  return found.potential;
}

/**
 * Die Zellspannung zweier Redoxpaare: das Paar mit dem höheren Potential
 * wird zur Kathode (Reduktion), das andere zur Anode (Oxidation).
 */
export function cellVoltage(first: string, second: string): number {
  const a = halfCellPotential(first);
  const b = halfCellPotential(second);
  return Number((Math.max(a, b) - Math.min(a, b)).toFixed(2));
}

/** Welches der beiden Redoxpaare wird zur Kathode (höheres Potential). */
export function cathodePair(first: string, second: string): string {
  return halfCellPotential(first) >= halfCellPotential(second) ? first : second;
}

/** Welches der beiden Redoxpaare wird zur Anode (niedrigeres Potential). */
export function anodePair(first: string, second: string): string {
  return halfCellPotential(first) >= halfCellPotential(second) ? second : first;
}
