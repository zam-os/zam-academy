// LB 4.3 — Bewegung (Geschwindigkeit, Weg-Zeit-Diagramm, Anhalteweg, Trägheit, Verkehr).
import {
	AMBER,
	AMBER_SOFT,
	BLUE,
	BLUE_SOFT,
	GREEN,
	GREEN_SOFT,
	INDIGO,
	INDIGO_SOFT,
	INK,
	label,
	PAPER,
	RED,
	RED_SOFT,
} from "./ink";
import { at, type Picture, when } from "./picture";
import { arrow, bench, box, roomBg, trackBg } from "./props";

const bike = (x: number, y: number): string =>
	at(
		x,
		y,
		`<circle cx="-32" cy="18" r="22" fill="none" stroke="${INK}" stroke-width="6"/>
		<circle cx="32" cy="18" r="22" fill="none" stroke="${INK}" stroke-width="6"/>
		<path d="M-32 18L-4-12H24L32 18M-4-12L6 18H-32M24-12L18-28H30" fill="none" stroke="${INDIGO}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
	);

/** Lesson 34: Uniform motion v = s : t and conversion m/s <-> km/h (* 3.6). */
export const speedScene: Picture = {
	label:
		"Messstrecke für gleichförmige Bewegung mit einstellbarem Weg und Zeit für v = s : t",
	art: `${trackBg()}
	<path d="M84 286V228M84 228H126L114 244L126 260H84" fill="${GREEN}" stroke="${INK}" stroke-width="4"/>
	${when("s0", `${bike(294, 248)}${arrow(102, 266, 236, 266, INDIGO, 8)}`)}
	${when("s1", `${bike(454, 248)}${arrow(102, 266, 396, 266, INDIGO, 8)}`)}
	${when("s2", `${bike(640, 248)}${arrow(102, 266, 580, 266, INDIGO, 8)}`)}
	${when("s0+t0", `${label(400, 52, "30 m : 6 s = 5 m/s", INDIGO_SOFT, INDIGO)}${label(400, 128, "5 · 3,6 = 18 km/h", GREEN_SOFT, GREEN)}`)}
	${when("s0+t1", `${label(400, 52, "30 m : 12 s = 2,5 m/s", INDIGO_SOFT, INDIGO)}${label(400, 128, "2,5 · 3,6 = 9 km/h", BLUE_SOFT, BLUE)}`)}
	${when("s1+t0", `${label(400, 52, "60 m : 6 s = 10 m/s", AMBER_SOFT, AMBER)}${label(400, 128, "10 · 3,6 = 36 km/h", AMBER_SOFT, AMBER)}`)}
	${when("s1+t1", `${label(400, 52, "60 m : 12 s = 5 m/s", INDIGO_SOFT, INDIGO)}${label(400, 128, "5 · 3,6 = 18 km/h", GREEN_SOFT, GREEN)}`)}
	${when("s2+t0", `${label(400, 52, "120 m : 6 s = 20 m/s", RED_SOFT, RED)}${label(400, 128, "20 · 3,6 = 72 km/h", RED_SOFT, RED)}`)}
	${when("s2+t1", `${label(400, 52, "120 m : 12 s = 10 m/s", AMBER_SOFT, AMBER)}${label(400, 128, "10 · 3,6 = 36 km/h", AMBER_SOFT, AMBER)}`)}
	${label(400, 356, "v = s : t · mal 3,6 für km/h", PAPER, INK)}`,
};

/** Lesson 35: Distance-time graphs — straight line (constant), steeper (faster), horizontal (pause), curve (force). */
export const motionGraphScene: Picture = {
	label:
		"Weg-Zeit-Diagramm mit gleichförmiger Geraden, Pause und beschleunigter Kurve",
	art: `${roomBg("#e7ecfa", "#8c96ad")}
	${box(36, 34, 336, 296, PAPER, 16, 'stroke="#6f7e92" stroke-width="4"')}
	<path d="M88 76V286H346" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
	<path d="M88 128H336M88 182H336M88 236H336" stroke="#dfe6f2" stroke-width="3"/>
	${when("0", `<path d="M88 286L330 96" fill="none" stroke="${INDIGO}" stroke-width="9" stroke-linecap="round"/><g fill="${INDIGO}"><circle cx="148" cy="238" r="10"/><circle cx="208" cy="191" r="10"/><circle cx="330" cy="96" r="10"/></g>${label(588, 122, "Gerade = konstant", INDIGO_SOFT, INDIGO)}${label(588, 212, "3 m/s: 6 · 12 · 24 m", PAPER, INK)}`)}
	${when("1", `<path d="M88 286L216 86" fill="none" stroke="${RED}" stroke-width="9" stroke-linecap="round"/><path d="M88 286L336 206" fill="none" stroke="${BLUE}" stroke-width="9" stroke-linecap="round"/>${label(588, 122, "Steiler = schneller", RED_SOFT, RED)}${label(588, 212, "Flacher = langsamer", BLUE_SOFT, BLUE)}`)}
	${when("2", `<path d="M88 286L178 182H268L334 110" fill="none" stroke="${INDIGO}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M178 182H268" stroke="${AMBER}" stroke-width="11" stroke-linecap="round"/>${label(588, 122, "Waagerecht = Pause", AMBER_SOFT, AMBER)}${label(588, 212, "Zeit läuft · s bleibt", PAPER, INK)}`)}
	${when("3", `<path d="M88 286Q220 278 328 96" fill="none" stroke="${GREEN}" stroke-width="9" stroke-linecap="round"/>${label(588, 122, "Kurve = Kraft wirkt!", GREEN_SOFT, GREEN)}${label(588, 212, "Kein Straßenbild!", RED_SOFT, RED)}`)}
	${label(400, 366, "Achsen: Zeit t (rechts) · Weg s (hoch)", PAPER, INK)}`,
};

/** Lesson 36: Stopping distance = reaction + braking (strictly proportional bars: 10 px per metre!). */
export const stoppingScene: Picture = {
	label:
		"Maßstäbliche Balken für Reaktionsweg und Bremsweg bei 30, 50 und 60 km/h sowie bei Nässe",
	art: `${trackBg()}
	<path d="M100 286V268M200 286V268M300 286V268M400 286V268M500 286V268M600 286V268M700 286V268" stroke="${INK}" stroke-width="4"/>
	${when(
		"0",
		`<rect x="100" y="182" width="90" height="58" rx="8" fill="#e6a228" stroke="${INK}" stroke-width="4"/>
		<rect x="190" y="182" width="90" height="58" rx="8" fill="${RED}" stroke="${INK}" stroke-width="4"/>
		${label(400, 52, "30 km/h → 9 m + 9 m = 18 m", GREEN_SOFT, GREEN)}
		${label(400, 124, "Reaktionsweg (gelb) + Bremsweg (rot)", PAPER, INK)}
		${label(400, 356, "Überschlägige Faustformel (trocken)", PAPER, INK)}`,
	)}
	${when(
		"1",
		`<rect x="100" y="182" width="150" height="58" rx="8" fill="#e6a228" stroke="${INK}" stroke-width="4"/>
		<rect x="250" y="182" width="250" height="58" rx="8" fill="${RED}" stroke="${INK}" stroke-width="4"/>
		${label(400, 52, "50 km/h → 15 m + 25 m = 40 m", AMBER_SOFT, AMBER)}
		${label(400, 124, "15 m Reaktion + 25 m Bremsweg", PAPER, INK)}
		${label(400, 356, "Deutlich länger als bei 30 km/h!", PAPER, INK)}`,
	)}
	${when(
		"2",
		`<rect x="100" y="182" width="180" height="58" rx="8" fill="#e6a228" stroke="${INK}" stroke-width="4"/>
		<rect x="280" y="182" width="360" height="58" rx="8" fill="${RED}" stroke="${INK}" stroke-width="4"/>
		${label(400, 52, "60 km/h → 18 m + 36 m = 54 m", RED_SOFT, RED)}
		${label(400, 124, "2× Tempo → 4× Bremsweg (36 m vs. 9 m)!", RED_SOFT, RED)}
		${label(400, 356, "Bremsweg wächst im Quadrat!", PAPER, INK)}`,
	)}
	${when(
		"3",
		`<rect x="100" y="182" width="220" height="58" rx="8" fill="#e6a228" stroke="${INK}" stroke-width="4"/>
		<rect x="320" y="182" width="420" height="58" rx="8" fill="${RED}" stroke="${INK}" stroke-width="4" stroke-dasharray="14 8"/>
		${label(400, 52, "Nässe oder Ablenkung → noch länger!", RED_SOFT, RED)}
		${label(400, 124, "Faustformel = Modellwert, keine Garantie", AMBER_SOFT, AMBER)}
		${label(400, 356, "Immer Reserve für Sicht & Fahrbahn!", PAPER, INK)}`,
	)}`,
};

/** Lesson 37: Inertia — trolley + loose/heavy/secured block stopping at bumper. */
export const inertiaScene: Picture = {
	label:
		"Rollwagen mit Klotz am Prellbock: Trägheit eines losen, eines schweren und eines gesicherten Klotzes",
	art: `${roomBg("#e7ecfa", "#8c96ad")}${bench(316)}
	<rect x="650" y="218" width="42" height="98" rx="6" fill="#5e6878" stroke="${INK}" stroke-width="5"/>
	${when(
		"0",
		`<rect x="180" y="256" width="180" height="34" rx="8" fill="${INDIGO}" stroke="${INK}" stroke-width="5"/>
		<circle cx="216" cy="300" r="18" fill="${INK}"/><circle cx="324" cy="300" r="18" fill="${INK}"/>
		<rect x="234" y="198" width="72" height="56" rx="8" fill="#e6a63e" stroke="${INK}" stroke-width="5"/>
		${arrow(380, 232, 496, 232, INDIGO, 9)}
		${label(400, 52, "Wagen & Klotz rollen gemeinsam", INDIGO_SOFT, INDIGO)}
		${label(400, 360, "Tippe eine Situation an!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`<rect x="468" y="256" width="180" height="34" rx="8" fill="${INDIGO}" stroke="${INK}" stroke-width="5"/>
		<circle cx="504" cy="300" r="18" fill="${INK}"/><circle cx="612" cy="300" r="18" fill="${INK}"/>
		<g transform="translate(658 176) rotate(24)"><rect x="-36" y="-28" width="72" height="56" rx="8" fill="#e6a63e" stroke="${INK}" stroke-width="5"/></g>
		${arrow(544, 198, 616, 178, RED, 9)}
		${label(400, 52, "Wagen stoppt · loser Klotz fliegt weiter!", RED_SOFT, RED)}
		${label(400, 360, "Trägheit: behält Bewegung bei", PAPER, INK)}`,
	)}
	${when(
		"2",
		`<rect x="160" y="256" width="144" height="34" rx="8" fill="${INDIGO}" stroke="${INK}" stroke-width="5"/>
		<rect x="206" y="216" width="52" height="38" rx="6" fill="#e6a63e" stroke="${INK}" stroke-width="4"/>
		<rect x="424" y="256" width="176" height="34" rx="8" fill="${INDIGO}" stroke="${INK}" stroke-width="5"/>
		<rect x="454" y="166" width="116" height="88" rx="10" fill="#c96f28" stroke="${INK}" stroke-width="5"/>
		${label(400, 52, "Größere Masse = größere Trägheit!", AMBER_SOFT, AMBER)}
		${label(400, 360, "Mehr Masse → größere Bremskraft", PAPER, INK)}`,
	)}
	${when(
		"3",
		`<rect x="468" y="256" width="180" height="34" rx="8" fill="${INDIGO}" stroke="${INK}" stroke-width="5"/>
		<circle cx="504" cy="300" r="18" fill="${INK}"/><circle cx="612" cy="300" r="18" fill="${INK}"/>
		<rect x="522" y="198" width="72" height="56" rx="8" fill="#e6a63e" stroke="${INK}" stroke-width="5"/>
		<path d="M510 256V214H606V256" fill="none" stroke="${GREEN}" stroke-width="11" stroke-linejoin="round"/>
		${label(400, 52, "Gurt & Sicherung bremsen mit ab!", GREEN_SOFT, GREEN)}
		${label(400, 360, "Kontrollierte Bremskraft · Gepäck sichern", PAPER, INK)}`,
	)}`,
};

/** Lesson 38: Anticipatory road-safety judgement — ball between parked cars, wet bend, distraction. */
export const trafficScene: Picture = {
	label:
		"Straßensituation mit parkenden Autos, hervorrollendem Ball, nasser Fahrbahn und Sichtfeld",
	art: `${trackBg()}
	<rect x="44" y="218" width="150" height="72" rx="16" fill="#6d7e92" stroke="${INK}" stroke-width="5"/>
	<rect x="276" y="218" width="150" height="72" rx="16" fill="#526a82" stroke="${INK}" stroke-width="5"/>
	${when(
		"0",
		`<circle cx="236" cy="316" r="22" fill="#e69b28" stroke="${INK}" stroke-width="5"/>
		${bike(606, 294)}
		${label(400, 52, "Vorausschauend im Verkehr", INDIGO_SOFT, INDIGO)}
		${label(400, 128, "Sicht · Fahrbahn · Fehler anderer", PAPER, INK)}
		${label(400, 364, "Tippe eine Gefahr an!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`<circle cx="236" cy="316" r="22" fill="#e69b28" stroke="${INK}" stroke-width="5"/>
		${arrow(236, 266, 236, 300, RED, 9)}
		<polygon points="560,294 256,220 256,348" fill="#ffe07a" opacity=".28"/>
		${bike(594, 294)}
		${label(400, 52, "Ball rollt vor: verdecktes Kind möglich!", RED_SOFT, RED)}
		${label(400, 128, "Sofort Tempo runter & bremsbereit", AMBER_SOFT, AMBER)}`,
	)}
	${when(
		"2",
		`<ellipse cx="468" cy="336" rx="138" ry="26" fill="#5ea7d4" opacity=".72"/>
		<path d="M412 150L396 184M468 150L452 184M524 150L508 184" stroke="${BLUE}" stroke-width="6" stroke-linecap="round"/>
		${bike(616, 294)}
		${label(400, 52, "Nasse Fahrbahn & verdeckte Ecke", BLUE_SOFT, BLUE)}
		${label(400, 128, "Bremsweg wächst · Abstand halten!", RED_SOFT, RED)}`,
	)}
	${when(
		"3",
		`${bike(594, 294)}
		<rect x="500" y="182" width="40" height="62" rx="8" fill="#2d3848" stroke="${RED}" stroke-width="5"/>
		${label(400, 52, "Ablenkung (Handy / Musik)", RED_SOFT, RED)}
		${label(400, 128, "Spätere Reaktion → längerer Reaktionsweg!", AMBER_SOFT, AMBER)}`,
	)}`,
};
