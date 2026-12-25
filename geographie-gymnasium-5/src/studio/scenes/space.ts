// Lernbereich 2: from the earth out to the galaxy, a planet to set up, what
// satellites do, and how old the earth is.
import { earth, landOf } from "./globe";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, type Picture, when } from "./picture";
import { arrow, night, phone } from "./props";

const dark = night("#0b1030", "#2b3a78");

/* ---------- 1 our place in space ---------- */
/** Middle and size of each planet; sizes and distances are not to scale. */
export const PLANETS: [name: string, x: number, r: number, colour: string][] = [
	["Merkur", 150, 12, "#a89c8c"],
	["Venus", 202, 18, "#e6c27a"],
	["Erde", 262, 20, "#4f9fd0"],
	["Mars", 320, 15, "#c8583a"],
	["Jupiter", 420, 56, "#d9a878"],
	["Saturn", 556, 42, "#e9cb8a"],
	["Uranus", 666, 28, "#9fdbe0"],
	["Neptun", 744, 27, "#4668c8"],
];
const planet = (i: number): string => {
	const [, , r, colour] = PLANETS[i];
	const ball = `<circle r="${r}" fill="${colour}"/>`;
	const shade = `<path d="M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${r * 1.25} ${r * 1.25} 0 0 0 0 ${-r}Z" fill="#0b1030" opacity=".28"/>`;
	if (i === 2) return `${ball}<path d="M-12-10C-4-18 6-14 4-6S-6 2-10-1-16-6-12-10ZM2 2C12-2 16 6 10 12S0 10 2 2Z" fill="#6fae57"/>${shade}`;
	if (i === 4) return `${ball}<path d="M-54-14Q0-4 54-14M-55 6Q0 18 55 6M-47-30Q0-22 47-30M-46 28Q0 38 46 28" stroke="#b5784a" stroke-width="7" fill="none"/><ellipse cx="22" cy="16" rx="13" ry="8" fill="#b5442c"/>${shade}`;
	if (i === 5) return `<ellipse rx="74" ry="17" fill="none" stroke="#c9a566" stroke-width="11" transform="rotate(-14)"/>${ball}<path d="M-41-8Q0 4 41-8M-39 14Q0 24 39 14" stroke="#c9a566" stroke-width="6" fill="none"/>${shade}<path d="M-72 18A74 17 -14 0 0 72-18" fill="none" stroke="#f3dfae" stroke-width="11"/>`;
	return `${ball}${shade}`;
};
const sunLeft = `<circle cx="-46" cy="200" r="176" fill="#ffb02e" opacity=".25"/><circle cx="-46" cy="200" r="150" fill="#ffc53d"/><path d="M62 96C84 130 92 160 94 200 92 240 84 270 62 304" stroke="#ff8f2a" stroke-width="7" fill="none" opacity=".6"/><g fill="#ffe08a"><circle cx="22" cy="150" r="13"/><circle cx="52" cy="236" r="17"/><circle cx="10" cy="270" r="9"/></g>`;
/** The planets in their order; look "namen" writes four names below. */
export const planets: Picture = {
	label: "Die Sonne und die acht Planeten nebeneinander, nicht maßstabsgetreu",
	art: `${dark}${PLANETS.map(([, x]) => `<path d="M${x - 40} 0Q${x + 42} 200 ${x - 40} 400" fill="none" stroke="#8fa3dc" stroke-width="2" opacity=".45"/>`).join("")}${sunLeft}${PLANETS.map(([, x], i) => at(x, 200, planet(i))).join("")}
	${when("namen", `<path d="M262 104V174M420 104V138M556 296V246M744 104V170" stroke="#ffe08a" stroke-width="4"/>${label(262, 72, "Erde", "#fffdf6", BLUE, 40)}${label(440, 72, "Jupiter", "#fffdf6", BROWN, 40)}${label(556, 326, "Saturn", "#fffdf6", BROWN, 40)}${label(720, 72, "Neptun", "#fffdf6", BLUE, 40)}${label(90, 360, "Sonne", "#ffe08a", INK, 40)}`)}`,
};

