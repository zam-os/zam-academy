/**
 * Models of Lernbereich 3 (Mensch und Gesundheit): brain areas, synapse,
 * a Parkinson model, hormone glands, the blood sugar control loop, stress,
 * fossils, natural selection, human evolution, meiosis, DNA and protein
 * synthesis, cloning and gene pharming. All numbers are rounded school
 * values or plain model values; the lessons say which.
 */

// ─── 3.1 Das Gehirn ─────────────────────────────────────────────────────────

export interface BrainPart {
	name: string;
	/** What the area does, as a learner should say it. */
	role: string;
}

/** Index 0 is the placeholder of the select. */
export const BRAIN_PARTS: BrainPart[] = [
	{ name: "Bereich wählen", role: "Wähle einen Bereich des Gehirns." },
	{ name: "Großhirn", role: "Denken, Lernen, Sprache, bewusste Wahrnehmung und willkürliche Bewegungen" },
	{ name: "Zwischenhirn", role: "Thalamus filtert Sinneseindrücke; Hypothalamus regelt Körpertemperatur, Hunger, Durst und Hormone" },
	{ name: "Mittelhirn", role: "Schaltstelle für Seh- und Hörreflexe, z. B. die Pupillenweite" },
	{ name: "Kleinhirn", role: "Gleichgewicht, Körperhaltung und fein abgestimmte, geübte Bewegungen" },
	{ name: "Nachhirn", role: "lebenswichtige Reflexe: Atmung, Herzschlag, Husten, Schlucken" },
	{ name: "limbisches System", role: "Gefühle, Antrieb und das Speichern von Erlebnissen im Gedächtnis" },
];

export interface BrainTask {
	name: string;
	part: number;
}

/** Index 0 is the placeholder of the select. */
export const BRAIN_TASKS: BrainTask[] = [
	{ name: "Situation wählen", part: 0 },
	{ name: "Du löst eine Matheaufgabe.", part: 1 },
	{ name: "Du fährst freihändig Fahrrad.", part: 4 },
	{ name: "Du atmest im Schlaf weiter.", part: 5 },
	{ name: "Deine Körpertemperatur bleibt bei 37 °C.", part: 2 },
	{ name: "Im hellen Licht werden deine Pupillen eng.", part: 3 },
	{ name: "Ein Lied erinnert dich an einen schönen Tag.", part: 6 },
];

/** Substances that act on a synapse between nerve and muscle. */
export const SYNAPSE_SUBSTANCES = [
	"kein Gift",
	"Curare (Pfeilgift): besetzt die Rezeptoren",
	"Botulinumgift: hemmt die Ausschüttung",
	"E 605 (Insektengift): hemmt den Abbau",
] as const;

export interface SynapseState {
	/** Transmitter released into the cleft, 0 to 100 (model units). */
	released: number;
	/** Share of receptors the transmitter reaches, 0 to 100. */
	bound: number;
	muscle: string;
}

/** The synapse between nerve and muscle at `rate` signals per second (0 to 50). */
export function synapse(rate: number, substance: number): SynapseState {
	const released = substance === 2 ? 0 : Math.min(100, rate * 2);
	const bound = substance === 1 ? 0 : substance === 3 && rate > 0 ? 100 : released;
	let muscle = "entspannt: kein Signal";
	if (rate > 0) {
		if (substance === 1) muscle = "gelähmt: Signale kommen an, der Muskel reagiert nicht";
		else if (substance === 2) muscle = "gelähmt: kein Botenstoff wird ausgeschüttet";
		else if (substance === 3) muscle = "Dauerkrampf: der Botenstoff wird nicht abgebaut";
		else muscle = "zieht sich bei jedem Signal zusammen";
	}
	return { released, bound, muscle };
}

/** Time in ms an impulse needs for `metres` at `speed` m/s. */
export function conductionTime(metres: number, speed: number): number {
	return (metres / speed) * 1000;
}

/**
 * Parkinson model: dopamine (in % of a healthy brain) from the remaining
 * nerve cells of the black substance; L‑Dopa lets the remaining cells make
 * 2,5 times as much. Below 30 % the typical symptoms appear.
 */
export function dopamine(loss: number, lDopa: boolean): number {
	const remaining = 100 - loss;
	return Math.min(100, lDopa ? remaining * 2.5 : remaining);
}

