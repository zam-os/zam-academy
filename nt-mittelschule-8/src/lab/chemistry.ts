/**
 * Chemistry models for 2.5 and 4.1 to 4.4. Energies are relative model
 * units; pH values and colours are rounded school values.
 */

// ─── 2.5 Energetische Betrachtung von chemischen Reaktionen ─────────────────

export interface EnergyReaction {
	name: string;
	words: string;
	/** Inner energy of the starting materials and the products (model units). */
	start: number;
	end: number;
	/** Activation energy above the starting materials. */
	activation: number;
	note: string;
}

export const ENERGY_REACTIONS: EnergyReaction[] = [
	{ name: "Magnesium verbrennt", words: "Magnesium + Sauerstoff → Magnesiumoxid", start: 70, end: 15, activation: 25, note: "Gleißend helles Licht und viel Wärme werden abgegeben." },
	{ name: "Holzkohle verbrennt", words: "Kohlenstoff + Sauerstoff → Kohlenstoffdioxid", start: 60, end: 25, activation: 30, note: "Die Kohle glüht und gibt Wärme ab, wenn sie einmal angezündet ist." },
	{ name: "Wasser wird zerlegt (Elektrolyse)", words: "Wasser → Wasserstoff + Sauerstoff", start: 20, end: 70, activation: 60, note: "Die Zerlegung läuft nur, solange elektrische Energie zugeführt wird." },
	{ name: "Zucker wird trocken erhitzt", words: "Zucker → Kohlenstoff + Wasser", start: 30, end: 50, activation: 30, note: "Der Zucker schwärzt sich nur, solange der Brenner Wärme zuführt." },
];

/** Exothermic: the products have less inner energy than the starting materials. */
export function isExothermic(r: EnergyReaction): boolean {
	return r.end < r.start;
}

/** Energy along the reaction path, progress 0 (start) to 10 (products). */
export function energyAt(r: EnergyReaction, progress: number): number {
	const peak = r.start + r.activation;
	const p = Math.min(10, Math.max(0, progress));
	if (p <= 5) return r.start + (peak - r.start) * (1 - Math.cos((p / 5) * Math.PI)) / 2;
	return peak + (r.end - peak) * (1 - Math.cos(((p - 5) / 5) * Math.PI)) / 2;
}

/** Activation energy of the model exhaust reaction without and with catalyst. */
export const ACTIVATION_WITHOUT = 60;
export const ACTIVATION_WITH = 25;

export function catalystRuns(catalyst: number, supply: number): boolean {
	return supply >= (catalyst ? ACTIVATION_WITH : ACTIVATION_WITHOUT);
}

/** Water: synthesis (direction 0) releases energy, analysis (1) needs the same amount. */
export const WATER_ENERGY = 50;

export function reversibleProgress(direction: number, current: number, progress: number): number {
	return direction === 1 && current === 0 ? 0 : progress;
}

// ─── 4.1 Aufbau der Materie ─────────────────────────────────────────────────

export interface Element {
	symbol: string;
	name: string;
	z: number;
	group: "Alkalimetall" | "Halogen" | "Edelgas" | "Erdalkalimetall" | "Nichtmetall";
}

export const ELEMENTS: Element[] = [
	{ symbol: "Mg", name: "Magnesium", z: 12, group: "Erdalkalimetall" },
	{ symbol: "Li", name: "Lithium", z: 3, group: "Alkalimetall" },
	{ symbol: "Na", name: "Natrium", z: 11, group: "Alkalimetall" },
	{ symbol: "K", name: "Kalium", z: 19, group: "Alkalimetall" },
	{ symbol: "F", name: "Fluor", z: 9, group: "Halogen" },
	{ symbol: "Cl", name: "Chlor", z: 17, group: "Halogen" },
	{ symbol: "O", name: "Sauerstoff", z: 8, group: "Nichtmetall" },
	{ symbol: "Ne", name: "Neon", z: 10, group: "Edelgas" },
	{ symbol: "Ar", name: "Argon", z: 18, group: "Edelgas" },
];

