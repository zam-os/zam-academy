// Grade 6 (1. Fremdsprache) Latin morphology as tested rules.
// Pictures, form machines, workshops, bonus verification and all reference
// tables derive their forms from here instead of typing paradigms by hand.

export const CASES = [
	"Nominativ",
	"Genitiv",
	"Dativ",
	"Akkusativ",
	"Ablativ",
] as const;
export const TENSES = [
	"Präsens",
	"Imperfekt",
	"Futur I",
	"Perfekt",
	"Plusquamperfekt",
	"Futur II",
] as const;
export const PERSONS = [
	"ich",
	"du",
	"er / sie / es",
	"wir",
	"ihr",
	"sie",
] as const;
export const GENDERS = ["m.", "f.", "n."] as const;

/* ---------- 1. Third-declension consonant-stem vs i-stem adjectives ---------- */
export interface Adj3 {
	/** Consonant-stem special adjectives (dīves, pauper, vetus) vs i-stem (gravis). */
	kind: "cons" | "i";
	stem: string;
	nomMf: string;
	nomN: string;
	german: string;
}

export const ADJ3 = {
	dives: { kind: "cons", stem: "dīvit", nomMf: "dīves", nomN: "dīves", german: "reich" },
	pauper: { kind: "cons", stem: "pauper", nomMf: "pauper", nomN: "pauper", german: "arm" },
	vetus: { kind: "cons", stem: "veter", nomMf: "vetus", nomN: "vetus", german: "alt" },
	gravis: { kind: "i", stem: "grav", nomMf: "gravis", nomN: "grave", german: "schwer / wichtig" },
} as const satisfies Record<string, Adj3>;

export function declineAdj3(
	adj: Adj3,
	number: number,
	kase: number,
	neuter = false,
): string {
	const cons = adj.kind === "cons";
	if (number === 0) {
		if (kase === 0) return neuter ? adj.nomN : adj.nomMf;
		if (kase === 1) return `${adj.stem}is`;
		if (kase === 2) return `${adj.stem}ī`;
		if (kase === 3) return neuter ? adj.nomN : `${adj.stem}em`;
		return `${adj.stem}${cons ? "e" : "ī"}`;
	}
	if (kase === 0 || kase === 3)
		return `${adj.stem}${neuter ? (cons ? "a" : "ia") : "ēs"}`;
	if (kase === 1) return `${adj.stem}${cons ? "um" : "ium"}`;
	return `${adj.stem}ibus`;
}

/* ---------- 2. Demonstrative, identity and emphatic pronouns ---------- */
export type PronounId = "hic" | "ille" | "iste" | "idem" | "ipse";

const IS_FORMS: [string[][], string[][]] = [
	[
		["is", "ea", "id"],
		["eius", "eius", "eius"],
		["eī", "eī", "eī"],
		["eum", "eam", "id"],
		["eō", "eā", "eō"],
	],
	[
		["eī", "eae", "ea"],
		["eōrum", "eārum", "eōrum"],
		["eīs", "eīs", "eīs"],
		["eōs", "eās", "ea"],
		["eīs", "eīs", "eīs"],
	],
];

const HIC_FORMS: [string[][], string[][]] = [
	[
		["hic", "haec", "hoc"],
		["huius", "huius", "huius"],
		["huic", "huic", "huic"],
		["hunc", "hanc", "hoc"],
		["hōc", "hāc", "hōc"],
	],
	[
		["hī", "hae", "haec"],
		["hōrum", "hārum", "hōrum"],
		["hīs", "hīs", "hīs"],
		["hōs", "hās", "haec"],
		["hīs", "hīs", "hīs"],
	],
];

function illeRule(stem: string, neutSg: string, number: number, kase: number, gender: number): string {
	if (number === 0) {
		if (kase === 0) return [`${stem}e`, `${stem}a`, `${stem}${neutSg}`][gender];
		if (kase === 1) return `${stem}īus`;
		if (kase === 2) return `${stem}ī`;
		if (kase === 3) return [`${stem}um`, `${stem}am`, `${stem}${neutSg}`][gender];
		return [`${stem}ō`, `${stem}ā`, `${stem}ō`][gender];
	}
	if (kase === 0) return [`${stem}ī`, `${stem}ae`, `${stem}a`][gender];
	if (kase === 1) return [`${stem}ōrum`, `${stem}ārum`, `${stem}ōrum`][gender];
	if (kase === 2 || kase === 4) return `${stem}īs`;
	return [`${stem}ōs`, `${stem}ās`, `${stem}a`][gender];
}

