// Stage 1 (Wortschatz & Brücken — Arcus Rōmānus): 5 reactive scenes.
// Every text element uses font-size >= 36 for readability down to 320 px.
import { BLUE, BROWN, GREEN, INK, PURPLE, RED, TEAL, label } from "./ink";
import { type Picture, at, when } from "./picture";
import { outdoor, text } from "./props";
import {
	altar,
	archway,
	banner,
	chain,
	cypress,
	person,
	rome,
	scroll,
	shield,
	sign,
	site,
	slab,
	spear,
	square,
	temple,
} from "./rome";

/** 1. l6-kontext-wortschatz: Polysemy of petere & agere in Roman context. */
export const kontextScene: Picture = {
	label: "Triumphbogen auf dem Forum: Je nach Begleitwort wechselt die Bedeutung von petere und agere.",
	art: `${square("#a8d6ec")}${at(400, 302, archway(220, 210, "#ebd9b2"))}
	${person("marcus", 170, 366, 1.05, { right: [52, -104, 62, -124], mood: "think" })}
	${when("0", `${at(540, 195, sign(["petere / agere", "Kontext prüfen!"], 38, "#fffdf6", BLUE))}`)}
	${when("1", `${person("senator", 650, 366, 1.0, { mood: "happy" })}${at(430, 128, banner("um Hilfe bitten", "acc", 36))}${at(430, 222, sign(["auxilium", "petere"], 42, "#fffdf6", RED))}`)}
	${when("2", `${at(660, 310, temple(160, 120), 0.85)}${at(430, 128, banner("ansteuern", "abl", 36))}${at(430, 222, sign(["urbem", "petere"], 42, "#fffdf6", TEAL))}`)}
	${when("3", `${person("miles", 655, 366, 1.0, { holds: at(-34, -92, shield()) + at(44, -96, spear, 0.72) })}${at(430, 128, banner("angreifen", "verb", 36))}${at(430, 222, sign(["hostem", "petere"], 42, "#fffdf6", RED))}`)}
	${when("4", `${person("senator", 650, 366, 1.0, { mood: "happy", holds: at(-36, -92, scroll(76, 46)) })}${at(430, 128, banner("verhandeln", "dat", 36))}${at(430, 222, sign(["dē pāce", "agere"], 42, "#fffdf6", PURPLE))}`)}`,
};

