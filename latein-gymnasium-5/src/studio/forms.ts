// The forms of grade 5 as rules, free of any page code: pictures, controls
// and the tables all read from here, and a test compares the result with
// tables that are written out by hand.

export const CASES = [
	"Nominativ",
	"Genitiv",
	"Dativ",
	"Akkusativ",
	"Ablativ",
] as const;
export type Declension = "a" | "o" | "n" | "3" | "3n" | "u" | "e";
/** Singular, then plural; "=" stands for the nominative of the word. */
const ENDINGS: Record<Declension, [string[], string[]]> = {
	a: [["a", "ae", "ae", "am", "ā"], ["ae", "ārum", "īs", "ās", "īs"]],
	o: [["us", "ī", "ō", "um", "ō"], ["ī", "ōrum", "īs", "ōs", "īs"]],
	n: [["um", "ī", "ō", "um", "ō"], ["a", "ōrum", "īs", "a", "īs"]],
	"3": [["=", "is", "ī", "em", "e"], ["ēs", "um", "ibus", "ēs", "ibus"]],
	"3n": [["=", "is", "ī", "=", "e"], ["a", "um", "ibus", "a", "ibus"]],
	u: [["us", "ūs", "uī", "um", "ū"], ["ūs", "uum", "ibus", "ūs", "ibus"]],
	e: [["ēs", "eī", "eī", "em", "ē"], ["ēs", "ērum", "ēbus", "ēs", "ēbus"]],
};
export interface Noun {
	type: Declension;
	stem: string;
	/** Only where the nominative does not follow from the stem. */
	nominative?: string;
	/** Third declension: genitive plural on -ium. */
	ium?: true;
	german: string;
}
export function endingOf(noun: Noun, number: number, kase: number): string {
	const ending = ENDINGS[noun.type][number][kase];
	if (noun.ium && number === 1 && kase === 1) return "ium";
	// After i, as in "diēs", the e of genitive and dative stays long.
	return noun.type === "e" && ending === "eī" && noun.stem.endsWith("i")
		? "ēī"
		: ending;
}
export function decline(noun: Noun, number: number, kase: number): string {
	const ending = endingOf(noun, number, kase);
	return ending === "=" ? (noun.nominative ?? noun.stem) : noun.stem + ending;
}
export const NOUNS = {
	amica: { type: "a", stem: "amīc", german: "die Freundin" },
	amicus: { type: "o", stem: "amīc", german: "der Freund" },
	donum: { type: "n", stem: "dōn", german: "das Geschenk" },
	rex: { type: "3", stem: "rēg", nominative: "rēx", german: "der König" },
	civis: { type: "3", stem: "cīv", nominative: "cīvis", ium: true, german: "der Bürger" },
	nomen: { type: "3n", stem: "nōmin", nominative: "nōmen", german: "der Name" },
	manus: { type: "u", stem: "man", german: "die Hand" },
	dies: { type: "e", stem: "di", german: "der Tag" },
} as const satisfies Record<string, Noun>;

