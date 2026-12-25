// The laboratory: the sugar experiment, tools, getting dressed for safety,
// models beside the real thing, and a measurement that becomes a curve.
import { figure, goggles } from "../people";
import { earth } from "./earth";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, type Picture, since, when } from "./picture";
import {
	arrow,
	beaker,
	bench,
	flame,
	lens,
	room,
	steam,
	text,
	thermometer,
	tick,
} from "./props";

/* ---------- 1 two glasses of sugar water ---------- */
const COLD = "#b5d9ee";
const WARM = "#f2cfa6";
const cube = (x: number, y: number, s = 34): string =>
	at(x, y, `<path d="M${-s / 2} ${-s}H${s / 2}V0H${-s / 2}Z" fill="#fff" stroke="#b9c6cf" stroke-width="3"/><path d="M${-s / 2 + 6} ${-s + 8}h6M${-s / 2 + 16} ${-s + 14}h6M${-s / 2 + 8} ${-s + 22}h6" stroke="#d5dee4" stroke-width="3"/>`);
const spoon = `<path d="M30-250L-8-60" stroke="#8a94a0" stroke-width="9" stroke-linecap="round"/><ellipse cx="-14" cy="-40" rx="15" ry="24" transform="rotate(12 -14 -40)" fill="#aab4bf" stroke="#8a94a0" stroke-width="3"/>`;
const swirl = `<g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".95"><path d="M-46-74q46 26 92 0M-34-50q34 18 68 0M-50-100q50 24 100 0"/></g>`;
export const sugar: Picture = {
	label:
		"Zwei Gläser mit Wasser und Würfelzucker auf dem Labortisch; das linke Glas bleibt gleich, das rechte lässt sich verändern",
	art: `${room}${at(84, 420, figure("nele", { mood: "think", glance: 3, right: [40, -96, 26, -124] }), 1.55)}${bench()}
	${at(300, 322, beaker(180, 196, 0.66, COLD, `${when("!e", cube(0, -4))}${when("e", cube(0, -4, 28))}`))}
	${at(590, 322, `${when("a0", beaker(180, 196, 0.66, COLD))}${when("a1", `${at(0, -206, steam(80))}${beaker(180, 196, 0.66, WARM)}`)}${when("b0+!e", cube(0, -4))}${when("b1+!e", `${cube(-42, -4)}${cube(0, -4)}${cube(42, -4)}`)}${when("c1", `${at(20, 0, spoon)}${swirl}`)}${when("e", `<g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M-30-12q14-16 0-32t0-30M4-10q14-18 0-36t0-34M36-12q14-14 0-28t0-28"/></g>`)}`)}
	${label(300, 60, "20 °C", "#fffdf6", BLUE)}${when("a0", label(590, 60, "20 °C", "#fffdf6", BLUE))}${when("a1", label(590, 60, "60 °C", "#fffdf6", RED))}
	${when("e", `${label(300, 366, "noch da", "#fffdf6", INK, 38)}${label(590, 366, "gelöst", "#fffdf6", GREEN, 38)}`)}
	${when("frage", at(446, 170, `<circle r="52" fill="#fffdf6"/>${text("?", 80, BLUE)}`), "drop-in")}`,
};

/* ---------- 2 the tools ---------- */
const sand = (n: number, w: number): string =>
	Array.from({ length: n }, (_, i) => `<circle cx="${((i * 37) % w) - w / 2}" cy="${((i * 23) % 26) - 13}" r="${5 + (i % 3) * 2}" fill="${["#d9b36a", "#c4924a", "#ecd59a"][i % 3]}"/>`).join("");
