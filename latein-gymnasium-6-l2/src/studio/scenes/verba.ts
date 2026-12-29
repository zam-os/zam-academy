// Stage 3 (Verben & alle 6 Aktiv-Tempora — Circus Maximus): 5 reactive scenes.
// Strictly ACTIVE indicative + Imperative I; all forms generated from forms.ts.
import {
	PERSONS,
	VERBS,
	conjugateActive6,
	conjugateIrreg6,
	imperativeActive6,
	type IrregId,
} from "../forms";
import { BLUE, BROWN, GREEN, INK, PURPLE, RED, TEAL, label } from "./ink";
import { type Picture, at, when } from "./picture";
import { banner, chain, cypress, person, rome, site, slab, square } from "./rome";

const { vocare, monere, ducere, capere, audire, currere, defendere } = VERBS;

/* ---------- 11. l6-praesens-imperativ ---------- */
const V5 = [vocare, monere, ducere, capere, audire] as const;
const V5_TAG = ["a-Konj.", "e-Konj.", "kons. Konj.", "gem. Konj.", "i-Konj."] as const;

export const praesensScene: Picture = {
	label: "Präsens- und Imperativ-Werkbank im Circus Maximus: alle fünf Konjugationen von vocāre bis audīre.",
	art: `${site("#a9d6ec")}${at(92, 316, cypress, 0.84)}${at(712, 316, cypress, 0.84)}
	<rect x="96" y="38" width="608" height="320" rx="20" fill="#fffdf6" stroke="#b99f6f" stroke-width="5"/>
	${V5.flatMap((v, vi) =>
		[0, 1, 2].map((mode) => {
			// mode 0 = 3. Pl. Präsens, mode 1 = Imp. Sg., mode 2 = Imp. Pl.
			const form =
				mode === 0
					? conjugateActive6(v, 0, 5)
					: imperativeActive6(v, mode === 2);
			const sub =
				mode === 0 ? "3. Pl. Präsens" : mode === 1 ? "Imperativ I Sg." : "Imperativ I Pl.";
			const col = mode === 0 ? BLUE : mode === 1 ? RED : TEAL;
			return when(
				`v${vi}+m${mode}`,
				`${at(400, 92, banner(`${V5_TAG[vi]} · ${v.inf}`, mode === 0 ? "nom" : mode === 1 ? "verb" : "abl", 36))}
				${at(400, 196, slab(form, col, "#fff", 52))}
				${label(400, 298, `${sub} (${v.meaning})`, "#f7f1e3", INK, 36)}`,
			);
		}),
	).join("")}`,
};

/* ---------- 12. l6-imperfekt ---------- */
const IMPF_VERBS = [vocare, monere, ducere, capere, audire] as const;
const IMPF_PERS = [0, 2, 3, 5] as const; // 1.Sg, 3.Sg, 1.Pl, 3.Pl

export const imperfektScene: Picture = {
	label: "Imperfekt-Maschine: das Tempuszeichen -ba- mit Bindevokal -ā-, -ē- oder -iē- schildert Dauer und Hintergrund.",
	art: `${square("#a8d6ec")}
	${person("quintus", 112, 366, 0.86, { mood: "think" })}
	<rect x="230" y="42" width="526" height="314" rx="20" fill="#fffdf6" stroke="#b99f6f" stroke-width="5"/>
	${IMPF_VERBS.flatMap((v, vi) =>
		IMPF_PERS.map((p, pi) => {
			const form = conjugateActive6(v, 1, p);
			const sig = v.cls === "a" ? "-āba-" : v.cls === "e" || v.cls === "cons" ? "-ēba-" : "-iēba-";
			const col = v.cls === "a" ? BLUE : v.cls === "i" || v.cls === "mix" ? PURPLE : RED;
			return when(
				`v${vi}+p${pi}`,
				`${at(493, 96, banner(`Imperfekt (${sig})`, vi === 0 ? "nom" : vi >= 3 ? "dat" : "verb", 36))}
				${at(493, 198, slab(form, col, "#fff", 46))}
				${label(493, 298, `${PERSONS[p]} · ${v.inf}`, "#f7f1e3", INK, 36)}`,
			);
		}),
	).join("")}`,
};

/* ---------- 13. l6-perfekt ---------- */
const PERF_6: readonly [v: typeof vocare, ex: string, col: string][] = [
	[vocare, "vocāv- + -ī → vocāvī", BLUE],
	[monere, "monu- + -ī → monuī", TEAL],
	[ducere, "dūx- + -ī → dūxī (dīxī)", PURPLE],
	[capere, "cēp- + -ī → cēpī (vīdī)", RED],
	[currere, "cucurr- + -ī → cucurrī", BROWN],
	[defendere, "dēfend- + -ī → dēfendī", GREEN],
];