export type Conjugation = "a" | "e" | "i" | "3" | "3i";
export interface Verb {
	type: Conjugation;
	/** Without the vowel that belongs to the class: voc-, vid-, aud-, mitt-, cap-. */
	stem: string;
	/** The perfect stem, such as "vocāv". */
	perfect: string;
}
export const TENSES = [
	"Präsens",
	"Imperfekt",
	"Futur I",
	"Perfekt",
	"Plusquamperfekt",
	"Futur II",
] as const;
export const PERSONS = ["ich", "du", "er / sie / es", "wir", "ihr", "sie"] as const;
const PRESENT: Record<Conjugation, string[]> = {
	a: ["ō", "ās", "at", "āmus", "ātis", "ant"],
	e: ["eō", "ēs", "et", "ēmus", "ētis", "ent"],
	i: ["iō", "īs", "it", "īmus", "ītis", "iunt"],
	"3": ["ō", "is", "it", "imus", "itis", "unt"],
	"3i": ["iō", "is", "it", "imus", "itis", "iunt"],
};
const BA = ["bam", "bās", "bat", "bāmus", "bātis", "bant"];
const BO = ["bō", "bis", "bit", "bimus", "bitis", "bunt"];
const AM = ["am", "ēs", "et", "ēmus", "ētis", "ent"];
const LINK: Record<Conjugation, string> = { a: "ā", e: "ē", i: "iē", "3": "ē", "3i": "iē" };
const PERFECT = [
	["ī", "istī", "it", "imus", "istis", "ērunt"],
	["eram", "erās", "erat", "erāmus", "erātis", "erant"],
	["erō", "eris", "erit", "erimus", "eritis", "erint"],
];
/** The part before the ending and the ending: ["vocā", "bat"]. */
export function split(verb: Verb, tense: number, person: number): [string, string] {
	const { type, stem, perfect } = verb;
	if (tense > 2) return [perfect, PERFECT[tense - 3][person]];
	if (tense === 0) return [stem, PRESENT[type][person]];
	if (tense === 1) return [stem + LINK[type], BA[person]];
	if (type === "a" || type === "e") return [stem + LINK[type], BO[person]];
	return [stem + (type === "3" ? "" : "i"), AM[person]];
}
export const conjugate = (verb: Verb, tense: number, person: number): string =>
	split(verb, tense, person).join("");
export const VERBS = {
	vocare: { type: "a", stem: "voc", perfect: "vocāv" },
	videre: { type: "e", stem: "vid", perfect: "vīd" },
	audire: { type: "i", stem: "aud", perfect: "audīv" },
	mittere: { type: "3", stem: "mitt", perfect: "mīs" },
	capere: { type: "3i", stem: "cap", perfect: "cēp" },
} as const satisfies Record<string, Verb>;

/** The five verbs with their own present tense. */
export interface Irregular {
	german: string;
	present: string[];
	/** "pot" before the forms of "esse", or the stem of volēbam and volam. */
	stem: string;
	like: "esse" | "mittere";
	perfect: string;
}
export const IRREGULAR = {
	esse: { german: "sein", present: ["sum", "es", "est", "sumus", "estis", "sunt"], stem: "", like: "esse", perfect: "fu" },
	posse: { german: "können", present: ["possum", "potes", "potest", "possumus", "potestis", "possunt"], stem: "pot", like: "esse", perfect: "potu" },
	velle: { german: "wollen", present: ["volō", "vīs", "vult", "volumus", "vultis", "volunt"], stem: "vol", like: "mittere", perfect: "volu" },
	nolle: { german: "nicht wollen", present: ["nōlō", "nōn vīs", "nōn vult", "nōlumus", "nōn vultis", "nōlunt"], stem: "nōl", like: "mittere", perfect: "nōlu" },
	malle: { german: "lieber wollen", present: ["mālō", "māvīs", "māvult", "mālumus", "māvultis", "mālunt"], stem: "māl", like: "mittere", perfect: "mālu" },
} as const satisfies Record<string, Irregular>;
export function conjugateIrregular(verb: Irregular, tense: number, person: number): string {
	if (tense === 0) return verb.present[person];
	if (tense > 2) return verb.perfect + PERFECT[tense - 3][person];
	if (verb.like === "mittere")
		return verb.stem + (tense === 1 ? `ē${BA[person]}` : AM[person]);
	// The future of "esse" ends on -erunt, the future perfect on -erint.
	const future = person === 5 ? "erunt" : PERFECT[2][person];
	return verb.stem + (tense === 1 ? PERFECT[1][person] : future);
}

/** The line below a noun machine: the form with its case and number. */
export const nameNoun =
	(nouns: Noun[]) =>
	([w, n, k]: number[]): string =>
		`*${decline(nouns[w], n, k)}* · ${CASES[k]} ${n ? "Plural" : "Singular"}`;
/** The same for a verb machine; the tenses are the stops of its last control. */
export const nameVerb =
	(verbs: Verb[], tenses: number[]) =>
	([v, p, t = 0]: number[]): string =>
		`*${conjugate(verbs[v], tenses[t], p)}* · ${PERSONS[p]} · ${TENSES[tenses[t]]}`;