const rack = `<path d="M-52 0H52M-44-6V-74M44-6V-74" stroke="#a8753f" stroke-width="12" stroke-linecap="round"/><path d="M-50-74H50" stroke="#c98f5a" stroke-width="13" stroke-linecap="round"/>${[-22, 16].map((x, i) => `<path d="M${x - 10}-140V-20a10 10 0 0 0 20 0V-140" fill="#eef6f8" stroke="#7f9fb0" stroke-width="4"/><path d="M${x - 8}-${i ? 60 : 84}V-20a8 8 0 0 0 16 0V-${i ? 60 : 84}Z" fill="${i ? "#e79a7c" : "#9fcf8a"}"/>`).join("")}<path d="M-50-70H50" stroke="#c98f5a" stroke-width="6"/>`;
const funnel = `${beaker(92, 78, 0.35, "#cfe6f2")}<path d="M-48-150H48L9-96V-58H-9V-96Z" fill="#dfe9ee" stroke="#7f9fb0" stroke-width="5" stroke-linejoin="round"/><path d="M-40-160H40L0-106Z" fill="#fffdf6" stroke="#cfc3a8" stroke-width="4" stroke-linejoin="round"/>`;
const balance = `<path d="M-60 0H60L50-34H-50Z" fill="#4a5a7a"/><rect x="-42" y="-28" width="84" height="22" rx="4" fill="#dff0d8"/><rect x="-62" y="-46" width="124" height="12" rx="6" fill="#c5d0d6"/><path d="M-26-46C-22-74 22-74 26-46Z" fill="#fff" stroke="#cfd9df" stroke-width="3"/>`;
export const TOOLS: [id: string, name: string, x: number, y: number][] = [
	["glas", "Becherglas", 76, 40],
	["reag", "Reagenzglas", 212, 98],
	["trich", "Trichter", 348, 40],
	["lupe", "Lupe", 420, 98],
	["waage", "Waage", 604, 40],
	["thermo", "Thermometer", 640, 98],
];
export const tools: Picture = {
	label:
		"Labortisch mit Becherglas, Reagenzgläsern im Ständer, Trichter mit Filterpapier, Lupe über Sand, Waage und Thermometer",
	art: `${room}${bench()}
	${at(76, 322, beaker(106, 132, 0.55, "#a9d8ea", '<path d="M14-30h22M14-50h22M14-70h22" stroke="#7f9fb0" stroke-width="4"/>'))}${at(212, 318, rack)}${at(348, 322, funnel)}
	${at(470, 318, `<ellipse rx="52" ry="12" fill="#c4924a"/><path d="M-46-2C-20-34 20-34 46-2Z" fill="#d9b36a"/>`)}${at(462, 222, lens(40, at(0, 6, sand(26, 90)), "lens-sand"), 1)}
	${at(604, 318, balance)}${at(734, 322, `${beaker(84, 96, 0.6, "#a9d8ea")}${at(4, -22, thermometer(146, 62))}`)}
	${TOOLS.map(([id, name, x, y]) => when(id, label(x, y, name, "#fffdf6", INK, 36), "drop-in")).join("")}
	${when("deut", `${label(190, 366, "zuerst beobachten", "#fffdf6", GREEN, 38)}${label(630, 366, "dann erklären", "#fffdf6", BLUE, 38)}${arrow(414, 366, 472, 366, "#fff", 9)}`)}`,
};

/* ---------- 3 ready for the experiment ---------- */
const diamond = (sign: string): string =>
	`<path d="M0-46L46 0 0 46-46 0Z" fill="#fff" stroke="#d2322a" stroke-width="8" stroke-linejoin="round"/>${sign}`;
export const SIGNS = {
	fire: diamond('<path d="M2-28C14-14 18-8 14 4 10 14-12 14-16 4-18-4-12-8-10-16-4-12-2-18 2-28Z" fill="#1c1820"/><path d="M-16 19H16" stroke="#1c1820" stroke-width="5"/>'),
	irritant: diamond('<path d="M-6-28H6L3 8H-3Z" fill="#1c1820"/><circle cy="18" r="6" fill="#1c1820"/>'),
	corrosive: diamond('<path d="M-26-14L-8-22M26-14L8-22" stroke="#1c1820" stroke-width="9" stroke-linecap="round"/><path d="M-15-8v5M15-8v5M-15 1v4M15 1v4" stroke="#1c1820" stroke-width="4"/><path d="M-32 9H-20l5 6 5-6H0v8H-32ZM4 12C10 6 14 14 18 14 22 8 30 8 33 12 30 20 8 22 4 18Z" fill="#1c1820"/>'),
};
const bottle = (colour: string, sign: string): string =>
	`<path d="M-16-158H16V-132C44-122 48-112 48-96V-8a8 8 0 0 1-8 8H-40a8 8 0 0 1-8-8V-96C-48-112-44-122-16-132Z" fill="${colour}" stroke="#33415c" stroke-width="4"/><rect x="-20" y="-176" width="40" height="24" rx="5" fill="#33415c"/>${at(0, -62, sign, 0.98)}`;
const apple = `<circle cx="-9" cy="-20" r="20" fill="#d2423a"/><circle cx="11" cy="-20" r="20" fill="#d2423a"/><path d="M0-34Q2-48 10-52" stroke="#6b4a2a" stroke-width="5" fill="none"/><path d="M5-44q14-11 23 0-11 11-23 0Z" fill="#5fa84e"/><path d="M26-30a11 11 0 1 0 4 16Z" fill="#fff3d6"/>`;
const jana = (dressed: boolean, tied: boolean): string =>
	figure("jana", {
		mood: "happy",
		wears: dressed ? goggles() : "",
		...(tied ? { hair: "plaits" as const } : {}),
		left: [-46, -92, -44, -72],
		right: [46, -92, 44, -72],
	});
