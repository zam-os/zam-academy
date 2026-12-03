/**
 * Biology models for 3.1, 3.2 and 4.4. Numbers are simplified, rounded
 * school values; the lessons say so wherever a model is used.
 */

// ─── 3.1 Zellen ─────────────────────────────────────────────────────────────

export const CELL_TYPES = ["Pflanzenzelle", "Tierzelle"] as const;

export const CELL_PARTS: Array<{ name: string; has: [boolean, boolean]; job: string }> = [
	{ name: "Bestandteil wählen", has: [false, false], job: "–" },
	{ name: "Zellmembran", has: [true, true], job: "grenzt die Zelle ab und regelt, welche Stoffe hinein- und hinausgelangen" },
	{ name: "Zellplasma", has: [true, true], job: "füllt die Zelle; hier laufen viele Stoffwechselvorgänge ab" },
	{ name: "Zellkern", has: [true, true], job: "enthält das Erbgut und steuert die Zelle" },
	{ name: "Mitochondrien", has: [true, true], job: "Kraftwerke der Zelle: gewinnen Energie aus Zucker (Zellatmung)" },
	{ name: "Zellwand", has: [true, false], job: "gibt der Pflanzenzelle Form und Halt" },
	{ name: "Zellsaftraum (Vakuole)", has: [true, false], job: "speichert Wasser und Stoffe; sein Druck macht die Zelle prall" },
	{ name: "Blattgrünkörner (Chloroplasten)", has: [true, false], job: "betreiben Fotosynthese: aus Licht, Wasser und Kohlenstoffdioxid entstehen Zucker und Sauerstoff" },
];

export const ORGANELLES = ["Zellbestandteil wählen", "Blattgrünkorn (Chloroplast)", "Mitochondrium"] as const;

/** Photosynthesis needs light; cell respiration runs day and night. Rates 0 to 100 (model). */
export function organelleRate(organelle: number, light: number): number {
	if (organelle === 1) return light;
	if (organelle === 2) return 60;
	return 0;
}

export const MITOSIS_PHASES = [
	{ name: "Interphase", text: "Der Zellkern ist intakt, die Chromosomen liegen als lange, dünne Fäden vor. Jedes Chromosom wird verdoppelt: Am Ende der Interphase besteht es aus zwei gleichen Chromatiden." },
	{ name: "Prophase", text: "Die Chromosomen verdichten sich und werden sichtbar. Die Kernhülle löst sich auf, Spindelfasern bilden sich." },
	{ name: "Metaphase", text: "Die Chromosomen ordnen sich in der Mitte der Zelle (Äquatorialebene) an." },
	{ name: "Anaphase", text: "Die Spindelfasern ziehen die beiden Chromatiden jedes Chromosoms zu den entgegengesetzten Polen." },
	{ name: "Telophase", text: "An beiden Polen bilden sich neue Kernhüllen; die Zelle schnürt sich in der Mitte durch." },
	{ name: "zwei Tochterzellen", text: "Zwei Zellen mit genau demselben Erbgut wie die Mutterzelle." },
] as const;

/**
 * Chromosomes of the model cell (4) per cell and chromatids per chromosome in each phase.
 * Phase 0 shows the end of the interphase, after the DNA has been copied: two chromatids.
 */
export function mitosisCounts(phase: number): { cells: number; chromosomes: number; chromatids: number } {
	if (phase >= 5) return { cells: 2, chromosomes: 4, chromatids: 1 };
	if (phase === 4) return { cells: 1, chromosomes: 8, chromatids: 1 };
	if (phase === 3) return { cells: 1, chromosomes: 8, chromatids: 1 };
	return { cells: 1, chromosomes: 4, chromatids: 2 };
}

export const SPERM = ["Spermium wählen", "Spermium mit X-Chromosom", "Spermium mit Y-Chromosom"] as const;

export const ZOOM_LEVELS = [
	{ name: "Mensch", text: "Der Körper besteht aus Billionen Zellen." },
	{ name: "Zelle", text: "Fast jede Körperzelle enthält einen Zellkern mit dem vollständigen Erbgut." },
	{ name: "Zellkern", text: "Im Zellkern liegen 46 Chromosomen, 23 von der Mutter und 23 vom Vater." },
	{ name: "Chromosom", text: "Ein Chromosom ist ein stark aufgewickelter DNA-Faden." },
	{ name: "DNA", text: "Die DNA ist eine Doppelhelix, eine Strickleiter aus vier verschiedenen Bausteinen." },
	{ name: "Gen", text: "Ein Gen ist ein Abschnitt der DNA mit der Information für ein Merkmal, z. B. für einen Teil der Augenfarbe." },
] as const;

/** A building plan written as a sentence of three-letter words: a model of the order of the DNA bases. */
export const PLAN = "SIE SAH DEN WAL MIT DEM HUT";
export const PLAN_TEXT = "SIESAHDENWALMITDEMHUT";
export const MUTATION_TYPES = ["keine Veränderung", "Austausch eines Buchstabens", "Verlust eines Buchstabens", "Einfügen eines Buchstabens"] as const;

