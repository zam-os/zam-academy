/**
 * Models of Lernbereich 4.1 (Periodensystem und chemische Bindungen) and
 * 4.2 (Chemie des Kohlenstoffs): element data for the periodic table,
 * ion formulas, electronegativity, cracking, boiling points of alkanes and
 * alkanols, polymers, recycling routes and surfactants. Values are rounded
 * school values.
 */

// ─── 4.1 Periodensystem ─────────────────────────────────────────────────────

export interface Element {
	z: number;
	symbol: string;
	name: string;
	/** Electrons per shell, inside out. */
	shells: number[];
	metal: boolean;
}

const ELEMENT_ROWS: Array<[string, string, number[], boolean]> = [
	["H", "Wasserstoff", [1], false],
	["He", "Helium", [2], false],
	["Li", "Lithium", [2, 1], true],
	["Be", "Beryllium", [2, 2], true],
	["B", "Bor", [2, 3], false],
	["C", "Kohlenstoff", [2, 4], false],
	["N", "Stickstoff", [2, 5], false],
	["O", "Sauerstoff", [2, 6], false],
	["F", "Fluor", [2, 7], false],
	["Ne", "Neon", [2, 8], false],
	["Na", "Natrium", [2, 8, 1], true],
	["Mg", "Magnesium", [2, 8, 2], true],
	["Al", "Aluminium", [2, 8, 3], true],
	["Si", "Silicium", [2, 8, 4], false],
	["P", "Phosphor", [2, 8, 5], false],
	["S", "Schwefel", [2, 8, 6], false],
	["Cl", "Chlor", [2, 8, 7], false],
	["Ar", "Argon", [2, 8, 8], false],
	["K", "Kalium", [2, 8, 8, 1], true],
	["Ca", "Calcium", [2, 8, 8, 2], true],
	["Sc", "Scandium", [2, 8, 9, 2], true],
	["Ti", "Titan", [2, 8, 10, 2], true],
	["V", "Vanadium", [2, 8, 11, 2], true],
	["Cr", "Chrom", [2, 8, 13, 1], true],
	["Mn", "Mangan", [2, 8, 13, 2], true],
	["Fe", "Eisen", [2, 8, 14, 2], true],
	["Co", "Cobalt", [2, 8, 15, 2], true],
	["Ni", "Nickel", [2, 8, 16, 2], true],
	["Cu", "Kupfer", [2, 8, 18, 1], true],
	["Zn", "Zink", [2, 8, 18, 2], true],
	["Ga", "Gallium", [2, 8, 18, 3], true],
	["Ge", "Germanium", [2, 8, 18, 4], false],
	["As", "Arsen", [2, 8, 18, 5], false],
	["Se", "Selen", [2, 8, 18, 6], false],
	["Br", "Brom", [2, 8, 18, 7], false],
	["Kr", "Krypton", [2, 8, 18, 8], false],
];

/** Semimetals of the first 36 elements; `metal` stays false for them. */
export const SEMIMETALS = new Set(["B", "Si", "Ge", "As"]);

export function elementKind(e: Element): "Metall" | "Halbmetall" | "Nichtmetall" {
	return e.metal ? "Metall" : SEMIMETALS.has(e.symbol) ? "Halbmetall" : "Nichtmetall";
}

export const ELEMENTS: Element[] = ELEMENT_ROWS.map(([symbol, name, shells, metal], i) => ({ z: i + 1, symbol, name, shells, metal }));

export function element(z: number): Element {
	return ELEMENTS[z - 1];
}

/** Period = number of occupied shells. */
export function period(z: number): number {
	return element(z).shells.length;
}

/** IUPAC group 1 to 18 for the elements 1 to 36. */
export function groupNumber(z: number): number {
	if (z === 1) return 1;
	if (z === 2) return 18;
	if (z <= 18) {
		const k = (z - 2) % 8 || 8;
		return k <= 2 ? k : k + 10;
	}
	return z - 18;
}

export function isTransition(z: number): boolean {
	return z >= 21 && z <= 30;
}

/** Main group I to VIII, or 0 for a Nebengruppenelement. */
export function mainGroup(z: number): number {
	if (isTransition(z)) return 0;
	const g = groupNumber(z);
	return g <= 2 ? g : g - 10;
}

const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

export function groupLabel(z: number): string {
	if (isTransition(z)) return `Nebengruppe (Gruppe ${groupNumber(z)})`;
	return `Hauptgruppe ${ROMAN[mainGroup(z)]}`;
}

/** Valence electrons of a main group element (helium: 2). */
export function valence(z: number): number {
	if (z === 2) return 2;
	const shells = element(z).shells;
	return shells[shells.length - 1];
}

