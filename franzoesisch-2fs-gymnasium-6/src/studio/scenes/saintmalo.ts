// Stop 5, Saint-Malo: school verbs (lire, dire, écrire), leisure & prendre,
// harbour clock (heures), futur proche (maintenant → demain), and invitation card.
import { figure } from "../people";
import { BLUE, GREEN, glow, INK, label, laid, PURPLE, RED, row, TEAL } from "./ink";
import { at, type Picture, when } from "./picture";
import {
	bike,
	book,
	clock,
	cloud,
	indoor,
	openBook,
	outdoor,
	pencil,
	pin,
	sheet,
	sun,
	table,
	text,
} from "./props";
import { bus, football, racket, tennisBall } from "./things";

/* ---------- 5.1 f6-2-ecole: Collège rooms & lire/dire/écrire ---------- */
export const schoolScene: Picture = {
	label:
		"Schulalltag im Collège: Buch zum Lesen (lire), Sprechblase zum Sagen (dire) und Heft mit Stift zum Schreiben (écrire)",
	art: `${indoor("#e4eff0", "#b68e62")}${at(400, 392, table(640, "#c8905a", 104))}
	${when("1", glow(184, 240, 86, 68))}${when("2", glow(402, 232, 86, 74))}${when("3", glow(616, 240, 86, 68))}
	${at(184, 288, openBook(146))}
	${at(402, 314, figure("lea", { mood: "sing" }), 0.72)}
	${at(616, 288, book("#1c6c78", 68, 86))}${at(648, 250, pencil(96, "#f2b632"))}
	${when("0", label(400, 62, "lire · dire · écrire", TEAL, "#fff", 44))}
	${when("1", `${label(400, 62, "lire : il lit · nous lisons", BLUE, "#fff", 40)}${label(400, 128, "ils lisent (à la bibliothèque)", "#fffdf6", BLUE, 38)}`, "drop-in")}
	${when("2", `${label(400, 62, "dire : elle dit · vous dites !", RED, "#fff", 38)}${label(400, 128, "vous dites (nicht disez!)", "#fffdf6", RED, 38)}`, "drop-in")}
	${when("3", `${label(400, 62, "écrire : j’écris · écrivons", GREEN, "#fff", 38)}${label(400, 128, "ils écrivent une carte", "#fffdf6", GREEN, 38)}`, "drop-in")}`,
};

/* ---------- 5.2 f6-2-loisirs: Sports & prendre ---------- */
export const leisureScene: Picture = {
	label:
		"Sportplatz in Saint-Malo: Bus und Ball für prendre, Fußball und Tennisschläger für jouer au, Fahrrad für faire du",
	art: `${outdoor("#8ecae6", "#eef6e6", "#95c27c", "#74b264")}${sun(698, 58, 26)}
	${when("1", glow(176, 294, 118, 76))}${when("2", glow(418, 302, 92, 68))}${when("3", glow(624, 300, 108, 70))}
	${at(176, 366, bus("#1c7c7d"), 0.78)}
	${at(388, 366, football, 1.15)}${at(458, 364, racket, 0.76)}${at(492, 360, tennisBall, 0.9)}
	${at(636, 368, bike("#c44536"), 0.86)}
	${when("0", label(400, 62, "prendre · jouer au · faire du", "#fffdf6", INK, 40))}
	${when("1", `${label(400, 62, "je prends · nous prenons", TEAL, "#fff", 40)}${label(400, 128, "ils prennent le bus (2× n!)", "#fffdf6", TEAL, 38)}`, "drop-in")}
	${when("2", `${label(400, 62, "jouer au foot · au tennis", BLUE, "#fff", 40)}${label(400, 128, "Ballspiele stehen mit jouer au", "#fffdf6", BLUE, 38)}`, "drop-in")}
	${when("3", `${label(400, 62, "faire du sport · du vélo", RED, "#fff", 40)}${label(400, 128, "Sport & Rad mit faire du", "#fffdf6", RED, 38)}`, "drop-in")}`,
};

/* ---------- 5.3 f6-2-heures: Harbour clock tower ---------- */
export const CLOCK_HOURS = [0, 3, 7, 8, 12, 15, 18, 21] as const;
export const CLOCK_MINS = [0, 15, 30, 45] as const;

