// Stage 2 (Nomina, Kasus & Zahlen — Forum Rōmānum): 5 reactive scenes.
// All forms generated directly from forms.ts; every text >= 36.
import {
	CASES,
	NOUNS,
	NUMERALS_12,
	declineNoun6,
} from "../forms";
import { BLUE, BROWN, GREEN, INK, PURPLE, RED, TEAL, label } from "./ink";
import { type Picture, at, when } from "./picture";
import { text } from "./props";
import {
	banner,
	chain,
	cypress,
	person,
	rome,
	sign,
	site,
	slab,
	square,
	temple,
	villa,
} from "./rome";

/* ---------- 6. l6-a-o-deklination ---------- */
const AO_LIST = [NOUNS.serva, NOUNS.amīcus, NOUNS.templum] as const;
const AO_CASES = [0, 1, 3, 4] as const; // Nom, Gen, Akk, Abl

export const aoDeclScene: Picture = {
	label: "Deklinationstafel auf dem Forum: serva (a-Dekl.), amīcus (o-Dekl. m.) und templum (o-Dekl. n.) im Singular und Plural.",
	art: `${site("#a9d6ec")}${at(92, 316, cypress, 0.84)}${at(712, 316, cypress, 0.84)}
	<rect x="116" y="42" width="568" height="314" rx="20" fill="#fffdf6" stroke="#b99f6f" stroke-width="5"/>
	${AO_LIST.flatMap((n, d) =>
		AO_CASES.flatMap((kase, ci) =>
			[0, 1].map((num) => {
				const form = declineNoun6(n, num, kase);
				const tag = d === 0 ? "a-Dekl. (f.)" : d === 1 ? "o-Dekl. (m.)" : "o-Dekl. (n.)";
				const col = d === 0 ? RED : d === 1 ? BLUE : PURPLE;
				return when(
					`d${d}+c${ci}+n${num}`,
					`${at(400, 96, banner(tag, d === 0 ? "verb" : d === 1 ? "nom" : "dat", 36))}
					${at(400, 198, slab(form, col, "#fff", 52))}
					${label(400, 298, `${CASES[kase]} ${num === 0 ? "Sg." : "Pl."} · ${n.nom}`, "#f7f1e3", INK, 36)}`,
				);
			}),
		),
	).join("")}`,
};

/* ---------- 7. l6-dritte-deklination ---------- */
const D3_LIST = [NOUNS.rēx, NOUNS.nōmen, NOUNS.urbs, NOUNS.mare] as const;
const D3_CASES: readonly [num: number, kase: number, title: string][] = [
	[0, 4, "Abl. Sg."],
	[1, 0, "Nom. Pl."],
	[1, 1, "Gen. Pl."],
];

export const decl3Scene: Picture = {
	label: "3. Deklination auf dem Forum: konsonantische Stämme (rēx, nōmen) im Vergleich zu i-Stämmen (urbs, mare).",
	art: `${rome("#a8d6ec", "#f8e8c8")}
	<rect x="96" y="42" width="608" height="312" rx="20" fill="#fffdf6" stroke="#b99f6f" stroke-width="5"/>
	${D3_LIST.flatMap((n, w) =>
		D3_CASES.map(([num, kase, title], cIdx) => {
			const form = declineNoun6(n, num, kase);
			const isI = w >= 2;
			const col = isI ? RED : BLUE;
			return when(
				`w${w}+k${cIdx}`,
				`${at(400, 96, banner(isI ? "i-Stamm (3. Dekl.)" : "konsonantisch (3. Dekl.)", isI ? "verb" : "nom", 36))}
				${at(400, 196, slab(form, col, "#fff", 52))}
				${label(400, 296, `${title} von ${n.nom} (${n.gender})`, "#f7f1e3", INK, 36)}`,
			);
		}),
	).join("")}`,
};

