// Light: a toy bear and its shadow, a mirror and a lorry, colours from white
// light, and the eye with its glasses.
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, type Picture, when } from "./picture";
import { arrow, cloud, night, outdoor } from "./props";

/* ---------- 1 the shadow ---------- */
const bear = (fill: string, face: string): string =>
	`<g fill="${fill}"><circle cx="-20" cy="-98" r="13"/><circle cx="20" cy="-98" r="13"/><circle cy="-78" r="29"/><ellipse cy="-28" rx="29" ry="31"/><ellipse cx="-32" cy="-36" rx="11" ry="19" transform="rotate(24 -32 -36)"/><ellipse cx="32" cy="-36" rx="11" ry="19" transform="rotate(-24 32 -36)"/><ellipse cx="-18" cy="-5" rx="14" ry="9"/><ellipse cx="18" cy="-5" rx="14" ry="9"/></g>${face}`;
const toy = bear("#b9783f", '<ellipse cy="-70" rx="13" ry="10" fill="#f0d9b8"/><circle cx="-10" cy="-84" r="4" fill="#2a2024"/><circle cx="10" cy="-84" r="4" fill="#2a2024"/><circle cy="-74" r="4" fill="#2a2024"/><ellipse cy="-26" rx="16" ry="18" fill="#d9a56a"/>');
/** Where the bear stands: near the lamp, in the middle, near the wall. */
export const STANDS = [230, 340, 450, 560];
const LAMP = 90;
const WALL = 690;
const FLOOR = 330;
const lampAt = (y: number, colour: string): string =>
	`<path d="M${LAMP - 62} ${y - 17}H${LAMP - 16}L${LAMP} ${y - 27}V${y + 27}L${LAMP - 16} ${y + 17}H${LAMP - 62}Z" fill="#33415c"/><path d="M${LAMP} ${y - 27}V${y + 27}" stroke="${colour}" stroke-width="9" stroke-linecap="round"/>`;
/** Upper and lower edge of the shadow a lamp at height y throws on the wall. */
const shadowOf = (x: number, y: number): [number, number] => {
	const k = (WALL - LAMP) / (x - LAMP);
	const edge = (h: number) => y + (h - y) * k;
	return [Math.max(20, edge(FLOOR - 112)), Math.min(FLOOR, edge(FLOOR))];
};
const wall = (inside: string): string =>
	`<path d="M${WALL - 20} 18H790V${FLOOR}H${WALL - 20}Z" fill="#fffdf6"/>${inside}`;
const cone = (x: number, y: number, colour: string): string => {
	const [top, bottom] = shadowOf(x, y);
	return `<path d="M${LAMP} ${y}L${WALL - 20} 18V${FLOOR}H${LAMP + 60}Z" fill="${colour}" opacity=".3"/><path d="M${x} ${FLOOR - 112}L${WALL - 20} ${top.toFixed(0)}V${bottom.toFixed(0)}L${x} ${FLOOR}Z" fill="#1c2036" opacity=".5"/><path d="M${LAMP} ${y}L${x} ${FLOOR - 112}L${WALL - 20} ${top.toFixed(0)}" stroke="${colour}" stroke-width="5" stroke-dasharray="13 9" fill="none"/>`;
};
const cast = (x: number, y: number, opacity: number): string => {
	const [top, bottom] = shadowOf(x, y);
	const tall = Math.min(300, bottom - top);
	return `<g opacity="${opacity}">${at(732, bottom, bear("#2a2f45", ""), tall / 112)}</g>`;
};
export const shadow: Picture = {
	label:
		"Dunkler Raum: links leuchtet eine Taschenlampe, dazwischen steht ein Holzbär, rechts fällt sein Schatten auf eine weiße Wand",
	art: `<rect width="800" height="400" fill="#4a5478"/><rect y="${FLOOR}" width="800" height="70" fill="#353d5c"/>
	<clipPath id="wall"><path d="M${WALL - 20} 18H790V${FLOOR}H${WALL - 20}Z"/></clipPath>
	${STANDS.map((x, i) => when(`p${i}`, `${cone(x, 262, "#ffe07a")}${wall(`<g clip-path="url(#wall)">${cast(x, 262, 0.9)}</g>`)}`)).join("")}
	${when("zwei", `<path d="M${LAMP} 130L670 18V330H${LAMP + 90}Z" fill="#ffe07a" opacity=".2"/><path d="M${LAMP} 262L670 18V330H${LAMP + 60}Z" fill="#ffe07a" opacity=".2"/>${wall(`<rect x="672" y="208" width="116" height="31" fill="#aab0c4"/><rect x="672" y="239" width="116" height="91" fill="#2a2f45"/>`)}<path d="M${LAMP} 262L560 218L670 208M${LAMP} 130L560 218L670 238" stroke="#ffe07a" stroke-width="5" stroke-dasharray="13 9" fill="none"/>${lampAt(130, "#ffe07a")}`)}
	${STANDS.map((x, i) => when(i === 3 ? "p3 zwei" : `p${i}`, at(x, FLOOR, toy))).join("")}
	${lampAt(262, "#ffe07a")}
	${when("zwei", `${label(560, 60, "Halbschatten", "#fffdf6", INK, 38)}${arrow(640, 86, 694, 216, "#fffdf6", 6)}${label(480, 366, "Kernschatten", "#fffdf6", INK, 38)}${arrow(620, 354, 694, 300, "#fffdf6", 6)}`)}`,
};