/* ---------- 3 a planet to set up ---------- */
const SPOT = [262, 450, 660];
const FACES: Record<string, [fill: string, inside: string]> = {
	hot: ["#c9824a", '<path d="M-62-24Q0-46 62-16M-70 14Q0-10 68 22M-42 52Q0 34 48 50" stroke="#8a4a22" stroke-width="9" fill="none"/>'],
	bare: ["#a59d92", '<g fill="#7f776c"><circle cx="-26" cy="-24" r="15"/><circle cx="24" cy="10" r="20"/><circle cx="-22" cy="36" r="10"/><circle cx="34" cy="-36" r="8"/><circle cx="-46" cy="8" r="7"/></g>'],
	blue: ["#3f8fce", `<path d="${landOf(74, 12, 24)}" fill="#6fae57"/>`],
	veil: ["#e0b060", '<path d="M-68-26Q-20-50 66-30M-74 2Q0-22 74 4M-66 32Q10 8 68 28M-44 56Q0 42 44 56" stroke="#f6dca4" stroke-width="13" fill="none"/>'],
	ice: ["#dcebf4", '<path d="M-54-30L-12-54 20-24 60-42M-68 24L-18 6 18 42 66 16" stroke="#8fb4cc" stroke-width="8" fill="none"/>'],
};
/** What the set-up planet looks like: distance 0 to 2, air 0 to 2. */
export const faceOf = (far: number, air: number): keyof typeof FACES =>
	far === 2 ? "ice" : air === 2 ? "veil" : far === 0 ? "hot" : air === 1 ? "blue" : "bare";
export const habitable: Picture = {
	label: "Links die Sonne, daneben drei Umlaufbahnen; auf einer steht ein Planet mit dünner, passender oder sehr dichter Lufthülle",
	art: `${dark}<circle cx="20" cy="200" r="98" fill="#ffc53d"/><circle cx="20" cy="200" r="132" fill="#ffb02e" opacity=".25"/>${SPOT.map((x) => `<path d="M${x - 60} -20Q${x + 60} 200 ${x - 60} 420" fill="none" stroke="#8fa3dc" stroke-width="4" stroke-dasharray="10 12"/>`).join("")}${when("!a0", `${arrow(150, 120, 200, 104, "#ffc53d", 7)}${arrow(158, 200, 210, 200, "#ffc53d", 7)}${arrow(150, 280, 200, 296, "#ffc53d", 7)}`)}
	${SPOT.map((x, a) => [0, 1, 2].map((l) => {
		const [fill, inside] = FACES[faceOf(a, l)];
		return when(`a${a}+l${l}`, at(x, 200, `${l === 1 ? '<circle r="96" fill="#bfe2f5" opacity=".45"/>' : l === 2 ? '<circle r="112" fill="#f3d9a0" opacity=".55"/>' : ""}<circle r="74" fill="${fill}"/><clipPath id="face${a}${l}"><circle r="74"/></clipPath><g clip-path="url(#face${a}${l})">${inside}</g><path d="M0-74A74 74 0 0 1 0 74A96 96 0 0 0 0-74Z" fill="#0b1030" opacity=".3"/>`));
	}).join("")).join("")}
	${when("a0+l0 a0+l1", label(560, 352, "Wasser verdampft", "#fffdf6", RED, 38))}${when("a0+l2 a1+l2", label(560, 352, "viel zu heiß", "#fffdf6", RED, 38))}${when("a1+l0", label(560, 352, "wie auf dem Mond: kein Meer", "#fffdf6", INK, 35))}${when("a1+l1", label(560, 352, "Meere sind möglich!", "#fffdf6", GREEN, 38))}${when("a2", label(440, 352, "Wasser ist gefroren", "#fffdf6", BLUE, 38))}`,
};

