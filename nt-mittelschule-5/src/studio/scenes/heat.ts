// Heat: three bowls and a scale, things that grow when they get warm, spoons
// in hot water, a pot, a camp fire and a vacuum flask.
import { figure, type Mood } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, move, type Picture, since, when } from "./picture";
import {
	arrow,
	beaker,
	bench,
	flame,
	grass,
	night,
	outdoor,
	room,
	steam,
	text,
	thermometer,
} from "./props";

/* ---------- 1 three bowls ---------- */
const bowl = (water: string): string =>
	`<ellipse cy="-74" rx="104" ry="24" fill="#8a94a0"/><ellipse cy="-72" rx="94" ry="19" fill="${water}"/>`;
const front = (colour: string): string =>
	`<path d="M-104-74C-100-20-60 0 0 0S100-20 104-74A104 24 0 0 1-104-74Z" fill="${colour}"/><path d="M-80-44C-70-24-52-16-36-12" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".5"/>`;
const arm = (side: number, sleeve: string, skin: string): string =>
	`<g transform="scale(${side} 1)"><path d="M-20-240L-6-96" stroke="${sleeve}" stroke-width="50" stroke-linecap="round"/><path d="M-6-118L2-56" stroke="${skin}" stroke-width="32" stroke-linecap="round"/><path d="M-10-50L-14-26M0-50V-20M10-52L14-26M20-66L32-46" stroke="${skin}" stroke-width="10" stroke-linecap="round"/></g>`;
export const bowls: Picture = {
	label:
		"Drei Schalen mit Wasser: links eiskalt, in der Mitte lauwarm, rechts warm; darüber zwei Hände",
	art: `${room}${bench(326)}
	${at(136, 372, bowl("#8fc6ea"))}${at(400, 372, bowl("#c8e2e6"))}${at(664, 372, bowl("#f3c0a0"))}
	${when("1", `<g fill="#fff" stroke="#b9d6e6" stroke-width="3"><rect x="84" y="284" width="26" height="22" rx="5"/><rect x="170" y="288" width="24" height="20" rx="5"/></g>`)}
	${move("0:136,190 1:136,330 2:364,330", arm(1, "#2f8f8b", "#f6d0b0"))}${move("0:664,190 1:664,330 2:438,330", arm(-1, "#2f8f8b", "#f6d0b0"))}
	${at(136, 372, front("#aeb9c4"))}${at(400, 372, front("#aeb9c4"))}${at(664, 372, front("#aeb9c4"))}
	${when("0 1", at(664, 262, steam(70)))}
	${label(136, 350, "eiskalt", "#fffdf6", BLUE, 38)}${label(400, 350, "lauwarm", "#fffdf6", INK, 38)}${label(664, 350, "warm", "#fffdf6", RED, 38)}
	${when("2", `${label(190, 60, "„Oh, warm!“", "#ffd9c4", RED, 42)}${label(610, 60, "„Brr, kühl!“", "#cfe6f5", BLUE, 42)}`, "drop-in")}
	${when("3", `${at(400, 300, thermometer(250, 118))}${label(550, 120, "25 °C", "#fffdf6", GREEN, 50)}`, "drop-in")}`,
};
/** Marks on the big thermometer. */
export const MARKS = [-10, 0, 20, 37, 60, 100];
const up = (t: number): number => Math.round(306 - (t + 10) * 2.35);
export const scale: Picture = {
	label:
		"Ein großes Thermometer von minus zehn bis hundert Grad Celsius, daneben ein Bild zu der eingestellten Temperatur",
	art: `${room}${bench(352)}<rect x="164" y="26" width="52" height="300" rx="26" fill="#fff" stroke="#8a9aa8" stroke-width="6"/><circle cx="190" cy="330" r="38" fill="#d2423a" stroke="#8a9aa8" stroke-width="6"/>
	${MARKS.map((t, i) => when(`t${i}`, `<path d="M190 330V${up(t)}" stroke="#d2423a" stroke-width="24" stroke-linecap="round"/>`, "quick")).join("")}
	${[0, 20, 40, 60, 80, 100].map((t) => `<path d="M222 ${up(t)}h18" stroke="${INK}" stroke-width="5"/>${at(284, up(t), text(`${t}`, 35, t === 0 ? BLUE : t === 100 ? RED : INK))}`).join("")}${at(96, 60, text("°C", 46, INK))}
	${at(570, 352, `${when("t0", `<path d="M-120 0H120V-24H-120Z" fill="#fff"/>${at(0, -20, '<circle cy="-40" r="46" fill="#fff" stroke="#cfdbe3" stroke-width="4"/><circle cy="-112" r="32" fill="#fff" stroke="#cfdbe3" stroke-width="4"/><path d="M0-112L30-106 0-102Z" fill="#e5763a"/><circle cx="-12" cy="-120" r="4"/><circle cx="8" cy="-120" r="4"/>')}`)}
	${when("t1", `${beaker(150, 150, 0.42, "#a9d8ea", '<g fill="#eef8fc" stroke="#9cc4d8" stroke-width="4"><rect x="-52" y="-92" width="44" height="40" rx="8" transform="rotate(-9 -30 -72)"/><rect x="2" y="-96" width="46" height="42" rx="8" transform="rotate(12 24 -76)"/></g>')}`)}
	${when("t2", '<rect x="-110" y="-190" width="220" height="150" rx="6" fill="#bfe3f2" stroke="#fffdf6" stroke-width="12"/><path d="M0-190V-40M-110-116H110" stroke="#fffdf6" stroke-width="9"/><path d="M-120-34H120" stroke="#c98f5a" stroke-width="14" stroke-linecap="round"/>')}
	${when("t3", at(0, 0, figure("mila", { mood: "happy" }), 1.15))}
	${when("t4", `${beaker(130, 130, 0.7, "#c98a4a")}${at(0, -142, steam(60))}`)}
	${when("t5", `${at(0, -28, `<path d="M-96-120H96V-14a14 14 0 0 1-14 14H-82a14 14 0 0 1-14-14Z" fill="#aab4bf"/><ellipse cy="-120" rx="96" ry="20" fill="#cfe6f2"/><g fill="#fff" stroke="#8fb4cc" stroke-width="3" class="breathe"><circle cx="-46" cy="-124" r="13"/><circle cx="0" cy="-130" r="17"/><circle cx="46" cy="-122" r="12"/></g>`)}<rect x="-120" y="-28" width="240" height="28" rx="6" fill="#33415c"/><path d="M-80-28H80" stroke="#e5562a" stroke-width="8"/>${at(0, -176, steam(100))}`)}`)}`,
};

