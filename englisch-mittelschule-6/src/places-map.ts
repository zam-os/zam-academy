/** Schematic learning maps (UK cities, USA 50 states & regions, Town directions). Distances are not to scale. */
import { esc } from "./practice";
import type { Lesson } from "./types";
export type MapPoint = readonly [number, number];

const polyPath = (points: readonly MapPoint[]) =>
	points.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");

/* ---------- 1. UK & Ireland: Nations and Major Cities ---------- */

export const SCOTLAND_LAND = [
	[240, 20],
	[344, 24],
	[362, 66],
	[342, 92],
	[372, 120],
	[358, 168],
	[270, 174],
	[218, 134],
	[214, 68],
] as const satisfies readonly MapPoint[];

export const ENGLAND_LAND = [
	[270, 174],
	[358, 168],
	[406, 232],
	[454, 294],
	[464, 372],
	[392, 404],
	[296, 412],
	[234, 434],
	[282, 356],
	[296, 292],
	[296, 220],
] as const satisfies readonly MapPoint[];

export const WALES_LAND = [
	[296, 220],
	[296, 292],
	[282, 356],
	[210, 346],
	[204, 256],
	[238, 220],
] as const satisfies readonly MapPoint[];

export const NORTHERN_IRELAND_LAND = [
	[128, 122],
	[210, 126],
	[212, 190],
	[128, 196],
] as const satisfies readonly MapPoint[];

export const REPUBLIC_OF_IRELAND_LAND = [
	[128, 122],
	[128, 196],
	[212, 190],
	[196, 298],
	[122, 346],
	[62, 304],
	[62, 196],
	[96, 134],
] as const satisfies readonly MapPoint[];

export const UK_MAJOR_CITIES = {
	edinburgh: {
		name: "Edinburgh",
		country: "Scotland",
		pin: [338, 146] as MapPoint,
		labelAt: [334, 131] as MapPoint,
		anchor: "middle",
		capital: true,
	},
	glasgow: {
		name: "Glasgow",
		country: "Scotland",
		pin: [266, 152] as MapPoint,
		labelAt: [256, 138] as MapPoint,
		anchor: "middle",
		capital: false,
	},
	belfast: {
		name: "Belfast",
		country: "Northern Ireland",
		pin: [192, 170] as MapPoint,
		labelAt: [164, 174] as MapPoint,
		anchor: "middle",
		capital: true,
	},
	dublin: {
		name: "Dublin",
		country: "Republic of Ireland",
		pin: [182, 240] as MapPoint,
		labelAt: [152, 244] as MapPoint,
		anchor: "middle",
		capital: true,
	},
	manchester: {
		name: "Manchester",
		country: "England",
		pin: [346, 224] as MapPoint,
		labelAt: [338, 210] as MapPoint,
		anchor: "middle",
		capital: false,
	},
	liverpool: {
		name: "Liverpool",
		country: "England",
		pin: [314, 256] as MapPoint,
		labelAt: [348, 260] as MapPoint,
		anchor: "middle",
		capital: false,
	},
	birmingham: {
		name: "Birmingham",
		country: "England",
		pin: [358, 308] as MapPoint,
		labelAt: [358, 294] as MapPoint,
		anchor: "middle",
		capital: false,
	},
	cardiff: {
		name: "Cardiff",
		country: "Wales",
		pin: [262, 326] as MapPoint,
		labelAt: [252, 312] as MapPoint,
		anchor: "middle",
		capital: true,
	},
	london: {
		name: "London",
		country: "England",
		pin: [396, 362] as MapPoint,
		labelAt: [396, 348] as MapPoint,
		anchor: "middle",
		capital: true,
	},
} as const;

/* ---------- 2. USA: 50 States (Regions + Alaska + Hawaii) & Capital ---------- */

export const US_WEST = [
	[124, 70],
	[224, 70],
	[224, 268],
	[136, 256],
	[110, 176],
] as const satisfies readonly MapPoint[];

export const US_ROCKIES = [
	[224, 70],
	[334, 70],
	[334, 278],
	[224, 268],
] as const satisfies readonly MapPoint[];

export const US_MIDWEST = [
	[334, 70],
	[486, 70],
	[486, 192],
	[334, 192],
] as const satisfies readonly MapPoint[];

export const US_SOUTH = [
	[334, 192],
	[486, 192],
	[486, 202],
	[586, 202],
	[550, 308],
	[508, 312],
	[482, 268],
	[396, 278],
	[364, 308],
	[334, 278],
] as const satisfies readonly MapPoint[];

export const US_MID_ATLANTIC = [
	[476, 146],
	[608, 146],
	[590, 202],
	[476, 202],
] as const satisfies readonly MapPoint[];

export const US_NORTHEAST = [
	[486, 70],
	[616, 60],
	[608, 146],
	[486, 146],
] as const satisfies readonly MapPoint[];

export const US_ALASKA = [
	[24, 36],
	[124, 32],
	[128, 96],
	[28, 100],
] as const satisfies readonly MapPoint[];

