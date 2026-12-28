// Form tables for Grade 6 memo cards and the reference page.
// Every paradigm is computed from the tested rules in forms.ts.
import {
	ADJ3,
	CASES,
	conjugateActive,
	conjugateIre,
	conjugateIreSubj,
	conjugatePassive,
	conjugateSubjImpf,
	conjugateSubjImpfFromInf,
	conjugateSubjPlusq,
	declineAdj3,
	declinePpa,
	declinePpaIre,
	declinePpp,
	declinePronoun,
	infinitivePassivePerf,
	infinitivePassivePres,
	KEY_NUMERALS,
	PERSONS,
	type PronounId,
	TENSES,
	VERBS6,
} from "./forms";

interface FormTable {
	title: string;
	heads: string[];
	/** First cell is the German row header; remaining cells are Latin. */
	rows: string[][];
}

const pronounTable = (title: string, id: PronounId): FormTable => ({
	title,
	heads: ["Sg. m.", "Sg. f.", "Sg. n.", "Pl. m.", "Pl. f.", "Pl. n."],
	rows: CASES.map((label, k) => [
		label,
		declinePronoun(id, 0, k, 0),
		declinePronoun(id, 0, k, 1),
		declinePronoun(id, 0, k, 2),
		declinePronoun(id, 1, k, 0),
		declinePronoun(id, 1, k, 1),
		declinePronoun(id, 1, k, 2),
	]),
});

const { vocare, videre, audire, mittere, capere, servare } = VERBS6;
const MODEL_VERBS = [vocare, videre, audire, mittere, capere];

export const TABLES = {
	adj3: {
		title: "3. Deklination: dīves, pauper, vetus vs. gravis",
		heads: ["dīves (kons.)", "pauper (kons.)", "vetus (kons.)", "gravis (i-Stamm)"],
		rows: [
			...CASES.map((label, k) => [
				`${label} Sg.`,
				declineAdj3(ADJ3.dives, 0, k),
				declineAdj3(ADJ3.pauper, 0, k),
				declineAdj3(ADJ3.vetus, 0, k),
				declineAdj3(ADJ3.gravis, 0, k),
			]),
			[
				"Nom./Akk. Pl. n.",
				"–",
				"–",
				declineAdj3(ADJ3.vetus, 1, 0, true),
				declineAdj3(ADJ3.gravis, 1, 0, true),
			],
			[
				"Genitiv Pl.",
				declineAdj3(ADJ3.dives, 1, 1),
				declineAdj3(ADJ3.pauper, 1, 1),
				declineAdj3(ADJ3.vetus, 1, 1),
				declineAdj3(ADJ3.gravis, 1, 1),
			],
		],
	},
	hic: pronounTable("hic, haec, hoc (dieser hier)", "hic"),
	ille: pronounTable("ille, illa, illud (jener dort)", "ille"),
	iste: pronounTable("iste, ista, istud (dieser da)", "iste"),
	idem: pronounTable("īdem, eadem, idem (derselbe)", "idem"),
	ipse: pronounTable("ipse, ipsa, ipsum (selbst)", "ipse"),
	numerals1000: {
		title: "Römische Zahlen bis 1000 und mīlia",
		heads: ["Zeichen", "Latein", "Hinweis"],
		rows: KEY_NUMERALS.map(([arabic, roman, latin, note]) => [
			String(arabic),
			roman,
			latin,
			note,
		]),
	},
	ire: {
		title: "īre (gehen) in allen 6 Tempora Indikativ + Konjunktiv",
		heads: [...TENSES, "Konj. Impf.", "Konj. Plusq."],
		rows: PERSONS.map((label, p) => [
			label,
			...TENSES.map((_, t) => conjugateIre(t, p)),
			conjugateIreSubj("impf", p),
			conjugateIreSubj("plusq", p),
		]),
	},
	passivPres: {
		title: "Passiv am Präsensstamm (Präsens)",
		heads: ["vocāre (a)", "vidēre (e)", "audīre (i)", "mittere (kons.)", "capere (kurz-i)"],
		rows: PERSONS.map((label, p) => [
			label,
			...MODEL_VERBS.map((v) => conjugatePassive(v, 0, p)),
		]),
	},
	passivImpfFut: {
		title: "Passiv: Imperfekt und Futur I (vocāre & mittere)",
		heads: ["vocāre Impf.", "vocāre Fut. I", "mittere Impf.", "mittere Fut. I"],
		rows: PERSONS.map((label, p) => [
			label,
			conjugatePassive(vocare, 1, p),
			conjugatePassive(vocare, 2, p),
			conjugatePassive(mittere, 1, p),
			conjugatePassive(mittere, 2, p),
		]),
	},
	passivPerf: {
		title: "Passiv am Perfektstamm: PPP + esse (servāre, m. / f.)",
		heads: ["Perf. Pass. (m.)", "Perf. Pass. (f.)", "Plusq. Pass. (m.)", "Fut. II Pass. (m.)"],
		rows: PERSONS.map((label, p) => [
			label,
			conjugatePassive(servare, 3, p, 0),
			conjugatePassive(servare, 3, p, 1),
			conjugatePassive(servare, 4, p, 0),
			conjugatePassive(servare, 5, p, 0),
		]),
	},
	passivInf: {
		title: "Infinitive Aktiv und Passiv (für den AcI)",
		heads: ["Inf. Präs. Akt.", "Inf. Präs. Pass.", "Inf. Perf. Pass. (Nom.)", "Inf. Perf. Pass. (AcI Akk.)"],
		rows: MODEL_VERBS.map((v) => [
			v.german,
			v.inf,
			infinitivePassivePres(v),
			infinitivePassivePerf(v, 0, false, false),
			infinitivePassivePerf(v, 0, false, true),
		]),
	},
	konjImpf: {
		title: "Konjunktiv Imperfekt Aktiv und Passiv (Infinitiv + Endung)",
		heads: ["vocāre Akt.", "vocāre Pass.", "capere Akt.", "capere Pass.", "esse"],
		rows: PERSONS.map((label, p) => [
			label,
			conjugateSubjImpf(vocare, p, false),
			conjugateSubjImpf(vocare, p, true),
			conjugateSubjImpf(capere, p, false),
			conjugateSubjImpf(capere, p, true),
			conjugateSubjImpfFromInf("esse", p, false),
		]),
	},
	konjPlusq: {
		title: "Konjunktiv Plusquamperfekt Aktiv und Passiv",
		heads: ["vocāre Akt.", "vocāre Pass. (m.)", "mittere Akt.", "mittere Pass. (f.)"],
		rows: PERSONS.map((label, p) => [
			label,
			conjugateSubjPlusq(vocare, p, false),
			conjugateSubjPlusq(vocare, p, true, 0),
			conjugateSubjPlusq(mittere, p, false),
			conjugateSubjPlusq(mittere, p, true, 1),
		]),
	},
	ppa: {
		title: "Partizip Präsens Aktiv (PPA): vocāns, capiēns, iēns",
		heads: ["vocāns (m./f.)", "vocāns (n.)", "capiēns (m./f.)", "iēns (īre)"],
		rows: [
			...CASES.map((label, k) => [
				`${label} Sg.`,
				declinePpa(vocare, 0, k, false),
				declinePpa(vocare, 0, k, true),
				declinePpa(capere, 0, k, false),
				declinePpaIre(0, k, false),
			]),
			[
				"Nom./Akk. Pl.",
				declinePpa(vocare, 1, 0, false),
				declinePpa(vocare, 1, 0, true),
				declinePpa(capere, 1, 0, false),
				declinePpaIre(1, 0, false),
			],
			[
				"Genitiv Pl.",
				declinePpa(vocare, 1, 1, false),
				declinePpa(vocare, 1, 1, true),
				declinePpa(capere, 1, 1, false),
				declinePpaIre(1, 1, false),
			],
		],
	},
	ppp: {
		title: "Partizip Perfekt Passiv (PPP): vocātus, -a, -um & Stammformen",
		heads: ["Sg. m.", "Sg. f.", "Sg. n.", "Pl. m.", "Pl. f.", "Pl. n."],
		rows: CASES.map((label, k) => [
			label,
			declinePpp(vocare, 0, k, 0),
			declinePpp(vocare, 0, k, 1),
			declinePpp(vocare, 0, k, 2),
			declinePpp(vocare, 1, k, 0),
			declinePpp(vocare, 1, k, 1),
			declinePpp(vocare, 1, k, 2),
		]),
	},
	stammformen: {
		title: "Vier Stammformen der Modellverben (Präs., Inf., Perf., PPP)",
		heads: ["1. Sg. Präs.", "Infinitiv", "1. Sg. Perf.", "PPP"],
		rows: [
			...MODEL_VERBS.map((v) => [
				v.german,
				conjugateActive(v, 0, 0),
				v.inf,
				conjugateActive(v, 3, 0),
				`${v.ppp}us, -a, -um`,
			]),
			["gehen", "eō", "īre", "iī (īvī)", "itum (Part.: iēns, euntis)"],
		],
	},
} satisfies Record<string, FormTable>;

