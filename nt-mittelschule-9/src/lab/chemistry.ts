/**
 * Chemistry models for LB 1 and Lernbereich 2 (carbon chemistry). Numbers
 * are rounded textbook values or plain model values; the lessons say which.
 */

// ─── LB 1 Naturwissenschaftliches Arbeiten ──────────────────────────────────

export const ERRORS = ["keine Fehlerquelle", "Stopfen undicht", "Wasserbad zu kalt (20 °C statt 35 °C)"] as const;

/**
 * Gas from yeast in 20 minutes (model): 4 ml per gram of sugar at 35 °C.
 * A leaking stopper loses half the gas, a cold bath slows the yeast to a quarter.
 */
export function yeastGas(sugar: number, error: number): number {
	const factor = error === 1 ? 0.5 : error === 2 ? 0.25 : 1;
	return 4 * sugar * factor;
}

/** GHS hazard pictograms (CLP regulation). */
export const GHS = [
	{ code: "GHS01", name: "Explodierende Bombe", meaning: "explosiv", measure: "Nicht erhitzen, nicht reiben, Abstand halten." },
	{ code: "GHS02", name: "Flamme", meaning: "entzündbar", measure: "Von Flammen und Funken fernhalten." },
	{ code: "GHS03", name: "Flamme über einem Kreis", meaning: "brandfördernd (oxidierend)", measure: "Nicht mit brennbaren Stoffen zusammenbringen." },
	{ code: "GHS04", name: "Gasflasche", meaning: "Gas unter Druck", measure: "Vor Hitze schützen, nicht beschädigen." },
	{ code: "GHS05", name: "Ätzwirkung", meaning: "ätzend", measure: "Schutzbrille und Handschuhe; bei Kontakt lange mit Wasser spülen." },
	{ code: "GHS06", name: "Totenkopf", meaning: "giftig", measure: "Nicht einatmen, nicht verschlucken, Hautkontakt vermeiden." },
	{ code: "GHS07", name: "Ausrufezeichen", meaning: "gesundheitsschädlich, reizend", measure: "Haut und Augen schützen, Raum lüften." },
	{ code: "GHS08", name: "Gesundheitsgefahr", meaning: "schwere Gesundheitsschäden möglich", measure: "Nicht verschlucken oder einatmen; streng nach Anweisung verwenden." },
	{ code: "GHS09", name: "Umwelt", meaning: "umweltgefährlich", measure: "Nie in den Ausguss oder die Umwelt: als Sonderabfall entsorgen." },
] as const;

/** Substances of NT 9 with the pictograms of their usual labelling (indices into GHS). */
export const HAZARD_SUBSTANCES = [
	{ name: "Ethanol (Brennspiritus)", pictograms: [1, 6] },
	{ name: "Methanol", pictograms: [1, 5, 7] },
	{ name: "Benzin", pictograms: [1, 6, 7, 8] },
	{ name: "Gaskartusche mit Propan und Butan", pictograms: [1, 3] },
] as const;

// ─── 2.1 Organische Rohstoffe ───────────────────────────────────────────────

