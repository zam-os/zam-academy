// Lernbereich 2: from the earth out to the galaxy, a planet to set up, what
// satellites do, and how old the earth is.
import { earth, landOf } from "./globe";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, type Picture, when } from "./picture";
import { arrow, cloud, grass, night, phone, sun, tree } from "./props";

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
const moon = '<circle r="26" fill="#d5d2c8"/><circle cx="-9" cy="-7" r="6" fill="#b5b1a4"/><circle cx="8" cy="6" r="8" fill="#b5b1a4"/><circle cx="7" cy="-12" r="4" fill="#b5b1a4"/>';
/** Eight planets on tilted paths around the sun. */
const paths = [66, 92, 122, 152, 216, 270, 322, 372];
const around = [200, 330, 60, 140, 25, 160, 215, 345];
const system = `${paths.map((r) => `<ellipse cx="400" cy="200" rx="${r}" ry="${r * 0.44}" fill="none" stroke="#8fa3dc" stroke-width="2.500" opacity=".6"/>`).join("")}<g fill="#b5aa9a">${Array.from({ length: 46 }, (_, i) => {
	const a = (i / 46) * Math.PI * 2;
	const r = 182 + ((i * 7) % 12) - 6;
	return `<circle cx="${(400 + Math.cos(a) * r).toFixed(0)}" cy="${(200 + Math.sin(a) * r * 0.44).toFixed(0)}" r="${1.6 + (i % 3) * 0.7}"/>`;
}).join("")}</g>${sun(400, 200, 34)}${around.map((turn, i) => {
	const a = (turn * Math.PI) / 180;
	return at(Math.round(400 + Math.cos(a) * paths[i]), Math.round(200 + Math.sin(a) * paths[i] * 0.44), planet(i), [0.7, 0.62, 0.7, 0.7, 0.5, 0.5, 0.6, 0.6][i]);
}).join("")}`;
const galaxy = `<g transform="translate(400 200) rotate(-12) scale(1 .5)"><circle r="360" fill="#3d4f9c" opacity=".25"/>${[0, 180].map((turn) => `<path d="M0 0C60-120 250-150 300 0 330 130 160 260-40 250" fill="none" stroke="#b9c6f5" stroke-width="54" stroke-linecap="round" opacity=".32" transform="rotate(${turn})"/><path d="M0 0C50-100 210-120 250 0 270 100 140 200-20 200" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".4" transform="rotate(${turn})"/>`).join("")}<circle r="86" fill="#ffe8a8" opacity=".5"/><circle r="50" fill="#fff6d8"/></g><g fill="#fff">${Array.from({ length: 150 }, (_, i) => {
	const a = i * 0.47;
	const r = 40 + i * 2.1;
	const x = Math.cos(a) * r;
	const y = Math.sin(a) * r * 0.5;
	return `<circle cx="${(400 + x * 0.978 + y * 0.208).toFixed(0)}" cy="${(200 - x * 0.208 + y * 0.978).toFixed(0)}" r="${i % 5 ? 1.6 : 2.8}"/>`;
}).join("")}</g>`;
export const zoom: Picture = {
	label: "Ein Blick, der immer weiter hinausgeht: die Erde, Erde und Mond, das Sonnensystem, die Milchstraße",
	art: `${dark}${when("0", `${at(400, 200, earth(172, 12, 30))}<circle cx="400" cy="200" r="182" fill="none" stroke="#bfe2f5" stroke-width="10" opacity=".35"/>`)}
	${when("1", `<ellipse cx="330" cy="200" rx="300" ry="112" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="4 13" stroke-linecap="round" opacity=".7"/>${at(330, 200, earth(92, 12, 30))}${at(616, 166, moon)}`)}
	${when("2", system)}${when("3", `${galaxy}<circle cx="566" cy="232" r="13" fill="none" stroke="#ffe08a" stroke-width="6"/>`)}
	${when("0", label(400, 366, "unsere Erde", "#fffdf6", BLUE))}${when("1", `${label(330, 340, "Erde: ein Planet", "#fffdf6", BLUE, 38)}${label(660, 84, "Mond", "#fffdf6", INK, 38)}`)}${when("2", `${label(400, 34, "Sonnensystem", "#fffdf6", INK, 38)}${label(400, 366, "Sonne: ein Stern", "#ffe08a", INK, 36)}`)}${when("3", `${label(400, 34, "Milchstraße: eine Galaxie", "#fffdf6", INK, 38)}${label(600, 350, "Hier sind wir!", "#ffe08a", INK, 38)}<path d="M596 320L572 252" stroke="#ffe08a" stroke-width="5"/>`)}`,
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

/* ---------- 5 the age of the earth ---------- */
/** Where a time (million years ago) lies on the bar below the pictures. */
export const onBar = (ago: number): number => Math.round(760 - (ago / 4600) * 720);
export const ERAS: [name: string, from: number, to: number, colour: string][] = [
	["Erdfrühzeit", 4600, 539, "#b8746a"],
	["Erdaltertum", 539, 252, "#4f93b8"],
	["Erdmittelalter", 252, 66, "#5f9f4a"],
	["Erdneuzeit", 66, 0, "#e0a92e"],
];
const bar = `<rect x="0" y="314" width="800" height="86" fill="#fffdf6"/>${ERAS.map(([, from, to, colour]) => `<rect x="${onBar(from)}" y="360" width="${Math.max(2, onBar(to) - onBar(from))}" height="28" fill="${colour}"/>`).join("")}<rect x="40" y="360" width="720" height="28" rx="4" fill="none" stroke="${INK}" stroke-width="4"/>`;
const needle = (ago: number): string => at(onBar(ago), 358, `<path d="M0 0L-13-22H13Z" fill="${RED}"/>`);
const trilobite = '<ellipse rx="44" ry="28" fill="#9a6a4a"/><path d="M-44 0A44 28 0 0 1-10-27V27A44 28 0 0 1-44 0Z" fill="#7d5236"/><path d="M4-27V27M18-25V25M31-19V19" stroke="#6b4226" stroke-width="5"/><path d="M-10 0H42" stroke="#6b4226" stroke-width="6"/><circle cx="-24" cy="-11" r="5" fill="#fff"/><circle cx="-24" cy="11" r="5" fill="#fff"/>';
const fish = (colour: string): string => `<path d="M-46 0C-20-28 24-24 44 0 24 24-20 28-46 0Z" fill="${colour}"/><path d="M36 0L66-22V22Z" fill="${colour}"/><circle cx="-24" cy="-5" r="5" fill="#fff"/><circle cx="-24" cy="-5" r="2.500" fill="#1c1414"/>`;
const longneck = '<path d="M-120-30C-90-64-40-84 10-84 50-84 70-104 84-150 92-186 110-204 134-200 152-196 152-180 136-176 118-172 112-150 106-120 98-76 70-44 40-34H-60Z" fill="#6f8f5a"/><path d="M-118-31C-150-24-180-20-196-4-160-12-120-16-80-20Z" fill="#6f8f5a"/><path d="M-60-40V0M-26-38V0M22-40V0M52-44V0" stroke="#55724a" stroke-width="20" stroke-linecap="round"/><circle cx="132" cy="-188" r="4" fill="#1c1414"/>';
const fern = '<path d="M0 0C4-50 2-90-4-120" stroke="#6b4a2a" stroke-width="13" fill="none"/><g stroke="#3f8a4a" stroke-width="12" stroke-linecap="round" fill="none"><path d="M-4-120C-30-150-60-140-74-116"/><path d="M-4-120C-20-160 20-170 40-150"/><path d="M-4-120C30-140 60-126 70-100"/><path d="M-4-120C-30-120-50-100-54-80"/></g>';
const mammoth = '<path d="M-92-20C-100-90-60-124-10-120 20-152 74-140 84-100 90-70 88-46 84-10 90 6 74 12 70 0 68-20 66-40 60-52L52-20H-80Z" fill="#8a5a38"/><path d="M-70-30V0M-34-30V0M10-30V0M40-30V0" stroke="#6b4226" stroke-width="22" stroke-linecap="round"/><path d="M62-54C70-20 100-14 116-40" fill="none" stroke="#fff5e0" stroke-width="9" stroke-linecap="round"/><circle cx="58" cy="-96" r="5" fill="#1c1414"/>';
const homes = `<path d="M-34 0V-52H34V0Z" fill="#f0dcc0"/><path d="M-44-50L0-84 44-50Z" fill="#b5473a"/><rect x="-20" y="-38" width="14" height="14" fill="#5f86a4"/><rect x="6" y="-38" width="14" height="14" fill="#5f86a4"/>`;
const WHEN = [4600, 3500, 400, 150, 2, 0];
const views = [
	`${dark}${at(400, 158, `<circle r="146" fill="#ff8f2a" opacity=".35"/><circle r="128" fill="#d9481f"/><clipPath id="glow"><circle r="128"/></clipPath><g clip-path="url(#glow)"><path d="M-140-60C-60-90-40-30 20-52S120-90 140-40M-140 20C-60-10-20 60 60 30S120 10 140 40M-90 100C-40 70 30 120 100 90" stroke="#ffd24a" stroke-width="20" fill="none"/><g fill="#7a1f10" opacity=".55"><ellipse cx="44" cy="-84" rx="32" ry="11"/><ellipse cx="-70" cy="-18" rx="22" ry="9"/><ellipse cx="66" cy="66" rx="36" ry="12"/></g></g>`)}`,
	`<rect width="800" height="320" fill="#2f7fa8"/><path d="M0 60q50-24 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0V0H0Z" fill="#d9b48a"/>${[130, 330, 560, 700].map((x, i) => `<path d="M${x - 50} 320C${x - 56} ${230 - i * 6} ${x + 56} ${230 - i * 6} ${x + 50} 320Z" fill="#7d6a58"/><path d="M${x - 44} 282Q${x} 254 ${x + 44} 282M${x - 48} 304Q${x} 278 ${x + 48} 304" stroke="#5c4c3e" stroke-width="6" fill="none"/>`).join("")}<g fill="#cdeaf6" class="breathe">${Array.from({ length: 24 }, (_, i) => `<circle cx="${(i * 71) % 790}" cy="${90 + ((i * 43) % 190)}" r="${4 + (i % 4) * 2}"/>`).join("")}</g>`,
	`<rect width="800" height="320" fill="#2f86b0"/><path d="M0 280Q200 250 420 276T800 262V320H0Z" fill="#d9c08a"/>${at(180, 276, trilobite)}${at(330, 290, trilobite, 0.7, 20)}${at(300, 120, fish("#e58f4a"))}${at(560, 90, fish("#d9647a"), 0.8)}${at(520, 190, fish("#8fc0d6"), 1.2)}${[640, 700, 750].map((x, i) => `<path d="M${x} 270C${x - 26} 210 ${x + 26} 180 ${x - 6} ${120 + i * 14}" stroke="#3f8a4a" stroke-width="13" fill="none" stroke-linecap="round"/>`).join("")}`,
	`<rect width="800" height="320" fill="#bfe3d6"/><path d="M0 230Q180 160 400 220T800 200V320H0Z" fill="#8fbf7a"/>${at(660, 130, '<path d="M-80 90L-20-40H20L80 90Z" fill="#8a6a5a"/><path d="M0-46C-16-70 14-84 0-106" stroke="#cfc8c0" stroke-width="16" fill="none" stroke-linecap="round"/>')}<path d="M0 276Q300 250 800 280V320H0Z" fill="#5f9f4a"/>${at(320, 296, longneck, 1.05)}${at(90, 300, fern, 1.1)}${at(610, 300, fern, 0.9)}`,
	`<rect width="800" height="320" fill="#cfe3ee"/><path d="M0 230L140 120 230 210 340 90 470 220 600 140 800 240V320H0Z" fill="#a9b8c8"/><path d="M140 120l-34 28 26 2 18-8 20 10ZM340 90l-36 34 30-4 14 12 22-10Z" fill="#fff"/><path d="M0 262Q300 236 800 266V320H0Z" fill="#c9c98a"/>${at(270, 296, mammoth, 1.1)}${at(560, 300, mammoth, 0.75)}${grass(90, 300)}${grass(420, 304)}${grass(700, 300)}`,
	`<rect width="800" height="320" fill="#8fd0ee"/>${sun(700, 60, 28)}${at(440, 70, cloud(), 0.8)}<path d="M0 240Q200 190 420 230T800 220V320H0Z" fill="#8cc073"/>${at(150, 296, homes)}${at(268, 290, homes, 0.9)}${at(640, 296, homes, 1.1)}${at(730, 300, tree("#4c873a", 0.7))}${at(60, 300, tree("#5f9f4a", 0.7))}<path d="M340 320C380 280 440 280 500 320Z" fill="#c9bb9c"/>`,
];
export const ages: Picture = {
	label: "Ein Zeitfenster in die Erdgeschichte; darunter ein Balken von 4,6 Milliarden Jahren bis heute mit einem roten Zeiger",
	art: `${views.map((art, i) => when(`${i}`, art)).join("")}${when("5", `<g transform="translate(420 300) scale(.62)">${["#d9543f", "#3f8f6b"].map((colour, i) => at(i * 70 - 30, 0, `<circle cy="-112" r="24" fill="#d9a273"/><path d="M-22-86H22L26-30H-26Z" fill="${colour}"/><path d="M-12-30V0M12-30V0" stroke="#3f5a86" stroke-width="16" stroke-linecap="round"/>`)).join("")}</g>`)}${bar}${WHEN.map((ago, i) => when(`${i}`, needle(ago))).join("")}
	${["Erdfrühzeit", "Erdfrühzeit", "Erdaltertum", "Erdmittelalter", "Erdneuzeit", "heute"].map((name, i) => when(`${i}`, label(i > 1 ? 190 : 610, 34, name, "#fffdf6", [RED, RED, BLUE, GREEN, BROWN, INK][i], 38))).join("")}`,
};
/** The earth with a wedge cut out: crust, mantle and core. */
export const shells: Picture = {
	label: "Die Erdkugel ist aufgeschnitten: außen die dünne Erdkruste, darunter der dicke Erdmantel, innen der Erdkern",
	art: `${dark}${at(330, 200, `${earth(180, 20, 14)}<path d="M0 0L156-90A180 180 0 0 1 156 90Z" fill="#6b4226"/><path d="M0 0L147-85A170 170 0 0 1 147 85Z" fill="#e0703a"/><path d="M0 0L106-61A122 122 0 0 1 106 61Z" fill="#ec8a45"/><path d="M0 0L83-48A96 96 0 0 1 83 48Z" fill="#ffc53d"/><path d="M0 0L35-20A40 40 0 0 1 35 20Z" fill="#fff0b0"/>`)}${when("namen", `<path d="M612 90H540L488 128M612 200H486M612 310H470L394 214" stroke="#fffdf6" stroke-width="5" fill="none"/>${label(690, 90, "Kruste", "#fffdf6", "#6b4226", 40)}${label(694, 200, "Mantel", "#fffdf6", "#a8420f", 40)}${label(676, 310, "Kern", "#fffdf6", BROWN, 40)}`)}`,
};
