// What makes a living thing, plant and animal cells, and the way from a single
// cell to a whole child.
import { figure } from "../people";
import { BROWN, GREEN, INK, label, RED } from "./ink";
import { heartOrgan } from "./torso";
import { at, type Picture, since, when } from "./picture";
import { arrow, cross, indoor, text, tick } from "./props";

/* ---------- 1 a cat, a candle and a cleaning robot ---------- */
const den = indoor("#e2f1e6", "#c79a68", "#9a7248");
const cat = `<path class="wag" d="M62-20C108-22 112-70 88-92" fill="none" stroke="#d98a3f" stroke-width="17" stroke-linecap="round"/><path d="M-50 0C-58-54-34-92 6-90 52-88 74-40 66 0Z" fill="#e59a4c"/><path d="M-6-60q14 8 26 0M-4-38q18 10 34 0" fill="none" stroke="#c4762e" stroke-width="7" stroke-linecap="round"/><path d="M-46-4H-14M20-4H56" stroke="#fbe6cb" stroke-width="13" stroke-linecap="round"/><path d="M-66-128L-60-172-34-146ZM0-146L22-172 30-126Z" fill="#d98a3f"/><path d="M-68-112C-70-146-44-154-18-154S36-146 32-110C30-84 8-74-18-74S-66-84-68-112Z" fill="#e59a4c"/><g class="eyes"><ellipse cx="-38" cy="-116" rx="8" ry="10" fill="#2f5a35"/><ellipse cx="4" cy="-116" rx="8" ry="10" fill="#2f5a35"/></g><path d="M-23-100h12l-6 7Z" fill="#c4554a"/><path d="M-17-93q-8 9-16 3M-17-93q8 9 16 3M-44-96l-34-6M-44-90l-32 6M10-96l34-6M10-90l32 6" fill="none" stroke="#7a4a1e" stroke-width="3" stroke-linecap="round"/>`;
const candle = `<ellipse cy="4" rx="54" ry="12" fill="#c5a04a"/><rect x="-24" y="-116" width="48" height="118" rx="7" fill="#fbf3dc" stroke="#d9c89a" stroke-width="4"/><path d="M0-116V-132" stroke="#3a2a1a" stroke-width="5"/><g class="flicker"><path d="M0-196C24-164 22-134 0-130-22-134-24-164 0-196Z" fill="#ff9a2e"/><path d="M0-168C10-152 10-138 0-134-10-138-10-152 0-168Z" fill="#ffe58a"/></g>`;
const robot = `<path d="M-92-6V-30C-92-52 92-52 92-30V-6Z" fill="#4a5a7a"/><ellipse cy="-36" rx="92" ry="22" fill="#6f83a8"/><ellipse cy="-38" rx="30" ry="8" fill="#33415c"/><circle cx="56" cy="-34" r="6" fill="#7ee08a"/><path d="M-60-4h26M34-4h26" stroke="#1f2636" stroke-width="13" stroke-linecap="round"/>`;
/** Six signs of life: shown by these things, and only seemingly by those. */
const SIGNS: [name: string, shown: number[], seeming: number[]][] = [
	["Reaktion", [1, 3], []],
	["Bewegung", [1, 3], [2]],
	["Stoffwechsel", [1], [2]],
	["Fortpflanzung", [1], []],
	["Wachstum", [1], []],
	["Zellen", [1], []],
];
export const alive: Picture = {
	label:
		"Im Wohnzimmer der Station sitzt eine Katze neben einer brennenden Kerze und einem Saugroboter; rechts hängt eine Liste mit sechs Kennzeichen",
	art: `${den}<ellipse cx="190" cy="366" rx="176" ry="26" fill="#a9c9b0"/>
	${when("0", `${at(96, 356, cat, 0.9)}${at(244, 356, candle, 0.8)}${at(350, 360, robot, 0.66)}`)}${when("1", at(200, 366, cat, 1.65))}${when("2", at(200, 366, candle, 1.5))}${when("3", `${at(200, 366, robot, 1.5)}<path d="M20 290h-14M20 320h-14" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`)}
	<rect x="424" y="14" width="368" height="372" rx="12" fill="#fffdf6" stroke="#cfc3a8" stroke-width="4"/>${SIGNS.map(([name, shown, seeming], i) => {
		const sign = (looks: number[], art: string) => (looks.length ? when(looks.join(" "), at(758, 48 + i * 61, art), "drop-in") : "");
		const missing = [1, 2, 3].filter((k) => !shown.includes(k) && !seeming.includes(k));
		return `<text x="446" y="${48 + i * 61}" dominant-baseline="central" font-size="40" font-weight="700" fill="${INK}">${name}</text>${sign(shown, tick("#2f9a4c", 1.2))}${sign(seeming, text("?", 48, BROWN))}${sign(missing, cross("#d2423a", 1.1))}`;
	}).join("")}`,
};
export const seedling: Picture = {
	label: "Links ein trockener Bohnensamen in einer Dose, rechts derselbe Samen feucht mit einem kleinen Keim",
	art: `${den}<path d="M90 110V328a12 12 0 0 0 12 12H278a12 12 0 0 0 12-12V110Z" fill="#eef8fb" opacity=".8"/>${at(190, 304, '<path d="M-60 4C-60-44 60-44 60 4 60 40 26 36 0 18-26 36-60 40-60 4Z" fill="#8f4632"/><path d="M-10 12Q0 4 10 12" stroke="#fff" stroke-width="5" fill="none"/>')}<path d="M90 110V328a12 12 0 0 0 12 12H278a12 12 0 0 0 12-12V110" fill="none" stroke="#7f9fb0" stroke-width="7"/>
	${arrow(330, 220, 450, 220, "#3f7d5c", 13)}${at(610, 320, `<ellipse cy="14" rx="140" ry="28" fill="#a9d8ea" stroke="#7fb0c4" stroke-width="5"/><path d="M-60-14C-60-62 60-62 60-14 60 22 26 18 0 0-26 18-60 22-60-14Z" fill="#8f4632"/><path d="M0 0C10 40 60 30 74 6" fill="none" stroke="#fbf3dc" stroke-width="13" stroke-linecap="round"/><path d="M-4-46C-14-100 30-116 32-86" fill="none" stroke="#8cc76f" stroke-width="12" stroke-linecap="round"/>`)}
	${label(190, 48, "trocken", "#fffdf6", BROWN)}${label(610, 48, "Wasser und Wärme", "#fffdf6", GREEN)}`,
};