// ─── Ionenbindung ───────────────────────────────────────────────────────────

export interface Ion {
	name: string;
	symbol: string;
	charge: number;
	/** Stem for the salt name: "Natrium", "Eisen(III)". */
	stem: string;
	/** The noble gas whose configuration the ion has. */
	gas: string;
}

export const METALS: Ion[] = [
	{ name: "Natrium", symbol: "Na", charge: 1, stem: "Natrium", gas: "Neon" },
	{ name: "Kalium", symbol: "K", charge: 1, stem: "Kalium", gas: "Argon" },
	{ name: "Magnesium", symbol: "Mg", charge: 2, stem: "Magnesium", gas: "Neon" },
	{ name: "Calcium", symbol: "Ca", charge: 2, stem: "Calcium", gas: "Argon" },
	{ name: "Aluminium", symbol: "Al", charge: 3, stem: "Aluminium", gas: "Neon" },
	{ name: "Eisen (Fe³⁺)", symbol: "Fe", charge: 3, stem: "Eisen(III)", gas: "–" },
];

export const NONMETALS: Ion[] = [
	{ name: "Fluor", symbol: "F", charge: 1, stem: "fluorid", gas: "Neon" },
	{ name: "Chlor", symbol: "Cl", charge: 1, stem: "chlorid", gas: "Argon" },
	{ name: "Sauerstoff", symbol: "O", charge: 2, stem: "oxid", gas: "Neon" },
	{ name: "Schwefel", symbol: "S", charge: 2, stem: "sulfid", gas: "Argon" },
];

const SUB = "₀₁₂₃₄₅₆₇₈₉";
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";

export function subscript(n: number): string {
	return n === 1 ? "" : String(n).split("").map((d) => SUB[Number(d)]).join("");
}

export function chargeText(charge: number): string {
	const size = Math.abs(charge) === 1 ? "" : SUP[Math.abs(charge)];
	return size + (charge > 0 ? "⁺" : "⁻");
}

function gcd(a: number, b: number): number {
	return b === 0 ? a : gcd(b, a % b);
}

/** Ions per formula unit: [metal, nonmetal]. */
export function ratio(metal: Ion, nonmetal: Ion): [number, number] {
	const lcm = (metal.charge * nonmetal.charge) / gcd(metal.charge, nonmetal.charge);
	return [lcm / metal.charge, lcm / nonmetal.charge];
}

export function saltFormula(metal: Ion, nonmetal: Ion): string {
	const [m, n] = ratio(metal, nonmetal);
	return metal.symbol + subscript(m) + nonmetal.symbol + subscript(n);
}

export function saltName(metal: Ion, nonmetal: Ion): string {
	return metal.stem + nonmetal.stem;
}

/** Electrons that move from the metal to the nonmetal per formula unit. */
export function electronsMoved(metal: Ion, nonmetal: Ion): number {
	return ratio(metal, nonmetal)[0] * metal.charge;
}

// ─── Metallbindung ──────────────────────────────────────────────────────────

export const METAL_SAMPLES = [
	{ name: "Natrium", core: "Na⁺", electrons: 1 },
	{ name: "Magnesium", core: "Mg²⁺", electrons: 2 },
	{ name: "Aluminium", core: "Al³⁺", electrons: 3 },
	{ name: "Kochsalz-Kristall (Vergleich)", core: "", electrons: 0 },
] as const;

export const METAL_TESTS = ["Test wählen", "Spannung anlegen", "mit dem Hammer schlagen", "an einem Ende erhitzen"] as const;

export function metalTest(sample: number, test: number): { result: string; why: string; good: boolean } {
	const salt = sample === 3;
	if (test === 0) return { result: "–", why: "Wähle einen Test.", good: false };
	if (test === 1)
		return salt
			? { result: "Die Lampe bleibt aus.", why: "Im festen Salz sitzen die Ionen fest; es gibt keine frei beweglichen Ladungsträger.", good: false }
			: { result: "Die Lampe leuchtet.", why: "Die frei beweglichen Elektronen des Elektronengases wandern zum Pluspol.", good: true };
	if (test === 2)
		return salt
			? { result: "Der Kristall zerspringt.", why: "Verschieben sich die Ionenschichten, stehen gleich geladene Ionen nebeneinander und stoßen sich ab.", good: false }
			: { result: "Das Metall verformt sich.", why: "Die Atomrümpfe gleiten aneinander vorbei; das Elektronengas hält sie weiter zusammen.", good: true };
	return salt
		? { result: "Das andere Ende bleibt lange kühl.", why: "Salze leiten Wärme schlecht.", good: false }
		: { result: "Das andere Ende wird schnell warm.", why: "Die beweglichen Elektronen geben die Bewegungsenergie rasch weiter.", good: true };
}