export const SYMPTOM_LIMIT = 30;

export function hasSymptoms(loss: number, lDopa: boolean): boolean {
	return dopamine(loss, lDopa) < SYMPTOM_LIMIT;
}

// ─── 3.2 Hormone ────────────────────────────────────────────────────────────

export interface Gland {
	name: string;
	hormone: string;
	area: string;
	effect: string;
}

/** Index 0 is the placeholder of the select. */
export const GLANDS: Gland[] = [
	{ name: "Drüse wählen", hormone: "–", area: "–", effect: "Wähle eine Hormondrüse." },
	{ name: "Hirnanhangsdrüse (Hypophyse)", hormone: "Wachstumshormon", area: "Wachstum und Entwicklung", effect: "Knochen und Muskeln wachsen; die Hypophyse steuert auch andere Hormondrüsen." },
	{ name: "Schilddrüse", hormone: "Thyroxin", area: "Stoffwechsel", effect: "Die Zellen setzen mehr Energie um; der Grundumsatz steigt." },
	{ name: "Bauchspeicheldrüse", hormone: "Insulin", area: "Stoffwechsel", effect: "Leber- und Muskelzellen nehmen Traubenzucker auf; der Blutzucker sinkt." },
	{ name: "Nebennieren", hormone: "Adrenalin", area: "Stoffwechsel", effect: "Herz schlägt schneller, Atmung und Blutzucker steigen: Energie für eine Stressreaktion." },
	{ name: "Magen- und Darmwand", hormone: "Gastrin", area: "Verdauung", effect: "Der Magen bildet mehr Magensaft und bewegt den Speisebrei." },
	{ name: "Eierstöcke und Hoden", hormone: "Östrogen und Testosteron", area: "Wachstum und Entwicklung", effect: "Geschlechtsmerkmale entwickeln sich in der Pubertät; Östrogen steuert den Zyklus mit." },
];

export const RECEPTOR_OPTIONS = ["Zielzelle mit passendem Rezeptor", "Zelle ohne passenden Rezeptor"] as const;

export const MEALS = ["nichts essen", "Müsli mit Vollkorn", "Limonade (viel Zucker)"] as const;
export const PERSONS = ["gesunder Mensch", "Typ‑1‑Diabetes, ohne Insulin"] as const;

/** Peak above the fasting value (mg/dl) and time to the peak (min) of a meal. */
const MEAL_CURVES: Array<{ rise: number; peak: number }> = [
	{ rise: 0, peak: 30 },
	{ rise: 40, peak: 60 },
	{ rise: 65, peak: 30 },
];

/**
 * Blood sugar in mg/dl `t` minutes after a meal (model). A healthy body
 * releases insulin and brings the value back to the fasting value of
 * 85 mg/dl; without insulin it starts higher and keeps rising.
 */
export function bloodSugar(person: number, meal: number, t: number): number {
	const { rise, peak } = MEAL_CURVES[meal];
	if (person === 0) return 85 + rise * (t / peak) * Math.exp(1 - t / peak);
	return 130 + 2 * rise * (1 - Math.exp(-t / peak));
}

/** Insulin release in % of the maximum: only a healthy pancreas answers a high value. */
export function insulinRelease(person: number, sugar: number): number {
	return person === 0 ? Math.max(0, Math.min(100, (sugar - 85) * 1.5)) : 0;
}

export function sugarState(sugar: number): string {
	if (sugar > 180) return "stark erhöht";
	if (sugar > 140) return "erhöht";
	if (sugar < 100) return "im Normalbereich (nüchtern)";
	return "nach dem Essen normal";
}

export const STRESS_PHASES = [
	"Phase wählen",
	"Alarm: in Sekunden",
	"Widerstand: Minuten bis Stunden",
	"Dauerstress: Wochen",
] as const;

/**
 * Strain under weeks of stress in % (model): sport and breaks lower it by
 * 25 points each, every hour of sleep above 6 h by 10 points; less sleep
 * raises it.
 */
export function stressLoad(sport: boolean, breaks: boolean, sleep: number): number {
	const load = 100 - (sport ? 25 : 0) - (breaks ? 25 : 0) - 10 * (sleep - 6);
	return Math.max(0, Math.min(100, load));
}

