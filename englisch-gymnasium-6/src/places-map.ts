import { esc } from "./practice";
import { at, motif } from "./studio/art";
import { figure } from "./studio/people";
/** Schematic learning maps and visual explorers. North is up. Distances are not to scale. */
export type MapPoint = readonly [number, number];

export const SCOTLAND = [
	[245, 24],
	[338, 22],
	[385, 68],
	[344, 134],
	[244, 134],
	[232, 76],
] as const satisfies readonly MapPoint[];

export const ENGLAND = [
	[244, 134],
	[344, 134],
	[396, 206],
	[386, 306],
	[260, 326],
	[198, 366],
	[150, 358],
	[164, 330],
	[224, 302],
	[254, 276],
	[252, 202],
] as const satisfies readonly MapPoint[];

export const WALES = [
	[194, 202],
	[252, 202],
	[254, 276],
	[194, 278],
	[186, 238],
] as const satisfies readonly MapPoint[];

export const CORNWALL = [
	[156, 354],
	[168, 334],
	[210, 320],
	[216, 344],
	[192, 360],
] as const satisfies readonly MapPoint[];

export const LAKE_DISTRICT = [
	[252, 166],
	[282, 166],
	[282, 196],
	[252, 196],
] as const satisfies readonly MapPoint[];

export const HADRIANS_WALL = [
	[248, 154],
	[344, 150],
] as const satisfies readonly MapPoint[];

export const WATLING_STREET = [
	[340, 288],
	[292, 248],
	[256, 214],
] as const satisfies readonly MapPoint[];

export const FOSSE_WAY = [
	[226, 316],
	[270, 294],
	[328, 214],
] as const satisfies readonly MapPoint[];

export const UK_PLACES = {
	edinburgh: {
		name: "Edinburgh",
		pin: [312, 86],
		labelAt: [312, 72],
		anchor: "middle",
		land: "scotland",
	},
	bowness: {
		name: "Bowness-on-Solway",
		pin: [250, 154],
		labelAt: [236, 156],
		anchor: "end",
		land: "england",
	},
	wallsend: {
		name: "Wallsend",
		pin: [342, 150],
		labelAt: [352, 150],
		anchor: "start",
		land: "england",
	},
	manchester: {
		name: "Manchester",
		pin: [292, 208],
		labelAt: [304, 206],
		anchor: "start",
		land: "england",
	},
	chester: {
		name: "Chester",
		pin: [258, 216],
		labelAt: [264, 228],
		anchor: "start",
		land: "england",
	},
	bath: {
		name: "Bath",
		pin: [270, 294],
		labelAt: [272, 280],
		anchor: "middle",
		land: "england",
	},
	london: {
		name: "London",
		pin: [340, 288],
		labelAt: [350, 284],
		anchor: "start",
		land: "england",
	},
	penzance: {
		name: "Cornwall",
		pin: [184, 344],
		labelAt: [184, 330],
		anchor: "middle",
		land: "cornwall",
	},
} as const;

export const WEST = [
	[46, 36],
	[76, 48],
	[252, 48],
	[252, 256],
	[188, 256],
	[139, 238],
	[102, 232],
	[80, 195],
	[46, 143],
	[36, 99],
] as const satisfies readonly MapPoint[];

export const ROCKY_MOUNTAINS = [
	[164, 58],
	[228, 58],
	[232, 226],
	[176, 226],
] as const satisfies readonly MapPoint[];

export const MIDWEST = [
	[252, 48],
	[327, 48],
	[351, 58],
	[399, 62],
	[382, 79],
	[405, 89],
	[420, 70],
	[446, 86],
	[446, 166],
	[252, 166],
] as const satisfies readonly MapPoint[];

export const SOUTH = [
	[252, 166],
	[524, 166],
	[491, 219],
	[484, 258],
	[448, 258],
	[414, 241],
	[384, 254],
	[338, 253],
	[302, 309],
	[266, 278],
	[252, 256],
] as const satisfies readonly MapPoint[];

export const FLORIDA = [
	[448, 258],
	[484, 258],
	[502, 326],
	[476, 334],
	[454, 284],
] as const satisfies readonly MapPoint[];

export const NORTHEAST = [
	[446, 86],
	[536, 86],
	[548, 134],
	[524, 166],
	[446, 166],
] as const satisfies readonly MapPoint[];

export const NEW_ENGLAND = [
	[536, 86],
	[566, 31],
	[586, 38],
	[602, 62],
	[574, 80],
	[583, 113],
	[536, 118],
] as const satisfies readonly MapPoint[];

