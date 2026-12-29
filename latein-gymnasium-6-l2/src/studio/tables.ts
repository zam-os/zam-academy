// Grammar form tables for Latein 6 (2. Fremdsprache), generated directly from
// the tested rules in forms.ts (never hand-typed drift).
import { esc } from "../practice";
import {
	CASES,
	conjugateActive6,
	conjugateIrreg6,
	declineBonus,
	declineFortis,
	declineIs,
	declineNoun6,
	declineQui,
	imperativeActive6,
	infinitivePerfActive6,
	NOUNS,
	NUMERALS_12,
	PERSONS,
	VERBS,
} from "./forms";

export interface FormTable {
	title: string;
	heads: string[];
	rows: string[][];
	note?: string;
}

const { serva, amīcus, templum, rēx, nōmen, urbs, mare } = NOUNS;
const { vocare, monere, ducere, capere, audire } = VERBS;

export const TABLES: Record<string, FormTable> = {
	aoDecl: {
		title: "1. und 2. Deklination (a- und o-Deklination)",
		heads: ["a-Dekl. (serva f.)", "o-Dekl. (amīcus m.)", "o-Dekl. (templum n.)"],
		rows: [
			...CASES.map((c, k) => [
				`${c} Sg.`,
				declineNoun6(serva, 0, k),
				declineNoun6(amīcus, 0, k),
				declineNoun6(templum, 0, k),
			]),
			...CASES.map((c, k) => [
				`${c} Pl.`,
				declineNoun6(serva, 1, k),
				declineNoun6(amīcus, 1, k),
				declineNoun6(templum, 1, k),
			]),
		],
		note: "Bei jedem Neutrum sind Nominativ und Akkusativ gleich; der Plural endet auf -a.",
	},
	decl3Cons: {
		title: "3. Deklination: konsonantische Stämme (rēx, nōmen)",
		heads: ["m./f. Sg. (rēx)", "m./f. Pl.", "n. Sg. (nōmen)", "n. Pl."],
		rows: CASES.map((c, k) => [
			c,
			declineNoun6(rēx, 0, k),
			declineNoun6(rēx, 1, k),
			declineNoun6(nōmen, 0, k),
			declineNoun6(nōmen, 1, k),
		]),
		note: "Stamm = Genitiv Singular ohne -is (rēg-, nōmin-); Abl. Sg. -e, Gen. Pl. -um.",
	},
	decl3I: {
		title: "3. Deklination: i-Stämme (urbs, mare)",
		heads: ["urbs Sg.", "urbs Pl.", "mare Sg.", "mare Pl."],
		rows: CASES.map((c, k) => [
			c,
			declineNoun6(urbs, 0, k),
			declineNoun6(urbs, 1, k),
			declineNoun6(mare, 0, k),
			declineNoun6(mare, 1, k),
		]),
		note: "urbs (2 Konsonanten vor -is): Gen. Pl. -ium; Neutra auf -e/-al/-ar (mare): Abl. Sg. -ī, Nom./Akk. Pl. -ia, Gen. Pl. -ium.",
	},
	adjAo: {
		title: "Adjektive der a-/o-Deklination (bonus, bona, bonum)",
		heads: ["Mask. Sg./Pl.", "Fem. Sg./Pl.", "Neutr. Sg./Pl."],
		rows: CASES.map((c, k) => [
			c,
			`${declineBonus(0, k, 0)} / ${declineBonus(1, k, 0)}`,
			`${declineBonus(0, k, 1)} / ${declineBonus(1, k, 1)}`,
			`${declineBonus(0, k, 2)} / ${declineBonus(1, k, 2)}`,
		]),
		note: "KNG-Kongruenz nach Kasus, Numerus und Genus – auch bei ungleichen Endungen (poēta bonus, urbs magna).",
	},
	adj3: {
		title: "Adjektive der 3. Deklination (fortis, forte — i-Stamm)",
		heads: ["m./f. Sg.", "n. Sg.", "m./f. Pl.", "n. Pl."],
		rows: CASES.map((c, k) => [
			c,
			declineFortis(0, k, false),
			declineFortis(0, k, true),
			declineFortis(1, k, false),
			declineFortis(1, k, true),
		]),
		note: "Adjektive der 3. Deklination haben Abl. Sg. -ī, Gen. Pl. -ium und Ntr. Pl. -ia.",
	},
	personalPron: {
		title: "Personalpronomina & Reflexivpronomen sē",
		heads: ["ich (ego)", "du (tū)", "wir (nōs)", "ihr (vōs)", "sich (refl.)"],
		rows: [
			["Nom.", "ego", "tū", "nōs", "vōs", "—"],
			["Gen.", "meī", "tuī", "nostrī / nostrum", "vestrī / vestrum", "suī"],
			["Dat.", "mihi", "tibi", "nōbīs", "vōbīs", "sibi"],
			["Akk.", "mē", "tē", "nōs", "vōs", "sē"],
			["Abl.", "mē (mēcum)", "tē (tēcum)", "nōbīs (nōbīscum)", "vōbīs (vōbīscum)", "sē (sēcum)"],
		],
	},
	isEaId: {
		title: "Demonstrativ-/Personalpronomen is, ea, id",
		heads: ["m. Sg./Pl.", "f. Sg./Pl.", "n. Sg./Pl."],
		rows: CASES.map((c, k) => [
			c,
			`${declineIs(0, k, 0)} / ${declineIs(1, k, 0)}`,
			`${declineIs(0, k, 1)} / ${declineIs(1, k, 1)}`,
			`${declineIs(0, k, 2)} / ${declineIs(1, k, 2)}`,
		]),
		note: "suus/sē = Rückbezug aufs Satzsubjekt; eius/eōrum/eārum = Besitz einer anderen Person.",
	},
	numerals12: {
		title: "Zahlen 1–12: Römische Zeichen, Kardinalia & Ordinalia",
		heads: ["Zeichen", "Kardinalzahl", "Ordinalzahl"],
		rows: NUMERALS_12.map((n) => [String(n.n), n.roman, n.card, n.ord]),
		note: "Dekliniert werden nur ūnus (1), duo (2) und trēs/tria (3); ab quattuor (4) unveränderlich. IV = 5 − 1, IX = 10 − 1.",
	},
	presImp: {
		title: "Präsens Aktiv & Imperativ I (alle 5 Konjugationen)",
		heads: ["a- (vocāre)", "e- (monēre)", "kons. (dūcere)", "gem. (capere)", "i- (audīre)"],
		rows: [
			...PERSONS.map((p, i) => [
				p,
				conjugateActive6(vocare, 0, i),
				conjugateActive6(monere, 0, i),
				conjugateActive6(ducere, 0, i),
				conjugateActive6(capere, 0, i),
				conjugateActive6(audire, 0, i),
			]),
			[
				"Imp. Sg. / Pl.",
				`${imperativeActive6(vocare, false)} / ${imperativeActive6(vocare, true)}`,
				`${imperativeActive6(monere, false)} / ${imperativeActive6(monere, true)}`,
				`${imperativeActive6(ducere, false)} / ${imperativeActive6(ducere, true)}`,
				`${imperativeActive6(capere, false)} / ${imperativeActive6(capere, true)}`,
				`${imperativeActive6(audire, false)} / ${imperativeActive6(audire, true)}`,
			],
		],
		note: "Kurze Imperative ohne -e: dūc, dīc, fac! Plural der kons./gem. Konjugation mit -i-: dūcite, capite.",
	},
	impfAct: {
		title: "Imperfekt Aktiv (-ba- / -ēba- / -iēba-)",
		heads: ["vocāre", "monēre", "dūcere", "capere", "audīre"],
		rows: PERSONS.map((p, i) => [
			p,
			conjugateActive6(vocare, 1, i),
			conjugateActive6(monere, 1, i),
			conjugateActive6(ducere, 1, i),
			conjugateActive6(capere, 1, i),
			conjugateActive6(audire, 1, i),
		]),
		note: "Das Imperfekt schildert Dauer, Gewohnheit und Hintergrund der Erzählung.",
	},
	perfAct: {
		title: "Perfekt Aktiv (Perfektstamm + -ī, -istī, -it, -imus, -istis, -ērunt)",
		heads: ["vocāre (v)", "monēre (u)", "dūcere (s)", "capere (Dehn.)", "currere (Redupl.)"],
		rows: [
			...PERSONS.map((p, i) => [
				p,
				conjugateActive6(vocare, 2, i),
				conjugateActive6(monere, 2, i),
				conjugateActive6(ducere, 2, i),
				conjugateActive6(capere, 2, i),
				conjugateActive6(VERBS.currere, 2, i),
			]),
			[
				"Inf. Perf. Akt.",
				infinitivePerfActive6(vocare),
				infinitivePerfActive6(monere),
				infinitivePerfActive6(ducere),
				infinitivePerfActive6(capere),
				infinitivePerfActive6(VERBS.currere),
			],
		],
		note: "6. Perfektart = Stammperfekt ohne Veränderung (z. B. dēfendō → dēfendī).",
	},
	plusqFut: {
		title: "Plusquamperfekt, Futur I & Futur II Aktiv",
		heads: ["Plusq. (vocāre)", "Fut. I (vocāre)", "Fut. I (dūcere)", "Fut. I (audīre)", "Fut. II (vocāre)"],
		rows: PERSONS.map((p, i) => [
			p,
			conjugateActive6(vocare, 3, i),
			conjugateActive6(vocare, 4, i),
			conjugateActive6(ducere, 4, i),
			conjugateActive6(audire, 4, i),
			conjugateActive6(vocare, 5, i),
		]),
		note: "Futur I: a-/e-Konj. mit -bō/-bi-/-bu-; kons./gem./i-Konj. mit -am/-ēs/-et/-ēmus/-ētis/-ent.",
	},
	irregPres: {
		title: "Sonderverben im Präsens: esse, posse, velle, nōlle, mālle, īre",
		heads: ["esse", "posse", "velle", "nōlle", "mālle", "īre"],
		rows: PERSONS.map((p, i) => [
			p,
			conjugateIrreg6("esse", 0, i),
			conjugateIrreg6("posse", 0, i),
			conjugateIrreg6("velle", 0, i),
			conjugateIrreg6("nolle", 0, i),
			conjugateIrreg6("malle", 0, i),
			conjugateIrreg6("ire", 0, i),
		]),
		note: "Verbot im Imperativ: nōlī / nōlīte + Infinitiv (z. B. Nōlīte timēre!).",
	},
	irregPastFut: {
		title: "Sonderverben in Imperfekt, Perfekt & Futur I",
		heads: ["esse", "posse", "velle", "īre"],
		rows: [
			["Impf. 1. Sg.", conjugateIrreg6("esse", 1, 0), conjugateIrreg6("posse", 1, 0), conjugateIrreg6("velle", 1, 0), conjugateIrreg6("ire", 1, 0)],
			["Impf. 3. Pl.", conjugateIrreg6("esse", 1, 5), conjugateIrreg6("posse", 1, 5), conjugateIrreg6("velle", 1, 5), conjugateIrreg6("ire", 1, 5)],
			["Perf. 1. Sg.", conjugateIrreg6("esse", 2, 0), conjugateIrreg6("posse", 2, 0), conjugateIrreg6("velle", 2, 0), conjugateIrreg6("ire", 2, 0)],
			["Perf. 3. Pl.", conjugateIrreg6("esse", 2, 5), conjugateIrreg6("posse", 2, 5), conjugateIrreg6("velle", 2, 5), conjugateIrreg6("ire", 2, 5)],
			["Fut. I 1. Sg.", conjugateIrreg6("esse", 4, 0), conjugateIrreg6("posse", 4, 0), conjugateIrreg6("velle", 4, 0), conjugateIrreg6("ire", 4, 0)],
			["Fut. I 3. Pl.", conjugateIrreg6("esse", 4, 5), conjugateIrreg6("posse", 4, 5), conjugateIrreg6("velle", 4, 5), conjugateIrreg6("ire", 4, 5)],
		],
	},
	relQui: {
		title: "Relativpronomen quī, quae, quod",
		heads: ["m. Sg./Pl.", "f. Sg./Pl.", "n. Sg./Pl."],
		rows: CASES.map((c, k) => [
			c,
			`${declineQui(0, k, 0)} / ${declineQui(1, k, 0)}`,
			`${declineQui(0, k, 1)} / ${declineQui(1, k, 1)}`,
			`${declineQui(0, k, 2)} / ${declineQui(1, k, 2)}`,
		]),
		note: "Genus und Numerus kommen vom Bezugswort; der Kasus ergibt sich aus der Aufgabe im Relativsatz.",
	},
	aciTime: {
		title: "Aktiver AcI: Gleichzeitigkeit & Vorzeitigkeit",
		heads: ["Inf. Präsens (gleichzeitig)", "Inf. Perfekt -isse (vorzeitig)"],
		rows: [
			["Kopfverb Präsens (sciunt)", "rēgem urbem servāre → dass er rettet", "rēgem urbem servāvisse → dass er gerettet hat"],
			["Kopfverb Vergangenheit (scīvērunt)", "rēgem urbem servāre → dass er rettete", "rēgem urbem servāvisse → dass er gerettet hatte"],
		],
		note: "Im AcI wird der Subjektsakkusativ im deutschen dass-Satz zum Nominativ-Subjekt.",
	},
};