/* ---------- 2 cells ---------- */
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


/* ---------- 3 from the cell to the child ---------- */
const fibre = `<path d="M-13-50H13V50H-13Z" fill="#e79a90" stroke="#b8544a" stroke-width="4" stroke-linejoin="round"/><path d="M-11-34H11M-11-20H11M-11 20H11M-11 34H11" stroke="#b8544a" stroke-width="3"/><ellipse rx="6" ry="10" fill="#6d3a72"/>`;
const disc = (x: number, r: number, colour: string, inside: string): string =>
	at(x, 206, `<circle r="${r}" fill="${colour}"/>${inside}<circle r="${r}" fill="none" stroke="#5f7d57" stroke-width="7"/>`);
const flow = '<path d="M0-66C-44-60-50-6-46 40M0-66C44-60 50-6 46 40M-46 40C-40 74 40 74 46 40" fill="none" stroke="#5b7fc4" stroke-width="8"/><path d="M0-66C30-70 50-20 46 40 40 74 0 76-10 70" fill="none" stroke="#d0504a" stroke-width="8"/>';
export const LEVELS = ["Zelle", "Gewebe", "Organ", "Organsystem", "Organismus"];
export const levels: Picture = {
	label:
		"Fünf Kreise von klein nach groß: eine Muskelzelle, viele Muskelzellen, ein Herz, das Herz mit Blutgefäßen, ein ganzes Kind",
	art: `<rect width="800" height="400" fill="#e3efe0"/><path d="M0 330Q200 300 400 330T800 318V400H0Z" fill="#c3dcb6"/>
	${disc(62, 48, "#fbe3dd", at(0, 0, fibre, 0.8))}
	${since(1, `${arrow(114, 206, 128, 206, "#5f7d57", 7)}<clipPath id="tissue"><circle r="60"/></clipPath>${disc(196, 60, "#fbe3dd", `<g clip-path="url(#tissue)">${[-56, -28, 0, 28, 56].flatMap((x, k) => [-78, 24].map((y) => at(x, y + (k % 2) * 46, fibre))).join("")}</g>`)}`, "drop-in")}
	${since(2, `${arrow(260, 206, 274, 206, "#5f7d57", 7)}${disc(346, 66, "#fdeeea", at(0, 6, heartOrgan(0.88)))}`, "drop-in")}
	${since(3, `${arrow(416, 206, 430, 206, "#5f7d57", 7)}${disc(508, 74, "#fffaf0", `${flow}${at(0, 2, heartOrgan(0.5))}`)}`, "drop-in")}
	${since(4, `${arrow(586, 206, 600, 206, "#5f7d57", 7)}<clipPath id="child"><circle r="92"/></clipPath>${disc(698, 92, "#d6ecf5", `<g clip-path="url(#child)">${at(0, 86, figure("malik", {}), 0.92)}</g>`)}`, "drop-in")}
	${LEVELS.map((name, i) => since(i, label([70, 196, 346, 500, 660][i], [120, 306, 104, 324, 70][i], name, "#fffdf6", i === 4 ? GREEN : RED, 38))).join("")}`,
};
export const tissues: Picture = {
	label: "Zwei runde Blicke durch das Mikroskop: links eckige Zellen lückenlos nebeneinander, rechts flache, unregelmäßige Zellen",
	art: `<rect width="800" height="400" fill="#dbe9ee"/><clipPath id="tl"><circle r="140"/></clipPath>
	${at(210, 176, `<circle r="140" fill="#f6efd2"/><g clip-path="url(#tl)"><path d="${[-2, -1, 0, 1, 2].map((r) => `M-150 ${r * 62 - 31}H150${[-1, 0, 1].map((k) => `M${k * 118 + (r % 2 ? 58 : 0)} ${r * 62 - 31}v62`).join("")}`).join("")}" stroke="#b98f4a" stroke-width="7" fill="none"/>${[[-90, -62], [30, -60], [-30, 2], [84, 4], [-96, 62], [24, 64]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="#a0562f"/>`).join("")}</g><circle r="140" fill="none" stroke="#26304a" stroke-width="14"/>`)}
	${at(590, 176, `<circle r="140" fill="#f4f1ee"/><g clip-path="url(#tl)">${[[-62, -58, 0], [50, -70, 40], [-20, 26, 80], [82, 34, 130], [-104, 56, 20], [22, 110, 60]].map(([x, y, turn]) => at(x, y, '<path d="M-46-8C-44-34-14-36 6-34 34-32 48-14 44 6 42 30 14 34-6 34-32 34-48 16-46-8Z" fill="#f0c9c9" stroke="#c98a8a" stroke-width="4"/><circle r="10" fill="#8e4a78"/>', 1, turn)).join("")}</g><circle r="140" fill="none" stroke="#26304a" stroke-width="14"/>`)}
	${label(210, 362, "Zwiebelhaut", "#fffdf6", BROWN)}${label(590, 362, "Mundschleimhaut", "#fffdf6", RED)}`,
};
