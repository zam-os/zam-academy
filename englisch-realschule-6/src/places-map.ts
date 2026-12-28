/** Schematic learning maps. North is up. Distances are not to scale. */
export type MapPoint = readonly [number, number];

/* ---------- USA Regions (Contiguous 48 + Alaska + Hawaii) ---------- */

export const US_WEST = [
	[92, 62],
	[196, 62],
	[196, 258],
	[112, 246],
	[88, 174],
] as const satisfies readonly MapPoint[];

export const US_ROCKIES = [
	[196, 62],
	[310, 62],
	[310, 268],
	[196, 258],
] as const satisfies readonly MapPoint[];

export const US_MIDWEST = [
	[310, 62],
	[462, 62],
	[462, 184],
	[310, 184],
] as const satisfies readonly MapPoint[];

export const US_SOUTH = [
	[310, 184],
	[462, 184],
	[462, 194],
	[562, 194],
	[528, 294],
	[486, 298],
	[462, 256],
	[374, 266],
	[342, 294],
	[310, 268],
] as const satisfies readonly MapPoint[];

export const US_MID_ATLANTIC = [
	[462, 138],
	[580, 138],
	[562, 194],
	[462, 194],
] as const satisfies readonly MapPoint[];

export const US_NORTHEAST = [
	[462, 62],
	[594, 52],
	[580, 138],
	[462, 138],
] as const satisfies readonly MapPoint[];

export const US_ALASKA = [
	[12, 36],
	[76, 32],
	[77, 92],
	[14, 96],
] as const satisfies readonly MapPoint[];

export const US_HAWAII = [
	[26, 264],
	[92, 260],
	[96, 304],
	[24, 308],
] as const satisfies readonly MapPoint[];

export const US_CITIES = {
	seattle: {
		name: "Seattle",
		pin: [118, 88] as MapPoint,
		labelAt: [128, 86] as MapPoint,
		anchor: "start",
		region: "west",
	},
	losAngeles: {
		name: "Los Angeles",
		pin: [118, 212] as MapPoint,
		labelAt: [128, 210] as MapPoint,
		anchor: "start",
		region: "west",
	},
	denver: {
		name: "Denver",
		pin: [252, 166] as MapPoint,
		labelAt: [252, 152] as MapPoint,
		anchor: "middle",
		region: "rockies",
	},
	chicago: {
		name: "Chicago",
		pin: [404, 128] as MapPoint,
		labelAt: [404, 114] as MapPoint,
		anchor: "middle",
		region: "midwest",
	},
	houston: {
		name: "Houston",
		pin: [358, 250] as MapPoint,
		labelAt: [358, 237] as MapPoint,
		anchor: "middle",
		region: "south",
	},
	miami: {
		name: "Miami",
		pin: [498, 270] as MapPoint,
		labelAt: [494, 258] as MapPoint,
		anchor: "middle",
		region: "south",
	},
	newYork: {
		name: "New York",
		pin: [538, 116] as MapPoint,
		labelAt: [534, 102] as MapPoint,
		anchor: "middle",
		region: "northeast",
	},
	washington: {
		name: "Washington, D.C.",
		pin: [510, 182] as MapPoint,
		labelAt: [508, 170] as MapPoint,
		anchor: "middle",
		region: "midAtlantic",
	},
} as const;

/* ---------- London Metropolis Zones ---------- */

export const LDN_NORTH = [
	[90, 40],
	[390, 40],
	[390, 124],
	[90, 124],
] as const satisfies readonly MapPoint[];

export const LDN_WEST_END = [
	[70, 124],
	[245, 124],
	[245, 206],
	[70, 206],
] as const satisfies readonly MapPoint[];

export const LDN_CITY = [
	[245, 124],
	[342, 124],
	[342, 198],
	[245, 198],
] as const satisfies readonly MapPoint[];

export const LDN_EAST = [
	[342, 108],
	[492, 108],
	[492, 204],
	[342, 204],
] as const satisfies readonly MapPoint[];

export const LDN_SOUTH = [
	[90, 208],
	[492, 208],
	[492, 282],
	[90, 282],
] as const satisfies readonly MapPoint[];