export const US_HAWAII = [
	[24, 286],
	[104, 282],
	[108, 332],
	[24, 336],
] as const satisfies readonly MapPoint[];

export const US_CITIES = {
	seattle: {
		name: "Seattle",
		pin: [146, 98] as MapPoint,
		labelAt: [164, 98] as MapPoint,
		anchor: "start",
		region: "west",
		capital: false,
	},
	losAngeles: {
		name: "Los Angeles",
		pin: [142, 224] as MapPoint,
		labelAt: [162, 224] as MapPoint,
		anchor: "start",
		region: "west",
		capital: false,
	},
	denver: {
		name: "Denver",
		pin: [278, 176] as MapPoint,
		labelAt: [278, 162] as MapPoint,
		anchor: "middle",
		region: "rockies",
		capital: false,
	},
	chicago: {
		name: "Chicago",
		pin: [424, 136] as MapPoint,
		labelAt: [424, 122] as MapPoint,
		anchor: "middle",
		region: "midwest",
		capital: false,
	},
	houston: {
		name: "Houston",
		pin: [382, 260] as MapPoint,
		labelAt: [382, 246] as MapPoint,
		anchor: "middle",
		region: "south",
		capital: false,
	},
	miami: {
		name: "Miami",
		pin: [520, 282] as MapPoint,
		labelAt: [518, 268] as MapPoint,
		anchor: "middle",
		region: "south",
		capital: false,
	},
	newYork: {
		name: "New York",
		pin: [558, 118] as MapPoint,
		labelAt: [554, 102] as MapPoint,
		anchor: "middle",
		region: "northeast",
		capital: false,
	},
	washington: {
		name: "Washington, D.C.",
		pin: [542, 186] as MapPoint,
		labelAt: [542, 168] as MapPoint,
		anchor: "middle",
		region: "midAtlantic",
		capital: true,
	},
} as const;

/* ---------- 3. Town Map: Directions, Services & Prepositions ---------- */

export const TOWN_PLACES = {
	station: { label: "Station", x: 36, y: 42, w: 94, h: 48, kind: "landmark" },
	newsagent: {
		label: "Newsagent",
		x: 174,
		y: 42,
		w: 102,
		h: 48,
		kind: "service",
	},
	souvenir: {
		label: "Souvenir Shop",
		x: 296,
		y: 42,
		w: 120,
		h: 48,
		kind: "service",
	},
	museum: { label: "Museum", x: 296, y: 138, w: 120, h: 48, kind: "landmark" },
	hostel: {
		label: "Youth Hostel",
		x: 174,
		y: 198,
		w: 112,
		h: 48,
		kind: "service",
	},
	busStop: {
		label: "Bus Stop",
		x: 174,
		y: 294,
		w: 102,
		h: 44,
		kind: "landmark",
	},
	park: { label: "City Park", x: 514, y: 138, w: 92, h: 96, kind: "landmark" },
	bridge: { label: "Bridge", x: 462, y: 248, w: 58, h: 34, kind: "landmark" },
} as const;

type Pin = readonly [string, MapPoint, string?];
/** Keep every label at reading size outside the scaled drawing. */
function diagram(
	label: string,
	size: string,
	drawing: string,
	points: Pin[],
	note: string,
) {
	const [first, [x, y], area] = points[0];
	return `<div class="geo"><div><svg viewBox="0 0 ${size}" role="img" aria-label="${esc(label)}">
 ${drawing}
 ${points.map(([, [a, b]]) => `<circle cx="${a}" cy="${b}" r="8" fill="#263859" stroke="white" stroke-width="3"/>`).join("")}
 <g id="pin" transform="translate(${x} ${y})" fill="none" stroke="#812341" stroke-width="6"><circle r="18" stroke="white" stroke-width="12"/><circle r="18"/><circle r="7" fill="#812341"/></g>
 </svg><p id="location" aria-live="polite" lang="en"><span id="pin-label">${esc(first)}</span><span id="area">${area ? " · " + esc(area) : ""}</span></p></div>
 <div><p class="small">${note}</p><div class="pin-list">${points.map(([name, p, group], i) => `<button type="button" class="button secondary" lang="en" data-pin="${p.join(",")}" data-area="${esc(group ?? "")}" aria-pressed="${!i}">${esc(name)}</button>`).join("")}</div></div></div>`;
}
const regions = (polygons: readonly (readonly MapPoint[])[]) =>
	polygons
		.map(
			(p, i) =>
				`<path fill="${["#98c883", "#ffd381", "#f5a782", "#b7afe6", "#f7eee2", "#94dcce", "#f3bb91", "#c4d48d"][i]}" stroke="#385368" stroke-width="3" d="${polyPath(p)}Z"/>`,
		)
		.join("");