/* ---------- 2 mirror and lorry ---------- */
/** Angles of the torch above the mirror, in degrees from the upright line. */
export const ANGLES = [20, 40, 60];
const mirrorRay = (angle: number, i: number): string => {
	const a = (angle * Math.PI) / 180;
	const [dx, dy] = [Math.sin(a) * 260, Math.cos(a) * 260];
	const arc = 78;
	const [ax, ay] = [Math.sin(a) * arc, Math.cos(a) * arc];
	return when(
		`w${i}`,
		`<path d="M400 320L${(400 - dx).toFixed(0)} ${(320 - dy).toFixed(0)}" stroke="#ffd24a" stroke-width="10" stroke-linecap="round"/>${arrow(400, 320, Math.round(400 + dx), Math.round(320 - dy), "#ffd24a", 10)}<path d="M400 ${320 - arc}A${arc} ${arc} 0 0 0 ${(400 - ax).toFixed(0)} ${(320 - ay).toFixed(0)}" stroke="#7fd0f0" stroke-width="8" fill="none"/><path d="M400 ${320 - arc}A${arc} ${arc} 0 0 1 ${(400 + ax).toFixed(0)} ${(320 - ay).toFixed(0)}" stroke="#ff9d8f" stroke-width="8" fill="none"/>${at(Math.round(400 - dx), Math.round(320 - dy), '<path d="M-14 0H14V-52H-14Z" fill="#c5ccd6"/><path d="M-20 0H20V10H-20Z" fill="#fff"/>', 1, -angle)}${label(150, 366, `${angle}°`, "#cfeefa", BLUE, 42)}${label(650, 366, `${angle}°`, "#ffd9d2", RED, 42)}`,
	);
};
export const mirror: Picture = {
	label:
		"Eine Taschenlampe schickt einen Lichtstrahl schräg auf einen Spiegel am Boden; der Strahl prallt auf der anderen Seite im gleichen Winkel ab",
	art: `<rect width="800" height="400" fill="#2c3352"/><path d="M400 320V40" stroke="#aab4d8" stroke-width="4" stroke-dasharray="10 9"/>${ANGLES.map(mirrorRay).join("")}<rect x="250" y="320" width="300" height="15" fill="#cfeaf6"/><rect x="250" y="335" width="300" height="9" fill="#8a94a0"/>
	${label(400, 372, "Spiegel", "#fffdf6", INK, 38)}`,
};
/** Look k0 to k2: clothes; d0/d1: far and near. */
const walker = (dress: number): string =>
	`${figure("nele", { mood: "happy", wears: "" })}${dress === 0 ? '<path d="M-31-122C-26-130-12-131 0-131S26-130 31-122L30-44H-30Z" fill="#1c1f2b"/>' : ""}${dress === 2 ? '<path d="M-29-122C-26-130-12-131 0-131S26-130 29-122L28-52H-28Z" fill="#e8f03a"/><path d="M-28-92H28M-28-70H28" stroke="#fff" stroke-width="10"/><path d="M-14-130V-54M14-130V-54" stroke="#fff" stroke-width="7"/>' : ""}`;