function idemRule(number: number, kase: number, gender: number): string {
	const base = IS_FORMS[number][kase][gender];
	if (base === "is") return "īdem";
	if (base === "id") return "idem";
	if (base.endsWith("m")) return `${base.slice(0, -1)}ndem`;
	return `${base}dem`;
}

export function declinePronoun(
	id: PronounId,
	number: number,
	kase: number,
	gender: number,
): string {
	if (id === "hic") return HIC_FORMS[number][kase][gender];
	if (id === "ille") return illeRule("ill", "ud", number, kase, gender);
	if (id === "iste") return illeRule("ist", "ud", number, kase, gender);
	if (id === "ipse") return illeRule("ips", "um", number, kase, gender);
	return idemRule(number, kase, gender);
}

/* ---------- 3. Roman numerals 1..1000 ---------- */
const ROMAN_PARTS: readonly [number, string][] = [
	[1000, "M"],
	[900, "CM"],
	[500, "D"],
	[400, "CD"],
	[100, "C"],
	[90, "XC"],
	[50, "L"],
	[40, "XL"],
	[10, "X"],
	[9, "IX"],
	[5, "V"],
	[4, "IV"],
	[1, "I"],
];

export function toRoman(value: number): string {
	let n = Math.max(1, Math.min(3999, Math.floor(value)));
	let out = "";
	for (const [step, sym] of ROMAN_PARTS) {
		while (n >= step) {
			out += sym;
			n -= step;
		}
	}
	return out;
}

export const KEY_NUMERALS: readonly [
	arabic: number,
	roman: string,
	latin: string,
	note: string,
][] = [
	[1, "I", "ūnus, ūna, ūnum", "eins"],
	[5, "V", "quīnque", "fünf"],
	[10, "X", "decem", "zehn"],
	[50, "L", "quīnquāgintā", "fünfzig"],
	[79, "LXXIX", "septuāgintā novem", "Ausbruch des Vesuvs (79 n. Chr.)"],
	[100, "C", "centum", "hundert (centēsimus = 100.)"],
	[218, "CCXVIII", "ducentī duodēvīgintī", "Hannibal überquert die Alpen (218 v. Chr.)"],
	[490, "CDXC", "quadringentī nōnāgintā", "Subtraktion: CD (400) + XC (90)"],
	[500, "D", "quīngentī", "fünfhundert"],
	[753, "DCCLIII", "septingentī quīnquāgintā trēs", "Gründungsjahr Roms nach der Sage (753 v. Chr.)"],
	[1000, "M", "mīlle / duo mīlia + Gen.", "tausend (mīllēsimus = 1000.)"],
];

/* ---------- 4. Irregular verb īre (and compounds redīre, exīre, adīre) ---------- */
const IRE_IND: readonly string[][] = [
	["eō", "īs", "it", "īmus", "ītis", "eunt"],
	["ībam", "ībās", "ībat", "ībāmus", "ībātis", "ībant"],
	["ībō", "ībis", "ībit", "ībimus", "ībitis", "ībunt"],
	["iī", "īstī", "iit", "iimus", "īstis", "iērunt"],
	["ieram", "ierās", "ierat", "ierāmus", "ierātis", "ierant"],
	["ierō", "ieris", "ierit", "ierimus", "ieritis", "ierint"],
];
const IRE_SUBJ_IMPF = ["īrem", "īrēs", "īret", "īrēmus", "īrētis", "īrent"] as const;
const IRE_SUBJ_PLUSQ = ["īssem", "īssēs", "īsset", "īssēmus", "īssētis", "īssent"] as const;

export function conjugateIre(tense: number, person: number, prefix = ""): string {
	return prefix + IRE_IND[tense][person];
}
export function conjugateIreSubj(
	tense: "impf" | "plusq",
	person: number,
	prefix = "",
): string {
	return prefix + (tense === "impf" ? IRE_SUBJ_IMPF[person] : IRE_SUBJ_PLUSQ[person]);
}

/* ---------- 5. Verbs: Passive (6 tenses), Subjunctive (Impf/Plusq), PPA, PPP ---------- */
export type Conjugation = "a" | "e" | "i" | "3" | "3i";
export interface Verb6 {
	type: Conjugation;
	stem: string;
	inf: string;
	perfect: string;
	ppp: string;
	german: string;
}

