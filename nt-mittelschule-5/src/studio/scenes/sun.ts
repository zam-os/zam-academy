// Sun and earth: day and night on a turning globe, the year with its tilted
// axis, and what the light of the sun can drive.
import { earth, landOf, onEarth } from "./earth";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, move, type Picture, when } from "./picture";
import { arrow, cloud, flame, night, outdoor, steam, sun, tree } from "./props";

/* ---------- 1 day and night ---------- */
/** Time of day in Bavaria for each stop; the sun stands on the left. */
export const HOURS = [6, 9, 12, 15, 18, 21, 0, 3];
const R = 150;
/** Middle of the globe in the picture. */
const [CX, CY] = [280, 224];
const TILT = 50;
const lonAt = (hour: number): number => 11 + 90 - 15 * (hour - 12);
const pin = `<path d="M0 0C-5-14-17-20-17-34a17 17 0 0 1 34 0C17-20 5-14 0 0Z" fill="#d2322a" stroke="#fff" stroke-width="4"/><circle cy="-34" r="6" fill="#fff"/>`;
/** Where Bavaria lies on the drawn globe at this time. */
export const bavaria = (hour: number): [number, number] => {
	const [x, y] = onEarth(11, 49, R, lonAt(hour), TILT);
	return [CX + x, CY + y];
};
const home = `<path d="M-34 0V-44L0-74 34-44V0Z" fill="#e8a27c"/><path d="M-44-40L0-82 44-40" stroke="#a94f43" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="-9" y="-28" width="18" height="28" fill="#7d5638"/>`;
/** The sky over the house, looking south: the sun rises on the left. */
const sky = HOURS.map((hour, i) => {
	const day = hour > 6 && hour < 18;
	const edge = hour === 6 || hour === 18;
	const a = ((hour - 6) / 12) * Math.PI;
	const [x, y] = [635 - Math.cos(a) * 112, 262 - Math.sin(a) * 156];
	const colour = day ? ["#8fd0ee", "#e3f4f5"] : edge ? ["#6f7fc0", "#ffb27a"] : ["#141a3d", "#33406f"];
	return when(
		`${i}`,
		`<rect x="490" y="60" width="290" height="250" fill="${colour[1]}"/><rect x="490" y="60" width="290" height="150" fill="${colour[0]}" opacity=".75"/>${day || edge ? sun(Math.round(x), Math.round(y), 26) : '<g fill="#fff6cf"><circle cx="530" cy="100" r="4"/><circle cx="590" cy="140" r="3"/><circle cx="730" cy="110" r="4"/><circle cx="690" cy="170" r="3"/><circle cx="548" cy="200" r="3"/></g><path d="M700 92a26 26 0 1 0 22 40 22 22 0 0 1-22-40Z" fill="#fff0b0"/>'}<path d="M490 290Q640 268 780 290V360H490Z" fill="${day ? "#86bd6c" : edge ? "#5f8f58" : "#2c4a45"}"/>${at(640, 296, home)}${day || edge ? "" : '<rect x="617" y="254" width="13" height="13" fill="#ffd76a"/><rect x="650" y="254" width="13" height="13" fill="#ffd76a"/>'}`,
	);
}).join("");
const ALL = "0 1 2 3 4 5 6 7";
const rays = (x: number, w: number): string =>
	[-2, -1, 0, 1, 2].map((k) => arrow(x, 205 + k * 62, x + w - (k % 2 ? 0 : 6), 205 + k * 62, "#ffc53d", 7)).join("");
