// Stop 1: Nantes (Tagesablauf, Vorschläge, große Zahlen, Schulalltag).
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, PURPLE, RED, label, plate, speech } from "./ink";
import { type Picture, at, when } from "./picture";
import {
	clock,
	cloud,
	indoor,
	outdoor,
	pane,
	sun,
	table,
	text,
	tree,
} from "./props";
import { bowl, football, schoolBag } from "./things";

/** 1. Tagesablauf & 24-Stunden-Uhr: 0 = 7 h, 1 = 8 h, 2 = 12 h, 3 = 16 h. */
export const routine: Picture = {
	label: "Tagesablauf in Nantes: 7 Uhr Frühstück, 8 Uhr Schule, 12 Uhr Kantine, 16 Uhr Heimkommen und Spielen",
	art: [
		// Morning indoor (0)
		when(
			"0",
			indoor("#f7dfc0", "#c29263", "#8e5f38") +
				at(580, 48, pane(160, 120, "#ffd8a8")) +
				at(420, 358, table(270, "#d49a62", 88)) +
				at(370, 270, bowl("#4f94bd")) +
				at(470, 270, bowl("#e9574b")) +
				at(215, 360, figure("lina", { mood: "happy", right: [46, -110, 62, -96] })),
		),
		// 8 h school path (1)
		when(
			"1",
			outdoor("#9ad2ea", "#e8f6ee", "#a5d18d", "#74b366") +
				sun(680, 74, 30) +
				at(560, 316, `<rect x="-110" y="-154" width="220" height="154" rx="8" fill="#e8cfb0" stroke="#9d7b58" stroke-width="4"/><rect x="-32" y="-70" width="64" height="70" fill="#7a4e32"/>` + at(0, -112, text("COLLÈGE", 40, INK))) +
				at(255, 355, figure("lina", { mood: "happy", holds: at(-34, -46, schoolBag("#2f7fb5"), 0.72) })),
		),
		// 12 h canteen (2)
		when(
			"2",
			indoor("#f1e4c6", "#c9a579", "#8c6b42") +
				at(590, 42, pane(150, 110, "#9ad2ea")) +
				at(420, 358, table(290, "#b87c4b", 88)) +
				at(360, 270, bowl("#3c9a6a")) +
				at(480, 270, bowl("#f2b632")) +
				at(210, 360, figure("lina", { mood: "happy" })) +
				at(635, 360, figure("jade", { mood: "happy" })),
		),
		// 16 h coming home, puis playing (3)
		when(
			"3",
			outdoor("#f4c58a", "#fdebd0", "#8ec47e", "#69a85d") +
				sun(690, 86, 32) +
				at(118, 324, tree("#5e9e52", 0.9)) +
				at(345, 356, figure("lina", { mood: "happy", right: [56, -118, 72, -104] })) +
				at(545, 356, figure("noe", { mood: "happy", left: [-56, -118, -72, -104] })) +
				at(445, 354, football) +
				at(445, 118, plate(290, "puis · 16 h", "#fffdf6", BLUE, 42)),
		),
		// Big clock on top left reacting to the stop
		at(
			116,
			106,
			when("0", clock(7, 0, 56)) +
				when("1", clock(8, 0, 56)) +
				when("2", clock(12, 0, 56)) +
				when("3", clock(16, 0, 56)),
		),
		when("0", label(116, 200, "7 h", "#fffdf6", BLUE, 42)),
		when("1", label(116, 200, "8 h", "#fffdf6", BLUE, 42)),
		when("2", label(116, 200, "midi", "#fffdf6", GREEN, 42)),
		when("3", label(116, 200, "16 h", "#fffdf6", RED, 42)),
	].join(""),
};

/** 24-hour timetable clock for workshop tuning (hours 7, 8, 12, 16, 21 × min 0, 15, 30). */
const CLOCK_HOURS = [7, 8, 12, 16, 21];
const CLOCK_MINS = [0, 15, 30];
export const clock24: Picture = {
	label: "Bahnhofsuhr mit 24-Stunden-Anzeige in Nantes",
	art: [
		indoor("#e9edf4", "#8e9bb0", "#5b687d"),
		`<rect x="40" y="34" width="720" height="332" rx="18" fill="#253048" stroke="#64748b" stroke-width="6"/>`,
		at(215, 200, `<circle r="118" fill="#fff8e6" stroke="#c9a26a" stroke-width="8"/>`),
		...CLOCK_HOURS.flatMap((h, hi) =>
			CLOCK_MINS.map((m, mi) =>
				when(
					`h${hi}+m${mi}`,
					at(215, 200, clock(h, m, 108)) +
						at(
							540,
							162,
							`<rect x="-155" y="-56" width="310" height="112" rx="14" fill="#141c2e" stroke="#f2b632" stroke-width="4"/>` +
								text(
									`${String(h).padStart(2, "0")} h ${m ? String(m).padStart(2, "0") : "00"}`,
									58,
									"#ffe08a",
								),
						) +
						at(
							540,
							286,
							plate(
								310,
								h < 12 ? "le matin" : h === 12 ? "midi" : h < 18 ? "l’après-midi" : "le soir",
								"#fffdf6",
								BLUE,
								40,
							),
						),
				),
			),
		),
	].join(""),
};

