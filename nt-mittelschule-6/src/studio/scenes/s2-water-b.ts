// LB 2.1 (Teil B) — Anomalie, Moleküle, Elektrolyse, Gasnachweise, Wasserkraft.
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
import { arrow, bench, box, roomBg, text } from "./props";

const h2o = (x: number, y: number, s = 1): string =>
	at(
		x,
		y,
		`<path d="M0-10L-34 22M0-10L34 22" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
		${atom(0, -12, 28, RED)}${at(0, -12, text("O", 36, PAPER))}
		${atom(-36, 24, 22, "#eef5fa")}${at(-36, 24, text("H", 36, INK))}
		${atom(36, 24, 22, "#eef5fa")}${at(36, 24, text("H", 36, INK))}`,
		s,
	);
const h2 = (x: number, y: number, s = 1): string =>
	at(
		x,
		y,
		`<path d="M-24 0H24" stroke="${INK}" stroke-width="9"/>
		${atom(-24, 0, 22, "#eef5fa")}${at(-24, 0, text("H", 36, INK))}
		${atom(24, 0, 22, "#eef5fa")}${at(24, 0, text("H", 36, INK))}`,
		s,
	);
const o2 = (x: number, y: number, s = 1): string =>
	at(
		x,
		y,
		`<path d="M-28 0H28" stroke="${INK}" stroke-width="10"/>
		${atom(-28, 0, 28, RED)}${at(-28, 0, text("O", 36, PAPER))}
		${atom(28, 0, 28, RED)}${at(28, 0, text("O", 36, PAPER))}`,
		s,
	);

/** Lesson 9: Water anomaly — 4 °C highest density, floating ice, winter lake, frost cracking. */
export const anomalyScene: Picture = {
	label:
		"Dichteanomalie von Wasser bei 0 °C und 4 °C, Wintersee mit Eisschicht und Frostsprengung",
	art: `${roomBg("#d9eaf7", "#8ca3b5")}
	${when(
		"0 1 2",
		`${bench(316)}
		${box(44, 114, 180, 202, "#eef7fc", 12, 'stroke="#5c829e" stroke-width="6"')}`,
	)}
	${when(
		"0",
		`<rect x="52" y="138" width="164" height="170" rx="8" fill="#d8f1fc" stroke="#5aa1cc" stroke-width="4"/>
		<polygon points="134,164 176,188 176,236 134,260 92,236 92,188" fill="none" stroke="${BLUE}" stroke-width="6"/>
		${label(524, 124, "0 °C · Eis (Gitter)", BLUE_SOFT, BLUE)}
		${label(524, 212, "Größeres Volumen", PAPER, INK)}
		${label(524, 296, "Eis schwimmt oben!", TEAL_SOFT, TEAL)}`,
	)}
	${when(
		"1",
		`<rect x="52" y="168" width="164" height="140" rx="8" fill="#3a86c4"/>
		<g fill="#194d80"><circle cx="88" cy="212" r="11"/><circle cx="118" cy="212" r="11"/><circle cx="148" cy="212" r="11"/><circle cx="178" cy="212" r="11"/><circle cx="102" cy="252" r="11"/><circle cx="134" cy="252" r="11"/><circle cx="166" cy="252" r="11"/></g>
		${label(524, 124, "4 °C · dichtestes Wasser", GREEN_SOFT, GREEN)}
		${label(524, 212, "Kleinstes Volumen", PAPER, INK)}
		${label(524, 296, "Sinkt im See nach unten!", BLUE_SOFT, BLUE)}`,
	)}
	${when(
		"2",
		`<rect x="52" y="154" width="164" height="154" rx="8" fill="#63aee0"/>
		${label(524, 124, "20 °C · warmes Wasser", AMBER_SOFT, AMBER)}
		${label(524, 212, "Dehnt sich etwas aus", PAPER, INK)}
		${label(524, 296, "Dichte kleiner als 4 °C", PAPER, INK)}`,
	)}
	${when(
		"3",
		`<rect y="110" width="800" height="36" fill="#edf8fe" stroke="#5b9cc4" stroke-width="5"/>
		<rect y="146" width="800" height="90" fill="#5da7d6"/>
		<rect y="236" width="800" height="114" fill="#2366a4"/>
		<rect y="350" width="800" height="50" fill="#6d5846"/>
		${at(616, 292, '<path d="M-40 0C-22-18 12-18 28-4L44-14V14L28 4C12 18-22 18-40 0Z" fill="#e69a46" stroke="#222b38" stroke-width="4"/>')}
		${label(224, 52, "Wintersee (tief)", BLUE_SOFT, BLUE)}
		${label(224, 126, "0 °C · Eisschicht", PAPER, BLUE)}
		${label(224, 292, "4 °C am Grund", GREEN_SOFT, GREEN)}`,
	)}
	${when(
		"4",
		`<path d="M90 360L170 116H362L334 360Z" fill="#7c8792" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
		<path d="M438 360L412 116H628L710 360Z" fill="#7c8792" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
		<polygon points="362,148 414,148 430,310 342,310" fill="#d8f1fc" stroke="${BLUE}" stroke-width="5"/>
		${arrow(360, 224, 290, 224, RED, 9)}${arrow(416, 224, 486, 224, RED, 9)}
		${label(400, 52, "Frostsprengung im Felsspalt", RED_SOFT, RED)}
		${label(400, 358, "Eis braucht mehr Raum!", PAPER, INK)}`,
	)}`,
};

