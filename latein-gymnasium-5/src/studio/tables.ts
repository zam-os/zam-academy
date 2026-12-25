// The form tables for the memo cards and the reference page. Regular forms and
// the five irregular verbs come from the rules in forms.ts.
import {
	CASES,
	conjugate,
	conjugateIrregular,
	decline,
	IRREGULAR,
	type Irregular,
	NOUNS,
	type Noun,
	PERSONS,
	TENSES,
	VERBS,
	type Verb,
} from "./forms";
import { NUMBERS } from "./scenes/pantheon";

interface FormTable {
	title: string;
	heads: string[];
	/** The first cell names the row in German, the others are Latin. */
	rows: string[][];
}
/** Rows written out by hand: "Nominativ: ego tū"; a cell with a space uses "_". */
const byHand = (...lines: string[]): string[][] =>
	lines.map((line) => {
		const [head, forms] = line.split(": ");
		return [head, ...forms.split(" ").map((form) => form.replaceAll("_", " "))];
	});
const nouns = (title: string, list: Noun[], number: number): FormTable => ({
	title,
	heads: list.map((n) => n.german),
	rows: CASES.map((name, i) => [name, ...list.map((n) => decline(n, number, i))]),
});
const tenses = (title: string, form: (tense: number, person: number) => string): FormTable => ({
	title,
	heads: [...TENSES],
	rows: PERSONS.map((name, p) => [name, ...TENSES.map((_, t) => form(t, p))]),
});
const { amica, amicus, donum, rex, civis, nomen, manus, dies } = NOUNS;
const verbs = Object.values(VERBS) as Verb[];
const irregular = Object.values(IRREGULAR) as Irregular[];

export const TABLES = {
	ao1: nouns("a- und o-Deklination, Singular", [amica, amicus, donum], 0),
	ao2: nouns("a- und o-Deklination, Plural", [amica, amicus, donum], 1),
	third1: nouns("3. Deklination, Singular", [rex, civis, nomen], 0),
	third2: nouns("3. Deklination, Plural", [rex, civis, nomen], 1),
	ue1: nouns("u- und e-Deklination, Singular", [manus, dies], 0),
	ue2: nouns("u- und e-Deklination, Plural", [manus, dies], 1),
	adjectives: {
		title: "Adjektive im Nominativ",
		heads: ["männlich", "weiblich", "sächlich", "Stamm"],
		rows: byHand(
			"gut: bonus bona bonum bon-",
			"schön: pulcher pulchra pulchrum pulchr-",
			"tapfer: fortis fortis forte fort-",
			"scharf: ācer ācris ācre ācr-",
			"glücklich: fēlīx fēlīx fēlīx fēlīc-",
		),
	},
	fortis: {
		title: "fortis (tapfer) in allen Fällen",
		heads: ["m. und f.", "n.", "Plural m. und f.", "Plural n."],
		rows: byHand(
			"Nominativ: fortis forte fortēs fortia",
			"Genitiv: fortis fortis fortium fortium",
			"Dativ: fortī fortī fortibus fortibus",
			"Akkusativ: fortem forte fortēs fortia",
			"Ablativ: fortī fortī fortibus fortibus",
		),
	},
	personal: {
		title: "Personal- und Reflexivpronomen",
		heads: ["ich", "du", "wir", "ihr", "sich"],
		rows: byHand(
			"Nominativ: ego tū nōs vōs –",
			"Genitiv: meī tuī nostrī vestrī suī",
			"Dativ: mihi tibi nōbīs vōbīs sibi",
			"Akkusativ: mē tē nōs vōs sē",
			"Ablativ: mē tē nōbīs vōbīs sē",
		),
	},
	possessive: {
		title: "Possessivpronomen",
		heads: ["männlich", "weiblich", "sächlich"],
		rows: byHand(
			"mein: meus mea meum",
			"dein: tuus tua tuum",
			"sein, ihr (eigenes): suus sua suum",
			"unser: noster nostra nostrum",
			"euer: vester vestra vestrum",
		),
	},
	is: {
		title: "is, ea, id (er, sie, es)",
		heads: ["m.", "f.", "n.", "Plural m.", "Plural f.", "Plural n."],
		rows: byHand(
			"Nominativ: is ea id eī eae ea",
			"Genitiv: eius eius eius eōrum eārum eōrum",
			"Dativ: eī eī eī eīs eīs eīs",
			"Akkusativ: eum eam id eōs eās ea",
			"Ablativ: eō eā eō eīs eīs eīs",
		),
	},
	qui: {
		title: "quī, quae, quod (der, die, das)",
		heads: ["m.", "f.", "n.", "Plural m.", "Plural f.", "Plural n."],
		rows: byHand(
			"Nominativ: quī quae quod quī quae quae",
			"Genitiv: cuius cuius cuius quōrum quārum quōrum",
			"Dativ: cui cui cui quibus quibus quibus",
			"Akkusativ: quem quam quod quōs quās quae",
			"Ablativ: quō quā quō quibus quibus quibus",
		),
	},
	numbers: {
		title: "Zahlen von 1 bis 12",
		heads: ["wie viele?", "der Wievielte?"],
		rows: NUMBERS.map(([sign, cardinal, ordinal]) => [sign, cardinal, ordinal]),
	},
	present: {
		title: "Verben im Präsens",
		heads: ["rufen", "sehen", "hören", "schicken", "fangen"],
		rows: PERSONS.map((name, p) => [name, ...verbs.map((v) => conjugate(v, 0, p))]),
	},
	commands: {
		title: "Infinitive und Befehle",
		heads: ["Infinitiv", "Befehl (du)", "Befehl (ihr)", "Infinitiv Perfekt"],
		rows: byHand(
			"rufen: vocāre vocā! vocāte! vocāvisse",
			"sehen: vidēre vidē! vidēte! vīdisse",
			"hören: audīre audī! audīte! audīvisse",
			"schicken: mittere mitte! mittite! mīsisse",
			"fangen: capere cape! capite! cēpisse",
			"sein: esse es! este! fuisse",
			"nicht wollen: nōlle nōlī! nōlīte! nōluisse",
		),
	},
	irregular: {
		title: "esse, posse, velle, nōlle, mālle im Präsens",
		heads: irregular.map((v) => v.german),
		rows: PERSONS.map((name, p) => [name, ...irregular.map((v) => conjugateIrregular(v, 0, p))]),
	},
	esse: tenses("esse (sein) in allen Zeiten", (t, p) => conjugateIrregular(IRREGULAR.esse, t, p)),
	posse: tenses("posse (können) in allen Zeiten", (t, p) => conjugateIrregular(IRREGULAR.posse, t, p)),
	velle: tenses("velle (wollen) in allen Zeiten; ebenso nōlle und mālle", (t, p) => conjugateIrregular(IRREGULAR.velle, t, p)),
	vocare: tenses("vocāre (rufen) in allen Zeiten", (t, p) => conjugate(VERBS.vocare, t, p)),
	mittere: tenses("mittere (schicken) in allen Zeiten", (t, p) => conjugate(VERBS.mittere, t, p)),
} satisfies Record<string, FormTable>;
export type TableId = keyof typeof TABLES;