export function stressConsequence(load: number): string {
	if (load >= 70) return "hoch: Gefahr von Schlafstörungen, Bluthochdruck und Herz‑Kreislauf‑Beschwerden";
	if (load >= 40) return "mittel: der Körper erholt sich nur teilweise";
	return "gering: Cortisol sinkt, der Körper erholt sich";
}

// ─── 3.3 Vererbung, Evolution ───────────────────────────────────────────────

export const ERAS = [
	{ name: "Erdzeitalter wählen", span: "" },
	{ name: "Erdaltertum", span: "vor 541 bis 252 Mio. Jahren" },
	{ name: "Erdmittelalter", span: "vor 252 bis 66 Mio. Jahren" },
	{ name: "Erdneuzeit", span: "seit 66 Mio. Jahren" },
] as const;

export interface Fossil {
	name: string;
	era: number;
	kind: string;
	note: string;
}

/** Index 0 is the placeholder of the select. */
export const FOSSILS: Fossil[] = [
	{ name: "Fossil wählen", era: 0, kind: "", note: "" },
	{ name: "Trilobit", era: 1, kind: "Leitfossil", note: "Gliederfüßer im Meer; starb am Ende des Erdaltertums aus." },
	{ name: "Ammonit", era: 2, kind: "Leitfossil", note: "Kopffüßer mit Spiralgehäuse; viele kurzlebige Arten machen ihn zum Leitfossil des Erdmittelalters." },
	{ name: "Archaeopteryx", era: 2, kind: "Übergangsform", note: "vor etwa 150 Mio. Jahren: Federn und Flügel wie ein Vogel, Zähne, Krallen und Schwanzwirbel wie ein Reptil." },
	{ name: "Quastenflosser", era: 1, kind: "Übergangsform", note: "Fisch mit kräftigen, knochigen Flossen; ähnelt den Vorfahren der ersten Landwirbeltiere." },
	{ name: "Mammut", era: 3, kind: "Fossil der Eiszeit", note: "lebte bis vor wenigen Tausend Jahren; Funde mit Fell im Dauerfrostboden." },
];

export const BARKS = ["helle Rinde (saubere Luft)", "dunkle Rinde (Ruß aus Fabriken)"] as const;
export const MUTATION_OPTIONS = ["ja: 5 % dunkle Falter", "nein: keine dunkle Form"] as const;

/**
 * Share of dark peppered moths after `generations` (model): birds eat 30 %
 * of the moths that stand out on the bark, none of the camouflaged ones.
 */
export function darkShare(darkBark: boolean, mutation: boolean, generations: number): number {
	let p = mutation ? 0.05 : 0;
	const dark = darkBark ? 1 : 0.7;
	const light = darkBark ? 0.7 : 1;
	for (let g = 0; g < generations; g++) p = (p * dark) / (p * dark + (1 - p) * light);
	return p;
}

export interface Hominin {
	name: string;
	/** Million years ago, from and to. */
	from: number;
	to: number;
	brain: number;
	step: string;
}

export const HOMININS: Hominin[] = [
	{ name: "Sahelanthropus", from: 7.2, to: 6.8, brain: 370, step: "früher Vertreter nach der Trennung von der Linie der Schimpansen" },
	{ name: "Australopithecus („Lucy“)", from: 3.9, to: 2.9, brain: 450, step: "aufrechter Gang: Hände frei zum Tragen" },
	{ name: "Homo habilis", from: 2.4, to: 1.4, brain: 600, step: "einfache Steinwerkzeuge" },
	{ name: "Homo erectus", from: 1.9, to: 0.1, brain: 950, step: "Faustkeil, Feuer; verlässt Afrika vor etwa 1,8 Mio. Jahren" },
	{ name: "Neandertaler", from: 0.4, to: 0.04, brain: 1500, step: "an Kälte angepasst, Werkzeuge, Bestattungen" },
	{ name: "Homo sapiens", from: 0.3, to: 0, brain: 1350, step: "Sprache, Kunst; breitet sich ab etwa 70 000 Jahren über die Erde aus" },
];

/** The hominins alive `t` million years ago. */
export function aliveAt(t: number): Hominin[] {
	return HOMININS.filter((h) => t <= h.from + 1e-9 && t >= h.to - 1e-9);
}

/** Of Homo erectus outside Africa: from about 1,8 million years ago. */
export const OUT_OF_AFRICA = 1.8;

// ─── 3.4 Zellkern im Blickpunkt der Forschung ───────────────────────────────