export const clockTower: Picture = {
	label:
		"Hafenuhr in Saint-Malo: Die Zeiger drehen sich zur gewählten Stunde und Minute; links steht die Digitalzeit",
	art: `<rect width="800" height="400" fill="#dff0f5"/><path d="M0 320H800V400H0Z" fill="#3b88b8"/>
	<rect x="430" y="34" width="300" height="332" rx="18" fill="#d9cbb0" stroke="#998a6f" stroke-width="6"/>
	${CLOCK_HOURS.map((h, hi) =>
		CLOCK_MINS.map((m, mi) =>
			when(
				`h${hi}+m${mi}`,
				`${at(580, 200, clock(h % 12, m, 114))}<rect x="52" y="116" width="320" height="110" rx="16" fill="#23334b" stroke="#8cbab2" stroke-width="5"/>${at(212, 171, text(`${String(h).padStart(2, "0")} h ${String(m).padStart(2, "0")}`, 58, "#ffe28a"))}${label(212, 294, h === 0 ? "minuit" : h === 12 ? "midi" : h < 12 ? "le matin" : "l’après-midi / soir", TEAL, "#fff", 36)}`,
				"quick",
			),
		).join(""),
	).join("")}`,
};

/* ---------- 5.4 f6-2-futur: Maintenant → Demain ---------- */
export const futurTimeline: Picture = {
	label:
		"Zeitstrahl: links die Gegenwart (Maintenant, je joue), rechts der Zukunftsplan (Demain, je vais jouer) mit aller + Infinitiv",
	art: `${outdoor("#8ecae6", "#eef6e6", "#95c27c", "#74b264")}${at(134, 62, cloud(), 0.7)}${sun(676, 62, 26)}
	${when("0", `${label(400, 146, "Maintenant, je joue.", BLUE, "#fff", 44)}${label(400, 246, "Schiebe den Regler nach morgen!", "#fffdf6", INK, 38)}`)}
	${when("1", `${row(146, [["Demain,", "1", TEAL], ["je", "1", BLUE], ["vais", "1", RED], ["jouer.", "1", GREEN]])}${label(400, 252, "aller (Präsens) + Infinitiv", TEAL, "#fff", 40)}`, "drop-in")}
	${when("2", `${row(146, [["Je", "", BLUE], ["ne vais pas", "2", PURPLE], ["jouer.", "", GREEN]])}${label(400, 252, "ne … pas umklammert aller", PURPLE, "#fff", 40)}`, "drop-in")}
	${when("3", `${row(146, [["Je vais prendre", "3", BLUE], ["le bus", "", INK], ["pour aller", "3", RED]])}${label(400, 252, "pour + Infinitiv = Zweck", RED, "#fff", 38)}`, "drop-in")}`,
};

/* ---------- 5.5 f6-2-invitation: Corkboard invitation card ---------- */
export const INVITE_SPOTS = {
	qui: [256, 134],
	quoi: [256, 214],
	quand: [596, 134],
	ou: [596, 214],
} as const;

export const invitationCard: Picture = {
	label:
		"Einladungskarte auf einer Pinnwand: Wer (Salut, Noé !), Was (tennis), Wann (samedi, 15 h) und Wo (au parc)",
	art: `<rect width="800" height="400" fill="#d9b282"/>
	${at(400, 200, sheet(680, 324, "", "#fffdf6"))}${at(400, 56, pin("#c43a49"))}
	${when("qui", glow(256, 134, 128, 36))}${when("quoi", glow(256, 214, 156, 36))}${when("quand", glow(596, 134, 124, 36))}${when("ou", glow(596, 214, 108, 36))}
	${laid([["Salut, Noé !", BLUE]], 256, 134, 40)}
	${laid([["On joue au tennis ?", RED]], 256, 214, 36)}
	${laid([["Samedi, 15 h", TEAL]], 596, 134, 40)}
	${laid([["Au parc", GREEN]], 596, 214, 40)}
	${at(650, 304, clock(3, 0, 42))}
	${label(320, 304, "parce que · quand", PURPLE, "#fff", 38)}`,
};
