// The greenhouse: what lives and what does not, a bean on its way to the
// light, plant and animal cells, and the way from a cell to a whole hare.
import { BROWN, GREEN, INK, label, RED } from "./ink";
import { bean, earthworm, hare, leaf, seed } from "./nature";
import { at, move, type Picture, since, when } from "./picture";
import { arrow, cloud, cross, indoor, sun, tick } from "./props";

const house = indoor("#e2f1e6", "#a8b59c", "#7f8f74");
/* ---------- 1 the earthworm and the toy car ---------- */
const car = `<path d="M-74-22C-74-40-60-44-46-46L-28-72H26L48-46C64-44 74-38 74-22V-10H-74Z" fill="#e4553d"/><path d="M-22-64H-2V-48H-34ZM6-64H22L36-48H6Z" fill="#cfeaf2"/><circle cx="-42" cy="-10" r="17" fill="#2b2f3a"/><circle cx="42" cy="-10" r="17" fill="#2b2f3a"/><circle cx="-42" cy="-10" r="7" fill="#c5ccd6"/><circle cx="42" cy="-10" r="7" fill="#c5ccd6"/><circle cx="-70" cy="-28" r="6" fill="#ffe07a"/><path d="M52-46V-98" stroke="#2b2f3a" stroke-width="3"/><circle cx="52" cy="-100" r="5" fill="#2b2f3a"/>`;
const shortWorm = `<path d="M-30-10C-18-26-2-26 6-12S26-2 34-14" fill="none" stroke="#c9786f" stroke-width="23" stroke-linecap="round"/><path d="M-30-10C-18-26-2-26 6-12S26-2 34-14" fill="none" stroke="#a9584f" stroke-width="23" stroke-dasharray="2 7" opacity=".55"/>`;
const torch = `<rect x="-14" y="-70" width="28" height="48" rx="5" fill="#33415c"/><path d="M-22-22H22L16-34H-16Z" fill="#33415c"/><path d="M-20-20H20L74 110H-74Z" fill="#fff2a8" opacity=".7"/>`;
const verdict = since(
	1,
	`${at(330, 150, tick("#2f9a4c", 1.6))}${at(744, 168, cross("#d2423a", 1.6))}`,
	"drop-in",
);
const QUESTIONS = [
	"Reaktion auf Licht?",
	"Stoffwechsel?",
	"Wächst es?",
	"Hat es Nachwuchs?",
	"Bewegt es sich selbst?",
	"Besteht es aus Zellen?",
];
export const alive: Picture = {
	label:
		"Links ein Regenwurm in einem Glas voll Erde, rechts ein rotes Spielzeugauto mit Fernsteuerung",
	art: `${house}<rect y="322" width="800" height="78" fill="#d3b384"/><rect y="322" width="800" height="12" fill="#e8cfa2"/>
	<path d="M52 120H372V346H52Z" fill="#fff" opacity=".5"/><path d="M58 186Q130 176 212 186T366 184V340H58Z" fill="#7a5638"/><g fill="#5e4028"><circle cx="96" cy="222" r="7"/><circle cx="318" cy="304" r="9"/><circle cx="170" cy="318" r="6"/><circle cx="342" cy="226" r="6"/></g><path d="M52 116V340a8 8 0 0 0 8 8H364a8 8 0 0 0 8-8V116" fill="none" stroke="#9cc0cc" stroke-width="7"/>
	${when("1", at(120, 116, torch))}${when("1", at(580, 192, torch))}
	${when("2", `${at(150, 196, leaf(60, 20, "#b9843f"), 1, 100)}${at(208, 190, arrow(0, 0, 0, 46, "#fff2a8", 6))}${at(686, 252, '<rect x="-20" y="-34" width="40" height="66" rx="6" fill="#3f8fd0"/><rect x="-9" y="-42" width="18" height="10" fill="#c5ccd6"/><path d="M-9-2H9M0-11V7" stroke="#fff" stroke-width="5"/>')}`)}
	${when("0 2 5 6", move("0:206,284,1.25 2:206,274,1.25 5:236,262,1.25,-14 6:206,284,1.25", earthworm()))}${when("1", at(206, 300, shortWorm, 1.2))}
	${when("3", `${at(122, 264, earthworm(), 0.45)}${arrow(168, 262, 206, 262, "#fff2a8", 7)}${at(282, 272, earthworm(), 1.1)}`)}
	${when("4", `${at(150, 270, earthworm(), 0.95)}<ellipse cx="270" cy="284" rx="24" ry="16" fill="#e9c26a" stroke="#b98a2c" stroke-width="4"/><path d="M294 284l12-3M246 284l-12 3" stroke="#b98a2c" stroke-width="5" stroke-linecap="round"/>${at(318, 256, earthworm(), 0.28)}${at(334, 304, earthworm(), 0.28, 40)}`)}
	${when("6", at(110, 232, `<circle r="52" fill="#fbe6e2" stroke="#33415c" stroke-width="7"/><g fill="#efb5ac" stroke="#b86a60" stroke-width="3"><circle cx="-20" cy="-18" r="16"/><circle cx="15" cy="-20" r="16"/><circle cx="-24" cy="16" r="15"/><circle cx="8" cy="14" r="17"/></g><g fill="#7a3a52"><circle cx="-20" cy="-18" r="4"/><circle cx="15" cy="-20" r="4"/><circle cx="-24" cy="16" r="4"/><circle cx="8" cy="14" r="4"/></g>`), "drop-in")}
	${when("6", at(690, 236, `<circle r="52" fill="#fbe6e2" stroke="#33415c" stroke-width="7"/><rect x="-28" y="-24" width="56" height="48" rx="4" fill="#e4553d"/><path d="M-14-24V24M4-24V24M20-24V24" stroke="#c23b2a" stroke-width="3"/>`), "drop-in")}
	${move("0:580,330 5:520,330 6:580,330", car)}${when("5", '<path d="M616 300h52M622 278h38" stroke="#fff" stroke-width="7" stroke-linecap="round"/>')}
	${at(470, 356, '<rect x="-34" y="-22" width="68" height="34" rx="9" fill="#33415c"/><circle cx="-14" cy="-6" r="8" fill="#c5ccd6"/><circle cx="16" cy="-6" r="8" fill="#e4553d"/><path d="M28-22V-48" stroke="#33415c" stroke-width="4"/>')}
	${QUESTIONS.map((ask, i) => when(String(i + 1), label(400, 46, ask, "#fffdf6", INK, 40), "drop-in")).join("")}
	${verdict}`,
};