/** Electrons per shell for the first 20 elements (2, 8, 8, 2). */
export function shellsOf(electrons: number): number[] {
	const caps = [2, 8, 8, 2];
	const out: number[] = [];
	let left = electrons;
	for (const cap of caps) {
		if (left <= 0) break;
		out.push(Math.min(cap, left));
		left -= cap;
	}
	return out;
}

export function outerElectrons(electrons: number): number {
	const s = shellsOf(electrons);
	return s.length ? s[s.length - 1] : 0;
}

/** A noble-gas configuration: the outer shell is full (2 in the first shell, otherwise 8). */
export function hasNobleGasShell(electrons: number): boolean {
	const s = shellsOf(electrons);
	if (s.length === 0) return false;
	const last = s[s.length - 1];
	return s.length === 1 ? last === 2 : last === 8;
}

/** How many electrons an atom gives (+) or takes (−) to reach the next noble-gas shell. */
export function octetStep(z: number): number {
	const outer = outerElectrons(z);
	if (hasNobleGasShell(z)) return 0;
	return outer <= 3 ? outer : outer - 8;
}

export function chargeText(charge: number): string {
	if (charge === 0) return "neutral";
	const n = Math.abs(charge);
	return (n === 1 ? "" : String(n)) + (charge > 0 ? "+" : "−");
}

/** Charge after `change` electrons (negative: given away). */
export function particle(z: number, change: number): { electrons: number; charge: number; kind: string } {
	const electrons = z + change;
	const charge = -change;
	return { electrons, charge, kind: charge === 0 ? "Atom" : charge > 0 ? "Kation (positiv geladenes Ion)" : "Anion (negativ geladenes Ion)" };
}

export const SALT_NAMES: Record<string, string> = {
	"Li-F": "Lithiumfluorid",
	"Li-Cl": "Lithiumchlorid",
	"Na-F": "Natriumfluorid",
	"Na-Cl": "Natriumchlorid (Kochsalz)",
	"K-F": "Kaliumfluorid",
	"K-Cl": "Kaliumchlorid",
};

/** Atom balance of a M + X₂ → MX equation with coefficients a, b, c. */
export function ionicBalance(a: number, b: number, c: number): { metalLeft: number; metalRight: number; halLeft: number; halRight: number; balanced: boolean } {
	const r = { metalLeft: a, metalRight: c, halLeft: 2 * b, halRight: c };
	return { ...r, balanced: r.metalLeft === r.metalRight && r.halLeft === r.halRight };
}

// ─── 4.2 Chemische Reaktionen ───────────────────────────────────────────────

export const SIGN_EXPERIMENTS = [
	{ name: "Versuch wählen", sign: "", reaction: false, note: "Wähle einen Versuch aus der Liste." },
	{ name: "Brausetablette in Wasser", sign: "Gasentwicklung", reaction: true, note: "Es sprudelt: Ein neuer Stoff, das Gas Kohlenstoffdioxid, entsteht." },
	{ name: "Eisenwolle wird angezündet", sign: "Wärme- und Lichtentwicklung, Farbänderung", reaction: true, note: "Die silbrige Eisenwolle glüht und wird zu dunklem Eisenoxid." },
	{ name: "Kochsalzlösung + Silbernitratlösung", sign: "Niederschlag", reaction: true, note: "Zwei klare Lösungen ergeben einen weißen, festen Stoff." },
	{ name: "Kupferblech in der Brennerflamme", sign: "Farbänderung", reaction: true, note: "Das rötliche Kupfer überzieht sich mit schwarzem Kupferoxid." },
	{ name: "Eis schmilzt", sign: "nur Zustandsänderung", reaction: false, note: "Es bleibt Wasser; nur der Aggregatzustand ändert sich." },
	{ name: "Zucker löst sich in Tee", sign: "nur Lösen", reaction: false, note: "Der Zucker ist noch da: Der Tee schmeckt süß, beim Eindampfen bleibt Zucker zurück." },
] as const;

export interface DaltonReaction {
	name: string;
	before: string[][];
	after: string[][];
}