export const road: Picture = {
	label:
		"Nachts auf der Straße: links ein Auto mit Scheinwerfern, rechts geht Nele; je nach Kleidung ist sie dunkel, hell oder leuchtet zurück",
	art: `${night("#0b1030", "#262e55")}<rect y="300" width="800" height="100" fill="#3a3f52"/><path d="M0 352H800" stroke="#fff" stroke-width="7" stroke-dasharray="44 30" opacity=".6"/>
	<path d="M214 262L800 196V352L214 282Z" fill="#ffe9a0" opacity=".3"/>
	${at(110, 326, '<path d="M-104-14V-52C-104-62-92-66-78-66L-52-104H28L62-66H92C104-64 108-54 108-40V-14Z" fill="#c23a2b"/><path d="M-44-96H-14V-66H-64ZM-4-96H24L48-66H-4Z" fill="#bfe3f2"/><circle cx="-60" cy="-12" r="22" fill="#1c1820"/><circle cx="66" cy="-12" r="22" fill="#1c1820"/><circle cx="-60" cy="-12" r="9" fill="#8a94a0"/><circle cx="66" cy="-12" r="9" fill="#8a94a0"/><ellipse cx="104" cy="-48" rx="8" ry="11" fill="#fff6c8"/>')}
	${[0, 1, 2].map((k) => when(`k${k}`, `<g opacity="${[0.3, 0.85, 1][k]}">${at(620, 344, walker(k), 1.05)}</g>`)).join("")}
	${when("k1", `${arrow(570, 240, 500, 236, "#ffe9a0", 6)}${arrow(580, 208, 540, 160, "#ffe9a0", 6)}${arrow(660, 208, 706, 166, "#ffe9a0", 6)}`)}${when("k2", `${arrow(570, 236, 250, 262, "#fff6c8", 12)}<g stroke="#fff6c8" stroke-width="7" stroke-linecap="round" class="waves"><path style="--i:0" d="M560 190l-26-16"/><path style="--i:1" d="M680 190l26-16"/><path style="--i:2" d="M620 130v-28"/></g>`)}
	${["erst spät zu sehen", "früher zu sehen", "von Weitem zu sehen"].map((value, k) => when(`k${k}`, label(400, 44, value, "#fffdf6", [RED, BROWN, GREEN][k], 40))).join("")}`,
};
/** A lorry from above with the zones its driver cannot see. */
export const SPOTS: Record<string, [number, number]> = { rechts: [430, 322], hinten: [196, 196], weit: [52, 196], vorn: [640, 196] };
const cyclist = '<path d="M-34 0H34" stroke="#2b2f3a" stroke-width="10" stroke-linecap="round"/><path d="M18-16V16" stroke="#8a94a0" stroke-width="7" stroke-linecap="round"/><ellipse rx="17" ry="19" fill="#2f8f8b"/><circle cx="3" r="12" fill="#f2c14a" stroke="#fff" stroke-width="3"/>';
export const lorry: Picture = {
	label:
		"Straße von oben: ein Lkw will nach rechts abbiegen, rechts neben ihm, direkt vor ihm und direkt hinter ihm liegen rote Zonen; weiter weg ist es sicher",
	art: `<rect width="800" height="400" fill="#7f8798"/><rect y="0" width="800" height="70" fill="#9ccb7c"/><path d="M0 70H800" stroke="#e6e9ee" stroke-width="9"/><path d="M0 126H800" stroke="#fff" stroke-width="6" stroke-dasharray="40 26" opacity=".7"/><path d="M0 390H800" stroke="#e6e9ee" stroke-width="9"/>
	${when("zone", '<g fill="#d2322a" opacity=".55"><path d="M310 262H590L610 372H250Z"/><path d="M594 138H690V258H594Z"/><path d="M134 138H258V258H134Z"/></g>')}
	${when("mark", Object.values(SPOTS).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="33" fill="#fffdf6" opacity=".35"/>`).join(""))}
	<rect x="264" y="146" width="218" height="104" rx="6" fill="#f2f4f7" stroke="#5b6472" stroke-width="5"/><path d="M300 146V250M340 146V250M380 146V250M420 146V250M460 146V250" stroke="#d3dae2" stroke-width="4"/><rect x="490" y="148" width="96" height="100" rx="14" fill="#2f6db5" stroke="#1f4a80" stroke-width="5"/><path d="M556 158V238" stroke="#bfe3f2" stroke-width="17" stroke-linecap="round"/><path d="M548 146V130M548 250V266" stroke="#1f4a80" stroke-width="9" stroke-linecap="round"/><circle cx="574" cy="244" r="8" fill="#ffb02e"/>
	<path d="M610 196C672 196 690 250 690 384" fill="none" stroke="#ffd24a" stroke-width="9" stroke-dasharray="16 12"/>
	${Object.entries(SPOTS).map(([id, [x, y]]) => when(`${id} mark`, at(x, y, cyclist))).join("")}
	${when("zone", label(400, 34, "toter Winkel", "#ffd9d2", RED, 40))}`,
};

/* ---------- 3 colours ---------- */
const RAINBOW = ["#d2322a", "#ef8a1f", "#f5d32a", "#3f9f45", "#2f6fd0", "#7a3fb0"];
export const LIGHTS: [name: string, colour: string][] = [["weiß", "#fffdf6"], ["rot", "#e2382e"], ["grün", "#35a045"]];
export const THINGS: [name: string, colour: string][] = [["Apfel", "#d2322a"], ["Blatt", "#3f9f45"], ["Hemd", "#fffdf6"]];
/** What the eye gets: the light the thing throws back. */
export const seenAs = (light: number, thing: number): [name: string, colour: string] =>
	light === 0
		? [["rot", "grün", "weiß"][thing], THINGS[thing][1]]
		: thing === 2
			? [LIGHTS[light][0], LIGHTS[light][1]]
			: (light === 1) === (thing === 0)
				? [LIGHTS[light][0], LIGHTS[light][1]]
				: ["fast schwarz", "#1f1c22"];
const objects = [
	(f: string): string => `<path d="M0-96C-30-122-86-106-82-44-78 8-34 32 0 14 34 32 78 8 82-44 86-106 30-122 0-96Z" fill="${f}"/><path d="M0-94C0-116 8-130 20-140" stroke="#4a3324" stroke-width="10" fill="none" stroke-linecap="round"/>`,
	(f: string): string => `<path d="M0 26C-90-10-90-100 0-146 90-100 90-10 0 26Z" fill="${f}"/><path d="M0 44V-120M0-10L-40-44M0-10L40-44M0-56L-32-84M0-56L32-84" stroke="#1c2c1c" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/>`,
	(f: string): string => `<path d="M-40-128L-96-96-74-52-52-64V26H52V-64L74-52 96-96 40-128C24-108-24-108-40-128Z" fill="${f}" stroke="#8a94a0" stroke-width="4" stroke-linejoin="round"/>`,
];
const eyeball = '<path d="M-56 0C-30-40 30-40 56 0 30 40-30 40-56 0Z" fill="#fffdf6" stroke="#33415c" stroke-width="6"/><circle r="21" fill="#4a7fb0"/><circle r="10" fill="#1c1820"/>';
export const colours: Picture = {
	label:
		"Dunkler Raum: links eine Lampe mit einstellbarer Farbe, in der Mitte ein Gegenstand, rechts ein Auge",
	art: `<rect width="800" height="400" fill="#3a4060"/><rect y="336" width="800" height="64" fill="#2c3150"/>
	${LIGHTS.map(([, colour], l) => when(`l${l}`, `<path d="M96 126L520 60V336H250Z" fill="${colour}" opacity="${l ? 0.34 : 0.28}"/>${[0, 1, 2].map((k) => arrow(150 + k * 6, 132 + k * 32, 262 + k * 4, 162 + k * 32, colour, 9)).join("")}<circle cx="98" cy="122" r="26" fill="${colour}"/>`)).join("")}
	<path d="M26 90L82 74 118 158 62 174Z" fill="#33415c" stroke="#8a94a0" stroke-width="4"/><path d="M60 170L44 336" stroke="#8a94a0" stroke-width="10"/>
	${LIGHTS.map((_, l) => THINGS.map((_, t) => { const [name, colour] = seenAs(l, t); return when(`l${l}+d${t}`, `${at(390, 300, objects[t](colour))}${name === "fast schwarz" ? "" : `${arrow(492, 216, 610, 196, colour, 10)}${arrow(492, 250, 610, 230, colour, 10)}`}`); }).join("")).join("")}
	${at(690, 214, eyeball)}
	${LIGHTS.map((_, l) => THINGS.map((_, t) => when(`l${l}+d${t}`, label(660, 330, seenAs(l, t)[0], "#fffdf6", INK, 42))).join("")).join("")}`,
};
/** Look p: the prism fans white light out; w: the same in a rain drop. */
export const prism: Picture = {
	label:
		"Ein weißer Lichtstrahl trifft auf ein dreieckiges Glasprisma und fächert dahinter in die Farben Rot, Orange, Gelb, Grün, Blau und Violett auf",
	art: `${when("!w", `<rect width="800" height="400" fill="#23294a"/><path d="M0 262L338 212" stroke="#fffdf6" stroke-width="15"/>${RAINBOW.map((colour, i) => `<path d="M338 ${206 + i * 2}L446 ${196 + i * 7}L780 ${120 + i * 40}V${160 + i * 40}L446 ${203 + i * 7}Z" fill="${colour}"/>`).join("")}<path d="M392 78L504 300H280Z" fill="#cfeaf6" opacity=".38"/><path d="M392 78L504 300H280Z" fill="none" stroke="#cfeaf6" stroke-width="7" stroke-linejoin="round"/>${label(110, 200, "weißes Licht", "#fffdf6", INK, 38)}${label(392, 346, "Prisma", "#fffdf6", BLUE, 38)}${label(650, 60, "Spektralfarben", "#fffdf6", INK, 38)}`)}
	${when("w", `${outdoor("#8fa9bd", "#dfe9ec")}${at(640, 120, cloud("#7d8b9a"), 1.5)}${at(180, 116, cloud("#94a1ae"), 1.1)}<g stroke="#5b8fb5" stroke-width="5" stroke-linecap="round">${Array.from({ length: 16 }, (_, i) => `<path d="M${570 + (i % 8) * 24} ${170 + (i % 4) * 32}l-8 24"/>`).join("")}</g><path d="M404 400L416 352a14 14 0 1 1 28 0L456 400Z" fill="#3c5c34" opacity=".55"/>${RAINBOW.map((colour, i) => `<path d="M${200 + i * 14} 330A${230 - i * 14} ${230 - i * 14} 0 0 1 ${660 - i * 14} 330" fill="none" stroke="${colour}" stroke-width="15"/>`).join("")}${label(400, 42, "Regentropfen wirken wie Prismen", "#fffdf6", INK, 38)}`)}`,
};

/* ---------- 4 the eye ---------- */
/** Look a0 normal, a1 too long, a2 too short; b0 none, b1 diverging, b2 converging. */
const BACK = [610, 652, 568];
const rays = (focus: number, back: number, glass: number): string => {
	const lens = 440;
	const start = [160, 240];
	const line = (y: number): string => {
		const bend = glass === 1 ? 1.22 : glass === 2 ? 0.8 : 1;
		const inEye = 200 + (y - 200) * bend;
		const slope = (200 - inEye) / (focus - lens);
		const end = inEye + slope * (back - lens);
		return `M60 ${y}H330L${lens} ${inEye.toFixed(0)}L${back} ${end.toFixed(0)}`;
	};
	return `<path d="${start.map(line).join("")}" fill="none" stroke="#e0912c" stroke-width="6" stroke-linejoin="round"/>${focus > back + 4 ? `<path d="${start.map((y) => { const bend = glass === 1 ? 1.22 : glass === 2 ? 0.8 : 1; const inEye = 200 + (y - 200) * bend; const slope = (200 - inEye) / (focus - lens); return `M${back} ${(inEye + slope * (back - lens)).toFixed(0)}L${focus} 200`; }).join("")}" stroke="#e0912c" stroke-width="5" stroke-dasharray="8 8"/>` : ""}`;
};
const flower = (s: number): string =>
	`<g transform="scale(${s})"><path d="M0 0V60M0 34C16 26 24 16 28 8" stroke="#3f8a4a" stroke-width="9" fill="none" stroke-linecap="round"/>${[0, 72, 144, 216, 288].map((t) => `<ellipse cy="-24" rx="13" ry="20" fill="#d9427a" transform="rotate(${t})"/>`).join("")}<circle r="13" fill="#ffd76a"/></g>`;
/** The sharp point of the light: -1 before, 0 on, 1 behind the retina. */
export const sharpAt = (eye: number, glass: number): number =>
	(eye === 1 ? -1 : eye === 2 ? 1 : 0) + (glass === 1 ? 1 : glass === 2 ? -1 : 0);
export const eye: Picture = {
	label:
		"Auge von der Seite aufgeschnitten mit Hornhaut, Pupille, Linse und Netzhaut; von links kommen zwei Lichtstrahlen, davor lässt sich ein Brillenglas setzen",
	art: `<rect width="800" height="400" fill="#eef3f6"/>
	${BACK.map((back, a) => when(a ? `a${a}` : "0 a0", `<ellipse cx="${(back + 398) / 2}" cy="200" rx="${(back - 398) / 2 + 8}" ry="124" fill="#fffdf6" stroke="#c98d8d" stroke-width="9"/><path d="M${back - 34} ${118}Q${back + 24} 200 ${back - 34} 282" fill="none" stroke="#d2322a" stroke-width="12" stroke-linecap="round"/>`)).join("")}
	<path d="M430 118Q366 200 430 282" fill="#d5ecf5" stroke="#7fb0c9" stroke-width="7"/><path d="M428 126L436 174M436 226L428 274" stroke="#4a7fb0" stroke-width="13" stroke-linecap="round"/><ellipse cx="448" cy="200" rx="17" ry="44" fill="#a9d8ea" stroke="#5b8fb5" stroke-width="5"/>
	${when("b1", '<path d="M314 110H346C332 160 332 240 346 290H314C328 240 328 160 314 110Z" fill="#bfe3f2" stroke="#33415c" stroke-width="6" stroke-linejoin="round"/>')}${when("b2", '<path d="M330 110C356 160 356 240 330 290 304 240 304 160 330 110Z" fill="#bfe3f2" stroke="#33415c" stroke-width="6" stroke-linejoin="round"/>')}
	${BACK.map((back, a) => [0, 1, 2].map((b) => { const s = sharpAt(a, b); return when(a + b ? `a${a}+b${b}` : "a0+b0", `${rays(back + s * 42, back, b)}<circle cx="${back + s * 42}" cy="200" r="11" fill="${s ? RED : "#2f9a4c"}" stroke="#fff" stroke-width="3"/>`); }).join("")).join("")}
	${when("bild", `${at(120, 190, flower(1.7))}<path d="M120 118L448 200L600 238M120 292L448 200L600 157" fill="none" stroke="#e0912c" stroke-width="5"/>${at(596, 205, `<g transform="rotate(180)">${flower(0.75)}</g>`)}`)}
	${when("horn", `${label(300, 54, "Hornhaut", "#fffdf6", INK, 38)}<path d="M330 80L396 172" stroke="${INK}" stroke-width="4"/>`)}${when("pupille", `${label(300, 350, "Pupille", "#fffdf6", INK, 38)}<path d="M348 326L426 210" stroke="${INK}" stroke-width="4"/>`)}${when("linse", `${label(500, 44, "Linse", "#fffdf6", BLUE, 38)}<path d="M484 70L456 154" stroke="${INK}" stroke-width="4"/>`)}${when("netz", `${label(704, 130, "Netzhaut", "#fffdf6", RED, 38)}<path d="M660 156L618 190" stroke="${INK}" stroke-width="4"/>`)}
	${when("a0+b0 a1+b1 a2+b2", label(704, 340, "scharf", "#d9f0dc", GREEN, 42))}${when("a0+b1 a0+b2 a1+b0 a1+b2 a2+b0 a2+b1", label(690, 340, "unscharf", "#ffd9d2", RED, 42))}`,
};