const sea = '<rect width="100%" height="100%" rx="24" fill="#bce6f6"/>';
export function renderUkCitiesMap() {
	return diagram(
		"Städte im Vereinigten Königreich und in Irland",
		"600 440",
		sea +
			regions([
				SCOTLAND_LAND,
				ENGLAND_LAND,
				WALES_LAND,
				NORTHERN_IRELAND_LAND,
				REPUBLIC_OF_IRELAND_LAND,
			]),
		Object.values(UK_MAJOR_CITIES).map((c) => [c.name, c.pin, c.country]),
		"Norden oben. Dublin liegt außerhalb des UK.",
	);
}
export function renderUsaMap() {
	return diagram(
		"USA mit ausgewählten Städten. Canada im Norden, Mexico im Süden.",
		"640 375",
		sea +
			regions([
				US_WEST,
				US_ROCKIES,
				US_MIDWEST,
				US_SOUTH,
				US_MID_ATLANTIC,
				US_NORTHEAST,
				US_ALASKA,
				US_HAWAII,
			]),
		[
			...Object.values(US_CITIES).map((c): Pin => [c.name, c.pin]),
			["Alaska", [75, 65]],
			["Hawaii", [66, 309]],
		],
		"Norden oben. Links zwei Kartenausschnitte. Kanada im Norden, Mexiko im Süden.",
	);
}
const middle = (p: {
	x: number;
	y: number;
	w: number;
	h: number;
}): MapPoint => [p.x + p.w / 2, p.y + p.h / 2];
export function renderTownMap() {
	const places = Object.values(TOWN_PLACES);
	return diagram(
		"Station Lane von Norden nach Süden, High Street und River Street von Westen nach Osten, rechts Park Road und der Fluss.",
		"620 370",
		`<rect width="620" height="370" fill="#bde3bc" rx="18"/>
 <path stroke="#439bbc" stroke-width="28" fill="none" d="M491 0V370"/>
 <path d="M20 114H460 M20 265H600 M149 24V354 M445 24V354" stroke="#fff9dc" stroke-width="28"/>
 <circle cx="445" cy="114" r="13" fill="#6ba978"/>
 ${places.map((p) => `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" fill="${p.label === "City Park" ? "#4ba674" : p.label === "Bridge" ? "#da9f64" : p.kind === "service" ? "#ffbb6d" : "#a6bfe6"}" rx="7" stroke="#324564" stroke-width="3"/>`).join("")}
 <path d="M83 66V114H149V265H230V222" stroke="#91284d" stroke-width="6" stroke-dasharray="11 6" fill="none"/>`,
		[
			...places.map((p): Pin => [p.label, middle(p)]),
			["Station Lane", [149, 153]],
			["High Street", [295, 114]],
			["River Street", [300, 265]],
			["Park Road", [445, 192]],
		],
		"Gestrichelt zum Hostel. Norden oben.",
	);
}
export function renderRoom(scene: NonNullable<Lesson["scene"]>) {
	const shapes: Record<string, string> = {
		window: '<path d="M81 30V114M34 72H128" stroke="#fff" stroke-width="7"/>',
		poster:
			'<circle cx="254" cy="51" r="13" fill="#ffe89b"/><path d="M214 86L231 64 252 78 272 59 298 86" fill="#597fab"/>',
		shelf:
			'<path d="M431 97H560V106H431Z" fill="#804215"/>' +
			[441, 458, 475, 525, 542]
				.map(
					(x) =>
						`<rect x="${x}" y="66" width="13" height="31" fill="#9d4463"/>`,
				)
				.join(""),
		desk: '<path d="M200 256V170H368V256" fill="none" stroke="#815438" stroke-width="12"/>',
		lamp: '<path d="M330 164V130" stroke="#343c53" stroke-width="6"/><path fill="#ec6e45" d="M312 144L321 119H340L350 144Z"/>',
		chair:
			'<path d="M136 176V257M136 222H187V257" fill="none" stroke="#3b719f" stroke-width="10"/>',
		bed: '<rect x="423" y="179" width="41" height="48" rx="10" fill="#fffdf3"/><path d="M470 178V259" stroke="#fff" stroke-width="6"/>',
		box: '<path d="M355 288H410" stroke="#884026" stroke-width="4"/>',
	};
	const colours: Record<string, string> = {
		bed: "#6699cf",
		window: "#9edcf5",
		poster: "#ec9770",
		rug: "#da4945",
		box: "#d29a5a",
	};
	return diagram(
		"Sams Zimmer mit Schreibtisch in der Mitte und Bett rechts",
		"620 340",
		`<rect width="620" height="340" rx="14" fill="#fff1d2"/><path fill="#edd4ae" d="M0 245H620V340H0Z"/>` +
			scene.items
				.map(
					(p) =>
						`<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="${p.shape === "round" ? 17 : 6}" fill="${colours[p.label] ?? "none"}"/>${shapes[p.label] ?? ""}`,
				)
				.join(""),
		scene.items.map((p) => [p.label, middle(p)]),
		"Wähle einen Gegenstand. Wo steht, hängt oder liegt er?",
	);
}
