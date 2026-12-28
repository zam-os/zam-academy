// Tested, rule-based Latin grammar engine for Grade 6 (2. Fremdsprache, Bayern).
// Strictly limited to Grade 6 L2: 1st–3rd declension (incl. i-stems), adjectives
// (a-/o- and 3rd decl.), pronouns (ego/tū/is/quī/sē), numerals 1–12, all 6
// ACTIVE indicative tenses across 5 conjugations + Imperative I + Infinitive
// Present/Perfect Active, and the 6 irregular verbs (esse, posse, velle, nōlle,
// mālle, īre). No passive, no subjunctive, no participles, no 4th/5th declension.

export const CASES = ["Nom.", "Gen.", "Dat.", "Akk.", "Abl."] as const;
export const PERSONS = ["1. Sg.", "2. Sg.", "3. Sg.", "1. Pl.", "2. Pl.", "3. Pl."] as const;
export const TENSES = [
	"Präsens",
	"Imperfekt",
	"Perfekt",
	"Plusquamperfekt",
	"Futur I",
	"Futur II",
] as const;

/* ---------- 1. Nouns: 1st, 2nd and 3rd declension (incl. i-stems) ---------- */
export type NounClass = "a" | "o-m" | "o-n" | "3-cons-mf" | "3-cons-n" | "3-mix-mf" | "3-i-n";

export interface Noun6L2 {
	nom: string;
	stem: string;
	cls: NounClass;
	gender: "m." | "f." | "n.";
	meaning: string;
}

export const NOUNS: Record<string, Noun6L2> = {
	serva: { nom: "serva", stem: "serv", cls: "a", gender: "f.", meaning: "Sklavin" },
	amīcus: { nom: "amīcus", stem: "amīc", cls: "o-m", gender: "m.", meaning: "Freund" },
	puer: { nom: "puer", stem: "puer", cls: "o-m", gender: "m.", meaning: "Junge" },
	templum: { nom: "templum", stem: "templ", cls: "o-n", gender: "n.", meaning: "Tempel" },
	rēx: { nom: "rēx", stem: "rēg", cls: "3-cons-mf", gender: "m.", meaning: "König" },
	nōmen: { nom: "nōmen", stem: "nōmin", cls: "3-cons-n", gender: "n.", meaning: "Name" },
	urbs: { nom: "urbs", stem: "urb", cls: "3-mix-mf", gender: "f.", meaning: "Stadt" },
	mare: { nom: "mare", stem: "mar", cls: "3-i-n", gender: "n.", meaning: "Meer" },
};

const NOUN_ENDS: Record<NounClass, readonly [readonly string[], readonly string[]]> = {
	a: [["a", "ae", "ae", "am", "ā"], ["ae", "ārum", "īs", "ās", "īs"]],
	"o-m": [["us", "ī", "ō", "um", "ō"], ["ī", "ōrum", "īs", "ōs", "īs"]],
	"o-n": [["um", "ī", "ō", "um", "ō"], ["a", "ōrum", "īs", "a", "īs"]],
	"3-cons-mf": [["", "is", "ī", "em", "e"], ["ēs", "um", "ibus", "ēs", "ibus"]],
	"3-cons-n": [["", "is", "ī", "", "e"], ["a", "um", "ibus", "a", "ibus"]],
	"3-mix-mf": [["", "is", "ī", "em", "e"], ["ēs", "ium", "ibus", "ēs", "ibus"]],
	"3-i-n": [["", "is", "ī", "", "ī"], ["ia", "ium", "ibus", "ia", "ibus"]],
};

/** num: 0=Sg, 1=Pl; kase: 0=Nom..4=Abl. */
export function declineNoun6(noun: Noun6L2, num: number, kase: number): string {
	if (num === 0 && kase === 0) return noun.nom;
	if (num === 0 && kase === 3 && (noun.cls === "3-cons-n" || noun.cls === "3-i-n"))
		return noun.nom;
	return noun.stem + NOUN_ENDS[noun.cls][num][kase];
}

/* ---------- 2. Adjectives (a-/o- and 3rd declension i-stem) ---------- */
export function declineBonus(num: number, kase: number, gender: number): string {
	const cls: NounClass = gender === 1 ? "a" : gender === 2 ? "o-n" : "o-m";
	return "bon" + NOUN_ENDS[cls][num][kase];
}

export function declineFortis(num: number, kase: number, neuter = false): string {
	if (num === 0) {
		if (kase === 0) return neuter ? "forte" : "fortis";
		if (kase === 3) return neuter ? "forte" : "fortem";
		return "fort" + ["", "is", "ī", "", "ī"][kase];
	}
	return "fort" + (neuter ? ["ia", "ium", "ibus", "ia", "ibus"] : ["ēs", "ium", "ibus", "ēs", "ibus"])[kase];
}