/* ---------- 2 growing with the heat ---------- */
/** Where the particles lie: side by side in disorder, in rows, far apart. */
const LAID: [number, number][][] = [
	[[-52, -36], [-8, -44], [36, -34], [-70, 2], [-28, 2], [16, -2], [60, 6], [-48, 42], [-4, 40], [40, 46]],
	[-1, 0, 1].flatMap((row) => [-1.5, -0.5, 0.5, 1.5].map((k): [number, number] => [k * 40, row * 40])),
	[[-60, -50], [30, -64], [-10, 4], [66, 20], [-66, 52], [18, 66]],
];
/** The same particles, faster and farther apart when it is warm. */
const particles = (thing: number, t: number): string =>
	LAID[thing]
		.map(([x, y], i) => {
			const [px, py] = [Math.round(x * (1 + t * 0.15)), Math.round(y * (1 + t * 0.15))];
			const a = (i * 137 * Math.PI) / 180;
			const reach = 20 + t * 7;
			return `${t ? `<path d="M${px} ${py}l${Math.round(Math.cos(a) * reach)} ${Math.round(Math.sin(a) * reach)}" stroke="#c23a2b" stroke-width="5" stroke-linecap="round"/>` : ""}<circle cx="${px}" cy="${py}" r="16" fill="#e5763a" stroke="#a8461a" stroke-width="3"/>`;
		})
		.join("");
