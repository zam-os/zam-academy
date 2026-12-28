// Stage 3 (Verben: Passiv, Konjunktiv & Partizipien — Thermae): 6 reactive scenes.
// Every displayed Latin form is derived directly from forms.ts!
import {
	VERBS6,
	conjugateActive,
	conjugatePassive,
	conjugateSubjImpfFromInf,
	conjugateSubjPlusq,
	declinePpa,
	declinePpaIre,
	declinePpp,
} from "../forms";
import { BLUE, GREEN, INK, PURPLE, RED, TEAL, label } from "./ink";
import { type Picture, at, when } from "./picture";
import { arrow, text } from "./props";
import {
	banner,
	chain,
	cypress,
	person,
	shield,
	sign,
	site,
	slab,
	spear,
	square,
	temple,
} from "./rome";

const { defendere, servare, vocare, mittere, capere } = VERBS6;

/* ---------- 11. l6-genus-verbi-passiv-praesens ---------- */
const PASS_TENSE_NAME = ["Präsens", "Imperfekt", "Futur I"] as const;

export const passivPresScene: Picture = {
	label: "Aktiv und Passiv am Präsensstamm: Der Handlungspfeil dreht sich zwischen Soldat und Stadt um.",
	art: `${square("#a8d6ec")}
	${person("miles", 156, 366, 0.96, { holds: at(-34, -90, shield()) + at(44, -92, spear, 0.72) })}
	${at(656, 320, temple(164, 126), 0.9)}
	${[0, 1].flatMap((v) =>
		[0, 1, 2].map((t) => {
			const pass = v === 1;
			const form = pass
				? conjugatePassive(defendere, t, 2)
				: conjugateActive(defendere, t, 2);
			return when(
				`v${v}+t${t}`,
				`${at(400, 62, banner(pass ? `Passiv · ${PASS_TENSE_NAME[t]}` : `Aktiv · ${PASS_TENSE_NAME[t]}`, pass ? "verb" : "nom", 36))}
				${pass ? arrow(540, 198, 252, 198, RED, 9) : arrow(252, 198, 540, 198, BLUE, 9)}
				${at(400, 146, slab(form, pass ? RED : BLUE, "#fff", 44))}
				${label(400, 344, pass ? "Urbs ā mīlite …" : "Mīles urbem …", "#fffdf6", INK, 36)}`,
			);
		}),
	).join("")}`,
};

/* ---------- 12. l6-passiv-perfektstamm ---------- */
const PERF_SUBJ: readonly [subj: string, personIdx: number, gender: number][] = [
	["Cīvis", 2, 0],
	["Fēminae", 5, 1],
	["Templum", 2, 2],
];
const PERF_TENSE_TAG = ["Perfekt Passiv", "Plusq. Passiv", "Futur II Passiv"] as const;

export const passivPerfScene: Picture = {
	label: "Baukasten für das Perfektstamm-Passiv: KNG-angepasstes PPP verbindet sich mit einer Form von esse.",
	art: `${site("#a9d6ec")}${at(96, 316, cypress, 0.85)}${at(712, 316, cypress, 0.85)}
	${PERF_SUBJ.flatMap(([subj, pIdx, gender], g) =>
		[0, 1, 2].map((t) => {
			const [ppp, aux] = conjugatePassive(servare, t + 3, pIdx, gender).split(" ");
			return when(
				`g${g}+t${t}`,
				`${at(400, 60, banner(PERF_TENSE_TAG[t], t === 0 ? "verb" : t === 1 ? "dat" : "abl", 36))}
				${at(400, 182, chain([[subj], [ppp, RED], [aux, BLUE]], 46))}
				${label(400, 294, `${subj} ↔ ${ppp} (KNG!)`, "#fffdf6", GREEN, 36)}`,
			);
		}),
	).join("")}`,
};

/* ---------- 13. l6-konjunktiv-imperfekt ---------- */
const KONJ_INFS = ["vocāre", "capere", "posse", "īre"] as const;
const KONJ_PERSONS = [0, 2, 5] as const;
const KONJ_ENDS = ["-m", "-t", "-nt"] as const;

export const konjImpfScene: Picture = {
	label: "Bauplan Konjunktiv Imperfekt: An den vollständigen Infinitiv Präsens klickt die Personalendung an.",
	art: `${site("#a8d6ec")}${at(96, 316, cypress, 0.85)}${at(712, 316, cypress, 0.85)}
	${at(400, 60, banner("Infinitiv + Endung", "verb", 36))}
	${KONJ_INFS.flatMap((inf, v) =>
		KONJ_PERSONS.map((pIdx, p) => {
			const form = conjugateSubjImpfFromInf(inf, pIdx, false);
			return when(
				`v${v}+p${p}`,
				`${at(400, 162, chain([[inf], [KONJ_ENDS[p], RED]], 50))}
				${label(400, 286, `= ${form}`, "#fffdf6", BLUE, 46)}`,
			);
		}),
	).join("")}`,
};