/* ---------- 4 satellites ---------- */
const satellite = `<g transform="rotate(-14)"><path d="M-104-24H-34V24H-104ZM34-24H104V24H34Z" fill="#2f5fb8" stroke="#dfe8f2" stroke-width="4"/><path d="M-80-24V24M-57-24V24M57-24V24M80-24V24M-104 0H-34M34 0H104" stroke="#dfe8f2" stroke-width="2.500"/><rect x="-32" y="-36" width="64" height="72" rx="8" fill="#e0a92e" stroke="#8a5a14" stroke-width="4"/><path d="M-22-18H22M-22-4H22" stroke="#8a5a14" stroke-width="4"/><path d="M-26 52A28 28 0 0 1 26 52Z" fill="#eef3f8" stroke="#8a94a0" stroke-width="4"/><path d="M0 38V64" stroke="#8a94a0" stroke-width="6"/><circle cy="66" r="6" fill="${RED}"/></g>`;
const inset = (inside: string, i: number): string =>
	`<g transform="translate(470 70)"><clipPath id="in${i}"><rect width="300" height="230" rx="18"/></clipPath><g clip-path="url(#in${i})">${inside}</g><rect width="300" height="230" rx="18" fill="none" stroke="#fffdf6" stroke-width="8"/></g>`;
const swirl = '<path d="M0 0C20-10 34 8 20 24S-24 34-34 8-10-44 24-40 74 0 58 40-20 82-62 52" fill="none" stroke="#fff" stroke-width="17" stroke-linecap="round"/>';
const crowns = (n: number, x: number, y: number, w: number, h: number): string =>
	Array.from({ length: n }, (_, i) => `<circle cx="${x + ((i * 53) % w)}" cy="${y + ((i * 31) % h)}" r="${11 + (i % 3) * 3}" fill="${["#3f7a3a", "#4c8c44", "#356a33"][i % 3]}"/>`).join("");
const TASKS = [
	`<rect width="300" height="230" fill="#3f7fb0"/><path d="M0 150C60 120 120 170 180 150S280 120 300 140V230H0Z" fill="#7fa85c"/>${at(150, 96, swirl, 1.15)}<path d="M10 200C80 180 140 210 220 190" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".8" fill="none"/>`,
	`<rect width="300" height="230" fill="#cfe3f0"/>${at(150, 222, phone(126, 210, '<path d="M-52-190H52V-32H-52Z" fill="#e3f0cf"/><path d="M-52-70C-20-90 10-60 52-80M-10-190V-32" stroke="#fffdf6" stroke-width="13" fill="none"/><path d="M-10-50V-112H28" stroke="#2f6db5" stroke-width="8" fill="none" stroke-dasharray="12 7"/><path d="M28-112C22-126 10-132 10-146a18 18 0 0 1 36 0C46-132 34-126 28-112Z" fill="#d2322a"/>'))}`,
	`<rect width="300" height="230" fill="#8fd0ee"/><path d="M0 176Q150 150 300 176V230H0Z" fill="#8cc073"/>${[70, 230].map((x, i) => at(x, 184, `<path d="M0 0V-46M-22 0H22" stroke="#5b6472" stroke-width="10" stroke-linecap="round"/><g transform="translate(0 -62) rotate(${i ? -38 : 38})"><path d="M-42 0A42 34 0 0 0 42 0Z" fill="#eef3f8" stroke="#8a94a0" stroke-width="5"/><path d="M0 0V-26" stroke="#8a94a0" stroke-width="5"/><circle cy="-30" r="6" fill="${RED}"/></g>`)).join("")}<g fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" class="waves"><path d="M108 74q42-34 84 0"/><path d="M122 98q28-22 56 0"/></g>`,
	`<rect width="300" height="230" fill="#a9b36a"/>${crowns(36, 8, 10, 130, 210)}${crowns(14, 166, 10, 126, 60)}<path d="M160 90H300V230H160Z" fill="#c9b07a"/><path d="M172 116h26M214 150h26M250 110h24M180 190h26M244 200h26" stroke="#8a6a3c" stroke-width="7" stroke-linecap="round"/><path d="M150 0V230" stroke="#fffdf6" stroke-width="7"/>`,
];
export const satellites: Picture = {
	label: "Ein Satellit mit Solarflügeln über der Erdkugel; rechts zeigt ein Fenster, was er gerade liefert",
	art: `${dark}<circle cx="180" cy="590" r="330" fill="#bfe2f5" opacity=".35"/><g transform="translate(180 590)">${earth(316, 10, 58)}</g><path d="M-60 214Q180 60 520 236" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="4 13" stroke-linecap="round" opacity=".7"/>
	${when("1 2 3 4", '<path d="M212 160L120 312H286Z" fill="#ffe08a" opacity=".45"/>')}${at(212, 118, satellite)}${TASKS.map((art, i) => when(`${i + 1}`, inset(art, i))).join("")}
	${["Wetter", "Navigation", "Verbindung", "Wald"].map((name, i) => when(`${i + 1}`, label(620, 350, name, "#fffdf6", [BLUE, RED, INK, GREEN][i], 40))).join("")}
	${when("schrott", `<g fill="#c5ccd6" stroke="#5b6472" stroke-width="3">${[[470, 90, 20], [520, 170, 70], [430, 220, 130], [600, 120, 200], [660, 230, 40], [560, 270, 100], [720, 150, 160], [380, 60, 310]].map(([x, y, turn], i) => at(x, y, i % 3 ? '<path d="M-16-8L10-14 18 6-6 14Z"/>' : '<rect x="-20" y="-7" width="40" height="14"/>', 1, turn)).join("")}</g><g stroke="#ff8f2a" stroke-width="6" stroke-linecap="round"><path d="M402 86l-24 10M452 118l-26 4M498 196l-26-6"/></g>${label(600, 350, "Weltraumschrott", "#fffdf6", RED, 40)}`)}`,
};
/** The same forest twice, five years apart. */
const track = '<path d="M20 330C70 280 60 200 130 170S250 150 300 60" stroke="#e6d9b4" stroke-width="11" fill="none"/>';
const lake = '<ellipse cx="292" cy="296" rx="56" ry="34" fill="#4f93b8"/>';
const woods = (gaps: [number, number, number][]): string =>
	Array.from({ length: 170 }, (_, i): [number, number, number] => [14 + ((i * 0.75488) % 1) * 344, 14 + ((i * 0.56984) % 1) * 320, i])
		.filter(([x, y]) => gaps.every(([gx, gy, r]) => Math.hypot(x - gx, y - gy) > r))
		.map(([x, y, i]) => `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${13 + (i % 3) * 3}" fill="${["#3f7a3a", "#4c8c44", "#356a33"][i % 3]}"/>`)
		.join("");