/** 2. l6-wortfelder-familien: Word families (same root) vs semantic fields (same topic). */
export const familienScene: Picture = {
	label: "Zwei Steintafeln unter Bögen: links Wortfamilien (scrīb-, dūc-), rechts Sachfelder (Vesuv, Republik).",
	art: `${outdoor("#b2dbf0", "#fdf2d8", "#c5d198", "#dec390")}
	<rect x="20" y="20" width="368" height="360" rx="16" fill="#fffdf6" stroke="${BLUE}" stroke-width="5"/>
	<rect x="412" y="20" width="368" height="360" rx="16" fill="#fffdf6" stroke="${RED}" stroke-width="5"/>
	${at(204, 58, banner("Wortfamilie", "nom", 36))}
	${at(596, 58, banner("Sachfeld", "verb", 36))}
	<rect x="38" y="102" width="332" height="114" rx="14" fill="#eef4fc" stroke="#c8d9ee" stroke-width="3"/>
	${at(204, 140, text("scrīb-: scrīptor", 36, INK))}
	${at(204, 186, text("īnscrīptiō", 36, BLUE))}
	<rect x="38" y="242" width="332" height="114" rx="14" fill="#eef4fc" stroke="#c8d9ee" stroke-width="3"/>
	${at(204, 280, text("dūc-: dux", 36, INK))}
	${at(204, 326, text("ēducāre", 36, BLUE))}
	<rect x="430" y="102" width="332" height="114" rx="14" fill="#fdf0ed" stroke="#e9c8c0" stroke-width="3"/>
	${at(596, 140, text("Vesuv: ignis", 36, INK))}
	${at(596, 186, text("fūmus · cinis", 36, RED))}
	<rect x="430" y="242" width="332" height="114" rx="14" fill="#fdf0ed" stroke="#e9c8c0" stroke-width="3"/>
	${at(596, 280, text("Republik: cōnsul", 36, INK))}
	${at(596, 326, text("tribūnus · lēx", 36, RED))}
	${when("scrib", `<rect x="34" y="98" width="340" height="122" rx="16" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("duc", `<rect x="34" y="238" width="340" height="122" rx="16" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("vesuv", `<rect x="426" y="98" width="340" height="122" rx="16" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("republik", `<rect x="426" y="238" width="340" height="122" rx="16" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}`,
};

/** 3. l6-wortbildung-erschliessen: Prefix + stem stone builder (real Grade 6 verbs only). */
const PREFIX_VERBS: readonly [prefix: string, stem: string, meaning: string, col: string][] = [
	["con-", "venīre", "zusammenkommen", BLUE],
	["dē-", "scendere", "herabsteigen", TEAL],
	["dis-", "cēdere", "auseinandergehen", PURPLE],
	["ob-", "sistere", "entgegentreten", RED],
	["trāns-", "īre", "hinübergehen", GREEN],
];

export const wortbildungScene: Picture = {
	label: "Steinmetz-Werkbank: Eine Vorsilbe klickt an einen Verbstamm und formt ein neues lateinisches Verb.",
	art: `${site("#a9d6ec")}${at(96, 316, cypress, 0.85)}${at(714, 316, cypress, 0.85)}
	${PREFIX_VERBS.map(
		([pre, stem, meaning, col], i) =>
			when(
				`p${i}`,
				`${at(400, 152, chain([[pre, col], [stem]], 50))}${label(400, 272, meaning, "#fffdf6", col, 40)}`,
			),
	).join("")}
	${at(400, 56, banner("Präfix + Stamm", "stem", 36))}`,
};

/** 4. l6-wendungen-inschriften: Carved Roman arch & altar inscriptions. */
export const inschriftenScene: Picture = {
	label: "Römischer Ehrenbogen und Weihealtar mit den Inschriften D. D., P. P., V. S. L. M. und der Jahreszahl MMXXVI.",
	art: `${rome("#a9d6ec", "#f9e9c8")}
	<rect x="64" y="34" width="672" height="96" rx="10" fill="#efe2c4" stroke="#b99f6f" stroke-width="5"/>
	${at(400, 82, text("IOVĪ OPTIMŌ MAXIMŌ", 40, BROWN))}
	<rect x="78" y="150" width="210" height="90" rx="10" fill="#f7ecd6" stroke="#b99f6f" stroke-width="4"/>
	${at(183, 195, text("D. D.", 46, RED))}
	<rect x="302" y="150" width="196" height="90" rx="10" fill="#f7ecd6" stroke="#b99f6f" stroke-width="4"/>
	${at(400, 195, text("P. P.", 46, BLUE))}
	<rect x="512" y="150" width="210" height="90" rx="10" fill="#f7ecd6" stroke="#b99f6f" stroke-width="4"/>
	${at(617, 195, text("V. S. L. M.", 40, PURPLE))}
	${at(170, 366, altar(true), 0.9)}
	<rect x="320" y="276" width="330" height="84" rx="10" fill="#efe2c4" stroke="#b99f6f" stroke-width="4"/>
	${at(485, 318, text("MMXXVI", 44, TEAL))}
	${when("dd", `<rect x="72" y="144" width="222" height="102" rx="12" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("pp", `<rect x="296" y="144" width="208" height="102" rx="12" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("vslm", `<rect x="506" y="144" width="222" height="102" rx="12" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("year", `<rect x="314" y="270" width="342" height="96" rx="12" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}`,
};

/** 5. l6-englisch-romanisch: Stone bridge linking Latin keystone to English, French and German. */
const BRIDGES: readonly [lat: string, eng: string, fr: string, de: string][] = [
	["dēfendere", "EN: defend", "FR: défendre", "DE: defensiv"],
	["lībertās", "EN: liberty", "FR: liberté", "DE: Freiheit"],
	["memoria", "EN: memory", "FR: mémoire", "DE: Memoiren"],
	["dīvidere", "EN: divide", "FR: diviser", "DE: Division"],
];

export const brueckenScene: Picture = {
	label: "Steinbrücke der Sprachen: Oben liegt der lateinische Schlussstein, darunter leuchten Englisch, Französisch und Deutsch.",
	art: `${outdoor("#9fd2eb", "#eef6fa", "#a8cf91", "#4b8cb0")}
	<path d="M40 310V220Q220 130 400 220Q580 130 760 220V310H676V245Q580 198 484 245V310H316V245Q220 198 124 245V310Z" fill="#e6d3ad" stroke="#b99f6f" stroke-width="5"/>
	${when("0", `${at(400, 96, slab("Latein → Sprachen", "#fffdf6", BLUE, 42))}${label(400, 290, "Wähle ein Grundwort!", "#fffdf6", INK, 38)}`)}
	${BRIDGES.map(
		([lat, eng, fr, de], i) =>
			when(
				String(i + 1),
				`${at(400, 88, slab(lat, BLUE, "#fff", 44))}${label(144, 296, eng, "#fffdf6", RED, 36)}${label(400, 296, fr, "#fffdf6", PURPLE, 36)}${label(656, 296, de, "#fffdf6", GREEN, 36)}`,
			),
	).join("")}`,
};