/* ---------- 3. Pronouns: personal, is/ea/id, relative quī/quae/quod ---------- */
const IS_TABLE: readonly [readonly [string, string, string][], readonly [string, string, string][]] = [
	[
		["is", "ea", "id"],
		["eius", "eius", "eius"],
		["eī", "eī", "eī"],
		["eum", "eam", "id"],
		["eō", "eā", "eō"],
	],
	[
		["eī (iī)", "eae", "ea"],
		["eōrum", "eārum", "eōrum"],
		["eīs (iīs)", "eīs (iīs)", "eīs (iīs)"],
		["eōs", "eās", "ea"],
		["eīs (iīs)", "eīs (iīs)", "eīs (iīs)"],
	],
];

const QUI_TABLE: readonly [readonly [string, string, string][], readonly [string, string, string][]] = [
	[
		["quī", "quae", "quod"],
		["cuius", "cuius", "cuius"],
		["cui", "cui", "cui"],
		["quem", "quam", "quod"],
		["quō", "quā", "quō"],
	],
	[
		["quī", "quae", "quae"],
		["quōrum", "quārum", "quōrum"],
		["quibus", "quibus", "quibus"],
		["quōs", "quās", "quae"],
		["quibus", "quibus", "quibus"],
	],
];

export const declineIs = (num: number, kase: number, gender: number): string =>
	IS_TABLE[num][kase][gender];

export const declineQui = (num: number, kase: number, gender: number): string =>
	QUI_TABLE[num][kase][gender];

/* ---------- 4. Numerals 1–12 & Roman numerals ---------- */
export const NUMERALS_12: readonly {
	n: number;
	roman: string;
	card: string;
	ord: string;
	declined: boolean;
}[] = [
	{ n: 1, roman: "I", card: "ūnus, ūna, ūnum", ord: "prīmus, -a, -um", declined: true },
	{ n: 2, roman: "II", card: "duo, duae, duo", ord: "secundus, -a, -um", declined: true },
	{ n: 3, roman: "III", card: "trēs, tria", ord: "tertius, -a, -um", declined: true },
	{ n: 4, roman: "IV", card: "quattuor", ord: "quārtus, -a, -um", declined: false },
	{ n: 5, roman: "V", card: "quīnque", ord: "quīntus, -a, -um", declined: false },
	{ n: 6, roman: "VI", card: "sex", ord: "sextus, -a, -um", declined: false },
	{ n: 7, roman: "VII", card: "septem", ord: "septimus, -a, -um", declined: false },
	{ n: 8, roman: "VIII", card: "octō", ord: "octāvus, -a, -um", declined: false },
	{ n: 9, roman: "IX", card: "novem", ord: "nōnus, -a, -um", declined: false },
	{ n: 10, roman: "X", card: "decem", ord: "decimus, -a, -um", declined: false },
	{ n: 11, roman: "XI", card: "ūndecim", ord: "ūndecimus, -a, -um", declined: false },
	{ n: 12, roman: "XII", card: "duodecim", ord: "duodecimus, -a, -um", declined: false },
];