/* ---------- 2 the bean at the window ---------- */
const roots = (depth: number): string =>
	`<path d="M0 0C4 ${depth * 0.4} -5 ${depth * 0.7} 0 ${depth}${depth > 40 ? `M1 ${depth * 0.35}C-14 ${depth * 0.45} -24 ${depth * 0.6} -38 ${depth * 0.72}M1 ${depth * 0.3}C16 ${depth * 0.42} 24 ${depth * 0.5} 40 ${depth * 0.66}M0 ${depth * 0.6}C10 ${depth * 0.7} 14 ${depth * 0.8} 22 ${depth * 0.95}` : ""}" fill="none" stroke="#fbf3dc" stroke-width="6" stroke-linecap="round"/>`;
const pod = `<path d="M0 0C12 6 16 40 6 62 0 72-10 66-10 54-12 34-8 12 0 0Z" fill="#7fb35f" stroke="#558a3e" stroke-width="3"/><g fill="#5f9a45"><circle cx="-1" cy="20" r="5"/><circle cx="1" cy="36" r="5"/><circle cx="-1" cy="51" r="5"/></g>`;
const redFlower = `<path d="M0 0C-16-4-18-22-6-26 0-34 16-28 14-14 14-4 6 0 0 0Z" fill="#e4553d"/><path d="M-4-8C2-14 8-14 12-10" stroke="#fff" stroke-width="3" fill="none"/>`;
export const beanDays: Picture = {
	label:
		"Ein Glas mit Erde neben einem hellen Fenster; darin wächst Tag für Tag eine Feuerbohne",
	art: `${house}<path d="M470 40H790V262H470Z" fill="#fff"/><rect x="484" y="54" width="292" height="194" fill="#c6ebf8"/>${sun(690, 104, 34)}${at(560, 104, cloud())}<path d="M484 248V214Q560 186 640 210T776 204V248Z" fill="#8fc184"/><path d="M630 54V248M484 152H776" stroke="#fff" stroke-width="10"/><path d="M476 66L150 262V392H476Z" fill="#fff6cf" opacity=".55"/><rect x="440" y="258" width="360" height="22" rx="4" fill="#fffdf6"/>
	<rect y="356" width="800" height="44" fill="#d3b384"/><rect y="356" width="800" height="11" fill="#e8cfa2"/>
	${when("2", at(280, 272, bean(168, 96, 3)))}${when("3", `${at(280, 272, bean(214, 108, 4))}${at(330, 196, redFlower)}${at(382, 116, redFlower, 0.9)}${at(306, 176, pod, 0.9)}${at(340, 134, pod, 0.8)}`)}
	${when("1", `<path d="M280 280C278 258 284 246 280 232 276 220 262 222 262 234" fill="none" stroke="#8cc76f" stroke-width="9" stroke-linecap="round"/>${at(262, 236, leaf(24, 11, "#8cc76f"), 1, 200)}`)}
	<path d="M196 266H364V350a8 8 0 0 1-8 8H204a8 8 0 0 1-8-8Z" fill="#7a5638"/>
	${when("0", at(280, 300, seed("#7a2f4e", 1.4)))}${when("1", `${at(280, 292, roots(46))}${at(282, 288, seed("#7a2f4e", 1.4))}`)}${when("2", at(280, 274, roots(72)))}${when("3", at(280, 272, roots(82)))}
	<path d="M190 236V350a10 10 0 0 0 10 10H360a10 10 0 0 0 10-10V236" fill="none" stroke="#9cc0cc" stroke-width="7"/>
	${when("0", label(110, 60, "Tag 1", "#fffdf6", BROWN))}${when("1", label(110, 60, "Tag 6", "#fffdf6", BROWN))}${when("2", label(110, 60, "Tag 12", "#fffdf6", BROWN))}${when("3", label(140, 60, "Sommer", "#fffdf6", BROWN))}`,
};