const LAKE: [number, number, number] = [292, 296, 62];
const YOUNG: [number, number, number] = [80, 90, 62];
const CUT: [number, number, number] = [236, 206, 52];
const site = (x: number, i: number, inside: string): string =>
	`<g transform="translate(${x} 12)"><clipPath id="site${i}"><rect width="372" height="346" rx="12"/></clipPath><g clip-path="url(#site${i})"><rect width="372" height="346" fill="#8fae5e"/>${inside}</g><rect width="372" height="346" rx="12" fill="none" stroke="#fffdf6" stroke-width="7"/></g>`;
export const forest: Picture = {
	label: "Zwei Satellitenbilder desselben Waldes nebeneinander, links Jahr 1, rechts Jahr 6",
	art: `<rect width="800" height="400" fill="#33415c"/>${site(16, 0, `<path d="M20 40H140V140H20Z" fill="#c9b07a"/>${woods([LAKE, YOUNG])}${lake}`)}${site(412, 1, `${woods([LAKE, YOUNG, CUT, [130, 170, 20], [62, 250, 18], [44, 300, 18], [270, 110, 18], [190, 160, 18]])}<g fill="#7fc06a">${Array.from({ length: 22 }, (_, i) => `<circle cx="${34 + ((i * 37) % 100)}" cy="${46 + ((i * 23) % 92)}" r="8"/>`).join("")}</g><circle cx="236" cy="206" r="46" fill="#c9b07a"/><path d="M212 196h18M238 220h20M244 188h16" stroke="#8a6a3c" stroke-width="6" stroke-linecap="round"/>${track}${lake}`)}${label(202, 364, "Jahr 1", "#fffdf6", INK, 38)}${label(598, 364, "Jahr 6", "#fffdf6", INK, 38)}`,
};