// ─── Elektronenpaarbindung ──────────────────────────────────────────────────

/** Pauling electronegativity, rounded to one decimal. */
export const EN: Record<string, number> = { H: 2.2, C: 2.6, N: 3.0, O: 3.4, F: 4.0, Cl: 3.2, S: 2.6, Na: 0.9, Mg: 1.3 };

export const BOND_LEFT = ["H", "C", "N", "S", "Na"] as const;
export const BOND_RIGHT = ["H", "O", "Cl"] as const;

export function deltaEN(a: string, b: string): number {
	return Math.round(Math.abs(EN[a] - EN[b]) * 10) / 10;
}

export type BondType = "unpolare Elektronenpaarbindung" | "polare Elektronenpaarbindung" | "Ionenbindung";

/** Sodium hydride: ΔEN = 1,3, yet a salt of Na⁺ and H⁻ (metal with non-metal). */
export function isRuleException(a: string, b: string): boolean {
	return (a === "Na" && b === "H") || (a === "H" && b === "Na");
}

export function bondType(a: string, b: string): BondType {
	if (isRuleException(a, b)) return "Ionenbindung";
	const d = deltaEN(a, b);
	if (d < 0.5) return "unpolare Elektronenpaarbindung";
	if (d <= 1.7) return "polare Elektronenpaarbindung";
	return "Ionenbindung";
}

// ─── Wasser ─────────────────────────────────────────────────────────────────

export const WATER_EXPERIMENTS = [
	"Versuch wählen",
	"geladenen Stab an einen Wasserstrahl halten",
	"geladenen Stab an einen Heptanstrahl halten",
	"Kochsalz in Wasser lösen",
	"Siedetemperaturen vergleichen",
] as const;

export const ROD_CHARGES = ["negativ geladener Stab", "positiv geladener Stab"] as const;

// ─── 4.2 Chemie des Kohlenstoffs ────────────────────────────────────────────

export const ALKANE_NAMES = [
	"Methan", "Ethan", "Propan", "Butan", "Pentan", "Hexan", "Heptan", "Octan",
	"Nonan", "Decan", "Undecan", "Dodecan", "Tridecan", "Tetradecan", "Pentadecan", "Hexadecan",
];
/** Index n − 2: Ethen … Pentadecen. */
export const ALKENE_NAMES = [
	"Ethen", "Propen", "Buten", "Penten", "Hexen", "Hepten", "Octen",
	"Nonen", "Decen", "Undecen", "Dodecen", "Tridecen", "Tetradecen", "Pentadecen",
];
export const ALKANOL_NAMES = ["Methanol", "Ethanol", "Propanol", "Butanol", "Pentanol", "Hexanol", "Heptanol", "Octanol", "Nonanol", "Decanol"];

/** Boiling points in °C at normal pressure (unbranched, alkanols with OH at the end). */
export const ALKANE_BOILING = [-162, -89, -42, -1, 36, 69, 98, 126, 151, 174, 196, 216, 235, 254, 270, 287];
export const ALKANOL_BOILING = [65, 78, 97, 118, 138, 157, 176, 195, 214, 231];

export function alkaneFormula(n: number): string {
	return "C" + subscript(n) + "H" + subscript(2 * n + 2);
}

export function alkeneFormula(n: number): string {
	return "C" + subscript(n) + "H" + subscript(2 * n);
}

export function alkanolFormula(n: number): string {
	return "C" + subscript(n) + "H" + subscript(2 * n + 1) + "OH";
}

export interface CrackResult {
	valid: boolean;
	alkane: number;
	alkene: number;
}

/** Cracking C_nH_(2n+2) into an alkane with k carbon atoms and an alkene with n − k. */
export function crack(n: number, k: number): CrackResult {
	const alkene = n - k;
	return { valid: alkene >= 2, alkane: k, alkene };
}

export const FAMILIES = ["Alkane", "Alkanole (Alkohole)"] as const;

export function boiling(family: number, n: number): number {
	return family === 0 ? ALKANE_BOILING[n - 1] : ALKANOL_BOILING[n - 1];
}

export function stateAt20(family: number, n: number): string {
	const b = boiling(family, n);
	return b < 20 ? "gasförmig" : "flüssig";
}

export function waterSolubility(family: number, n: number): string {
	if (family === 0) return "unlöslich";
	if (n <= 3) return "gut löslich";
	if (n <= 5) return "wenig löslich";
	return "kaum löslich";
}