/* ---------- 3 cells ---------- */
const chloroplasts = (places: number[][]): string =>
	places.map(([x, y, turn]) => `<g transform="translate(${x} ${y}) rotate(${turn})"><ellipse rx="19" ry="11" fill="#4f9d43" stroke="#2f7030" stroke-width="3"/><path d="M-9-3V3M0-5V5M9-3V3" stroke="#2f7030" stroke-width="3"/></g>`).join("");
const nucleus = (x: number, y: number, r = 30): string =>
	`<circle cx="${x}" cy="${y}" r="${r}" fill="#9a5b9c" stroke="#6d3a72" stroke-width="4"/><circle cx="${x + 6}" cy="${y - 5}" r="${r * 0.3}" fill="#6d3a72"/>`;
/** Glowing outlines around a part, first in the plant, then in the animal cell. */
const lit = (id: string, art: string): string =>
	when(id, `<g fill="none" stroke="#f0912c" stroke-width="11" stroke-linejoin="round" stroke-linecap="round">${art}</g>`);
const PLANT_BODY = '<rect x="58" y="86" width="324" height="254" rx="22"';
const ANIMAL_BODY = '<path d="M452 214C448 124 520 92 604 96 700 100 756 146 750 222 744 306 684 338 600 334 512 330 456 296 452 214Z"';
export const cells: Picture = {
	label:
		"Links eine eckige Pflanzenzelle mit grünen Körnern und großer Blase, rechts eine rundliche Tierzelle; beide haben einen Zellkern",
	art: `<rect width="800" height="400" fill="#eaf3ee"/>
	${when("0", `<rect x="40" y="68" width="360" height="290" rx="34" fill="#86b36c" stroke="#4f7c3a" stroke-width="5"/>${PLANT_BODY} fill="#dff0cf" stroke="#d98a4e" stroke-width="7"/><rect x="164" y="128" width="190" height="168" rx="44" fill="#a9d8ea" stroke="#4f8fb0" stroke-width="5"/>${nucleus(112, 176)}${chloroplasts([[110, 116, 10], [230, 108, -4], [342, 110, 24], [104, 262, 80], [150, 316, 0], [262, 320, 6], [356, 312, -40]])}
	${ANIMAL_BODY} fill="#fbe3d6" stroke="#d98a4e" stroke-width="7"/>${nucleus(606, 214, 38)}
	${label(218, 36, "Pflanzenzelle", "#fffdf6", GREEN)}${label(600, 36, "Tierzelle", "#fffdf6", BROWN)}
	${lit("membran", `${PLANT_BODY}/>${ANIMAL_BODY}/>`)}${lit("kern", '<circle cx="112" cy="176" r="37"/><circle cx="606" cy="214" r="45"/>')}
	${when("plasma", '<g fill="#f0912c"><circle cx="128" cy="222" r="7"/><circle cx="148" cy="250" r="7"/><circle cx="196" cy="314" r="7"/><circle cx="310" cy="316" r="7"/><circle cx="286" cy="106" r="7"/><circle cx="166" cy="112" r="7"/><circle cx="520" cy="176" r="7"/><circle cx="530" cy="254" r="7"/><circle cx="600" cy="292" r="7"/><circle cx="684" cy="266" r="7"/><circle cx="690" cy="178" r="7"/><circle cx="612" cy="138" r="7"/></g>')}
	${lit("wand", '<rect x="44" y="72" width="352" height="282" rx="31"/>')}${lit("vakuole", '<rect x="164" y="128" width="190" height="168" rx="44"/>')}${lit("chloro", '<ellipse cx="230" cy="108" rx="27" ry="18"/><ellipse cx="150" cy="316" rx="27" ry="18"/><ellipse cx="262" cy="320" rx="27" ry="18"/>')}`)}
	${when("a0", `<path d="M212 214C206 120 288 80 404 84 530 88 602 140 594 226 586 316 508 346 392 342 276 338 218 306 212 214Z" fill="#fbe3d6" stroke="#d98a4e" stroke-width="7"/>`)}
	${when("a1", '<rect x="180" y="52" width="440" height="310" rx="38" fill="#86b36c" stroke="#4f7c3a" stroke-width="5"/><rect x="200" y="72" width="400" height="270" rx="24" fill="#e6f0d4" stroke="#d98a4e" stroke-width="7"/>')}
	${when("b1", '<rect x="342" y="122" width="214" height="166" rx="46" fill="#a9d8ea" stroke="#4f8fb0" stroke-width="5"/>')}
	${when("a0 a1", nucleus(284, 200, 36))}
	${when("c1", chloroplasts([[290, 126, 10], [410, 104, -4], [530, 110, 24], [254, 268, 80], [330, 312, 0], [440, 316, 6], [560, 306, -40]]))}`,
};