export const VERBS6 = {
	vocare: { type: "a", stem: "voc", inf: "vocāre", perfect: "vocāv", ppp: "vocāt", german: "rufen" },
	servare: { type: "a", stem: "serv", inf: "servāre", perfect: "servāv", ppp: "servāt", german: "retten" },
	laudare: { type: "a", stem: "laud", inf: "laudāre", perfect: "laudāv", ppp: "laudāt", german: "loben" },
	videre: { type: "e", stem: "vid", inf: "vidēre", perfect: "vīd", ppp: "vīs", german: "sehen" },
	audire: { type: "i", stem: "aud", inf: "audīre", perfect: "audīv", ppp: "audīt", german: "hören" },
	mittere: { type: "3", stem: "mitt", inf: "mittere", perfect: "mīs", ppp: "miss", german: "schicken" },
	defendere: { type: "3", stem: "dēfend", inf: "dēfendere", perfect: "dēfend", ppp: "dēfēns", german: "verteidigen" },
	ducere: { type: "3", stem: "dūc", inf: "dūcere", perfect: "dūx", ppp: "duct", german: "führen" },
	capere: { type: "3i", stem: "cap", inf: "capere", perfect: "cēp", ppp: "capt", german: "fangen / erobern" },
} as const satisfies Record<string, Verb6>;

const PRESENT_ACT: Record<Conjugation, readonly string[]> = {
	a: ["ō", "ās", "at", "āmus", "ātis", "ant"],
	e: ["eō", "ēs", "et", "ēmus", "ētis", "ent"],
	i: ["iō", "īs", "it", "īmus", "ītis", "iunt"],
	"3": ["ō", "is", "it", "imus", "itis", "unt"],
	"3i": ["iō", "is", "it", "imus", "itis", "iunt"],
};
const PRESENT_PASS: Record<Conjugation, readonly string[]> = {
	a: ["or", "āris", "ātur", "āmur", "āminī", "antur"],
	e: ["eor", "ēris", "ētur", "ēmur", "ēminī", "entur"],
	i: ["ior", "īris", "ītur", "īmur", "īminī", "iuntur"],
	"3": ["or", "eris", "itur", "imur", "iminī", "untur"],
	"3i": ["ior", "eris", "itur", "imur", "iminī", "iuntur"],
};
const LINK: Record<Conjugation, string> = {
	a: "ā",
	e: "ē",
	i: "iē",
	"3": "ē",
	"3i": "iē",
};
const BA_ACT = ["bam", "bās", "bat", "bāmus", "bātis", "bant"] as const;
const BA_PASS = ["bar", "bāris", "bātur", "bāmur", "bāminī", "bantur"] as const;
const BO_ACT = ["bō", "bis", "bit", "bimus", "bitis", "bunt"] as const;
const BO_PASS = ["bor", "beris", "bitur", "bimur", "biminī", "buntur"] as const;
const AM_ACT = ["am", "ēs", "et", "ēmus", "ētis", "ent"] as const;
const AM_PASS = ["ar", "ēris", "ētur", "ēmur", "ēminī", "entur"] as const;
const PERF_ACT: readonly (readonly string[])[] = [
	["ī", "istī", "it", "imus", "istis", "ērunt"],
	["eram", "erās", "erat", "erāmus", "erātis", "erant"],
	["erō", "eris", "erit", "erimus", "eritis", "erint"],
];
const ESSE_AUX: readonly (readonly string[])[] = [
	["sum", "es", "est", "sumus", "estis", "sunt"],
	["eram", "erās", "erat", "erāmus", "erātis", "erant"],
	["erō", "eris", "erit", "erimus", "eritis", "erunt"],
];
const ESSE_SUBJ_IMPF = ["essem", "essēs", "esset", "essēmus", "essētis", "essent"] as const;

export function conjugateActive(verb: Verb6, tense: number, person: number): string {
	if (tense > 2) return verb.perfect + PERF_ACT[tense - 3][person];
	if (tense === 0) return verb.stem + PRESENT_ACT[verb.type][person];
	if (tense === 1) return verb.stem + LINK[verb.type] + BA_ACT[person];
	if (verb.type === "a" || verb.type === "e")
		return verb.stem + LINK[verb.type] + BO_ACT[person];
	return verb.stem + (verb.type === "3" ? "" : "i") + AM_ACT[person];
}

export function pppGenderEnding(plural: boolean, gender: number): string {
	return plural ? (["ī", "ae", "a"][gender] ?? "ī") : (["us", "a", "um"][gender] ?? "us");
}

export function conjugatePassive(
	verb: Verb6,
	tense: number,
	person: number,
	gender = 0,
): string {
	if (tense > 2) {
		const part = verb.ppp + pppGenderEnding(person >= 3, gender);
		return `${part} ${ESSE_AUX[tense - 3][person]}`;
	}
	if (tense === 0) return verb.stem + PRESENT_PASS[verb.type][person];
	if (tense === 1) return verb.stem + LINK[verb.type] + BA_PASS[person];
	if (verb.type === "a" || verb.type === "e")
		return verb.stem + LINK[verb.type] + BO_PASS[person];
	return verb.stem + (verb.type === "3" ? "" : "i") + AM_PASS[person];
}