export const RAW_MATERIALS = [
	{ name: "Rohstoff wählen", fossil: false, origin: "", time: "", use: "", pro: "", con: "" },
	{ name: "Erdöl", fossil: true, origin: "aus abgestorbenem Plankton am Meeresgrund, unter Luftabschluss, Druck und Wärme", time: "Millionen Jahre", use: "Benzin, Diesel, Heizöl, Kunststoffe", pro: "viel Energie auf kleinem Raum, vielseitig", con: "begrenzt vorhanden; beim Verbrennen entsteht zusätzliches Kohlenstoffdioxid" },
	{ name: "Erdgas", fossil: true, origin: "wie Erdöl aus Plankton, oft in denselben Lagerstätten", time: "Millionen Jahre", use: "Heizen, Kochen, Strom, Rohstoff der Chemie", pro: "verbrennt sauberer als Kohle", con: "begrenzt; Methan ist selbst ein starkes Treibhausgas" },
	{ name: "Kohle", fossil: true, origin: "aus Pflanzen urzeitlicher Sumpfwälder, unter Luftabschluss und Druck", time: "Millionen Jahre", use: "Strom, Stahlherstellung", pro: "große Vorräte", con: "beim Verbrennen besonders viel Kohlenstoffdioxid; Tagebau zerstört Landschaft" },
	{ name: "Holz", fossil: false, origin: "Bäume bauen es durch Fotosynthese auf", time: "Jahrzehnte", use: "Bauholz, Möbel, Papier, Brennholz", pro: "wächst nach; nachhaltig, wenn nicht mehr geerntet wird als nachwächst", con: "braucht Fläche; Wälder wachsen langsam nach" },
	{ name: "Raps", fossil: false, origin: "Pflanze speichert Öl in ihren Samen", time: "ein Jahr", use: "Speiseöl, Biodiesel, Schmieröl", pro: "wächst jedes Jahr nach", con: "Anbaufläche fehlt für Nahrungsmittel; Dünger nötig" },
	{ name: "Kartoffelstärke", fossil: false, origin: "Pflanze speichert Stärke in der Knolle", time: "ein Jahr", use: "Stärkefolie, Verpackungschips, Kleister", pro: "nachwachsend, oft biologisch abbaubar", con: "Anbaufläche und Dünger nötig" },
] as const;

/**
 * Change of the carbon in the air per year (model units): fossil fuels add
 * carbon from the ground, plants and forests (100 % = today's area in the model)
 * take as much up as respiration and decay release.
 */
export function carbonChange(fossil: number, forest: number): number {
	return fossil + (100 - forest) / 10;
}

/** Fractional distillation of crude oil: rounded textbook boiling ranges in °C. */
export const FRACTIONS = [
	{ name: "Raffineriegas", from: -200, to: 30, use: "Flüssiggas für Campingkocher, Heizgas der Raffinerie", atoms: "1 bis 4" },
	{ name: "Benzin", from: 30, to: 180, use: "Treibstoff für Autos, Rohstoff für Kunststoffe", atoms: "5 bis 10" },
	{ name: "Petroleum (Kerosin)", from: 180, to: 250, use: "Treibstoff für Flugzeuge", atoms: "10 bis 16" },
	{ name: "Diesel und leichtes Heizöl", from: 250, to: 350, use: "Treibstoff für Lkw und Traktoren, Heizöl", atoms: "14 bis 20" },
	{ name: "Rückstand", from: 350, to: 2000, use: "schweres Heizöl, Schmieröl, Bitumen für den Straßenbau", atoms: "über 20" },
] as const;

/** The fraction that condenses on a floor of the column at this temperature. */
export function fractionAt(temperature: number): number {
	return FRACTIONS.findIndex((f) => temperature >= f.from && temperature < f.to);
}

// ─── 2.2 Kohlenwasserstoffe ─────────────────────────────────────────────────

export const SUBSTRATES = ["Gülle", "Maissilage", "Bioabfall"] as const;

/** Biogas per day in the model (m³ per tonne): no gas with air, best at 38 °C. */
export function biogasRate(substrate: number, temperature: number, air: number): number {
	if (air) return 0;
	const base = [20, 60, 40][substrate];
	const t = Math.max(0, 1 - ((temperature - 38) / 18) ** 2);
	return Math.round(base * t);
}

/** Burning methane: CH₄ + 2 O₂ → CO₂ + 2 H₂O, with whole molecules. */
export function methaneBurn(methane: number, oxygen: number): { burnt: number; co2: number; water: number; leftMethane: number; leftOxygen: number } {
	const burnt = Math.min(methane, Math.floor(oxygen / 2));
	return { burnt, co2: burnt, water: 2 * burnt, leftMethane: methane - burnt, leftOxygen: oxygen - 2 * burnt };
}