export const DALTON_REACTIONS: DaltonReaction[] = [
	{ name: "Kohlenstoff + Sauerstoff → Kohlenstoffdioxid", before: [["C"], ["O", "O"]], after: [["O", "C", "O"]] },
	{ name: "Eisen + Schwefel → Eisensulfid", before: [["Fe"], ["S"]], after: [["Fe", "S"]] },
	{ name: "Wasserstoff + Sauerstoff → Wasser", before: [["H", "H"], ["H", "H"], ["O", "O"]], after: [["H", "O", "H"], ["H", "O", "H"]] },
];

export function atomCount(groups: string[][]): Record<string, number> {
	const count: Record<string, number> = {};
	for (const g of groups) for (const a of g) count[a] = (count[a] ?? 0) + 1;
	return count;
}

/** Fizzing tablet: 100 g water + 4 g tablet, 1 g carbon dioxide at the end (model). */
export function balanceReading(closed: number, progress: number): number {
	const gas = (progress / 100) * 1;
	return closed ? 104 : 104 - gas;
}

// ─── 4.3 Säuren und Basen ───────────────────────────────────────────────────

export const GHS = [
	{ code: "GHS01", name: "Explodierende Bombe", meaning: "explosiv", example: "Feuerwerkskörper", measure: "Nicht erhitzen, nicht reiben, Abstand halten." },
	{ code: "GHS02", name: "Flamme", meaning: "entzündbar", example: "Spiritus, Benzin", measure: "Von Flammen und Funken fernhalten." },
	{ code: "GHS03", name: "Flamme über einem Kreis", meaning: "brandfördernd (oxidierend)", example: "Wasserstoffperoxid", measure: "Nicht mit brennbaren Stoffen zusammenbringen." },
	{ code: "GHS04", name: "Gasflasche", meaning: "Gas unter Druck", example: "Gaskartusche", measure: "Vor Hitze schützen, nicht beschädigen." },
	{ code: "GHS05", name: "Ätzwirkung", meaning: "ätzend", example: "Rohrreiniger, Salzsäure", measure: "Schutzbrille und Handschuhe; bei Haut- oder Augenkontakt lange mit Wasser spülen." },
	{ code: "GHS06", name: "Totenkopf", meaning: "giftig", example: "Methanol", measure: "Nicht einatmen, nicht verschlucken, Hautkontakt vermeiden." },
	{ code: "GHS07", name: "Ausrufezeichen", meaning: "gesundheitsschädlich, reizend", example: "manche Reinigungsmittel", measure: "Haut und Augen schützen, Raum lüften." },
	{ code: "GHS08", name: "Gesundheitsgefahr", meaning: "schwere Gesundheitsschäden möglich", example: "Lampenöl", measure: "Nicht verschlucken oder einatmen; streng nach Anweisung verwenden." },
	{ code: "GHS09", name: "Umwelt", meaning: "umweltgefährlich", example: "Kupfersulfat", measure: "Nie in den Ausguss: als Sonderabfall entsorgen." },
] as const;

export const SOLUTIONS = [
	{ name: "Zitronensaft", ph: 2 },
	{ name: "Cola", ph: 2.5 },
	{ name: "Essig", ph: 3 },
	{ name: "destilliertes Wasser", ph: 7 },
	{ name: "Natronlösung (Backpulver)", ph: 8 },
	{ name: "Seifenlösung", ph: 10 },
	{ name: "Rohrreiniger-Lösung", ph: 13 },
] as const;

export function phWord(ph: number): string {
	if (ph < 7) return ph <= 3 ? "stark sauer" : "sauer";
	if (ph === 7) return "neutral";
	return ph >= 11 ? "stark basisch" : "basisch";
}

