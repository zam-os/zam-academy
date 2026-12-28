// Stage 2 (Nomina, Pronomina & Zahlen — Mīliārium Aureum): 5 reactive scenes.
// Every Latin form and Roman numeral is computed directly from forms.ts!
import {
	ADJ3,
	conjugateIre,
	declineAdj3,
	declinePronoun,
	toRoman,
} from "../forms";
import { BLUE, BROWN, INK, PURPLE, RED, TEAL, label } from "./ink";
import { type Picture, at, when } from "./picture";
import { outdoor, text } from "./props";
import {
	banner,
	column,
	cypress,
	person,
	rome,
	scroll,
	sign,
	site,
	slab,
	square,
	tabula,
	temple,
} from "./rome";

/* ---------- 6. l6-dritte-deklination-adjektive ---------- */
const ADJ_LIST = [ADJ3.vetus, ADJ3.gravis, ADJ3.pauper, ADJ3.dives] as const;
const ADJ_CASES: readonly [kase: number, number: number, tag: string][] = [
	[4, 0, "Abl. Sg."],
	[1, 1, "Gen. Pl."],
];

export const adj3Scene: Picture = {
	label: "Steinwerkstatt am Meilenstein: Konsonantische Adjektive (dīves, pauper, vetus) im Vergleich zum i-Stamm gravis.",
	art: `${site("#a9d6ec")}${at(96, 316, cypress, 0.85)}${at(710, 316, cypress, 0.85)}
	${ADJ_LIST.flatMap((adj, a) =>
		ADJ_CASES.map(([kase, num, tag], k) => {
			const form = declineAdj3(adj, num, kase);
			const isCons = adj.kind === "cons";
			const col = isCons ? RED : BLUE;
			return when(
				`a${a}+k${k}`,
				`${at(400, 62, banner(isCons ? "Konsonantisch" : "i-Stamm", isCons ? "verb" : "nom", 36))}
				${at(400, 178, slab(form, col, "#fff", 52))}
				${label(400, 294, `${tag} von ${adj.nomMf}`, "#fffdf6", INK, 38)}`,
			);
		}),
	).join("")}`,
};

/* ---------- 7. l6-demonstrativa-hic-ille-iste ---------- */
export const demoScene: Picture = {
	label: "Auf dem Forum stehen drei Zeigepunkte: hic (nah bei Lucia), iste (bei Marcus) und ille (der berühmte Homer in der Ferne).",
	art: `${square("#a8d6ec")}
	${at(650, 292, temple(180, 140), 0.9)}
	${person("lucia", 150, 366, 1.05, { right: [48, -104, 56, -124], holds: at(58, -126, scroll(56, 36)) })}
	${person("marcus", 396, 366, 1.0, { mood: "think", holds: at(46, -112, tabula(66, 52)) })}
	${person("poeta", 650, 336, 0.85, { mood: "happy" })}
	${at(150, 84, slab("hic", BLUE, "#fff", 42))}
	${at(396, 84, slab("iste", RED, "#fff", 42))}
	${at(650, 84, slab("ille", PURPLE, "#fff", 42))}
	${when("1", `<circle cx="150" cy="245" r="72" fill="none" stroke="${BLUE}" stroke-width="7"/>${label(400, 360, `Gen. ${declinePronoun("hic", 0, 1, 0)} · Dat. ${declinePronoun("hic", 0, 2, 0)}`, "#fffdf6", BLUE, 36)}`)}
	${when("2", `<circle cx="396" cy="245" r="72" fill="none" stroke="${RED}" stroke-width="7"/>${label(400, 360, `Gen. ${declinePronoun("iste", 0, 1, 0)} · Dat. ${declinePronoun("iste", 0, 2, 0)}`, "#fffdf6", RED, 36)}`)}
	${when("3", `<circle cx="650" cy="235" r="72" fill="none" stroke="${PURPLE}" stroke-width="7"/>${label(400, 360, `Gen. ${declinePronoun("ille", 0, 1, 0)} · Dat. ${declinePronoun("ille", 0, 2, 0)}`, "#fffdf6", PURPLE, 36)}`)}`,
};

