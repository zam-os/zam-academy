// Stage 1 (Salve! Lautung, Wortschatz & Brücken — Porta Rōmāna): 5 reactive scenes.
// Every text uses font-size >= 36; clean margins within 800×400.
import { BLUE, GREEN, INK, PURPLE, RED, TEAL, label } from "./ink";
import { type Picture, at, when } from "./picture";
import { outdoor, text } from "./props";
import {
	archway,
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
} from "./rome";

/* ---------- 1. l6-aussprache ---------- */
const STRESS_WORDS: readonly [
	syl: readonly [string, string?][],
	rule: string,
	note: string,
	col: string,
][] = [
	[[["a-"], ["mī-", RED], ["-cus"]], "Pänultima lang (-mī-)", "vorletzte Silbe betont!", RED],
	[[["do-", BLUE], ["-mi-"], ["-nus"]], "Pänultima kurz (-mi-)", "drittletzte Silbe betont!", BLUE],
	[[["rē-"], ["gī-", GREEN], ["-na"]], "Pänultima lang (-gī-)", "vorletzte Silbe betont!", GREEN],
	[[["īn-", PURPLE], ["-su-"], ["-la"]], "Pänultima kurz (-su-)", "drittletzte Silbe betont!", PURPLE],
];

export const ausspracheScene: Picture = {
	label: "Stadttor Porta Rōmāna: Silbensteine zeigen die Pänultima-Regel an amīcus, dominus, rēgīna und īnsula.",
	art: `${square("#a8d6ec")}${at(400, 302, archway(220, 210, "#ebd9b2"))}
	${when("0", `${at(400, 184, sign(["Pänultima-Regel", "Prüfe die vorletzte Silbe!"], 38, "#fffdf6", BLUE))}`)}
	${STRESS_WORDS.map(
		([syl, rule, note, col], i) =>
			when(
				String(i + 1),
				`${at(400, 74, banner(rule, i === 0 ? "verb" : i === 1 ? "nom" : i === 2 ? "gen" : "dat", 36))}${at(400, 188, chain([...syl], 46))}${label(400, 312, note, "#fffdf6", col, 36)}`,
			),
	).join("")}`,
};