export const ALKANE_NAMES = ["Methan", "Ethan", "Propan", "Butan", "Pentan", "Hexan", "Heptan", "Octan", "Nonan", "Decan"] as const;
/** Boiling temperatures of the unbranched alkanes in °C (rounded). */
export const ALKANE_BOILING = [-162, -89, -42, -1, 36, 69, 98, 126, 151, 174] as const;
export const ALKANE_USES = [
	"Hauptbestandteil von Erdgas und Biogas",
	"Bestandteil von Erdgas",
	"Flüssiggas für Campingkocher und Heizungen",
	"Feuerzeuggas, Flüssiggas",
	"Bestandteil von Benzin",
	"Bestandteil von Benzin, Lösungsmittel",
	"Bestandteil von Benzin",
	"Bestandteil von Benzin",
	"Bestandteil von Kerosin und Diesel",
	"Bestandteil von Kerosin und Diesel",
] as const;

export function alkaneFormula(n: number): string {
	return "C" + sub(n) + "H" + sub(2 * n + 2);
}

export function alkeneFormula(n: number): string {
	return "C" + sub(n) + "H" + sub(2 * n);
}

/** Room temperature 20 °C: gas below, liquid above (up to C16). */
export function alkaneState(n: number): string {
	return ALKANE_BOILING[n - 1] < 20 ? "gasförmig" : "flüssig";
}

const SUBS = "₀₁₂₃₄₅₆₇₈₉";
/** Subscript digits; a 1 is not written in formulas. */
export function sub(n: number): string {
	if (n === 1) return "";
	return String(n)
		.split("")
		.map((d) => SUBS[Number(d)])
		.join("");
}

export const ISOMERS = [
	{ name: "Molekül wählen", formula: "", boiling: 0, branched: false, use: "", knock: "" },
	{ name: "Butan", formula: "C₄H₁₀", boiling: -1, branched: false, use: "Feuerzeuggas", knock: "" },
	{ name: "Isobutan (2‑Methylpropan)", formula: "C₄H₁₀", boiling: -12, branched: true, use: "Kältemittel in Kühlschränken, Treibgas", knock: "" },
	{ name: "Pentan", formula: "C₅H₁₂", boiling: 36, branched: false, use: "Lösungsmittel, Treibmittel für Schaumstoffe", knock: "" },
	{ name: "Neopentan (2,2‑Dimethylpropan)", formula: "C₅H₁₂", boiling: 10, branched: true, use: "in kleinen Mengen in Flüssiggas", knock: "" },
	{ name: "Octan", formula: "C₈H₁₈", boiling: 126, branched: false, use: "Bestandteil von Benzin", knock: "klopft leicht" },
	{ name: "Isooctan (2,2,4‑Trimethylpentan)", formula: "C₈H₁₈", boiling: 99, branched: true, use: "klopffester Benzinbestandteil, Bezugsstoff mit Oktanzahl 100", knock: "sehr klopffest" },
] as const;

export const ALKENE_NAMES = ["Ethen", "Propen", "Buten", "Penten", "Hexen"] as const;

// ─── 2.3 Kunststoffe ────────────────────────────────────────────────────────

export const PLASTIC_GROUPS = ["Thermoplast", "Duroplast", "Elastomer"] as const;

export const PLASTICS = [
	{ name: "Kunststoff wählen", group: -1 },
	{ name: "Plastiktüte (Polyethylen)", group: 0 },
	{ name: "Joghurtbecher (Polystyrol)", group: 0 },
	{ name: "Steckdose (Duroplast)", group: 1 },
	{ name: "Fahrradschlauch (Gummi)", group: 2 },
] as const;

/** State of a plastic group when heated (model values in °C). */
export function plasticState(group: number, temperature: number): string {
	if (group < 0) return "–";
	if (group === 0) return temperature >= 280 ? "zersetzt sich" : temperature >= 160 ? "geschmolzen, zähflüssig" : temperature >= 100 ? "weich und verformbar" : "fest";
	if (group === 1) return temperature >= 260 ? "zersetzt sich, verkohlt" : "bleibt hart";
	return temperature >= 240 ? "zersetzt sich" : "bleibt gummielastisch";
}

