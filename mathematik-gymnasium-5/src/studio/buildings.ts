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
	/* 1 Zahlen, Plus und Minus */
	"nz-1-unendlich": [
		"Hochhaus",
		`${box(-24, -96, 48, 96, "#5b8fc4", 2)}${panes(-18, -90, 3, 6, [13, 14], [9, 9])}${door(0, 14, 10, "#23303f")}${stroke("M-20-96V-104H-4M8-96V-104H20", "#f0a020", 3)}${bush(-44)}${bush(32)}`,
	],
	"nz-2-grosse-zahlen": [
		"Rathaus",
		`${box(-46, -44, 92, 44, "#f0dcae")}${shape([[-26, -44], [-26, -62], [-18, -62], [-18, -72], [-9, -72], [-9, -82], [9, -82], [9, -72], [18, -72], [18, -62], [26, -62], [26, -44]], "#f0dcae")}${shape([[-50, -43], [-42, -54], [-26, -54], [-26, -43]], "#b5472f")}${shape([[26, -43], [26, -54], [42, -54], [50, -43]], "#b5472f")}${stroke("M0-82V-104", INK, 2.5)}${shape([[0, -104], [20, -99], [0, -93]], "#2f8fce")}${clock(0, -65, 8)}${panes(-40, -36, 2, 1, [16, 0], [10, 14])}${panes(16, -36, 2, 1, [16, 0], [10, 14])}${panes(-12, -48, 2, 1, [14, 0], [9, 12])}<path d="M-9 0V-20a9 9 0 0 1 18 0V0Z" fill="#7d5638"/>${box(-14, -3, 28, 3, "#c9b27e")}`,
	],
	"nz-3-stellenwert": [
		"Güterbahnhof",
		`${box(-48, -58, 96, 34, STONE)}${shape([[-54, -56], [-44, -74], [44, -74], [54, -56]], "#8a4a34")}${panes(-40, -50, 5, 1, [18, 0], [10, 14])}${box(-50, -24, 30, 16, RED, 2)}${box(-16, -24, 30, 16, "#2f8fce", 2)}${box(18, -24, 30, 16, "#e0a92e", 2)}${stroke("M-20-13H18", INK, 2.5)}${wheel(-42, 4.5)}${wheel(-28, 4.5)}${wheel(-8, 4.5)}${wheel(6, 4.5)}${wheel(26, 4.5)}${wheel(40, 4.5)}`,
	],
	"nz-4-roemisch": [
		"Römermuseum",
		`${shape([[-50, -58], [0, -88], [50, -58]], STONE)}${shape([[-30, -62], [0, -79], [30, -62]], "#c9b78f")}${box(-46, -58, 92, 8, "#d8c8a6")}${box(-40, -50, 80, 40, "#a8835a")}${times(5, (i) => box(-42 + i * 18.5, -50, 10, 40, "#f8f2e4", 1))}${box(-47, -10, 94, 5, "#d8c8a6")}${box(-50, -5, 100, 5, "#c9b78f")}`,
	],
	"nz-5-zahlenstrahl": [
		"Haltestelle",
		`${stroke("M-46-76H46M-30-76l8 12M22-64l8-12", "#3f4b5a", 2.5)}${box(-34, -60, 72, 46, RED, 8)}${box(-34, -26, 72, 6, "#fffdf6")}${times(3, (i) => box(-27 + i * 21, -52, 16, 20, GLASS, 3))}${wheel(-18)}${wheel(-4)}${wheel(12)}${wheel(26)}${stroke("M-46 0V-60", "#3f4b5a", 3.5)}${dot(-46, -60, 9, "#ffd23c", 'stroke="#2c7d42" stroke-width="3"')}${stroke("M-49-64v8M-43-64v8M-49-60h6", "#2c7d42", 2)}`,
	],
	"nz-6-runden": [
		"Aussichtshügel",
		`<path d="M-50 0Q-28-4-16-40T10-58Q30-56 36-26T50 0Z" fill="#7cbf6b"/>${stroke("M-38-4Q-14-12-10-30T8-50", "#f4e3b8", 5)}${stroke("M8-58V-80M24-54V-80", "#8a5a30", 3.5)}${shape([[0, -78], [16, -96], [32, -78]], "#c2503a")}${stroke("M8-66H24", "#8a5a30", 3)}${dot(-22, -30, 7, "#f7b52c", `stroke="${INK}" stroke-width="1.500"`)}${small(38, 0.26)}`,
	],
	"nz-7-negative-zahlen": [
		"Eishalle",
		`<path d="M-50-28Q0-86 50-28V0H-50Z" fill="#9fd0ea"/><path d="M-50-28Q0-86 50-28" fill="none" stroke="#3f7fae" stroke-width="5"/>${box(-50, -24, 100, 24, "#e9f5fb")}${panes(-44, -18, 3, 1, [13, 0], [9, 12])}${panes(10, -18, 3, 1, [13, 0], [9, 12])}${door(0, 16, 20, "#2563a8")}${stroke("M0-56V-32M-10-50L10-38M-10-38L10-50", "#fff", 3.5)}`,
	],
	"nz-8-zahlengerade": [
		"U-Bahnhof",
		`${box(-46, -10, 92, 10, "#a3abb3", 1)}${shape([[-34, -8], [34, -8], [22, 0], [-22, 0]], "#3f4b5a")}${stroke("M-22-3H22M-28-6H28", "#d8d3c8", 1.5)}${stroke("M-46-10V-32H46V-10M-23-32V-10M0-32V-10M23-32V-10", "#5f6b78", 3)}${stroke("M-34-32V-62", "#3f4b5a", 4)}${box(-50, -94, 32, 32, "#1f5fae", 3)}${stroke("M-41-87v12q0 7 7 7t7-7v-12", "#fff", 5)}${box(8, -58, 36, 18, "#fffdf6", 2)}${stroke("M14-49H38M20-54l-6 5 6 5", "#1f5fae", 3)}${stroke("M14-40V-32M38-40V-32", "#3f4b5a", 3)}`,
	],
	"nz-9-aussagen": [
		"Zeitungshaus",
		`${box(-42, -54, 84, 54, "#7f97ad", 2)}${panes(-36, -46, 2, 2, [14, 20], [10, 13])}${panes(14, -46, 2, 2, [14, 20], [10, 13])}${door(0, 16, 26, "#33506b")}${stroke("M-22-54V-60M22-54V-60", INK, 3)}${box(-30, -100, 60, 40, "#fffdf6", 2, `stroke="${INK}" stroke-width="2.500"`)}${box(-25, -95, 50, 7, INK, 1)}${box(-25, -84, 22, 18, "#8fc0dc", 1)}${stroke("M3-82H24M3-76H24M3-70H18", "#8d9aa8", 2.5)}`,
	],
	"nz-10-schriftlich": [
		"Ziegelwerk",
		`${box(14, -92, 15, 60, "#b65a3e")}${box(12, -96, 19, 7, "#8a3f2a")}${shape([[-46, -34], [-46, -56], [-22, -42], [-22, -56], [2, -42], [2, -56], [26, -42], [48, -42], [48, -34]], "#8a3f2a")}${box(-46, -36, 94, 36, "#d97b58")}${panes(-38, -30, 3, 1, [17, 0], [11, 11])}${door(26, 22, 24, "#6b7480")}${times(6, (i) => box(-44 + (i % 3) * 13 + (i > 2 ? 6 : 0), i > 2 ? -14 : -7, 12, 6, "#cf4f34", 1))}`,
	],
	"nz-11-summen": [
		"Bank",
		`${box(-42, -56, 84, 56, "#dfe6ec", 1)}${box(-48, -64, 96, 9, "#2c7d42", 2)}${dot(0, -78, 14, "#f0b429")}${dot(0, -78, 9, "none", 'stroke="#a8741a" stroke-width="2.500"')}${panes(-34, -46, 2, 2, [14, 20], [10, 14])}${panes(12, -46, 2, 2, [14, 20], [10, 14])}${door(0, 16, 34, "#23303f")}${stroke("M0-34V0", "#a3abb3", 2)}`,
	],
	"nz-12-differenzen": [
		"Wetterstation",
		`${stroke("M-30 0L-24-34M8 0L2-34M-11 0V-34", "#8a5a30", 4)}${box(-32, -66, 42, 32, "#fffdf6", 2, 'stroke="#a3abb3" stroke-width="2"')}${stroke("M-27-58H5M-27-51H5M-27-44H5", "#a3abb3", 2.5)}${at(-11, 0, roof(52, -66, 14, "#5b8fc4"))}${stroke("M34 0V-86", "#6b7480", 4)}${stroke("M20-86H48", "#6b7480", 3)}${dot(20, -86, 6, RED)}${dot(48, -86, 6, RED)}${box(28, -62, 12, 44, "#fffdf6", 6, `stroke="${INK}" stroke-width="2"`)}${stroke("M34-24V-46", RED, 4)}${dot(34, -24, 5, RED)}`,
	],
	"nz-13-gleichungen": [
		"Marktstand",
		`${stroke("M-40 0V-52M40 0V-52", "#8a5a30", 5)}${shape([[-50, -50], [-36, -76], [36, -76], [50, -50]], "#fffdf6")}${times(3, (i) => shape([[-50 + i * 40, -50], [-36 + i * 29, -76], [-22 + i * 29, -76], [-31 + i * 40, -50]], RED))}${box(-46, -26, 92, 26, "#c98d52", 2)}${stroke("M-46-14H46", "#a8703f", 2)}${dot(-32, -31, 6, RED)}${dot(-21, -31, 6, RED)}${dot(-26, -40, 6, RED)}${dot(0, -31, 6, "#e98a2a")}${dot(11, -31, 6, "#e98a2a")}${dot(28, -31, 6, "#7cbf6b")}${dot(37, -31, 5, "#7cbf6b")}`,
	],
	"nz-14-rechenvorteile": [
		"Supermarkt",
		`${box(-48, -50, 96, 50, "#f3efe4", 2)}${box(-50, -58, 100, 13, "#2c7d42", 2)}${awning(-44, -42, 60, "#2c7d42")}${box(-42, -28, 26, 20, GLASS, 1)}${box(-12, -28, 26, 20, GLASS, 1)}${dot(-34, -14, 5, RED)}${dot(-24, -14, 5, "#e98a2a")}${dot(-6, -14, 5, "#7cbf6b")}${dot(5, -14, 5, "#f2c632")}${box(22, -36, 20, 36, "#8fb6cc", 1)}${stroke("M32-36V0", "#fffdf6", 2)}${stroke("M-10-76h6l5 12h14l4-9H-2", INK, 3)}${dot(3, -60, 2.500, INK)}${dot(12, -60, 2.500, INK)}`,
	],
	"nz-15-terme": [
		"Rechenzentrum",
		`${box(-44, -62, 88, 62, "#3f4b5a", 3)}${times(18, (i) => dot(-33 + (i % 6) * 13, -50 + Math.floor(i / 6) * 13, 4.2, [1, 3, 4, 7, 9, 12, 14, 17].includes(i) ? "#ffd23c" : "#6d7b8a"))}${door(0, 16, 14, "#23303f")}${box(-34, -72, 28, 10, "#a3abb3", 1)}${stroke("M24-62V-96M14-90H34M17-80H31", "#6b7480", 3)}`,
	],
	/* 2 Figuren */
	"ge-1-koordinaten": [
		"Schatzpark",
		`<path d="M-50 0Q-20-20 0-16T50 0Z" fill="#f0d28a"/>${stroke("M-14-14Q-20-44-8-66", "#a8703f", 7)}${stroke("M-8-66Q-28-78-40-62M-8-66Q-24-90-36-84M-8-66Q0-90 16-88M-8-66Q14-78 24-60M-8-66Q-6-56-14-44", "#3f8f4a", 6)}${dot(-12, -62, 3.5, "#7d4f24")}${dot(-4, -61, 3.5, "#7d4f24")}${box(8, -26, 32, 18, "#8a5a30", 2)}<path d="M8-26Q24-42 40-26Z" fill="#a8703f"/>${stroke("M8-20H40M24-32V-10", "#ffd23c", 3)}${dot(24, -20, 3.5, "#ffd23c")}${stroke("M-42-12l10 8M-32-12l-10 8", RED, 4)}`,
	],
	"ge-2-schreibweisen": [
		"Leuchtturm",
		`${shape([[4, -88], [50, -104], [50, -72]], "#ffe08a", 'opacity=".75"')}<path d="M-50 0Q-40-14-20-12H26Q44-12 50 0Z" fill="#a3abb3"/>${shape([[-17, -10], [-11, -78], [11, -78], [17, -10]], "#fffdf6")}${shape([[-15.500, -27], [-14, -44], [14, -44], [15.500, -27]], RED)}${shape([[-12.500, -61], [-11, -78], [11, -78], [12.500, -61]], RED)}${box(-15, -81, 30, 4, INK, 1)}${box(-8, -95, 16, 14, "#ffd23c", 1)}${roof(24, -95, 9, INK)}${box(-4, -22, 8, 12, "#7d5638", 2)}`,
	],
	"ge-3-lot-abstand": [
		"Fußgängerbrücke",
		`${box(-50, -9, 100, 9, "#6b7480")}${stroke("M-44-4H44", "#f4efe2", 2, 'stroke-dasharray="9 8"')}${stroke("M-36 0V-46M36 0V-46", "#c2503a", 7)}<path d="M-50-44H50V-52H-50Z" fill="#c2503a"/>${stroke("M-48-52V-68M-32-52V-68M-16-52V-68M0-52V-68M16-52V-68M32-52V-68M48-52V-68M-48-68H48", "#8a3f2a", 3)}${box(-18, -24, 34, 15, "#2f8fce", 4)}${box(-12, -21, 9, 7, GLASS, 1)}${box(1, -21, 9, 7, GLASS, 1)}${wheel(-10, 4.5)}${wheel(8, 4.5)}${dot(-6, -76, 4.5, "#f2c9a0")}${stroke("M-6-70V-60", "#2c7d42", 6)}`,
	],
	"ge-4-kreis-gerade": [
		"Riesenrad",
		`${stroke("M0-56L-30 0M0-56L30 0", "#6b7480", 5)}${dot(0, -56, 40, "none", `stroke="${RED}" stroke-width="4"`)}${stroke("M0-96V-16M-40-56H40M-28-84L28-28M28-84L-28-28", "#8d9aa8", 2)}${times(8, (i) => dot(Math.round(40 * Math.cos((i * Math.PI) / 4)), Math.round(-56 + 40 * Math.sin((i * Math.PI) / 4)), 7, ["#f7b52c", "#2f8fce", "#5da35a", "#d96a1c"][i % 4], `stroke="${INK}" stroke-width="2"`))}${dot(0, -56, 6, INK)}${box(-44, -4, 88, 4, "#a8703f", 1)}`,
	],
	"ge-5-zwei-kreise": [
		"Springbrunnen",
		`<ellipse cy="-9" rx="50" ry="9" fill="#a3abb3"/><ellipse cy="-13" rx="44" ry="7" fill="#7cc4e8"/>${box(-5, -46, 10, 34, "#a3abb3", 2)}<ellipse cy="-46" rx="22" ry="5" fill="#8793a0"/><ellipse cy="-48" rx="18" ry="3.500" fill="#a8d9f2"/>${stroke("M0-50Q-4-86-30-60T-38-18M0-50Q4-86 30-60T38-18M0-50V-88M0-50Q-2-78-14-66M0-50Q2-78 14-66", "#5fb4de", 3.500)}`,
	],
	"ge-6-punkte-bedingungen": [
		"Feuerwache",
		`${box(-46, -46, 72, 46, "#e4e0d6", 2)}${box(-48, -52, 76, 9, RED, 2)}${box(26, -92, 20, 92, "#d8d2c4", 1)}${roof(28, -91, 13, RED).replace("<polygon", '<polygon transform="translate(36 0)"')}${panes(31, -82, 1, 3, [0, 22], [10, 12])}${times(2, (i) => `${box(-41 + i * 33, -34, 28, 34, "#5f6b78", 2)}`)}${box(-38, -24, 22, 20, RED, 3)}${box(-34, -21, 14, 7, GLASS, 1)}${dot(-33, -3, 3.500, INK)}${dot(-21, -3, 3.500, INK)}${box(-30, -28, 6, 4, "#2f8fce", 1)}${stroke("M-8-26H20M-8-17H20M-8-8H20", "#4b5663", 2.500)}`,
	],
	"ge-7-winkel": [
		"Drehkran",
		`${box(-34, -10, 46, 10, "#6b7480", 2)}${stroke("M-18-8V-86M-6-8V-86", "#f0a020", 4)}${stroke(times(6, (i) => `M${i % 2 ? -6 : -18} ${-10 - i * 13}L${i % 2 ? -18 : -6} ${-23 - i * 13}`), "#f0a020", 2.5)}${box(-22, -94, 18, 14, "#2563a8", 2)}${box(-14, -91, 9, 7, GLASS, 1)}${stroke("M-12-92L46-66M-12-92L-42-98M-12-100L46-66M-12-100L-42-98", "#f0a020", 3.5)}${box(-48, -100, 12, 12, "#6b7480", 1)}${stroke("M42-68V-36", INK, 2)}${box(30, -36, 24, 10, "#cf6b4a", 1)}`,
	],
	"ge-8-vierecke": [
		"Drachenwiese",
		`<path d="M-50 0Q-10-24 50-6V0Z" fill="#86c07a"/>${shape([[-20, -100], [-4, -82], [-20, -48], [-36, -82]], "#d2432f")}${shape([[-20, -100], [-4, -82], [-20, -82]], "#f0a020")}${shape([[-36, -82], [-20, -82], [-20, -48]], "#f7b52c")}${stroke("M-20-48Q-6-30 6-14", "#5f4a34", 1.800)}${shape([[28, -78], [42, -66], [28, -40], [14, -66]], "#2f8fce")}${shape([[28, -78], [42, -66], [28, -66]], "#9cc8ee")}${stroke("M28-40Q22-24 12-14", "#5f4a34", 1.800)}${box(4, -16, 10, 6, "#8a5a30", 1)}`,
	],
	"ge-9-viereck-eigenschaften": [
		"Kunsthalle",
		`${shape([[-46, -52], [-22, -76], [48, -76], [24, -52]], "#f7d9a0")}${shape([[24, -52], [48, -76], [48, -24], [24, 0]], "#c98a4a")}${box(-46, -52, 70, 52, "#eab463")}${box(-38, -44, 22, 16, "#2f8fce", 1)}${dot(-27, -36, 5, "#ffd23c")}${box(-8, -44, 22, 16, "#d2432f", 1)}${shape([[3, -41], [11, -31], [-5, -31]], "#fffdf6")}${door(-11, 16, 22)}${shape([[31, -44], [41, -54], [41, -34], [31, -24]], GLASS)}`,
	],
	/* 3 Mal und Geteilt */
	"mu-1-multiplizieren": [
		"Kino",
		`${box(-46, -74, 92, 74, "#7446a8", 3)}${box(-50, -60, 100, 24, "#ffd23c", 4)}${stroke("M-36-54v12M-28-54l-7 6 7 6M-19-54v12M-8-42v-12l10 12v-12", RED, 3)}${dot(18, -48, 5.5, "none", `stroke="${RED}" stroke-width="3"`)}${times(9, (i) => dot(-44 + i * 11, -65, 2.4, "#fff3b0"))}${box(-14, -28, 28, 28, "#3b2560", 2)}${stroke("M0-28V0", "#ffd23c", 2)}${box(-42, -28, 20, 22, LIGHT, 2)}${box(22, -28, 20, 22, LIGHT, 2)}${stroke("M-38-6v-8M-32-6v-14M-26-6v-5", RED, 3)}${stroke("M27-10l10-12M27-22l10 12", "#2563a8", 3)}`,
	],
	"mu-2-dividieren": [
		"Fahrradhalle",
		`${box(-48, -54, 96, 8, "#2f8fce", 2)}${stroke("M-42-46V0M42-46V0M0-46V0", "#6b7480", 4)}${times(2, (i) => at(-21 + i * 42, 0, `${dot(-10, -9, 8, "none", `stroke="${INK}" stroke-width="2.500"`)}${dot(10, -9, 8, "none", `stroke="${INK}" stroke-width="2.500"`)}${stroke("M-10-9L-4-22H7L10-9M-4-22L1-9H-10M7-22L1-9M-8-25H-1M5-27H10", i ? RED : "#2c7d42", 2.500)}`))}${stroke("M-46-2H46", "#a3abb3", 3)}`,
	],
	"mu-3-teilbarkeit": [
		"Süßwarenladen",
		`${box(-42, -58, 84, 58, "#f9d3df", 2)}${awning(-46, -48, 92, "#d94f7c")}${box(-34, -30, 38, 22, GLASS, 1)}${times(3, (i) => `${stroke(`M${-26 + i * 11}-10V-20`, "#fffdf6", 2)}${dot(-26 + i * 11, -22, 5, ["#d2432f", "#f0b429", "#2c7d42"][i])}`)}${door(22, 16, 28, "#a83a60")}${stroke("M-20-58V-80M20-58V-80", "#fffdf6", 4)}${dot(-20, -86, 12, "#e98a2a")}${dot(-20, -86, 6, "#fffdf6")}${dot(20, -86, 12, "#7446a8")}${dot(20, -86, 6, "#fffdf6")}`,
	],
	"mu-4-primfaktoren": [
		"Baumschule",
		`<path d="M-50 0Q0-12 50 0Z" fill="#86c07a"/>${stroke("M0-4V-34L-22-56M0-34L22-56M-22-56L-34-76M-22-56L-10-76M22-56L10-76M22-56L34-76", "#7d5638", 5)}${times(4, (i) => dot([-34, -10, 10, 34][i], -82, 12, "#4f9a55"))}${dot(-22, -54, 7, "#7cbf6b")}${dot(22, -54, 7, "#7cbf6b")}${small(-40, 0.22)}${small(40, 0.22)}`,
	],
	"mu-5-zaehlprinzip": [
		"Modehaus",
		`${box(-46, -72, 92, 72, "#8c6fc0", 2)}${box(-50, -78, 100, 8, "#5c4391", 2)}${times(3, (i) => `${box(-40 + i * 28, -64, 24, 26, "#fffdf6", 1)}${at(-28 + i * 28, -51, shape([[-9, -7], [-4, -9], [4, -9], [9, -7], [7, 0], [5, -1], [5, 9], [-5, 9], [-5, -1], [-7, 0]], ["#d2432f", "#2f8fce", "#e0a92e"][i]))}`)}${box(-40, -30, 28, 22, LIGHT, 1)}${door(2, 18, 30, "#3b2560")}${box(16, -30, 28, 22, LIGHT, 1)}`,
	],
	"mu-6-vorzeichen": [
		"Aufzugsturm",
		`${box(8, -58, 40, 58, "#e8c48e", 1)}${panes(14, -50, 2, 3, [15, 16], [11, 10])}${box(-34, -100, 34, 100, GLASS, 2)}${stroke("M-34-100V0M0-100V0M-34-75H0M-34-50H0M-34-25H0", "#5f7f94", 2.500)}${stroke("M-17-100V-66", INK, 2)}${box(-28, -68, 22, 24, RED, 3)}${box(-24, -63, 14, 10, LIGHT, 1)}${box(-38, -104, 42, 6, "#3f4b5a", 1)}`,
	],
	"mu-7-rechenvorteile": [
		"Lagerhaus",
		`${box(-46, -52, 92, 52, "#b7683f", 1)}${shape([[-50, -50], [-30, -76], [30, -76], [50, -50]], "#7d3f26")}${box(-34, -40, 40, 40, "#5f3b20", 1)}${box(-30, -18, 16, 18, "#d9a567", 1)}${box(-13, -18, 16, 18, "#c98d52", 1)}${box(-22, -35, 16, 17, "#e2b87c", 1)}${box(14, -40, 24, 16, GLASS, 1)}${stroke("M26-40V-24", "#fffdf6", 2)}${box(18, -14, 14, 14, "#d9a567", 1)}`,
	],
	"mu-8-potenzen": [
		"Stufenturm",
		`${times(5, (i) => box(-48 + i * 19, -18 - i * 18, 19, 18 + i * 18, ["#f2c96a", "#eeb04c", "#e8963a", "#dc7a34", "#c95f34"][i], 1))}${times(15, (i) => (i % 5) * 18 + 18 > Math.floor(i / 5) * 24 + 16 ? box(-42 + (i % 5) * 19, -16 - Math.floor(i / 5) * 24, 7, 10, LIGHT, 1) : "")}${stroke("M38-90V-104", INK, 2.5)}${shape([[38, -104], [52, -99], [38, -94]], RED)}`,
	],
	"mu-9-quadratzahlen": [
		"Gewächshaus",
		`${shape([[-46, 0], [-46, -38], [0, -68], [46, -38], [46, 0]], "#d9f1ec")}${bush(-34, 9)}${bush(20, 10)}${stroke("M-8 0V-24M-8-14q-9 0-10-9M-8-18q9 0 10-9", "#3f8f4a", 3.5)}${dot(-8, -28, 5, RED)}${stroke("M-46 0V-38L0-68 46-38V0M-46-38H46M-23 0V-53M0 0V-68M23 0V-53", "#4f9a88", 3)}${box(-50, -4, 100, 4, "#a8703f", 1)}`,
	],
	"mu-10-zehnerpotenzen": [
		"Planetarium",
		`${box(-46, -28, 92, 28, STONE, 1)}<path d="M-38-28a38 38 0 0 1 76 0Z" fill="#2b3a67"/>${times(7, (i) => dot(-24 + ((i * 19) % 50), -34 - ((i * 13) % 24), 1.8, "#ffe9a8"))}${dot(8, -78, 9, "#f0a94a")}${stroke("M-8-74Q8-68 24-84", "#fffdf6", 3)}${panes(-38, -20, 2, 1, [13, 0], [9, 11])}${panes(16, -20, 2, 1, [13, 0], [9, 11])}${door(0, 14, 20)}`,
	],
	"mu-11-gleichungen": [
		"Molkerei",
		`${box(-46, -42, 62, 42, "#eef3f6", 2)}${shape([[-50, -40], [-15, -62], [20, -40]], "#3f8fb0")}${panes(-40, -34, 2, 1, [16, 0], [11, 12])}${door(2, 14, 24, "#3f8fb0")}${box(-40, -14, 24, 14, "#c98d52", 1)}${times(3, (i) => box(-37 + i * 7, -21, 5, 11, "#fff", 1.500, `stroke="${INK}" stroke-width="1.300"`))}<path d="M22 0V-54q0-6 5-10V-78H41V-64q5 4 5 10V0Z" fill="#fff" stroke="${INK}" stroke-width="2.500"/>${box(25, -86, 18, 9, "#2f8fce", 2)}${box(23.500, -44, 21, 22, "#bfe0f2")}${dot(34, -33, 6, "#3f8fb0")}`,
	],
	"te-1-gliedern": [
		"Montagehalle",
		`<path d="M-48 0V-34Q0-86 48-34V0Z" fill="#c9d3dc"/><path d="M-52-32Q0-90 52-32" fill="none" stroke="#5b6f84" stroke-width="6" stroke-linecap="round"/>${box(-30, -34, 60, 34, "#33435a", 2)}${stroke("M-30-29H30", "#f0a020", 3.500)}${stroke("M-4-29V-20", "#f0a020", 2.500)}${box(-14, -20, 20, 9, "#2f8fce", 1)}${box(-22, -11, 38, 11, "#e98a2a", 1)}${dot(0, -50, 9, "#f7b52c", `stroke="${INK}" stroke-width="2.500" stroke-dasharray="5 2"`)}${dot(0, -50, 3, INK)}`,
	],
	"te-2-punkt-vor-strich": [
		"Kieswerk",
		`<path d="M-50 0Q-34-40-20-42T10 0Z" fill="#e5c07b"/><path d="M-36-22Q-24-38-16-38" fill="none" stroke="#c99a55" stroke-width="3"/>${box(18, -62, 30, 40, "#e08a2c", 2)}${shape([[18, -22], [48, -22], [38, -10], [28, -10]], "#b5661a")}${stroke("M22-24V0M44-24V0", "#6b7480", 4)}${stroke("M34-66L-16-48", "#3f4b5a", 7)}${stroke("M8-56V0", "#6b7480", 3)}${box(24, -54, 18, 10, GLASS, 1)}`,
	],
	"te-3-distributivgesetz": [
		"Gärtnerei",
		`<path d="M-50 0V-8H50V0Z" fill="#8f6a3c"/>${box(8, -40, 38, 33, "#f3d9a8", 1)}${at(27, 0, roof(50, -38, 19, "#2c7d42"))}${box(13, -31, 12, 11, GLASS, 1)}${at(37, -7, door(0, 11, 21))}${times(4, (i) => `${stroke(`M${-44 + i * 12}-8V-22`, "#3f8f4a", 3)}${dot(-44 + i * 12, -24, 5.500, i % 2 ? "#e98a2a" : RED)}`)}${stroke("M-48-36H0M-48-36V-8M0-36V-8", "#a8703f", 3)}${times(3, (i) => bush(-42 + i * 15, 6).replace(/cy="(-?[\d.]+)"/g, (_, y) => `cy="${Number(y) - 37}"`))}`,
	],
	"te-4-vorwaerts-rueckwaerts": [
		"Fabrik",
		`${box(-40, -92, 13, 50, "#b65a3e")}${box(-18, -82, 13, 40, "#b65a3e")}${box(-42, -96, 17, 6, "#f3efe4")}${box(-20, -86, 17, 6, "#f3efe4")}${dot(-28, -101, 4, "#dfe5ea")}${box(-46, -48, 62, 48, "#dc8a5e", 1)}${panes(-40, -40, 4, 1, [14, 0], [10, 14])}${box(-10, -20, 26, 20, "#33435a", 1)}${box(6, -12, 42, 5, "#4b5663", 2)}${stroke("M20-7V0M42-7V0", "#4b5663", 3)}${box(12, -24, 12, 12, "#f7b52c", 1)}${box(31, -24, 12, 12, "#5da35a", 1)}`,
	],
	"te-5-sachaufgaben": [
		"Bäckerei",
		`${box(-40, -64, 80, 64, "#fbe3c0")}${shape([[-48, -62], [-34, -84], [34, -84], [48, -62]], "#b5643a")}${panes(-28, -56, 3, 1, [22, 0], [12, 14])}${awning(-40, -38, 80, "#d97b2f")}${box(-34, -24, 40, 20, LIGHT, 1)}<ellipse cx="-22" cy="-10" rx="9" ry="5" fill="#c9853f"/><ellipse cx="-4" cy="-10" rx="9" ry="5" fill="#c9853f"/>${door(24, 18, 25)}<path d="M-14-94c-10-12 10-14 14-3 4-11 24-9 14 3-5 6-11 1-14-3-3 4-9 9-14 3Z" fill="none" stroke="#a8602a" stroke-width="4.500"/>`,
	],
	/* 4 Größen und Flächen */
	"gr-1-laenge-masse": [
		"Schreinerei",
		`${box(-46, -48, 72, 48, "#c98d52")}${stroke("M-46-36H26M-46-24H26M-46-12H26", "#a8703f", 2)}${shape([[-52, -46], [-36, -68], [16, -68], [32, -46]], "#6d4526")}${box(-38, -40, 18, 15, GLASS, 1)}${box(-10, -32, 26, 32, "#6d4526", 2)}${stroke("M3-32V0", "#c98d52", 2)}${times(4, (i) => box(28 + (i % 2) * 2, -6 - i * 6, 22, 5, i % 2 ? "#e0b073" : "#d19a58", 1))}<path d="M-26-76H4l12-10H-16Z" fill="#b9c2cb"/>${stroke("M-26-76l4 4 4-4 4 4 4-4 4 4 4-4 4 4 4-4", "#6b7480", 2)}${box(10, -92, 14, 9, RED, 3)}`,
	],
	"gr-2-geld-zeit": [
		"Bahnhof",
		`${box(-48, -46, 96, 46, "#e8b98a")}${shape([[-52, -44], [-42, -60], [42, -60], [52, -44]], "#8a3f2a")}${box(-14, -84, 28, 84, "#f0cda4")}${roof(38, -83, 20, "#8a3f2a")}${clock(0, -66, 10)}${panes(-42, -36, 2, 1, [13, 0], [9, 18])}${panes(20, -36, 2, 1, [13, 0], [9, 18])}<path d="M-9 0V-28a9 9 0 0 1 18 0V0Z" fill="#7d5638"/>`,
	],
	"gr-3-kommaschreibweise": [
		"Café",
		`${box(-36, -58, 72, 58, "#f6cfd6")}${box(-40, -64, 80, 9, "#a03c6a", 2)}${awning(-36, -44, 72, "#a03c6a")}${box(-28, -28, 32, 20, GLASS, 1)}${door(20, 18, 28, "#a03c6a")}${at(0, -66, `<path d="M-14-22H12V-8q0 8-8 8H-6q-8 0-8-8Z" fill="#fffdf6" stroke="${INK}" stroke-width="2.500"/>${stroke("M12-18q9-1 8 6t-9 6", INK, 2.5)}${stroke("M-7-27q-4-4 0-8M4-27q-4-4 0-8", "#8f9dab", 2.5)}`)}${stroke("M-46 0V-16M-52-16H-40", "#6b7480", 3)}`,
	],
	"gr-4-rechnen": [
		"Spielplatz",
		`<path d="M-50 0Q0-12 50 0Z" fill="#f0d9a0"/>${stroke("M-30-2V-52M-10-2V-52", "#8a5a30", 5)}${box(-34, -36, 28, 5, "#c98d52")}${shape([[-38, -52], [-20, -72], [-2, -52]], "#2f8fce")}${stroke("M-8-34Q12-28 19-11T34-6", "#e0a92e", 6)}${stroke("M-30-14H-10M-30-24H-10", "#8a5a30", 3)}${stroke("M20-46H48M20-46L16-2M48-46L50-2", "#c2503a", 4)}${stroke("M28-46V-20M40-46V-20", INK, 1.8)}${box(25, -21, 18, 4, INK, 1)}`,
	],
	"gr-5-schaetzen": [
		"Busbahnhof",
		`${stroke("M-40 0V-70M40 0V-70", "#6b7480", 5)}<path d="M-50-68Q0-88 50-68V-62Q0-80-50-62Z" fill="#2563a8"/>${box(-32, -46, 66, 40, "#2f8fce", 6)}${times(3, (i) => box(-26 + i * 17, -39, 13, 14, GLASS, 2))}${box(25, -39, 8, 26, GLASS, 2)}${box(-32, -20, 54, 4, "#fffdf6")}${wheel(-18, 7)}${wheel(18, 7)}`,
	],
	"gr-6-dreisatz": [
		"Zirkus",
		`${box(-42, -34, 84, 34, "#fffdf6")}${times(5, (i) => box(-42 + i * 18, -34, 9, 34, RED))}<path d="M-50-32Q-10-48 0-82Q10-48 50-32Z" fill="#d2432f"/><path d="M-26-32Q-6-52 0-82Q6-52 26-32Z" fill="#fffdf6"/><path d="M-9-32Q-2-56 0-82Q2-56 9-32Z" fill="#d2432f"/>${stroke("M0-82V-100", "#5f4a34", 3)}${shape([[1, -100], [20, -94], [1, -88]], "#f0a020")}<path d="M-12 0Q-4-14 0-28Q4-14 12 0Z" fill="#5f1d14"/>`,
	],
	"gr-7-massstab": [
		"Miniaturpark",
		`<path d="M-50 0Q0-16 50 0Z" fill="#86c07a"/>${at(-30, -5, `${box(-12, -14, 24, 14, "#f3d9a8")}${roof(30, -13, 11, "#c2503a")}${box(-3, -8, 6, 8, "#7d5638")}`)}${stroke("M-4-8L4-46L12-8M-1-20H9M1-32H7", "#8a6a4a", 3)}${at(30, -5, `${box(-9, -30, 18, 30, "#5b8fc4", 1)}${panes(-6, -26, 2, 3, [7, 8], [5, 5])}`)}${small(-46, 0.16)}${small(46, 0.16)}${small(-12, 0.12)}`,
	],
	"fl-1-rechteck": [
		"Marktplatz",
		`<path d="M-50 0L-38-22H38L50 0Z" fill="#e9dcc3"/>${stroke("M-46-7H46M-42-15H42M-25 0L-19-22M0 0V-22M25 0L19-22", "#b9a27c", 2)}<ellipse cy="-14" rx="26" ry="8" fill="#a3abb3"/><ellipse cy="-17" rx="22" ry="6" fill="#7cc4e8"/>${box(-4, -52, 8, 36, "#a3abb3", 2)}<ellipse cy="-52" rx="14" ry="4.500" fill="#a3abb3"/>${stroke("M0-54Q-2-78-14-60M0-54Q2-78 14-60M-14-50Q-20-40-18-24M14-50Q20-40 18-24", "#5cb3e0", 3)}`,
	],
	"fl-2-einheiten": [
		"Sternwarte",
		`${box(-34, -40, 68, 40, STONE, 1)}<path d="M-32-40a32 32 0 0 1 64 0Z" fill="#8f9dab"/><path d="M4-71L24-62 8-40H-8Z" fill="#23303f"/>${stroke("M4-52L28-80", "#fffdf6", 10)}${stroke("M22-73L29-81", "#2563a8", 11)}${box(-38, -44, 76, 6, "#6b7480", 1)}${panes(-28, -30, 2, 1, [44, 0], [12, 14])}${door(0, 16, 26)}<path d="M-40-92l2 5 5 1-4 3 1 6-4-3-5 3 1-6-4-3 6-1Z" fill="#f7b52c"/>`,
	],
	"fl-3-umfang-flaeche": [
		"Streichelzoo",
		`<path d="M-50 0Q0-14 50 0Z" fill="#86c07a"/>${at(-20, -8, `${box(-22, -32, 44, 32, "#d9955c")}${roof(58, -31, 24, "#8a3f2a")}${box(-9, -24, 18, 24, "#5f3b20", 2)}${stroke("M-22-20H-9M9-20H22", "#b5743f", 2)}`)}${at(26, -10, `<ellipse cy="-13" rx="13" ry="8" fill="#fffdf6"/>${dot(13, -21, 6, "#fffdf6")}${stroke("M-8-8V0M-3-8V0M5-8V0M10-8V0", "#c9bfae", 3)}${stroke("M12-26l-3-7M16-26l1-7", "#8a7a66", 2.5)}${dot(15, -22, 1.3, INK)}`)}${fence(-48, 48)}`,
	],
	"fl-4-naeherung": [
		"Bootshaus",
		`<path d="M-50 0V-10q6-4 12 0t12 0 12 0 12 0 12 0 12 0 12 0 16 0V0Z" fill="#49a6d0"/>${stroke("M-34-2V-22M-12-2V-22M10-2V-22", "#7d5638", 4)}${box(-42, -24, 58, 5, "#a8703f", 1)}${box(-38, -54, 50, 30, "#c2503a", 1)}${at(-13, 0, roof(62, -52, 20, "#5f3b20"))}${box(-32, -46, 13, 11, GLASS, 1)}<path d="M-10-24V-40a7 7 0 0 1 14 0V-24Z" fill="#5f3b20"/><path d="M18-16H50Q46-5 40-5H26Q21-5 18-16Z" fill="#fffdf6" stroke="${INK}" stroke-width="2.500"/>${stroke("M34-16V-52", "#7d5638", 2.500)}${shape([[36, -50], [49, -21], [36, -21]], "#ffd23c")}`,
	],
	"fl-5-zerlegen": [
		"Schwimmbad",
		`<path d="M-50 0V-22H-4V-38H50V0Z" fill="#fffdf6"/><path d="M-44-5V-17H2V-33H45V-5Z" fill="#49b0dc"/>${stroke("M-36-11q5-4 10 0t10 0M12-25q5-4 10 0t10 0M4-10q5-4 10 0t10 0", "#d8f1fb", 2.5)}${stroke("M-38-20V-74M-24-20V-74M-38-34H-24M-38-46H-24M-38-58H-24", "#6b7480", 3.5)}${box(-42, -78, 44, 6, RED, 2)}${dot(34, -14, 7, "#fffdf6", `stroke="${RED}" stroke-width="4"`)}${shape([[20, -60], [36, -78], [52, -60]], "#f7b52c")}${stroke("M36-62V-38", "#8a5a30", 3)}`,
	],
	"fl-6-oberflaeche": [
		"Paketstation",
		`${box(-44, -52, 88, 52, "#f3c433", 2)}${box(-48, -60, 96, 10, INK, 2)}${times(8, (i) => box(-38 + (i % 4) * 13, -44 + Math.floor(i / 4) * 19, 11, 16, "#fff1b8", 1))}${box(18, -44, 18, 14, GLASS, 1)}${box(20, -26, 26, 26, "#c98d52", 1)}${stroke("M33-26V0M20-16H46", "#f6e3c2", 3)}${box(24, -42, 16, 14, "#d9a567", 1)}`,
	],
	"fl-7-zusammengesetzt": [
		"Burg",
		`${box(-34, -40, 68, 40, "#b9b2a4")}${times(4, (i) => box(-24 + i * 14, -47, 8, 8, "#b9b2a4"))}${box(-48, -62, 24, 62, "#cbc4b5")}${box(24, -62, 24, 62, "#cbc4b5")}${at(-36, 0, roof(32, -60, 34, RED))}${at(36, 0, roof(32, -60, 34, RED))}${box(-40, -48, 7, 12, INK, 3)}${box(33, -48, 7, 12, INK, 3)}<path d="M-11 0V-18a11 11 0 0 1 22 0V0Z" fill="#6b4425"/>${stroke("M0-28V0M-10-12H10", "#a3834f", 1.800)}`,
	],
	"fl-8-kopfgeometrie": [
		"Rätselhaus",
		`${shape([[-34, 0], [-40, -58], [30, -66], [36, 0]], "#6fb8a8")}${shape([[-48, -56], [-8, -96], [38, -65]], "#7446a8")}${box(-30, -48, 18, 18, LIGHT, 9)}${box(10, -52, 16, 16, LIGHT, 1, 'transform="rotate(12 18 -44)"')}${stroke("M-9-30q0-11 10-11t10 10q0 6-7 9t-3 8", "#fffdf6", 6)}${dot(1, -4.500, 3.500, "#fffdf6")}${bush(-48, 7)}${small(44, 0.26)}`,
	],
};
export const buildingName = (id: string): string => ART[id][0];
export const building = (id: string): string => ART[id][1];
/** The building alone, for a list or beside a plan. */
export const buildingIcon = (id: string): string =>
	`<svg class="building-icon" viewBox="-54 -108 108 112" aria-hidden="true">${building(id)}</svg>`;
export const planNumber = (id: string): number =>
	ALL_LESSONS.findIndex((lesson) => lesson.id === id) + 1;