const strip = (t: number): string => {
	const bend = t * 34;
	return `<path d="M0 0C0-70 0-110 ${bend}-188" fill="none" stroke="#c9763a" stroke-width="13"/><path d="M12 0C12-70 12-108 ${bend + 12}-184" fill="none" stroke="#8a94a0" stroke-width="13"/>`;
};
const balloon = (t: number): string => {
	const r = 20 + t * 17;
	return `<path d="M-42 0V-92C-42-112-16-112-16-134H16C16-112 42-112 42-92V0Z" fill="#dff0f5" stroke="#7f9fb0" stroke-width="5"/>${t ? `<path d="M-13-130C-${r + 10}-${140 + r * 0.6}-${r}-${146 + r * 2} 0-${146 + r * 2}S${r + 10}-${140 + r * 0.6} 13-130Z" fill="#d2423a"/><path d="M-${r * 0.5}-${148 + r * 1.3}q4-12 12-18" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/>` : '<path d="M-15-132C-22-150-34-140-40-122-34-116-24-122-16-128Z" fill="#d2423a"/>'}<path d="M-18-130H18" stroke="#a82a22" stroke-width="9" stroke-linecap="round"/>`;
};
export const DEGREES = [0, 30, 60, 90];
export const grow: Picture = {
	label:
		"Links ein Gegenstand, der erwärmt wird: Thermometer, Streifen aus zwei Metallen oder Flasche mit Luftballon; rechts eine Lupe auf seine Teilchen",
	art: `${room}${bench(340)}
	${at(230, 344, `<path d="M-120 0V-44H120V0Z" fill="#33415c"/>${[1, 2, 3].map((t) => when(`t${t}`, `<path d="M-96-44H96" stroke="${["", "#f2b36a", "#ef8a3a", "#e5441f"][t]}" stroke-width="10" stroke-linecap="round"/>`)).join("")}`)}
	${at(230, 296, DEGREES.map((_, t) => when(`t${t}`, `${when("g0", at(0, -22, thermometer(236, 36 + t * 56)))}${when("g1", at(-6, 0, strip(t)))}${when("g2", balloon(t))}`)).join(""))}
	<circle cx="580" cy="180" r="138" fill="#fffdf6"/><clipPath id="part"><circle cx="580" cy="180" r="134"/></clipPath><g clip-path="url(#part)">${at(580, 180, LAID.map((_, thing) => when(`g${thing}`, DEGREES.map((_, t) => when(`t${t}`, particles(thing, t))).join(""))).join(""))}</g><circle cx="580" cy="180" r="138" fill="none" stroke="#33415c" stroke-width="9"/><path d="M350 200L444 190" stroke="#33415c" stroke-width="5" stroke-dasharray="4 11" stroke-linecap="round"/>
	${DEGREES.map((d, t) => when(`t${t}`, label(82, 60, `${d} °C`, "#fffdf6", [BLUE, INK, BROWN, RED][t], 42))).join("")}${label(580, 362, "Teilchen", "#fffdf6", INK, 38)}`,
};
/** Gap in the bridge for each season, in units of the picture. */
const GAPS = [46, 28, 10];
const teeth = (w: number): string =>
	`<path d="M0 0h${w}v18h-${w}zM0 36h${w}v18h-${w}z" fill="#8a94a0"/>`;
export const bridge: Picture = {
	label:
		"Eine lange Stahlbrücke über einem Fluss; in der Mitte liegt eine gezackte Fuge, deren Spalt sich mit der Jahreszeit ändert",
	art: `${when("t0", outdoor("#a9bccb", "#e8eff3", "#e9f0f4", "#f7fafc"))}${when("t1", outdoor())}${when("t2", outdoor("#5fb4e6", "#fdf0c4", "#a8c870", "#8cbf5a"))}
	<path d="M0 330Q200 316 400 330T800 326V400H0Z" fill="#4f9fd0"/><path d="M150 330V230M650 330V230" stroke="#8d8790" stroke-width="52"/>
	${GAPS.map((gap, i) => when(`t${i}`, `<path d="M0 190H${400 - gap / 2}V244H0Z" fill="#5b6f86"/><path d="M800 190H${400 + gap / 2}V244H800Z" fill="#5b6f86"/>${at(400 - gap / 2 - 26, 190, teeth(26))}${at(400 + gap / 2, 190, teeth(26))}<path d="M0 186H${400 - gap / 2}M${400 + gap / 2} 186H800" stroke="#2b2f3a" stroke-width="13"/>`)).join("")}
	<circle cx="400" cy="212" r="70" fill="none" stroke="#e0912c" stroke-width="8"/>
	${[["−10 °C", BLUE], ["15 °C", GREEN], ["35 °C", RED]].map(([t, colour], i) => when(`t${i}`, label(90, 50, t, "#fffdf6", colour, 44))).join("")}
	${when("t0", label(560, 100, "breiter Spalt", "#fffdf6", BLUE, 40))}${when("t2", label(560, 100, "schmaler Spalt", "#fffdf6", RED, 40))}`,
};

