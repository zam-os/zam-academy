// The buildings of the town: every finished lesson adds one. A building
// stands on the origin, is at most 100 wide and 106 high and holds no text.
import { ALL_LESSONS } from "../curriculum";
import { box, dot, INK, shape, stroke, times } from "./scenes/ink";
import { at } from "./scenes/picture";

const GLASS = "#cfeaf5";
const LIGHT = "#ffe9a8";
const RED = "#d2432f";
const STONE = "#e9dcc3";
/** Rows of windows; the first one starts at x, y. */
const panes = (
	x: number,
	y: number,
	columns: number,
	rows: number,
	[dx, dy]: [number, number],
	[w, h]: [number, number],
): string =>
	times(columns * rows, (i) =>
		box(
			x + (i % columns) * dx,
			y + Math.floor(i / columns) * dy,
			w,
			h,
			i % 3 ? GLASS : LIGHT,
			1.5,
		),
	);
const door = (x: number, w = 14, h = 24, colour = "#7d5638"): string =>
	box(x - w / 2, -h, w, h, colour, 2);
const roof = (w: number, y: number, h: number, colour: string): string =>
	shape([[-w / 2, y], [0, y - h], [w / 2, y]], colour);
/** A striped awning hanging from the line y. */
const awning = (x: number, y: number, w: number, colour: string): string =>
	`${box(x, y, w, 13, "#fffdf6")}${times(Math.ceil(w / 20), (i) => box(x + i * 20, y, 10, 13, colour))}`;
const bush = (x: number, r = 8, colour = "#5da35a"): string =>
	`${dot(x, -r, r, colour)}${dot(x + r, -r * 0.8, r * 0.8, colour)}`;
const small = (x: number, s = 0.4, leaf = "#5da35a"): string =>
	at(x, 0, `<path d="M0 0V-50" stroke="#7d5638" stroke-width="10"/>${dot(-14, -62, 24, leaf)}${dot(16, -66, 26, leaf)}${dot(0, -88, 25, leaf)}`, s);
const clock = (x: number, y: number, r: number): string =>
	`${dot(x, y, r, "#fffdf6", `stroke="${INK}" stroke-width="2.500"`)}${stroke(`M${x} ${y - r * 0.6}V${y}H${x + r * 0.5}`, INK, 2.5)}`;
const fence = (from: number, to: number, y = 0): string =>
	`${stroke(`M${from} ${y - 7}H${to}M${from} ${y - 15}H${to}`, "#a8703f", 3)}${stroke(times(Math.floor((to - from) / 12) + 1, (i) => `M${from + i * 12} ${y}v-20`), "#8a5a30", 4)}`;
const wheel = (x: number, r = 6): string =>
	`${dot(x, -r, r, INK)}${dot(x, -r, r * 0.4, "#c9cfd6")}`;