export const dayNight: Picture = {
	label:
		"Links die Sonne, in der Mitte die Erdkugel mit einer hellen und einer dunklen Hälfte und einer Nadel in Bayern, rechts der Himmel über einem Haus in Bayern",
	art: `${night("#0b1030", "#1c2558")}<circle cx="-34" cy="205" r="96" fill="#ffc53d"/><circle cx="-34" cy="205" r="122" fill="#ffb02e" opacity=".25"/>${rays(84, 46)}
	<g transform="translate(${CX} ${CY})"><circle r="${R}" fill="#4f9fd0"/>${HOURS.map((hour, i) => when(i === 2 ? `2 frei` : `${i}`, `<path d="${landOf(R, lonAt(hour), TILT)}" fill="#79b765" stroke="#79b765" stroke-width="2"/>`, "quick")).join("")}<path d="M0-${R}A${R} ${R} 0 0 1 0 ${R}Z" fill="#070b24" opacity=".68"/><circle r="${R}" fill="none" stroke="#bfe2f5" stroke-width="3" opacity=".6"/></g>
	${when("frei", `<path d="M184 186Q280 276 376 186" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="3 13" stroke-linecap="round"/>${arrow(360, 202, 384, 178, "#fff", 6)}`)}
	${move(HOURS.map((hour, i) => `${i}:${bavaria(hour).join(",")}`).join(" "), when(ALL, pin))}
	${when(ALL, `<clipPath id="sky"><rect x="490" y="66" width="290" height="258" rx="18"/></clipPath><g clip-path="url(#sky)">${sky}</g><rect x="490" y="66" width="290" height="258" rx="18" fill="none" stroke="#fffdf6" stroke-width="7"/>`)}
	${HOURS.map((hour, i) => when(`${i}`, label(635, 34, `Bayern: ${hour} Uhr`, "#fffdf6", INK, 38))).join("")}
	${when("1 2 3", label(635, 362, "Tag", "#ffe08a", INK))}${when("5 6 7", label(635, 362, "Nacht", "#33406f", "#fff"))}${when("0", label(635, 362, "Sonnenaufgang", "#ffd0a8", INK))}${when("4", label(635, 362, "Sonnenuntergang", "#ffd0a8", INK))}
	${when("frei", `${label(640, 120, "Tagseite", "#ffe08a", INK)}${arrow(560, 120, 216, 140, "#ffe08a", 5)}${label(640, 300, "Nachtseite", "#33406f", "#fff")}${arrow(536, 300, 366, 290, "#8fa3dc", 5)}`)}`,
};
/** Four places on the globe of look "frei". */
export const HALVES: Record<string, [number, number]> = {
	mittag: bavaria(12),
	nacht: bavaria(0),
	abend: bavaria(18),
	morgen: bavaria(6),
};

/* ---------- 2 the year ---------- */
/** Month, place on the orbit, height of the noon sun, hours of daylight. */
export const SEASONS: [month: string, x: number, y: number, north: number, day: number][] = [
	["März", 236, 82, 41, 12],
	["Juni", 58, 200, 65, 16],
	["September", 236, 322, 41, 12],
	["Dezember", 414, 200, 18, 8],
];
/** What a place at 49 degrees north (0) or south (1) sees in this month. */
export const seasonAt = (month: number, place: number): { name: string; high: number; day: number } => {
	const own = place ? (month + 2) % 4 : month;
	const [, , , high, day] = SEASONS[own];
	return { name: ["Frühling", "Sommer", "Herbst", "Winter"][own], high, day };
};
const small = (() => {
	const r = 40;
	const spot = (lon: number, lat: number) => {
		const [x, y] = onEarth(lon, lat, r, -30, 0);
		return `<circle cx="${x}" cy="${y}" r="8" fill="#d2322a" stroke="#fff" stroke-width="3"/>`;
	};
	return `<g transform="rotate(23.5)"><path d="M0-62V62" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${earth(r, -30, 0)}<path d="M-40 0H40" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/>${when("!h1", spot(11, 49))}${when("h1", spot(-72, -49))}</g>`;
})();
const shade = [
	"",
	'<path d="M0-40A40 40 0 0 0 0 40Z" fill="#070b24" opacity=".6"/>',
	'<circle r="40" fill="#070b24" opacity=".42"/>',
	'<path d="M0-40A40 40 0 0 1 0 40Z" fill="#070b24" opacity=".6"/>',
];
/** A sunbeam of steady width: the flatter it falls, the more ground it covers. */
const beam = (high: number): string => {
	const a = (high * Math.PI) / 180;
	const half = 26 / Math.sin(a);
	const [dx, dy] = [Math.cos(a) * 330, Math.sin(a) * 330];
	return `<path d="M${(640 - half).toFixed(0)} 300L${(640 - half - dx).toFixed(0)} ${(300 - dy).toFixed(0)}H${(640 + half - dx).toFixed(0)}L${(640 + half).toFixed(0)} 300Z" fill="#ffd24a" opacity=".75"/><path d="M${(640 - half).toFixed(0)} 300H${(640 + half).toFixed(0)}" stroke="${RED}" stroke-width="13" stroke-linecap="round"/>${sun(Math.round(640 - Math.cos(a) * 126), Math.round(300 - Math.sin(a) * 204), 22)}`;
};
const GROUND: [ground: string, leaf: string, sky: string][] = [
	["#a5d088", "#f3b6cf", "#bfe3f2"],
	["#76b567", "#4c873a", "#8fd0ee"],
	["#c9b36a", "#e08a34", "#cfdde3"],
	["#f4f8fb", "#dfe9ee", "#b9cad8"],
];
const land = [0, 1, 2, 3]
	.map((own) => {
		const looks = `m${own}+!h1 m${(own + 2) % 4}+h1`;
		const [ground, leaf, air] = GROUND[own];
		return when(
			looks,
			`<rect x="496" y="20" width="296" height="300" fill="${air}"/><path d="M496 300H792V380H496Z" fill="${ground}"/>${own === 3 ? '<g fill="#fff"><circle cx="540" cy="96" r="6"/><circle cx="700" cy="140" r="6"/><circle cx="760" cy="70" r="6"/><circle cx="610" cy="180" r="5"/></g>' : ""}${at(752, 304, tree(leaf, 0.62))}${beam(SEASONS[own][3])}`,
		);
	})
	.join("");