/** Lesson 10: Atoms, elements, compounds & formulas (H2O, 2 H2O, H2, O2). */
export const moleculesScene: Picture = {
	label:
		"Kugelmodelle von Wassermolekülen H2O, Wasserstoff H2 und Sauerstoff O2",
	art: `${roomBg("#e3eef6", "#90a4b2")}${bench(316)}
	${when(
		"0",
		`${h2o(174, 198, 1.35)}
		${label(554, 134, "H₂O · Verbindung", BLUE_SOFT, BLUE)}
		${label(554, 222, "2 H-Atome + 1 O-Atom", PAPER, INK)}
		${label(400, 358, "2 verschiedene Atomsorten", GREEN_SOFT, GREEN)}`,
	)}
	${when(
		"1",
		`${h2o(132, 200, 1.15)}${h2o(306, 200, 1.15)}
		${label(614, 140, "2 H₂O", BLUE_SOFT, BLUE)}
		${label(614, 228, "4 H + 2 O", PAPER, INK)}
		${label(400, 358, "2 Moleküle = doppelt so viele Atome", GREEN_SOFT, GREEN)}`,
	)}
	${when(
		"2",
		`${h2(174, 202, 1.4)}
		${label(554, 134, "H₂ · Element", TEAL_SOFT, TEAL)}
		${label(554, 222, "2 H-Atome (eine Sorte)", PAPER, INK)}
		${label(400, 358, "Element = nur eine Atomsorte", TEAL_SOFT, TEAL)}`,
	)}
	${when(
		"3",
		`${o2(174, 202, 1.4)}
		${label(554, 134, "O₂ · Element", RED_SOFT, RED)}
		${label(554, 222, "2 O-Atome (eine Sorte)", PAPER, INK)}
		${label(400, 358, "2 Atome machen noch keine Verbindung!", AMBER_SOFT, AMBER)}`,
	)}`,
};