const ART: Record<string, [name: string, art: string]> = {
	/* 1 Natürliche Zahlen */
	"nz-1-zahlenmenge": [
		"Hochhaus",
		`${box(-24, -96, 48, 96, "#5b8fc4", 2)}${panes(-18, -90, 3, 6, [13, 14], [9, 9])}${door(0, 14, 10, "#23303f")}${stroke("M-20-96V-104H-4M8-96V-104H20", "#f0a020", 3)}${bush(-44)}${bush(32)}`,
	],
	"nz-2-stufenzahlen": [
		"Güterbahnhof",
		`${box(-48, -58, 96, 34, STONE)}${shape([[-54, -56], [-44, -74], [44, -74], [54, -56]], "#8a4a34")}${panes(-40, -50, 5, 1, [18, 0], [10, 14])}${box(-50, -24, 30, 16, RED, 2)}${box(-16, -24, 30, 16, "#2f8fce", 2)}${box(18, -24, 30, 16, "#e0a92e", 2)}${stroke("M-20-13H18", INK, 2.5)}${wheel(-42, 4.5)}${wheel(-28, 4.5)}${wheel(-8, 4.5)}${wheel(6, 4.5)}${wheel(26, 4.5)}${wheel(40, 4.5)}`,
	],
	"nz-3-zahlenstrahl": [
		"Haltestelle",
		`${stroke("M-46-76H46M-30-76l8 12M22-64l8-12", "#3f4b5a", 2.5)}${box(-34, -60, 72, 46, RED, 8)}${box(-34, -26, 72, 6, "#fffdf6")}${times(3, (i) => box(-27 + i * 21, -52, 16, 20, GLASS, 3))}${wheel(-18)}${wheel(-4)}${wheel(12)}${wheel(26)}${stroke("M-46 0V-60", "#3f4b5a", 3.5)}${dot(-46, -60, 9, "#ffd23c", 'stroke="#2c7d42" stroke-width="3"')}${stroke("M-49-64v8M-43-64v8M-49-60h6", "#2c7d42", 2)}`,
	],
	"nz-4-runden": [
		"Aussichtshügel",
		`<path d="M-50 0Q-28-4-16-40T10-58Q30-56 36-26T50 0Z" fill="#7cbf6b"/>${stroke("M-38-4Q-14-12-10-30T8-50", "#f4e3b8", 5)}${stroke("M8-58V-80M24-54V-80", "#8a5a30", 3.5)}${shape([[0, -78], [16, -96], [32, -78]], "#c2503a")}${stroke("M8-66H24", "#8a5a30", 3)}${dot(-22, -30, 7, "#f7b52c", `stroke="${INK}" stroke-width="1.500"`)}${small(38, 0.26)}`,
	],
	"nz-7-addieren-subtrahieren": [
		"Ziegelwerk",
		`${box(14, -92, 15, 60, "#b65a3e")}${box(12, -96, 19, 7, "#8a3f2a")}${shape([[-46, -34], [-46, -56], [-22, -42], [-22, -56], [2, -42], [2, -56], [26, -42], [48, -42], [48, -34]], "#8a3f2a")}${box(-46, -36, 94, 36, "#d97b58")}${panes(-38, -30, 3, 1, [17, 0], [11, 11])}${door(26, 22, 24, "#6b7480")}${times(6, (i) => box(-44 + (i % 3) * 13 + (i > 2 ? 6 : 0), i > 2 ? -14 : -7, 12, 6, "#cf4f34", 1))}`,
	],
	"nz-8-multiplizieren-dividieren": [
		"Kino",
		`${box(-46, -74, 92, 74, "#7446a8", 3)}${box(-50, -60, 100, 24, "#ffd23c", 4)}${stroke("M-36-54v12M-28-54l-7 6 7 6M-19-54v12M-8-42v-12l10 12v-12", RED, 3)}${dot(18, -48, 5.5, "none", `stroke="${RED}" stroke-width="3"`)}${times(9, (i) => dot(-44 + i * 11, -65, 2.4, "#fff3b0"))}${box(-14, -28, 28, 28, "#3b2560", 2)}${stroke("M0-28V0", "#ffd23c", 2)}${box(-42, -28, 20, 22, LIGHT, 2)}${box(22, -28, 20, 22, LIGHT, 2)}${stroke("M-38-6v-8M-32-6v-14M-26-6v-5", RED, 3)}${stroke("M27-10l10-12M27-22l10 12", "#2563a8", 3)}`,
	],
	"nz-9-sachaufgaben": [
		"Supermarkt",
		`${box(-48, -50, 96, 50, "#f3efe4", 2)}${box(-50, -58, 100, 13, "#2c7d42", 2)}${awning(-44, -42, 60, "#2c7d42")}${box(-42, -28, 26, 20, GLASS, 1)}${box(-12, -28, 26, 20, GLASS, 1)}${dot(-34, -14, 5, RED)}${dot(-24, -14, 5, "#e98a2a")}${dot(-6, -14, 5, "#7cbf6b")}${dot(5, -14, 5, "#f2c632")}${box(22, -36, 20, 36, "#8fb6cc", 1)}${stroke("M32-36V0", "#fffdf6", 2)}${stroke("M-10-76h6l5 12h14l4-9H-2", INK, 3)}${dot(3, -60, 2.500, INK)}${dot(12, -60, 2.500, INK)}`,
	],
	"nz-folgen": [
		"Stufenturm",
		`${times(5, (i) => box(-48 + i * 19, -18 - i * 18, 19, 18 + i * 18, ["#f2c96a", "#eeb04c", "#e8963a", "#dc7a34", "#c95f34"][i], 1))}${times(15, (i) => (i % 5) * 18 + 18 > Math.floor(i / 5) * 24 + 16 ? box(-42 + (i % 5) * 19, -16 - Math.floor(i / 5) * 24, 7, 10, LIGHT, 1) : "")}${stroke("M38-90V-104", INK, 2.5)}${shape([[38, -104], [52, -99], [38, -94]], RED)}`,
	],
	"nz-rechenregeln": [
		"Marktstand",
		`${stroke("M-40 0V-52M40 0V-52", "#8a5a30", 5)}${shape([[-50, -50], [-36, -76], [36, -76], [50, -50]], "#fffdf6")}${times(3, (i) => shape([[-50 + i * 40, -50], [-36 + i * 29, -76], [-22 + i * 29, -76], [-31 + i * 40, -50]], RED))}${box(-46, -26, 92, 26, "#c98d52", 2)}${stroke("M-46-14H46", "#a8703f", 2)}${dot(-32, -31, 6, RED)}${dot(-21, -31, 6, RED)}${dot(-26, -40, 6, RED)}${dot(0, -31, 6, "#e98a2a")}${dot(11, -31, 6, "#e98a2a")}${dot(28, -31, 6, "#7cbf6b")}${dot(37, -31, 5, "#7cbf6b")}`,
	],
	/* 2 Ganze Zahlen */
	"gz-1-negative-zahlen": [
		"Eishalle",
		`<path d="M-50-28Q0-86 50-28V0H-50Z" fill="#9fd0ea"/><path d="M-50-28Q0-86 50-28" fill="none" stroke="#3f7fae" stroke-width="5"/>${box(-50, -24, 100, 24, "#e9f5fb")}${panes(-44, -18, 3, 1, [13, 0], [9, 12])}${panes(10, -18, 3, 1, [13, 0], [9, 12])}${door(0, 16, 20, "#2563a8")}${stroke("M0-56V-32M-10-50L10-38M-10-38L10-50", "#fff", 3.5)}`,
	],
	"gz-3-zahlengerade": [
		"U-Bahnhof",
		`${box(-46, -10, 92, 10, "#a3abb3", 1)}${shape([[-34, -8], [34, -8], [22, 0], [-22, 0]], "#3f4b5a")}${stroke("M-22-3H22M-28-6H28", "#d8d3c8", 1.5)}${stroke("M-46-10V-32H46V-10M-23-32V-10M0-32V-10M23-32V-10", "#5f6b78", 3)}${stroke("M-34-32V-62", "#3f4b5a", 4)}${box(-50, -94, 32, 32, "#1f5fae", 3)}${stroke("M-41-87v12q0 7 7 7t7-7v-12", "#fff", 5)}${box(8, -58, 36, 18, "#fffdf6", 2)}${stroke("M14-49H38M20-54l-6 5 6 5", "#1f5fae", 3)}${stroke("M14-40V-32M38-40V-32", "#3f4b5a", 3)}`,
	],
	"gz-zustandsaenderungen": [
		"Wetterstation",
		`${stroke("M-30 0L-24-34M8 0L2-34M-11 0V-34", "#8a5a30", 4)}${box(-32, -66, 42, 32, "#fffdf6", 2, 'stroke="#a3abb3" stroke-width="2"')}${stroke("M-27-58H5M-27-51H5M-27-44H5", "#a3abb3", 2.5)}${at(-11, 0, roof(52, -66, 14, "#5b8fc4"))}${stroke("M34 0V-86", "#6b7480", 4)}${stroke("M20-86H48", "#6b7480", 3)}${dot(20, -86, 6, RED)}${dot(48, -86, 6, RED)}${box(28, -62, 12, 44, "#fffdf6", 6, `stroke="${INK}" stroke-width="2"`)}${stroke("M34-24V-46", RED, 4)}${dot(34, -24, 5, RED)}`,
	],
	/* 3 Geometrische Figuren */
	"ge-1-grundbegriffe": [
		"Leuchtturm",
		`${shape([[4, -88], [50, -104], [50, -72]], "#ffe08a", 'opacity=".75"')}<path d="M-50 0Q-40-14-20-12H26Q44-12 50 0Z" fill="#a3abb3"/>${shape([[-17, -10], [-11, -78], [11, -78], [17, -10]], "#fffdf6")}${shape([[-15.500, -27], [-14, -44], [14, -44], [15.500, -27]], RED)}${shape([[-12.500, -61], [-11, -78], [11, -78], [12.500, -61]], RED)}${box(-15, -81, 30, 4, INK, 1)}${box(-8, -95, 16, 14, "#ffd23c", 1)}${roof(24, -95, 9, INK)}${box(-4, -22, 8, 12, "#7d5638", 2)}`,
	],
	"ge-2-lagebeziehungen": [
		"Fußgängerbrücke",
		`${box(-50, -9, 100, 9, "#6b7480")}${stroke("M-44-4H44", "#f4efe2", 2, 'stroke-dasharray="9 8"')}${stroke("M-36 0V-46M36 0V-46", "#c2503a", 7)}<path d="M-50-44H50V-52H-50Z" fill="#c2503a"/>${stroke("M-48-52V-68M-32-52V-68M-16-52V-68M0-52V-68M16-52V-68M32-52V-68M48-52V-68M-48-68H48", "#8a3f2a", 3)}${box(-18, -24, 34, 15, "#2f8fce", 4)}${box(-12, -21, 9, 7, GLASS, 1)}${box(1, -21, 9, 7, GLASS, 1)}${wheel(-10, 4.5)}${wheel(8, 4.5)}${dot(-6, -76, 4.5, "#f2c9a0")}${stroke("M-6-70V-60", "#2c7d42", 6)}`,
	],
	"uf-1-umfang": [
		"Streichelzoo",
		`<path d="M-50 0Q0-14 50 0Z" fill="#86c07a"/>${at(-20, -8, `${box(-22, -32, 44, 32, "#d9955c")}${roof(58, -31, 24, "#8a3f2a")}${box(-9, -24, 18, 24, "#5f3b20", 2)}${stroke("M-22-20H-9M9-20H22", "#b5743f", 2)}`)}${at(26, -10, `<ellipse cy="-13" rx="13" ry="8" fill="#fffdf6"/>${dot(13, -21, 6, "#fffdf6")}${stroke("M-8-8V0M-3-8V0M5-8V0M10-8V0", "#c9bfae", 3)}${stroke("M12-26l-3-7M16-26l1-7", "#8a7a66", 2.5)}${dot(15, -22, 1.3, INK)}`)}${fence(-48, 48)}`,
	],
	"uf-2-umfang-vielecke": [
		"Spielplatz",
		`<path d="M-50 0Q0-12 50 0Z" fill="#f0d9a0"/>${stroke("M-30-2V-52M-10-2V-52", "#8a5a30", 5)}${box(-34, -36, 28, 5, "#c98d52")}${shape([[-38, -52], [-20, -72], [-2, -52]], "#2f8fce")}${stroke("M-8-34Q12-28 19-11T34-6", "#e0a92e", 6)}${stroke("M-30-14H-10M-30-24H-10", "#8a5a30", 3)}${stroke("M20-46H48M20-46L16-2M48-46L50-2", "#c2503a", 4)}${stroke("M28-46V-20M40-46V-20", INK, 1.8)}${box(25, -21, 18, 4, INK, 1)}`,
	],
	"ge-koordinaten-erster-quadrant": [
		"Schatzpark",
		`<path d="M-50 0Q-20-20 0-16T50 0Z" fill="#f0d28a"/>${stroke("M-14-14Q-20-44-8-66", "#a8703f", 7)}${stroke("M-8-66Q-28-78-40-62M-8-66Q-24-90-36-84M-8-66Q0-90 16-88M-8-66Q14-78 24-60M-8-66Q-6-56-14-44", "#3f8f4a", 6)}${dot(-12, -62, 3.5, "#7d4f24")}${dot(-4, -61, 3.5, "#7d4f24")}${box(8, -26, 32, 18, "#8a5a30", 2)}<path d="M8-26Q24-42 40-26Z" fill="#a8703f"/>${stroke("M8-20H40M24-32V-10", "#ffd23c", 3)}${dot(24, -20, 3.5, "#ffd23c")}${stroke("M-42-12l10 8M-32-12l-10 8", RED, 4)}`,
	],
	"ge-winkel-bis-180": [
		"Drehkran",
		`${box(-34, -10, 46, 10, "#6b7480", 2)}${stroke("M-18-8V-86M-6-8V-86", "#f0a020", 4)}${stroke(times(6, (i) => `M${i % 2 ? -6 : -18} ${-10 - i * 13}L${i % 2 ? -18 : -6} ${-23 - i * 13}`), "#f0a020", 2.5)}${box(-22, -94, 18, 14, "#2563a8", 2)}${box(-14, -91, 9, 7, GLASS, 1)}${stroke("M-12-92L46-66M-12-92L-42-98M-12-100L46-66M-12-100L-42-98", "#f0a020", 3.5)}${box(-48, -100, 12, 12, "#6b7480", 1)}${stroke("M42-68V-36", INK, 2)}${box(30, -36, 24, 10, "#cf6b4a", 1)}`,
	],
	"ge-umfang-dreieck": [
		"Sonnensegel",
		`<path d="M-50 0Q0-10 50 0Z" fill="#86c07a"/>${stroke("M-42 0V-66M42 0V-52M4 0V-98", "#8a5a30", 5)}${shape([[-42, -64], [4, -96], [42, -50]], "#f7b52c")}${shape([[-42, -64], [4, -96], [-2, -57]], "#ffd76a")}${times(4, (i) => dot(-32 + i * 11, -71 - i * 7.5, 3, "#fffdf6", `stroke="${RED}" stroke-width="1.500"`))}${times(4, (i) => dot(12 + i * 8, -86 + i * 10, 3, "#fffdf6", `stroke="${RED}" stroke-width="1.500"`))}${box(-26, -14, 52, 4, "#a8703f", 1)}${stroke("M-20-10V0M20-10V0", "#a8703f", 4)}`,
	],
	/* 4 Flächeninhalt */
	"uf-3-flaechen-vergleichen": [
		"Wohnhaus",
		`${box(-36, -60, 72, 60, "#f3d9a8")}${roof(92, -58, 34, "#c2503a")}${box(18, -90, 10, 20, "#8a3f2a")}${box(-28, -52, 22, 18, GLASS, 1)}${box(6, -52, 22, 18, LIGHT, 1)}${stroke("M-17-52V-34M17-52V-34", "#fffdf6", 2)}${box(-28, -26, 22, 16, LIGHT, 1)}${door(16)}${bush(-48, 8)}${bush(40, 7)}`,
	],
	"uf-5-flaeche-rechteck": [
		"Marktplatz",
		`<path d="M-50 0L-38-22H38L50 0Z" fill="#e9dcc3"/>${stroke("M-46-7H46M-42-15H42M-25 0L-19-22M0 0V-22M25 0L19-22", "#b9a27c", 2)}<ellipse cy="-14" rx="26" ry="8" fill="#a3abb3"/><ellipse cy="-17" rx="22" ry="6" fill="#7cc4e8"/>${box(-4, -52, 8, 36, "#a3abb3", 2)}<ellipse cy="-52" rx="14" ry="4.500" fill="#a3abb3"/>${stroke("M0-54Q-2-78-14-60M0-54Q2-78 14-60M-14-50Q-20-40-18-24M14-50Q20-40 18-24", "#5cb3e0", 3)}`,
	],
	"uf-6-zusammengesetzt": [
		"Schwimmbad",
		`<path d="M-50 0V-22H-4V-38H50V0Z" fill="#fffdf6"/><path d="M-44-5V-17H2V-33H45V-5Z" fill="#49b0dc"/>${stroke("M-36-11q5-4 10 0t10 0M12-25q5-4 10 0t10 0M4-10q5-4 10 0t10 0", "#d8f1fb", 2.5)}${stroke("M-38-20V-74M-24-20V-74M-38-34H-24M-38-46H-24M-38-58H-24", "#6b7480", 3.5)}${box(-42, -78, 44, 6, RED, 2)}${dot(34, -14, 7, "#fffdf6", `stroke="${RED}" stroke-width="4"`)}${shape([[20, -60], [36, -78], [52, -60]], "#f7b52c")}${stroke("M36-62V-38", "#8a5a30", 3)}`,
	],
	"fl-flaecheneinheiten": [
		"Sternwarte",
		`${box(-34, -40, 68, 40, STONE, 1)}<path d="M-32-40a32 32 0 0 1 64 0Z" fill="#8f9dab"/><path d="M4-71L24-62 8-40H-8Z" fill="#23303f"/>${stroke("M4-52L28-80", "#fffdf6", 10)}${stroke("M22-73L29-81", "#2563a8", 11)}${box(-38, -44, 76, 6, "#6b7480", 1)}${panes(-28, -30, 2, 1, [44, 0], [12, 14])}${door(0, 16, 26)}<path d="M-40-92l2 5 5 1-4 3 1 6-4-3-5 3 1-6-4-3 6-1Z" fill="#f7b52c"/>`,
	],
	/* 5 Größen */
	"gr-1-masszahl-schaetzen": [
		"Busbahnhof",
		`${stroke("M-40 0V-70M40 0V-70", "#6b7480", 5)}<path d="M-50-68Q0-88 50-68V-62Q0-80-50-62Z" fill="#2563a8"/>${box(-32, -46, 66, 40, "#2f8fce", 6)}${times(3, (i) => box(-26 + i * 17, -39, 13, 14, GLASS, 2))}${box(25, -39, 8, 26, GLASS, 2)}${box(-32, -20, 54, 4, "#fffdf6")}${wheel(-18, 7)}${wheel(18, 7)}`,
	],
	"gr-2-laenge-masse": [
		"Schreinerei",
		`${box(-46, -48, 72, 48, "#c98d52")}${stroke("M-46-36H26M-46-24H26M-46-12H26", "#a8703f", 2)}${shape([[-52, -46], [-36, -68], [16, -68], [32, -46]], "#6d4526")}${box(-38, -40, 18, 15, GLASS, 1)}${box(-10, -32, 26, 32, "#6d4526", 2)}${stroke("M3-32V0", "#c98d52", 2)}${times(4, (i) => box(28 + (i % 2) * 2, -6 - i * 6, 22, 5, i % 2 ? "#e0b073" : "#d19a58", 1))}<path d="M-26-76H4l12-10H-16Z" fill="#b9c2cb"/>${stroke("M-26-76l4 4 4-4 4 4 4-4 4 4 4-4 4 4 4-4", "#6b7480", 2)}${box(10, -92, 14, 9, RED, 3)}`,
	],
	"gr-3-geld-zeit-hohlmass": [
		"Bahnhof",
		`${box(-48, -46, 96, 46, "#e8b98a")}${shape([[-52, -44], [-42, -60], [42, -60], [52, -44]], "#8a3f2a")}${box(-14, -84, 28, 84, "#f0cda4")}${roof(38, -83, 20, "#8a3f2a")}${clock(0, -66, 10)}${panes(-42, -36, 2, 1, [13, 0], [9, 18])}${panes(20, -36, 2, 1, [13, 0], [9, 18])}<path d="M-9 0V-28a9 9 0 0 1 18 0V0Z" fill="#7d5638"/>`,
	],
	"gr-7-sachaufgaben": [
		"Bäckerei",
		`${box(-40, -64, 80, 64, "#fbe3c0")}${shape([[-48, -62], [-34, -84], [34, -84], [48, -62]], "#b5643a")}${panes(-28, -56, 3, 1, [22, 0], [12, 14])}${awning(-40, -38, 80, "#d97b2f")}${box(-34, -24, 40, 20, LIGHT, 1)}<ellipse cx="-22" cy="-10" rx="9" ry="5" fill="#c9853f"/><ellipse cx="-4" cy="-10" rx="9" ry="5" fill="#c9853f"/>${door(24, 18, 25)}<path d="M-14-94c-10-12 10-14 14-3 4-11 24-9 14 3-5 6-11 1-14-3-3 4-9 9-14 3Z" fill="none" stroke="#a8602a" stroke-width="4.500"/>`,
	],
	"gr-alltagsbrueche": [
		"Café",
		`${box(-36, -58, 72, 58, "#f6cfd6")}${box(-40, -64, 80, 9, "#a03c6a", 2)}${awning(-36, -44, 72, "#a03c6a")}${box(-28, -28, 32, 20, GLASS, 1)}${door(20, 18, 28, "#a03c6a")}${at(0, -66, `<path d="M-14-22H12V-8q0 8-8 8H-6q-8 0-8-8Z" fill="#fffdf6" stroke="${INK}" stroke-width="2.500"/>${stroke("M12-18q9-1 8 6t-9 6", INK, 2.5)}${stroke("M-7-27q-4-4 0-8M4-27q-4-4 0-8", "#8f9dab", 2.5)}`)}${stroke("M-46 0V-16M-52-16H-40", "#6b7480", 3)}`,
	],
	/* 6 Daten */
	"da-1-diagramme": [
		"Schule",
		`${box(-50, -44, 100, 44, "#f2c96a")}${box(-16, -66, 32, 66, "#e8b24c")}${roof(44, -65, 20, "#c2503a")}${clock(0, -56, 7)}${panes(-46, -38, 2, 2, [15, 18], [10, 12])}${panes(20, -38, 2, 2, [15, 18], [10, 12])}${box(-10, -26, 20, 26, "#7d5638", 2)}${stroke("M0-26V0", "#f2c96a", 2)}${box(-10, -42, 20, 9, LIGHT, 1)}`,
	],
	"da-3-verzerrungen": [
		"Plakatwand",
		`${stroke("M-30 0V-30M30 0V-30M-30-6L-20-28M30-6L20-28", "#6b7480", 5)}${box(-48, -90, 96, 62, "#fffdf6", 3, `stroke="${INK}" stroke-width="3"`)}${stroke("M-36-82V-38H38", INK, 3)}${box(-26, -54, 14, 15, "#2563a8", 1)}${box(-4, -64, 14, 25, "#e98a2a", 1)}${box(18, -78, 14, 39, "#2c7d42", 1)}${bush(-46, 7)}${bush(38, 7)}`,
	],
	/* 7 Gleichungen */
	"gl-zahlenraetsel": [
		"Rätselhaus",
		`${shape([[-34, 0], [-40, -58], [30, -66], [36, 0]], "#6fb8a8")}${shape([[-48, -56], [-8, -96], [38, -65]], "#7446a8")}${box(-30, -48, 18, 18, LIGHT, 9)}${box(10, -52, 16, 16, LIGHT, 1, 'transform="rotate(12 18 -44)"')}${stroke("M-9-30q0-11 10-11t10 10q0 6-7 9t-3 8", "#fffdf6", 6)}${dot(1, -4.500, 3.500, "#fffdf6")}${bush(-48, 7)}${small(44, 0.26)}`,
	],
	"gl-rechteck-rueckwaerts": [
		"Gewächshaus",
		`${shape([[-46, 0], [-46, -38], [0, -68], [46, -38], [46, 0]], "#d9f1ec")}${bush(-34, 9)}${bush(20, 10)}${stroke("M-8 0V-24M-8-14q-9 0-10-9M-8-18q9 0 10-9", "#3f8f4a", 3.5)}${dot(-8, -28, 5, RED)}${stroke("M-46 0V-38L0-68 46-38V0M-46-38H46M-23 0V-53M0 0V-68M23 0V-53", "#4f9a88", 3)}${box(-50, -4, 100, 4, "#a8703f", 1)}`,
	],
};
export const buildingName = (id: string): string => ART[id][0];
export const building = (id: string): string => ART[id][1];
/** The building alone, for a list or beside a plan. */
export const buildingIcon = (id: string): string =>
	`<svg class="building-icon" viewBox="-54 -108 108 112" aria-hidden="true">${building(id)}</svg>`;
export const planNumber = (id: string): number =>
	ALL_LESSONS.findIndex((lesson) => lesson.id === id) + 1;