/** The plan read in groups of three letters after a change at word position (1 to 7). */
export function mutate(type: number, position: number): { words: string[]; changed: number } {
	const start = (position - 1) * 3;
	let t = PLAN_TEXT;
	if (type === 1) t = t.slice(0, start + 1) + (t[start + 1] === "X" ? "Y" : "X") + t.slice(start + 2);
	if (type === 2) t = t.slice(0, start + 1) + t.slice(start + 2) + "-";
	if (type === 3) t = t.slice(0, start + 1) + "X" + t.slice(start + 1, -1);
	const words: string[] = [];
	for (let i = 0; i < t.length; i += 3) words.push(t.slice(i, i + 3));
	const original: string[] = [];
	for (let i = 0; i < PLAN_TEXT.length; i += 3) original.push(PLAN_TEXT.slice(i, i + 3));
	return { words, changed: words.filter((w, i) => w !== original[i]).length };
}

export const DISEASE_CASES = ["Down-Syndrom (Trisomie 21)", "Bluterkrankheit"] as const;
export const EGG_21 = ["Eizelle mit einem Chromosom 21 (normal)", "Eizelle mit zwei Chromosomen 21 (Fehlverteilung)"] as const;
export const MOTHERS = ["Mutter gesund", "Mutter Überträgerin (ein X mit Bluter-Gen)"] as const;
export const CHILDREN = ["Sohn", "Tochter (Vater gesund)"] as const;

/** Chance in % that the child has haemophilia (father healthy). */
export function haemophiliaRisk(mother: number, child: number): number {
	if (!mother) return 0;
	return child === 0 ? 50 : 0;
}

// ─── 3.2 Angewandte Genetik ─────────────────────────────────────────────────

/** Mean grains per ear after some generations (model): selection raises it, new mutations keep it rising. */
export function breedingMean(selection: number, mutations: number, generations: number): number {
	if (!selection) return 20;
	return 20 + 15 * (1 - 0.7 ** generations) + (mutations ? generations : 0);
}

export const GENOTYPES = ["GG", "Gg", "gg"] as const;

/** Offspring shares (of 4) for two parent genotypes: [GG, Gg, gg]. */
export function cross(a: number, b: number): [number, number, number] {
	const alleles = (g: number) => (g === 0 ? ["G", "G"] : g === 1 ? ["G", "g"] : ["g", "g"]);
	const out: [number, number, number] = [0, 0, 0];
	for (const x of alleles(a)) for (const y of alleles(b)) {
		const big = (x === "G" ? 1 : 0) + (y === "G" ? 1 : 0);
		out[2 - big]++;
	}
	return out;
}

export const GENE_STEPS = [
	{ name: "Ausgangslage", text: "Eine menschliche Zelle mit dem Gen für Insulin und ein Bakterium mit einem kleinen DNA-Ring (Plasmid)." },
	{ name: "Gen herausschneiden", text: "Ein Enzym (Genschere) schneidet das Insulin-Gen aus der menschlichen DNA." },
	{ name: "Plasmid öffnen", text: "Dieselbe Genschere schneidet das Plasmid auf; es entstehen passende Schnittenden." },
	{ name: "Gen einsetzen", text: "Das Insulin-Gen wird in das Plasmid eingefügt." },
	{ name: "Plasmid übertragen", text: "Das veränderte Plasmid wird in ein Bakterium gebracht (Gentransfer)." },
	{ name: "Bakterien vermehren sich", text: "Die Bakterien teilen sich und bilden mit dem fremden Gen menschliches Insulin." },
] as const;

export const SCISSORS = ["dieselbe Genschere", "eine andere Genschere"] as const;

export const PRENATAL = [
	{ name: "Untersuchung wählen", invasive: false, what: "", when: "", risk: "" },
	{ name: "Ultraschall", invasive: false, what: "Größe, Entwicklung und Organe des Kindes", when: "während der ganzen Schwangerschaft", risk: "kein Risiko für das Kind" },
	{ name: "Bluttest der Schwangeren", invasive: false, what: "Erbgut-Bruchstücke des Kindes im Blut der Mutter: Wahrscheinlichkeit für z. B. Trisomie 21", when: "ab etwa der 10. Woche", risk: "kein Risiko für das Kind; liefert keine sichere Diagnose" },
	{ name: "Fruchtwasseruntersuchung", invasive: true, what: "Zellen des Kindes aus dem Fruchtwasser: Chromosomen werden gezählt", when: "ab etwa der 15. Woche", risk: "Nadel durch die Bauchdecke: kleines Risiko einer Fehlgeburt" },
] as const;

export const RESULTS = ["unauffällig", "auffällig"] as const;