export type TableId = keyof typeof TABLES;

/** Which form tables open directly on a lesson's Merkkarte. */
export const LESSON_TABLES: Record<string, TableId[]> = {
	"l6-dritte-deklination-adjektive": ["adj3"],
	"l6-demonstrativa-hic-ille-iste": ["hic", "ille", "iste"],
	"l6-idem-ipse": ["idem", "ipse"],
	"l6-numeralia-1000": ["numerals1000"],
	"l6-stammformen-ire": ["ire", "stammformen"],
	"l6-genus-verbi-passiv-praesens": ["passivPres", "passivImpfFut", "passivInf"],
	"l6-passiv-perfektstamm": ["passivPerf", "passivInf"],
	"l6-konjunktiv-imperfekt": ["konjImpf"],
	"l6-konjunktiv-plusquamperfekt": ["konjPlusq"],
	"l6-partizip-praesens-aktiv": ["ppa"],
	"l6-partizip-perfekt-passiv": ["ppp", "stammformen"],
	"l6-konjunktiv-irrealis": ["konjImpf", "konjPlusq"],
	"l6-final-konsekutiv-ut": ["konjImpf"],
	"l6-cum-nebensaetze": ["konjImpf", "konjPlusq"],
	"l6-passiver-aci": ["passivInf"],
	"l6-participium-coniunctum": ["ppa", "ppp"],
	"l6-lernstrategien-pruefung": ["stammformen"],
};

const cell = (form: string): string =>
	`<td${/^[–-]$|^\d+$/.test(form) ? "" : ' lang="la"'}>${form}</td>`;

function tableHtml(id: TableId): string {
	const { title, heads, rows }: FormTable = TABLES[id];
	return `<details class="form-table"><summary>${title}</summary><div class="table-scroll" tabindex="0" role="group" aria-label="${title}"><table class="forms"><caption>${title}</caption><thead><tr><td></td>${heads.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(([head, ...cells]) => `<tr><th scope="row">${head}</th>${cells.map(cell).join("")}</tr>`).join("")}</tbody></table></div></details>`;
}

export const tablesHtml = (
	ids: TableId[] = Object.keys(TABLES) as TableId[],
): string => ids.map(tableHtml).join("");