/* ---------- 3 three spoons ---------- */
const handle = (colour: string, edge: string): string =>
	`<path d="M0-6V-216" stroke="${edge}" stroke-width="24" stroke-linecap="round"/><path d="M0-6V-216" stroke="${colour}" stroke-width="17" stroke-linecap="round"/><ellipse cy="-6" rx="24" ry="34" fill="${colour}" stroke="${edge}" stroke-width="4"/>`;
/** How far the heat has climbed up the copper spoon after each minute. */
const CLIMB = [44, 92, 140, 196, 214];
const butter = `<path d="M-19-12H19V10H-19Z" fill="#ffe07a" stroke="#d9b13a" stroke-width="3"/>`;
export const spoons: Picture = {
	label:
		"Ein Glas mit heißem Wasser, darin drei Löffel aus Kupfer, Holz und Kunststoff; oben auf jedem Stiel klebt ein Stück Butter",
	art: `${room}${bench(340)}${at(400, 128, steam(130))}
	${at(400, 344, beaker(420, 172, 0.72, "#f2cfa6"))}
	${at(270, 316, `${handle("#d98a52", "#a85a2a")}${CLIMB.map((h, i) => when(`${i}`, `<path d="M0-30V-${h}" stroke="#d2322a" stroke-width="17" stroke-linecap="round" opacity=".82"/>`)).join("")}`)}
	${at(400, 316, `${handle("#e0b478", "#a87a42")}<path d="M0-30V-50" stroke="#d2322a" stroke-width="17" stroke-linecap="round" opacity=".5"/>`)}
	${at(530, 316, `${handle("#6fb8a8", "#3f877a")}<path d="M0-30V-48" stroke="#d2322a" stroke-width="17" stroke-linecap="round" opacity=".5"/>`)}
	${move("0:270,96 3:262,118,1,-14 4:226,222,0.9,-20", butter)}${at(400, 96, butter)}${at(530, 96, butter)}
	${since(3, '<path d="M262 128q-6 20-2 44" stroke="#ffe07a" stroke-width="7" fill="none" stroke-linecap="round"/>')}
	${label(150, 40, "Kupfer", "#fffdf6", BROWN, 38)}${label(400, 40, "Holz", "#fffdf6", BROWN, 38)}${label(640, 40, "Kunststoff", "#fffdf6", GREEN, 38)}
	${when("4", label(120, 368, "heiß!", "#ffd9c4", RED, 40), "drop-in")}`,
};
/** Look b0/b1 bottom, g0/g1 handles, u0/u1 mat under the pot. */
const tarek = (mood: Mood): string =>
	figure("tarek", { mood, glance: -4, left: [-60, -110, -92, -118], wears: "" });