export const US_PLACES = {
	boston: {
		name: "Boston",
		pin: [568, 94],
		labelAt: [568, 110],
		anchor: "middle",
		land: "new-england",
	},
	newYork: {
		name: "New York",
		pin: [522, 138],
		labelAt: [512, 134],
		anchor: "end",
		land: "northeast",
	},
	washington: {
		name: "Washington, D.C.",
		pin: [498, 180],
		labelAt: [488, 182],
		anchor: "end",
		land: "south",
	},
	chicago: {
		name: "Chicago",
		pin: [392, 128],
		labelAt: [382, 132],
		anchor: "end",
		land: "midwest",
	},
	denver: {
		name: "Denver",
		pin: [214, 152],
		labelAt: [224, 156],
		anchor: "start",
		land: "rockies",
	},
	miami: {
		name: "Miami",
		pin: [488, 314],
		labelAt: [478, 312],
		anchor: "end",
		land: "florida",
	},
} as const;

export const TOWN_ROUTES = {
	cinema: {
		label: "Zum Kino",
		path: "M240 245 V85 H395",
		note: "Go straight up King's Road and turn right into Park Lane. The cinema is on your left.",
	},
	pharmacy: {
		label: "Zur Apotheke",
		path: "M240 245 V165 H115",
		note: "Go straight up King's Road to the traffic lights and turn left into High Street. The pharmacy is opposite the park.",
	},
	museum: {
		label: "Zum Museum",
		path: "M240 245 V165 H390",
		note: "Go straight up King's Road and turn right into High Street. Walk past the crossroads; the museum is on your left.",
	},
} as const;

const path = (points: readonly MapPoint[]) =>
	points.map(([x, y], index) => `${index ? "L" : "M"}${x} ${y}`).join(" ");

// Keep all labels in reflowable HTML. Only the active route is drawn over the map.
export interface Pin {
	name: string;
	pin: MapPoint;
	note: string;
	trace?: string;
}
export function diagram(view: string, alt: string, art: string, pins: Pin[]) {
	const first = pins[0];
	return `<div class="geo"><div><svg viewBox="${view}" role="img" lang="en" aria-label="${esc(alt)}">
 ${art}
 <path id="trace" fill="none" stroke="#81226a" stroke-linecap="round" stroke-width="8" d="${first.trace ?? ""}"/>
 <g id="pin" transform="translate(${first.pin.join(" ")})"><circle r="13" stroke="#162b47" fill="#ffdb6a" stroke-width="4"/><circle r="5" fill="#162b47"/></g></svg>
 <p id="location" lang="en" role="status"><span id="pin-label">${esc(first.name)}</span><span id="area"> · ${esc(first.note)}</span></p></div>
 <div class="pin-list" lang="en">${pins.map((p, i) => `<button type="button" class="button secondary" aria-pressed="${i === 0}" data-pin="${p.pin}" data-area="${esc(p.note)}" data-trace="${p.trace ?? ""}">${esc(p.name)}</button>`).join("")}</div></div>`;
}
const land = (pts: readonly MapPoint[], fill: string) =>
	`<path fill="${fill}" stroke="#315568" stroke-width="3" d="${path(pts)}Z"/>`;
const dots = (pts: readonly { pin: MapPoint }[]) =>
	pts
		.map(
			({ pin: [x, y] }) => `<circle cx="${x}" cy="${y}" r="5" fill="#293451"/>`,
		)
		.join("");