/* ---------- 8. l6-idem-ipse ---------- */
export const idemIpseScene: Picture = {
	label: "Drei Szenen vor Säulen: derselbe Brief (īdem), der Konsul persönlich (ipse) und das Spiegelbild (sē).",
	art: `${outdoor("#b2dbf0", "#fdf2d8", "#c5d198", "#dec390")}
	${at(72, 316, column(180, 24))}${at(728, 316, column(180, 24))}
	${when("0", `${at(400, 196, sign(["īdem · ipse · sē", "Wähle eine Szene!"], 40, "#fffdf6", BLUE))}`)}
	${when("1", `${person("lucia", 230, 366, 0.95, { holds: at(50, -110, scroll(62, 40)) })}${person("marcus", 570, 366, 0.95, { holds: at(-50, -110, scroll(62, 40)) })}${at(400, 96, banner("derselbe (Identität)", "nom", 36))}${at(400, 204, sign([declinePronoun("idem", 0, 0, 0), declinePronoun("idem", 0, 3, 0)], 44, "#fffdf6", BLUE))}`)}
	${when("2", `${person("senator", 400, 366, 1.1, { mood: "happy" })}${at(400, 74, banner("selbst / persönlich", "verb", 36))}${label(185, 224, `cōnsul ${declinePronoun("ipse", 0, 0, 0)}`, "#fffdf6", RED, 38)}${label(620, 224, `Gen. ${declinePronoun("ipse", 0, 1, 0)}`, "#fffdf6", RED, 38)}`)}
	${when("3", `${person("senator", 290, 366, 1.05, { mood: "happy" })}<ellipse cx="520" cy="220" rx="56" ry="86" fill="#d8eff7" stroke="#b99f6f" stroke-width="8"/>${at(520, 220, text("sē", 52, PURPLE))}${at(400, 74, banner("reflexiv: sich selbst", "dat", 36))}`)}`,
};

/* ---------- 9. l6-numeralia-1000 ---------- */
export const NUM_HUNDREDS = [0, 200, 400, 500, 700] as const;
export const NUM_REST = [9, 18, 53, 79, 90] as const;

export const numeralsScene: Picture = {
	label: "Mīliārium Aureum auf dem Forum: Der goldene Meilenstein zeigt arabische und römische Zahlen bis 1000.",
	art: `${rome("#a9d6ec", "#f9e9c8")}
	<rect x="190" y="64" width="420" height="276" rx="22" fill="#f3e1b4" stroke="#b98a38" stroke-width="7"/>
	<rect x="160" y="330" width="480" height="36" rx="8" fill="#d9c28c" stroke="#9e7a34" stroke-width="4"/>
	${at(400, 108, banner("Mīliārium Aureum", "acc", 36))}
	${NUM_HUNDREDS.flatMap((h, hi) =>
		NUM_REST.map((r, ri) => {
			const val = h + r;
			const rom = toRoman(val);
			return when(
				`h${hi}+r${ri}`,
				`${at(400, 198, text(rom, 54, BROWN))}${label(400, 286, `= ${val}`, "#fffdf6", BLUE, 42)}`,
			);
		}),
	).join("")}`,
};

/* ---------- 10. l6-stammformen-ire ---------- */
export const IRE_TENSES = [0, 1, 2, 3] as const; // Präs, Impf, Fut I, Perf
export const IRE_PERSONS = [0, 2, 3, 5] as const; // ich, er/sie, wir, sie
const IRE_TENSE_LABELS = ["Präsens", "Imperfekt", "Futur I", "Perfekt"] as const;

export const ireScene: Picture = {
	label: "Römische Straße mit Meilenstein: Je nach Zeit und Person wechselt īre zwischen ī- und e-.",
	art: `${rome("#a8d6ec", "#fae9c8")}
	${person("marcus", 156, 366, 1.02, { right: [48, -96, 56, -112] })}
	<rect x="278" y="48" width="454" height="296" rx="18" fill="#fffdf6" stroke="#b99f6f" stroke-width="5"/>
	${IRE_TENSES.flatMap((t, ti) =>
		IRE_PERSONS.map((p, pi) => {
			const form = conjugateIre(t, p);
			const eShift = form.startsWith("e");
			const col = eShift ? RED : TEAL;
			return when(
				`t${ti}+p${pi}`,
				`${at(505, 102, banner(eShift ? "Stamm e-" : "Stamm ī- / i-", eShift ? "verb" : "abl", 36))}
				${at(505, 198, slab(form, col, "#fff", 56))}
				${label(505, 294, IRE_TENSE_LABELS[ti], "#f7f1e3", INK, 38)}`,
			);
		}),
	).join("")}`,
};