export const PROCESSES = [
	{ name: "Verfahren wählen", product: "" },
	{ name: "Spritzgießen", product: "Eimer, Flaschenkästen, Spielzeug" },
	{ name: "Folienblasen", product: "Tüten, Folien" },
	{ name: "Blasformen", product: "Flaschen, Kanister" },
] as const;

export const ITEMS = [
	{ name: "Gegenstand wählen", plastic: "" },
	{ name: "PET-Pfandflasche", plastic: "sortenreiner Thermoplast (PET)" },
	{ name: "Joghurtbecher mit Alu-Deckel und Papierbanderole", plastic: "Thermoplast mit anderen Stoffen verbunden" },
	{ name: "Steckdose aus Duroplast", plastic: "Duroplast" },
] as const;

export const DISPOSALS = ["Weg wählen", "Pfandautomat", "Gelber Sack oder Wertstofftonne", "Restmüll", "achtlos in die Natur"] as const;

/** What happens to an item on a disposal route. */
export function recyclingRoute(item: number, disposal: number): { kind: string; note: string; good: boolean } {
	if (!item || !disposal) return { kind: "–", note: "Wähle Gegenstand und Weg.", good: false };
	if (disposal === 4) return { kind: "kein Recycling", note: "Kunststoff zerfällt über Jahrzehnte zu Mikroplastik und belastet Tiere und Böden.", good: false };
	if (disposal === 3) return { kind: "Energierecycling", note: "In der Müllverbrennung liefert der Kunststoff Wärme und Strom; der Stoff selbst ist verloren.", good: false };
	if (item === 3) return { kind: "Energierecycling", note: "Duroplaste lassen sich nicht schmelzen und neu formen; sie werden meist verbrannt.", good: false };
	if (disposal === 1) {
		if (item === 1) return { kind: "Werkstoffrecycling", note: "Sortenreine Flaschen werden gereinigt, zerkleinert, geschmolzen und zu neuen Flaschen.", good: true };
		return { kind: "falscher Weg", note: "Der Pfandautomat nimmt nur Pfandflaschen und -dosen an.", good: false };
	}
	if (item === 1) return { kind: "Werkstoffrecycling, aber Pfand verschenkt", note: "Die Flasche wird sortiert und recycelt; zurückgeben wäre besser.", good: true };
	return { kind: "teils Werkstoff-, teils Energierecycling", note: "Verbundene Stoffe lassen sich schwer trennen; Deckel und Banderole vor dem Wegwerfen abtrennen hilft.", good: true };
}

// ─── 2.4 Alkohole und Kohlenhydrate ─────────────────────────────────────────

/** Alcohol content in % vol after some days of fermentation (model): yeast works best at 30 °C, dies above 40 °C and from about 14 % vol. */
export function fermentAlcohol(days: number, temperature: number): number {
	if (temperature > 40) return 0;
	const rate = Math.max(0, 1 - ((temperature - 30) / 20) ** 2);
	return Math.min(14, 1.5 * rate * days);
}

/** What evaporates in a distillation of wine at a temperature (°C). */
export function distillate(temperature: number): string {
	if (temperature < 78) return "noch nichts";
	if (temperature < 100) return "vor allem Ethanol (siedet bei 78 °C)";
	return "Ethanol und Wasser (Wasser siedet bei 100 °C)";
}

export const DRINKS = [
	{ name: "Bier (0,5 l, 5 %)", ml: 500, vol: 5 },
	{ name: "Wein (0,2 l, 12 %)", ml: 200, vol: 12 },
	{ name: "Schnaps (2 cl, 40 %)", ml: 20, vol: 40 },
	{ name: "Mischgetränk (0,33 l, 5 %)", ml: 330, vol: 5 },
] as const;