export const pot: Picture = {
	label: "Ein Topf auf dem Esstisch mit Boden, Griffen und Untersetzer, daneben Tarek",
	art: `<rect width="800" height="400" fill="#f6ead6"/><path d="M0 60H800" stroke="#ead7b8" stroke-width="5"/>${at(690, 420, `${when("b1+g1+u1", tarek("happy"))}${when("b0 g0 u0", tarek("worried"))}`, 1.5)}
	<rect y="332" width="800" height="68" fill="#b98555"/><rect y="332" width="800" height="12" fill="#d3a377"/>
	${at(330, 316, `${when("u0", '<rect x="-150" y="-2" width="300" height="18" rx="6" fill="#8a94a0"/><path d="M-110 22q14 12 0 26M0 22q14 12 0 26M110 22q14 12 0 26" stroke="#c23a2b" stroke-width="7" fill="none" stroke-linecap="round"/>')}${when("!u0", '<rect x="-150" y="-6" width="300" height="22" rx="8" fill="#d9a868"/><path d="M-120 2h.1M-80 8h.1M-40 1h.1M10 7h.1M60 2h.1M110 7h.1" stroke="#a87a42" stroke-width="9" stroke-linecap="round"/>')}
	<path d="M-130-170H130V-30H-130Z" fill="#c5ccd6"/><path d="M-138-170H138" stroke="#8a94a0" stroke-width="13" stroke-linecap="round"/>${when("b0", '<path d="M-130-34H130V-6H-130Z" fill="#c98a55" stroke="#8a5a33" stroke-width="4"/><path d="M-110-20H110" stroke="#8a5a33" stroke-width="3"/>')}${when("!b0", '<path d="M-130-34H130V-6H-130Z" fill="#d98a52" stroke="#a85a2a" stroke-width="4"/>')}
	${when("g0", '<path d="M-134-130H-176V-96H-134M134-130H176V-96H134" fill="none" stroke="#8a94a0" stroke-width="17" stroke-linejoin="round"/><path d="M196-140l16-14M202-112h20M196-84l16 12" stroke="#c23a2b" stroke-width="7" stroke-linecap="round"/>')}${when("!g0", '<path d="M-134-130H-176V-96H-134M134-130H176V-96H134" fill="none" stroke="#33415c" stroke-width="22" stroke-linejoin="round"/>')}
	${when("!b0", at(0, -186, steam(120)))}${when("b0", '<path d="M-60-196q20-10 40 0t40 0 40 0" stroke="#8fb4cc" stroke-width="6" fill="none"/>')}`)}
	${when("b1+g1+u1", label(330, 44, "Alles richtig!", "#fffdf6", GREEN, 42), "drop-in")}`,
};