export const perfektScene: Picture = {
	label: "Sechs Perfektarten im Überblick: v-, u-, s-, Dehnungs-, Reduplikations- und Stammperfekt plus Perfektendungen.",
	art: `${rome("#a8d6ec", "#f9e9c8")}
	<rect x="64" y="40" width="672" height="318" rx="20" fill="#fffdf6" stroke="#b99f6f" stroke-width="5"/>
	${PERF_6.map(
		([v, ex, col], i) =>
			when(
				String(i),
				`${at(400, 96, banner(`${i + 1}. ${v.perfKind}`, i === 3 ? "verb" : i === 0 ? "nom" : i === 1 ? "abl" : i === 2 ? "dat" : i === 5 ? "gen" : "acc", 36))}
				${at(400, 198, chain([[`${v.inf}`], [`→ ${conjugateActive6(v, 2, 0)}`, col]], 42))}
				${label(400, 298, ex, "#f7f1e3", col, 36)}`,
			),
	).join("")}`,
};

/* ---------- 14. l6-plusquamperfekt-futur ---------- */
const PF_VERBS = [vocare, ducere, audire] as const;
const PF_TENSES = [3, 4, 5] as const; // Plusq, Fut I, Fut II
const PF_TENSE_NAMES = ["Plusquamperfekt", "Futur I", "Futur II"] as const;

export const plusqFutScene: Picture = {
	label: "Zeitstrahl für Plusquamperfekt (-era-), Futur I (-b- vs. -a-/-ē-) und Futur II (-erō/-eri-) im Indikativ Aktiv.",
	art: `${site("#a9d6ec")}${at(92, 316, cypress, 0.84)}${at(712, 316, cypress, 0.84)}
	<rect x="84" y="38" width="632" height="322" rx="20" fill="#fffdf6" stroke="#b99f6f" stroke-width="5"/>
	${PF_VERBS.flatMap((v, vi) =>
		PF_TENSES.map((t, ti) => {
			const person = ti === 1 && vi === 2 ? 0 : 2; // audiam (1. Sg.) or 3. Sg.
			const form = conjugateActive6(v, t, person);
			const sig =
				ti === 0
					? "Perfektstamm + -era-"
					: ti === 1
						? vi === 0
							? "a-/e-Konj.: -bō/-bi-/-bu-"
							: "kons./i-Konj.: -am/-ēs/-et"
						: "Perfektstamm + -erō/-eri-";
			const col = ti === 0 ? PURPLE : ti === 1 ? RED : TEAL;
			return when(
				`v${vi}+t${ti}`,
				`${at(400, 92, banner(`${PF_TENSE_NAMES[ti]} · ${v.inf}`, ti === 0 ? "dat" : ti === 1 ? "verb" : "abl", 36))}
				${at(400, 194, slab(form, col, "#fff", 48))}
				${label(400, 296, sig, "#f7f1e3", INK, 36)}`,
			);
		}),
	).join("")}`,
};

/* ---------- 15. l6-unregelmaessige-verben ---------- */
const IRREGS: readonly [id: IrregId, label: string, meaning: string][] = [
	["esse", "esse", "sein"],
	["posse", "posse", "können"],
	["velle", "velle", "wollen"],
	["nolle", "nōlle", "nicht wollen"],
	["malle", "mālle", "lieber wollen"],
	["ire", "īre", "gehen"],
];
const IR_TENSES: readonly [t: number, p: number, name: string][] = [
	[0, 2, "Präsens (3. Sg.)"],
	[0, 3, "Präsens (1. Pl.)"],
	[4, 0, "Futur I (1. Sg.)"],
	[4, 5, "Futur I (3. Pl.)"],
];

export const irregScene: Picture = {
	label: "Sechs Sonderverben im Circus Maximus: esse, posse, velle, nōlle, mālle und īre im Präsens und Futur I.",
	art: `${rome("#a8d6ec", "#f9e9c8")}
	${person("iulia", 112, 366, 0.86, { mood: "happy" })}
	<rect x="230" y="40" width="526" height="318" rx="20" fill="#fffdf6" stroke="#b99f6f" stroke-width="5"/>
	${IRREGS.flatMap(([id, lbl, mean], vi) =>
		IR_TENSES.map(([t, p, tName], ti) => {
			const form = conjugateIrreg6(id, t, p);
			const col = t === 0 ? BLUE : RED;
			return when(
				`v${vi}+t${ti}`,
				`${at(493, 94, banner(`${lbl} (${mean})`, t === 0 ? "nom" : "verb", 36))}
				${at(493, 196, slab(form, col, "#fff", 48))}
				${label(493, 298, tName, "#f7f1e3", INK, 36)}`,
			);
		}),
	).join("")}`,
};