/** Lesson 11: Water electrolysis — chemical reaction with electrical energy, 2:1 gas volume, conserved atoms. */
export const electrolysisScene: Picture = {
	label:
		"Wasserzerlegung mit elektrischer Energie im Verhältnis 2 zu 1 und Atomerhaltung",
	art: `${roomBg("#e0ebf4", "#8ea1ad")}${bench(316)}
	${when(
		"0 1 2",
		`<path d="M122 86V268A100 46 0 0 0 322 268V86" fill="none" stroke="#628096" stroke-width="54" stroke-linecap="round"/>
		<path d="M122 96V268A100 46 0 0 0 322 268V96" fill="none" stroke="#7ac3e8" stroke-width="42"/>
		<rect x="184" y="330" width="76" height="44" rx="8" fill="#3a4a5e"/>
		<path d="M122 286V352H184M322 286V352H260" fill="none" stroke="${INK}" stroke-width="6"/>`,
	)}
	${when(
		"0",
		`${label(580, 146, "Strom: AUS", PAPER, INK)}
		${label(580, 232, "Nur flüssiges Wasser", BLUE_SOFT, BLUE)}
		${label(400, 44, "Starte die Elektrolyse!", BLUE_SOFT, BLUE)}`,
	)}
	${when(
		"1",
		`<rect x="101" y="96" width="42" height="58" fill="#fef0d2"/>
		<rect x="301" y="96" width="42" height="29" fill="#fde5e3"/>
		<g fill="#fff"><circle cx="122" cy="212" r="8"/><circle cx="116" cy="182" r="7"/><circle cx="322" cy="206" r="7"/></g>
		${label(580, 146, "Strom: AN", AMBER_SOFT, AMBER)}
		${label(580, 232, "Gasblasen steigen auf!", GREEN_SOFT, GREEN)}
		${label(400, 44, "Elektrische Energie wirkt", AMBER_SOFT, AMBER)}`,
	)}
	${when(
		"2",
		`<rect x="101" y="96" width="42" height="104" fill="#fef0d2"/>
		<rect x="301" y="96" width="42" height="52" fill="#fde5e3"/>
		${label(122, 52, "20 ml H₂", AMBER_SOFT, AMBER)}
		${label(322, 52, "10 ml O₂", RED_SOFT, RED)}
		${label(580, 156, "Verhältnis 2 : 1", GREEN_SOFT, GREEN)}
		${label(580, 244, "Neue Stoffe gebildet!", BLUE_SOFT, BLUE)}`,
	)}
	${when(
		"3",
		`${h2o(124, 174, 1)}${h2o(262, 174, 1)}
		${arrow(338, 174, 408, 174, BLUE, 10)}
		${h2(490, 140, 1)}${h2(490, 226, 1)}${o2(656, 184, 1)}
		${label(400, 48, "2 H₂O → 2 H₂ + O₂", BLUE_SOFT, BLUE)}
		${label(400, 358, "4 H & 2 O bleiben erhalten!", GREEN_SOFT, GREEN)}`,
	)}`,
};