export const LDN_PLACES = {
	camden: {
		name: "Camden Market",
		pin: [204, 82] as MapPoint,
		labelAt: [212, 72] as MapPoint,
		anchor: "start",
		zone: "north",
	},
	buckingham: {
		name: "Buckingham Palace",
		pin: [122, 164] as MapPoint,
		labelAt: [124, 150] as MapPoint,
		anchor: "middle",
		zone: "west",
	},
	bigBen: {
		name: "Big Ben",
		pin: [204, 178] as MapPoint,
		labelAt: [204, 164] as MapPoint,
		anchor: "middle",
		zone: "west",
	},
	tower: {
		name: "Tower of London",
		pin: [296, 178] as MapPoint,
		labelAt: [296, 165] as MapPoint,
		anchor: "middle",
		zone: "city",
	},
	brickLane: {
		name: "Brick Lane",
		pin: [382, 150] as MapPoint,
		labelAt: [390, 140] as MapPoint,
		anchor: "start",
		zone: "east",
	},
	canaryWharf: {
		name: "Canary Wharf",
		pin: [436, 184] as MapPoint,
		labelAt: [432, 170] as MapPoint,
		anchor: "middle",
		zone: "east",
	},
	greenwich: {
		name: "Greenwich",
		pin: [426, 246] as MapPoint,
		labelAt: [426, 232] as MapPoint,
		anchor: "middle",
		zone: "south",
	},
} as const;

/* ---------- Great Britain Regions (Scotland, North, Wales, Midlands, South-West) ---------- */

export const GB_HIGHLANDS = [
	[244, 30],
	[342, 24],
	[374, 82],
	[348, 104],
	[232, 104],
] as const satisfies readonly MapPoint[];

export const GB_LOWLANDS = [
	[224, 104],
	[372, 104],
	[366, 156],
	[236, 156],
] as const satisfies readonly MapPoint[];

export const GB_NORTH_ENGLAND = [
	[256, 156],
	[368, 156],
	[382, 224],
	[266, 224],
] as const satisfies readonly MapPoint[];

export const GB_WALES = [
	[204, 224],
	[272, 224],
	[276, 294],
	[210, 294],
] as const satisfies readonly MapPoint[];

export const GB_SOUTH_ENGLAND = [
	[272, 224],
	[396, 224],
	[412, 324],
	[202, 356],
	[202, 314],
	[276, 294],
] as const satisfies readonly MapPoint[];

export const IRELAND_ISLAND = [
	[30, 168],
	[142, 156],
	[158, 250],
	[128, 336],
	[52, 344],
	[24, 246],
] as const satisfies readonly MapPoint[];

export const GB_CITIES = {
	inverness: {
		name: "Inverness",
		pin: [298, 66] as MapPoint,
		labelAt: [298, 54] as MapPoint,
		anchor: "middle",
		region: "highlands",
	},
	edinburgh: {
		name: "Edinburgh",
		pin: [334, 134] as MapPoint,
		labelAt: [334, 122] as MapPoint,
		anchor: "middle",
		region: "lowlands",
	},
	glasgow: {
		name: "Glasgow",
		pin: [256, 136] as MapPoint,
		labelAt: [256, 124] as MapPoint,
		anchor: "middle",
		region: "lowlands",
	},
	york: {
		name: "York",
		pin: [338, 196] as MapPoint,
		labelAt: [338, 184] as MapPoint,
		anchor: "middle",
		region: "north",
	},
	cardiff: {
		name: "Cardiff",
		pin: [242, 272] as MapPoint,
		labelAt: [242, 258] as MapPoint,
		anchor: "middle",
		region: "wales",
	},
	london: {
		name: "London",
		pin: [358, 292] as MapPoint,
		labelAt: [358, 278] as MapPoint,
		anchor: "middle",
		region: "south",
	},
	plymouth: {
		name: "Plymouth",
		pin: [244, 336] as MapPoint,
		labelAt: [248, 324] as MapPoint,
		anchor: "middle",
		region: "south",
	},
} as const;