export function toRoman(n: number): string {
	const table: readonly [number, string][] = [
		[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"],
		[100, "C"], [90, "XC"], [50, "L"], [40, "XL"],
		[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
	];
	let rest = n;
	let out = "";
	for (const [val, sym] of table) {
		while (rest >= val) {
			out += sym;
			rest -= val;
		}
	}
	return out;
}

/* ---------- 5. Regular Verbs: all 5 conjugations, 6 ACTIVE tenses + Imperative I ---------- */
export type ConjClass = "a" | "e" | "cons" | "mix" | "i";

export interface Verb6L2 {
	inf: string;
	pres: string;
	perf: string;
	cls: ConjClass;
	perfKind: string;
	meaning: string;
}

export const VERBS: Record<string, Verb6L2> = {
	vocare: { inf: "vocāre", pres: "voc", perf: "vocāv", cls: "a", perfKind: "v-Perfekt", meaning: "rufen" },
	monere: { inf: "monēre", pres: "mon", perf: "monu", cls: "e", perfKind: "u-Perfekt", meaning: "ermahnen" },
	ducere: { inf: "dūcere", pres: "dūc", perf: "dūx", cls: "cons", perfKind: "s-Perfekt", meaning: "führen" },
	capere: { inf: "capere", pres: "cap", perf: "cēp", cls: "mix", perfKind: "Dehnungsperfekt", meaning: "ergreifen" },
	audire: { inf: "audīre", pres: "aud", perf: "audīv", cls: "i", perfKind: "v-Perfekt", meaning: "hören" },
	currere: { inf: "currere", pres: "curr", perf: "cucurr", cls: "cons", perfKind: "Reduplikationsperfekt", meaning: "laufen" },
	defendere: { inf: "dēfendere", pres: "dēfend", perf: "dēfend", cls: "cons", perfKind: "Stammperfekt", meaning: "verteidigen" },
};

const PRES_ENDS: Record<ConjClass, readonly string[]> = {
	a: ["ō", "ās", "at", "āmus", "ātis", "ant"],
	e: ["eō", "ēs", "et", "ēmus", "ētis", "ent"],
	cons: ["ō", "is", "it", "imus", "itis", "unt"],
	mix: ["iō", "is", "it", "imus", "itis", "iunt"],
	i: ["iō", "īs", "it", "īmus", "ītis", "iunt"],
};

const IMPF_BASE: Record<ConjClass, string> = {
	a: "ā",
	e: "ē",
	cons: "ē",
	mix: "iē",
	i: "iē",
};

const IMPF_ENDS = ["bam", "bās", "bat", "bāmus", "bātis", "bant"] as const;
const PERF_ENDS = ["ī", "istī", "it", "imus", "istis", "ērunt"] as const;
const PLUSQ_ENDS = ["eram", "erās", "erat", "erāmus", "erātis", "erant"] as const;
const FUT2_ENDS = ["erō", "eris", "erit", "erimus", "eritis", "erint"] as const;

/** tense: 0=Präs, 1=Impf, 2=Perf, 3=Plusq, 4=Fut I, 5=Fut II; person: 0..5. */
export function conjugateActive6(v: Verb6L2, tense: number, person: number): string {
	if (tense === 0) return v.pres + PRES_ENDS[v.cls][person];
	if (tense === 1) return v.pres + IMPF_BASE[v.cls] + IMPF_ENDS[person];
	if (tense === 2) return v.perf + PERF_ENDS[person];
	if (tense === 3) return v.perf + PLUSQ_ENDS[person];
	if (tense === 4) {
		if (v.cls === "a" || v.cls === "e") {
			const vBase = v.cls === "a" ? "ā" : "ē";
			return v.pres + vBase + ["bō", "bis", "bit", "bimus", "bitis", "bunt"][person];
		}
		const iPre = v.cls === "mix" || v.cls === "i" ? "i" : "";
		return v.pres + iPre + ["am", "ēs", "et", "ēmus", "ētis", "ent"][person];
	}
	return v.perf + FUT2_ENDS[person];
}

export function imperativeActive6(v: Verb6L2, plural: boolean): string {
	if (!plural && v.inf === "dūcere") return "dūc";
	const map: Record<ConjClass, [string, string]> = {
		a: ["ā", "āte"],
		e: ["ē", "ēte"],
		cons: ["e", "ite"],
		mix: ["e", "ite"],
		i: ["ī", "īte"],
	};
	return v.pres + map[v.cls][plural ? 1 : 0];
}

export const infinitivePerfActive6 = (v: Verb6L2): string => `${v.perf}isse`;

/* ---------- 6. Six Irregular Verbs (Indikativ Aktiv, all 6 tenses) ---------- */
export type IrregId = "esse" | "posse" | "velle" | "nolle" | "malle" | "ire";

const IRREG_PRES: Record<IrregId, readonly string[]> = {
	esse: ["sum", "es", "est", "sumus", "estis", "sunt"],
	posse: ["possum", "potes", "potest", "possumus", "potestis", "possunt"],
	velle: ["volō", "vīs", "vult", "volumus", "vultis", "volunt"],
	nolle: ["nōlō", "nōn vīs", "nōn vult", "nōlumus", "nōn vultis", "nōlunt"],
	malle: ["mālō", "māvīs", "māvult", "mālumus", "māvultis", "mālunt"],
	ire: ["eō", "īs", "it", "īmus", "ītis", "eunt"],
};

const IRREG_PERF_STEM: Record<IrregId, string> = {
	esse: "fu",
	posse: "potu",
	velle: "volu",
	nolle: "nōlu",
	malle: "mālu",
	ire: "i",
};

/** tense: 0=Präs, 1=Impf, 2=Perf, 3=Plusq, 4=Fut I, 5=Fut II; person: 0..5. */
export function conjugateIrreg6(id: IrregId, tense: number, person: number): string {
	if (tense === 0) return IRREG_PRES[id][person];
	if (tense === 1) {
		if (id === "esse") return ["eram", "erās", "erat", "erāmus", "erātis", "erant"][person];
		if (id === "posse") return ["poteram", "poterās", "poterat", "poterāmus", "poterātis", "poterant"][person];
		if (id === "ire") return "ī" + IMPF_ENDS[person];
		const base = id === "velle" ? "volē" : id === "nolle" ? "nōlē" : "mālē";
		return base + IMPF_ENDS[person];
	}
	if (tense === 2) {
		if (id === "ire") return ["iī", "īstī", "iit", "iimus", "īstis", "iērunt"][person];
		return IRREG_PERF_STEM[id] + PERF_ENDS[person];
	}
	if (tense === 3) return IRREG_PERF_STEM[id] + PLUSQ_ENDS[person];
	if (tense === 4) {
		if (id === "esse") return ["erō", "eris", "erit", "erimus", "eritis", "erunt"][person];
		if (id === "posse") return ["poterō", "poteris", "poterit", "poterimus", "poteritis", "poterunt"][person];
		if (id === "ire") return "ī" + ["bō", "bis", "bit", "bimus", "bitis", "bunt"][person];
		const base = id === "velle" ? "vol" : id === "nolle" ? "nōl" : "māl";
		return base + ["am", "ēs", "et", "ēmus", "ētis", "ent"][person];
	}
	return IRREG_PERF_STEM[id] + FUT2_ENDS[person];
}