export const seasons: Picture = {
	label:
		"Links kreist die Erde mit schräger Achse um die Sonne, rechts sieht man, wie steil ein Sonnenstrahl mittags auf den Boden trifft",
	art: `${night("#0b1030", "#1c2558")}<ellipse cx="236" cy="202" rx="178" ry="120" fill="none" stroke="#8fa3dc" stroke-width="4" stroke-dasharray="10 11"/>${sun(236, 202, 44)}
	${SEASONS.map(([month, x, y], i) => `${when(`!m${i}`, `<circle cx="${x}" cy="${y}" r="9" fill="#8fa3dc"/>`)}${when(`m${i}`, `${at(x, y, `${small}${shade[i]}`)}${label([350, 90, 384, 380][i], [60, 300, 344, 300][i], month, "#fffdf6", INK, 36)}`)}`).join("")}
	<clipPath id="field"><rect x="496" y="20" width="292" height="360" rx="18"/></clipPath><g clip-path="url(#field)">${land}</g><rect x="496" y="20" width="292" height="360" rx="18" fill="none" stroke="#fffdf6" stroke-width="7"/>
	${[0, 1, 2, 3].map((own) => when(`m${own}+!h1 m${(own + 2) % 4}+h1`, label(642, 348, ["Frühling", "Sommer", "Herbst", "Winter"][own], "#fffdf6", [GREEN, RED, BROWN, BLUE][own]))).join("")}`,
};

/* ---------- 3 energy from the sun ---------- */
const panel = `<path d="M0 0V-70" stroke="#5b6472" stroke-width="11" stroke-linecap="round"/><path d="M-34 0H34" stroke="#5b6472" stroke-width="11" stroke-linecap="round"/>`;
const cells = `<rect x="-78" y="-10" width="156" height="20" rx="4" fill="#5b6472"/><rect x="-74" y="-18" width="148" height="14" rx="3" fill="#1f3f7a"/><path d="M-37-18v14M0-18v14M37-18v14" stroke="#8fb4e6" stroke-width="3"/>`;
const fan = (turning: boolean): string =>
	`<path d="M0 0V-96" stroke="#4a5a7a" stroke-width="12" stroke-linecap="round"/><path d="M-40 0H40" stroke="#4a5a7a" stroke-width="14" stroke-linecap="round"/><g transform="translate(0 -128)"><circle r="66" fill="#fffdf6" opacity=".55"/><g class="${turning ? "spin" : ""}">${[0, 120, 240].map((turn) => `<path d="M0 0C-26-16-24-54 0-58 16-46 12-18 0 0Z" fill="#e5763a" transform="rotate(${turn})"/>`).join("")}</g><circle r="11" fill="#33415c"/><circle r="66" fill="none" stroke="#4a5a7a" stroke-width="7"/></g>`;