export function renderUkRegionsMap() {
	const pins = Object.values(UK_PLACES).map((p) => ({
		...p,
		note:
			p === UK_PLACES.penzance
				? "South-west England"
				: p === UK_PLACES.edinburgh
					? "Scotland"
					: "England",
	}));
	return diagram(
		"115 0 320 390",
		"Great Britain. North is up. Hadrian's Wall is south of Scotland.",
		`<rect width="640" height="390" rx="20" fill="#c6edf5"/>${land(ENGLAND, "#a4d981")}${land(WALES, "#f7bc83")}${land(SCOTLAND, "#b7b1ee")}${land(CORNWALL, "#ffd569")}${land(LAKE_DISTRICT, "#64bbdc")}<path d="${path(HADRIANS_WALL)}" stroke="#82352f" stroke-width="6"/><path d="${path(FOSSE_WAY)}${path(WATLING_STREET)}" fill="none" stroke="#685142" stroke-width="4" stroke-dasharray="7 3"/>${dots(pins)}`,
		[
			pins[7],
			{ name: "Lake District", pin: [266, 180], note: "North-west England" },
			{
				name: "Hadrian's Wall",
				pin: [296, 152],
				note: "Northern England",
				trace: path(HADRIANS_WALL),
			},
			...pins.slice(0, 7),
			{
				name: "Fosse Way",
				pin: FOSSE_WAY[1],
				note: "Roman road through Bath",
				trace: path(FOSSE_WAY),
			},
			{
				name: "Watling Street",
				pin: WATLING_STREET[1],
				note: "Roman road from London towards the north-west",
				trace: path(WATLING_STREET),
			},
		],
	);
}
export function renderUsRegionsMap() {
	const pins = Object.values(US_PLACES).map((p) => ({
		...p,
		note: {
			"new-england": "New England",
			northeast: "Northeast",
			south: "South",
			rockies: "Rocky Mountains",
			midwest: "Midwest",
			florida: "Florida",
		}[p.land],
	}));
	return diagram(
		"0 0 640 370",
		"Regions of the contiguous USA. North is up. The Rockies are in the West.",
		`<rect width="640" height="370" rx="20" fill="#c6edf5"/>${land(WEST, "#edcc9e")}${land(ROCKY_MOUNTAINS, "#bdab9e")}${land(SOUTH, "#f2a58c")}${land(MIDWEST, "#a4d981")}${land(FLORIDA, "#ffdb6a")}${land(NORTHEAST, "#baafe1")}${land(NEW_ENGLAND, "#d1b3dd")}${dots(pins)}`,
		[
			{
				name: "Florida",
				pin: [469, 285],
				note: "Between the Gulf of Mexico and the Atlantic",
			},
			{
				name: "Rocky Mountains",
				pin: [195, 90],
				note: "Western North America",
			},
			{
				name: "New England",
				pin: [568, 61],
				note: "Six states in the Northeast",
			},
			{ name: "Midwest", pin: [328, 107], note: "Twelve states" },
			...pins,
		],
	);
}
export function renderTownMap() {
	return diagram(
		"0 0 500 280",
		"Fictional town. Go up King's Road, crossing High Street before Park Lane. The cinema is on the left after the right turn into Park Lane.",
		`<rect width="500" height="280" rx="20" fill="#aed783"/><path d="M240 0V280M25 85H495M10 165H495M319 116V251" stroke="#fff9df" stroke-width="33"/>
 ${at(395, 41, motif("film"), 0.69)}${at(115, 119, motif("cross"), 0.65)}${at(390, 124, motif("capitol"), 0.59)}${at(116, 224, motif("tree"), 0.86)}
 <rect x="202" y="185" width="21" height="45" rx="5" fill="#284059"/><circle cx="212" cy="195" r="6" fill="#ff6745"/><circle cx="212" cy="208" r="6" fill="#fed85a"/><circle cx="212" cy="220" r="6" fill="#77d483"/>
 <path d="M225 264L240 239L255 264Z" fill="#112d4b"/>`,
		[
			{ name: "You are here", pin: [240, 245], note: "Start on King's Road." },
			{
				name: "Cinema",
				pin: [395, 85],
				note: TOWN_ROUTES.cinema.note,
				trace: TOWN_ROUTES.cinema.path,
			},
			{
				name: "Pharmacy",
				pin: [115, 165],
				note: TOWN_ROUTES.pharmacy.note,
				trace: TOWN_ROUTES.pharmacy.path,
			},
			{
				name: "Museum",
				pin: [390, 165],
				note: TOWN_ROUTES.museum.note,
				trace: TOWN_ROUTES.museum.path,
			},
		],
	);
}
export function renderPictureScene() {
	return diagram(
		"0 0 680 390",
		"In the foreground a bench, a girl walking her dog and two musicians. A pond and bridge in the middle ground, a tower and hills in the background.",
		`<rect width="680" height="390" rx="30" fill="#addff1"/><circle cx="82" cy="59" r="36" fill="#ffdf72"/>
 <path d="M0 129Q124-3 332 99T680 80V366H0Z" fill="#5a9875"/>
 <path d="M0 158Q285 50 680 161V390H0Z" fill="#b5d878"/>
 <path d="M512 110V35H554V110Z" fill="#f3bd83" stroke="#324665" stroke-width="4"/><path d="M504 38L533 5L562 38ZM527 56H538V78H527Z" fill="#634663"/>
 <ellipse cx="355" cy="191" rx="173" ry="40" fill="#59b6d2"/>
 ${at(363, 151, motif("bridge"), 1.43)}${at(109, 186, motif("bike"), 1)}
 ${at(101, 301, motif("bench"), 1.52)}${at(269, 352, figure("ivy", { right: [46, -66, 54, -58] }), 0.79)}
 <path d="M311 306L361 321" stroke="#3b2c58" stroke-width="5"/><g stroke="#483749" stroke-width="4" fill="#bd8053"><path d="M352 317H411L425 304L420 320L409 326V353H398V339H369V353H358Z"/><circle cx="353" cy="310" r="17"/><circle cx="360" cy="310" r="9" fill="#815339"/><circle cx="343" cy="307" r="2"/></g>
 ${at(521, 355, figure("max", { glance: 1 }), 0.75)}${at(611, 355, figure("leo", { glance: -1 }), 0.76)}${at(522, 302, motif("guitar"), 0.91)}${at(607, 305, motif("drum"), 0.75)}${at(561, 172, motif("notes"), 0.5)}`,
		[
			{
				name: "Foreground",
				pin: [188, 321],
				note: "The bench is on the left. The musicians are on the right.",
			},
			{
				name: "Middle ground",
				pin: [350, 204],
				note: "There is a bridge over the pond.",
			},
			{
				name: "Background",
				pin: [490, 59],
				note: "There is a tower on the hill.",
			},
		],
	);
}