/* ---------- 14. l6-konjunktiv-plusquamperfekt ---------- */
const PLUSQ_MODES: readonly [
	label: string,
	verb: typeof vocare | typeof mittere,
	passive: boolean,
	gender: number,
][] = [
	["Aktiv · vocāre", vocare, false, 0],
	["Aktiv · mittere", mittere, false, 0],
	["Passiv · vocāre (m.)", vocare, true, 0],
	["Passiv · mittere (f.)", mittere, true, 1],
];
const PLUSQ_PERSONS = [0, 2, 5] as const;

export const konjPlusqScene: Picture = {
	label: "Bauplan Konjunktiv Plusquamperfekt: Aktiv mit -isse + Endung, Passiv mit PPP + essem/esset/essent.",
	art: `${site("#a8d6ec")}${at(96, 316, cypress, 0.85)}${at(712, 316, cypress, 0.85)}
	${PLUSQ_MODES.flatMap(([tag, verb, passive, gender], m) =>
		PLUSQ_PERSONS.map((pIdx, p) => {
			const form = conjugateSubjPlusq(verb, pIdx, passive, gender);
			const parts: [string, string?][] = passive
				? form.split(" ").map((w, i): [string, string?] => [w, i === 0 ? RED : BLUE])
				: [[`${verb.perfect}-`, BLUE], [form.slice(verb.perfect.length), RED]];
			return when(
				`m${m}+p${p}`,
				`${at(400, 60, banner(tag, passive ? "verb" : "nom", 36))}
				${at(400, 178, chain(parts, 48))}
				${label(400, 294, passive ? "PPP (KNG) + Konj. Impf. esse" : "Perfektstamm + -isse- + Endung", "#fffdf6", INK, 36)}`,
			);
		}),
	).join("")}`,
};

/* ---------- 15. l6-partizip-praesens-aktiv ---------- */
const PPA_CASES: readonly [num: number, kase: number, name: string][] = [
	[0, 0, "Nom. Sg."],
	[0, 3, "Akk. Sg. m./f."],
	[1, 0, "Nom./Akk. Pl."],
	[1, 1, "Gen. Pl. (-ium)"],
];

export const ppaScene: Picture = {
	label: "Formenmaschine für das Partizip Präsens Aktiv (PPA): vocāns, capiēns und iēns/euntis nach der 3. Deklination.",
	art: `${square("#a8d6ec")}
	${person("lucia", 140, 366, 0.96, { mood: "sing", right: [48, -110, 56, -132] })}
	<rect x="256" y="46" width="486" height="300" rx="18" fill="#fffdf6" stroke="#b99f6f" stroke-width="5"/>
	${[0, 1, 2].flatMap((v) =>
		PPA_CASES.map(([num, kase, name], k) => {
			const form =
				v === 0
					? declinePpa(vocare, num, kase)
					: v === 1
						? declinePpa(capere, num, kase)
						: declinePpaIre(num, kase);
			const col = v === 2 ? RED : v === 1 ? PURPLE : BLUE;
			return when(
				`v${v}+k${k}`,
				`${at(499, 98, banner(v === 2 ? "īre: iēns → eunt-" : v === 1 ? "kurz-i: -iēns" : "a-Konj.: -āns", v === 2 ? "verb" : v === 1 ? "dat" : "nom", 36))}
				${at(499, 198, slab(form, col, "#fff", 52))}
				${label(499, 294, `${name} · aktiv`, "#f7f1e3", INK, 36)}`,
			);
		}),
	).join("")}`,
};

/* ---------- 16. l6-partizip-perfekt-passiv ---------- */
const PPP_NOUNS: readonly [sg: string, pl: string, gender: number][] = [
	["mīles", "mīlitēs", 0],
	["urbs", "urbēs", 1],
	["oppidum", "oppida", 2],
];

export const pppScene: Picture = {
	label: "Partizip Perfekt Passiv (PPP): KNG-Kongruenz nach der a-/o-Deklination (captus, capta, captum).",
	art: `${site("#a9d6ec")}${at(96, 316, cypress, 0.85)}${at(712, 316, cypress, 0.85)}
	${PPP_NOUNS.flatMap(([sg, pl, gender], g) =>
		[0, 1].map((n) => {
			const noun = n === 0 ? sg : pl;
			const form = declinePpp(capere, n, 0, gender);
			const gName = ["Maskulinum", "Femininum", "Neutrum"][gender];
			const nName = n === 0 ? "Singular" : "Plural";
			return when(
				`g${g}+n${n}`,
				`${at(400, 60, banner(`PPP · ${gName} ${nName}`, gender === 0 ? "nom" : gender === 1 ? "verb" : "abl", 36))}
				${at(400, 180, chain([[noun], [form, RED]], 50))}
				${label(400, 294, "vorzeitig + passiv (a-/o-Dekl.)", "#fffdf6", TEAL, 36)}`,
			);
		}),
	).join("")}
	${when("contrast", `${at(210, 196, sign(["rēx vincēns", "siegend (PPA)"], 38, "#eef4fc", BLUE))}${at(590, 196, sign(["rēx victus", "besiegt (PPP)"], 38, "#fdf0ed", RED))}${at(400, 62, text("PPA vs. PPP", 40, INK))}`)}`,
};