/* ---------- 2. l6-wortschatz-system ---------- */
export const wortschatzScene: Picture = {
	label: "Zwei Steintafeln am Stadttor: links Wortfamilie am- (gleiche Wurzel), rechts Sachfelder Forum und Religion.",
	art: `${outdoor("#b2dbf0", "#fdf2d8", "#c5d198", "#dec390")}
	<rect x="14" y="20" width="378" height="360" rx="16" fill="#fffdf6" stroke="${BLUE}" stroke-width="5"/>
	<rect x="408" y="20" width="378" height="360" rx="16" fill="#fffdf6" stroke="${RED}" stroke-width="5"/>
	${at(203, 58, banner("Wortfamilie", "nom", 36))}
	${at(597, 58, banner("Sachfeld", "verb", 36))}
	<rect x="26" y="102" width="354" height="114" rx="14" fill="#eef4fc" stroke="#c8d9ee" stroke-width="3"/>
	${at(203, 140, text("am-: amāre · amor", 36, INK))}
	${at(203, 186, text("amīcus, amīcitia", 36, BLUE))}
	<rect x="26" y="242" width="354" height="114" rx="14" fill="#eef4fc" stroke="#c8d9ee" stroke-width="3"/>
	${at(203, 280, text("dūc-: dūcere", 36, INK))}
	${at(203, 326, text("dux, ducis m.", 36, BLUE))}
	<rect x="420" y="102" width="354" height="114" rx="14" fill="#fdf0ed" stroke="#e9c8c0" stroke-width="3"/>
	${at(597, 140, text("Stadt: urbs · forum", 36, INK))}
	${at(597, 186, text("cīvis, clāmāre", 36, RED))}
	<rect x="420" y="242" width="354" height="114" rx="14" fill="#fdf0ed" stroke="#e9c8c0" stroke-width="3"/>
	${at(597, 280, text("Kult: templum", 36, INK))}
	${at(597, 326, text("deus, ōrāre", 36, RED))}
	${when("am", `<rect x="22" y="98" width="362" height="122" rx="16" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("duc", `<rect x="22" y="238" width="362" height="122" rx="16" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("stadt", `<rect x="416" y="98" width="362" height="122" rx="16" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("rel", `<rect x="416" y="238" width="362" height="122" rx="16" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}`,
};

/* ---------- 3. l6-kontext-wendungen ---------- */
export const kontextL2Scene: Picture = {
	label: "Bürger und Feinde vor dem Tempel und der Stadt: petere und feste Wendungen ändern ihre Bedeutung im Kontext.",
	art: `${square("#a8d6ec")}
	${person("iulia", 104, 366, 0.88, { mood: "think", right: [44, -100, 52, -118] })}
	${at(682, 316, temple(164, 118), 0.82)}
	${when("0", `${at(410, 186, sign(["Kontext prüfen!", "Wer handelt? Was folgt?"], 36, "#fffdf6", BLUE))}`)}
	${when("1", `${at(410, 82, banner("aufsuchen (friedlich)", "abl", 36))}${at(410, 206, sign(["Cīvēs templum", "petunt."], 40, "#fffdf6", TEAL))}`)}
	${when("2", `${at(410, 82, banner("angreifen (feindlich)", "verb", 36))}${at(410, 206, sign(["Hostēs urbem", "petunt."], 40, "#fffdf6", RED))}`)}
	${when("3", `${at(410, 82, banner("danken", "gen", 36))}${at(410, 206, sign(["deīs grātiās", "agunt"], 40, "#fffdf6", GREEN))}`)}
	${when("4", `${at(410, 82, banner("vorhaben", "dat", 36))}${at(410, 206, sign(["in animō", "habent"], 40, "#fffdf6", PURPLE))}`)}`,
};

/* ---------- 4. l6-wortbildung ---------- */
const WORT_BAU: readonly [left: string, right: string, meaning: string, col: string][] = [
	["re-", "dūcere", "zurückführen", BLUE],
	["ē-", "dūcere", "herausführen", TEAL],
	["in-", "dūcere", "hineinführen", PURPLE],
	["līber", "-tās", "Freiheit (Nomen)", GREEN],
	["vict-", "-or", "Sieger (Person)", RED],
];

export const wortbildungL2Scene: Picture = {
	label: "Wortbildungs-Werkbank: Präfixe geben die Richtung an (re-, ē-, in-), Suffixe zeigen die Wortart (-tās, -or).",
	art: `${site("#a9d6ec")}${at(92, 316, cypress, 0.85)}${at(714, 316, cypress, 0.85)}
	${at(400, 56, banner("Präfix + Stamm + Suffix", "stem", 36))}
	${WORT_BAU.map(
		([l, r, meaning, col], i) =>
			when(
				`w${i}`,
				`${at(400, 160, chain(i < 3 ? [[l, col], [r]] : [[l], [r, col]], 48))}${label(400, 280, meaning, "#fffdf6", col, 38)}`,
			),
	).join("")}`,
};

/* ---------- 5. l6-sprachbruecken ---------- */
const L2_BRIDGES: readonly [lat: string, de: string, en: string, rom: string][] = [
	["pater", "DE: Pater", "EN: paternal", "FR: père"],
	["nāvis", "DE: Navigation", "EN: navy", "FR: navire"],
	["aqua", "DE: Aquarium", "EN: aquatic", "IT: acqua"],
	["lībertās", "DE: Freiheit", "EN: liberty", "FR: liberté"],
];

export const brueckenL2Scene: Picture = {
	label: "Europäische Sprachbrücke und Inschrift S.P.Q.R.: Latein verbindet Deutsch, Englisch und romanische Sprachen.",
	art: `${rome("#9fd2eb", "#eef6fa")}
	<path d="M34 316V224Q216 136 400 224Q584 136 766 224V316H682V250Q584 202 486 250V316H314V250Q216 202 118 250V316Z" fill="#e6d3ad" stroke="#b99f6f" stroke-width="5"/>
	${when("0", `${at(400, 88, slab("S.P.Q.R. · etc.", "#fffdf6", BLUE, 42))}${label(400, 296, "Latein lebt in Europa weiter", "#fffdf6", INK, 36)}`)}
	${L2_BRIDGES.map(
		([lat, de, en, rom], i) =>
			when(
				String(i + 1),
				`${at(400, 74, slab(lat, BLUE, "#fff", 44))}${label(218, 250, de, "#fffdf6", GREEN, 36)}${label(582, 250, en, "#fffdf6", RED, 36)}${label(400, 336, rom, "#fffdf6", PURPLE, 36)}`,
			),
	).join("")}`,
};