/** 2. Vorschläge & Vorlieben: 0 = Start, 1 = Cinéma, 2 = Parc/Basket, 3 = Film d’hier (ça m’a plu). */
export const intentions: Picture = {
	label: "Lina und Noé planen das Wochenende: Kino, Basketball im Park oder ein Film von gestern",
	art: [
		outdoor("#97cde6", "#eef7ec", "#a5d08d", "#74b366"),
		sun(712, 74, 30),
		// Cinema building on the left
		at(
			176,
			318,
			`<rect x="-112" y="-176" width="224" height="176" rx="10" fill="#d95b4c" stroke="#7d2b22" stroke-width="4"/>` +
				`<rect x="-98" y="-158" width="196" height="60" rx="8" fill="#fff7dc" stroke="#b8332a" stroke-width="4"/>` +
				at(0, -128, text("CINÉMA", 42, RED)) +
				`<rect x="-42" y="-76" width="84" height="76" rx="6" fill="#2c2435"/>`,
		),
		// Park hoop on the right
		at(
			612,
			318,
			tree("#5f9d4c", 0.92) +
				`<path d="M58 0V-144" stroke="#54606f" stroke-width="9"/><rect x="18" y="-182" width="76" height="54" rx="6" fill="#fffdf6" stroke="#c43a49" stroke-width="4"/><ellipse cx="56" cy="-134" rx="22" ry="7" fill="none" stroke="#d95b4c" stroke-width="5"/>` +
				`<circle cx="56" cy="-98" r="20" fill="#e07a3a" stroke="#7a3d1c" stroke-width="3"/>`,
		),
		// Figures
		at(340, 368, figure("lina", { mood: "happy", right: [44, -108, 60, -96] })),
		at(470, 368, figure("noe", { mood: "happy", left: [-44, -108, -60, -96] })),
		// Highlight per choice
		when("0", label(405, 84, "Vendredi ? Samedi ?", "#fffdf6", INK, 42)),
		when(
			"1",
			`<rect x="52" y="130" width="248" height="200" rx="14" fill="none" stroke="#ffd166" stroke-width="9"/>` +
				speech(398, 86, "On pourrait…", -30, 56, "#fffdf6", 42),
		),
		when(
			"2",
			`<rect x="492" y="120" width="236" height="210" rx="14" fill="none" stroke="#ffd166" stroke-width="9"/>` +
				speech(410, 86, "pour jouer !", 34, 56, "#fffdf6", 42),
		),
		when(
			"3",
			at(
				405,
				104,
				`<rect x="-215" y="-52" width="430" height="104" rx="14" fill="#fff5cc" stroke="#b8332a" stroke-width="5"/>` +
					at(0, -14, text("Film de jeudi", 40, BROWN)) +
					at(0, 28, text("Ça m’a plu !", 42, RED)),
			),
		),
	].join(""),
};

/** 3. Große Zahlen & Ordnungszahlen: 0..4 slide stops (200, 201, 2 345, 3 000, 1 000 000) + podium. */
export const nombres: Picture = {
	label: "Lesewettbewerb in der Bibliothek: Zahlen von 200 bis 1 000 000 und Ordnungszahlen",
	art: [
		indoor("#ece5d8", "#b4895d", "#7a5837"),
		// Big library counter board
		`<rect x="44" y="30" width="712" height="218" rx="16" fill="#23314c" stroke="#c9a26a" stroke-width="6"/>`,
		// Stop 0: 200 -> deux cents (with s)
		when(
			"0",
			at(400, 102, text("200", 72, "#ffe08a")) +
				at(400, 186, plate(340, "deux cents", "#fffdf6", GREEN, 44)) +
				label(400, 314, "glatt → + s", "#fff5cc", GREEN, 42),
		),
		// Stop 1: 201 -> deux cent un (without s)
		when(
			"1",
			at(400, 102, text("201", 72, "#ffe08a")) +
				at(400, 186, plate(380, "deux cent un", "#fffdf6", BLUE, 44)) +
				label(400, 314, "folgt Zahl → ohne s", "#fff5cc", BLUE, 42),
		),
		// Stop 2: 2 345
		when(
			"2",
			at(400, 84, text("2 345", 66, "#ffe08a")) +
				at(400, 156, text("deux mille trois cent", 42, "#fffdf6")) +
				at(400, 208, text("quarante-cinq", 42, "#fffdf6")) +
				label(400, 314, "mille · cent · 45", "#fff5cc", PURPLE, 42),
		),
		// Stop 3: 3 000 -> trois mille (invariable)
		when(
			"3",
			at(400, 102, text("3 000", 72, "#ffe08a")) +
				at(400, 186, plate(340, "trois mille", "#fffdf6", RED, 44)) +
				label(400, 314, "mille bleibt ohne s", "#fff5cc", RED, 42),
		),
		// Stop 4: 1 000 000 -> un million
		when(
			"4",
			at(400, 102, text("1 000 000", 68, "#ffe08a")) +
				at(400, 186, plate(380, "un million", "#fffdf6", PURPLE, 44)) +
				label(400, 314, "2 000 000 → deux millions", "#fff5cc", PURPLE, 40),
		),
		// Podium look for ordinals
		when(
			"podium",
			at(400, 82, text("CONCOURS DE LECTURE", 42, "#ffe08a")) +
				at(190, 184, plate(210, "1er · livre", "#fffdf6", BLUE, 40)) +
				at(410, 184, plate(210, "100e · BD", "#fffdf6", RED, 40)) +
				at(630, 184, plate(220, "1 000e", "#fffdf6", GREEN, 40)) +
				label(400, 314, "la première rue · la deuxième", "#fff5cc", INK, 40),
		),
	].join(""),
};