/** Colour of universal indicator (0) or red-cabbage juice (1) at a pH value. */
export function indicatorColour(indicator: number, ph: number): { name: string; hex: string } {
	if (indicator === 0) {
		if (ph <= 3) return { name: "rot", hex: "#e11d48" };
		if (ph < 6) return { name: "orange", hex: "#f97316" };
		if (ph < 7) return { name: "gelb", hex: "#eab308" };
		if (ph === 7) return { name: "grün", hex: "#16a34a" };
		if (ph < 11) return { name: "blau", hex: "#2563eb" };
		return { name: "violett", hex: "#7c3aed" };
	}
	if (ph < 4) return { name: "rot", hex: "#e11d48" };
	if (ph < 7) return { name: "rosa", hex: "#db2777" };
	if (ph === 7) return { name: "violett", hex: "#7c3aed" };
	if (ph < 10) return { name: "blau", hex: "#2563eb" };
	if (ph < 12) return { name: "grün", hex: "#16a34a" };
	return { name: "gelb", hex: "#eab308" };
}

export const OXIDES = [
	{ name: "Schwefeldioxid", product: "schweflige Säure", formula: "SO₂ + H₂O → H₂SO₃", kind: "sauer" },
	{ name: "Kohlenstoffdioxid", product: "Kohlensäure", formula: "CO₂ + H₂O → H₂CO₃", kind: "sauer" },
	{ name: "Magnesiumoxid", product: "Magnesiumhydroxid-Lösung (Magnesiumlauge)", formula: "MgO + H₂O → Mg(OH)₂", kind: "basisch" },
] as const;

export const PROTON_CASES = [
	{ name: "Chlorwasserstoff löst sich in Wasser", before: "HCl + H₂O", after: "H₃O⁺ + Cl⁻", donor: "Chlorwasserstoff (HCl)", acceptor: "Wasser (H₂O)" },
	{ name: "Ammoniak löst sich in Wasser", before: "NH₃ + H₂O", after: "NH₄⁺ + OH⁻", donor: "Wasser (H₂O)", acceptor: "Ammoniak (NH₃)" },
	{ name: "Hydroxid-Ion trifft Oxonium-Ion", before: "H₃O⁺ + OH⁻", after: "H₂O + H₂O", donor: "Oxonium-Ion (H₃O⁺)", acceptor: "Hydroxid-Ion (OH⁻)" },
] as const;

export const HOUSEHOLD = [
	{ name: "Produkt wählen", kind: "", acts: "", risk: "", protect: "" },
	{ name: "Entkalker (Zitronensäure)", kind: "sauer", acts: "löst Kalk in Wasserkocher und Dusche", risk: "reizt Augen und Haut", protect: "Handschuhe, gut lüften" },
	{ name: "Essigessenz", kind: "sauer", acts: "konserviert Gurken, löst Kalk", risk: "unverdünnt ätzend", protect: "nur verdünnt verwenden, Kinder fernhalten" },
	{ name: "Rohrreiniger (Natriumhydroxid)", kind: "basisch", acts: "löst Haare und Fett im Abfluss", risk: "stark ätzend, besonders für die Augen", protect: "Schutzbrille, Handschuhe, nie mit anderen Reinigern mischen" },
	{ name: "Chlorreiniger", kind: "basisch", acts: "bleicht und entkeimt", risk: "mit sauren Reinigern entsteht giftiges Chlorgas", protect: "nie mit Essig- oder Kalkreinigern mischen" },
	{ name: "Cola (Phosphorsäure)", kind: "sauer", acts: "Säure als Geschmacksverstärker", risk: "greift den Zahnschmelz an", protect: "selten trinken, nicht direkt danach Zähne putzen" },
] as const;

// ─── 4.4 Salze ──────────────────────────────────────────────────────────────

/** pH while sodium hydroxide solution (ml) drips into 10 ml hydrochloric acid of the same concentration (0,1 mol/l). */
export function titrationPh(ml: number): number {
	const c = 0.1;
	if (Math.abs(ml - 10) < 1e-9) return 7;
	if (ml < 10) return -Math.log10((c * (10 - ml)) / (10 + ml));
	return 14 + Math.log10((c * (ml - 10)) / (10 + ml));
}

export const SALT_METHODS = ["Säure + Lauge (Neutralisation)", "Metall + Säure", "Metalloxid + Säure"] as const;
export const SALT_ACIDS = ["Salzsäure", "Schwefelsäure"] as const;