const wind = `<g class="waves" fill="none" stroke="#5b8fb5" stroke-width="7" stroke-linecap="round"><path style="--i:0" d="M690 150q18-12 36 0t36 0"/><path style="--i:1" d="M696 190q18-12 36 0t36 0"/><path style="--i:2" d="M690 230q18-12 36 0t36 0"/></g>`;
const RUNS = "s1+k1+z1";
const burning = `<path d="M300 356H520" stroke="#6f4a2e" stroke-width="30" stroke-linecap="round"/><path d="M286 350H512" stroke="#c98a55" stroke-width="20" stroke-linecap="round"/><path d="M236 98L350 226 410 340 456 226 330 60Z" fill="#ffe07a" opacity=".75"/><g transform="translate(398 206) rotate(-42)"><ellipse rx="84" ry="19" fill="#cfeaf6" stroke="#33415c" stroke-width="8"/><path d="M84 0H168" stroke="#5c4632" stroke-width="17" stroke-linecap="round"/></g>${at(410, 344, flame(0.6))}${at(424, 304, steam(36, "#8a94a0"))}`;
const shower = `<path d="M330 366L330 214 520 130 520 366Z" fill="#f0d9b8"/><path d="M306 226L534 122" stroke="#a94f43" stroke-width="17" stroke-linecap="round"/><g transform="translate(422 160) rotate(-24.5)"><rect x="-84" y="-14" width="168" height="20" rx="4" fill="#26304a"/><path d="M-70-4H70" stroke="#e5763a" stroke-width="5" stroke-dasharray="12 8"/></g><path d="M500 140C560 150 560 190 560 214H640V236" fill="none" stroke="#c23a2b" stroke-width="9"/><path d="M612 236H668L660 254H620Z" fill="#8a94a0"/><g class="waves" stroke="#4f9fd0" stroke-width="6" stroke-linecap="round">${[0, 1, 2, 3].map((i) => `<path style="--i:${i}" d="M${622 + i * 12} 264V${330 + (i % 2) * 14}"/>`).join("")}</g>`;
export const solar: Picture = {
	label:
		"Eine Wiese mit Sonne und Wolke, eine Solarzelle auf einem Ständer, ein Kabel und ein kleiner Ventilator",
	art: `${outdoor()}${sun(150, 74, 42)}
	${when(`${RUNS} linse dusche`, `<g opacity=".9">${arrow(206, 112, 262, 160, "#ffb02e", 9)}${arrow(178, 132, 226, 190, "#ffb02e", 9)}</g>`)}
	${when("!linse+!dusche", `${at(300, 330, panel)}<g transform="translate(300 252)">${when("z0", `<g transform="rotate(38)">${cells}</g>`)}${when("!z0", `<g transform="rotate(-38)">${cells}</g>`)}</g>
	${when("k0", '<path d="M318 300C350 340 380 330 396 316" fill="none" stroke="#2a2430" stroke-width="8" stroke-linecap="round"/><path d="M394 324l12-16" stroke="#e0a92e" stroke-width="9" stroke-linecap="round"/>')}${when("!k0", '<path d="M318 300C380 360 480 350 566 326" fill="none" stroke="#2a2430" stroke-width="8" stroke-linecap="round"/>')}
	${when(`!s1 k0 z0`, at(600, 334, fan(false), 1.05))}${when(RUNS, `${at(600, 334, fan(true), 1.05)}${wind}`)}`)}
	${when("linse", burning)}${when("dusche", shower)}
	${move("0:320,60,1.1 s0:150,84,1.5 s1:470,60,1.1", when("!linse+!dusche", cloud()))}
	${when(`${RUNS}+kette`, `${label(334, 150, "Licht", "#ffe08a", INK, 38)}${label(440, 368, "Strom", "#fffdf6", BLUE, 38)}${label(560, 60, "Bewegung", "#fffdf6", GREEN, 38)}`)}
	${when("linse", label(610, 90, "Licht wird Wärme", "#fffdf6", RED, 38))}${when("dusche", label(610, 60, "warmes Wasser", "#fffdf6", RED, 38))}`,
};