/** 4. Stundenplan, Freizeit & Kleidung: spots (timetable, jacket, sweater, basket) + 0/all. */
export const quotidien: Picture = {
	label: "Flur und Stundenplan am Dienstag: 8 Uhr Mathe, 10 Uhr Französisch, blaue Jacke, roter Pullover und Basketball",
	art: [
		indoor("#f3e3c8", "#c29263", "#8a5f3b"),
		// Window showing cold clouds
		at(
			612,
			40,
			pane(150, 126, "#b9d7e8") +
				at(75, 48, cloud("#e6f2fa"), 0.52) +
				at(75, 162, plate(154, "froid", "#e4f2fb", BLUE, 40)),
		),
		// Timetable board on left wall (spot: timetable at 205, 130)
		at(
			205,
			130,
			`<rect x="-165" y="-92" width="330" height="184" rx="12" fill="#fffdf6" stroke="#8a5f3b" stroke-width="6"/>` +
				`<rect x="-157" y="-84" width="314" height="50" rx="8" fill="#2f5fa8"/>` +
				at(0, -59, text("MARDI", 42, "#fff")) +
				at(0, 6, text("8 h : maths", 40, INK)) +
				at(0, 58, text("10 h : français", 40, RED)),
		),
		// Coat rack in middle with blue jacket (veste) and red sweater (pull)
		`<path d="M402 222H558" stroke="#6f4a2e" stroke-width="10" stroke-linecap="round"/>`,
		// Blue jacket (spot: veste at 434, 290)
		at(
			434,
			296,
			`<path d="M-42-70L-20-84H20L42-70 52-18 32-14 26-48V18H-26V-48L-32-14-52-18Z" fill="#2f7fb5" stroke="#1e5378" stroke-width="4"/><path d="M0-84V18" stroke="#fff" stroke-width="4"/>`,
		),
		// Red sweater (spot: pull at 536, 296)
		at(
			536,
			296,
			`<path d="M-40-68L-18-82H18L40-68 50-16 30-12 24-44V16H-24V-44L-30-12-50-16Z" fill="#d94f43" stroke="#992b22" stroke-width="4"/><rect x="-14" y="-56" width="28" height="22" rx="4" fill="#ffe08a"/>`,
		),
		// Basketball & sneakers on floor (spot: basket at 205, 336)
		at(
			205,
			344,
			`<circle cx="-40" cy="-22" r="30" fill="#e07a3a" stroke="#6e3616" stroke-width="4"/><path d="M-70-22H-10M-40-52V8" stroke="#6e3616" stroke-width="3"/>` +
				`<rect x="10" y="-26" width="54" height="26" rx="10" fill="#fffdf6" stroke="#2f5fa8" stroke-width="4"/>` +
				`<rect x="74" y="-26" width="54" height="26" rx="10" fill="#fffdf6" stroke="#2f5fa8" stroke-width="4"/>`,
		),
		// Labels lighting up on discovery (non-overlapping when all 4 are active)
		when("timetable all", label(205, 254, "Mardi · 10 h", "#fff5cc", RED, 38)),
		when("veste all", label(486, 152, "une veste", "#e6f2fb", BLUE, 38)),
		when("pull all", label(544, 366, "un pull", "#fde8e8", RED, 38)),
		when("basket all", label(212, 368, "basket · baskets", "#fff5cc", BROWN, 38)),
	].join(""),
};
