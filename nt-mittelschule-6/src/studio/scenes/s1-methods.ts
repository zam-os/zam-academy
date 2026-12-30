// LB 1 — Naturwissenschaftliches Arbeiten (c6-forschen, c6-sicherheit).
import {
	AMBER,
	AMBER_SOFT,
	atom,
	BLUE,
	BLUE_SOFT,
	GREEN,
	GREEN_SOFT,
	INK,
	label,
	PAPER,
	RED,
	RED_SOFT,
	TEAL,
	TEAL_SOFT,
} from "./ink";
import { at, type Picture, when } from "./picture";
import { arrow, beaker, bench, box, roomBg, thermometer } from "./props";

const watch = (x: number, y: number, val: string): string =>
	`${at(
		x,
		y,
		`<circle r="44" fill="${PAPER}" stroke="${TEAL}" stroke-width="6"/><path d="M0-44v-12M-12-56h24M28-34l8-8" stroke="${TEAL}" stroke-width="6" stroke-linecap="round"/><path d="M0 0V-24M0 0L18 10" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
	)}${label(x, y + 66, val, TEAL_SOFT, TEAL)}`;

/** Lesson 1: Fair comparison (Glass A fixed vs. Glass B controlled/unfair) + chart view. */
export const inquiryScene: Picture = {
	label:
		"Zwei Gläser mit Wasser und Salz für einen fairen Temperaturvergleich, daneben ein Messdiagramm",
	art: `${roomBg("#dceef0", "#8fa8b2")}${bench(316)}
	${when(
		"!chart",
		`${at(190, 316, beaker(124, 152, 0.72, "#8dc6e6", '<path d="M-40-10H40V-22H-40Z" fill="#fff"/>'))}
		${at(112, 276, thermometer(122, 42, BLUE))}
		${label(184, 48, "Glas A: 20 °C", BLUE_SOFT, BLUE)}
		${label(184, 358, "120 s (Glas A)", PAPER, INK)}
		${at(
			530,
			316,
			beaker(
				124,
				152,
				0.72,
				"#8dc6e6",
				`${when("t0 r0", '<path d="M-40-10H40V-22H-40Z" fill="#fff"/>')}
				${when("t1 r0", '<path d="M-24-10H24V-18H-24Z" fill="#fff"/>')}
				${when("t2 r0", '<circle cx="-12" cy="-14" r="5" fill="#fff"/><circle cx="14" cy="-16" r="5" fill="#fff"/>')}
				${when("r1", '<path d="M-18-174L22-18" stroke="#6d4c2c" stroke-width="10" stroke-linecap="round"/><path d="M-30-60Q0-74 30-60" fill="none" stroke="#fff" stroke-width="5"/>')}`,
			),
		)}
		${when("t0", at(452, 276, thermometer(122, 42, BLUE)))}
		${when("t1", at(452, 276, thermometer(122, 74, "#e68a24")))}
		${when("t2", at(452, 276, thermometer(122, 104, RED)))}
		${when("t0+r0", `${label(566, 48, "Glas B: 20 °C", BLUE_SOFT, BLUE)}${watch(698, 206, "120 s")}${label(566, 358, "Fair: gleich", GREEN_SOFT, GREEN)}`)}
		${when("t1+r0", `${label(566, 48, "Glas B: 40 °C", AMBER_SOFT, AMBER)}${watch(698, 206, "75 s")}${label(566, 358, "Fair: 75 s", GREEN_SOFT, GREEN)}`)}
		${when("t2+r0", `${label(566, 48, "Glas B: 60 °C", RED_SOFT, RED)}${watch(698, 206, "40 s")}${label(566, 358, "Fair: 40 s", GREEN_SOFT, GREEN)}`)}
		${when("r1", `${label(566, 48, "Glas B: gerührt!", RED_SOFT, RED)}${watch(698, 206, "Unklar")}${label(566, 358, "Unfair: 2 geändert", RED_SOFT, RED)}`)}`,
	)}
	${when(
		"chart",
		`${box(44, 18, 712, 354, PAPER, 16, 'stroke="#7e94a4" stroke-width="4"')}
		<path d="M132 82V298H698" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
		<path d="M132 114H682M132 170H682M132 226H682" stroke="#d9e2ea" stroke-width="3"/>
		<path d="M206 114L398 170L590 226" fill="none" stroke="${TEAL}" stroke-width="8" stroke-linecap="round"/>
		<path d="M218 110L280 100M410 166L474 156M590 236V244" fill="none" stroke="#7e94a4" stroke-width="3" stroke-dasharray="5 5"/>
		<g fill="${TEAL}"><circle cx="206" cy="114" r="11"/><circle cx="398" cy="170" r="11"/><circle cx="590" cy="226" r="11"/></g>
		${label(176, 50, "Lösezeit (s)", TEAL_SOFT, TEAL)}
		${label(306, 338, "Temperatur (°C)", BLUE_SOFT, BLUE)}
		${label(402, 100, "20 °C: 120 s", PAPER, INK)}
		${label(584, 156, "40 °C: 75 s", PAPER, INK)}
		${label(584, 266, "60 °C: 40 s", PAPER, INK)}`,
	)}`,
};

/** Lesson 2: Lab safety symbols, glass breakage stop rule, and molecule model limits. */
export const safetyScene: Picture = {
	label:
		"Labortisch mit Flammen-Warnsymbol, gesprungenem Becherglas und H2O-Kugelmodell",
	art: `${roomBg("#e4eef2", "#8fa4ae")}${bench(316)}
	${at(
		154,
		196,
		`<path d="M0-84L84 0L0 84L-84 0Z" fill="${PAPER}" stroke="${RED}" stroke-width="14" stroke-linejoin="round"/>
		<path d="M0-42C24-14 30 8 20 28 10 42-14 42-22 24-28 8-12-10-6-24-4-8 4-20 0-42Z" fill="#e56b24"/>
		<path d="M0-8C10 6 10 20 0 30-10 20-10 6 0-8Z" fill="#ffe07a"/>`,
	)}
	${at(
		404,
		314,
		`${beaker(126, 148, 0.52, "#a8d8ee", '<path d="M-24-116L6-72L-14-44L22-18" fill="none" stroke="#c8332a" stroke-width="6" stroke-linecap="round"/>')}`,
	)}
	${at(
		648,
		206,
		`<path d="M0-16L-52 36M0-16L52 36" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>
		${atom(0, -18, 40, RED)}
		${atom(-54, 38, 25, "#f4f8fb")}
		${atom(54, 38, 25, "#f4f8fb")}`,
	)}
	${when("0", `${label(154, 52, "Warnzeichen", RED_SOFT, RED)}${label(404, 52, "Glasbruch", AMBER_SOFT, AMBER)}${label(648, 52, "Kugelmodell", BLUE_SOFT, BLUE)}${label(400, 358, "Tippe ein Bild an!", PAPER, INK)}`)}
	${when("1", `<circle cx="154" cy="196" r="102" fill="none" stroke="${RED}" stroke-width="8" stroke-dasharray="12 8"/>${label(400, 52, "Entzündbar: Etikett lesen!", RED_SOFT, RED)}${label(400, 358, "Fern von Feuer & Funken", PAPER, INK)}`)}
	${when("2", `<rect x="322" y="152" width="164" height="172" rx="16" fill="none" stroke="${AMBER}" stroke-width="8" stroke-dasharray="12 8"/>${label(400, 52, "Stopp! Sofort Lehrkraft holen", AMBER_SOFT, AMBER)}${label(400, 358, "Scherben nicht bloß anfassen", PAPER, INK)}`)}
	${when("3", `<circle cx="648" cy="212" r="98" fill="none" stroke="${BLUE}" stroke-width="8" stroke-dasharray="12 8"/>${label(400, 52, "Rot = vereinbarte Farbe", BLUE_SOFT, BLUE)}${label(400, 358, "Zeigt Bau, keine Keime", PAPER, INK)}`)}
	${when("4", `${label(400, 52, "Sicher arbeiten & prüfen", GREEN_SOFT, GREEN)}${label(400, 358, "Regeln · Stopp · Modellgrenze", PAPER, INK)}`)}
	${when("1", arrow(154, 86, 154, 108, RED))}
	${when("2", arrow(404, 86, 404, 146, AMBER))}
	${when("3", arrow(648, 86, 648, 112, BLUE))}`,
};