/* ---------- 8. l6-adjektive-kng ---------- */
const KNG_PAIRS: readonly [noun: string, adj: string, note: string, col: string][] = [
	["poēta", "clārus", "Nom. Sg. m. (ungleiche Endung!)", BLUE],
	["in urbe", "magnā", "Abl. Sg. f. (3. + a-Dekl.)", RED],
	["mīlitēs", "fortēs", "Nom./Akk. Pl. m. (i-Stamm)", TEAL],
	["nōmina", "clāra", "Nom./Akk. Pl. n. (-a)", PURPLE],
];

export const kngScene: Picture = {
	label: "KNG-Werkbank: Substantiv und Adjektiv stimmen in Kasus, Numerus und Genus überein, auch bei ungleichen Endungen.",
	art: `${villa("#3d6a7a", "#f2e1be")}
	${when("0", `${at(400, 184, sign(["KNG-Kongruenz", "Kasus · Numerus · Genus"], 38, "#fffdf6", BLUE))}`)}
	${KNG_PAIRS.map(
		([noun, adj, note, col], i) =>
			when(
				String(i + 1),
				`${at(400, 74, banner("Gleicher Kasus, Numerus, Genus", i === 0 ? "nom" : i === 1 ? "verb" : i === 2 ? "abl" : "dat", 36))}
				${at(400, 188, chain([[noun, col], [adj, col]], 48))}
				${label(400, 310, note, "#fffdf6", col, 36)}`,
			),
	).join("")}`,
};

/* ---------- 9. l6-pronomina ---------- */
export const pronominaScene: Picture = {
	label: "Spiegel und Pfeil auf dem Forum: suus und sē zeigen zum Satzsubjekt zurück, eius und eōs zeigen auf jemand anderen.",
	art: `${square("#a8d6ec")}
	${person("quintus", 92, 376, 0.78, { mood: "happy" })}
	${person("iulia", 708, 376, 0.78, { mood: "happy" })}
	${when("0", `${at(400, 180, sign(["suus / sē ↔ eius", "Wer ist gemeint?"], 38, "#fffdf6", BLUE))}`)}
	${when("1", `${at(400, 62, banner("Rückbezug: suus / sē", "nom", 36))}${at(400, 178, sign(["cum amīcō suō", "sein eigener Freund"], 36, "#eef4fc", BLUE))}`)}
	${when("2", `${at(400, 62, banner("Andere Person: eius / eōs", "verb", 36))}${at(400, 178, sign(["librum eius legit", "sein/ihr Buch (andere)"], 36, "#fdf0ed", RED))}`)}
	${when("3", `${at(400, 62, banner("Personalpronomen", "gen", 36))}${at(400, 178, sign(["ego ↔ tū · nōs ↔ vōs", "ich ↔ du · wir ↔ ihr"], 36, "#edf7f0", GREEN))}`)}`,
};

/* ---------- 10. l6-numeralia ---------- */
export const numeraliaL2Scene: Picture = {
	label: "Römischer Zahlenstein am Forum für die Zahlen 1 bis 12 mit Kardinalia, Ordinalia und Subtraktionsregel IV und IX.",
	art: `${rome("#a8d6ec", "#f9e9c8")}
	${at(134, 316, temple(150, 110), 0.78)}
	<rect x="242" y="34" width="490" height="328" rx="18" fill="#efe1be" stroke="#9e8048" stroke-width="5"/>
	${NUMERALS_12.map((entry, idx) =>
		when(
			String(idx),
			`${at(487, 88, banner(entry.declined ? "dekliniert (1–3)" : "unveränderlich (4–12)", entry.declined ? "verb" : "nom", 36))}
			${at(487, 174, text(`${entry.roman} = ${entry.n}`, 52, BROWN))}
			${at(487, 250, text(entry.card, 36, INK))}
			${label(487, 316, entry.ord, "#fffdf6", entry.declined ? RED : BLUE, 36)}`,
		),
	).join("")}`,
};