export const MEIOSIS_STEPS = [
	"Ausgangszelle mit doppeltem Chromosomensatz",
	"Verdopplung: jedes Chromosom hat zwei Chromatiden",
	"1. Reifeteilung: die Partner jedes Paares trennen sich",
	"2. Reifeteilung: die Chromatiden trennen sich",
	"vier Zellen mit einfachem Chromosomensatz",
] as const;

/** Different germ cells from n chromosome pairs: 2^n. */
export function combinations(pairs: number): number {
	return 2 ** pairs;
}

export const TEMPLATE = "ATGCCGTA";
const PARTNER: Record<string, string> = { A: "T", T: "A", G: "C", C: "G" };

export function partner(base: string): string {
	return PARTNER[base];
}

export const ZOOM_LEVELS = ["Chromosom", "Doppelhelix", "Basenpaare"] as const;
export const COPY_MODES = ["Paarungsregel: A mit T, G mit C", "Kopierfehler an Stelle 3"] as const;

/** The new strand after `copied` bases; with `error`, position 3 gets T instead of C. */
export function copyStrand(copied: number, error: boolean): string {
	return TEMPLATE.slice(0, copied)
		.split("")
		.map((base, i) => (error && i === 2 ? "T" : partner(base)))
		.join("");
}

/** The genetic code for the codons the model uses. */
export const CODE: Record<string, string> = {
	AUG: "Met (Start)",
	UUU: "Phe",
	GGC: "Gly",
	AAA: "Lys",
	UGG: "Trp",
	GAA: "Glu",
	GUU: "Val",
	UAA: "Stopp",
};

/** Two genes as mRNA, 3 bases per codon. */
export const GENES = [
	{ name: "Gen A", mrna: "AUGUUUGGCUAA" },
	{ name: "Gen B", mrna: "AUGAAAUGGGAAUAA" },
] as const;

export const SYNTHESIS_STEPS = [
	"Gen auf der DNA im Zellkern",
	"Transkription: Abschrift als mRNA",
	"mRNA wandert zum Ribosom",
	"Translation: Aminosäurekette (Protein)",
] as const;

/** mRNA of a gene, with the base at position 4 swapped to G when `mutated`. */
export function mrnaOf(gene: number, mutated: boolean): string {
	const m = GENES[gene].mrna;
	return mutated ? m.slice(0, 3) + "G" + m.slice(4) : m;
}

/** The DNA base sequence the mRNA was copied from (coding strand: T for U). */
export function dnaOf(gene: number, mutated: boolean): string {
	return mrnaOf(gene, mutated).replace(/U/g, "T");
}

export function codons(mrna: string): string[] {
	return mrna.match(/.{3}/g) ?? [];
}

/** The amino acids up to the stop codon. */
export function translate(mrna: string): string[] {
	const out: string[] = [];
	for (const codon of codons(mrna)) {
		const amino = CODE[codon];
		if (!amino || amino === "Stopp") break;
		out.push(amino.replace(" (Start)", ""));
	}
	return out;
}

export const GENE_METHODS = ["Methode wählen", "Klonen: Schaf Dolly (1996)", "Gen Pharming: Ziege mit Medikament in der Milch"] as const;

export const CLONE_STEPS = [
	"Euterzelle eines weißen Schafs (Zellkernspenderin) und Eizelle eines Schafs mit schwarzem Kopf",
	"Der Zellkern der Eizelle wird entfernt.",
	"Der Zellkern der Euterzelle kommt in die entkernte Eizelle.",
	"Der Embryo wächst in einer Leihmutter heran.",
	"Geburt: Das Lamm hat dieselbe Erbinformation wie die Zellkernspenderin.",
] as const;

export const PHARMING_STEPS = [
	"Ein menschliches Gen für ein Medikament wird isoliert.",
	"Das Gen wird mit einem Schalter für die Milchdrüse in eine befruchtete Ziegen-Eizelle gespritzt.",
	"Der Embryo wächst in einer Leihmutter heran.",
	"Eine Ziege mit dem menschlichen Gen wird geboren.",
	"Die Ziege bildet das Medikament in ihrer Milch; es wird daraus gereinigt.",
] as const;

export const CLONE_GUESSES = ["Wem gleicht das Lamm?", "der Zellkernspenderin", "der Eizellspenderin", "der Leihmutter"] as const;