/** Which tables a child can open on the memo card of a lesson. */
export const LESSON_TABLES: Record<string, TableId[]> = {
	"l5-a-o-deklination": ["ao1", "ao2"],
	"l5-dritte-deklination": ["third1", "third2"],
	"l5-u-e-deklination": ["ue1", "ue2"],
	"l5-adjektive-kng": ["adjectives", "fortis"],
	"l5-pronomina": ["personal", "possessive", "is", "qui"],
	"l5-numeralia": ["numbers"],
	"l5-praesens-konjugationen": ["present", "commands"],
	"l5-esse-posse-velle": ["irregular", "esse", "posse", "velle"],
	"l5-imperfekt-futur1": ["vocare", "mittere"],
	"l5-perfektbildung": ["vocare", "mittere"],
	"l5-plusquamperfekt-futur2": ["vocare", "mittere"],
};

const cell = (form: string): string =>
	`<td${/^[–-]$/.test(form) ? "" : ' lang="la"'}>${form}</td>`;
function tableHtml(id: TableId): string {
	const { title, heads, rows }: FormTable = TABLES[id];
	return `<details class="form-table"><summary>${title}</summary><div class="table-scroll" tabindex="0" role="group" aria-label="${title}"><table class="forms"><caption>${title}</caption><thead><tr><td></td>${heads.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(([head, ...cells]) => `<tr><th scope="row">${head}</th>${cells.map(cell).join("")}</tr>`).join("")}</tbody></table></div></details>`;
}
/** The tables of one lesson, or all of them for the reference page. */
export const tablesHtml = (
	ids: TableId[] = Object.keys(TABLES) as TableId[],
): string => ids.map(tableHtml).join("");