// A single pin and an HTML legend keep labels away from borders at any scale.
function map(
	regions: readonly (readonly MapPoint[])[],
	places: Record<string, { name: string; pin: MapPoint }>,
	name: string,
	extra = "",
) {
	const first = Object.values(places)[0];
	return `<div class="geo"><svg class="scene" viewBox="0 0 640 370" role="img" aria-label="${name}, schematisch"><rect width="640" height="370" rx="22" fill="#bce2ef"/>
	${regions.map((points, i) => `<polygon points="${points.map((p) => p.join(",")).join(" ")}" fill="${["#72bd98", "#a3cf82", "#ffd89f", "#e99782", "#d8b7db", "#96b5dc", "#d5cd96", "#70b6a4"][i]}" stroke="#fff" stroke-width="4"/>`).join("")}
	${extra}<circle id="pin" cx="${first.pin[0]}" cy="${first.pin[1]}" r="15" stroke="#fff" stroke-width="7" fill="#962634"/></svg>
	<div><b>${name}</b> · Skizze, Norden oben<p role="status" id="location" lang="en">${first.name}</p><div class="choices">${Object.values(
		places,
	)
		.map(
			(v, i) =>
				`<button type="button" lang="en" class="word" data-pin="${v.pin.join(",")}" aria-pressed="${!i}">${v.name}</button>`,
		)
		.join("")}</div></div></div>`;
}
export const renderUsaMap = () =>
	map(
		[
			US_WEST,
			US_ROCKIES,
			US_MIDWEST,
			US_SOUTH,
			US_MID_ATLANTIC,
			US_NORTHEAST,
			US_ALASKA,
			US_HAWAII,
		],
		{
			...US_CITIES,
			alaska: { name: "Alaska (inset)", pin: [42, 53] },
			hawaii: { name: "Hawaii (inset)", pin: [60, 285] },
		},
		"USA · Alaska und Hawaii versetzt",
	);
export const renderLondonMap = () =>
	map(
		[LDN_NORTH, LDN_WEST_END, LDN_CITY, LDN_EAST, LDN_SOUTH],
		{ ...LDN_PLACES, thames: { name: "River Thames", pin: [300, 211] } },
		"London",
		'<path d="M56 202Q170 181 300 211T575 205" stroke="#4382b9" stroke-width="12" fill="none"/>',
	);
export const renderBritainRegionsMap = () =>
	map(
		[
			GB_HIGHLANDS,
			GB_LOWLANDS,
			GB_NORTH_ENGLAND,
			GB_WALES,
			GB_SOUTH_ENGLAND,
			IRELAND_ISLAND,
		],
		{
			...GB_CITIES,
			high: { name: "Highlands", pin: [256, 60] },
			low: { name: "Lowlands", pin: [297, 132] },
			wales: { name: "Wales", pin: [232, 246] },
			cornwall: { name: "Cornwall", pin: [215, 342] },
		},
		"Großbritannien und Irland",
	);
export const renderStreetMap = () =>
	map(
		[
			[
				[36, 54],
				[174, 54],
				[174, 155],
				[36, 155],
			],
			[
				[202, 28],
				[394, 28],
				[394, 167],
				[202, 167],
			],
			[
				[455, 42],
				[590, 42],
				[590, 155],
				[455, 155],
			],
			[
				[455, 272],
				[601, 272],
				[601, 353],
				[455, 353],
			],
		],
		{
			bookshop: { name: "Bookshop", pin: [516, 100] },
			station: { name: "Tube Station", pin: [86, 102] },
			park: { name: "Green Park", pin: [300, 102] },
			bridge: { name: "Bridge", pin: [300, 218] },
			museum: { name: "Museum", pin: [522, 312] },
		},
		"Erfundener Stadtweg",
		'<path d="M0 217H640" stroke="#3570a8" stroke-width="62"/><path d="M300 177V256" stroke="#ae714e" stroke-width="63"/><path d="M86 102H516M300 102V312H522" stroke="#293b52" stroke-width="10" stroke-dasharray="14 8" fill="none"/>',
	);