export type TableId = keyof typeof TABLES;

export const LESSON_TABLES: Record<string, TableId[]> = {
	"l6-a-o-deklination": ["aoDecl"],
	"l6-dritte-deklination": ["decl3Cons", "decl3I"],
	"l6-adjektive-kng": ["adjAo", "adj3"],
	"l6-pronomina": ["personalPron", "isEaId"],
	"l6-numeralia": ["numerals12"],
	"l6-praesens-imperativ": ["presImp"],
	"l6-imperfekt": ["impfAct"],
	"l6-perfekt": ["perfAct"],
	"l6-plusquamperfekt-futur": ["plusqFut"],
	"l6-unregelmaessige-verben": ["irregPres", "irregPastFut"],
	"l6-relativsatz": ["relQui"],
	"l6-aci-grundbau": ["aciTime"],
	"l6-aci-zeitverhaeltnisse": ["aciTime", "perfAct"],
};

export function tableHtml(id: TableId): string {
	const t = TABLES[id];
	return `<details class="form-table"><summary>${esc(t.title)}</summary><div class="table-wrap"><table class="forms"><thead><tr><th></th>${t.heads.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${t.rows.map((row) => `<tr><th>${esc(row[0])}</th>${row.slice(1).map((cell) => `<td lang="la">${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${t.note ? `<p class="small">${esc(t.note)}</p>` : ""}</details>`;
}

export const tablesHtml = (ids: TableId[] = Object.keys(TABLES) as TableId[]): string =>
	ids.map(tableHtml).join("");