// ─── 4.4 Nervensystem ───────────────────────────────────────────────────────

export const STIMULI = [
	{ name: "Reiz wählen", sense: "", reaction: "" },
	{ name: "Die Ampel wird grün", sense: "Lichtsinneszellen im Auge", reaction: "Beinmuskeln treten in die Pedale" },
	{ name: "Jemand ruft deinen Namen", sense: "Hörsinneszellen im Ohr", reaction: "Halsmuskeln drehen den Kopf" },
	{ name: "Ein Ball fliegt auf dich zu", sense: "Lichtsinneszellen im Auge", reaction: "Armmuskeln fangen den Ball" },
] as const;

export const PATH_STEPS = [
	{ name: "Reiz", text: "Ein Reiz aus der Umwelt trifft auf ein Sinnesorgan." },
	{ name: "Sinneszellen", text: "Sinneszellen wandeln den Reiz in elektrische Signale um." },
	{ name: "sensorische Nerven", text: "Nervenfasern leiten die Signale zum Zentralnervensystem." },
	{ name: "Gehirn", text: "Das Gehirn verarbeitet die Information und entscheidet, was zu tun ist." },
	{ name: "Rückenmark und motorische Nerven", text: "Befehle laufen über das Rückenmark und die motorischen Nerven zu den Muskeln." },
	{ name: "Muskeln: Reaktion", text: "Die Muskeln ziehen sich zusammen: Du reagierst." },
] as const;

export const NEURON_PARTS = [
	{ name: "Teil wählen", job: "" },
	{ name: "Dendriten", job: "nehmen Signale von anderen Zellen auf" },
	{ name: "Zellkörper mit Zellkern", job: "verarbeitet die eingehenden Signale" },
	{ name: "Nervenfaser (Axon)", job: "leitet das Signal oft über weite Strecken weiter" },
	{ name: "Endknöpfchen (Synapse)", job: "geben das Signal an die nächste Zelle weiter" },
] as const;

export const REACTIONS = [
	{ name: "Reaktion wählen", centre: "", conscious: false, time: "" },
	{ name: "Kniesehnenreflex", centre: "Rückenmark", conscious: false, time: "Bruchteile einer Zehntelsekunde" },
	{ name: "Lidschlussreflex", centre: "Hirnstamm (Teil des Gehirns, unbewusst)", conscious: false, time: "Bruchteile einer Zehntelsekunde" },
	{ name: "fallendes Lineal fangen", centre: "Großhirn (bewusst)", conscious: true, time: "siehe Fallstrecke" },
] as const;

/** Reaction time from the fall distance of a ruler: t = √(2 · s : g), s in cm, t in s. */
export function rulerTime(cm: number): number {
	return Math.sqrt((2 * cm) / 100 / 9.81);
}

export const SITUATIONS = [
	{ name: "Situation wählen", system: "", heart: 0, breath: "", digestion: "", pupils: "" },
	{ name: "Ausruhen nach dem Essen", system: "Parasympathikus", heart: 60, breath: "ruhig und langsam", digestion: "angeregt", pupils: "eng" },
	{ name: "Schreck vor einer Prüfung", system: "Sympathikus", heart: 110, breath: "schnell", digestion: "gehemmt", pupils: "weit" },
	{ name: "Sprint beim Sport", system: "Sympathikus", heart: 170, breath: "schnell und tief", digestion: "gehemmt", pupils: "weit" },
] as const;

/**
 * Share (%) of learning material still known after some days (model of the
 * forgetting curve): without attention nothing reaches the short-term memory;
 * each spaced repetition makes the memory three times as stable, massed
 * repetitions help little.
 */
export function retention(attention: number, repetitions: number, spaced: number, days: number): number {
	if (!attention) return 0;
	const stability = spaced ? 3 ** repetitions : 1 + 0.5 * repetitions;
	return 100 * Math.exp(-days / stability);
}

export const DANGERS = ["Gefahr wählen", "Sturz mit dem Fahrrad", "Kopfsprung in unbekanntes, flaches Wasser", "laute Musik über Stunden", "Dauerstress und wenig Schlaf"] as const;
export const SAFEGUARDS = ["keine Maßnahme", "Helm tragen", "erst die Wassertiefe prüfen, mit den Füßen voran springen", "Lautstärke begrenzen, Pausen, Gehörschutz", "feste Schlafzeiten, Pausen, Bewegung"] as const;

/** Whether a measure protects against a danger: the measure with the same index fits. */
export function protects(danger: number, measure: number): boolean {
	return danger > 0 && danger === measure;
}

export const DAMAGE = ["", "Gehirnerschütterung oder Hirnverletzung", "Verletzung des Rückenmarks bis zur Querschnittslähmung", "bleibende Schäden der Hörsinneszellen, Stress für das Nervensystem", "Konzentrationsprobleme, Gereiztheit, auf Dauer Erschöpfung"] as const;