export function infinitivePassivePres(verb: Verb6): string {
	if (verb.type === "a") return `${verb.stem}ārī`;
	if (verb.type === "e") return `${verb.stem}ērī`;
	if (verb.type === "i") return `${verb.stem}īrī`;
	return `${verb.stem}ī`;
}

export function infinitivePassivePerf(
	verb: Verb6,
	gender = 0,
	plural = false,
	accusative = false,
): string {
	const end = accusative
		? plural
			? ["ōs", "ās", "a"][gender]
			: ["um", "am", "um"][gender]
		: pppGenderEnding(plural, gender);
	return `${verb.ppp}${end} esse`;
}

/** Konjunktiv Imperfekt = Infinitiv Präsens Aktiv + Personalendung (with ē before -s, -mus, -tis, -ris, -tur, -mur, -minī). */
export function conjugateSubjImpfFromInf(
	inf: string,
	person: number,
	passive = false,
): string {
	const base = inf.slice(0, -1); // strip final -e
	if (!passive) {
		const ends = ["em", "ēs", "et", "ēmus", "ētis", "ent"];
		return base + ends[person];
	}
	const ends = ["er", "ēris", "ētur", "ēmur", "ēminī", "entur"];
	return base + ends[person];
}

export function conjugateSubjImpf(
	verb: Verb6,
	person: number,
	passive = false,
): string {
	return conjugateSubjImpfFromInf(verb.inf, person, passive);
}

/** Konjunktiv Plusquamperfekt Aktiv = Perfektstamm + -isse + Endung; Passiv = PPP + essem… */
export function conjugateSubjPlusq(
	verb: Verb6,
	person: number,
	passive = false,
	gender = 0,
): string {
	if (!passive) {
		const ends = ["issem", "issēs", "isset", "issēmus", "issētis", "issent"];
		return verb.perfect + ends[person];
	}
	const part = verb.ppp + pppGenderEnding(person >= 3, gender);
	return `${part} ${ESSE_SUBJ_IMPF[person]}`;
}

/* ---------- 6. Participles: PPA (3rd decl.) and PPP (a-/o-decl.) ---------- */
const PPA_NOM_VOWEL: Record<Conjugation, string> = {
	a: "ā",
	e: "ē",
	i: "iē",
	"3": "ē",
	"3i": "iē",
};
const PPA_OBL_VOWEL: Record<Conjugation, string> = {
	a: "a",
	e: "e",
	i: "ie",
	"3": "e",
	"3i": "ie",
};

export function declinePpa(
	verb: Verb6,
	number: number,
	kase: number,
	neuter = false,
	asAdjective = false,
): string {
	const nom = `${verb.stem}${PPA_NOM_VOWEL[verb.type]}ns`;
	const base = `${verb.stem}${PPA_OBL_VOWEL[verb.type]}nt`;
	if (number === 0) {
		if (kase === 0) return nom;
		if (kase === 1) return `${base}is`;
		if (kase === 2) return `${base}ī`;
		if (kase === 3) return neuter ? nom : `${base}em`;
		return `${base}${asAdjective ? "ī" : "e"}`;
	}
	if (kase === 0 || kase === 3) return `${base}${neuter ? "ia" : "ēs"}`;
	if (kase === 1) return `${base}ium`;
	return `${base}ibus`;
}

export function declinePpaIre(number: number, kase: number, neuter = false): string {
	if (number === 0) {
		if (kase === 0) return "iēns";
		if (kase === 1) return "euntis";
		if (kase === 2) return "euntī";
		if (kase === 3) return neuter ? "iēns" : "euntem";
		return "eunte";
	}
	if (kase === 0 || kase === 3) return neuter ? "euntia" : "euntēs";
	if (kase === 1) return "euntium";
	return "euntibus";
}

const AO_ENDS: readonly (readonly string[][])[] = [
	[
		["us", "ī", "ō", "um", "ō"],
		["a", "ae", "ae", "am", "ā"],
		["um", "ī", "ō", "um", "ō"],
	],
	[
		["ī", "ōrum", "īs", "ōs", "īs"],
		["ae", "ārum", "īs", "ās", "īs"],
		["a", "ōrum", "īs", "a", "īs"],
	],
];

export function declinePpp(
	verb: Verb6,
	number: number,
	kase: number,
	gender: number,
): string {
	return verb.ppp + AO_ENDS[number][gender][kase];
}