export function saltReaction(method: number, acid: number): { words: string; formula: string; salt: string; side: string } {
	const table = [
		[
			{ words: "Salzsäure + Natronlauge → Natriumchlorid + Wasser", formula: "HCl + NaOH → NaCl + H₂O", salt: "Natriumchlorid", side: "Wasser" },
			{ words: "Schwefelsäure + Natronlauge → Natriumsulfat + Wasser", formula: "H₂SO₄ + 2 NaOH → Na₂SO₄ + 2 H₂O", salt: "Natriumsulfat", side: "Wasser" },
		],
		[
			{ words: "Magnesium + Salzsäure → Magnesiumchlorid + Wasserstoff", formula: "Mg + 2 HCl → MgCl₂ + H₂", salt: "Magnesiumchlorid", side: "Wasserstoff" },
			{ words: "Magnesium + Schwefelsäure → Magnesiumsulfat + Wasserstoff", formula: "Mg + H₂SO₄ → MgSO₄ + H₂", salt: "Magnesiumsulfat", side: "Wasserstoff" },
		],
		[
			{ words: "Magnesiumoxid + Salzsäure → Magnesiumchlorid + Wasser", formula: "MgO + 2 HCl → MgCl₂ + H₂O", salt: "Magnesiumchlorid", side: "Wasser" },
			{ words: "Magnesiumoxid + Schwefelsäure → Magnesiumsulfat + Wasser", formula: "MgO + H₂SO₄ → MgSO₄ + H₂O", salt: "Magnesiumsulfat", side: "Wasser" },
		],
	];
	return table[method][acid];
}

export const FLAME_SALTS = [
	{ name: "Probe wählen", metal: "", colour: "kaum sichtbar (blau)", hex: "#93c5fd", use: "" },
	{ name: "Natriumchlorid", metal: "Natrium", colour: "gelb", hex: "#facc15", use: "gelbes Licht in Straßenlampen und Feuerwerk" },
	{ name: "Kaliumchlorid", metal: "Kalium", colour: "violett", hex: "#a78bfa", use: "violettes Feuerwerk" },
	{ name: "Lithiumchlorid", metal: "Lithium", colour: "karminrot", hex: "#e11d48", use: "rotes Feuerwerk" },
	{ name: "Calciumchlorid", metal: "Calcium", colour: "ziegelrot", hex: "#ea580c", use: "orangerotes Feuerwerk" },
	{ name: "Strontiumchlorid", metal: "Strontium", colour: "rot", hex: "#dc2626", use: "leuchtend rote Silvesterraketen" },
	{ name: "Kupferchlorid", metal: "Kupfer", colour: "blaugrün", hex: "#14b8a6", use: "grünblaues Feuerwerk" },
] as const;

export const ION_SAMPLES = [
	{ name: "Kochsalzlösung", chloride: true, sulfate: false },
	{ name: "Natriumsulfatlösung", chloride: false, sulfate: true },
	{ name: "Magnesiumchloridlösung", chloride: true, sulfate: false },
	{ name: "destilliertes Wasser", chloride: false, sulfate: false },
] as const;

export const ION_REAGENTS = ["Silbernitratlösung (Chlorid-Nachweis)", "Bariumchloridlösung (Sulfat-Nachweis)"] as const;

export function precipitate(sample: number, reagent: number): boolean {
	const s = ION_SAMPLES[sample];
	return reagent === 0 ? s.chloride : s.sulfate;
}

export const SALT_USES = [
	{ name: "Verwendung wählen", property: "", note: "" },
	{ name: "Speisesalz", property: "löslich, salzig, konserviert", note: "Der Körper braucht Salz; zu viel davon kann auf Dauer den Blutdruck erhöhen." },
	{ name: "Streusalz", property: "senkt den Gefrierpunkt von Wasser", note: "Salzwasser schädigt Straßenbäume und Pflanzen und lässt Autos und Brücken rosten." },
	{ name: "Silvesterraketen", property: "Metallsalze färben die Flamme", note: "Feinstaub und Metallsalze belasten Luft und Böden." },
	{ name: "Düngesalz", property: "liefert Pflanzen Mineralstoffe", note: "Zu viel Dünger wird ins Grundwasser und in Gewässer gespült." },
] as const;