/** Grams of alcohol in drinks: volume · share · 0,8 g per ml. */
export function alcoholGrams(drink: number, count: number): number {
	const d = DRINKS[drink];
	return count * d.ml * (d.vol / 100) * 0.8;
}

/**
 * Blood alcohol in ‰ by the Widmark model: grams / (body mass · r), minus 0,1 ‰
 * per hour; r = 0,7 or 0,6. Real values vary from person to person.
 */
export function bloodAlcohol(grams: number, mass: number, r: number, hours: number): number {
	return Math.max(0, grams / (mass * r) - 0.1 * hours);
}

export function alcoholEffect(promille: number): string {
	if (promille <= 0) return "kein Alkohol mehr im Blut";
	if (promille < 0.3) return "erste Wirkung: Aufmerksamkeit und Reaktion lassen nach";
	if (promille < 0.8) return "enthemmt, Selbstüberschätzung, Reaktion deutlich langsamer";
	if (promille < 2) return "Rausch: Gleichgewicht und Sprache gestört";
	return "Vergiftungsgefahr: Bewusstlosigkeit möglich, Notruf 112";
}

export const ALKANOL_NAMES = ["Methanol", "Ethanol", "Propanol", "Butanol", "Pentanol", "Hexanol"] as const;
/** Boiling temperatures of the unbranched alkanols (end group) in °C, rounded. */
export const ALKANOL_BOILING = [65, 78, 97, 118, 138, 157] as const;

export function alkanolFormula(n: number): string {
	return "C" + sub(n) + "H" + sub(2 * n + 1) + "OH";
}

export function alkanolWater(n: number): string {
	return n <= 3 ? "in jedem Verhältnis mit Wasser mischbar" : n === 4 ? "nur begrenzt mit Wasser mischbar" : "kaum mit Wasser mischbar";
}

export const SAMPLES = [
	{ name: "Probe wählen", units: "", kind: "", starch: false, glucose: false },
	{ name: "Traubenzucker (Glucose)", units: "ein Baustein", kind: "Einfachzucker", starch: false, glucose: true },
	{ name: "Haushaltszucker (Saccharose)", units: "Glucose und Fructose verbunden", kind: "Zweifachzucker", starch: false, glucose: false },
	{ name: "Kartoffelstärke", units: "Hunderte bis Tausende Glucose-Bausteine", kind: "Vielfachzucker", starch: true, glucose: false },
	{ name: "Apfelsaft", units: "Glucose, Fructose und Saccharose", kind: "Gemisch von Zuckern", starch: false, glucose: true },
] as const;

export const TESTS = ["Iod-Kaliumiodid-Lösung (Stärkenachweis)", "Glucose-Teststreifen"] as const;

export function testResult(sample: number, test: number): { positive: boolean; text: string } {
	const s = SAMPLES[sample];
	if (!sample) return { positive: false, text: "–" };
	if (test === 0) return s.starch ? { positive: true, text: "blauschwarz: Stärke nachgewiesen" } : { positive: false, text: "bleibt gelbbraun: keine Stärke" };
	return s.glucose ? { positive: true, text: "Teststreifen verfärbt sich: Glucose nachgewiesen" } : { positive: false, text: "keine Farbänderung: keine freie Glucose" };
}

export const FOODS = ["Traubenzucker", "Weißbrot", "Vollkornbrot"] as const;

/**
 * Blood sugar in mg/dl after eating (model): sugar enters the blood quickly,
 * starch from whole grain slowly. The values are rounded model values.
 */
export function bloodSugar(food: number, minutes: number): number {
	const [peak, at, width, dip] = [
		[60, 30, 22, 14],
		[40, 45, 30, 6],
		[22, 70, 55, 0],
	][food];
	const rise = peak * Math.exp(-(((minutes - at) / width) ** 2));
	const fall = dip * Math.exp(-(((minutes - 130) / 30) ** 2));
	return Math.round(90 + rise - fall);
}