/* ---------- 4 three ways of the heat ---------- */
const logs = `<path d="M-90 0L70-22M90 0L-70-22" stroke="#6f4a2e" stroke-width="22" stroke-linecap="round"/><path d="M-90 0h.1M90 0h.1" stroke="#c98a55" stroke-width="13" stroke-linecap="round"/>`;
export const camp: Picture = {
	label:
		"Lagerfeuer am Abend: ein durchsichtiger Topf mit Suppe hängt über den Flammen, darin steckt eine lange Kelle aus Metall; daneben sitzt Nele",
	art: `${night("#1c2558", "#5a4a78")}<path d="M0 316Q220 296 420 312T800 306V400H0Z" fill="#3b5a44"/>${grass(60, 350, "#5f8f58")}${grass(760, 356, "#5f8f58")}
	<path d="M230 356L330 40M470 356L370 40M350 48V96" stroke="#6f4a2e" stroke-width="11" stroke-linecap="round"/><path d="M280 130Q350 60 420 130" fill="none" stroke="#8a94a0" stroke-width="7"/>
	${at(350, 356, logs)}${at(350, 344, flame(1.5))}${at(306, 348, flame(0.9))}${at(394, 348, flame(0.9))}
	${at(350, 262, `<path d="M-82-132H82V-26C82-8 60 0 40 0H-40C-60 0-82-8-82-26Z" fill="#dff0f5" opacity=".92"/><path d="M-79-104H79V-26C79-10 58-3 40-3H-40C-58-3-79-10-79-26Z" fill="#e8a24a"/><g fill="#6fae57"><circle cx="-44" cy="-70" r="7"/><circle cx="30" cy="-84" r="7"/><circle cx="48" cy="-34" r="7"/><circle cx="-20" cy="-26" r="7"/></g><path d="M-82-132H82V-26C82-8 60 0 40 0H-40C-60 0-82-8-82-26Z" fill="none" stroke="#7f9fb0" stroke-width="6"/>`)}
	<path d="M384 236L470 76" stroke="#aab4bf" stroke-width="13" stroke-linecap="round"/><ellipse cx="380" cy="240" rx="21" ry="14" fill="#aab4bf"/>
	${at(660, 372, figure("nele", { mood: "happy", glance: -5, wears: "", left: [-54, -100, -66, -126], right: [40, -90, 30, -66] }), 1.05)}
	${when("1 alle", `<path d="M384 236L470 76" stroke="#d2322a" stroke-width="13" stroke-linecap="round"/>${arrow(424, 210, 500, 70, "#ffd76a", 9)}${label(600, 44, "Leitung", "#ffd9c4", RED, 40)}`)}
	${when("2 alle", `<path d="M350 246V184C350 166 322 166 312 178L300 210C296 232 320 246 336 246" fill="none" stroke="#c23a2b" stroke-width="8" stroke-linecap="round"/>${arrow(350, 226, 350, 172, "#c23a2b", 8)}${label(140, 110, "Strömung", "#ffd9c4", RED, 40)}${arrow(236, 130, 300, 186, "#ffd76a", 6)}`)}
	${when("3 alle", `<g class="waves" fill="none" stroke="#ff9a3a" stroke-width="9" stroke-linecap="round">${[0, 1, 2].map((i) => `<path style="--i:${i}" d="M${478 + i * 40} ${288 - i * 6}q18 22 0 ${50 + i * 8}"/>`).join("")}</g>${label(566, 368, "Strahlung", "#ffd9c4", RED, 40)}`)}`,
};
/** Look d0/d1 lid, w0/w1 empty double wall, s0/s1 mirror. */
export const thermos: Picture = {
	label:
		"Aufgeschnittene Thermoskanne mit heißem Tee; Deckel, doppelte Wand und Spiegelschicht lassen sich einbauen",
	art: `<rect width="800" height="400" fill="#dfe9f2"/><g fill="#fff">${[[60, 70], [150, 40], [240, 110], [600, 60], [720, 120], [660, 200], [90, 190], [760, 40], [40, 300], [740, 300]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7"/>`).join("")}</g><rect y="364" width="800" height="36" fill="#f7fafc"/>
	<path d="M296 100H504V364H296Z" fill="#3f6f9a"/><path d="M314 110H486V346H314Z" fill="#dfe9f2"/>${when("w0", '<path d="M314 110H486V346H314Z" fill="#9fb0bf"/>')}${when("!w0", '<path d="M314 110H486V346H314Z" fill="#fffdf6"/>')}
	<path d="M340 96H460V326H340Z" fill="#f6e3c0"/><path d="M340 146H460V326H340Z" fill="#c98a3a"/>${when("!s0", '<path d="M336 96V330H464V96" fill="none" stroke="#c5d6e2" stroke-width="13"/><path d="M336 96V330H464V96" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="26 12"/>')}${when("s0", '<path d="M336 96V330H464V96" fill="none" stroke="#7d8fa3" stroke-width="6"/>')}
	${when("!d0", '<path d="M330 104V66a12 12 0 0 1 12-12H458a12 12 0 0 1 12 12V104Z" fill="#2b2f3a"/>')}
	${when("d0", `${at(400, 88, steam(80, "#e5763a"))}`)}${when("w0", `${arrow(464, 210, 590, 210, "#c23a2b", 11)}${arrow(336, 210, 210, 210, "#c23a2b", 11)}`)}${when("s0", `<g class="waves" fill="none" stroke="#f0912c" stroke-width="9" stroke-linecap="round"><path style="--i:0" d="M524 280q14 18 0 38"/><path style="--i:1" d="M552 272q20 26 0 54"/><path style="--i:0" d="M276 280q-14 18 0 38"/><path style="--i:1" d="M248 272q-20 26 0 54"/></g>`)}
	${label(120, 48, "0 °C", "#fffdf6", BLUE, 42)}${when("d1+w1+s1", label(640, 210, "bleibt heiß!", "#fffdf6", RED, 40), "drop-in")}`,
};