/* ---------- 4 from the cell to the hare ---------- */
const disc = (x: number, r: number, colour: string, inside: string): string =>
	at(x, 214, `<circle r="${r}" fill="${colour}" stroke="#5f7d57" stroke-width="7"/>${inside}`);
export const heartOrgan = (s = 1): string =>
	`<g transform="scale(${s})"><path d="M-12-44C-12-62-24-64-26-74M8-46C6-66 18-70 30-66M22-40C30-54 40-54 46-50" fill="none" stroke="#b8433c" stroke-width="13" stroke-linecap="round"/><path d="M-40-20C-42-50-6-54 2-38 14-54 46-46 44-14 42 20 14 44-8 54-28 38-40 10-40-20Z" fill="#d0504a"/><path d="M2-36C-6-10 0 18-8 50" fill="none" stroke="#9c302c" stroke-width="5"/><path d="M-28-22C-30-34-20-42-12-40" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/></g>`;
const hareLines = `<g opacity=".42">${hare("#cdb494", "#b79a72")}</g><g fill="none" stroke="#c23b33" stroke-width="5" stroke-linecap="round"><path d="M-14-42C-24-56-28-66-30-80M-16-60C-8-90-10-120-14-142M-10-36C14-60 44-54 58-30M-14-34C-22-22-24-14-26-6M54-32C50-18 40-10 26-6"/></g><path d="M-22-44C-24-54-14-56-11-50-6-56 4-52 2-42 0-34-8-28-12-26-18-30-22-36-22-44Z" fill="#c23b33"/>`;
export const levels: Picture = {
	label:
		"Vier Kreise von klein nach groß: eine Muskelzelle, ein Herz, das Herz mit Blutgefäßen, ein ganzer Feldhase",
	art: `<rect width="800" height="400" fill="#e3efe0"/><path d="M0 330Q200 300 400 330T800 318V400H0Z" fill="#c3dcb6"/>
	${disc(78, 58, "#fbe3dd", '<path d="M-16-46H12V-22L34-30V-8L14 0V46H-10V20L-34 28V6L-16-2Z" fill="#e79a90" stroke="#b8544a" stroke-width="4" stroke-linejoin="round"/><path d="M-14-34H10M-14-22H10M-10 34H12M-10 24H12M22-24V-6M-24 10V24" stroke="#b8544a" stroke-width="3"/><ellipse cy="2" rx="7" ry="11" fill="#6d3a72"/>')}
	${since(1, `${arrow(140, 214, 168, 214, "#5f7d57", 8)}${disc(246, 74, "#fdeeea", at(0, 6, heartOrgan(1)))}`, "drop-in")}
	${since(2, `${arrow(324, 214, 350, 214, "#5f7d57", 8)}${disc(442, 88, "#fffaf0", at(-10, 78, hareLines, 0.86))}`, "drop-in")}
	${since(3, `${arrow(534, 214, 562, 214, "#5f7d57", 8)}${disc(676, 108, "#d6ecf5", `<path d="M-100 40Q0 20 100 40 84 88 0 104-84 88-100 40Z" fill="#8fbb6d"/>${at(-10, 80, hare(), 1.06)}`)}`, "drop-in")}
	${label(78, 128, "Zelle", "#fffdf6", RED, 38)}${since(1, label(246, 110, "Organ", "#fffdf6", RED, 38))}${since(2, label(442, 340, "Organsystem", "#fffdf6", RED, 38))}${since(3, label(662, 60, "Organismus", "#fffdf6", GREEN, 38))}`,
};