export const safety: Picture = {
	label:
		"Jana steht am Labortisch; daneben liegen eine Schutzbrille und ein Apfel, rechts stehen drei Flaschen mit Warnzeichen in roten Rauten",
	art: `${room}${at(170, 402, `${when("a0+b0", jana(false, false))}${when("a1+b0", jana(true, false))}${when("a0+b1", jana(false, true))}${when("a1+b1", jana(true, true))}`, 1.6)}${bench()}
	${when("a0", at(60, 308, goggles()))}${when("c0", at(316, 322, apple))}
	${at(450, 322, bottle("#cfe0ea", SIGNS.fire))}${at(584, 322, bottle("#f3dfa8", SIGNS.irritant))}${at(718, 322, bottle("#d8e8c4", SIGNS.corrosive))}
	${when("a1+b1+c1", `${at(300, 120, `<circle r="44" fill="#fffdf6"/>${tick("#2f9a4c", 1.4)}`)}`, "drop-in")}
	${when("namen", `${label(440, 90, "brennt", "#fffdf6", RED, 38)}${label(584, 40, "reizt", "#fffdf6", BROWN, 38)}${label(718, 90, "ätzt", "#fffdf6", RED, 38)}`)}`,
};

/* ---------- 4 models and the real thing ---------- */
const R = 62;
const globe = `<g transform="translate(0 -118) rotate(23.5)"><path d="M0-88V88" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/>${earth(R)}<path d="M0-80A80 80 0 0 1 0 80" fill="none" stroke="#8a5a2b" stroke-width="9"/></g><path d="M-14-32L0-8M-40 0H40" stroke="#8a5a2b" stroke-width="13" stroke-linecap="round"/>`;
const foam = `<path d="M-78-20H78V0H-78Z" fill="#f2cf5b"/><path d="M-78-64H78V-20H-78Z" fill="#e88f86"/><path d="M-78-86H78V-64H-78Z" fill="#f4cda8"/><path d="M-78-20H78M-78-64H78" stroke="#fff" stroke-width="4"/><path d="M-40-66C-40-34-20-30-22-14M30-66V-40" stroke="#c23a2b" stroke-width="6" fill="none"/><path d="M8-10L-4-118" stroke="#5c4632" stroke-width="5" stroke-linecap="round"/>`;
const balls = `<rect x="-62" y="-124" width="124" height="124" rx="8" fill="#eaf4f9" stroke="#7f9fb0" stroke-width="5"/>${[[-38, -20], [0, -18], [38, -22], [-20, -52], [20, -54], [-42, -78], [40, -84], [0, -90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="#3f8fce" stroke="#1f5a86" stroke-width="3"/>`).join("")}`;
const real = (look: string, art: string): string => when(look, art);
export const models: Picture = {
	label:
		"Auf dem Tisch stehen drei Modelle: ein Globus, ein Hautmodell aus Schaumstoff und eine Kiste mit blauen Kugeln; rechts ein rundes Fenster zur Wirklichkeit",
	art: `${room}${bench()}${at(84, 322, globe, 1.02)}${at(250, 322, foam)}${at(412, 322, balls)}
	${when("1", `<circle cx="84" cy="200" r="98" fill="none" stroke="#e0912c" stroke-width="8"/>`)}${when("2", '<rect x="158" y="196" width="184" height="136" rx="22" fill="none" stroke="#e0912c" stroke-width="8"/>')}${when("3", '<rect x="338" y="188" width="148" height="146" rx="22" fill="none" stroke="#e0912c" stroke-width="8"/>')}
	<clipPath id="real"><circle cx="640" cy="180" r="138"/></clipPath><circle cx="640" cy="180" r="138" fill="#fffdf6"/><g clip-path="url(#real)">
	${when("0", at(640, 180, text("?", 150, BLUE)))}
	${real("1", `<rect x="500" y="40" width="290" height="290" fill="#10163a"/><g fill="#fff6cf"><circle cx="530" cy="100" r="3"/><circle cx="752" cy="92" r="3"/><circle cx="560" cy="290" r="3"/><circle cx="742" cy="264" r="2"/></g><circle cx="640" cy="180" r="106" fill="#bfe2f5" opacity=".45"/>${at(640, 180, `${earth(96, 12, 20)}<g fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".8"><path d="M-70-34Q-30-54 10-30M-20 26Q30 8 74 30M-54 58Q-20 44 20 60"/></g>`)}`)}
	${real("2", `<rect x="500" y="40" width="290" height="290" fill="#dbe9ee"/><path d="M480 330C520 250 580 120 640 84 690 60 720 96 700 140L610 330Z" fill="#edbd9a" stroke="#c98d68" stroke-width="5"/><path d="M646 96C672 80 700 98 690 124L672 142C656 134 644 116 646 96Z" fill="#fbdcd0" stroke="#c98d68" stroke-width="4"/><path d="M584 214q22 4 36 20M572 236q22 4 36 20" stroke="#c98d68" stroke-width="5" fill="none" stroke-linecap="round"/>`)}
	${real("3", `<rect x="500" y="40" width="290" height="290" fill="#dbe9ee"/>${at(640, 300, beaker(130, 190, 0.72, "#d5ebf5"))}`)}</g>
	<circle cx="640" cy="180" r="138" fill="none" stroke="#33415c" stroke-width="9"/>
	${label(248, 60, "Modell", "#fffdf6", BROWN)}${label(640, 362, "Wirklichkeit", "#fffdf6", GREEN)}
	${when("4", `${at(500, 90, `<circle r="40" fill="#fffdf6"/>${text("≠", 62, RED)}`)}`, "drop-in")}`,
};

/* ---------- 5 from the thermometer to the curve ---------- */
/** Temperature of the water every two minutes. */
export const CURVE = [20, 32, 44, 56, 68, 80];
const gx = (i: number): number => 330 + i * 82;
const gy = (t: number): number => Math.round(312 - t * 2.75);
const point = (i: number): string =>
	`<circle cx="${gx(i)}" cy="${gy(CURVE[i])}" r="10" fill="${RED}" stroke="#fff" stroke-width="3"/>`;
export const onCurve = (i: number): [number, number] => [gx(i), gy(CURVE[i])];
export const course: Picture = {
	label:
		"Links erwärmt eine Kerze ein Glas Wasser mit Thermometer, rechts wächst ein Liniendiagramm: unten die Zeit in Minuten, links die Temperatur in Grad Celsius",
	art: `${room}${bench(356)}
	<path d="M40 262H196M60 262V356M176 262V356" stroke="#5b6472" stroke-width="9" stroke-linecap="round"/>${at(118, 354, `<path d="M-14 0V-26H14V0Z" fill="#fffaf0" stroke="#cfc3a8" stroke-width="3"/>${at(0, -26, flame(0.72))}`)}${at(118, 258, beaker(128, 140, 0.66, "#a9d8ea"))}
	${at(130, 222, CURVE.map((t, i) => when(i ? `${i}` : "0", thermometer(196, 26 + t * 1.75))).join(""))}${when("fertig leer", at(130, 222, thermometer(196, 26 + 140)))}
	<rect x="236" y="14" width="552" height="372" rx="10" fill="#fffdf6" stroke="#cfc3a8" stroke-width="3"/>
	<g stroke="#e2dccb" stroke-width="2">${[20, 40, 60, 80].map((t) => `<path d="M330 ${gy(t)}H760"/>`).join("")}${CURVE.map((_, i) => (i ? `<path d="M${gx(i)} 62V312"/>` : "")).join("")}</g>
	<path d="M330 58V312H772" fill="none" stroke="${INK}" stroke-width="5"/>
	${[20, 40, 60, 80].map((t) => at(296, gy(t), text(`${t}`, 35))).join("")}${CURVE.map((_, i) => at(gx(i), 336, text(`${i * 2}`, 35))).join("")}
	${when("!leer", `${at(330, 38, text("Temperatur in °C", 35, RED, 'dx="70"'))}${at(664, 368, text("Zeit in min", 35, BLUE))}`)}${when("leer", `${at(400, 38, text("?", 40, RED))}${at(700, 366, text("?", 40, BLUE))}`)}
	${CURVE.map((_, i) => since(i, `${i ? `<path d="M${onCurve(i - 1).join(" ")}L${onCurve(i).join(" ")}" stroke="${RED}" stroke-width="6"/>` : ""}${point(i)}`)).join("")}
	${when("fertig leer", `<path d="M${CURVE.map((_, i) => onCurve(i).join(" ")).join("L")}" fill="none" stroke="${RED}" stroke-width="6"/>${CURVE.map((_, i) => point(i)).join("")}`)}`,
};