/** Lesson 12: Gas tests — oxyhydrogen pop test (H2) vs. glowing splint (O2) vs. inconclusive. */
export const gasesScene: Picture = {
	label:
		"Gasnachweise im Unterricht: Knallgasprobe für Wasserstoff und Glimmspanprobe für Sauerstoff",
	art: `${roomBg("#e3edf5", "#90a4b0")}${bench(316)}
	${when(
		"0",
		`${box(64, 104, 306, 182, AMBER_SOFT, 16, `stroke="${AMBER}" stroke-width="5"`)}
		${box(430, 104, 306, 182, RED_SOFT, 16, `stroke="${RED}" stroke-width="5"`)}
		${label(217, 162, "Knallgasprobe", PAPER, AMBER)}
		${label(217, 232, "→ Wasserstoff", PAPER, INK)}
		${label(583, 162, "Glimmspanprobe", PAPER, RED)}
		${label(583, 232, "→ Sauerstoff", PAPER, INK)}
		${label(400, 48, "Nur im Unterricht mit Lehrkraft!", RED_SOFT, RED)}
		${label(400, 358, "Tippe eine Probe an!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`${at(236, 198, '<g transform="rotate(25)"><rect x="-32" y="-92" width="64" height="184" rx="32" fill="#fef5dc" stroke="#8097a8" stroke-width="6"/></g>')}
		<path d="M276 254L332 238L306 276L348 296L294 300" fill="#ff9824" stroke="${RED}" stroke-width="4"/>
		${label(566, 134, "Knallgasprobe positiv", AMBER_SOFT, AMBER)}
		${label(566, 218, "Wasserstoff brennt selbst!", RED_SOFT, RED)}
		${label(400, 358, "Brennbares Gas · mit Schutzbrille", PAPER, INK)}`,
	)}
	${when(
		"2",
		`${at(236, 198, '<rect x="-32" y="-96" width="64" height="192" rx="32" fill="#fde9e8" stroke="#8097a8" stroke-width="6"/><path d="M0 108V-10" stroke="#7d4f26" stroke-width="10" stroke-linecap="round"/><path d="M0-62L22-14L0 2L-22-14Z" fill="#ff7c24"/><circle cy="-14" r="10" fill="#ffe07a"/>')}
		${label(566, 134, "Glimmspan flammt auf!", RED_SOFT, RED)}
		${label(566, 218, "Sauerstoff fördert Brand", GREEN_SOFT, GREEN)}
		${label(400, 358, "Sauerstoff brennt nicht selbst!", PAPER, INK)}`,
	)}
	${when(
		"3",
		`${at(236, 198, '<rect x="-32" y="-96" width="64" height="192" rx="32" fill="#eef4f8" stroke="#8097a8" stroke-width="6"/><path d="M0 108V0" stroke="#7d4f26" stroke-width="10" stroke-linecap="round"/><circle cy="-2" r="8" fill="#5b6672"/>')}
		${label(566, 134, "Farblos & Span erlischt", PAPER, INK)}
		${label(566, 218, "Kein sicherer Nachweis!", RED_SOFT, RED)}
		${label(400, 358, "Für H₂ fehlt die Knallgasprobe", PAPER, INK)}`,
	)}`,
};

/** Lesson 13: Hydropower plant — energy chain + river ecology trade-off. */
export const hydroScene: Picture = {
	label:
		"Wasserkraftwerk mit Stausee, Fallrohr, Turbine, Generator und Fischtreppe",
	art: `<rect width="800" height="400" fill="#dfeff9"/>
	<path d="M0 156H246V282H0Z" fill="#3a8fc4"/>
	<path d="M246 116H316V334H246Z" fill="#7c8792" stroke="${INK}" stroke-width="5"/>
	<path d="M246 232L436 286" fill="none" stroke="#2f85be" stroke-width="34" stroke-linecap="round"/>
	<rect x="436" y="294" width="364" height="46" fill="#4fa4cf"/>
	<rect y="334" width="800" height="66" fill="#6b8064"/>
	<circle cx="458" cy="272" r="42" fill="#e6b85c" stroke="#7d5318" stroke-width="6"/>
	<rect x="560" y="220" width="126" height="84" rx="12" fill="#4b647d" stroke="${INK}" stroke-width="5"/>
	<path d="M500 272H560" stroke="${INK}" stroke-width="12"/>
	${when("0", `${label(156, 70, "1. Lageenergie (Stausee)", BLUE_SOFT, BLUE)}${arrow(124, 102, 124, 148, BLUE, 8)}${label(400, 366, "Wasser liegt hoch gespeichert", PAPER, INK)}`)}
	${when("1", `${label(346, 70, "2. Bewegungsenergie", TEAL_SOFT, TEAL)}${arrow(290, 244, 396, 274, "#ffe07a", 9)}${label(400, 366, "Fließendes Wasser rauscht abwärts", PAPER, INK)}`)}
	${when("2", `${label(458, 70, "3. Turbine: mechanisch", AMBER_SOFT, AMBER)}<circle cx="458" cy="272" r="54" fill="none" stroke="${AMBER}" stroke-width="7" stroke-dasharray="12 8"/>${label(400, 366, "Wasser dreht das Turbinenrad", PAPER, INK)}`)}
	${when("3", `${label(602, 70, "4. Generator: elektrisch", GREEN_SOFT, GREEN)}<path d="M624 134L606 176H628L614 214" fill="none" stroke="#f5b82e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>${label(400, 366, "Erneuerbar · aber Wehre prüfen!", AMBER_SOFT, AMBER)}`)}`,
};