export function alkaneUse(n: number): string {
	if (n === 1) return "Hauptbestandteil von Erdgas";
	if (n <= 4) return "Flüssiggas zum Heizen und Grillen";
	if (n <= 8) return "Bestandteil von Benzin";
	return "Bestandteil von Kerosin und Diesel";
}

export function alkanolUse(n: number): string {
	if (n === 1) return "Lösungsmittel, Rohstoff der Chemie (giftig)";
	if (n === 2) return "Trinkalkohol, Desinfektion, Lösungsmittel";
	if (n === 3) return "Desinfektionsmittel, Lösungsmittel";
	return n <= 5 ? "Lösungsmittel für Lacke" : "Duftstoffe, Weichmacher, Tenside";
}

export const POLYMER_TYPES = [
	{ name: "Polymerisation: Ethen → Polyethylen (PE)", monomer: "Ethen", polymer: "Polyethylen", reaction: "Polymerisation", product: "Tüten, Folien, Flaschen" },
	{ name: "Polymerisation: Propen → Polypropylen (PP)", monomer: "Propen", polymer: "Polypropylen", reaction: "Polymerisation", product: "Joghurtbecher, Verschlüsse, Autoteile" },
	{ name: "Polykondensation: Polyester (PET)", monomer: "Säure- und Alkohol-Bausteine", polymer: "Polyester", reaction: "Polykondensation", product: "Getränkeflaschen, Fleece-Kleidung" },
	{ name: "Polykondensation: Polyamid (Nylon)", monomer: "Säure- und Amin-Bausteine", polymer: "Polyamid", reaction: "Polykondensation", product: "Strumpfhosen, Seile, Sportkleidung" },
] as const;

/** Water molecules released when n monomers form one chain. */
export function waterReleased(type: number, n: number): number {
	return POLYMER_TYPES[type].reaction === "Polykondensation" ? Math.max(0, n - 1) : 0;
}

export const RECYCLING_ITEMS = ["Gegenstand wählen", "saubere PET-Pfandflasche", "gespülter Joghurtbecher (PP)", "verschmutzte Mischfolie"] as const;
export const RECYCLING_ROUTES = ["Weg wählen", "werkstofflich: einschmelzen, neu formen", "rohstofflich: zurück zu Öl und Gas", "energetisch: verbrennen, Strom und Wärme"] as const;

/** Rating 2 good, 1 possible, 0 poor, with a reason. */
export function recyclingRating(item: number, route: number): { rating: number; note: string } {
	if (!item || !route) return { rating: -1, note: "Wähle Gegenstand und Weg." };
	const table: Array<Array<{ rating: number; note: string }>> = [
		[],
		[
			{ rating: 2, note: "Sortenrein und sauber: Aus Pfandflaschen werden wieder Flaschen oder Fasern." },
			{ rating: 1, note: "Möglich, aber unnötig aufwendig: Die Flasche ließe sich direkt wiederverwerten." },
			{ rating: 0, note: "Verschwendung: Ein wertvoller, sortenreiner Kunststoff wird verbrannt." },
		],
		[
			{ rating: 2, note: "Nach dem Sortieren wird PP eingeschmolzen, etwa zu Blumentöpfen oder Kisten." },
			{ rating: 1, note: "Möglich, braucht aber viel Energie." },
			{ rating: 0, note: "Nur Energie wird genutzt; der Rohstoff ist verloren." },
		],
		[
			{ rating: 0, note: "Kaum möglich: Gemischte, verschmutzte Kunststoffe ergeben kein brauchbares Material." },
			{ rating: 1, note: "Möglich: Die Ketten werden zu Öl und Gas gespalten, aber es gibt nur wenige Anlagen." },
			{ rating: 1, note: "Häufigster Weg: Wenigstens die Energie wird genutzt; es entsteht CO₂." },
		],
	];
	return table[item][route - 1];
}

/** Surfactant model: fat removed in % after `drops` drops of washing-up liquid. */
export function fatRemoved(drops: number): number {
	return Math.min(100, drops * 25);
}

export function surfactantState(drops: number): string {
	if (drops === 0) return "Wasser perlt vom Fett ab.";
	if (drops === 1) return "Tensid-Teilchen sammeln sich an Wasseroberfläche und Fett.";
	if (drops < 4) return "Mizellen bilden sich und lösen einen Teil des Fetts ab.";
	if (drops === 4) return "Das Fett ist vollständig in Mizellen eingeschlossen.";
	return "Mehr Tensid reinigt nicht besser, belastet aber das Abwasser.";
}
